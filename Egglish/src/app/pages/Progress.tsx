import { useState, useRef } from "react";
import { motion } from "motion/react";
import { 
  Flame, Zap, Shield, Trophy, Calendar, 
  Camera, Users, CheckCircle2, MoreHorizontal 
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function Progress() {
  const [profileImg, setProfileImg] = useState<string>("https://images.unsplash.com/photo-1753910236104-1bcb6bd81629?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXRlJTIwY2hpY2slMjBtYXNjb3QlMjBsb2dvfGVufDF8fHx8MTc3NTQyODcyMXww&ixlib=rb-4.1.0&q=80&w=1080");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const imgUrl = URL.createObjectURL(e.target.files[0]);
      setProfileImg(imgUrl);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const stats = [
    { label: "Días de racha", value: "14", icon: <Flame className="w-8 h-8 text-orange-500 fill-orange-500" /> },
    { label: "EXP total", value: "4320", icon: <Zap className="w-8 h-8 text-amber-500 fill-amber-500" /> },
    { label: "División actual", value: "Plata", icon: <Shield className="w-8 h-8 text-sky-500 fill-sky-500" /> },
    { label: "Medallas", value: "5", icon: <Trophy className="w-8 h-8 text-amber-500" /> },
  ];

  const friends = [
    { name: "María", username: "maria_egg", xp: 1500, img: "https://images.unsplash.com/photo-1772371272208-412168748f2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBzbWlsaW5nJTIwYXZhdGFyfGVufDF8fHx8MTc3NTQyODcxNXww&ixlib=rb-4.1.0&q=80&w=1080" },
    { name: "Juan", username: "juan_pollito", xp: 800, img: "https://images.unsplash.com/photo-1707396172424-f3293f788364?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwYXZhdGFyJTIwZmFjZXxlbnwxfHx8fDE3NzU0Mjg3MTh8MA&ixlib=rb-4.1.0&q=80&w=1080" },
  ];

  const achievements = [
    { 
      title: "Incendiario", 
      desc: "Alcanza una racha de 14 días.", 
      level: 3, 
      max: 14, 
      current: 14, 
      completed: true,
      color: "bg-orange-100",
      iconColor: "text-orange-500"
    },
    { 
      title: "Sabio", 
      desc: "Gana 5000 EXP.", 
      level: 4, 
      max: 5000, 
      current: 4320, 
      completed: false,
      color: "bg-amber-100",
      iconColor: "text-amber-500"
    },
    { 
      title: "Campeón", 
      desc: "Asciende a la división Oro.", 
      level: 2, 
      max: 1, 
      current: 0, 
      completed: false,
      color: "bg-sky-100",
      iconColor: "text-sky-500"
    },
    { 
      title: "Sociable", 
      desc: "Añade a 5 amigos.", 
      level: 1, 
      max: 5, 
      current: 2, 
      completed: false,
      color: "bg-pink-100",
      iconColor: "text-pink-500"
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pt-16 px-4 sm:px-6 lg:px-8 pb-32">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8">
        
        {/* Columna Izquierda (Perfil y Amigos) */}
        <div className="w-full md:w-1/3 space-y-6">
          
          {/* Tarjeta de Perfil */}
          <div className="bg-white rounded-3xl p-6 border-2 border-slate-200 border-b-4 shadow-sm flex flex-col items-center text-center">
            
            <div className="relative mb-4 group cursor-pointer" onClick={triggerFileInput}>
              <div className="w-32 h-32 rounded-full border-4 border-slate-100 overflow-hidden relative shadow-inner group-hover:opacity-90 transition-opacity">
                <ImageWithFallback 
                  src={profileImg} 
                  alt="Foto de perfil" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Botón de edición flotante */}
              <div className="absolute bottom-0 right-0 bg-sky-400 text-white p-2.5 rounded-full border-4 border-white shadow-sm transform transition-transform group-hover:scale-110">
                <Camera className="w-5 h-5" />
              </div>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageChange} 
                accept="image/*" 
                className="hidden" 
              />
            </div>

            <h1 className="text-2xl font-black text-slate-800">Pollito Estudiante</h1>
            <p className="text-slate-500 font-bold mb-4">@pollito_123</p>

            <div className="flex items-center gap-2 text-slate-400 font-bold text-sm mb-6">
              <Calendar className="w-4 h-4" />
              <span>Se unió en mayo de 2023</span>
            </div>

            <div className="w-full h-px bg-slate-200 mb-6"></div>

            <div className="w-full text-left mb-2">
              <h3 className="text-lg font-black text-slate-800 mb-3">Idiomas</h3>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 border-2 border-blue-200 flex items-center justify-center overflow-hidden">
                   <img src="https://flagcdn.com/w40/us.png" alt="Inglés" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-slate-700">Inglés</p>
                  <p className="text-xs font-bold text-slate-400">Nivel 5</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tarjeta de Amigos */}
          <div className="bg-white rounded-3xl p-6 border-2 border-slate-200 border-b-4 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
                <Users className="w-5 h-5 text-sky-500" />
                Amigos
              </h2>
              <button className="text-sky-500 font-bold text-sm hover:text-sky-600 transition-colors uppercase tracking-wider">
                Añadir
              </button>
            </div>

            <div className="space-y-4">
              {friends.map((friend, idx) => (
                <div key={idx} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-slate-50 transition-colors cursor-pointer border-2 border-transparent hover:border-slate-100">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-slate-200">
                    <ImageWithFallback src={friend.img} alt={friend.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="font-black text-slate-800">{friend.name}</p>
                    <p className="text-sm font-bold text-slate-400">{friend.xp} EXP</p>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="w-full mt-4 py-3 rounded-2xl font-black text-slate-400 hover:text-slate-600 transition-colors bg-slate-50 hover:bg-slate-100">
              Ver todos
            </button>
          </div>

        </div>

        {/* Columna Derecha (Estadísticas y Logros) */}
        <div className="w-full md:w-2/3 space-y-6">
          
          {/* Grid de Estadísticas */}
          <div>
            <h2 className="text-xl font-black text-slate-800 mb-4 px-2">Estadísticas</h2>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white rounded-3xl p-4 sm:p-5 border-2 border-slate-200 border-b-4 shadow-sm flex items-center gap-4"
                >
                  <div className="shrink-0">{stat.icon}</div>
                  <div>
                    <div className="text-2xl font-black text-slate-800">{stat.value}</div>
                    <div className="text-xs sm:text-sm font-bold text-slate-400 truncate">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Lista de Logros */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200 border-b-4 shadow-sm">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500" />
                Medallas y Logros
              </h2>
              <button className="text-sky-500 font-bold text-sm hover:text-sky-600 transition-colors uppercase tracking-wider">
                Ver todo
              </button>
            </div>

            <div className="space-y-6">
              {achievements.map((ach, idx) => {
                const progress = Math.min((ach.current / ach.max) * 100, 100);
                
                return (
                  <div key={idx} className="flex gap-4 sm:gap-6 items-start">
                    <div className={`w-16 h-16 shrink-0 rounded-2xl ${ach.color} border-2 border-white shadow-sm flex items-center justify-center relative`}>
                      <Trophy className={`w-8 h-8 ${ach.iconColor} ${ach.completed ? 'fill-current' : ''}`} />
                      {ach.completed && (
                        <div className="absolute -bottom-2 -right-2 bg-green-500 text-white rounded-full p-0.5 border-2 border-white">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-1 pt-1">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="text-lg font-black text-slate-800">{ach.title}</h3>
                        <span className="text-sm font-bold text-slate-400">Nivel {ach.level}</span>
                      </div>
                      <p className="text-sm font-bold text-slate-500 mb-3">{ach.desc}</p>
                      
                      {/* Barra de Progreso */}
                      <div className="flex items-center gap-4">
                        <div className="flex-1 h-4 bg-slate-100 rounded-full overflow-hidden border-2 border-slate-200">
                          <motion.div 
                            className={`h-full ${ach.completed ? 'bg-amber-400' : 'bg-sky-400'} rounded-full`}
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 1, type: "spring" }}
                          />
                        </div>
                        <span className="text-sm font-black text-slate-400 whitespace-nowrap">
                          {ach.current} / {ach.max}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
