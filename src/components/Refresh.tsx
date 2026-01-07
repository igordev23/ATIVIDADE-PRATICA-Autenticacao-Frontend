import React from "react";
import api from "../api.ts";

const Refresh: React.FC = () => {
  const handleRefresh = async () => {
    try {
      const response = await api.post("/auth/refresh");
      console.log("Token atualizado com sucesso:", response.data);
    } catch (error) {
      console.error("Erro ao atualizar o token:", error);
    }
  };

  return (
    <div>
      <h1>Refresh Token</h1>
      <button onClick={handleRefresh}>Atualizar Token</button>
    </div>
  );
};

export default Refresh;
