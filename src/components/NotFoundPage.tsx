import React from "react";
import { Link } from "react-router-dom";
import { Home, ArrowLeftRight } from "lucide-react";

export const NotFoundPage: React.FC = () => {
  return (
    <div className="max-w-lg mx-auto my-20 px-4 text-center">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-10 shadow-sm space-y-5">
        <div className="text-6xl font-extrabold tracking-tight text-blue-600 dark:text-blue-500">
          404
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Página no encontrada
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            La ruta que intentaste abrir no existe o fue movida dentro de la billetera virtual.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm bg-blue-600 hover:bg-blue-700 text-white transition"
          >
            <Home size={16} />
            <span>Volver al inicio</span>
          </Link>
          <Link
            to="/movimientos"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition"
          >
            <ArrowLeftRight size={16} />
            <span>Ver movimientos</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
