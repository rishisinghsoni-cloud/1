import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { Sparkles, MessageCircle, Copy, Check, RotateCcw } from 'lucide-react';
import { sound } from '../../utils/sound';

interface ScreenOutcomeTalkProps {
  onRestart: () => void;
}

export const ScreenOutcomeTalk: React.FC<ScreenOutcomeTalkProps> = ({ onRestart }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    sound.playSuccess();

    // Fire fireworks confetti
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ['#F43F5E', '#10B981', '#3B82F6', '#F59E0B'],
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ['#F43F5E', '#10B981', '#3B82F6', '#F59E0B'],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  const handleCopyMessage = () => {
    sound.playClick();
    navigator.clipboard.writeText("Hey Rishi! I checked out your website... let's talk! 😊");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-md mx-auto p-6 sm:p-8 glass-card rounded-3xl border border-emerald-500/30 shadow-2xl space-y-6 relative overflow-hidden text-center glow-emerald"
    >
      {/* Background ambient light */}
      <div className="absolute -top-20 -right-20 w-48 h-48 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />

      {/* Top Banner Badge */}
      <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold uppercase tracking-wider">
        <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
        Mission Successful 🎉
      </div>

      {/* Main Title */}
      <div className="space-y-3">
        <div className="text-5xl my-2 animate-bounce">🎉</div>
        <h2 className="text-3xl font-poppins font-bold text-white tracking-tight">
          Yay!
        </h2>
        <p className="text-base text-neutral-200 leading-relaxed font-medium">
          I promise making this website was harder than starting the conversation. 😂
        </p>
      </div>

      {/* Greeting card box */}
      <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-2">
        <p className="text-lg font-poppins font-bold text-emerald-300">
          Hi... I&apos;m Rishi. 👋
        </p>
        <p className="text-xs text-neutral-300">
          I&apos;m really glad you said yes! Let&apos;s start with a simple hello.
        </p>
      </div>

      {/* Quick message copy / action */}
      <div className="space-y-2 pt-2">
        <motion.button
          id="copy-greeting-btn"
          onClick={handleCopyMessage}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-poppins font-semibold text-sm shadow-xl shadow-emerald-500/20 hover:brightness-110 transition-all cursor-pointer flex items-center justify-center gap-2"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-white" />
              <span>Copied Message! 📋</span>
            </>
          ) : (
            <>
              <MessageCircle className="w-4 h-4" />
              <span>Copy Greeting to Send Rishi 💬</span>
            </>
          )}
        </motion.button>

        <button
          id="talk-restart-btn"
          onClick={() => {
            sound.playClick();
            onRestart();
          }}
          className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-white pt-2 cursor-pointer transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Replay Experience</span>
        </button>
      </div>
    </motion.div>
  );
};
