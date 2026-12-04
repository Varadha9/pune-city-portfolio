const CINEMATIC_AUDIO_KEY = 'portfolio-cinematic-audio';

function readAudioPreference() {
  try {
    return localStorage.getItem(CINEMATIC_AUDIO_KEY) === 'on';
  } catch {
    return false;
  }
}

class GTAAudioManager {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.volume = 0.3;
    this.cinematicAudio = readAudioPreference();
    this.ambience = null;
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContext();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  setCinematicAudio(enabled) {
    this.cinematicAudio = enabled;
    try {
      localStorage.setItem(CINEMATIC_AUDIO_KEY, enabled ? 'on' : 'off');
    } catch {
      // Keep the setting for this page if storage is unavailable.
    }
    this.masterGain?.gain.setValueAtTime(enabled ? this.volume : 0, this.ctx.currentTime);
    if (enabled) {
      this.startAmbience();
      this.playTransition();
    } else {
      this.stopAmbience();
    }
  }

  startAmbience() {
    if (!this.cinematicAudio || this.ambience || document.hidden) return;
    try {
      this.init();
      const { ctx } = this;
      const output = ctx.createGain();
      output.gain.setValueAtTime(0, ctx.currentTime);
      output.gain.linearRampToValueAtTime(.11, ctx.currentTime + 1.2);
      output.connect(this.masterGain);

      const noise = ctx.createBufferSource();
      const buffer = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
      const samples = buffer.getChannelData(0);
      for (let i = 0; i < samples.length; i++) {
        const edge = Math.min(1, i / 1024, (samples.length - i - 1) / 1024);
        samples[i] = (Math.random() * 2 - 1) * edge;
      }
      noise.buffer = buffer;
      noise.loop = true;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 340;
      filter.Q.value = .45;
      noise.connect(filter).connect(output);

      const tones = [55, 82.41].map(frequency => {
        const oscillator = ctx.createOscillator();
        const level = ctx.createGain();
        oscillator.frequency.value = frequency;
        level.gain.value = .16;
        oscillator.connect(level).connect(output);
        return oscillator;
      });
      const sources = [noise, ...tones];
      sources.forEach(source => source.start());
      this.ambience = { output, sources };
    } catch {
      // Audio may be unavailable on this browser.
    }
  }

  stopAmbience() {
    if (!this.ambience) return;
    const { output, sources } = this.ambience;
    this.ambience = null;
    output.disconnect();
    sources.forEach(source => source.stop());
  }

  playTransition() {
    if (!this.cinematicAudio) return;
    try {
      this.init();
      const { ctx } = this;
      const now = ctx.currentTime;
      const tone = ctx.createOscillator();
      const level = ctx.createGain();
      tone.type = 'sine';
      tone.frequency.setValueAtTime(185, now);
      tone.frequency.exponentialRampToValueAtTime(58, now + .31);
      level.gain.setValueAtTime(.001, now);
      level.gain.exponentialRampToValueAtTime(.16, now + .045);
      level.gain.exponentialRampToValueAtTime(.001, now + .34);
      tone.connect(level).connect(this.masterGain);
      tone.start(now);
      tone.stop(now + .35);
    } catch {
      // Audio may be unavailable on this browser.
    }
  }

  // Mechanical GTA HUD click sound
  playClick() {
    if (!this.cinematicAudio) return;
    try {
      this.init();
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(800, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(300, this.ctx.currentTime + 0.04);

      gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.04);
    } catch {
      // Audio suppressed or blocked
    }
  }

  // Police blip and wanted star siren
  playWantedAlert(stars = 1) {
    if (!this.cinematicAudio) return;
    try {
      this.init();
      const now = this.ctx.currentTime;
      
      // Dual-tone siren
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      
      const freqHigh = 850 + stars * 50;
      const freqLow = 600;
      
      osc.frequency.setValueAtTime(freqLow, now);
      osc.frequency.linearRampToValueAtTime(freqHigh, now + 0.25);
      osc.frequency.linearRampToValueAtTime(freqLow, now + 0.5);
      osc.frequency.linearRampToValueAtTime(freqHigh, now + 0.75);
      osc.frequency.linearRampToValueAtTime(freqLow, now + 1.0);

      gain.gain.setValueAtTime(0.25, now);
      gain.gain.linearRampToValueAtTime(0.25, now + 0.9);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.1);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 1.1);
    } catch {}
  }

  // Triumphant GTA "Mission Passed" Fanfare
  playMissionPassed() {
    if (!this.cinematicAudio) return;
    try {
      this.init();
      const notes = [
        { f: 261.63, dur: 0.15 }, // C4
        { f: 329.63, dur: 0.15 }, // E4
        { f: 392.00, dur: 0.18 }, // G4
        { f: 523.25, dur: 0.60 }  // C5 (Hold)
      ];

      let t = this.ctx.currentTime + 0.05;
      notes.forEach((note, index) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = index === 3 ? 'square' : 'triangle';
        osc.frequency.setValueAtTime(note.f, t);

        gain.gain.setValueAtTime(0.25, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + note.dur);

        osc.connect(gain);
        gain.connect(this.masterGain);

        osc.start(t);
        osc.stop(t + note.dur);
        t += (note.dur * 0.85);
      });
    } catch {}
  }
}

export const audioManager = new GTAAudioManager();
