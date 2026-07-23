import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, AlertTriangle, ArrowRight, Loader2 } from 'lucide-react';
import { sound } from '../../utils/sound';

interface Screen4Props {
  onNext: () => void;
}

export const Screen4Loading: React.FC<Screen4Props> = ({ onNext }) => {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'checking' | 'calculating' | 'loading' | 'error'>('checking');

  useEffect(() => {
    // Animate progress 0 -> 12 -> 34 -> 67 -> 91 -> 100
    const steps = [12, 34, 67, 91, 100];
    let stepIdx = 0;

    const interval = setInterval(() => {
      if (stepIdx < steps.length) {
        sound.playClick();
        setProgress(steps[stepIdx]);
        stepIdx++;
      } else {
        clearInterval(interval);
        // Phase 2: Calculating my chances...
        setTimeout(() => {
          setPhase('calculating');
          sound.playClick();
          // Phase 3: Loading...
          setTimeout(() => {
            setPhase('loading');
            // Phase 4: ERROR
            setTimeout(() => {
              setPhase('error');
              sound.playErrorGlitch();
            }, 1000);
          }, 1200);
        }, 800);
      }
    }, 450);

    return () => clearInterval(interval);
  }, []);

  const handleNext = () => {
    if (phase !== 'error') return;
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
      {/* Accent glow */}
      <div className="absolute -top-16 -left-16 w-36 h-36 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-semibold uppercase tracking-wider">
          <Cpu className="w-3.5 h-3.5" />
          AI Engine
        </span>
        <span className="text-[11px] text-neutral-500 font-mono">Step 4 of 5</span>
      </div>

      {/* Title */}
      <div className="space-y-1">
        <h2 className="text-2xl font-poppins font-bold text-white tracking-tight">
          Compatibility Check
        </h2>
        <p className="text-sm text-neutral-300">
          Running quantum algorithms...
        </p>
      </div>

      {/* Progress Box */}
      <div className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-4">
        {/* Stage 1: Compatibility bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-neutral-300 flex items-center gap-1.5">
              {progress < 100 && <Loader2 className="w-3.5 h-3.5 animate-spin text-purple-400" />}
              Checking compatibility...
            </span>
            <span className="text-purple-400 font-mono text-sm">{progress}%</span>
          </div>

          <div className="h-3 w-full bg-neutral-800 rounded-full overflow-hidden p-0.5 border border-white/5">
            <motion.div
              className="h-full bg-gradient-to-r from-purple-500 to-rose-500 rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut', duration: 0.3 }}
            />
          </div>
        </div>

        {/* Dynamic status lines */}
        <div className="min-h-[70px] flex flex-col justify-center space-y-2 pt-1">
          {phase === 'calculating' && (
            <motion.p
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs font-mono text-neutral-300 flex items-center gap-2"
            >
              <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-400" />
              Calculating my chances...
            </motion.p>
          )}

          {phase === 'loading' && (
            <motion.p
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs font-mono text-neutral-300 flex items-center gap-2"
            >
              <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-400" />
              Loading...
            </motion.p>
          )}

          {phase === 'error' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-2"
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-rose-500/20 border border-rose-500/40 text-rose-400 text-xs font-bold uppercase tracking-wider">
                <AlertTriangle className="w-3.5 h-3.5" />
                ERROR.
              </div>
              <p className="text-xs font-medium text-neutral-300 bg-rose-500/10 p-2.5 rounded-xl border border-rose-500/20">
                <span className="text-rose-300 font-semibold">Reason:</span> Only you know the answer. 😂
              </p>
            </motion.div>
          )}
        </div>
      </div>

      {/* Button */}
      <motion.button
        id="screen4-last-click-btn"
        onClick={handleNext}
        disabled={phase !== 'error'}
        whileHover={phase === 'error' ? { scale: 1.02 } : {}}
        whileTap={phase === 'error' ? { scale: 0.98 } : {}}
        className={`w-full py-4 px-6 rounded-2xl font-poppins font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
          phase === 'error'
            ? 'bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 text-white shadow-xl shadow-purple-500/20 hover:brightness-110 cursor-pointer'
            : 'bg-neutral-800 text-neutral-500 border border-neutral-700/50 cursor-not-allowed opacity-60'
        }`}
      >
        <span>One Last Click</span>
        <ArrowRight className="w-4 h-4" />
      </motion.button>
    </motion.div>
  );
};
