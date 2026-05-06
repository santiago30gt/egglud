import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";

interface MascotProps {
  message?: string;
  mood?: "happy" | "egg" | "hatching" | "tip" | "celebrate" | "hero" | "thinking";
  size?: "sm" | "md" | "lg";
  onDismiss?: () => void;
  bubblePosition?: "top" | "left" | "right";
}

export function Mascot({ message, mood = "happy", size = "md", onDismiss, bubblePosition = "top" }: MascotProps) {
  const emojis = { 
    happy: "🐥", 
    egg: "🥚", 
    hatching: "🐣", 
    tip: "💡🐥", 
    celebrate: "🎉🐥", 
    hero: "🐥✨",
    thinking: "🤔🐥"
  };
  
  const sizes = { 
    sm: "text-3xl w-16 h-16 border-2", 
    md: "text-5xl w-24 h-24 border-4", 
    lg: "text-7xl w-36 h-36 border-4" 
  };

  const bubbleClasses = {
    top: "flex-col mb-4",
    left: "flex-row-reverse mr-4",
    right: "flex-row ml-4",
  };
  
  return (
    <div className={`flex ${message && bubblePosition === 'top' ? 'flex-col' : message && bubblePosition === 'left' ? 'flex-row-reverse' : 'flex-row'} items-center gap-4 relative z-10`}>
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: bubblePosition === 'top' ? 10 : 0, x: bubblePosition === 'left' ? 10 : bubblePosition === 'right' ? -10 : 0 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className={`bg-white px-6 py-4 rounded-3xl shadow-xl border-2 border-amber-200 relative max-w-xs text-center ${
              bubblePosition === 'top' ? 'rounded-br-sm' : bubblePosition === 'left' ? 'rounded-br-sm' : 'rounded-bl-sm'
            }`}
          >
            <p className="text-slate-700 font-medium text-lg leading-snug">{message}</p>
            {onDismiss && (
              <button onClick={onDismiss} className="absolute -top-2 -right-2 bg-white rounded-full p-1 text-slate-400 hover:text-slate-600 shadow-sm border border-slate-100">
                <X className="w-4 h-4" />
              </button>
            )}
            
            {/* Bubble Tail */}
            {bubblePosition === 'top' && (
              <div className="absolute -bottom-3 right-8 w-5 h-5 bg-white border-b-2 border-r-2 border-amber-200 rotate-45"></div>
            )}
            {bubblePosition === 'left' && (
              <div className="absolute bottom-6 -right-3 w-5 h-5 bg-white border-t-2 border-r-2 border-amber-200 rotate-45"></div>
            )}
            {bubblePosition === 'right' && (
              <div className="absolute bottom-6 -left-3 w-5 h-5 bg-white border-b-2 border-l-2 border-amber-200 rotate-45"></div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div 
        animate={{ y: [0, -10, 0] }} 
        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
        className={`bg-amber-100 rounded-full shadow-lg border-amber-300 flex items-center justify-center relative overflow-hidden group ${sizes[size]}`}
      >
        <div className="absolute inset-0 bg-white/40 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <span className="leading-none drop-shadow-sm select-none">{emojis[mood]}</span>
      </motion.div>
    </div>
  );
}
