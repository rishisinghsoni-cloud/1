import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DoorOpen, X, Sparkles } from 'lucide-react';
import { sound } from '../utils/sound';

export const EmergencyExit: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = () => {
    sound.playClick();
    setIsOpen(true);
  };

  const handleClose = () => {
    sound.playClick();
    setIsOpen(false);
  };

  return (
    <>
      {/* Floating Emergency Exit Button */}
      <motion.button
        id="emergency-exit-btn"
        onClick={handleClick}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 px-3.5 py-2 rounded-full glass-card hover:bg-rose-500/10 text-xs font-medium text-neutral-400 hover:text-rose-300 transition-all border border-white/10 hover:border-rose-500/30 shadow-xl cursor-pointer"
      >
        <DoorOpen className="w-3.5 h-3.5 text-rose-400" />
        <span>Emergency Exit 🚪</span>
      </motion.button>

      {/* Modal Popup */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 10 }}
              transition={{ type: 'spring', damping: 20, stiffness: 300 }}
              className="relative w-full max-w-sm glass-card p-6 rounded-3xl border border-white/15 shadow-2xl text-center space-y-4 glow-rose overflow-hidden"
            >
              {/* Background accent glow */}
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-rose-500/20 rounded-full blur-2xl pointer-events-none" />

              <button
                id="close-emergency-modal-x"
                onClick={handleClose}
                className="absolute top-4 right-4 p-1.5 rounded-full text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="w-12 h-12 mx-auto rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 text-2xl">
                🚪
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xl font-poppins font-bold text-white flex items-center justify-center gap-2">
                  Nice try 😂
                </h3>
                <p className="text-sm text-neutral-300 font-medium">
                  You&apos;re already too far in.
                </p>
              </div>

              <p className="text-xs text-neutral-400 italic">
                There is no escape from this level of curiosity! ✨
              </p>

              <motion.button
                id="close-emergency-modal-btn"
                onClick={handleClose}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 text-white text-xs font-semibold shadow-lg shadow-rose-500/20 hover:brightness-110 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Fine, take me back 😅
              </motion.button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
