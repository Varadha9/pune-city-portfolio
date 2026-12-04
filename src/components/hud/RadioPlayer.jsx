import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Play, Pause, Volume2, VolumeX } from 'lucide-react';

const stations = [
  {
    name: 'Akashvani Pune', frequency: '101 FM',
    stream: 'https://radio.wavespb.com/live/7b3a089ab67dcf3c/7b3a089ab67dcf3c.m3u8',
    hls: true, website: 'https://akashvani.gov.in/radio/live.php?channel=180',
  },
  {
    name: 'Radio City', frequency: '91.1 FM',
    note: 'Pune FM stream unavailable here. RC Studio is available through JioTV.',
    website: 'https://www.radiocity.in/rcstudio',
    websiteLabel: 'Open Radio City Studio',
  },
  {
    name: 'RED FM', frequency: '93.5 FM',
    stream: 'https://stream.zeno.fm/9phrkb1e3v8uv',
    note: 'Third-party RED FM stream. Pune programming is unverified.',
    website: 'https://www.redfmindia.in/pune/home',
  },
  {
    name: 'Radio Mirchi', frequency: '98.3 FM',
    stream: 'https://stream.zeno.fm/wgaznsmt92quv',
    note: 'Third-party web feed identified as Delhi. Pune programming is unavailable here.',
    website: 'https://mirchi.in/helpcenter',
    websiteLabel: 'Open Mirchi Plus',
  },
];

