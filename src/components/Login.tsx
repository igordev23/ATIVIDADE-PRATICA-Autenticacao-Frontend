import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import para navegação
import api from "../api.ts";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate(); // Hook para navegação

  const handleLogin = async () => {
  try {
    const response = await api.post("/auth/login", { email, password });

    const { accessToken, refreshToken } = response.data;

    // 🔹 Salva os tokens
    localStorage.setItem("accessToken", accessToken);
    localStorage.setItem("refreshToken", refreshToken);

    console.log("Login realizado com sucesso");

    
  } catch (error) {
    console.error("Erro ao realizar login:", error);
  }
};


  const handleLogout = () => {
    navigate("/auth/logout"); // Redireciona para a rota de logout
  };

  return (
    <div>
      <h1>Login</h1>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Senha"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>Entrar</button>
      <button onClick={handleLogout}>Logout</button> {/* Botão de logout */}
    </div>
  );
};

export default Login;
