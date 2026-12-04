import React, { useState } from 'react';
import { WEAPON_CATEGORIES } from '../../data/skills';
import { Flame, Zap, Shield, Cpu, Target } from 'lucide-react';
import { audioManager } from '../../utils/audio';

const ICONS = { Flame: <Flame size={22}/>, Zap: <Zap size={22}/>, Shield: <Shield size={22}/>, Cpu: <Cpu size={22}/> };
const ANGLES = [270, 0, 90, 180];

export default function WeaponWheel() {
  const [idx, setIdx] = useState(0);
  const cat = WEAPON_CATEGORIES[idx];

  const select = (i) => { if (i !== idx) { audioManager.playClick(); setIdx(i); } };

  return (
    <section className="sec" id="weapons">
      <div style={{ maxWidth:1180, margin:'0 auto', padding:'0 20px' }}>
        <div className="sec-head reveal">
          <span className="kicker" style={{ color:'var(--sea)' }}>Ammu-Nation System Arsenal</span>
          <h2 className="display">Weapon <em>Wheel</em></h2>
          <p style={{ color:'var(--mute)', margin:0 }}>Select a loadout category to inspect technical firepower.</p>
        </div>

        <div className="weapon-layout" style={{ display:'grid', gridTemplateColumns:'minmax(0,1fr) minmax(0,1.4fr)', gap:40, alignItems:'center' }}>
          {/* Radial wheel */}
          <div className="reveal" style={{ display:'flex', flexDirection:'column', alignItems:'center' }}>
            <div className="weapon-disc" style={{ position:'relative', width:280, height:280, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <div style={{ position:'absolute', inset:0, borderRadius:'50%', border:'2px dashed rgba(255,255,255,.08)', animation:'wSpin 60s linear infinite' }} />
              <div style={{ position:'absolute', inset:16, borderRadius:'50%', border:'1px solid rgba(46,230,214,.15)' }} />
              <div className="weapon-lock-ring" style={{ rotate:`${ANGLES[idx]}deg` }} aria-hidden="true" />
              <div style={{ position:'relative', zIndex:20, width:80, height:80, borderRadius:'50%', background:'rgba(0,0,0,.9)', border:'2px solid rgba(255,255,255,.15)', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
                <Target size={20} style={{ color:'var(--hot)' }} />
                <span style={{ fontFamily:'var(--f-mono)', fontSize:8, color:'var(--mute)', marginTop:4, textTransform:'uppercase' }}>{idx+1}/4</span>
              </div>
              {WEAPON_CATEGORIES.map((c, i) => {
                const rad = (ANGLES[i] * Math.PI) / 180;
                const r = 100;
                const x = Math.cos(rad) * r;
                const y = Math.sin(rad) * r;
                const active = idx === i;
                return (
                  <button key={c.id} onClick={() => select(i)} onMouseEnter={() => select(i)}
                    aria-label={c.name} aria-pressed={active} aria-controls="arsenal-loadout"
                    style={{
                      position:'absolute', zIndex:30, width:68, height:68, borderRadius:16,
                      display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
                      left:`calc(50% + ${x}px - 34px)`, top:`calc(50% + ${y}px - 34px)`,
                      cursor:'pointer',
                      border: active ? '2px solid #fff' : '1px solid var(--edge)',
                      background: active ? 'linear-gradient(135deg,var(--hot),var(--mango))' : 'rgba(0,0,0,.8)',
                      color: active ? '#fff' : 'var(--mute)',
                      transition:'all .25s',
                      boxShadow: active ? '0 0 25px rgba(255,79,154,.5)' : 'none',
                    }}
                  >
                    {ICONS[c.iconName]}
                    <span style={{ fontFamily:'var(--f-mono)', fontSize:7, marginTop:4, textTransform:'uppercase', textAlign:'center', padding:'0 4px' }}>{c.name.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>
            <p style={{ fontFamily:'var(--f-mono)', fontSize:'.72rem', color:'var(--mute)', marginTop:20, textAlign:'center', textTransform:'uppercase', letterSpacing:'.1em' }}>Hover or click to switch loadout</p>
          </div>

          {/* Arsenal specs */}
          <div id="arsenal-loadout" className="reveal weapon-loadout" style={{ borderRadius:20, background:'var(--ink)', border:'2px solid rgba(46,230,214,.25)', padding:'clamp(20px,3vw,32px)' }}>
            <div key={cat.id} className="weapon-loadout-shot">
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', paddingBottom:16, marginBottom:20, borderBottom:'1px solid var(--edge)' }}>
                <div>
                  <span style={{ fontFamily:'var(--f-mono)', fontSize:'.65rem', letterSpacing:'.14em', textTransform:'uppercase', color:'var(--mute)' }}>Caliber: {cat.caliber}</span>
                  <h3 style={{ fontFamily:'var(--f-display)', fontWeight:400, fontSize:'clamp(1.4rem,2.5vw,2rem)', textTransform:'uppercase', margin:'4px 0 4px' }}>{cat.name}</h3>
                  <p style={{ fontFamily:'var(--f-mono)', fontSize:'.75rem', color:'var(--sea)', margin:0 }}>{cat.subheading}</p>
                </div>
                <div style={{ padding:10, borderRadius:12, background:'rgba(0,0,0,.5)', border:'1px solid var(--edge)', color:'var(--sea)' }}>{ICONS[cat.iconName]}</div>
              </div>
              <div className="weapon-specs" style={{ display:'grid', gridTemplateColumns:'minmax(0,1fr) minmax(0,1fr)', gap:10 }}>
                {cat.items.map(item => (
                  <div key={item.name}
                    style={{ padding:'12px 14px', borderRadius:12, background:'rgba(255,255,255,.03)', border:'1px solid var(--edge)', transition:'border-color .2s' }}
                    onMouseEnter={e => e.currentTarget.style.borderColor='rgba(46,230,214,.4)'}
                    onMouseLeave={e => e.currentTarget.style.borderColor='var(--edge)'}
                  >
                    <div style={{ display:'flex', justifyContent:'space-between', fontFamily:'var(--f-mono)', fontSize:'.75rem', fontWeight:700, marginBottom:4 }}>
                      <span style={{ color:'var(--text)' }}>{item.name}</span>
                      <span style={{ color:'var(--sea)' }}>{item.level}%</span>
                    </div>
                    <p style={{ fontFamily:'var(--f-mono)', fontSize:'.65rem', color:'var(--mute)', margin:'0 0 8px', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{item.role}</p>
                    <div style={{ width:'100%', height:4, borderRadius:2, background:'rgba(255,255,255,.06)', overflow:'hidden' }}>
                      <div style={{ height:'100%', borderRadius:2, width:`${item.level}%`, background:'linear-gradient(90deg,#2ee6d6,#00b4d8)', transition:'width .7s ease' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes wSpin { to { transform: rotate(360deg); } }
        @media(max-width:860px){ .weapon-layout { grid-template-columns:1fr !important; } }
        @media(max-width:480px){ .weapon-specs { grid-template-columns:1fr !important; } .weapon-disc { overflow:clip; } }
      `}</style>
    </section>
  );
}
