import React, { useState, useEffect, useCallback } from "react";
import { AccountCard } from "./AccountCard";
import { DepositModal, TransferModal, ChangeAliasModal } from "./AccountModals";
import { accountService } from "./accountService";
import { MovementsSection } from "../movements/MovementsSection";
import { IAccount } from "../../types";

export const DashboardPage: React.FC = () => {
  const [account, setAccount] = useState<IAccount | null>(null);
  const [accountLoading, setAccountLoading] = useState<boolean>(true);
  const [accountError, setAccountError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState<number>(0);

  const [showDeposit, setShowDeposit] = useState(false);
  const [showTransfer, setShowTransfer] = useState(false);
  const [showAlias, setShowAlias] = useState(false);

  const fetchAccount = useCallback(async () => {
    setAccountLoading(true);
    setAccountError(null);
    try {
      const data = await accountService.getMyAccount();
      setAccount(data);
    } catch (err: any) {
      setAccountError(err.message || "Error al cargar los datos de tu cuenta");
    } finally {
      setAccountLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAccount();
  }, [fetchAccount, refreshKey]);

  const handleRefresh = () => {
    fetchAccount();
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      {accountError && (
        <div
          role="alert"
          className="p-3.5 rounded-2xl text-sm bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/50"
        >
          {accountError}
        </div>
      )}

      {accountLoading && !account ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 text-center text-sm font-semibold text-slate-400">
          Cargando datos de tu cuenta...
        </div>
      ) : (
        <AccountCard
          account={account}
          onOpenDeposit={() => setShowDeposit(true)}
          onOpenTransfer={() => setShowTransfer(true)}
          onOpenAlias={() => setShowAlias(true)}
        />
      )}

      <MovementsSection refreshTrigger={refreshKey} limit={5} showViewAllLink />

      <DepositModal
        isOpen={showDeposit}
        onClose={() => setShowDeposit(false)}
        onSuccess={handleRefresh}
      />

      <TransferModal
        isOpen={showTransfer}
        onClose={() => setShowTransfer(false)}
        onSuccess={handleRefresh}
      />

      {account && (
        <ChangeAliasModal
          isOpen={showAlias}
          currentAlias={account.alias}
          onClose={() => setShowAlias(false)}
          onSuccess={handleRefresh}
        />
      )}
    </div>
  );
};
