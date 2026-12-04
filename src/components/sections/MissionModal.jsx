import React, { useEffect, useState } from 'react';
import OverlayDialog from '../OverlayDialog';
import ElevareCaseStudy from './ElevareCaseStudy';
import { X, ExternalLink } from 'lucide-react';
import { GithubIcon as Github } from '../icons/BrandIcons';
import { fetchGitHub, formatGitHubDate, githubDate } from '../../hooks/useGitHubProjects';
import { audioManager } from '../../utils/audio';

export default function MissionModal({ mission, onClose }) {
  const [commit, setCommit] = useState(null);
  const repoUrl = mission?.githubUrl;

  useEffect(() => {
    if (!repoUrl) return;
    let active = true;
    const path = new URL(repoUrl).pathname;
    fetchGitHub('/repos' + path + '/commits?per_page=1')
      .then(response => response.json())
      .then(commits => {
        if (!active) return;
        const date = githubDate(commits?.[0]?.commit?.committer?.date);
        setCommit({ repoUrl, date });
      })
      .catch(() => { if (active) setCommit({ repoUrl }); });
    return () => { active = false; };
  }, [repoUrl]);

  useEffect(() => {
    if (!mission) return;
    if (!mission.reward) {
      audioManager.playTransition();
      return;
    }
    audioManager.playMissionPassed();

    // Show mission passed banner
    const banner = document.getElementById('passed-banner');
    if (banner) {
      document.getElementById('passed-name').textContent = mission.title;
      document.getElementById('passed-cash').textContent = mission.reward;
      banner.classList.remove('show');
      void banner.offsetWidth;
      banner.classList.add('show');
      const t = setTimeout(() => banner.classList.remove('show'), 3300);
      return () => {
        clearTimeout(t);
        banner.classList.remove('show');
      };
    }
  }, [mission]);

  if (!mission) return null;
  const isElevare = mission.id === 'elevare';

  return (
    <OverlayDialog label={mission.title} onClose={onClose}>
      {mission.reward && <div className="passed-banner" id="passed-banner" aria-hidden="true">
        <div className="passed-inner">
          <b className="passed-title">Mission Passed</b>
          <span className="passed-name" id="passed-name" />
          <em className="passed-cash" id="passed-cash" />
        </div>
      </div>}
    <div
      className="mission-backdrop"
      style={{ position:'fixed', inset:0, zIndex:50, display:'flex', alignItems:'center', justifyContent:'center', padding:'16px', background:'rgba(0,0,0,.85)', backdropFilter:'blur(12px)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="mission-panel" style={{ position:'relative', width:'100%', maxWidth:720, maxHeight:'90vh', overflowY:'auto', borderRadius:20, background:'var(--ink-2)', border:'1px solid var(--edge)', padding:'clamp(20px,4vw,36px)', boxShadow:'0 40px 80px -20px rgba(255,79,154,.3)' }}>
        {/* Close */}
        <button
          aria-label="Close mission"
          onClick={() => { audioManager.playClick(); onClose(); }}
          style={{ position:'absolute', top:16, right:16, width:36, height:36, borderRadius:'50%', background:'rgba(255,255,255,.1)', border:'none', cursor:'pointer', color:'#fff', display:'grid', placeItems:'center', transition:'background .2s' }}
          onMouseEnter={e => e.currentTarget.style.background='var(--hot)'}
          onMouseLeave={e => e.currentTarget.style.background='rgba(255,255,255,.1)'}
        >
          <X size={16} />
        </button>

        {/* Header */}
        <div className="mission-heading-shot" style={{ textAlign:'center', paddingBottom:24, marginBottom:24, borderBottom:'1px solid var(--edge)' }}>
          {mission.reward && <span style={{ display:'inline-block', padding:'4px 14px', borderRadius:999, background:'rgba(255,204,51,.15)', border:'1px solid #ffcc33', fontFamily:'var(--f-display)', fontSize:'.85rem', letterSpacing:'.1em', color:'#ffcc33', marginBottom:12 }}>★ MISSION PASSED ★</span>}
          <h2 style={{ fontFamily:'var(--f-display)', fontWeight:400, fontSize:'clamp(1.4rem,3vw,2.2rem)', textTransform:'uppercase', lineHeight:1, margin:'0 0 8px' }}>{mission.title}</h2>
          {mission.subtitle && <p style={{ fontFamily:'var(--f-mono)', fontSize:'.8rem', color:'var(--sea)', margin:0 }}>{mission.subtitle}</p>}
        </div>

        <div className="mission-details-shot">
          {commit?.repoUrl === repoUrl && (commit.date
            ? <p className="mb-4 text-sm">Latest default-branch commit <time dateTime={commit.date}>{formatGitHubDate(commit.date)}</time></p>
            : <p className="mb-4 text-sm">Latest commit unavailable</p>)}
          {/* Stats row */}
          {mission.reward && <div className="mission-stats">
            {[
              { label:'Code',        value: mission.code },
              { label:'Client',      value: mission.client },
              { label:'Reward',      value: mission.reward },
              { label:'Threat',      value: '★'.repeat(mission.difficulty) + '☆'.repeat(5 - mission.difficulty) },
            ].map(s => (
              <div key={s.label} style={{ padding:'10px 12px', borderRadius:10, background:'rgba(255,255,255,.04)', border:'1px solid var(--edge)', textAlign:'center' }}>
                <p style={{ fontFamily:'var(--f-mono)', fontSize:'.6rem', textTransform:'uppercase', color:'var(--mute)', margin:'0 0 4px' }}>{s.label}</p>
                <p style={{ fontFamily:'var(--f-mono)', fontSize:'.82rem', fontWeight:700, margin:0, overflowWrap:'anywhere' }}>{s.value}</p>
              </div>
            ))}
          </div>}

          {isElevare ? <ElevareCaseStudy /> : mission.summary && <div style={{ marginBottom:20 }}>
            <p style={{ fontFamily:'var(--f-mono)', fontSize:'.68rem', letterSpacing:'.14em', textTransform:'uppercase', color:'var(--mute)', marginBottom:8 }}>Mission Debrief</p>
            <p style={{ fontSize:'1rem', color:'#e6dfeb', lineHeight:1.7, margin:0 }}>{mission.summary}</p>
          </div>}

          {/* Highlights */}
          {mission.highlights && <div style={{ marginBottom:20 }}>
            <p style={{ fontFamily:'var(--f-mono)', fontSize:'.68rem', letterSpacing:'.14em', textTransform:'uppercase', color:'var(--mute)', marginBottom:10 }}>Objectives Accomplished</p>
            <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
              {mission.highlights.map((h, i) => (
                <div key={i} style={{ display:'flex', gap:10, alignItems:'flex-start', fontSize:'.9rem', color:'#e6dfeb' }}>
                  <span style={{ color:'#7dff9a', flexShrink:0, marginTop:2 }}>✓</span>
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>}

          {/* Tech stack */}
          {mission.techStack.length > 0 && <div style={{ marginBottom:28 }}>
            <p style={{ fontFamily:'var(--f-mono)', fontSize:'.68rem', letterSpacing:'.14em', textTransform:'uppercase', color:'var(--mute)', marginBottom:10 }}>Ordnance Deployed</p>
            <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
              {mission.techStack.map(t => (
                <span key={t} style={{ padding:'4px 10px', borderRadius:8, background:'rgba(255,255,255,.05)', border:'1px solid var(--edge)', fontFamily:'var(--f-mono)', fontSize:'.72rem', color:'var(--mute)' }}>{t}</span>
              ))}
            </div>
          </div>}

        </div>

        {/* Actions */}
        {(mission.githubUrl || mission.demoUrl) && <div className="mission-actions-shot" style={{ display:'flex', flexWrap:'wrap', gap:10, justifyContent:'flex-end', paddingTop:20, borderTop:'1px solid var(--edge)' }}>
          {mission.githubUrl && <a href={mission.githubUrl} target="_blank" rel="noreferrer" className="btn btn-glass btn-sm" onClick={() => audioManager.playClick()}>
            <Github className="w-4 h-4" /> Source Code
          </a>}
          {mission.demoUrl && mission.demoUrl !== mission.githubUrl && <a href={mission.demoUrl} target="_blank" rel="noreferrer" className="btn btn-hot btn-sm" onClick={() => audioManager.playClick()}>
            <ExternalLink size={14} /> {mission.demoLabel || 'Mission README'}
          </a>}
        </div>}
      </div>
    </div>
    </OverlayDialog>
  );
}
