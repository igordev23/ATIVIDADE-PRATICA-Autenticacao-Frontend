import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api.ts";

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [hover, setHover] = useState(false);

  useEffect(() => {
    api.get("/auth/protected").catch(() => {
      navigate("/auth/login");
    });
  }, [navigate]);

  const handleLogout = async () => {
    try {
      const refreshToken = localStorage.getItem("refreshToken");
      await api.post("/auth/logout", { refreshToken });
    } finally {
      localStorage.clear();
      navigate("/auth/login");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Bem-vindo 👋</h1>

        <p style={styles.subtitle}>
          Você está autenticado com sucesso.
        </p>

        <button
          onClick={handleLogout}
          style={{
            ...styles.button,
            backgroundColor: hover ? "#dc2626" : "#ef4444",
          }}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;

/* ================= STYLES ================= */

const styles: { [key: string]: React.CSSProperties } = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f3f4f6",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    padding: "32px",
    width: "100%",
    maxWidth: "420px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    textAlign: "center",
  },

  title: {
    fontSize: "26px",
    fontWeight: 700,
    color: "#111827",
    marginBottom: "8px",
  },

  subtitle: {
    fontSize: "15px",
    color: "#6b7280",
    marginBottom: "28px",
  },

  button: {
    width: "100%",
    border: "none",
    borderRadius: "12px",
    padding: "14px",
    color: "#ffffff",
    fontSize: "16px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "background-color 0.2s ease",
  },
};
