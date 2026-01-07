import React from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import Login from "./components/Login.tsx";
import Dashboard from "./components/Dashboard.tsx";
import Protected from "./components/Protected.tsx";


const AppRoutes: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/auth/login" />} />
        <Route path="/auth/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/auth/protected" element={<Protected />} />
      
        {/* Rota de logout comentada */}
        {/* <Route path="/auth/logout" element={<Logout />} /> */}
      </Routes>
    </Router>
  );
};

export default AppRoutes;
