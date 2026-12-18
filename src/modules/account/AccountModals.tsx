import React, { useEffect, useState } from "react";
import { Modal } from "../../components/Modal";
import { accountService } from "./accountService";
import { ArrowDownLeft, ArrowUpRight, CheckCircle2, Edit3 } from "lucide-react";

const formatCurrency = (val: number) =>
  Number(val).toLocaleString("es-AR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

interface DepositModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const DepositModal: React.FC<DepositModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{ amount: number; newBalance: number; date: string } | null>(null);

  const handleClose = () => {
    setReceipt(null);
    setError(null);
    setAmount("");
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const numericAmount = Number(amount);
      const updated = await accountService.deposit(numericAmount);
      setReceipt({
        amount: numericAmount,
        newBalance: updated.balance,
        date: new Date().toLocaleString("es-AR"),
      });
      setAmount("");
      onSuccess();
    } catch (err: any) {
      setError(err.message || "Error al depositar");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title={receipt ? "Comprobante de Depósito" : "Depositar Dinero"}>
      {receipt ? (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/50 text-center space-y-1">
            <CheckCircle2 size={32} className="mx-auto text-emerald-600 dark:text-emerald-400" />
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              Depósito acreditado
            </div>
            <div className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-300">
              + $ {formatCurrency(receipt.amount)}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-500">Nuevo saldo disponible</span>
              <span className="font-bold text-slate-900 dark:text-white">$ {formatCurrency(receipt.newBalance)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Fecha y hora</span>
              <span className="font-semibold text-slate-700 dark:text-slate-300">{receipt.date}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="w-full py-2.5 px-4 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition"
          >
            Listo
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div
              role="alert"
              className="p-3 rounded-xl text-sm bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/50"
            >
              {error}
            </div>
          )}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Monto a ingresar ($)
            </label>
            <input
              type="number"
              min="1"
              step="any"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Ej: 5000"
              autoFocus
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] disabled:opacity-50 shadow-md shadow-emerald-500/20 flex items-center justify-center gap-2 transition"
          >
            <ArrowDownLeft size={18} />
            <span>{loading ? "Procesando..." : "Confirmar Depósito"}</span>
          </button>
        </form>
      )}
    </Modal>
  );
};

interface TransferModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const TransferModal: React.FC<TransferModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [destination, setDestination] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    amount: number;
    destinationAlias: string;
    destinationCvu: string;
    newBalance: number;
    date: string;
  } | null>(null);

  const handleClose = () => {
    setReceipt(null);
    setError(null);
    setDestination("");
    setAmount("");
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await accountService.transfer(destination.trim(), Number(amount));
      setReceipt({
        amount: res.amount,
        destinationAlias: res.destination?.alias || destination.trim(),
        destinationCvu: res.destination?.cvu || "-",
        newBalance: res.origin?.balance ?? 0,
        date: new Date().toLocaleString("es-AR"),
      });
      setDestination("");
      setAmount("");
      onSuccess();
    } catch (err: any) {
      setError(err.message || "Error al realizar la transferencia");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title={receipt ? "Comprobante de Transferencia" : "Nueva Transferencia"}>
      {receipt ? (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/50 text-center space-y-1">
            <CheckCircle2 size={32} className="mx-auto text-blue-600 dark:text-blue-400" />
            <div className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300">
              Transferencia enviada
            </div>
            <div className="text-2xl font-extrabold text-blue-700 dark:text-blue-300">
              $ {formatCurrency(receipt.amount)}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-500">Destinatario (Alias)</span>
              <span className="font-bold text-slate-900 dark:text-white">{receipt.destinationAlias}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">CVU Destino</span>
              <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">{receipt.destinationCvu}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Saldo restante</span>
              <span className="font-bold text-slate-900 dark:text-white">$ {formatCurrency(receipt.newBalance)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Fecha y hora</span>
              <span className="font-semibold text-slate-700 dark:text-slate-300">{receipt.date}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="w-full py-2.5 px-4 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 transition"
          >
            Listo
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div
              role="alert"
              className="p-3 rounded-xl text-sm bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/50"
            >
              {error}
            </div>
          )}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Destinatario (CVU o Alias)
            </label>
            <input
              type="text"
              required
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="ej: sol.rio o 0000912345"
              autoFocus
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Monto a transferir ($)
            </label>
            <input
              type="number"
              min="1"
              step="any"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Ej: 1500"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 active:scale-[0.99] disabled:opacity-50 shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 transition"
          >
            <ArrowUpRight size={18} />
            <span>{loading ? "Transfiriendo..." : "Enviar Dinero"}</span>
          </button>
        </form>
      )}
    </Modal>
  );
};

interface ChangeAliasModalProps {
  isOpen: boolean;
  currentAlias: string;
  onClose: () => void;
  onSuccess: () => void;
}

export const ChangeAliasModal: React.FC<ChangeAliasModalProps> = ({
  isOpen,
  currentAlias,
  onClose,
  onSuccess,
}) => {
  const [alias, setAlias] = useState(currentAlias);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setAlias(currentAlias);
      setError(null);
    }
  }, [currentAlias, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await accountService.updateAlias(alias.trim().toLowerCase());
      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message || "Error al modificar alias");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Modificar Alias">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div
            role="alert"
            className="p-3 rounded-xl text-sm bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/50"
          >
            {error}
          </div>
        )}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Nuevo Alias
          </label>
          <input
            type="text"
            required
            value={alias}
            onChange={(e) => setAlias(e.target.value)}
            placeholder="ej: mi.cuenta.banco"
            autoFocus
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 px-4 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 active:scale-[0.99] disabled:opacity-50 shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 transition"
        >
          <Edit3 size={18} />
          <span>{loading ? "Actualizando..." : "Guardar Alias"}</span>
        </button>
      </form>
    </Modal>
  );
};
