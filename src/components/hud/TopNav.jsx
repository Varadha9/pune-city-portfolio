import React, { useState, useEffect } from 'react';
import { PhoneCall, Terminal, Share2, Menu, X } from 'lucide-react';
import WantedLevel from './WantedLevel';
import RadioPlayer from './RadioPlayer';
import { audioManager } from '../../utils/audio';

export default function TopNav({ onOpenPhone, onOpenConsole, onShare, wantedRequest, cash }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = ['hero','missions','weapons','bio','feed'];
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) setActiveSection(en.target.id);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const scrollTo = (id) => {
    audioManager.playClick();
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };



  const navLinks = [
    { id: 'missions', label: 'Heists' },
    { id: 'weapons',  label: 'Arsenal' },
    { id: 'bio',      label: 'Dossier' },
    { id: 'feed',     label: 'Live Wire' },
  ];

  return (
    <header className={`topbar${scrolled ? ' solid' : ''}`}>
      <div className="topbar-inner">
        {/* Logo */}
        <a
          className="topbar-brand"
          href="#hero"
          onClick={e => { e.preventDefault(); scrollTo('hero'); }}
          style={{ fontFamily:'var(--f-display)', fontSize:'1.35rem', letterSpacing:'.04em', textTransform:'uppercase', textDecoration:'none', whiteSpace:'nowrap', display:'flex', alignItems:'center', gap:8 }}
        >
          VARAD <span style={{ color:'var(--hot)' }}>VI</span>
          <small className="brand-caption" style={{ fontFamily:'var(--f-mono)', fontSize:'.6rem', letterSpacing:'.16em', color:'var(--mute)', marginLeft:4, verticalAlign:'middle' }}>PORTFOLIO</small>
        </a>

        {/* Desktop nav */}
        <nav className="desk-nav" style={{ display:'flex', gap:4, marginLeft:'auto' }} aria-label="Sections">
          {navLinks.map(l => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={activeSection === l.id ? 'on' : ''}
              onClick={e => { e.preventDefault(); scrollTo(l.id); }}
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* HUD right */}
        <div className="topbar-controls" style={{ display:'flex', alignItems:'center', gap:10, marginLeft:12 }}>
          {/* Cash */}
          <span
            className="header-cash"
            style={{
              fontFamily:'var(--f-display)',
              fontSize:'1.2rem',
              letterSpacing:'.04em',
              color:'#7dff9a',
              textShadow:'0 0 1px #000, 0 2px 0 #0a3b1a, 0 0 14px rgba(125,255,154,.35)',
              fontVariantNumeric:'tabular-nums',
              minWidth:'4ch',
              textAlign:'right',
            }}
          >
            ${(cash || 0).toLocaleString()}
          </span>

          {/* Wanted stars */}
          <WantedLevel request={wantedRequest} />

          {/* Radio */}
          <RadioPlayer />

          {/* Phone */}
          <button
            onClick={() => { audioManager.playClick(); onOpenPhone(); }}
            style={{ width:40, height:40, display:'grid', placeItems:'center', borderRadius:'50%', background:'var(--glass-2)', border:'1px solid var(--edge)', cursor:'pointer', color:'var(--text)', transition:'border-color .2s, color .2s' }}
            className="header-phone"
            title="Open Burner Phone"
            onMouseEnter={e => { e.currentTarget.style.borderColor='var(--hot)'; e.currentTarget.style.color='var(--hot)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor='var(--edge)'; e.currentTarget.style.color='var(--text)'; }}
          >
            <PhoneCall size={18} />
          </button>

          {/* Cheat console */}
          <button
            onClick={() => { audioManager.playClick(); onOpenConsole(); }}
            style={{ width:40, height:40, display:'grid', placeItems:'center', borderRadius:'50%', background:'var(--glass-2)', border:'1px solid var(--edge)', cursor:'pointer', color:'var(--text)', transition:'border-color .2s, color .2s' }}
            title="Cheat Console"
            onMouseEnter={e => { e.currentTarget.style.borderColor='var(--sea)'; e.currentTarget.style.color='var(--sea)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor='var(--edge)'; e.currentTarget.style.color='var(--text)'; }}
          >
            <Terminal size={18} />
          </button>

          {/* Share */}
          <button
            className="header-share"
            onClick={onShare}
            style={{ width:40, height:40, display:'grid', placeItems:'center', borderRadius:'50%', background:'var(--glass-2)', border:'1px solid var(--edge)', cursor:'pointer', color:'var(--text)', transition:'border-color .2s, color .2s' }}
            title="Share"
            onMouseEnter={e => { e.currentTarget.style.borderColor='var(--hot)'; e.currentTarget.style.color='var(--hot)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor='var(--edge)'; e.currentTarget.style.color='var(--text)'; }}
          >
            <Share2 size={18} />
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(o => !o)}
            style={{ display:'none', width:40, height:40, placeItems:'center', borderRadius:'50%', background:'var(--glass-2)', border:'1px solid var(--edge)', cursor:'pointer', color:'var(--text)' }}
            className="mobile-menu-btn"
            aria-label="Section menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div style={{ background:'rgba(7,6,12,.96)', borderBottom:'1px solid var(--edge)', backdropFilter:'blur(20px)', padding:'16px 20px', display:'flex', flexDirection:'column', gap:8 }}>
          {navLinks.map(l => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={e => { e.preventDefault(); scrollTo(l.id); }}
              style={{ padding:'10px 14px', borderRadius:10, background:'var(--glass)', fontWeight:600, textDecoration:'none', color: activeSection === l.id ? 'var(--hot)' : 'var(--text)' }}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width:900px) {
          .desk-nav { display: none !important; }
          .mobile-menu-btn { display: grid !important; }
        }
      `}</style>
    </header>
  );
}
