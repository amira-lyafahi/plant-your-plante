
import React, { useState, useCallback, useEffect } from 'react';
import ToolButton from './components/ToolButton';
import Tree from './components/Tree';
import MessagePopup from './components/MessagePopup';
import { GameStage, Tool, ToolConfig } from './types';

const CORRECT_SEQUENCE: Tool[] = ['seed', 'water', 'sun', 'harvest'];
const TOOLS: ToolConfig[] = [
  { id: 'seed', label: 'بذرة', icon: '🌱', color: 'bg-yellow-500' },
  { id: 'water', label: 'ماء', icon: '💧', color: 'bg-blue-500' },
  { id: 'sun', label: 'شمس', icon: '☀️', color: 'bg-orange-500' },
  { id: 'harvest', label: 'قطف', icon: '🧺', color: 'bg-red-400' },
];

const STAGE_TRANSITIONS: Record<Tool, GameStage> = {
  seed: GameStage.SEED_PLANTED,
  water: GameStage.SPROUTED,
  sun: GameStage.FLOWERING,
  harvest: GameStage.FRUITED,
};

// Simple audio player utility
const playSound = (url: string) => {
  try {
    new Audio(url).play();
  } catch (e) {
    console.error("Failed to play sound", e);
  }
};

const App: React.FC = () => {
  const [stage, setStage] = useState<GameStage>(GameStage.EMPTY_PLOT);
  const [currentStep, setCurrentStep] = useState(0);
  const [feedback, setFeedback] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [isComplete, setIsComplete] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [uniqueKey, setUniqueKey] = useState(0);

  const handleToolClick = useCallback((tool: Tool) => {
    if (isComplete || isLocked) return;

    // Play a gentle click sound for every interaction
    playSound('https://actions.google.com/sounds/v1/ui/ui_tap_forward.ogg');

    if (tool === CORRECT_SEQUENCE[currentStep]) {
      // Correct tool - play a positive sound
      // Using a slight delay to avoid sounds overlapping too much
      setTimeout(() => playSound('https://actions.google.com/sounds/v1/positive/magic_chime.ogg'), 100);
      setFeedback({ message: 'أحسنت!', type: 'success' });
      
      const nextStage = STAGE_TRANSITIONS[tool];
      setStage(nextStage);
      
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);

      if (nextStep === CORRECT_SEQUENCE.length) {
        setIsLocked(true);
        setTimeout(() => {
          setIsComplete(true);
          playSound('https://actions.google.com/sounds/v1/human_voices/celebration_and_applause.ogg');
        }, 1000);
      }
    } else {
      // Incorrect tool - play an error sound
      setTimeout(() => playSound('https://actions.google.com/sounds/v1/negative/beeping_error_sound.ogg'), 100);
      setFeedback({ message: 'جرب مرة أخرى 🌼', type: 'error' });
    }
     // Force re-render of message popup
    setUniqueKey(prev => prev + 1);
  }, [currentStep, isComplete, isLocked]);

  const resetGame = () => {
    setStage(GameStage.EMPTY_PLOT);
    setCurrentStep(0);
    setFeedback(null);
    setIsComplete(false);
    setIsLocked(false);
  };
  
  // Effect for background music
  useEffect(() => {
    const backgroundMusic = new Audio('https://assets.mixkit.co/music/preview/mixkit-sunshower-569.mp3');
    backgroundMusic.loop = true;
    backgroundMusic.volume = 0.15; // Keep volume low and pleasant

    const playPromise = backgroundMusic.play();
    if (playPromise !== undefined) {
      playPromise.catch(error => {
        console.warn("Background music autoplay was prevented by the browser:", error);
      });
    }

    // Cleanup function to stop music when component unmounts
    return () => {
      backgroundMusic.pause();
      backgroundMusic.currentTime = 0;
    };
  }, []); // Empty dependency array ensures this runs only once on mount

  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes sprout-up {
        0% { transform: scale(0); opacity: 0; }
        70% { transform: scale(1.1); opacity: 1; }
        100% { transform: scale(1); opacity: 1; }
      }
      .animate-sprout-up { animation: sprout-up 0.5s ease-out forwards; }

      @keyframes tree-grow {
        0% { transform: scale(0); opacity: 0; }
        100% { transform: scale(1); opacity: 1; }
      }
      .animate-tree-grow { animation: tree-grow 0.8s ease-out forwards; }
      
      @keyframes medal-appear {
        0% { transform: translateY(50px) scale(0.5); opacity: 0; }
        100% { transform: translateY(0) scale(1); opacity: 1; }
      }
      .animate-medal-appear { animation: medal-appear 0.7s cubic-bezier(0.68, -0.55, 0.27, 1.55) forwards; }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);


  return (
    <div className="relative w-screen h-screen overflow-hidden bg-gradient-to-b from-sky-300 to-sky-500 flex flex-col justify-between items-center text-center select-none">
      {/* Sun */}
      <div className="absolute top-8 left-8">
          <div className="w-24 h-24 sm:w-32 sm:h-32 bg-yellow-300 rounded-full shadow-lg animate-pulse"></div>
      </div>
      {/* Clouds */}
      <div className="absolute top-1/4 left-[15%] w-16 h-10 sm:w-24 sm:h-16 bg-white/80 rounded-full shadow-md"></div>
      <div className="absolute top-1/5 right-[20%] w-24 h-16 sm:w-32 sm:h-20 bg-white/70 rounded-full shadow-md"></div>
      <div className="absolute top-1/3 right-[10%] w-20 h-12 sm:w-28 sm:h-16 bg-white/75 rounded-full shadow-md"></div>

      {/* Ground */}
      <div className="absolute bottom-0 left-0 w-full h-1/3 bg-green-500">
          <div className="absolute bottom-4 left-1/4 w-8 h-8">
              {/* Flower 1 */}
              <div className="absolute w-4 h-4 bg-pink-400 rounded-full top-0 left-2"></div>
              <div className="absolute w-4 h-4 bg-pink-400 rounded-full top-2 left-0"></div>
              <div className="absolute w-4 h-4 bg-pink-400 rounded-full top-2 left-4"></div>
              <div className="absolute w-3 h-3 bg-yellow-200 rounded-full top-2 left-2.5"></div>
          </div>
          <div className="absolute bottom-8 right-1/3 w-8 h-8">
              {/* Flower 2 */}
              <div className="absolute w-4 h-4 bg-purple-400 rounded-full top-0 left-2"></div>
              <div className="absolute w-4 h-4 bg-purple-400 rounded-full top-2 left-0"></div>
              <div className="absolute w-4 h-4 bg-purple-400 rounded-full top-2 left-4"></div>
              <div className="absolute w-3 h-3 bg-yellow-200 rounded-full top-2 left-2.5"></div>
          </div>
      </div>


      {/* Main Content */}
      <main className="z-10 w-full max-w-4xl mx-auto px-4 flex flex-col h-full">
        {isComplete ? (
          <div className="flex-grow flex flex-col items-center justify-center text-white">
             <div className="animate-medal-appear bg-white/30 backdrop-blur-sm p-8 rounded-3xl shadow-2xl">
                <h1 className="text-4xl sm:text-6xl font-bold mb-4 drop-shadow-lg">!مبروك</h1>
                <p className="text-2xl sm:text-3xl mb-6 drop-shadow-md">لقد زرعت شجرتك</p>
                <div className="text-6xl sm:text-8xl animate-bounce">🏅</div>
                <p className="text-xl sm:text-2xl font-bold mt-2">صديق البيئة الصغير</p>
                <button 
                  onClick={resetGame}
                  className="mt-8 bg-yellow-400 text-yellow-900 font-bold py-3 px-8 rounded-full text-xl sm:text-2xl shadow-lg transition transform hover:scale-105"
                >
                  العب مرة أخرى
                </button>
            </div>
          </div>
        ) : (
          <div className="flex-grow flex flex-col items-center justify-start pt-8 sm:pt-16">
            <h1 className="text-4xl sm:text-5xl font-bold text-white drop-shadow-lg">
              هيا نزرع شجرتنا!
            </h1>
          </div>
        )}

        <div className="w-full flex justify-center items-end h-80 sm:h-96">
          <Tree stage={stage} />
        </div>
        
        {!isComplete && (
          <div className="w-full py-6 sm:py-8 flex justify-center items-center gap-2 sm:gap-4 md:gap-6">
            {TOOLS.map((tool) => (
              <ToolButton
                key={tool.id}
                icon={tool.icon}
                label={tool.label}
                color={tool.color}
                onClick={() => handleToolClick(tool.id)}
                disabled={isComplete || isLocked}
              />
            ))}
          </div>
        )}
      </main>
      
      <MessagePopup key={uniqueKey} message={feedback?.message || null} type={feedback?.type || 'success'} />

    </div>
  );
};

export default App;
