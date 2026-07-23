import React from 'react';
import { motion } from 'motion/react';
import { Smile, Heart, RotateCcw } from 'lucide-react';
import { sound } from '../../utils/sound';

interface ScreenOutcomeHonestProps {
  onRestart: () => void;
}

export const ScreenOutcomeHonest: React.FC<ScreenOutcomeHonestProps> = ({ onRestart }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-md mx-auto p-6 sm:p-8 glass-card rounded-3xl border border-white/10 shadow-2xl space-y-6 relative overflow-hidden text-center"
    >
      {/* Gentle background glow */}
      <div className="absolute -top-16 -left-16 w-36 h-36 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 -right-16 w-36 h-36 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Badge */}
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-neutral-300 text-xs font-semibold uppercase tracking-wider">
        <Smile className="w-3.5 h-3.5 text-amber-300" />
        Respect & Appreciation
      </div>

      {/* Warm Smile Icon */}
      <div className="w-20 h-20 mx-auto rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-4xl shadow-inner">
        😊
      </div>

      {/* Main Respectful Message */}
      <div className="space-y-4 text-neutral-200 text-base leading-relaxed font-sans px-2">
        <p className="text-xl font-poppins font-bold text-white">
          That&apos;s completely okay. 😊
        </p>
        <p className="text-sm text-neutral-300">
          Thank you for reading till the end.
        </p>
        <p className="text-sm text-neutral-300">
          I genuinely wish you lots of happiness and success.
        </p>
        <p className="text-sm font-semibold text-rose-300 pt-1 flex items-center justify-center gap-1.5">
          <Heart className="w-4 h-4 fill-rose-400 text-rose-400" />
          Take care.
        </p>
      </div>

      {/* Restart button */}
      <div className="pt-4 border-t border-white/10">
        <button
          id="honest-restart-btn"
          onClick={() => {
            sound.playClick();
            onRestart();
          }}
          className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-white cursor-pointer transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Replay Experience</span>
        </button>
      </div>
    </motion.div>
  );
};
