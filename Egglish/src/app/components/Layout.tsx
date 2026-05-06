import { Link, Outlet, useLocation } from "react-router";
import { BookOpen, GraduationCap, Home as HomeIcon, LayoutDashboard, Target, Menu, LogIn, User } from "lucide-react";
import { useState } from "react";
import { Mascot } from "./Mascot";

export function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Inicio", path: "/", icon: <HomeIcon className="w-5 h-5" /> },
    { name: "Lecciones", path: "/lessons", icon: <BookOpen className="w-5 h-5" /> },
    { name: "Práctica", path: "/practice", icon: <Target className="w-5 h-5" /> },
    { name: "Juegos", path: "/games", icon: <LayoutDashboard className="w-5 h-5" /> },
    { name: "Perfil", path: "/progress", icon: <User className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-sky-50 flex flex-col font-sans text-slate-800 selection:bg-amber-200">
      {/* Navbar */}
      <header className="bg-white border-b-4 border-slate-100 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-3 group">
                <div className="bg-amber-400 p-2 rounded-2xl border-b-4 border-amber-500 group-hover:translate-y-1 group-hover:border-b-0 transition-all">
                  <span className="text-amber-900 font-black text-2xl leading-none block">🥚</span>
                </div>
                <span className="text-2xl font-black text-slate-800 tracking-tight">Egglish</span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-2">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`flex items-center gap-2 px-4 py-2 rounded-2xl font-bold transition-all ${
                      isActive
                        ? "bg-sky-100 text-sky-600"
                        : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                    }`}
                  >
                    {link.icon}
                    {link.name}
                  </Link>
                );
              })}
              
              <div className="w-px h-8 bg-slate-200 mx-4"></div>

              <Link
                to="/auth"
                className="flex items-center gap-2 text-slate-500 hover:text-slate-700 font-bold px-4 py-2"
              >
                <LogIn className="w-5 h-5" />
                Entrar
              </Link>
              <Link
                to="/auth?tab=register"
                className="bg-amber-400 hover:bg-amber-300 text-amber-900 px-6 py-2.5 rounded-2xl font-black transition-all shadow-sm border-b-4 border-amber-500 active:border-b-0 active:translate-y-1"
              >
                Registrarse
              </Link>
            </nav>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden gap-4">
              <Link
                to="/auth"
                className="bg-amber-400 text-amber-900 p-2 rounded-xl font-black border-b-4 border-amber-500 active:border-b-0 active:translate-y-1"
              >
                <User className="w-5 h-5" />
              </Link>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-slate-500 hover:text-slate-800 p-2 bg-slate-100 rounded-xl"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t-4 border-slate-100 px-4 pt-2 pb-6 space-y-2 shadow-lg absolute w-full">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-4 rounded-2xl text-lg font-bold ${
                  location.pathname === link.path
                    ? "bg-sky-100 text-sky-600"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                {link.icon}
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t-4 border-slate-100 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
          <div className="flex justify-center items-center gap-3 mb-6">
            <div className="bg-amber-400 p-1.5 rounded-xl border-b-2 border-amber-500">
              <span className="text-amber-900 font-black text-sm leading-none block">🥚</span>
            </div>
            <span className="text-2xl font-black text-slate-800">Egglish</span>
          </div>
          <p className="text-slate-500 text-center font-medium mb-8 max-w-md">
            El pollito que te acompaña desde tu primer "Hello" hasta que hables con total fluidez.
          </p>
          <div className="text-sm font-bold text-slate-400">
            &copy; 2026 Egglish. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}
