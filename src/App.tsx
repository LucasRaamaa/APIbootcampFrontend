import React from "react";
import { Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { ProtectedRoute, AdminRoute, PublicRoute } from "./components/ProtectedRoute";
import { NotFoundPage } from "./components/NotFoundPage";
import { AuthViews } from "./modules/auth/AuthViews";
import { DashboardPage } from "./modules/account/DashboardPage";
import { MovementsPage } from "./modules/movements/MovementsPage";
import { MovementDetailPage } from "./modules/movements/MovementDetailPage";
import { ProfilePage } from "./modules/user/ProfilePage";
import { AdminPage } from "./modules/user/AdminPage";

export const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors">
      <Navbar />

      <main className="flex-1">
        <Routes>
          {/* Rutas públicas (redirigen a "/" si ya hay sesión) */}
          <Route element={<PublicRoute />}>
            <Route path="/login" element={<AuthViews mode="login" />} />
            <Route path="/registro" element={<AuthViews mode="register" />} />
          </Route>

          {/* Rutas protegidas (redirigen a "/login" si no hay sesión) */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/movimientos" element={<MovementsPage />} />
            <Route path="/movimientos/:id" element={<MovementDetailPage />} />
            <Route path="/perfil" element={<ProfilePage />} />
          </Route>

          {/* Rutas exclusivas de Administrador */}
          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminPage />} />
          </Route>

          {/* Página 404 propia */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <footer className="py-6 text-center text-xs text-slate-400 border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50">
        Bank Digital Wallet • Bootcamp 2026
      </footer>
    </div>
  );
};

export default App;
