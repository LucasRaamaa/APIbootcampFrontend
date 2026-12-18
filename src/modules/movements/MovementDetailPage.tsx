import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowDownLeft, ArrowLeft, ArrowUpRight, Copy, Check } from "lucide-react";
import { IMovement } from "../../types";
import { movementsService } from "./movementsService";

const formatMoney = (value: number) =>
  Number(value).toLocaleString("es-AR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

export const MovementDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [movement, setMovement] = useState<IMovement | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!id) return;
    const loadDetail = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await movementsService.getMovementById(id);
        setMovement(data);
      } catch (err: any) {
        setError(err.message || "No se pudo cargar el detalle del movimiento");
      } finally {
        setLoading(false);
      }
    };
    loadDetail();
  }, [id]);

  const copyId = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 text-center font-semibold text-slate-400">
        Cargando detalle del movimiento...
      </div>
    );
  }

  if (error || !movement) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-10 space-y-4">
        <div
          role="alert"
          className="p-4 rounded-2xl text-sm bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/50"
        >
          {error || "Movimiento no encontrado"}
        </div>
        <Link
          to="/movimientos"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
        >
          <ArrowLeft size={15} />
          <span>Volver a movimientos</span>
        </Link>
      </div>
    );
  }

  const isDeposit = movement.type === "deposit";
  const isIncoming = isDeposit || movement.balanceAfter > movement.balanceBefore;
  const title = isDeposit
    ? "Depósito Recibido"
    : isIncoming
      ? "Transferencia Recibida"
      : "Transferencia Enviada";

  const dateFormatted = new Date(movement.createdAt).toLocaleString("es-AR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const ownAccount =
    typeof movement.account === "object" && movement.account !== null
      ? movement.account
      : null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <Link
          to="/movimientos"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <ArrowLeft size={15} />
          <span>Volver a movimientos</span>
        </Link>
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Comprobante de operación
        </span>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        {/* Encabezado del monto */}
        <div className="text-center space-y-3 pb-6 border-b border-slate-100 dark:border-slate-800">
          <div
            className={`w-14 h-14 mx-auto rounded-2xl flex items-center justify-center ${
              isIncoming
                ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                : "bg-rose-500/10 text-rose-600 dark:text-rose-400"
            }`}
          >
            {isIncoming ? <ArrowDownLeft size={28} /> : <ArrowUpRight size={28} />}
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">{title}</h1>
            <p className="text-xs text-slate-400 mt-0.5">{dateFormatted}</p>
          </div>
          <div
            className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
              isIncoming
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-rose-600 dark:text-rose-400"
            }`}
          >
            {isIncoming ? "+" : "-"} $ {formatMoney(movement.amount)}
          </div>
        </div>

        {/* Detalle de campos */}
        <div className="space-y-3 text-sm">
          <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
            <span className="text-slate-500">ID de movimiento</span>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">
                {movement._id}
              </span>
              <button
                type="button"
                onClick={() => copyId(movement._id)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                title="Copiar ID"
              >
                {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
            <span className="text-slate-500">Tipo de operación</span>
            <span className="font-bold text-slate-900 dark:text-white uppercase text-xs">
              {isDeposit ? "Depósito" : "Transferencia"}
            </span>
          </div>

          {movement.transferId && (
            <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-500">Código de transferencia</span>
              <span className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">
                {movement.transferId}
              </span>
            </div>
          )}

          {ownAccount && (
            <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-500">Mi cuenta</span>
              <div className="text-right">
                <div className="font-bold text-slate-900 dark:text-white">{ownAccount.alias}</div>
                <div className="font-mono text-xs text-slate-400">CVU: {ownAccount.cvu}</div>
              </div>
            </div>
          )}

          {movement.counterpartAccount && (
            <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-500">
                {isIncoming ? "Cuenta origen" : "Cuenta destino"}
              </span>
              <div className="text-right">
                <div className="font-bold text-slate-900 dark:text-white">
                  {movement.counterpartAccount.alias}
                </div>
                <div className="font-mono text-xs text-slate-400">
                  CVU: {movement.counterpartAccount.cvu}
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
            <span className="text-slate-500">Saldo anterior</span>
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              $ {formatMoney(movement.balanceBefore)}
            </span>
          </div>

          <div className="flex items-center justify-between py-2">
            <span className="text-slate-500">Saldo posterior</span>
            <span className="font-extrabold text-slate-900 dark:text-white">
              $ {formatMoney(movement.balanceAfter)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
