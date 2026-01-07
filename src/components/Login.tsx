import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api.ts";
import "./Login.css"; // Arquivo CSS para estilização

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await api.post("/auth/login", { email, password });

      const { accessToken, refreshToken } = response.data;

      // Salva os tokens no localStorage
      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);

      console.log("Login realizado com sucesso");

      // Redireciona para o dashboard
      navigate("/dashboard");
    } catch (error) {
      console.error("Erro ao realizar login:", error);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">Bem-vindo</h1>
        <p className="login-subtitle">Faça login para continuar</p>
        <input
          className="login-input"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="login-input"
          type="password"
          placeholder="Senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="login-button" onClick={handleLogin}>
          Entrar
        </button>
      </div>
    </div>
  );
};

export default Login;
