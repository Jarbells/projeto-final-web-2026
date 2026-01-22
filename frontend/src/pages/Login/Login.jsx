import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import demoLogo from "../../assets/demo-logo.png";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    const formData = new URLSearchParams();
    formData.append("username", email); 
    formData.append("password", senha);

    try {
      const response = await fetch("http://localhost:8000/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem("token", data.access_token); 
        navigate("/dashboard"); 
      } else {
        alert("Email ou senha incorretos.");
      }
    } catch (error) {
      alert("Erro ao conectar com o servidor.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <img src={demoLogo} alt="Logo" className="login-logo" />
        <h2 className="login-title">Acessar Sistema</h2>

        <form onSubmit={handleLogin}>
          <div className="campo">
            <label htmlFor="login">Login (Email):</label>
            <input 
              type="email" id="login" required
              value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="Digite seu email" 
            />
          </div>

          <div className="campo">
            <label htmlFor="senha">Senha:</label>
            <input 
              type="password" id="senha" required
              value={senha} onChange={(e) => setSenha(e.target.value)}
              placeholder="Digite sua senha" 
            />
          </div>

          <button type="submit" className="login-btn">Acessar</button>
        </form>

        <div style={{marginTop: "15px", textAlign: "center"}}>
            <a href="/cadastro-admin">Cadastrar Novo Admin</a>
        </div>
      </div>
    </div>
  );
}
