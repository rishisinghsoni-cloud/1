import React from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, ArrowRight, Brain, Code, HeartHandshake } from 'lucide-react';
import { sound } from '../../utils/sound';

interface Screen1Props {
  onNext: () => void;
}

export const Screen1Warning: React.FC<Screen1Props> = ({ onNext }) => {
  const handleClick = () => {
    sound.playClick();
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 15 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -15 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-md mx-auto p-6 sm:p-8 glass-card rounded-3xl border border-white/10 shadow-2xl space-y-6 relative overflow-hidden"
    >
      {/* Background soft glow accent */}
      <div className="absolute -top-16 -left-16 w-36 h-36 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 -right-16 w-36 h-36 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Badge */}
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider">
          <ShieldAlert className="w-3.5 h-3.5" />
          Attention
        </span>
        <span className="text-[11px] text-neutral-500 font-mono">Step 1 of 5</span>
      </div>

      {/* Main Title */}
      <div className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-poppins font-bold text-white tracking-tight flex items-center gap-2">
          ⚠️ Warning
        </h1>
        <p className="text-base text-neutral-300 italic font-medium">
          «Before you continue...»
        </p>
      </div>

      {/* Content list */}
      <div className="space-y-3 pt-2">
        <p className="text-xs font-semibold text-neutral-400 uppercase tracking-widest">
          This website contains:
        </p>

        <div className="space-y-2.5">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
            className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-rose-500/10 text-rose-400">
                <HeartHandshake className="w-4 h-4" />
              </div>
              <span className="text-sm font-medium text-neutral-200">Courage</span>
            </div>
            <span className="text-sm font-bold text-rose-400 font-mono">97% 😭</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25 }}
            className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400">
                <Code className="w-4 h-4" />
              </div>
              <span className="text-sm font-medium text-neutral-200">Coding</span>
            </div>
            <span className="text-sm font-bold text-blue-400 font-mono">2% 👨‍💻</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35 }}
            className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
                <Brain className="w-4 h-4" />
              </div>
              <span className="text-sm font-medium text-neutral-200">Overthinking</span>
            </div>
            <span className="text-sm font-bold text-amber-400 font-mono">1% 🤡</span>
          </motion.div>
        </div>
      </div>

      {/* Button */}
      <motion.button
        id="screen1-curious-btn"
        onClick={handleClick}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 text-white font-poppins font-semibold text-sm shadow-xl shadow-rose-500/20 hover:shadow-rose-500/30 transition-all cursor-pointer flex items-center justify-center gap-2 group mt-4"
      >
        <span>I&apos;m Curious 👀</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </motion.button>
    </motion.div>
  );
};
