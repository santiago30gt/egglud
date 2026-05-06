import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useSearchParams } from "react-router";
import { Mascot } from "../components/Mascot";

export function Auth() {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get("tab") === "register" ? "register" : "login";
  const [isLogin, setIsLogin] = useState(initialTab === "login");

  useEffect(() => {
    setIsLogin(searchParams.get("tab") !== "register");
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-amber-50 flex items-center justify-center p-4 selection:bg-amber-200 relative overflow-hidden">
      
      {/* Decorative background */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-white rounded-full opacity-50 blur-3xl"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-orange-200 rounded-full opacity-50 blur-3xl"></div>

      <div className="w-full max-w-md z-10">
        
        <div className="flex justify-center mb-8">
           <Mascot mood={isLogin ? "happy" : "egg"} size="lg" message={isLogin ? "¡Qué bueno verte de nuevo!" : "¡Empecemos tu aventura!"} bubblePosition="top" />
        </div>

        <div className="bg-white rounded-[3rem] shadow-xl border-4 border-slate-100 p-8 sm:p-10">
          
          {/* Tabs */}
          <div className="flex bg-slate-100 p-2 rounded-[2rem] mb-10 border-2 border-slate-200 relative">
            <motion.div
              className="absolute top-2 bottom-2 left-2 bg-white rounded-[1.5rem] shadow-sm border-2 border-slate-200"
              initial={false}
              animate={{
                width: "calc(50% - 0.5rem)",
                x: isLogin ? 0 : "100%",
              }}
              transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
            />
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-3 text-center rounded-[1.5rem] font-black z-10 transition-colors ${isLogin ? 'text-slate-800' : 'text-slate-400 hover:text-slate-600'}`}
            >
              Entrar
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-3 text-center rounded-[1.5rem] font-black z-10 transition-colors ${!isLogin ? 'text-slate-800' : 'text-slate-400 hover:text-slate-600'}`}
            >
              Registro
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.form
              key={isLogin ? "login" : "register"}
              initial={{ opacity: 0, x: isLogin ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isLogin ? 20 : -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
              onSubmit={(e) => e.preventDefault()}
            >
              {!isLogin && (
                <div>
                  <label className="block text-sm font-black text-slate-500 mb-2 ml-4">Tu Nombre</label>
                  <input 
                    type="text" 
                    placeholder="Ej. pollito_feliz"
                    className="w-full bg-slate-50 border-4 border-slate-200 rounded-[2rem] px-6 py-4 text-slate-800 font-bold focus:outline-none focus:border-amber-400 focus:bg-white transition-colors"
                  />
                </div>
              )}
              
              <div>
                <label className="block text-sm font-black text-slate-500 mb-2 ml-4">Correo Electrónico</label>
                <input 
                  type="email" 
                  placeholder="hola@egglish.com"
                  className="w-full bg-slate-50 border-4 border-slate-200 rounded-[2rem] px-6 py-4 text-slate-800 font-bold focus:outline-none focus:border-amber-400 focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-black text-slate-500 mb-2 ml-4">Contraseña</label>
                <input 
                  type="password" 
                  placeholder="••••••••"
                  className="w-full bg-slate-50 border-4 border-slate-200 rounded-[2rem] px-6 py-4 text-slate-800 font-bold focus:outline-none focus:border-amber-400 focus:bg-white transition-colors"
                />
              </div>

              <button className="w-full bg-amber-400 hover:bg-amber-300 text-amber-950 font-black text-xl py-5 rounded-[2rem] border-b-[6px] border-amber-500 active:border-b-0 active:translate-y-[6px] transition-all mt-4">
                {isLogin ? "Comenzar a aprender" : "Crear mi cuenta gratis"}
              </button>

            </motion.form>
          </AnimatePresence>

        </div>
      </div>
    </div>
  );
}
