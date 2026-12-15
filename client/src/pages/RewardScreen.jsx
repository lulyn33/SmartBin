import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { IconCircleCheck, IconCoins, IconLeaf, IconHeartHandshake, IconBuildingStore, IconSparkles } from '@tabler/icons-react';
import { useSession } from '../kiosk/SessionContext';
import { materialOf } from '../kiosk/materials';

const AUTO_RETURN_SECONDS = 15;

function maskPhone(p) {
  return `${p.slice(0, 3)}-XXX-${p.slice(6)}`;
}

function RewardScreen() {
  const navigate = useNavigate();
  const { t, result, items, reset } = useSession();
  const [seconds, setSeconds] = useState(AUTO_RETURN_SECONDS);

  useEffect(() => {
    if (!result) navigate('/', { replace: true });
  }, [result, navigate]);

  useEffect(() => {
    if (seconds <= 0) {
      reset();
      navigate('/', { replace: true });
      return undefined;
    }
    const id = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [seconds, navigate, reset]);

  if (!result) return null;

  const co2 = items.reduce((sum, i) => sum + materialOf(i.material).co2, 0);
  const finish = () => {
    reset();
    navigate('/', { replace: true });
  };

  return (
    <div className="screen reward-screen">
      {result.donated ? (
        <section className="reward-hero">
          <IconHeartHandshake size={110} stroke={1.4} className="brand-color" />
          <h1>{t('donatedTitle')}</h1>
          <p className="muted">{t('donatedSub')}</p>
        </section>
      ) : (
        <>
          <section className="reward-hero">
            <div className="burst"><IconCircleCheck size={110} stroke={1.6} /></div>
            <h1>{t('thanks')}</h1>
            <p className="muted mono">{maskPhone(result.phone)}</p>
            {result.isNew && (
              <span className="chip"><IconSparkles size={18} /> {t('newMember')}</span>
            )}
          </section>

          <section className="reward-cards">
            <div className="reward-card earned">
              <span>{t('earned')}</span>
              <strong>+{result.earned}</strong>
              <small>{t('points')} · {result.count} {t('items')}</small>
            </div>
            <div className="reward-card">
              <span>{t('balance')}</span>
              <strong><IconCoins size={34} /> {result.balance.toLocaleString()}</strong>
              <small>{t('points')}</small>
            </div>
          </section>

          <p className="redeem"><IconBuildingStore size={24} /> {t('redeemHint')}</p>
        </>
      )}

      <p className="impact">
        <IconLeaf size={22} /> {t('impact')} <strong>{co2.toFixed(2)}</strong> {t('impactUnit')}
      </p>

      <button className="btn btn-primary btn-xl" onClick={finish}>{t('done')}</button>
      <div className="return-bar">
        <span style={{ width: `${(seconds / AUTO_RETURN_SECONDS) * 100}%` }} />
      </div>
      <p className="muted small center">{t('returning', { s: seconds })}</p>
    </div>
  );
}

export default RewardScreen;
