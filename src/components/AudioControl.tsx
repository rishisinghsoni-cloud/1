import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { sound } from '../utils/sound';

export const AudioControl: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(sound.getIsBgPlaying());
  const [isMuted, setIsMuted] = useState(sound.getIsMuted());

  const handleToggle = () => {
    sound.playClick();
    if (isMuted) {
      sound.setMuted(false);
      setIsMuted(false);
      sound.startBackgroundMusic();
      setIsPlaying(true);
    } else {
      const active = sound.toggleBackgroundMusic();
      setIsPlaying(active);
    }
  };

  return (
    <div className="fixed top-5 right-5 z-50 flex items-center gap-2">
      <button
        id="audio-toggle-btn"
        onClick={handleToggle}
        className="flex items-center gap-2.5 px-3.5 py-2 rounded-full glass-card hover:bg-white/10 text-xs font-medium text-neutral-300 hover:text-white transition-all shadow-lg cursor-pointer group border border-white/10"
        title={isPlaying && !isMuted ? 'Mute Background Audio' : 'Play Background Music'}
      >
        {isPlaying && !isMuted ? (
          <>
            <div className="flex items-end gap-0.5 h-3">
              <span className="w-0.5 bg-rose-400 animate-[bounce_1s_infinite_100ms] h-3 rounded-full" />
              <span className="w-0.5 bg-rose-400 animate-[bounce_1s_infinite_300ms] h-2 rounded-full" />
              <span className="w-0.5 bg-rose-400 animate-[bounce_1s_infinite_200ms] h-3.5 rounded-full" />
            </div>
            <Volume2 className="w-3.5 h-3.5 text-rose-400" />
            <span className="hidden sm:inline text-[11px] text-neutral-300">Music On</span>
          </>
        ) : (
          <>
            <VolumeX className="w-3.5 h-3.5 text-neutral-400 group-hover:text-neutral-200" />
            <span className="hidden sm:inline text-[11px] text-neutral-400 group-hover:text-neutral-200">
              Music Off
            </span>
          </>
        )}
      </button>
    </div>
  );
};
