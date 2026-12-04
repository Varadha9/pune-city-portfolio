import React, { useState, useEffect } from 'react';
import { Clapperboard, PhoneCall, Terminal, Share2, Menu, X } from 'lucide-react';
import WantedLevel from './WantedLevel';
import RadioPlayer from './RadioPlayer';
import { audioManager } from '../../utils/audio';

export default function TopNav({ onOpenPhone, onOpenConsole, onShare, wantedRequest, cinematicAudio, onToggleCinematicAudio, isProjects = false }) {
  const portfolioPath = isProjects ? '../' : './';
  const projectsPath = isProjects ? './' : './projects/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (isProjects || !('IntersectionObserver' in window)) return;
    const sections = ['hero','weapons','bio','feed'];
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
  }, [isProjects]);

  const scrollTo = (id) => {
    audioManager.playClick();
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView();
  };

  const openSection = (event, id) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (isProjects) {
      audioManager.playTransition();
      return;
    }
    event.preventDefault();
    scrollTo(id);
  };

  const navLinks = [
    { id: 'weapons',  label: 'Arsenal' },
    { id: 'bio',      label: 'Dossier' },
    { id: 'feed',     label: 'City Wire' },
  ];

  return (
    <header className={`topbar${scrolled ? ' solid' : ''}`}>
      <div className="topbar-inner">
        {/* Logo */}
        <a
          className="topbar-brand"
          href={`${portfolioPath}#hero`}
          onClick={event => openSection(event, 'hero')}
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
              href={`${portfolioPath}#${l.id}`}
              className={activeSection === l.id ? 'on' : ''}
              onClick={event => openSection(event, l.id)}
            >
              {l.label}
            </a>
          ))}
          <a href={projectsPath} onClick={() => audioManager.playTransition()} className={isProjects ? 'on' : ''} aria-current={isProjects ? 'page' : undefined}>All Projects</a>
        </nav>

        {/* HUD right */}
        <div className="topbar-controls" style={{ display:'flex', alignItems:'center', gap:10, marginLeft:12 }}>
          {/* Wanted stars */}
          <WantedLevel request={wantedRequest} />

          {/* Radio */}
          <RadioPlayer />

          <button type="button" className="cinematic-audio-toggle" aria-label="Cinematic Audio"
            aria-pressed={cinematicAudio} title={cinematicAudio ? 'Cinematic Audio on' : 'Cinematic Audio off'}
            onClick={onToggleCinematicAudio}>
            <Clapperboard size={18} aria-hidden="true" />
          </button>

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
              href={`${portfolioPath}#${l.id}`}
              onClick={event => openSection(event, l.id)}
              style={{ padding:'10px 14px', borderRadius:10, background:'var(--glass)', fontWeight:600, textDecoration:'none', color: activeSection === l.id ? 'var(--hot)' : 'var(--text)' }}
            >
              {l.label}
            </a>
          ))}
          <a href={projectsPath} onClick={() => audioManager.playTransition()} aria-current={isProjects ? 'page' : undefined} style={{ padding:'10px 14px', borderRadius:10, background:'var(--glass)', fontWeight:600, textDecoration:'none', color:isProjects ? 'var(--hot)' : 'var(--text)' }}>All Projects</a>
          <button type="button" className="cinematic-audio-menu" aria-pressed={cinematicAudio}
            onClick={onToggleCinematicAudio}>
            <Clapperboard size={16} aria-hidden="true" /> Cinematic Audio
          </button>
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
