import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { IconHandFinger, IconDroplet } from '@tabler/icons-react';
import { useSession } from '../kiosk/SessionContext';
import { ACCEPTED_ON_HOME, materialOf } from '../kiosk/materials';
import { useHidScanner } from '../kiosk/useHidScanner';
import Logo from '../components/Logo';

// Attract screen. Shown while nobody is using the bin. Touching anywhere,
// or simply scanning a bottle, starts a session.
function Home() {
  const navigate = useNavigate();
  const { t, reset } = useSession();

  useEffect(() => {
    reset();
  }, [reset]);

  useHidScanner((code) => navigate('/scan', { state: { initialBarcode: code } }));

  const steps = t('steps');

  return (
    <div className="screen home" onClick={() => navigate('/scan')}>
      <section className="hero">
        <Logo size={96} />
        <h1 className="hero-title">
          {t('heroTitle').split('\n').map((line, i) => (
            <span key={i}>{line}</span>
          ))}
        </h1>
        <p className="hero-sub">{t('heroSub')}</p>
      </section>

      <ol className="steps">
        {steps.map((s, i) => (
          <li key={i}>
            <span className="step-num">{i + 1}</span>
            <span>{s}</span>
          </li>
        ))}
      </ol>

      <section className="accepted">
        <h3>{t('accepted')}</h3>
        <div className="accepted-grid">
          {ACCEPTED_ON_HOME.map(({ key, points }) => {
            const m = materialOf(key);
            const Icon = m.icon;
            return (
              <div key={key} className="accepted-tile" style={{ '--c': m.color, '--t': m.tint }}>
                <Icon size={40} stroke={1.6} />
                <span className="accepted-name">{t('materials')[key]}</span>
                <span className="accepted-pts">
                  {points} <small>{t('perItem')}</small>
                </span>
              </div>
            );
          })}
        </div>
        <p className="note"><IconDroplet size={18} /> {t('emptyFirst')}</p>
        <p className="note muted">{t('notAccepted')}</p>
      </section>

      <button className="btn btn-primary btn-xl start-btn pulse">
        <IconHandFinger size={30} />
        {t('tapToStart')}
      </button>
    </div>
  );
}

export default Home;
