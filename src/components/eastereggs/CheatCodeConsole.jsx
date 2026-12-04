import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Terminal, X, Sparkles } from 'lucide-react';
import OverlayDialog from '../OverlayDialog';
import confetti from 'canvas-confetti';
import { audioManager } from '../../utils/audio';

const CODES = ['TURBO', 'SPEED', 'STARS', 'POLICE', 'CONFETTI', 'BIGBANG', 'PARTY', 'GODMODE', 'VARAD'];

function triggerConfetti() {
  confetti({
    particleCount: 80,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#ff137d', '#ff7a00', '#00e5ff', '#ffbe3b'],
    disableForReducedMotion: true,
  });
}

export default function CheatCodeConsole({ isOpen, onClose, onToggleTurbo, isTurbo, onWanted }) {
  const [cheatInput, setCheatInput] = useState('');
  const [message, setMessage] = useState(null);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const execute = useCallback((code, showUnknown = false) => {
    let text;
    switch (code) {
      case 'TURBO':
      case 'SPEED':
        text = isTurbo ? 'TURBO OFF: NORMAL HERO CAMERA SPEED' : 'TURBO ON: DOUBLE HERO CAMERA SPEED';
        onToggleTurbo();
        break;
      case 'STARS':
      case 'POLICE':
        text = '5-STAR WANTED LEVEL TRIGGERED!';
        onWanted();
        break;
      case 'CONFETTI':
      case 'BIGBANG':
      case 'PARTY':
        text = 'BIG BANG PARTY ACTIVATED!';
        triggerConfetti();
        break;
      case 'GODMODE':
        text = 'GODMODE ENABLED: MAXIMUM UPTIME UNLOCKED!';
        break;
      case 'VARAD':
        text = 'DEV OVERRIDE: VARAD MANDHARE ONLINE!';
        triggerConfetti();
        break;
      default:
        if (!showUnknown) return false;
        text = 'UNKNOWN CHEAT. TRY: TURBO, STARS, CONFETTI, GODMODE, VARAD';
    }
    audioManager.playMissionPassed();
    setMessage(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(null), 3500);
    return true;
  }, [isTurbo, onToggleTurbo, onWanted]);

  useEffect(() => {
    let buffer = '';
    const handleKeyDown = event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.repeat || !/^[a-z]$/i.test(event.key)) return;
      if (event.target.closest?.('input, textarea, select, [contenteditable]')) return;
      buffer = (buffer + event.key.toUpperCase()).slice(-8);
      const code = CODES.find(candidate => buffer.endsWith(candidate));
      if (code && execute(code)) buffer = '';
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [execute]);

  const handleSubmit = event => {
    event.preventDefault();
    execute(cheatInput.trim().toUpperCase(), true);
    setCheatInput('');
  };

  const status = message && (
    <div role="status" className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-xl bg-black/90 border-2 border-gta-gold text-gta-gold font-mono text-xs sm:text-sm font-bold shadow-2xl backdrop-blur-md flex items-center space-x-2 animate-bounce">
      <Sparkles className="w-4 h-4 text-gta-gold" />
      <span>{message}</span>
    </div>
  );

  return (
    <>
      {!isOpen && status}

      {/* Modal Console */}
      {isOpen && (
        <OverlayDialog label="Cheat console" onClose={onClose}>
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md" onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
          <div className="relative w-full max-w-md rounded-2xl bg-gta-dark-card border-2 border-gta-cyan p-6 shadow-2xl shadow-gta-cyan/20">
            <button
              aria-label="Close cheat console"
              onClick={() => {
                audioManager.playClick();
                onClose();
              }}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-gta-pink text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center space-x-2 mb-4 text-gta-cyan">
              <Terminal className="w-5 h-5" />
              <h3 className="font-gta text-lg text-white">PUNE CITY CHEAT CONSOLE</h3>
            </div>

            <p className="text-xs font-mono text-zinc-400 mb-4">
              ENTER KNOWN CHEAT CODES (E.G. <span className="text-gta-gold font-bold">TURBO</span>, <span className="text-gta-pink font-bold">STARS</span>, <span className="text-gta-cyan font-bold">CONFETTI</span>, <span className="text-gta-green font-bold">GODMODE</span>, <span className="text-white font-bold">VARAD</span>)
            </p>

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                autoFocus
                aria-label="Cheat code"
                placeholder="TYPE CHEAT CODE..."
                value={cheatInput}
                onChange={(e) => setCheatInput(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-black/70 border border-white/20 text-sm font-mono text-white placeholder-zinc-500 uppercase tracking-widest focus:outline-none focus:border-gta-cyan"
              />

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gta-cyan hover:bg-cyan-400 text-black font-mono text-xs font-bold uppercase tracking-wider shadow-neon-cyan transition-all"
              >
                EXECUTE CHEAT CODE
              </button>
            </form>
          </div>
        </div>
        {status}
        </OverlayDialog>
      )}
    </>
  );
}
