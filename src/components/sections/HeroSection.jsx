import { useEffect, useState } from 'react';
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
      <div className="hero-stage">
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

        <div className="hero-content">
          <div className="hero-title-layer">
            {/* Pills */}
            <div className="hero-intro">
              <div className="live-pill">
                <span className="live-dot" />
                Available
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
            <p className="hero-description">
              I build backend systems, native mobile apps, and hardware-accelerated edge AI projects.
            </p>

          </div>

          {/* CTAs */}
          <div className="hero-actions">
            <button
              className="btn btn-hot"
              onClick={() => { audioManager.playClick(); onExploreMissions(); }}
            >
              <svg viewBox="0 0 24 24" width={18} height={18} aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>
              Explore Projects
            </button>
            <button
              className="btn btn-glass"
              onClick={() => { audioManager.playClick(); onOpenPhone(); }}
            >
              Dispatch Transmission
            </button>
          </div>

          {/* Stats */}
          <dl className="hero-stats">
            {stats.map(s => (
              <div key={s.label} style={{ minWidth:0 }}>
                <dt style={{ fontFamily:'var(--f-mono)', fontSize:'.66rem', letterSpacing:'.14em', textTransform:'uppercase', color:'var(--mute)' }}>{s.label}</dt>
                <dd style={{ margin:'2px 0 0', fontFamily:'var(--f-display)', fontSize:'clamp(1.4rem,2.8vw,2rem)', lineHeight:1, fontVariantNumeric:'tabular-nums' }}>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <span className="hero-scroll-cue" aria-hidden="true">Scroll to explore</span>
      </div>

    </section>
  );
}
