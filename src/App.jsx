import React, { useState, useEffect, useCallback } from 'react';
import LoadingScreen from './components/LoadingScreen';
import TopNav from './components/hud/TopNav';
import HeroSection from './components/sections/HeroSection';
import MissionsGrid from './components/sections/MissionsGrid';
import WeaponWheel from './components/sections/WeaponWheel';
import CharacterBio from './components/sections/CharacterBio';
import LeonidaFeed from './components/sections/LeonidaFeed';
import BurnerPhone from './components/sections/BurnerPhone';
import MissionModal from './components/sections/MissionModal';
import CheatCodeConsole from './components/eastereggs/CheatCodeConsole';
import { audioManager } from './utils/audio';
import { PROTAGONIST_PROFILE } from './data/skills';

export default function App() {
  const [isLoaded, setIsLoaded]         = useState(false);
  const [isTurbo, setIsTurbo]           = useState(false);
  const [selectedMission, setSelectedMission] = useState(null);
  const [isPhoneOpen, setIsPhoneOpen]   = useState(false);
  const [isConsoleOpen, setIsConsoleOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [wantedRequest, setWantedRequest] = useState(0);
  const [notice, setNotice] = useState('');
  const [cash, setCash]                 = useState(0);

  const toggleTurbo = useCallback(() => setIsTurbo(enabled => !enabled), []);
  const requestWanted = useCallback(() => setWantedRequest(request => request + 1), []);

  // Cash helper
  const addCash = (n, x, y) => {
    setCash(c => c + n);
    if (x != null) {
      const pop = document.createElement('div');
      pop.className = 'cash-pop';
      pop.textContent = '+$' + n.toLocaleString();
      pop.style.left = x + 'px';
      pop.style.top  = (y - 20) + 'px';
      document.body.appendChild(pop);
      setTimeout(() => pop.remove(), 1000);
    }
  };

  // Global click → earn $10
  useEffect(() => {
    if (!isLoaded) return;
    const onClick = (e) => {
      const t = e.target.closest('button, a, .btn');
      if (!t) return;
      addCash(10, e.clientX, e.clientY);
    };
    window.addEventListener('click', onClick);
    return () => window.removeEventListener('click', onClick);
  }, [isLoaded]);

  // Scroll section tracking
  useEffect(() => {
    if (!isLoaded) return;
    const sections = ['hero','missions','weapons','bio','feed'];
    const handleScroll = () => {
      const pos = window.scrollY + 300;
      for (const s of sections) {
        const el = document.getElementById(s);
        if (el && pos >= el.offsetTop && pos < el.offsetTop + el.offsetHeight) {
          setActiveSection(s);
          break;
        }
      }
    };
    if (location.hash) {
      try {
        document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
      } catch {
        // Ignore malformed fragments.
      }
    }
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isLoaded]);

  // Reveal animation observer
  useEffect(() => {
    if (!isLoaded || !('IntersectionObserver' in window)) return;
    const rv = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.remove('pre'); rv.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach(el => {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add('pre');
        rv.observe(el);
      }
    });
    return () => rv.disconnect();
  }, [isLoaded]);

  useEffect(() => {
    if (!notice) return;
    const timeout = setTimeout(() => setNotice(''), 3200);
    return () => clearTimeout(timeout);
  }, [notice]);

  const copySiteLink = async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      setNotice('Link copied');
    } catch {
      window.prompt('Copy this portfolio link', location.href);
    }
  };

  const shareSite = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Varad Mandhare Portfolio', url: location.href });
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    await copySiteLink();
  };

  if (!isLoaded) return <LoadingScreen onComplete={() => setIsLoaded(true)} />;

  return (
    <div style={{ minHeight:'100vh', background:'var(--ink)', color:'var(--text)' }}>
      <div className={`toast-bar${notice ? ' show' : ''}`} role="status">{notice}</div>

      <TopNav
        wantedRequest={wantedRequest}
        onShare={shareSite}
        onOpenPhone={() => setIsPhoneOpen(true)}
        onOpenConsole={() => setIsConsoleOpen(true)}
        cash={cash}
      />

      <HeroSection
        isTurbo={isTurbo}
        onExploreMissions={() => document.getElementById('missions')?.scrollIntoView({ behavior:'smooth' })}
        onOpenPhone={() => setIsPhoneOpen(true)}
      />

      <MissionsGrid
        onSelectMission={setSelectedMission}
        onCashEarned={(n) => setCash(c => c + n)}
      />

      <WeaponWheel />
      <CharacterBio />
      <LeonidaFeed />

      <MissionModal mission={selectedMission} onClose={() => setSelectedMission(null)} />
      <BurnerPhone isOpen={isPhoneOpen} onClose={() => setIsPhoneOpen(false)} />
      <CheatCodeConsole
        isOpen={isConsoleOpen}
        onClose={() => setIsConsoleOpen(false)}
        onToggleTurbo={toggleTurbo}
        isTurbo={isTurbo}
        onWanted={requestWanted}
      />

      {/* Footer */}
      <footer style={{ paddingBlock:'64px 40px', background:'linear-gradient(180deg,var(--ink),#120b1e)', borderTop:'1px solid var(--edge)' }}>
        <div style={{ maxWidth:1180, margin:'0 auto', padding:'0 20px' }}>
          {/* Share row */}
          <div style={{ display:'flex', flexWrap:'wrap', alignItems:'center', justifyContent:'space-between', gap:16, padding:'22px 24px', borderRadius:16, background:'var(--glass)', border:'1px solid var(--edge)', marginBottom:28 }}>
            <p style={{ margin:0, fontWeight:600, fontSize:'1.05rem' }}>Building something? Send this to your crew.</p>
            <div style={{ display:'flex', gap:10 }}>
              <button className="btn btn-hot btn-sm" onClick={shareSite}>Share site</button>
              <button className="btn btn-glass btn-sm" onClick={copySiteLink}>Copy link</button>
            </div>
          </div>

          {/* Creator */}
          <div className="creator-card" style={{ display:'grid', gridTemplateColumns:'auto minmax(0,1fr)', gap:'clamp(20px,4vw,48px)', alignItems:'center', padding:'clamp(24px,4vw,48px)', borderRadius:24, border:'1px solid var(--edge)', background:'radial-gradient(80% 120% at 0% 0%,rgba(255,79,154,.16),transparent 60%),radial-gradient(80% 120% at 100% 100%,rgba(46,230,214,.1),transparent 60%),var(--ink-2)', marginBottom:28 }}>
            <div style={{ width:'clamp(80px,14vw,140px)', aspectRatio:1, borderRadius:'50%', display:'grid', placeItems:'center', fontFamily:'var(--f-display)', fontSize:'clamp(2rem,5vw,3.5rem)', color:'#fff', background:'linear-gradient(135deg,var(--hot),var(--mango))', boxShadow:'0 20px 60px -15px rgba(255,79,154,.7)' }}>VM</div>
            <div>
              <span style={{ fontFamily:'var(--f-mono)', fontSize:'.7rem', letterSpacing:'.16em', textTransform:'uppercase', color:'var(--hot)' }}>Behind the portfolio</span>
              <h2 className="display" style={{ fontSize:'clamp(1.8rem,4vw,3rem)', margin:'.15em 0 .3em' }}>Made by a <em style={{ fontStyle:'normal', fontFamily:'var(--f-script)', textTransform:'none', color:'var(--sea)', fontSize:'1.1em' }}>builder</em></h2>
              <p style={{ color:'#e3dbe9', maxWidth:'62ch', margin:'0 0 12px' }}>Hi, I'm Varad Mandhare — a backend systems engineer and mobile architect. I built this portfolio to showcase high-throughput microservices, native mobile apps, and edge AI projects. Hand-crafted with React, Three.js, and Web Audio API.</p>
              <div style={{ display:'flex', flexWrap:'wrap', gap:10, marginTop:18 }}>
                <a href={PROTAGONIST_PROFILE.contacts.github} target="_blank" rel="noreferrer" className="btn btn-glass btn-sm">GitHub ↗</a>
                <a href={PROTAGONIST_PROFILE.contacts.linkedin} target="_blank" rel="noreferrer" className="btn btn-glass btn-sm">LinkedIn ↗</a>
                <a href={`mailto:${PROTAGONIST_PROFILE.contacts.email}`} className="btn btn-glass btn-sm">Email ↗</a>
              </div>
            </div>
          </div>

          <div style={{ textAlign:'center', paddingTop:28, borderTop:'1px solid var(--edge)' }}>
            <p style={{ fontFamily:'var(--f-mono)', fontSize:'.65rem', letterSpacing:'.2em', textTransform:'uppercase', color:'var(--mute)', margin:'0 0 4px' }}>Designed &amp; built by</p>
            <strong style={{ fontFamily:'var(--f-script)', fontWeight:400, fontSize:'clamp(2.4rem,7vw,3.6rem)', lineHeight:1.1, color:'var(--hot)', textShadow:'0 0 12px rgba(255,79,154,.8), 0 0 40px rgba(255,79,154,.45)', display:'block' }}>Varad Mandhare</strong>
            <small style={{ fontFamily:'var(--f-mono)', fontSize:'.68rem', letterSpacing:'.12em', color:'var(--mute)' }}>© {new Date().getFullYear()} · GTA VI Inspired Portfolio · Pune City</small>
          </div>
        </div>
      </footer>

      {/* Mobile tab bar */}
      <nav className="tabbar" aria-label="Quick sections">
        {[
          { href:'#missions', label:'Heists',  icon:<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.8"/><circle cx="12" cy="12" r="3"/></svg> },
          { href:'#weapons',  label:'Arsenal', icon:<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z" fill="currentColor"/></svg> },
          { href:'#bio',      label:'Dossier', icon:<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" strokeWidth="1.8"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg> },
          { href:'#feed',     label:'Wire',    icon:<svg viewBox="0 0 24 24"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Zm0 0v14m6-12v14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/></svg> },
          { href:'#',         label:'Phone',   icon:<svg viewBox="0 0 24 24"><rect x="6" y="2.5" width="12" height="19" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8"/><path d="M10.5 18.5h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>, onClick: (e) => { e.preventDefault(); setIsPhoneOpen(true); } },
        ].map(item => (
          <a
            key={item.label}
            href={item.href}
            className={activeSection === item.href.slice(1) ? 'on' : ''}
            onClick={item.onClick || (() => audioManager.playClick())}
          >
            {item.icon}
            {item.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
