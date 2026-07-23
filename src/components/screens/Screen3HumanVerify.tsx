import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { sound } from '../../utils/sound';

interface Screen3Props {
  onNext: () => void;
}

export const Screen3HumanVerify: React.FC<Screen3Props> = ({ onNext }) => {
  const [checked, setChecked] = useState({
    memes: false,
    ignore: false,
    randomButtons: false,
  });

  const allChecked = checked.memes && checked.ignore && checked.randomButtons;

  const toggleCheck = (key: keyof typeof checked) => {
    sound.playCheckmark();
    const nextVal = !checked[key];
    const newChecked = { ...checked, [key]: nextVal };
    setChecked(newChecked);

    if (newChecked.memes && newChecked.ignore && newChecked.randomButtons) {
      sound.playSuccess();
    }
  };

  const handleNext = () => {
    if (!allChecked) return;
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
      {/* Background glow accent */}
      <div className="absolute -top-16 -right-16 w-36 h-36 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
          <UserCheck className="w-3.5 h-3.5" />
          CAPTCHA Test
        </span>
        <span className="text-[11px] text-neutral-500 font-mono">Step 3 of 5</span>
      </div>

      {/* Question */}
      <div className="space-y-1">
        <h2 className="text-2xl font-poppins font-bold text-white tracking-tight">
          Human Verification
        </h2>
        <p className="text-sm font-medium text-neutral-300">
          Are you really a human?
        </p>
      </div>

      {/* Checkboxes list */}
      <div className="space-y-3 pt-2">
        {/* Checkbox 1 */}
        <label
          id="verify-checkbox-memes"
          onClick={() => toggleCheck('memes')}
          className={`flex items-center gap-3.5 p-4 rounded-2xl border transition-all cursor-pointer user-select-none ${
            checked.memes
              ? 'bg-blue-500/10 border-blue-500/40 text-white shadow-lg shadow-blue-500/5'
              : 'bg-white/5 border-white/10 text-neutral-300 hover:border-white/20 hover:bg-white/10'
          }`}
        >
          <div
            className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all ${
              checked.memes
                ? 'bg-blue-500 text-white shadow-md shadow-blue-500/30'
                : 'border border-neutral-600 bg-neutral-800'
            }`}
          >
            {checked.memes && <CheckCircle2 className="w-4 h-4 text-white" />}
          </div>
          <span className="text-sm font-medium">I laugh at good memes.</span>
        </label>

        {/* Checkbox 2 */}
        <label
          id="verify-checkbox-ignore"
          onClick={() => toggleCheck('ignore')}
          className={`flex items-center gap-3.5 p-4 rounded-2xl border transition-all cursor-pointer user-select-none ${
            checked.ignore
              ? 'bg-blue-500/10 border-blue-500/40 text-white shadow-lg shadow-blue-500/5'
              : 'bg-white/5 border-white/10 text-neutral-300 hover:border-white/20 hover:bg-white/10'
          }`}
        >
          <div
            className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all ${
              checked.ignore
                ? 'bg-blue-500 text-white shadow-md shadow-blue-500/30'
                : 'border border-neutral-600 bg-neutral-800'
            }`}
          >
            {checked.ignore && <CheckCircle2 className="w-4 h-4 text-white" />}
          </div>
          <span className="text-sm font-medium">I sometimes ignore messages.</span>
        </label>

        {/* Checkbox 3 */}
        <label
          id="verify-checkbox-random"
          onClick={() => toggleCheck('randomButtons')}
          className={`flex items-center gap-3.5 p-4 rounded-2xl border transition-all cursor-pointer user-select-none ${
            checked.randomButtons
              ? 'bg-blue-500/10 border-blue-500/40 text-white shadow-lg shadow-blue-500/5'
              : 'bg-white/5 border-white/10 text-neutral-300 hover:border-white/20 hover:bg-white/10'
          }`}
        >
          <div
            className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all ${
              checked.randomButtons
                ? 'bg-blue-500 text-white shadow-md shadow-blue-500/30'
                : 'border border-neutral-600 bg-neutral-800'
            }`}
          >
            {checked.randomButtons && <CheckCircle2 className="w-4 h-4 text-white" />}
          </div>
          <span className="text-sm font-medium">I click random buttons.</span>
        </label>
      </div>

      {/* Verification Success Banner */}
      <AnimatePresence>
        {allChecked && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-sm font-bold shadow-lg shadow-emerald-500/10"
          >
            <span>Verification Successful ✅</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Button */}
      <motion.button
        id="screen3-next-btn"
        onClick={handleNext}
        disabled={!allChecked}
        whileHover={allChecked ? { scale: 1.02 } : {}}
        whileTap={allChecked ? { scale: 0.98 } : {}}
        className={`w-full py-4 px-6 rounded-2xl font-poppins font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
          allChecked
            ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-xl shadow-blue-500/20 hover:brightness-110 cursor-pointer'
            : 'bg-neutral-800 text-neutral-500 border border-neutral-700/50 cursor-not-allowed opacity-60'
        }`}
      >
        <span>Next</span>
        <ArrowRight className="w-4 h-4" />
      </motion.button>
    </motion.div>
  );
};
