import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, X, Trophy, ArrowRight, RefreshCcw, Star, Zap } from "lucide-react";
import { Link } from "react-router";
import { Mascot } from "../components/Mascot";

const questions = [
  {
    id: 1,
    question: "¿Cómo se dice 'Huevo' en inglés?",
    options: ["Chicken", "Egg", "Bird", "Feather"],
    answer: "Egg",
  },
  {
    id: 2,
    question: "Elige la palabra correcta: 'The baby bird ___ yesterday.'",
    options: ["hatch", "hatches", "hatched", "hatching"],
    answer: "hatched",
  },
  {
    id: 3,
    question: "¿Qué significa 'Fly'?",
    options: ["Correr", "Nadar", "Volar", "Caminar"],
    answer: "Volar",
  },
];

export function Games() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [streak, setStreak] = useState(0);

  const handleOptionClick = (option: string) => {
    if (selectedOption !== null) return;
    setSelectedOption(option);
    
    const correct = option === questions[currentQuestion].answer;
    
    if (correct) {
      setScore(score + 100 + (streak * 10)); // Bonus points for streak
      setStreak(streak + 1);
    } else {
      setStreak(0);
    }

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedOption(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  const resetGame = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setScore(0);
    setStreak(0);
    setShowResult(false);
  };

  return (
    <div className="min-h-screen bg-sky-400 py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-10 left-10 text-white/20 text-9xl transform -rotate-12">☁️</div>
      <div className="absolute bottom-10 right-10 text-white/20 text-9xl transform rotate-12">☁️</div>
      
      <div className="w-full max-w-3xl z-10">
        <AnimatePresence mode="wait">
          {!showResult ? (
            <motion.div
              key="game"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-[3rem] shadow-2xl border-b-[12px] border-slate-200 p-8 sm:p-12 relative"
            >
              {/* Header Stats */}
              <div className="flex justify-between items-center mb-10">
                <div className="flex items-center gap-3 bg-slate-100 px-6 py-3 rounded-[2rem] border-4 border-slate-200">
                  <Star className="w-6 h-6 text-amber-400 fill-amber-400" />
                  <span className="text-xl font-black text-slate-700">{score}</span>
                </div>
                
                {streak > 1 && (
                  <motion.div 
                    initial={{ scale: 0, rotate: -10 }}
                    animate={{ scale: 1, rotate: 0 }}
                    className="flex items-center gap-2 bg-orange-100 px-6 py-3 rounded-[2rem] border-4 border-orange-300 text-orange-600 font-black text-xl"
                  >
                    <Zap className="w-6 h-6 fill-orange-500" />
                    ¡Racha x{streak}!
                  </motion.div>
                )}
              </div>

              {/* Progress */}
              <div className="mb-10">
                <div className="flex justify-between text-sm font-black text-slate-400 mb-3 px-2">
                  <span>Pregunta {currentQuestion + 1}</span>
                  <span>de {questions.length}</span>
                </div>
                <div className="w-full h-6 bg-slate-100 rounded-full overflow-hidden border-2 border-slate-200">
                  <motion.div
                    className="h-full bg-sky-400 rounded-full"
                    initial={{ width: `${(currentQuestion / questions.length) * 100}%` }}
                    animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                    transition={{ duration: 0.5, type: "spring" }}
                  />
                </div>
              </div>

              {/* Question Area */}
              <div className="flex flex-col md:flex-row gap-8 items-center mb-12">
                <div className="flex-shrink-0">
                  <Mascot mood={selectedOption === null ? "thinking" : selectedOption === questions[currentQuestion].answer ? "celebrate" : "egg"} size="md" />
                </div>
                <h2 className="text-3xl sm:text-4xl font-black text-slate-800 leading-tight text-center md:text-left">
                  {questions[currentQuestion].question}
                </h2>
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {questions[currentQuestion].options.map((option, idx) => {
                  const isSelected = selectedOption === option;
                  const isCorrect = option === questions[currentQuestion].answer;
                  const showCorrect = selectedOption !== null && isCorrect;
                  const showWrong = isSelected && !isCorrect;

                  let buttonStyle = "bg-white border-4 border-slate-200 text-slate-600 hover:border-sky-300 hover:bg-sky-50 shadow-sm hover:shadow-md hover:-translate-y-1 active:translate-y-1 border-b-[8px] active:border-b-4";
                  
                  if (showCorrect) {
                    buttonStyle = "bg-green-100 border-4 border-green-400 text-green-700 border-b-[8px] shadow-lg scale-[1.02] z-10";
                  } else if (showWrong) {
                    buttonStyle = "bg-red-100 border-4 border-red-400 text-red-700 border-b-4 translate-y-1 opacity-80";
                  } else if (selectedOption !== null) {
                    buttonStyle = "bg-slate-50 border-4 border-slate-200 text-slate-400 opacity-50 scale-95";
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleOptionClick(option)}
                      disabled={selectedOption !== null}
                      className={`relative w-full text-left px-8 py-6 rounded-[2rem] font-black text-2xl transition-all duration-300 flex items-center justify-between ${buttonStyle}`}
                    >
                      {option}
                      {showCorrect && (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="bg-green-400 p-2 rounded-full">
                          <Check className="w-6 h-6 text-white" />
                        </motion.div>
                      )}
                      {showWrong && (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="bg-red-400 p-2 rounded-full">
                          <X className="w-6 h-6 text-white" />
                        </motion.div>
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", bounce: 0.5 }}
              className="bg-white rounded-[3rem] shadow-2xl border-b-[12px] border-amber-200 p-12 text-center relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
              
              <div className="relative z-10 flex flex-col items-center">
                <div className="mb-8 transform scale-150">
                   <Mascot mood="celebrate" size="lg" />
                </div>
                
                <h2 className="text-5xl font-black text-slate-800 mb-4">¡Nivel Completado!</h2>
                <p className="text-2xl text-slate-500 font-bold mb-10">Tu pollito está muy feliz 🐥</p>
                
                <div className="bg-amber-100 border-4 border-amber-300 rounded-[2rem] p-8 mb-12 w-full max-w-sm mx-auto shadow-inner">
                   <p className="text-amber-600 font-bold text-lg mb-2 uppercase tracking-widest">Puntuación Final</p>
                   <div className="flex items-center justify-center gap-4 text-6xl font-black text-amber-500">
                     <Trophy className="w-12 h-12" />
                     {score}
                   </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-6 w-full max-w-md mx-auto">
                  <button
                    onClick={resetGame}
                    className="px-8 py-5 bg-white border-4 border-slate-200 hover:bg-slate-50 text-slate-600 rounded-[2rem] font-black text-xl transition-all border-b-[6px] active:border-b-0 active:translate-y-[6px] flex items-center justify-center gap-3 flex-1"
                  >
                    <RefreshCcw className="w-6 h-6" />
                    Otra vez
                  </button>
                  <Link
                    to="/lessons"
                    className="px-8 py-5 bg-sky-400 hover:bg-sky-300 text-white rounded-[2rem] font-black text-xl transition-all border-b-[6px] border-sky-500 active:border-b-0 active:translate-y-[6px] flex items-center justify-center gap-3 flex-1"
                  >
                    Continuar
                    <ArrowRight className="w-6 h-6" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
