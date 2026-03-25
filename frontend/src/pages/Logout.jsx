// src/pages/Logout.jsx
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import { ACCESS_TOKEN, REFRESH_TOKEN, USER_DATA } from "../constants";

export default function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    const logout = async () => {
      try {
        const refresh = localStorage.getItem(REFRESH_TOKEN);
        if (refresh) {
          await api.post("/api/auth/logout/", { refresh });
        }
      } catch {
        // token muddati o'tgan bo'lsa ham tozalaymiz
      } finally {
        localStorage.removeItem(ACCESS_TOKEN);
        localStorage.removeItem(REFRESH_TOKEN);
        localStorage.removeItem(USER_DATA);
        navigate("/login");
      }
    };
    logout();
  }, [navigate]);

  return (
    <div style={{ minHeight: "100vh", background: "#080a0f", display: "flex", alignItems: "center", justifyContent: "center", color: "#f59e0b", fontFamily: "monospace" }}>
      // Chiqilmoqda...
    </div>
  );
}