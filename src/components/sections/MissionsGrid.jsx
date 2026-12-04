import React, { useState } from 'react';
import { PROJECTS_DATA } from '../../data/projects';
import { audioManager } from '../../utils/audio';

const CATS = ['ALL', ...new Set(PROJECTS_DATA.map(project => project.category))];

export default function MissionsGrid({ onSelectMission, onCashEarned }) {
  const [filter, setFilter] = useState('ALL');

  const filtered = filter === 'ALL' ? PROJECTS_DATA : PROJECTS_DATA.filter(p => p.category === filter);

  const handleLaunch = (e, p) => {
    audioManager.playClick();
    // cash pop
    const pop = document.createElement('div');
    pop.className = 'cash-pop';
    pop.textContent = '+$' + Number(p.reward.replace(/[^0-9]/g,'')).toLocaleString();
    pop.style.left = e.clientX + 'px';
    pop.style.top  = (e.clientY - 20) + 'px';
    document.body.appendChild(pop);
    setTimeout(() => pop.remove(), 1000);
    onCashEarned?.(500);
    onSelectMission(p);
  };

  const addPing = (e, el) => {
    const r = el.getBoundingClientRect();
    const ping = document.createElement('span');
    ping.className = 'ping';
    ping.style.left = (e.clientX - r.left) + 'px';
    ping.style.top  = (e.clientY - r.top)  + 'px';
    el.appendChild(ping);
    setTimeout(() => ping.remove(), 900);
  };

  return (
    <section className="sec" id="missions">
      <div style={{ maxWidth:1180, margin:'0 auto', padding:'0 20px' }}>
        {/* Header */}
        <div className="sec-head reveal">
          <span className="kicker kicker-hot">Pune City Heists &amp; Contracts</span>
          <h2 className="display">Mission <em>Dossiers</em></h2>
          <p style={{ color:'var(--mute)', margin:0 }}>Select a classified mission to launch the architectural debrief.</p>
        </div>

        {/* Filters */}
        <div style={{ display:'flex', flexWrap:'wrap', gap:8, marginBottom:32 }}>
          {CATS.map(cat => (
            <button
              key={cat}
              aria-pressed={filter === cat}
              onClick={() => { audioManager.playClick(); setFilter(cat); }}
              style={{
                minHeight:40, padding:'0 18px', borderRadius:999,
                border:`1px solid ${filter === cat ? 'var(--hot)' : 'var(--edge)'}`,
                background: filter === cat ? 'var(--hot)' : 'var(--glass)',
                color: filter === cat ? '#fff' : 'var(--mute)',
                cursor:'pointer', fontWeight:600, fontSize:'.85rem',
                transition:'all .2s',
              }}
            >
              {cat === 'ALL' ? 'All Contracts' : cat.split('&')[0].trim()}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(min(100%, 320px),1fr))', gap:18 }}>
          {filtered.map(p => (
            <article
              key={p.id}
              className="card reveal"
              style={{ display:'flex', flexDirection:'column', justifyContent:'space-between', padding:'24px' }}
              onPointerEnter={e => addPing(e, e.currentTarget)}
            >
              {/* Accent glow */}
              <div style={{ position:'absolute', top:-40, right:-40, width:120, height:120, borderRadius:'50%', background:p.color, filter:'blur(40px)', opacity:.18, pointerEvents:'none' }} />

              <div>
                {/* Top row */}
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', paddingBottom:12, marginBottom:16, borderBottom:'1px solid var(--edge)' }}>
                  <span style={{ fontFamily:'var(--f-mono)', fontSize:'.68rem', letterSpacing:'.14em', textTransform:'uppercase', color:'var(--mute)' }}>{p.code}</span>
                  <span style={{ padding:'3px 8px', borderRadius:6, background:'rgba(255,79,154,.15)', border:'1px solid rgba(255,79,154,.3)', fontFamily:'var(--f-mono)', fontSize:'.65rem', fontWeight:700, letterSpacing:'.1em', textTransform:'uppercase', color:'var(--hot)' }}>{p.badge}</span>
                </div>

                {/* Title */}
                <h3 style={{ fontFamily:'var(--f-display)', fontWeight:400, fontSize:'1.4rem', textTransform:'uppercase', lineHeight:1, margin:'0 0 6px', transition:'color .2s' }}
                  onMouseEnter={e => e.currentTarget.style.color='var(--hot)'}
                  onMouseLeave={e => e.currentTarget.style.color=''}
                >{p.title}</h3>
                <p style={{ fontFamily:'var(--f-mono)', fontSize:'.72rem', color:'var(--sea)', fontWeight:600, margin:'0 0 10px', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{p.subtitle}</p>
                <p style={{ fontSize:'.88rem', color:'var(--mute)', lineHeight:1.6, margin:'0 0 16px', display:'-webkit-box', WebkitLineClamp:3, WebkitBoxOrient:'vertical', overflow:'hidden' }}>{p.summary}</p>

                {/* Tech badges */}
                <div style={{ display:'flex', flexWrap:'wrap', gap:6, marginBottom:20 }}>
                  {p.techStack.slice(0,4).map(t => (
                    <span key={t} style={{ padding:'3px 8px', borderRadius:6, background:'rgba(255,255,255,.05)', border:'1px solid var(--edge)', fontFamily:'var(--f-mono)', fontSize:'.65rem', color:'var(--mute)' }}>{t}</span>
                  ))}
                  {p.techStack.length > 4 && (
                    <span style={{ padding:'3px 8px', borderRadius:6, background:'rgba(255,255,255,.05)', border:'1px solid var(--edge)', fontFamily:'var(--f-mono)', fontSize:'.65rem', color:'var(--mute)' }}>+{p.techStack.length - 4}</span>
                  )}
                </div>
              </div>

              {/* Bottom */}
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', paddingTop:16, borderTop:'1px solid var(--edge)' }}>
                <div>
                  <p style={{ fontFamily:'var(--f-mono)', fontSize:'.62rem', textTransform:'uppercase', color:'var(--mute)', margin:0 }}>Reward</p>
                  <p style={{ fontFamily:'var(--f-display)', fontSize:'1.1rem', color:'#7dff9a', margin:0 }}>{p.reward}</p>
                </div>
                <button
                  className="btn btn-hot btn-sm"
                  onClick={e => handleLaunch(e, p)}
                >
                  Launch →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
