import type { ReactNode } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import Landing from "../pages/Landing";
import { LoginPage, RegisterPage } from "../pages/Auth";
import Dashboard from "../pages/Dashboard";
import Setup from "../pages/Setup";
import Interview from "../pages/Interview";
import Report from "../pages/Report";
import History from "../pages/History";

const guard = (page: ReactNode) => <ProtectedRoute>{page}</ProtectedRoute>;

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={guard(<Dashboard />)} />
        <Route path="/interview/setup" element={guard(<Setup />)} />
        <Route path="/interview" element={guard(<Interview />)} />
        <Route path="/report" element={guard(<Report />)} />
        <Route path="/history" element={guard(<History />)} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
