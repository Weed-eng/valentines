import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { useCreateResponse } from "@/hooks/use-responses";
import { HeartBackground } from "@/components/HeartBackground";
import { Heart, Stars } from "lucide-react";

// Fun phrases for the "No" button
const NO_PHRASES = [
  "No",
  "Are you sure?",
  "Really sure?",
  "Think again!",
  "Last chance!",
  "Surely not?",
  "You might regret this!",
  "Give it another thought!",
  "Are you absolutely certain?",
  "This could be a mistake!",
  "Have a heart!",
  "Don't be so cold!",
  "Change of heart?",
  "Wouldn't you reconsider?",
  "Is that your final answer?",
  "You're breaking my heart ;(",
];

export default function Home() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const noButtonRef = useRef<HTMLButtonElement>(null);

  const createResponse = useCreateResponse();

  const yesScale = 1 + noCount * 0.12;

  const handleNoHover = () => {
    // Calculate random position but keep it somewhat within viewport
    const x = Math.random() * (window.innerWidth - 200);
    const y = Math.random() * (window.innerHeight - 200);
    setNoButtonPos({ x, y });
    setNoCount(noCount + 1);
  };

  const handleYesClick = () => {
    setYesPressed(true);
    createResponse.mutate({ answer: "yes" });

    // Trigger confetti
    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) =>
      Math.random() * (max - min) + min;

    const interval: any = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);

      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);
  };

  // Initial random position for "No" button after first hover
  const getNoButtonStyles = () => {
    if (noCount === 0) return {};
    return {
      position: "fixed" as const,
      left: noButtonPos.x,
      top: noButtonPos.y,
    };
  };

  const getNoButtonText = () => {
    return NO_PHRASES[Math.min(noCount, NO_PHRASES.length - 1)];
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 overflow-hidden relative">
      <HeartBackground />

      <AnimatePresence mode="wait">
        {yesPressed ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="z-10 text-center space-y-8 bg-white/80 backdrop-blur-sm p-12 rounded-[3rem] shadow-xl border-4 border-primary/20 max-w-2xl"
          >
            {/* Success View */}
            <motion.div
              className="relative inline-block"
              animate={{ rotate: [0, -5, 5, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              {/* cute bears hugging */}
              <img
                src="https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif"
                alt="Bears hugging"
                className="w-64 h-64 object-cover rounded-3xl shadow-lg mx-auto"
              />
              <div className="absolute -top-4 -right-4 bg-primary text-white p-2 rounded-full shadow-lg">
                <Heart className="w-8 h-8 fill-current animate-pulse" />
              </div>
            </motion.div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl text-primary drop-shadow-sm">
                Yay!!! ❤️
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground font-handwriting">
                I knew you would say yes! Can't wait for our date!
              </p>
            </div>

            <div className="pt-4 flex justify-center gap-2">
              <Stars className="text-yellow-400 w-8 h-8 animate-spin-slow" />
              <span className="text-2xl">Best Valentine Ever</span>
              <Stars className="text-yellow-400 w-8 h-8 animate-spin-slow" />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="ask"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="z-10 text-center space-y-8 relative"
          >
            {/* Question View */}
            <motion.div
              className="relative inline-block"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {/* cute asking cat */}
              <img
                src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMGIwZHIxNnV3Mnp3bmx6M3l5b3Z4ZnJ6cGd5c3h5ZnJ6cGd5c3h5ZnJ6cGd5c3h5ZiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/cLS1cfxvGOPVpf9g3y/giphy.gif"
                alt="Cute cat asking"
                className="w-64 h-64 object-contain mx-auto drop-shadow-2xl"
              />
            </motion.div>

            <h1 className="text-4xl md:text-6xl text-foreground drop-shadow-sm max-w-3xl mx-auto leading-tight">
              Will you be my Valentine? 🌹
            </h1>

            <div className="flex flex-wrap items-center justify-center gap-8 mt-8 min-h-[100px]">
              <motion.button
                className="bg-primary text-primary-foreground font-bold rounded-full shadow-lg hover:shadow-xl hover:bg-primary/90 transition-all z-20 flex items-center justify-center"
                initial={false}
                animate={{
                  scale: Math.min(yesScale, 3.2), // button AND text scale together
                }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                style={{ transformOrigin: "center" }}
                onClick={handleYesClick}
              >
                <span className="block whitespace-nowrap px-10 py-5 text-2xl md:text-3xl">
                  Yes 🥰
                </span>
              </motion.button>

              <motion.button
                ref={noButtonRef}
                className="bg-muted text-muted-foreground font-semibold px-8 py-4 rounded-full shadow-sm hover:bg-muted/80 transition-colors whitespace-nowrap z-10 text-xl"
                onMouseEnter={handleNoHover}
                style={getNoButtonStyles()}
                animate={
                  noCount > 0
                    ? {
                        x: 0, // Reset Framer Motion transform so 'left'/'top' style works
                        y: 0,
                      }
                    : {}
                }
              >
                {getNoButtonText()}
              </motion.button>
            </div>

            <p className="text-muted-foreground/60 text-sm font-handwriting mt-8 opacity-0 animate-pulse delay-1000">
              (psst... the no button is just for decoration)
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
