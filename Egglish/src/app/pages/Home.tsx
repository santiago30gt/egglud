import { motion } from "motion/react";
import { Link } from "react-router";
import { ArrowRight, Egg, Zap, Target, BookOpen, Star, Sparkles } from "lucide-react";
import { Mascot } from "../components/Mascot";

export function Home() {
  const features = [
    {
      title: "Lecciones Cortas",
      description: "Aprende jugando con lecciones divertidas que duran menos de 10 minutos.",
      icon: <Egg className="w-8 h-8 text-amber-500" />,
      color: "bg-amber-100",
      borderColor: "border-amber-300",
    },
    {
      title: "Práctica Diaria",
      description: "Mantén a tu pollito feliz practicando vocabulario todos los días.",
      icon: <Zap className="w-8 h-8 text-orange-500" />,
      color: "bg-orange-100",
      borderColor: "border-orange-300",
    },
    {
      title: "Logros y Metas",
      description: "Gana plumas doradas, sube de nivel y desbloquea accesorios.",
      icon: <Target className="w-8 h-8 text-sky-500" />,
      color: "bg-sky-100",
      borderColor: "border-sky-300",
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-sky-50 via-white to-amber-50 pt-20 pb-32 overflow-hidden border-b-4 border-slate-100">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1704829550040-4b9798e74090?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMGxlYXJuaW5nJTIwZW5nbGlzaHxlbnwxfHx8fDE3NzMyNjE2MzN8MA&ixlib=rb-4.1.0&q=80&w=1080')] bg-cover bg-center opacity-[0.03] mix-blend-multiply"></div>
        
        {/* Floating elements */}
        <motion.div animate={{ y: [0, -20, 0], rotate: [0, 5, -5, 0] }} transition={{ repeat: Infinity, duration: 4 }} className="absolute top-20 left-[10%] opacity-20 hidden md:block">
          <Sparkles className="w-16 h-16 text-amber-500" />
        </motion.div>
        <motion.div animate={{ y: [0, 20, 0], rotate: [0, -10, 10, 0] }} transition={{ repeat: Infinity, duration: 5 }} className="absolute bottom-20 right-[10%] opacity-20 hidden md:block">
          <Star className="w-20 h-20 text-orange-500 fill-orange-500" />
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-amber-100 text-amber-800 text-sm font-black mb-8 border-2 border-amber-300 shadow-sm"
            >
              <span className="text-xl leading-none">🐥</span>
              ¡Nuevo curso de principiantes!
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-black text-slate-800 tracking-tight leading-[1.1] mb-8 drop-shadow-sm"
            >
              Aprende inglés <br />
              de forma <span className="text-amber-500 relative inline-block group">
                divertida
                <svg className="absolute w-full h-4 -bottom-2 left-0 text-amber-300 group-hover:text-amber-400 transition-colors" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="transparent" />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl md:text-2xl text-slate-600 mb-10 font-medium leading-relaxed max-w-2xl mx-auto md:mx-0"
            >
              Acompaña a Egglish en su aventura. Rompe el cascarón y comienza a hablar inglés fluido en pocos minutos al día.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start items-center"
            >
              <Link
                to="/lessons"
                className="w-full sm:w-auto px-8 py-5 bg-amber-400 hover:bg-amber-300 text-amber-950 rounded-[2rem] font-black text-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-3 group border-b-[6px] border-amber-500 active:border-b-0 active:translate-y-[6px]"
              >
                ¡Empieza a aprender!
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </Link>
              <Link
                to="/games"
                className="w-full sm:w-auto px-8 py-5 bg-white border-4 border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 rounded-[2rem] font-black text-xl transition-all shadow-sm flex items-center justify-center border-b-[6px] active:border-b-4 active:translate-y-[2px]"
              >
                Hacer prueba de nivel
              </Link>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 50, rotate: 10 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
            className="flex-1 flex justify-center md:justify-end items-center relative"
          >
            {/* Mascot Container */}
            <div className="relative">
              <div className="absolute inset-0 bg-amber-200 rounded-full blur-3xl opacity-50 scale-150"></div>
              <div className="relative z-10 transform scale-125 hover:scale-150 transition-transform duration-500">
                <Mascot message="¡Hola! Soy Egglish. ¿Listo para aprender?" mood="hero" size="lg" bubblePosition="left" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-6">¿Por qué elegir Egglish?</h2>
            <p className="text-slate-600 text-xl max-w-3xl mx-auto font-medium">
              Diseñado como un juego para mantener tu motivación al máximo mientras dominas el inglés paso a paso.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-[2.5rem] p-10 border-4 border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all group"
              >
                <div className={`${feature.color} w-20 h-20 rounded-[1.5rem] flex items-center justify-center mb-8 border-4 ${feature.borderColor} group-hover:scale-110 transition-transform duration-300 shadow-inner`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-black text-slate-800 mb-4">{feature.title}</h3>
                <p className="text-slate-600 text-lg font-medium leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works / Path */}
      <section className="py-24 bg-sky-50 border-t-4 border-b-4 border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          
          <div className="text-center mb-20 relative z-10">
             <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-6">Tu camino hacia la fluidez</h2>
             <p className="text-slate-600 text-xl font-medium max-w-2xl mx-auto">Sigue el sendero y mira cómo tu pollito crece con cada lección completada.</p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Winding path SVG background */}
            <svg className="absolute left-1/2 -translate-x-1/2 top-0 h-full w-[400px] text-slate-200 hidden md:block" viewBox="0 0 100 1000" preserveAspectRatio="none">
              <path d="M50,0 Q100,250 50,500 Q0,750 50,1000" fill="none" stroke="currentColor" strokeWidth="8" strokeDasharray="16 16" />
            </svg>

            <div className="space-y-20 relative z-10">
              {/* Step 1 */}
              <div className="flex flex-col md:flex-row items-center gap-10 md:gap-20">
                <div className="flex-1 text-center md:text-right order-2 md:order-1">
                  <h3 className="text-3xl font-black text-slate-800 mb-4">1. El Cascarón</h3>
                  <p className="text-slate-600 text-lg font-medium">Empieza con lo básico. Aprende saludos, colores y números mientras tu huevo se prepara para romper.</p>
                </div>
                <div className="w-40 h-40 flex-shrink-0 bg-white rounded-[2rem] border-8 border-amber-200 flex items-center justify-center shadow-lg relative order-1 md:order-2">
                  <div className="absolute -inset-2 bg-amber-100 rounded-[2.5rem] -z-10 transform rotate-6"></div>
                  <span className="text-6xl">🥚</span>
                </div>
                <div className="flex-1 hidden md:block order-3"></div>
              </div>

              {/* Step 2 */}
              <div className="flex flex-col md:flex-row items-center gap-10 md:gap-20">
                <div className="flex-1 hidden md:block order-1"></div>
                <div className="w-40 h-40 flex-shrink-0 bg-white rounded-[2rem] border-8 border-orange-200 flex items-center justify-center shadow-lg relative order-1 md:order-2">
                  <div className="absolute -inset-2 bg-orange-100 rounded-[2.5rem] -z-10 transform -rotate-6"></div>
                  <span className="text-6xl">🐣</span>
                </div>
                <div className="flex-1 text-center md:text-left order-2 md:order-3">
                  <h3 className="text-3xl font-black text-slate-800 mb-4">2. Primeros Pasos</h3>
                  <p className="text-slate-600 text-lg font-medium">Construye oraciones simples y gana confianza para presentarte al mundo.</p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex flex-col md:flex-row items-center gap-10 md:gap-20">
                <div className="flex-1 text-center md:text-right order-2 md:order-1">
                  <h3 className="text-3xl font-black text-slate-800 mb-4">3. Volando Alto</h3>
                  <p className="text-slate-600 text-lg font-medium">Mantén conversaciones complejas y alcanza la fluidez. ¡Tu pollito ahora es un águila del idioma!</p>
                </div>
                <div className="w-40 h-40 flex-shrink-0 bg-white rounded-[2rem] border-8 border-sky-200 flex items-center justify-center shadow-lg relative order-1 md:order-2">
                  <div className="absolute -inset-2 bg-sky-100 rounded-[2.5rem] -z-10 transform rotate-3"></div>
                  <span className="text-6xl">🐥</span>
                </div>
                <div className="flex-1 hidden md:block order-3"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="py-24 bg-white">
         <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-amber-400 rounded-[3rem] p-12 md:p-20 text-center border-b-[12px] border-amber-500 relative overflow-hidden shadow-2xl">
               <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
               <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-500 opacity-20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
               
               <div className="relative z-10 flex flex-col items-center">
                  <div className="mb-8">
                    <Mascot mood="happy" size="lg" />
                  </div>
                  <h2 className="text-4xl md:text-6xl font-black text-amber-950 mb-6 drop-shadow-sm">¿Qué esperas?</h2>
                  <p className="text-2xl text-amber-900 font-bold mb-10 max-w-2xl">
                     Únete a miles de estudiantes y haz que aprender inglés sea tu momento favorito del día.
                  </p>
                  <Link
                    to="/auth?tab=register"
                    className="px-10 py-6 bg-white text-amber-600 rounded-[2.5rem] font-black text-2xl transition-all shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 border-b-[8px] border-slate-200 active:border-b-0 active:translate-y-[8px]"
                  >
                    Crear mi cuenta gratis
                  </Link>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}
