import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { MovementsSection } from "./MovementsSection";

export const MovementsPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Historial de Movimientos
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Seleccioná cualquier operación para consultar el comprobante detallado.
          </p>
        </div>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition self-start"
        >
          <ArrowLeft size={15} />
          <span>Volver al inicio</span>
        </Link>
      </div>

      <MovementsSection limit={10} />
    </div>
  );
};
