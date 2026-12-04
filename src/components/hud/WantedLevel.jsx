import React, { useEffect, useState } from 'react';
import { audioManager } from '../../utils/audio';

export default function WantedLevel({ request }) {
  const [level, setLevel] = useState({ stars: 1, request: 0 });
  const [finishedAlert, setFinishedAlert] = useState(null);

  const stars = level.request === request ? level.stars : 5;
  const alerting = Boolean((request || level.triggered) &&
    (finishedAlert?.request !== request || finishedAlert.level !== level));

  useEffect(() => {
    if (!request && !level.triggered) return;
    audioManager.playWantedAlert(stars);
    const timer = setTimeout(() => setFinishedAlert({ request, level }), 2400);
    return () => clearTimeout(timer);
  }, [level, request, stars]);

  return (
    <div className="wanted-controls" style={{ display:'flex', alignItems:'center', gap:3, padding:'6px 10px', borderRadius:8, background:'rgba(0,0,0,.5)', border:'1px solid var(--edge)' }}>
      {[1,2,3,4,5].map(i => {
        const lit = i <= stars;
        return (
          <button
            key={i}
            aria-label={`Wanted level ${i}`}
            aria-pressed={i === stars}
            onClick={() => setLevel({ stars: i === stars ? Math.max(1, stars - 1) : i, request, triggered: true })}
            style={{ background:'none', border:'none', cursor:'pointer', padding:1, transition:'transform .15s' }}
            onMouseEnter={e => e.currentTarget.style.transform='scale(1.3)'}
            onMouseLeave={e => e.currentTarget.style.transform='scale(1)'}
          >
            <svg
              viewBox="0 0 24 24"
              width={14} height={14}
              style={{ filter: lit ? 'drop-shadow(0 0 4px rgba(255,190,59,.8))' : 'none', animation: alerting && lit ? 'starblink 1s ease 1' : 'none' }}
            >
              <path
                d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z"
                fill={lit ? '#ffa24c' : 'rgba(255,255,255,.16)'}
                style={{ transition:'fill .3s' }}
              />
            </svg>
          </button>
        );
      })}

      {alerting && (
        <div style={{ position:'fixed', inset:0, pointerEvents:'none', zIndex:50, animation:'sirenFlash 2.4s linear', mixBlendMode:'screen', opacity:.15 }}>
          <div style={{ width:'100%', height:'100%', background:'linear-gradient(90deg,#ff0000,transparent,#0000ff)', animation:'sirenSpin 2s linear infinite' }} />
        </div>
      )}

      <style>{`
        @keyframes starblink { 0%,100%{transform:scale(1)} 50%{transform:scale(1.3)} }
        @keyframes sirenFlash { 0%,100%{opacity:.15} 50%{opacity:.25} }
        @keyframes sirenSpin  { to{transform:rotate(360deg)} }
      `}</style>
    </div>
  );
}
