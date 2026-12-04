import React, { useState } from 'react';
import { audioManager } from '../../utils/audio';

const POSTS = [
  { id:0, user:'PuneCityTechReview', handle:'@pune_tech', tag:'INFRASTRUCTURE',
    text:'⚡ RideX uses Spring Boot, Kafka events, and Redis GEO to coordinate booking, dispatch, and trip updates.' },
  { id:1, user:'PuneTechDaily', handle:'@pune_tech_daily', tag:'VIRAL',
    text:'🐊 PUNE DEVELOPER attempts to deploy Kubernetes cluster to production on Friday at 5 PM with zero tests. Miraculously saved by automated Jenkins Selenium pipeline.' },
  { id:2, user:'CyberSecUnderground', handle:'@pune_netwatch', tag:'SECURITY INTEL',
    text:'🔭 CyberScope AI live recon: 20+ Kali Linux security engines streamed via WebSockets into an interactive tactical radar. Rogue APs neutralized across Pune.' },
  { id:3, user:'SpaceEdgeNews', handle:'@space_recon', tag:'AWARD WINNER',
    text:'🛰️ INNOVENT-27 Hackathon: VisionEO multimodal edge AI delivers real-time natural language reasoning over ISRO satellite imagery on NVIDIA Jetson hardware.' },
];

export default function LeonidaFeed() {
  const [likes, setLikes] = useState({});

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
    <section className="sec" id="feed">
      <div style={{ maxWidth:1180, margin:'0 auto', padding:'0 20px' }}>
        <div className="sec-head reveal">
          <span className="kicker" style={{ color:'var(--mango)' }}>Pune City Social Wire</span>
          <h2 className="display">City <em style={{ color:'var(--mango)' }}>Wire</em></h2>
          <p style={{ color:'var(--mute)', margin:0 }}>Fictional dispatches inspired by portfolio projects.</p>
        </div>

        <div className="feed-grid" style={{ display:'grid', gridTemplateColumns:'repeat(2,minmax(0,1fr))', gap:18 }}>
          {POSTS.map(post => (
            <article
              key={post.id}
              className="card reveal"
              style={{ padding:24 }}
              onPointerEnter={e => addPing(e, e.currentTarget)}
            >
              {/* Header */}
              <div style={{ display:'flex', flexWrap:'wrap', gap:8, justifyContent:'space-between', alignItems:'center', marginBottom:14 }}>
                <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                  <div style={{ width:38, height:38, borderRadius:'50%', background:'linear-gradient(135deg,var(--mango),var(--hot))', padding:2, flexShrink:0 }}>
                    <div style={{ width:'100%', height:'100%', borderRadius:'50%', background:'var(--ink)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'var(--f-display)', fontSize:'.75rem', color:'#fff' }}>
                      {post.user.substring(0,2).toUpperCase()}
                    </div>
                  </div>
                  <div>
                    <div style={{ display:'flex', alignItems:'center', gap:4 }}>
                      <span style={{ fontFamily:'var(--f-mono)', fontSize:'.78rem', fontWeight:700, color:'var(--text)' }}>{post.user}</span>
                    </div>
                    <span style={{ fontFamily:'var(--f-mono)', fontSize:'.65rem', color:'var(--mute)' }}>{post.handle}</span>
                  </div>
                </div>
                <span style={{ padding:'3px 8px', borderRadius:6, background:'rgba(255,162,76,.12)', border:'1px solid rgba(255,162,76,.3)', fontFamily:'var(--f-mono)', fontSize:'.62rem', fontWeight:700, textTransform:'uppercase', color:'var(--mango)' }}>{post.tag}</span>
              </div>

              {/* Text */}
              <p style={{ fontSize:'.9rem', color:'#e6dfeb', lineHeight:1.65, marginBottom:16 }}>{post.text}</p>

              {/* Actions */}
              <div style={{ display:'flex', justifyContent:'space-between', paddingTop:12, borderTop:'1px solid var(--edge)', fontFamily:'var(--f-mono)', fontSize:'.75rem', color:'var(--mute)' }}>
                <button
                  onClick={() => { audioManager.playClick(); setLikes(previous => ({ ...previous, [post.id]: !previous[post.id] })); }}
                  aria-pressed={Boolean(likes[post.id])}
                  style={{ background:'none', border:'none', cursor:'pointer', display:'flex', alignItems:'center', gap:6, color:'var(--mute)', transition:'color .2s', fontFamily:'var(--f-mono)', fontSize:'.75rem' }}
                  onMouseEnter={e => e.currentTarget.style.color='var(--hot)'}
                  onMouseLeave={e => e.currentTarget.style.color='var(--mute)'}
                >
                  {likes[post.id] ? '♥ Liked' : '♡ Like'}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:760px){ .feed-grid { grid-template-columns:1fr !important; } }`}</style>
    </section>
  );
}
