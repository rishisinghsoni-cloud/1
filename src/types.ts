export type ScreenStep = 
  | 'screen1' // Warning
  | 'screen2' // Status & Heartbeat
  | 'screen3' // Human Verification
  | 'screen4' // Compatibility Loading & Error
  | 'screen5' // The Letter & Buttons
  | 'outcome_talk'   // Let's Talk 😊
  | 'outcome_honest'; // Thanks for Being Honest 🤍

export interface AudioState {
  isMuted: boolean;
  isBgMusicPlaying: boolean;
  volume: number;
}
