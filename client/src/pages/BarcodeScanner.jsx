import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  IconBarcode, IconCamera, IconKeyboard, IconX, IconCheck,
  IconAlertTriangle, IconArrowNarrowDown, IconLoader2, IconChevronLeft,
} from '@tabler/icons-react';
import { Html5Qrcode } from 'html5-qrcode';
import { scanProduct } from '../services/api';
import { openSlot, closeSlot, waitForDeposit } from '../services/bin';
import { useSession } from '../kiosk/SessionContext';
import { materialOf } from '../kiosk/materials';
import { useHidScanner } from '../kiosk/useHidScanner';
import Keypad from '../components/Keypad';

// Scan → drop → repeat. One screen handles the whole loop so customers with
// a bag of bottles don't have to tap through four pages per item.
//
// phase: ready | checking | deposit | accepted | rejected
function BarcodeScanner() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, items, addItem, totalPoints, reset } = useSession();

  const [phase, setPhase] = useState('ready');
  const [current, setCurrent] = useState(null);
  const [message, setMessage] = useState('');
  const [sheet, setSheet] = useState(null); // null | 'camera' | 'manual'
  const abortRef = useRef(null);

  const backToReady = useCallback((delay) => {
    setTimeout(() => {
      setPhase('ready');
      setCurrent(null);
      setMessage('');
    }, delay);
  }, []);

  const handleBarcode = useCallback(async (code) => {
    const barcode = String(code).trim();
    if (!barcode) return;
    setSheet(null);
    setPhase('checking');

    let product;
    try {
      const res = await scanProduct(barcode);
      product = res.data;
    } catch (err) {
      setMessage(err.response?.status === 404 ? t('rejectedSub') : t('networkError'));
      setPhase('rejected');
      backToReady(3500);
      return;
    }

    const m = materialOf(product.material);
    setCurrent({ barcode, ...product });
    setPhase('deposit');
    openSlot(m.slot);

    const controller = new AbortController();
    abortRef.current = controller;
    const ok = await waitForDeposit(m.slot, { signal: controller.signal });
    closeSlot(m.slot);
    if (controller.signal.aborted) return;
    abortRef.current = null;

    if (ok) {
      addItem(barcode, product);
      setPhase('accepted');
      backToReady(1400);
    } else {
      setMessage(t('sensorTimeout'));
      setPhase('rejected');
      backToReady(3500);
    }
  }, [addItem, backToReady, t]);

  useHidScanner(handleBarcode, { enabled: phase === 'ready' && sheet === null });

  // A bottle scanned on the attract screen starts the flow immediately.
  const initial = location.state?.initialBarcode;
  useEffect(() => {
    if (initial) {
      navigate('.', { replace: true, state: null });
      handleBarcode(initial);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => () => abortRef.current?.abort(), []);

  const cancelDeposit = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setPhase('ready');
    setCurrent(null);
  };

  const cancelSession = () => {
    abortRef.current?.abort();
    reset();
    navigate('/');
  };

  const m = current ? materialOf(current.material) : null;
  const MIcon = m?.icon;

  return (
    <div className="screen scan-screen">
      <section className={`stage stage-${phase}`} style={m ? { '--c': m.color, '--t': m.tint } : undefined}>
        {phase === 'ready' && (
          <>
            <h1>{t('scanTitle')}</h1>
            <p className="muted">{t('scanSub')}</p>
            <div className="scan-visual">
              <IconBarcode size={120} stroke={1.2} />
              <span className="scan-line" />
            </div>
            <div className="scan-here">
              <IconArrowNarrowDown size={34} className="bounce" />
              {t('scanHere')}
            </div>
          </>
        )}

        {phase === 'checking' && (
          <>
            <IconLoader2 size={96} className="spin" />
            <h2>{t('checking')}</h2>
          </>
        )}

        {phase === 'deposit' && current && (
          <>
            <div className="slot-badge">
              {t('slot')} <strong>{m.slot}</strong>
            </div>
            <MIcon size={96} stroke={1.4} className="drop-icon" />
            <h1>{t('dropTitle')}</h1>
            <p className="product-name">{current.name}</p>
            <p className="muted">{t('materials')[current.material]} · +{current.points} {t('points')}</p>
            <div className="detecting">
              <span className="dot-pulse" /> {t('detecting')}
            </div>
            <button className="btn btn-ghost" onClick={cancelDeposit}>{t('cancel')}</button>
          </>
        )}

        {phase === 'accepted' && current && (
          <>
            <div className="big-check"><IconCheck size={72} stroke={3} /></div>
            <h1>{t('added')}</h1>
            <div className="plus-points">+{current.points}</div>
          </>
        )}

        {phase === 'rejected' && (
          <>
            <div className="big-warn"><IconAlertTriangle size={72} stroke={2} /></div>
            <h1>{t('rejectedTitle')}</h1>
            <p className="muted">{message}</p>
          </>
        )}
      </section>

      <section className="basket">
        <div className="basket-head">
          <h3>{t('yourItems')}</h3>
          <span className="basket-count">{items.length} {t('items')}</span>
        </div>
        {items.length === 0 ? (
          <p className="muted basket-empty">{t('noItemsYet')}</p>
        ) : (
          <ul className="basket-list">
            {[...items].reverse().map((item) => {
              const im = materialOf(item.material);
              const Icon = im.icon;
              return (
                <li key={item.id}>
                  <span className="basket-icon" style={{ '--c': im.color, '--t': im.tint }}><Icon size={22} /></span>
                  <span className="basket-name">{item.name}</span>
                  <span className="basket-pts">+{item.points}</span>
                </li>
              );
            })}
          </ul>
        )}
        <div className="basket-total">
          <span>{t('total')}</span>
          <strong>{totalPoints} {t('points')}</strong>
        </div>
      </section>

      <div className="action-bar">
        <button className="btn btn-quiet" onClick={cancelSession}>
          <IconChevronLeft size={22} /> {t('cancelSession')}
        </button>
        <button className="btn btn-quiet" onClick={() => setSheet('camera')} disabled={phase !== 'ready'}>
          <IconCamera size={22} /> {t('useCamera')}
        </button>
        <button className="btn btn-quiet" onClick={() => setSheet('manual')} disabled={phase !== 'ready'}>
          <IconKeyboard size={22} /> {t('typeCode')}
        </button>
      </div>

      <button
        className="btn btn-primary btn-xl"
        disabled={items.length === 0 || phase !== 'ready'}
        onClick={() => navigate('/verify')}
      >
        {t('collect')} · {totalPoints} {t('points')}
      </button>

      {sheet === 'camera' && <CameraSheet onClose={() => setSheet(null)} onScan={handleBarcode} />}
      {sheet === 'manual' && <ManualSheet onClose={() => setSheet(null)} onScan={handleBarcode} />}
    </div>
  );
}

