import { motion } from "motion/react";
import { Clock, Star, PlayCircle, Lock, BookOpen } from "lucide-react";
import { Link } from "react-router";
import { Mascot } from "../components/Mascot";

export function Lessons() {
  const lessons = [
    {
      id: 1,
      title: "Hola, Mundo",
      category: "Principiante",
      duration: "5 min",
      rating: 4.8,
      icon: "🥚",
      color: "bg-amber-100",
      borderColor: "border-amber-400",
      textColor: "text-amber-800",
      description: "Aprende los saludos básicos y a presentarte. Tu primer paso fuera del nido.",
      locked: false,
    },
    {
      id: 2,
      title: "Colores y Formas",
      category: "Principiante",
      duration: "8 min",
      rating: 4.9,
      icon: "🎨",
      color: "bg-sky-100",
      borderColor: "border-sky-400",
      textColor: "text-sky-800",
      description: "Describe el mundo que te rodea con vocabulario visual.",
      locked: false,
    },
    {
      id: 3,
      title: "Familia y Amigos",
      category: "Básico",
      duration: "10 min",
      rating: 4.7,
      icon: "🐥",
      color: "bg-orange-100",
      borderColor: "border-orange-400",
      textColor: "text-orange-800",
      description: "Presenta a los tuyos y habla de relaciones familiares.",
      locked: true,
    },
    {
      id: 4,
      title: "Mi Rutina",
      category: "Básico",
      duration: "12 min",
      rating: 4.9,
      icon: "⏰",
      color: "bg-purple-100",
      borderColor: "border-purple-400",
      textColor: "text-purple-800",
      description: "Usa el presente simple para describir tu día a día.",
      locked: true,
    },
  ];

  const categories = ["Todas", "Principiante", "Básico", "Intermedio", "Avanzado"];

  return (
    <div className="bg-sky-50 min-h-screen py-16 selection:bg-amber-200 selection:text-amber-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-16 flex flex-col md:flex-row items-center gap-8 md:gap-16">
          <div className="flex-1">
            <h1 className="text-5xl font-black text-slate-800 tracking-tight mb-6 flex items-center gap-4">
              <BookOpen className="w-12 h-12 text-amber-500" />
              Tus Lecciones
            </h1>
            <p className="text-2xl font-medium text-slate-600 max-w-2xl leading-relaxed">
              Elige una lección y ayuda a Egglish a conseguir nuevas plumas. ¡Sigue tu propio ritmo!
            </p>
          </div>
          <div className="flex-shrink-0">
             <Mascot mood="tip" size="md" message="¡Completa las lecciones desbloqueadas para abrir las siguientes!" bubblePosition="left" />
          </div>
        </div>

        {/* Categories */}
        <div className="flex overflow-x-auto pb-4 mb-12 hide-scrollbar gap-3">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              className={`whitespace-nowrap px-6 py-3 rounded-[1.5rem] text-lg font-black transition-all border-b-4 active:border-b-0 active:translate-y-1 ${
                idx === 0 
                  ? "bg-amber-400 text-amber-950 border-amber-500 shadow-sm" 
                  : "bg-white text-slate-500 border-slate-200 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Lesson Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {lessons.map((lesson, idx) => (
            <motion.div
              key={lesson.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className={`group bg-white rounded-[2.5rem] overflow-hidden border-4 ${lesson.locked ? 'border-slate-200' : lesson.borderColor} shadow-sm hover:shadow-xl transition-all flex flex-col relative ${lesson.locked ? 'opacity-75 grayscale-[20%]' : ''}`}
            >
              {/* Image / Icon Section */}
              <div className={`relative h-48 ${lesson.locked ? 'bg-slate-100' : lesson.color} flex items-center justify-center p-8 border-b-4 ${lesson.locked ? 'border-slate-200' : lesson.borderColor} transition-colors duration-500`}>
                <span className={`text-7xl drop-shadow-lg transition-transform duration-500 ${lesson.locked ? '' : 'group-hover:scale-125 group-hover:rotate-6'}`}>
                  {lesson.icon}
                </span>
                
                {lesson.locked && (
                  <div className="absolute inset-0 bg-slate-900/10 backdrop-blur-[2px] flex items-center justify-center">
                    <div className="bg-white p-4 rounded-full shadow-lg border-4 border-slate-200">
                      <Lock className="w-10 h-10 text-slate-400" />
                    </div>
                  </div>
                )}

                <div className="absolute top-4 left-4">
                  <span className={`px-4 py-2 ${lesson.locked ? 'bg-slate-200 text-slate-500' : 'bg-white text-slate-800'} text-sm font-black rounded-full shadow-sm`}>
                    {lesson.category}
                  </span>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-8 flex-1 flex flex-col">
                <h3 className={`text-2xl font-black mb-3 ${lesson.locked ? 'text-slate-500' : lesson.textColor}`}>
                    {lesson.title}
                </h3>
                <p className="text-slate-500 text-lg font-medium mb-8 flex-1 leading-relaxed">
                  {lesson.description}
                </p>

                <div className="flex items-center justify-between text-base font-bold text-slate-500 mb-8 bg-slate-50 p-4 rounded-2xl border-2 border-slate-100">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-amber-500" />
                    <span>{lesson.duration}</span>
                  </div>
                  <div className="w-px h-6 bg-slate-200"></div>
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-orange-400 fill-orange-400" />
                    <span className="text-slate-700">{lesson.rating}</span>
                  </div>
                </div>

                <Link
                  to={lesson.locked ? "#" : "/games"}
                  className={`w-full py-4 rounded-[1.5rem] font-black text-xl text-center transition-all flex items-center justify-center gap-3 border-b-4 ${
                    lesson.locked 
                      ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed" 
                      : "bg-amber-400 text-amber-950 border-amber-500 hover:bg-amber-300 active:border-b-0 active:translate-y-[4px]"
                  }`}
                >
                  {lesson.locked ? (
                    <>
                      <Lock className="w-6 h-6" />
                      Bloqueado
                    </>
                  ) : (
                    <>
                      <PlayCircle className="w-6 h-6" />
                      Jugar Lección
                    </>
                  )}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
