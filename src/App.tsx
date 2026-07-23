import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ScreenStep } from './types';
import { Background } from './components/Background';
import { AudioControl } from './components/AudioControl';
import { EmergencyExit } from './components/EmergencyExit';
import { Screen1Warning } from './components/screens/Screen1Warning';
import { Screen2Status } from './components/screens/Screen2Status';
import { Screen3HumanVerify } from './components/screens/Screen3HumanVerify';
import { Screen4Loading } from './components/screens/Screen4Loading';
import { Screen5Message } from './components/screens/Screen5Message';
import { ScreenOutcomeTalk } from './components/screens/ScreenOutcomeTalk';
import { ScreenOutcomeHonest } from './components/screens/ScreenOutcomeHonest';

export default function App() {
  const [currentStep, setCurrentStep] = useState<ScreenStep>('screen1');

  const getStepIndex = (): number => {
    switch (currentStep) {
      case 'screen1': return 1;
      case 'screen2': return 2;
      case 'screen3': return 3;
      case 'screen4': return 4;
      case 'screen5': return 5;
      default: return 5;
    }
  };

  const isOutcome = currentStep === 'outcome_talk' || currentStep === 'outcome_honest';

  return (
    <div className="relative min-h-screen w-full bg-[#0F0F0F] text-neutral-100 flex flex-col justify-between items-center p-4 sm:p-6 md:p-8 font-['Inter',sans-serif] selection:bg-rose-500/30 overflow-x-hidden">
      {/* Animated Background */}
      <Background showHearts={currentStep === 'outcome_talk'} />

      {/* Floating Audio Toggle */}
      <AudioControl />

      {/* Floating Emergency Exit */}
      <EmergencyExit />

      {/* Top Header / Progress Bar */}
      <header className="w-full max-w-md pt-2 pb-4 z-10 flex flex-col items-center gap-2">
        <span className="text-[11px] font-semibold tracking-widest text-neutral-400 uppercase font-poppins">
          An Interactive Note
        </span>

        {/* Step dots */}
        {!isOutcome && (
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((stepNum) => {
              const active = getStepIndex() >= stepNum;
              const isCurrent = getStepIndex() === stepNum;
              return (
                <motion.div
                  key={stepNum}
                  animate={{
                    width: isCurrent ? 24 : 8,
                    backgroundColor: active ? '#F43F5E' : 'rgba(255, 255, 255, 0.2)',
                  }}
                  transition={{ duration: 0.3 }}
                  className="h-2 rounded-full"
                />
              );
            })}
          </div>
        )}
      </header>

      {/* Main Content Card Area */}
      <main className="w-full max-w-lg z-10 my-auto py-4 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {currentStep === 'screen1' && (
            <Screen1Warning key="screen1" onNext={() => setCurrentStep('screen2')} />
          )}

          {currentStep === 'screen2' && (
            <Screen2Status key="screen2" onNext={() => setCurrentStep('screen3')} />
          )}

          {currentStep === 'screen3' && (
            <Screen3HumanVerify key="screen3" onNext={() => setCurrentStep('screen4')} />
          )}

          {currentStep === 'screen4' && (
            <Screen4Loading key="screen4" onNext={() => setCurrentStep('screen5')} />
          )}

          {currentStep === 'screen5' && (
            <Screen5Message
              key="screen5"
              onChoice={(choice) => {
                if (choice === 'talk') {
                  setCurrentStep('outcome_talk');
                } else {
                  setCurrentStep('outcome_honest');
                }
              }}
            />
          )}

          {currentStep === 'outcome_talk' && (
            <ScreenOutcomeTalk
              key="outcome_talk"
              onRestart={() => setCurrentStep('screen1')}
            />
          )}

          {currentStep === 'outcome_honest' && (
            <ScreenOutcomeHonest
              key="outcome_honest"
              onRestart={() => setCurrentStep('screen1')}
            />
          )}
        </AnimatePresence>
      </main>

      {/* Footer copyright / subtle signature */}
      <footer className="w-full z-10 py-3 text-center text-[11px] text-neutral-500 font-medium">
        Crafted with care &bull; — Rishi
      </footer>
    </div>
  );
}
