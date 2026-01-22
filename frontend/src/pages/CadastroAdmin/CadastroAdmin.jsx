import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Login/Login.css";
import demoLogo from "../../assets/demo-logo.png";

export default function CadastroAdmin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {

      const response = await fetch("http://localhost:8000/registrar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        alert("Admin criado! Agora faça login.");
        navigate("/login");
      } else {
        const data = await response.json();
        alert("Erro: " + (data.detail || "Falha ao cadastrar"));
      }
    } catch (error) {
      alert("Erro: O backend parece estar desligado.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <img src={demoLogo} alt="Logo" className="login-logo" />
        <h2 className="login-title">Novo Administrador</h2>
        <form onSubmit={handleRegister}>
          <div className="campo">
            <label>Email:</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="campo">
            <label>Senha:</label>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <button type="submit" className="login-btn">Cadastrar</button>
        </form>
        <p style={{marginTop: "1rem", textAlign: "center"}}>
            <a href="/login">Voltar para Login</a>
        </p>
      </div>
    </div>
  );
}
