import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { IconChevronLeft, IconHeartHandshake, IconLoader2, IconShieldLock } from '@tabler/icons-react';
import { verifyUser, registerUser, rewardUser } from '../services/api';
import { useSession } from '../kiosk/SessionContext';
import Keypad from '../components/Keypad';

const PHONE_RE = /^0[0-9]{9}$/;

function formatPhone(p) {
  const parts = [p.slice(0, 3), p.slice(3, 6), p.slice(6, 10)].filter(Boolean);
  return parts.join('-');
}

// Phone-number only, no name or password: at a kiosk the customer has no
// keyboard and only a few seconds. Unknown numbers are enrolled on the spot.
function PhoneVerification() {
  const navigate = useNavigate();
  const { t, items, totalPoints, setResult } = useSession();
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  // How many items are already credited, so a retry after a network error
  // never awards the same bottle twice.
  const credited = useRef({ phone: null, count: 0, earned: 0, balance: 0 });

  useEffect(() => {
    if (items.length === 0) navigate('/scan', { replace: true });
  }, [items.length, navigate]);

  const submit = async () => {
    if (!PHONE_RE.test(phone)) {
      setError(t('phoneInvalid'));
      return;
    }
    setBusy(true);
    setError('');
    try {
      let isNew = false;
      try {
        await verifyUser(phone);
      } catch (err) {
        if (err.response?.status !== 404) throw err;
        await registerUser({ name: `Member ${phone.slice(-4)}`, phone });
        isNew = true;
      }

      const c = credited.current;
      if (c.phone !== phone) Object.assign(c, { phone, count: 0, earned: 0, balance: 0 });
      while (c.count < items.length) {
        const res = await rewardUser(phone, items[c.count].barcode);
        c.earned += res.earnedPoints || 0;
        c.balance = res.totalPoints ?? c.balance;
        c.count += 1;
      }

      setResult({ phone, earned: c.earned, balance: c.balance, isNew, count: items.length });
      navigate('/reward', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || t('networkError'));
      setBusy(false);
    }
  };

  const donate = () => {
    setResult({ donated: true, count: items.length, earned: totalPoints });
    navigate('/reward', { replace: true });
  };

  const update = (fn) => {
    setError('');
    setPhone(fn);
  };

  if (busy) {
    return (
      <div className="screen center-screen">
        <IconLoader2 size={96} className="spin brand-color" />
        <h2>{t('processing')}</h2>
      </div>
    );
  }

  return (
    <div className="screen phone-screen">
      <section className="phone-head">
        <div className="you-get">
          <span>{t('youGet')}</span>
          <strong>{totalPoints}</strong>
          <span>{t('points')}</span>
        </div>
        <h1>{t('phoneTitle')}</h1>
        <p className="muted">{t('phoneSub')}</p>
      </section>

      <div className={`display-field phone-display ${error ? 'has-error' : ''}`}>
        {phone ? formatPhone(phone) : <span className="placeholder">0XX-XXX-XXXX</span>}
      </div>
      {error && <div className="alert">{error}</div>}

      <Keypad
        onDigit={(d) => update((p) => (p.length < 10 ? p + d : p))}
        onBackspace={() => update((p) => p.slice(0, -1))}
        onClear={() => update('')}
      />

      <button className="btn btn-primary btn-xl" disabled={phone.length !== 10} onClick={submit}>
        {t('confirm')}
      </button>

      <div className="action-bar">
        <button className="btn btn-quiet" onClick={() => navigate('/scan')}>
          <IconChevronLeft size={22} /> {t('back')}
        </button>
        <button className="btn btn-quiet" onClick={donate}>
          <IconHeartHandshake size={22} /> {t('skip')}
        </button>
      </div>

      <p className="pdpa"><IconShieldLock size={16} /> {t('pdpa')}</p>
    </div>
  );
}

export default PhoneVerification;
