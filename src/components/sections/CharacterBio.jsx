import useGitHubProjects, { formatGitHubDate } from '../../hooks/useGitHubProjects';
import portrait from '../../assets/varad-portrait.webp';
import React, { useRef } from 'react';
import { PROTAGONIST_PROFILE } from '../../data/skills';
import { CheckCircle2, Mail } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '../icons/BrandIcons';
import { audioManager } from '../../utils/audio';

export default function CharacterBio() {
  const p = PROTAGONIST_PROFILE;
  const cardRef = useRef(null);

  const onTiltMove = (e) => {
    const el = cardRef.current;
    if (!el || e.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width  - 0.5;
    const y = (e.clientY - r.top)  / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale(1.01)`;
  };
  const onTiltLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = '';
  };

  const { repositories } = useGitHubProjects();
  const latest = repositories.find(repo => !repo.fork && !repo.archived && repo.pushed);

  return (
    <section className="sec" id="bio">
      <div style={{ maxWidth:1180, margin:'0 auto', padding:'0 20px' }}>
        {/* Header */}
        <div className="sec-head reveal">
          <span className="kicker kicker-hot">VCPD Classified Dossier</span>
          <h2 className="display">Protagonist <em>File</em></h2>
          <p style={{ color:'var(--mute)', margin:0 }}>Subject identification &amp; full-stack capabilities archive.</p>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'minmax(0,1fr) minmax(0,1.6fr)', gap:32, alignItems:'start' }}>
          {/* Portrait card with tilt */}
          <div
            ref={cardRef}
            className="tilt reveal profile-scan"
            onPointerMove={onTiltMove}
            onPointerLeave={onTiltLeave}
            style={{
              position:'relative',
              minHeight:480,
              borderRadius:20,
              overflow:'hidden',
              border:'1px solid var(--edge)',
              isolation:'isolate',
              display:'flex',
              alignItems:'flex-end',
              background:'var(--ink-2)',
            }}
          >
            {/* Background gradient */}
            <div style={{ position:'absolute', inset:0, background:'linear-gradient(135deg, rgba(255,79,154,.2), rgba(46,230,214,.1))', zIndex:-1 }} />

            {/* Mugshot lines */}
            <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', justifyContent:'space-between', padding:'40px 16px', opacity:.12, pointerEvents:'none' }}>
              {[6.5,6.0,5.5,5.0,4.5].map(h => (
                <div key={h} style={{ width:'100%', borderBottom:'1px solid #fff', display:'flex', justifyContent:'space-between' }}>
                  <span style={{ fontFamily:'var(--f-mono)', fontSize:8, color:'#fff' }}>{h} FT</span>
                  <span style={{ fontFamily:'var(--f-mono)', fontSize:8, color:'#fff' }}>{h} FT</span>
                </div>
              ))}
            </div>

            {/* Avatar */}
            <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', zIndex:1 }}>
              <div style={{ width:100, height:100, borderRadius:'50%', background:'linear-gradient(135deg, var(--hot), var(--mango))', padding:3, boxShadow:'0 0 40px rgba(255,79,154,.5)', marginBottom:16 }}>
                <img src={portrait} alt="Varad Mandhare" width={94} height={94} loading="lazy" decoding="async" style={{ display:'block', width:'100%', height:'100%', borderRadius:'50%', objectFit:'cover' }} />
              </div>
              <p style={{ fontFamily:'var(--f-display)', fontSize:'1.6rem', textTransform:'uppercase', margin:'0 0 4px', color:'#fff' }}>{p.name}</p>
              <p style={{ fontFamily:'var(--f-script)', fontSize:'1.4rem', color:'var(--hot)', margin:'0 0 8px', textShadow:'0 0 10px var(--hot)' }}>"{p.alias}"</p>
              <p style={{ fontFamily:'var(--f-mono)', fontSize:'.7rem', color:'var(--mute)', margin:0 }}>{p.location}</p>
            </div>

            {/* Bottom plate */}
            <div style={{ position:'relative', zIndex:2, width:'100%', background:'rgba(0,0,0,.85)', padding:'12px 20px', borderTop:'1px solid var(--edge)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
              <span style={{ fontFamily:'var(--f-mono)', fontSize:'.65rem', letterSpacing:'.12em', textTransform:'uppercase', color:'var(--mute)' }}>VCPD #{p.dossierNumber}</span>
              <span style={{ fontFamily:'var(--f-mono)', fontSize:'.65rem', color:'var(--hot)', fontWeight:700 }}>WANTED</span>
            </div>
          </div>

          {/* Right: bio + stats */}
          <div className="reveal">
            <div style={{ padding:'28px', borderRadius:20, background:'var(--ink-2)', border:'1px solid var(--edge)' }}>
              {/* Dossier header */}
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', paddingBottom:16, marginBottom:20, borderBottom:'1px solid var(--edge)' }}>
                <div>
                  <p style={{ fontFamily:'var(--f-mono)', fontSize:'.65rem', letterSpacing:'.14em', textTransform:'uppercase', color:'var(--mute)', margin:0 }}>Bounty</p>
                  <p style={{ fontFamily:'var(--f-display)', fontSize:'1.6rem', color:'#ffcc33', margin:0 }}>{p.bounty}</p>
                </div>
                <div style={{ padding:'6px 12px', border:'2px solid var(--hot)', color:'var(--hot)', fontFamily:'var(--f-display)', fontSize:'.75rem', letterSpacing:'.1em', transform:'rotate(-2deg)', display:'inline-block' }}>
                  WANTED // ACTIVE
                </div>
              </div>

              <h3 style={{ fontFamily:'var(--f-display)', fontWeight:400, fontSize:'1.6rem', textTransform:'uppercase', margin:'0 0 12px' }}>
                Intelligence <em style={{ fontStyle:'normal', fontFamily:'var(--f-script)', textTransform:'none', color:'var(--sea)', fontSize:'1.1em' }}>Briefing</em>
              </h3>
              <p style={{ fontSize:'.95rem', color:'#e6dfeb', lineHeight:1.7, marginBottom:24 }}>{p.bio}</p>

              <div style={{ marginBottom:24 }}>
                <h4 className="font-semibold mb-2">Current work</h4>
                <p className="text-sm text-zinc-300">Exploring how to deploy and monitor machine learning services through hands-on MLOps projects.</p>
                {latest && (
                  <p className="text-sm text-zinc-300 mt-2">
                    Latest GitHub push <a className="underline" href={latest.url}>{latest.name}</a>
                    {' · '}<time dateTime={latest.pushed}>{formatGitHubDate(latest.pushed)}</time>
                  </p>
                )}
                <a className="btn btn-glass btn-sm mt-3" href="./varad-mandhare-resume.pdf" download>Download résumé (PDF)</a>
              </div>

              {/* Stats */}
              <div style={{ marginBottom:24 }}>
                <p style={{ fontFamily:'var(--f-mono)', fontSize:'.65rem', letterSpacing:'.14em', textTransform:'uppercase', color:'var(--mute)', marginBottom:12 }}>System Performance Metrics</p>
                <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
                  {p.stats.map(s => (
                    <div key={s.label}>
                      <div style={{ display:'flex', justifyContent:'space-between', fontFamily:'var(--f-mono)', fontSize:'.75rem', fontWeight:700, marginBottom:4 }}>
                        <span style={{ color:'var(--text)' }}>{s.label}</span>
                        <span style={{ color: s.color }}>{s.val}%</span>
                      </div>
                      <div style={{ width:'100%', height:6, borderRadius:3, background:'rgba(255,255,255,.06)', overflow:'hidden', border:'1px solid var(--edge)' }}>
                        <div style={{ height:'100%', borderRadius:3, width:`${s.val}%`, background:s.color, boxShadow:`0 0 10px ${s.color}`, transition:'width 1s ease' }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Checkmarks */}
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, paddingTop:16, borderTop:'1px solid var(--edge)', marginBottom:20 }}>
                {['High-concurrency microservices','Native mobile architecture','Automated CI/CD workflows','NVIDIA edge AI inference'].map(item => (
                  <div key={item} style={{ display:'flex', alignItems:'center', gap:8, fontSize:'.82rem', color:'var(--mute)' }}>
                    <CheckCircle2 size={14} style={{ color:'#7dff9a', flexShrink:0 }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Social links */}
              <div style={{ display:'flex', gap:10 }}>
                {[
                  { href: p.contacts.github,   icon: <Github className="w-5 h-5" />,   hoverColor:'var(--hot)' },
                  { href: p.contacts.linkedin, icon: <Linkedin className="w-5 h-5" />, hoverColor:'var(--sea)' },
                  { href: `mailto:${p.contacts.email}`, icon: <Mail size={18} />,       hoverColor:'var(--mango)' },
                ].map((l, i) => (
                  <a
                    key={i}
                    href={l.href}
                    target={l.href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noreferrer"
                    onClick={() => audioManager.playClick()}
                    style={{ width:40, height:40, display:'grid', placeItems:'center', borderRadius:10, background:'rgba(255,255,255,.05)', border:'1px solid var(--edge)', color:'var(--mute)', transition:'all .2s', textDecoration:'none' }}
                    onMouseEnter={e => { e.currentTarget.style.background=l.hoverColor; e.currentTarget.style.color='#fff'; e.currentTarget.style.borderColor=l.hoverColor; }}
                    onMouseLeave={e => { e.currentTarget.style.background='rgba(255,255,255,.05)'; e.currentTarget.style.color='var(--mute)'; e.currentTarget.style.borderColor='var(--edge)'; }}
                  >
                    {l.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`@media(max-width:760px){ #bio > div > div { grid-template-columns:1fr !important; } }`}</style>
    </section>
  );
}
