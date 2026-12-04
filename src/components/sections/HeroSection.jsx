import React, { useEffect, useState } from 'react';
import neonBoulevard from '../../assets/neon-boulevard.webp';
import { audioManager } from '../../utils/audio';

export default function HeroSection({ onExploreMissions, onOpenPhone, isTurbo }) {
  const [puneTime, setPuneTime] = useState('--:--');
  const [puneIcon, setPuneIcon] = useState('☾');

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setPuneTime(now.toLocaleTimeString('en-US', { timeZone:'Asia/Kolkata', hour:'numeric', minute:'2-digit' }));
      const h = +now.toLocaleString('en-US', { timeZone:'Asia/Kolkata', hour:'numeric', hour12:false }) % 24;
      setPuneIcon(h >= 6 && h < 18 ? '☀' : '☾');
    };
    tick();
    const t = setInterval(tick, 30000);
    return () => clearInterval(t);
  }, []);

  const stats = [
    { label: 'Primary Stack',   value: 'Java 25 + Kafka' },
    { label: 'Mobile',          value: 'Android & iOS' },
    { label: 'DevOps',          value: 'Docker & CI/CD' },
    { label: 'Edge AI',         value: 'Jetson & CUDA' },
  ];

  return (
    <section className="hero" id="hero">
      <div className="hero-media">
        <img
          key={isTurbo ? "turbo" : "normal"}
          src={neonBoulevard}
          alt=""
          className={`hero-slide is-on${isTurbo ? ' turbo' : ''}`}
          fetchPriority="high"
        />
      </div>

      {/* Shade */}
      <div className="hero-shade" />

      {/* Film grain */}
      <div className="grain" />

      {/* Content */}
      <div style={{ maxWidth:1180, margin:'0 auto', padding:'120px 20px clamp(40px,8vh,88px)', width:'100%' }}>
        {/* Pills */}
        <div style={{ display:'flex', flexWrap:'wrap', gap:8, marginBottom:0 }}>
          <div className="live-pill">
            <span className="live-dot" />
            Available for hire · Backend &amp; Mobile
          </div>
          <div className="live-pill">
            <span style={{ color:'var(--mango)' }}>{puneIcon}</span>
            Pune City&nbsp;<b style={{ fontWeight:600, color:'var(--text)', fontVariantNumeric:'tabular-nums', letterSpacing:'.04em' }}>{puneTime}</b>
          </div>
        </div>

        {/* Title */}
        <h1 className="hero-title">
          Varad <span className="big">Mandhare</span>
        </h1>

        {/* Lede */}
        <p style={{ maxWidth:'52ch', fontSize:'clamp(1rem,1.6vw,1.15rem)', color:'#e9e1ee', margin:'18px 0 0', textShadow:'0 1px 20px rgba(0,0,0,.6)' }}>
          I build backend systems, native mobile apps, and hardware-accelerated edge AI projects.
        </p>

        {/* CTAs */}
        <div style={{ display:'flex', flexWrap:'wrap', gap:12, marginTop:26 }}>
          <button
            className="btn btn-hot"
            onClick={() => { audioManager.playClick(); onExploreMissions(); }}
          >
            <svg viewBox="0 0 24 24" width={18} height={18} aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>
            View Heists
          </button>
          <button
            className="btn btn-glass"
            onClick={() => { audioManager.playClick(); onOpenPhone(); }}
          >
            Dispatch Transmission
          </button>
        </div>

        {/* Stats */}
        <dl className="hero-stats" style={{ display:'grid', gridTemplateColumns:'repeat(4,minmax(0,auto))', gap:'10px 36px', margin:'36px 0 0', justifyContent:'start' }}>
          {stats.map(s => (
            <div key={s.label} style={{ minWidth:0 }}>
              <dt style={{ fontFamily:'var(--f-mono)', fontSize:'.66rem', letterSpacing:'.14em', textTransform:'uppercase', color:'var(--mute)' }}>{s.label}</dt>
              <dd style={{ margin:'2px 0 0', fontFamily:'var(--f-display)', fontSize:'clamp(1.4rem,2.8vw,2rem)', lineHeight:1, fontVariantNumeric:'tabular-nums' }}>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>

    </section>
  );
}
