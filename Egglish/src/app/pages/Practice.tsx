import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Volume2, ArrowRight, ArrowLeft, RefreshCw, Star, Flame } from "lucide-react";
import { Mascot } from "../components/Mascot";

const flashcards = [
  { id: 1, en: "Hatch", es: "Romper el cascarón / Incubar", phonetic: "/hætʃ/", example: "The little bird will hatch soon.", icon: "🐣" },
  { id: 2, en: "Feather", es: "Pluma", phonetic: "/ˈfeð.ɚ/", example: "It's as light as a feather.", icon: "🪶" },
  { id: 3, en: "Nest", es: "Nido", phonetic: "/nest/", example: "The birds built a nest in the tree.", icon: "🪹" },
  { id: 4, en: "Chirp", es: "Piar / Gorjear", phonetic: "/tʃɝːp/", example: "I hear the birds chirp in the morning.", icon: "🎶" },
  { id: 5, en: "Fly", es: "Volar", phonetic: "/flaɪ/", example: "The eagle can fly very high.", icon: "🦅" },
];

export function Practice() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [memorized, setMemorized] = useState<number[]>([]);

  const handleNext = () => {
    if (currentIndex < flashcards.length - 1) {
      setIsFlipped(false);
      setTimeout(() => setCurrentIndex((prev) => prev + 1), 150);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setIsFlipped(false);
      setTimeout(() => setCurrentIndex((prev) => prev - 1), 150);
    }
  };

  const toggleMemorized = (id: number) => {
    setMemorized((prev) => 
      prev.includes(id) ? prev.filter(cardId => cardId !== id) : [...prev, id]
    );
  };

  const currentCard = flashcards[currentIndex];
  const progress = ((currentIndex + 1) / flashcards.length) * 100;

  return (
    <div className="min-h-screen bg-amber-50 py-16 px-4 sm:px-6 lg:px-8 flex flex-col items-center selection:bg-orange-200">
      <div className="w-full max-w-3xl">
        <div className="mb-12 flex flex-col md:flex-row items-center gap-8 justify-between">
          <div className="text-center md:text-left">
            <h1 className="text-5xl font-black text-amber-950 mb-4 flex items-center justify-center md:justify-start gap-4">
              <Flame className="w-12 h-12 text-orange-500 fill-orange-500" />
              Práctica Diaria
            </h1>
            <p className="text-xl font-medium text-amber-800">Memoriza estas palabras para ganar tu racha de hoy.</p>
          </div>
          <div className="flex-shrink-0 bg-white p-6 rounded-[2rem] border-4 border-amber-200 shadow-md transform rotate-2">
            <Mascot mood="thinking" size="md" message="¡Toca la tarjeta para ver qué significa!" bubblePosition="left" />
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-12 flex flex-col items-center bg-white p-8 rounded-[2rem] border-4 border-slate-100 shadow-sm">
          <div className="w-full h-6 bg-slate-100 rounded-full overflow-hidden border-2 border-slate-200 relative">
            <motion.div 
              className="h-full bg-orange-400 rounded-full relative overflow-hidden"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, type: "spring" }}
            >
              <div className="absolute inset-0 bg-white/20 w-full" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.2) 10px, rgba(255,255,255,0.2) 20px)' }}></div>
            </motion.div>
          </div>
          <p className="text-lg font-black text-slate-500 mt-4">
            Palabra {currentIndex + 1} de {flashcards.length}
          </p>
        </div>

        {/* Flashcard Area */}
        <div className="relative h-96 w-full perspective-1000 mb-12 cursor-pointer group" onClick={() => setIsFlipped(!isFlipped)}>
          <motion.div
            className="w-full h-full relative preserve-3d transition-all duration-500"
            initial={false}
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Front of card (English) */}
            <div className="absolute w-full h-full backface-hidden bg-white rounded-[3rem] shadow-xl border-8 border-amber-200 flex flex-col items-center justify-center p-12 text-center group-hover:-translate-y-2 transition-transform" style={{ backfaceVisibility: "hidden" }}>
              <div className="absolute inset-0 bg-amber-50 opacity-50 rounded-[2.5rem] m-2 border-4 border-dashed border-amber-200"></div>
              
              <button 
                className="absolute top-8 right-8 p-4 bg-amber-100 rounded-full text-amber-600 hover:text-amber-800 hover:bg-amber-200 transition-colors border-2 border-amber-300 z-10"
                onClick={(e) => { e.stopPropagation(); /* Play audio logic here */ }}
              >
                <Volume2 className="w-8 h-8" />
              </button>
              
              <button 
                className={`absolute top-8 left-8 p-4 bg-slate-100 rounded-full transition-colors border-2 border-slate-200 z-10 ${memorized.includes(currentCard.id) ? 'bg-orange-100 border-orange-300 text-orange-500' : 'text-slate-400 hover:text-orange-400'}`}
                onClick={(e) => { e.stopPropagation(); toggleMemorized(currentCard.id); }}
              >
                <Star className={`w-8 h-8 ${memorized.includes(currentCard.id) ? 'fill-orange-400' : ''}`} />
              </button>

              <div className="text-6xl mb-6 relative z-10">{currentCard.icon}</div>
              <h2 className="text-6xl font-black text-slate-800 mb-6 relative z-10">{currentCard.en}</h2>
              <p className="text-2xl text-amber-600 font-mono font-bold bg-amber-100 px-6 py-2 rounded-2xl border-2 border-amber-200 relative z-10">{currentCard.phonetic}</p>
              
              <div className="absolute bottom-8 flex items-center gap-3 text-amber-500 text-lg font-black bg-white px-6 py-3 rounded-full border-2 border-amber-200 shadow-sm z-10">
                <RefreshCw className="w-5 h-5 animate-spin-slow" />
                Toca para girar
              </div>
            </div>

            {/* Back of card (Spanish + Example) */}
            <div className="absolute w-full h-full backface-hidden bg-orange-400 rounded-[3rem] shadow-xl border-8 border-orange-500 flex flex-col items-center justify-center p-12 text-center" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
              <div className="absolute inset-0 bg-orange-500 opacity-20 rounded-[2.5rem] m-2 border-4 border-dashed border-orange-300"></div>

              <div className="text-6xl mb-6 relative z-10">{currentCard.icon}</div>
              <h2 className="text-5xl font-black text-white mb-8 relative z-10">{currentCard.es}</h2>
              <div className="bg-orange-500/50 p-8 rounded-3xl border-4 border-orange-300 w-full backdrop-blur-sm shadow-inner relative z-10">
                <p className="text-orange-50 text-2xl italic leading-relaxed font-medium">"{currentCard.example}"</p>
              </div>
              <div className="absolute bottom-8 flex items-center gap-3 text-orange-200 text-lg font-black bg-orange-500 px-6 py-3 rounded-full border-2 border-orange-300 shadow-sm z-10">
                <RefreshCw className="w-5 h-5" />
                Toca para volver
              </div>
            </div>
          </motion.div>
        </div>

        {/* Controls */}
        <div className="flex justify-between items-center bg-white p-6 rounded-[2.5rem] shadow-md border-4 border-slate-100">
          <button 
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className={`px-8 py-5 rounded-[2rem] flex items-center gap-3 font-black text-xl transition-all border-b-[6px] active:border-b-0 active:translate-y-[6px] ${
              currentIndex === 0 
                ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed' 
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 border-4'
            }`}
          >
            <ArrowLeft className="w-6 h-6" />
            Atrás
          </button>
          
          <div className="hidden sm:flex text-xl font-black text-orange-600 bg-orange-100 px-8 py-4 rounded-[2rem] border-4 border-orange-200 items-center gap-3">
             <Star className="w-6 h-6 fill-orange-500" />
            {memorized.length} de {flashcards.length}
          </div>

          <button 
            onClick={handleNext}
            disabled={currentIndex === flashcards.length - 1}
            className={`px-8 py-5 rounded-[2rem] flex items-center gap-3 font-black text-xl transition-all border-b-[6px] active:border-b-0 active:translate-y-[6px] ${
              currentIndex === flashcards.length - 1 
                ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed' 
                : 'bg-sky-400 text-white border-sky-500 hover:bg-sky-300 border-4'
            }`}
          >
            Siguiente
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