export default function RadioPlayer() {
  const mediaRef = useRef(null);
  const streamRef = useRef(null);
  const [status, setStatus] = useState('off');
  const [station, setStation] = useState(stations[0]);
  const [expanded, setExpanded] = useState(false);
  const [volume, setVolume] = useState(0.3);
  const [muted, setMuted] = useState(false);
  const active = status === 'live' || status === 'connecting';

  useEffect(() => () => {
    streamRef.current?.hls?.destroy();
    streamRef.current = null;
  }, []);

  const stop = () => {
    const media = mediaRef.current;
    const stream = streamRef.current;
    streamRef.current = null;
    stream?.hls?.destroy();
    media.pause();
    media.removeAttribute('src');
    media.load();
    setStatus('off');
  };

  const showError = () => {
    stop();
    setStatus('error');
    setExpanded(true);
  };

  const play = async selected => {
    const media = mediaRef.current;
    const request = {};
    streamRef.current = request;
    media.volume = volume;
    media.muted = muted;
    setStatus('connecting');

    try {
      if (!selected.hls) {
        media.src = selected.stream;
      } else if (window.MediaSource?.isTypeSupported('audio/mp4; codecs="mp4a.40.2"')) {
        const { default: Hls } = await import('hls.js/light');
        if (streamRef.current !== request) return;
        if (!Hls.isSupported()) {
          showError();
          return;
        }
        const hls = new Hls();
        request.hls = hls;
        hls.on(Hls.Events.ERROR, (_, error) => {
          if (error.fatal && streamRef.current === request) showError();
        });
        hls.loadSource(selected.stream);
        hls.attachMedia(media);
      } else if (media.canPlayType('application/vnd.apple.mpegurl')) {
        media.src = selected.stream;
      } else {
        showError();
        return;
      }
      await media.play();
    } catch {
      if (streamRef.current === request) showError();
    }
  };

  const toggle = () => {
    if (active) stop();
    else play(station);
  };

  const selectStation = event => {
    const selected = stations[Number(event.target.value)];
    stop();
    setStation(selected);
    if (selected.stream) play(selected);
  };

  const playLabel = active ? 'Stop Pune FM' : 'Play Pune FM';
  const playStyle = { display:'grid', placeItems:'center', width:28, height:28, border:0, padding:0, background:'none', cursor:'pointer', color:active ? 'var(--hot)' : 'var(--text)' };

  const changeVolume = event => {
    const nextVolume = Number(event.target.value);
    mediaRef.current.volume = nextVolume;
    mediaRef.current.muted = false;
    setVolume(nextVolume);
    setMuted(false);
  };

  const toggleMute = () => {
    mediaRef.current.muted = !muted;
    setMuted(!muted);
  };

  return (
    <div style={{ position:'relative' }}>
      {/* The broadcaster packages FM audio with a video track. */}
      <video ref={mediaRef} preload="none" playsInline hidden
        onPlaying={() => { if (streamRef.current) setStatus('live'); }}
        onWaiting={() => { if (streamRef.current) setStatus('connecting'); }}
        onError={() => { if (streamRef.current) showError(); }}
        onEnded={showError}
      />

      <div className="radio-controls" style={{ display:'flex', alignItems:'center', gap:6, padding:'4px 10px', borderRadius:999, background:'rgba(0,0,0,.6)', backdropFilter:'blur(8px)' }}>
        {station.stream ? (
          <button onClick={toggle} aria-label={playLabel} title={playLabel} style={playStyle}>
            {active ? <Pause size={14} /> : <Play size={14} />}
          </button>
        ) : (
          <a href={station.website} target="_blank" rel="noreferrer" aria-label={station.websiteLabel} title={station.websiteLabel} style={playStyle}>
            <ExternalLink size={14} />
          </a>
        )}

        <button aria-label="Pune FM settings" aria-expanded={expanded} onClick={() => setExpanded(value => !value)}
          style={{ display:'flex', alignItems:'center', gap:6, border:0, background:'none', cursor:'pointer', color:'var(--mute)' }}
        >
          <Volume2 size={16} />
          <span className="radio-label" style={{ display:'none', fontFamily:'var(--f-mono)', fontSize:'.68rem', fontWeight:700, color:'var(--text)' }}>PUNE FM</span>
        </button>
        <span className="sr-only" role="status">
          {status === 'live' && `${station.name} is playing`}
          {status === 'connecting' && `Connecting to ${station.name}`}
        </span>
      </div>

      {expanded && (
        <div className="radio-panel" style={{ position:'absolute', top:48, right:0, width:240, padding:14, borderRadius:14, background:'rgba(15,12,24,.97)', border:'1px solid rgba(255,79,154,.35)', backdropFilter:'blur(20px)', boxShadow:'0 20px 60px rgba(0,0,0,.6)', zIndex:50 }}>
          <div style={{ display:'flex', justifyContent:'space-between', gap:8, fontFamily:'var(--f-mono)', fontSize:'.72rem', fontWeight:700 }}>
            <span>{station.name}</span>
            <span style={{ color:'var(--hot)' }}>
              {status === 'live' ? 'LIVE' : status === 'connecting' ? 'TUNING' : station.frequency}
            </span>
          </div>
          <select aria-label="FM station" value={stations.indexOf(station)} onChange={selectStation}
            style={{ width:'100%', marginTop:10, padding:6, borderRadius:6, border:'1px solid var(--edge)', background:'var(--ink-2)', color:'var(--text)', fontSize:'.78rem' }}>
            {stations.map((option, index) => <option key={option.name} value={index}>{option.name} · {option.frequency}</option>)}
          </select>
          {status === 'error' && <p role="status" style={{ fontSize:'.8rem', color:'var(--mute)' }}>Couldn’t connect. Try Play again or open the station website.</p>}
          {station.note && <p style={{ margin:'8px 0 0', fontSize:'.75rem', color:'var(--mute)' }}>{station.note}</p>}
          <a href={station.website} target="_blank" rel="noreferrer" style={{ display:'inline-block', marginTop:8, color:'var(--sea)', fontSize:'.75rem' }}>{station.websiteLabel || `Open ${station.name} website`}</a>
          <div style={{ display:'flex', alignItems:'center', gap:8, paddingTop:10, marginTop:10, borderTop:'1px solid var(--edge)' }}>
            <button aria-label={muted ? 'Unmute radio' : 'Mute radio'} onClick={toggleMute} style={{ background:'none', border:0, cursor:'pointer', color:'var(--mute)' }}>
              {muted || volume === 0 ? <VolumeX size={14} /> : <Volume2 size={14} />}
            </button>
            <input aria-label="Radio volume" type="range" min="0" max="1" step="0.05" value={muted ? 0 : volume} onChange={changeVolume}
              style={{ flex:1, accentColor:'var(--hot)', height:4, cursor:'pointer' }} />
          </div>
        </div>
      )}

      <style>{`
        @media(min-width:900px){ .radio-label { display:block !important; } }
      `}</style>
    </div>
  );
}
