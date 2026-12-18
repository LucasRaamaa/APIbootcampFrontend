import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { userService } from "./userService";
import { accountService } from "../account/accountService";
import { IUser, IAccount } from "../../types";
import { ArrowLeft, Users, CreditCard } from "lucide-react";

export const AdminPage: React.FC = () => {
  const [tab, setTab] = useState<"users" | "accounts">("users");
  const [users, setUsers] = useState<IUser[]>([]);
  const [accounts, setAccounts] = useState<IAccount[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);
      try {
        if (tab === "users") {
          const res = await userService.getAllUsers(1, 20);
          setUsers(res.users);
        } else {
          const res = await accountService.getAllAccounts(1, 20);
          setAccounts(res.accounts);
        }
      } catch (err: any) {
        setError(err.message || "Error al cargar datos de administrador");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [tab]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Panel de Administración
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Gestión y consulta global de usuarios y cuentas del sistema.
          </p>
        </div>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <ArrowLeft size={15} />
          <span>Volver al inicio</span>
        </Link>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-5">
        <div className="grid grid-cols-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl max-w-md">
          <button
            type="button"
            onClick={() => setTab("users")}
            className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              tab === "users"
                ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-white shadow-sm"
                : "text-slate-500 hover:text-slate-900 dark:hover:text-slate-200"
            }`}
          >
            <Users size={15} />
            <span>Usuarios ({users.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab("accounts")}
            className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition ${
              tab === "accounts"
                ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-white shadow-sm"
                : "text-slate-500 hover:text-slate-900 dark:hover:text-slate-200"
            }`}
          >
            <CreditCard size={15} />
            <span>Cuentas ({accounts.length})</span>
          </button>
        </div>

        {error && (
          <div
            role="alert"
            className="p-3 rounded-xl text-sm bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/50"
          >
            {error}
          </div>
        )}

        <div className="space-y-2.5">
          {loading ? (
            <div className="text-center py-10 text-sm text-slate-400">Cargando registros...</div>
          ) : tab === "users" ? (
            users.map((u) => (
              <div
                key={u._id}
                className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 text-sm"
              >
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">
                    {u.name} {u.lastname}
                  </div>
                  <div className="text-xs text-slate-400">{u.email}</div>
                </div>
                {u.isAdmin && (
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase bg-amber-500/15 text-amber-600 dark:text-amber-400">
                    Admin
                  </span>
                )}
              </div>
            ))
          ) : (
            accounts.map((acc) => {
              const userName =
                typeof acc.user === "object" && acc.user !== null
                  ? `${acc.user.name} ${acc.user.lastname}`
                  : "Usuario";

              return (
                <div
                  key={acc._id}
                  className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 text-sm"
                >
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">{userName}</div>
                    <div className="text-xs text-slate-400 font-mono">
                      Alias: {acc.alias} • CVU: {acc.cvu}
                    </div>
                  </div>
                  <div className="font-extrabold text-emerald-600 dark:text-emerald-400">
                    ${Number(acc.balance).toLocaleString("es-AR", { minimumFractionDigits: 2 })}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
