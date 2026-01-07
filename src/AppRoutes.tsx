import React from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import Login from "./components/Login.tsx";
import Protected from "./components/Protected.tsx";
import Refresh from "./components/Refresh.tsx";
import Logout from "./components/Logout.tsx";

const AppRoutes: React.FC = () => {
  return (
    <Router>
      <Routes>
        {/* Adicionando uma rota padrão para redirecionar para /auth/login */}
        <Route path="/" element={<Navigate to="/auth/login" />} />
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/protected" element={<Protected />} />
        <Route path="/auth/refresh" element={<Refresh />} />
        <Route path="/auth/logout" element={<Logout />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;
