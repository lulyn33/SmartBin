import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { IconHelp } from '@tabler/icons-react';
import Logo, { PartnerLogo } from './Logo';
import { useSession } from '../kiosk/SessionContext';

const IDLE_MS = 45000;      // no touch for this long → ask "still there?"
const WARNING_SECONDS = 10; // then reset to the start screen

const BRANCH = import.meta.env.VITE_STORE_BRANCH || '00000';

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="clock">
      {now.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })}
    </span>
  );
}

function KioskShell({ children }) {
  const { t, lang, setLang, reset } = useSession();
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [warning, setWarning] = useState(null);
  const idleTimer = useRef(null);

  // Auto-reset after inactivity so the next customer never sees the
  // previous person's phone number or items.
  useEffect(() => {
    if (isHome) {
      setWarning(null);
      return undefined;
    }
    const arm = () => {
      clearTimeout(idleTimer.current);
      setWarning(null);
      idleTimer.current = setTimeout(() => setWarning(WARNING_SECONDS), IDLE_MS);
    };
    arm();
    const events = ['pointerdown', 'keydown'];
    events.forEach((e) => window.addEventListener(e, arm));
    return () => {
      clearTimeout(idleTimer.current);
      events.forEach((e) => window.removeEventListener(e, arm));
    };
  }, [isHome, location.pathname]);

  useEffect(() => {
    if (warning === null) return undefined;
    if (warning <= 0) {
      reset();
      navigate('/');
      return undefined;
    }
    const id = setTimeout(() => setWarning((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [warning, navigate, reset]);

  return (
    <div className="kiosk">
      <header className="kiosk-header">
        <div className="brand">
          <Logo size={52} />
          <span>
            <strong>{t('brand')}</strong>
            <small>{t('brandSub')}</small>
          </span>
          <PartnerLogo />
        </div>
        <div className="header-right">
          <span className="branch">{t('branch')} {BRANCH}</span>
          <Clock />
          <div className="lang-toggle" role="group" aria-label="Language">
            <button className={lang === 'th' ? 'active' : ''} onClick={() => setLang('th')}>ไทย</button>
            <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>EN</button>
          </div>
        </div>
      </header>
      <div className="stripes" aria-hidden="true"><i /><i /><i /></div>

      <main className="kiosk-main">{children}</main>

      <footer className="kiosk-footer">
        <div className="stripes" aria-hidden="true"><i /><i /><i /></div>
        <p><IconHelp size={18} /> {t('help')}</p>
      </footer>

      {warning !== null && warning > 0 && (
        <div className="overlay" onPointerDown={(e) => e.stopPropagation()}>
          <div className="sheet sheet-center">
            <div className="countdown-ring">{warning}</div>
            <h2>{t('stillThere')}</h2>
            <p className="muted">{t('stillThereSub', { s: warning })}</p>
            <button className="btn btn-primary btn-xl" onClick={() => setWarning(null)}>
              {t('continue')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default KioskShell;
