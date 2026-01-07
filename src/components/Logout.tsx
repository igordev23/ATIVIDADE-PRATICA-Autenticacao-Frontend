import React from "react";
import api from "../api.ts";

const Logout: React.FC = () => {
  const handleLogout = async () => {
    try {
      const accessToken = localStorage.getItem("accessToken");
      const refreshToken = localStorage.getItem("refreshToken");

      if (!accessToken && !refreshToken) {
        console.error("Nenhum token encontrado para logout.");
        return;
      }

      await api.post(
        "/auth/logout",
        {
          refreshToken, // 🔹 backend deve invalidar esse token
        },
        {
          headers: accessToken
            ? { Authorization: `Bearer ${accessToken}` }
            : undefined,
        }
      );

      // 🔹 Limpa os tokens SEMPRE
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");

      console.log("Logout realizado com sucesso");
    } catch (error) {
      console.error("Erro ao realizar logout:", error);
    }
  };

  return <button onClick={handleLogout}>Logout</button>;
};

export default Logout;
