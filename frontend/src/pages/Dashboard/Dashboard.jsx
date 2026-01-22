import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiUsers, FiBook, FiLayers, FiCalendar, FiBriefcase } from 'react-icons/fi';
import './Dashboard.css';

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    total_alunos: 0,
    total_professores: 0,
    total_disciplinas: 0,
    total_turmas: 0,
    total_periodos: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
        const token = localStorage.getItem("token");
        try {
            const response = await fetch("http://localhost:8000/dashboard/stats", {
                headers: { "Authorization": `Bearer ${token}` }
            });
            if (response.ok) {
                const data = await response.json();
                setStats(data);
            }
        } catch (error) {
            console.error("Erro ao carregar estatísticas");
        }
    };
    fetchStats();
  }, []);

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Painel de Controle</h1>
        <p>Visão geral do sistema</p>
      </header>
      
      {/* apenas os cards com dados reais */}
      <div className="stats-grid">
        
        <div className="stat-card" onClick={() => navigate('/relatorio-alunos')}>
          <div className="icon-container aluno">
            <FiUsers />
          </div>
          <div className="stat-info">
            <h3>Alunos</h3>
            <span className="stat-number">{stats.total_alunos}</span>
          </div>
        </div>

        <div className="stat-card" onClick={() => navigate('/relatorio-professores')}>
          <div className="icon-container professor">
            <FiBriefcase />
          </div>
          <div className="stat-info">
            <h3>Professores</h3>
            <span className="stat-number">{stats.total_professores}</span>
          </div>
        </div>

        <div className="stat-card" onClick={() => navigate('/relatorio-disciplinas')}>
          <div className="icon-container disciplina">
            <FiBook />
          </div>
          <div className="stat-info">
            <h3>Disciplinas</h3>
            <span className="stat-number">{stats.total_disciplinas}</span>
          </div>
        </div>

        <div className="stat-card" onClick={() => navigate('/relatorio-turmas')}>
          <div className="icon-container turma">
            <FiLayers />
          </div>
          <div className="stat-info">
            <h3>Turmas</h3>
            <span className="stat-number">{stats.total_turmas}</span>
          </div>
        </div>

        <div className="stat-card" onClick={() => navigate('/relatorio-periodos')}>
          <div className="icon-container periodo">
            <FiCalendar />
          </div>
          <div className="stat-info">
            <h3>Períodos</h3>
            <span className="stat-number">{stats.total_periodos}</span>
          </div>
        </div>

      </div>
    </div>
  );
}
