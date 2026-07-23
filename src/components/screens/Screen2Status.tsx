import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Activity, ArrowRight } from 'lucide-react';
import { sound } from '../../utils/sound';

interface Screen2Props {
  onNext: () => void;
}

export const Screen2Status: React.FC<Screen2Props> = ({ onNext }) => {
  const bpmSteps = [72, 104, 138, 162];
  const [currentStep, setCurrentStep] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    // Step through the heart rate BPM animation
    sound.playHeartbeat(bpmSteps[currentStep]);

    if (currentStep < bpmSteps.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStep((prev) => prev + 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setIsFinished(true);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [currentStep]);

  const handleNext = () => {
    sound.playClick();
    onNext();
  };

  const currentBpm = bpmSteps[currentStep];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 15 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -15 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-md mx-auto p-6 sm:p-8 glass-card rounded-3xl border border-white/10 shadow-2xl space-y-6 relative overflow-hidden text-center"
    >
      {/* Background glow based on heart rate */}
      <div
        className="absolute inset-0 bg-rose-500/10 blur-3xl pointer-events-none transition-opacity duration-500"
        style={{ opacity: 0.1 + currentStep * 0.1 }}
      />

      {/* Top indicator */}
      <div className="flex items-center justify-between text-left">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold uppercase tracking-wider">
          <Activity className="w-3.5 h-3.5" />
          Live Telemetry
        </span>
        <span className="text-[11px] text-neutral-500 font-mono">Step 2 of 5</span>
      </div>

      {/* Funny Nervous Cat / Sweat Avatar Meme */}
      <div className="relative mx-auto w-28 h-28 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-rose-500/10 blur-xl animate-pulse" />
        <motion.div
          animate={{
            scale: [1, 1.05 + currentStep * 0.04, 1],
            rotate: [0, -2, 2, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: Math.max(0.3, 1.2 - currentStep * 0.25),
          }}
          className="relative w-24 h-24 rounded-3xl glass-card border border-rose-500/30 flex items-center justify-center text-5xl shadow-xl overflow-hidden bg-gradient-to-b from-white/10 to-transparent"
        >
          {/* Sweating Meme Emoji Representation */}
          {currentBpm >= 162 ? '🥵' : currentBpm >= 138 ? '😰' : currentBpm >= 104 ? '😬' : '😅'}

          {/* Sweating drops effect */}
          <motion.span
            animate={{ y: [0, 15], opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.6 }}
            className="absolute top-2 right-3 text-sm"
          >
            💧
          </motion.span>
        </motion.div>
      </div>

      {/* Titles */}
      <div className="space-y-1">
        <h2 className="text-2xl font-poppins font-bold text-white tracking-tight">
          Current Status
        </h2>
        <p className="text-sm text-neutral-300">
          Me after sending you this link...
        </p>
      </div>

      {/* Heart rate monitor */}
      <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-3">
        <div className="flex items-center justify-center gap-3">
          <motion.div
            animate={{ scale: [1, 1.3, 1] }}
            transition={{
              repeat: Infinity,
              duration: Math.max(0.3, 0.9 - currentStep * 0.18),
            }}
          >
            <Heart className="w-8 h-8 text-rose-500 fill-rose-500 drop-shadow-[0_0_12px_rgba(244,63,94,0.8)]" />
          </motion.div>
          <span className="text-3xl font-mono font-bold text-rose-400 tracking-wider">
            ❤️ {currentBpm} <span className="text-sm font-sans text-neutral-400 font-normal">BPM</span>
          </span>
        </div>

        {/* Electrocardiogram pulse line */}
        <div className="h-8 flex items-center justify-center gap-1 overflow-hidden opacity-80">
          {Array.from({ length: 16 }).map((_, i) => (
            <motion.div
              key={i}
              animate={{
                height: [
                  '20%',
                  i % 3 === 0 ? `${Math.min(100, 30 + currentStep * 20)}%` : '15%',
                  '20%',
                ],
              }}
              transition={{
                repeat: Infinity,
                duration: 0.6,
                delay: i * 0.04,
              }}
              className="w-1 bg-rose-500/60 rounded-full"
            />
          ))}
        </div>
      </div>

      {/* After animation message */}
      <AnimatePresence>
        {isFinished && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 py-2.5 px-4 rounded-xl"
          >
            «Okay... let&apos;s pretend I&apos;m calm. 😂»
          </motion.p>
        )}
      </AnimatePresence>

      {/* Button */}
      <motion.button
        id="screen2-continue-btn"
        onClick={handleNext}
        disabled={!isFinished}
        whileHover={isFinished ? { scale: 1.02 } : {}}
        whileTap={isFinished ? { scale: 0.98 } : {}}
        className={`w-full py-4 px-6 rounded-2xl font-poppins font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
          isFinished
            ? 'bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-xl shadow-rose-500/20 hover:brightness-110 cursor-pointer'
            : 'bg-neutral-800 text-neutral-500 border border-neutral-700/50 cursor-not-allowed opacity-60'
        }`}
      >
        <span>Continue</span>
        <ArrowRight className="w-4 h-4" />
      </motion.button>
    </motion.div>
  );
};
