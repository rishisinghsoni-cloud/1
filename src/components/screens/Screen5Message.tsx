import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, MessageCircle, HeartHandshake, FastForward } from 'lucide-react';
import { sound } from '../../utils/sound';

interface Screen5Props {
  onChoice: (choice: 'talk' | 'honest') => void;
}

const fullMessage = `Hey,

If you've made it this far, thank you. 😊

I know this is a pretty random way to say it, but I thought it would be more fun than sending another text.

The first time I saw you, something about you genuinely caught my attention.

We haven't really talked much, but I'd honestly like the chance to know you better and see if we connect.

I do feel your replies have been a little dry, so maybe you're not interested—and that's completely okay.

I just didn't want to keep wondering 'what if' without being honest once.

If you'd like to know me too, I'd be happy to start with a simple conversation.

No pressure.
No expectations.

And if not...

That's completely okay too.

Either way, thank you for taking the time to read this.

— Rishi`;

export const Screen5Message: React.FC<Screen5Props> = ({ onChoice }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    let index = 0;
    const speed = 25; // ms per character

    const interval = setInterval(() => {
      if (index < fullMessage.length) {
        setDisplayedText(fullMessage.slice(0, index + 1));
        if (index % 15 === 0) {
          sound.playClick();
        }
        index++;
      } else {
        setIsDone(true);
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, []);

  const handleSkip = () => {
    if (!isDone) {
      sound.playClick();
      setDisplayedText(fullMessage);
      setIsDone(true);
    }
  };

  const handleSelectTalk = () => {
    sound.playSuccess();
    onChoice('talk');
  };

  const handleSelectHonest = () => {
    sound.playClick();
    onChoice('honest');
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 15 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -15 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-lg mx-auto p-6 sm:p-8 glass-card rounded-3xl border border-white/10 shadow-2xl space-y-6 relative overflow-hidden"
    >
      {/* Background warm soft glow */}
      <div className="absolute -top-20 -right-20 w-48 h-48 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-semibold uppercase tracking-wider">
          <Heart className="w-3.5 h-3.5" />
          A Sincere Note
        </span>
        <span className="text-[11px] text-neutral-500 font-mono">Final Step</span>
      </div>

      {/* Title */}
      <div className="space-y-1">
        <h2 className="text-2xl sm:text-3xl font-poppins font-bold text-white tracking-tight">
          Okay... jokes aside.
        </h2>
      </div>

      {/* Typewriter text container */}
      <div
        onClick={handleSkip}
        className="relative p-5 sm:p-6 rounded-2xl bg-black/40 border border-white/10 text-neutral-200 text-sm leading-relaxed font-sans space-y-3 cursor-pointer group hover:border-white/20 transition-all max-h-[380px] overflow-y-auto"
      >
        {!isDone && (
          <div className="absolute top-3 right-3 text-[10px] uppercase font-semibold text-neutral-400 group-hover:text-white transition-colors flex items-center gap-1 bg-white/10 px-2 py-0.5 rounded-full">
            <FastForward className="w-3 h-3" />
            Tap to show full text
          </div>
        )}

        <div className="whitespace-pre-line text-neutral-200 font-normal">
          {displayedText}
          {!isDone && <span className="inline-block w-2 h-4 ml-1 bg-rose-400 animate-pulse" />}
        </div>
      </div>

      {/* Choice Buttons - reveal when text is done or skipped */}
      <AnimatePresence>
        {isDone && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="space-y-3 pt-2"
          >
            <p className="text-xs text-center text-neutral-400 font-medium">
              What do you say?
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Green Button: Let's Talk 😊 */}
              <motion.button
                id="screen5-lets-talk-btn"
                onClick={handleSelectTalk}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-poppins font-semibold text-sm shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all cursor-pointer flex items-center justify-center gap-2 border border-emerald-400/30"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Let&apos;s Talk 😊</span>
              </motion.button>

              {/* Grey Button: Thanks for Being Honest 🤍 */}
              <motion.button
                id="screen5-honest-btn"
                onClick={handleSelectHonest}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3.5 px-5 rounded-2xl bg-neutral-800/80 hover:bg-neutral-700/80 text-neutral-200 font-poppins font-semibold text-sm transition-all cursor-pointer flex items-center justify-center gap-2 border border-neutral-700 hover:border-neutral-600"
              >
                <HeartHandshake className="w-4 h-4 text-neutral-400" />
                <span>Thanks for Being Honest 🤍</span>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
