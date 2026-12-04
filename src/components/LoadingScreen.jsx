import React, { useState, useEffect, useCallback } from 'react';
import neonBoulevard from '../assets/neon-boulevard.webp';
import { audioManager } from '../utils/audio';

const TIPS = [
  'Tip: Type TURBO anywhere to speed up the hero camera motion.',
  'Tip: Click the wanted stars to trigger a 5-star police chase.',
  'Tip: Open the burner phone to compose an email.',
  'Tip: Type VARAD anywhere for a developer easter egg.',
  'Tip: The weapon wheel holds Varad\'s full technical arsenal.',
];

export default function LoadingScreen({ onComplete }) {
  const [phase, setPhase] = useState('title'); // 'title' | 'loading'
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [tip] = useState(() => TIPS[Math.floor(Math.random() * TIPS.length)]);

  // Start loading when user presses
  const startLoading = useCallback(() => {
    if (phase !== 'title') return;
    audioManager.playTransition();
    setPhase('loading');
    let p = 0;
    const iv = setInterval(() => {
      p = Math.min(100, p + 4 + Math.random() * 9);
      setProgress(p);
      if (p >= 100) {
        clearInterval(iv);
        setTimeout(() => {
          setLeaving(true);
          setTimeout(onComplete, 700);
        }, 250);
      }
    }, 120);
  }, [onComplete, phase]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Tab' || e.key === 'Shift' || e.ctrlKey || e.metaKey || e.altKey) return;
      e.preventDefault();
      startLoading();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [startLoading]);

  return (
    <div className={`boot-overlay${leaving ? ' boot-leaving' : ''}`}>
      {/* ── TITLE SCREEN ── */}
      {phase === 'title' && (
        <>
          <div className="boot-art">
            <img src={neonBoulevard} alt="" className="on" fetchPriority="high" />
          </div>
          <div className="boot-shade" />
          <div className="letterbox" />
          <div className="grain" />

          {/* Center content */}
          <div style={{ position:'relative', zIndex:3, display:'flex', flexDirection:'column', alignItems:'center', textAlign:'center', padding:'0 20px' }}>
            <span className="boot-kicker">Backend Engineering · DevOps · Test Automation</span>
            <p style={{ margin:'10px 0 0', display:'flex', flexDirection:'column', alignItems:'center' }}>
              <span className="boot-subtitle">Varad Mandhare</span>
            </p>
            <button className="press-btn" onClick={startLoading} type="button">
              <span>Press any key to start</span>
            </button>
          </div>

          <div className="boot-foot">
            <span>Portfolio · Pune City</span>
            <span>GTA VI Inspired Experience</span>
          </div>
        </>
      )}

      {/* ── LOADING SCREEN ── */}
      {phase === 'loading' && (
        <>
          <div className="boot-art" style={{ position:'absolute', inset:0 }}>
            <img src={neonBoulevard} alt="" className="on" style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover' }} />
          </div>
          <div style={{ position:'absolute', inset:0, background:'linear-gradient(180deg,rgba(0,0,0,0) 55%,rgba(0,0,0,.85))' }} />
          <div className="grain" />

          <p className="load-tip">{tip}</p>
          <div className="load-spinner">
            <span className="load-ring" />
            <span>Loading</span>
          </div>
          <div className="load-bar">
            <div className="load-bar-fill" style={{ width: `${progress}%` }} />
          </div>
        </>
      )}
    </div>
  );
}
