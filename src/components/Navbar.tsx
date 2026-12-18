import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { Sun, Moon, LogOut, User, ShieldCheck, Home, ArrowLeftRight } from "lucide-react";

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold transition ${
      isActive
        ? "bg-blue-600 text-white shadow-sm"
        : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
    }`;

  return (
    <nav className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        {/* Logo */}
        <Link to={user ? "/" : "/login"} className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-extrabold text-lg shadow-md shadow-blue-500/30">
            B
          </div>
          <span className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white">
            Bootcamp<span className="text-blue-600 dark:text-blue-500">Bank</span>
          </span>
        </Link>

        {/* Enlaces principales cuando hay sesión */}
        {user && (
          <div className="hidden sm:flex items-center gap-1.5">
            <NavLink to="/" end className={navLinkClass}>
              <Home size={16} />
              <span>Inicio</span>
            </NavLink>
            <NavLink to="/movimientos" className={navLinkClass}>
              <ArrowLeftRight size={16} />
              <span>Movimientos</span>
            </NavLink>
            <NavLink to="/perfil" className={navLinkClass}>
              <User size={16} />
              <span>Perfil</span>
            </NavLink>
            {user.isAdmin && (
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider border transition ${
                    isActive
                      ? "bg-amber-500 text-white border-amber-500"
                      : "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30 hover:bg-amber-500/20"
                  }`
                }
              >
                <ShieldCheck size={15} />
                <span>Admin</span>
              </NavLink>
            )}
          </div>
        )}

        {/* Acciones de la derecha */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition"
            title="Cambiar tema"
            aria-label="Cambiar tema claro u oscuro"
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {user && (
            <>
              <Link
                to="/perfil"
                className="sm:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800"
              >
                <User size={15} />
                <span>{user.name}</span>
              </Link>

              <button
                onClick={handleLogout}
                className="p-2 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
                title="Cerrar sesión"
                aria-label="Cerrar sesión"
              >
                <LogOut size={18} />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Navegación móvil */}
      {user && (
        <div className="sm:hidden border-t border-slate-100 dark:border-slate-800 px-4 py-2 flex items-center justify-around gap-1">
          <NavLink to="/" end className={navLinkClass}>
            <Home size={15} />
            <span>Inicio</span>
          </NavLink>
          <NavLink to="/movimientos" className={navLinkClass}>
            <ArrowLeftRight size={15} />
            <span>Movimientos</span>
          </NavLink>
          <NavLink to="/perfil" className={navLinkClass}>
            <User size={15} />
            <span>Perfil</span>
          </NavLink>
          {user.isAdmin && (
            <NavLink to="/admin" className={navLinkClass}>
              <ShieldCheck size={15} />
              <span>Admin</span>
            </NavLink>
          )}
        </div>
      )}
    </nav>
  );
};
