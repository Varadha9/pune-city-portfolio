import React, { useState } from 'react';
import { X, Send, Mail } from 'lucide-react';
import usePuneClock from '../../hooks/usePuneClock';
import OverlayDialog from '../OverlayDialog';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '../icons/BrandIcons';
import { PROTAGONIST_PROFILE } from '../../data/skills';
import { audioManager } from '../../utils/audio';

export default function BurnerPhone({ isOpen, onClose, isProjects = false }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [draftRequested, setDraftRequested] = useState(false);

  const { puneTime } = usePuneClock(isOpen);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    audioManager.playMissionPassed();
    setDraftRequested(true);

    // Form mailto trigger
    const subject = encodeURIComponent(`[GTA VI HEIST INQUIRY] From: ${form.name}`);
    const body = encodeURIComponent(`Operator Name: ${form.name}\nEmail: ${form.email}\n\nMission Transmission:\n${form.message}`);
    window.location.href = `mailto:${PROTAGONIST_PROFILE.contacts.email}?subject=${subject}&body=${body}`;
  };

  return (
    <OverlayDialog label="Burner phone contact" onClose={onClose}>
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in" onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      {/* Smartphone Chassis */}
      <div className="relative w-full max-w-sm rounded-[40px] border-4 border-zinc-700 bg-[#0c0816] p-4 shadow-2xl shadow-gta-pink/20 overflow-hidden flex flex-col justify-between h-[640px] max-h-full">
        {/* Dynamic Island / Notch */}
        <div className="relative z-20 flex items-center justify-between px-4 pt-1 pb-3 text-[10px] font-mono text-zinc-400">
          <span>{puneTime}</span>
          <div className="w-20 h-4 rounded-full bg-black flex items-center justify-center space-x-1">
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-800" />
            <span className="w-1.5 h-1.5 rounded-full bg-blue-900" />
          </div>
          <div className="flex items-center space-x-1">
            <span>5G</span>
            <div className="w-3.5 h-2 rounded-sm border border-zinc-400 p-[1px]">
              <div className="w-full h-full bg-gta-green" />
            </div>
          </div>
        </div>

        {/* Close Button */}
        <button
          aria-label="Close phone"
          onClick={() => {
            audioManager.playClick();
            onClose();
          }}
          className="absolute top-4 right-4 z-30 p-1.5 rounded-full bg-white/10 hover:bg-gta-pink text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Phone Screen Contents */}
        <div className="relative z-10 flex-1 overflow-y-auto px-2 py-1 flex flex-col justify-between">
          <div>
            {/* Header */}
            <div className="text-center my-3">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr from-gta-pink to-gta-orange p-0.5 shadow-neon-pink mb-2">
                <div className="w-full h-full rounded-2xl bg-[#120822] flex items-center justify-center font-gta text-lg text-white">
                  IF
                </div>
              </div>
              <h3 className="font-gta text-lg text-white">iFRUIT BURNER PHONE</h3>
              <p className="text-[10px] font-mono text-gta-cyan">CONTACT // DISPATCH</p>
            </div>

            {/* Quick Dial Apps */}
            <div className="grid grid-cols-3 gap-2 my-4">
              <a
                href={PROTAGONIST_PROFILE.contacts.github}
                target="_blank"
                rel="noreferrer"
                onClick={() => audioManager.playClick()}
                className="p-3 rounded-2xl bg-black/50 border border-white/10 hover:border-white/30 text-center flex flex-col items-center justify-center transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-zinc-900 group-hover:bg-gta-pink flex items-center justify-center text-white mb-1 transition-colors">
                  <Github className="w-5 h-5" />
                </div>
                <span className="text-[9px] font-mono text-zinc-300">GitHub</span>
              </a>

              <a
                href={PROTAGONIST_PROFILE.contacts.linkedin}
                target="_blank"
                rel="noreferrer"
                onClick={() => audioManager.playClick()}
                className="p-3 rounded-2xl bg-black/50 border border-white/10 hover:border-white/30 text-center flex flex-col items-center justify-center transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-zinc-900 group-hover:bg-gta-cyan group-hover:text-black flex items-center justify-center text-white mb-1 transition-colors">
                  <Linkedin className="w-5 h-5" />
                </div>
                <span className="text-[9px] font-mono text-zinc-300">LinkedIn</span>
              </a>

              <a
                href={`mailto:${PROTAGONIST_PROFILE.contacts.email}`}
                onClick={() => audioManager.playClick()}
                className="p-3 rounded-2xl bg-black/50 border border-white/10 hover:border-white/30 text-center flex flex-col items-center justify-center transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-zinc-900 group-hover:bg-gta-orange flex items-center justify-center text-white mb-1 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="text-[9px] font-mono text-zinc-300">Email</span>
              </a>
            </div>

            <a className="btn btn-glass btn-sm w-full mb-4" href={isProjects ? '../varad-mandhare-resume.pdf' : './varad-mandhare-resume.pdf'} download>Download résumé (PDF)</a>

            {/* Direct Dispatch Message Form */}
            <form onSubmit={handleSubmit} className="space-y-2.5">
              <p className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider">
                COMPOSE AN EMAIL
              </p>

              <input
                type="text"
                required
                aria-label="Your name"
                autoComplete="name"
                placeholder="YOUR OPERATOR / NAME"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-black/60 border border-white/10 text-xs font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-gta-pink"
              />

              <input
                type="email"
                required
                aria-label="Your email"
                autoComplete="email"
                placeholder="YOUR EMAIL / COMM FREQ"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-black/60 border border-white/10 text-xs font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-gta-pink"
              />

              <textarea
                required
                rows={3}
                aria-label="Your message"
                placeholder="MISSION DETAILS & SPECIFICATIONS..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-black/60 border border-white/10 text-xs font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-gta-pink resize-none"
              />

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gta-pink hover:bg-gta-pink-hover text-white text-xs font-mono font-bold uppercase tracking-wider shadow-neon-pink flex items-center justify-center space-x-1.5 transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                <span>OPEN EMAIL DRAFT</span>
              </button>
              {draftRequested && <p role="status" className="text-xs text-zinc-300">Send the draft from your email app, or email {PROTAGONIST_PROFILE.contacts.email} directly.</p>}
            </form>
          </div>

          {/* Bottom Home Indicator Bar */}
          <div className="w-32 h-1 bg-white/30 rounded-full mx-auto my-2" />
        </div>
      </div>
    </div>
    </OverlayDialog>
  );
}