function CameraSheet({ onClose, onScan }) {
  const { t } = useSession();
  const [error, setError] = useState('');

  useEffect(() => {
    const cam = new Html5Qrcode('reader');
    let stopped = false;
    const stop = () => {
      if (stopped) return;
      stopped = true;
      cam.stop().catch(() => {}).finally(() => cam.clear());
    };
    cam
      .start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 280, height: 160 } },
        (text) => {
          stop();
          onScan(text);
        },
        () => {}
      )
      .catch(() => setError(t('cameraError')));
    return stop;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="overlay">
      <div className="sheet">
        <div className="sheet-head">
          <h2>{t('cameraHint')}</h2>
          <button className="icon-btn" onClick={onClose} aria-label={t('close')}><IconX size={28} /></button>
        </div>
        <div id="reader" className="camera-box" />
        {error && <div className="alert">{error}</div>}
      </div>
    </div>
  );
}

function ManualSheet({ onClose, onScan }) {
  const { t } = useSession();
  const [code, setCode] = useState('');

  return (
    <div className="overlay">
      <div className="sheet">
        <div className="sheet-head">
          <h2>{t('enterBarcode')}</h2>
          <button className="icon-btn" onClick={onClose} aria-label={t('close')}><IconX size={28} /></button>
        </div>
        <div className="display-field mono">{code || <span className="placeholder">885012300001</span>}</div>
        <Keypad
          onDigit={(d) => setCode((c) => (c.length < 14 ? c + d : c))}
          onBackspace={() => setCode((c) => c.slice(0, -1))}
          onClear={() => setCode('')}
        />
        <button className="btn btn-primary btn-xl" disabled={code.length < 6} onClick={() => onScan(code)}>
          {t('confirm')}
        </button>
      </div>
    </div>
  );
}

export default BarcodeScanner;
