import { useCallback, useEffect, useState } from 'react';
import { audioManager } from '../utils/audio';

export default function usePortfolioHud() {
  const [isTurbo, setIsTurbo] = useState(false);
  const [isPhoneOpen, setIsPhoneOpen] = useState(false);
  const [isConsoleOpen, setIsConsoleOpen] = useState(false);
  const [wantedRequest, setWantedRequest] = useState(0);
  const [notice, setNotice] = useState('');
  const [cinematicAudio, setCinematicAudio] = useState(audioManager.cinematicAudio);
  const toggleTurbo = useCallback(() => setIsTurbo(enabled => !enabled), []);
  const requestWanted = useCallback(() => setWantedRequest(request => request + 1), []);
  const toggleCinematicAudio = () => {
    const enabled = !audioManager.cinematicAudio;
    audioManager.setCinematicAudio(enabled);
    setCinematicAudio(enabled);
  };

  useEffect(() => {
    const activate = () => audioManager.startAmbience();
    const syncVisibility = () => {
      if (document.hidden) audioManager.stopAmbience();
      else if (audioManager.ctx?.state === 'running') activate();
    };
    window.addEventListener('click', activate, true);
    window.addEventListener('keydown', activate, true);
    document.addEventListener('visibilitychange', syncVisibility);
    return () => {
      window.removeEventListener('click', activate, true);
      window.removeEventListener('keydown', activate, true);
      document.removeEventListener('visibilitychange', syncVisibility);
      audioManager.stopAmbience();
    };
  }, []);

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
        await navigator.share({ title: document.title, url: location.href });
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    await copySiteLink();
  };

  return {
    isTurbo,
    notice,
    copySiteLink,
    navProps: {
      wantedRequest,
      cinematicAudio,
      onToggleCinematicAudio: toggleCinematicAudio,
      onShare: shareSite,
      onOpenPhone: () => setIsPhoneOpen(true),
      onOpenConsole: () => setIsConsoleOpen(true),
    },
    phoneProps: {
      isOpen: isPhoneOpen,
      onClose: () => setIsPhoneOpen(false),
    },
    consoleProps: {
      isOpen: isConsoleOpen,
      onClose: () => setIsConsoleOpen(false),
      onToggleTurbo: toggleTurbo,
      isTurbo,
      onWanted: requestWanted,
    },
  };
}
