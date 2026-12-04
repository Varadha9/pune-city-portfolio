// Procedural Web Audio API sound generator for GTA VI portfolio
// Zero external file dependencies - 100% reliable offline synth audio

class GTAAudioManager {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.volume = 0.3;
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
      this.ctx.resume();
    }
  }

  // Mechanical GTA HUD click sound
  playClick() {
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
