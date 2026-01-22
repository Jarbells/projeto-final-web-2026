import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiSearch, FiEdit, FiTrash2, FiUsers } from 'react-icons/fi'
import './RelatorioAlunos.css' 

export default function RelatorioTurmas() {
  const navigate = useNavigate()
  const [turmas, setTurmas] = useState([])
  const [busca, setBusca] = useState('')
  const [loading, setLoading] = useState(true)

  const carregarTurmas = async () => {
    const token = localStorage.getItem("token");
    try {
      const response = await fetch("http://localhost:8000/turmas/", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setTurmas(data);
      }
    } catch (error) {
      console.error("Erro ao carregar turmas:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm("Deseja excluir esta turma?")) return;
    const token = localStorage.getItem("token");
    try {
      const response = await fetch(`http://localhost:8000/turmas/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (response.ok) {
        alert("Turma excluída!");
        carregarTurmas();
      }
    } catch (error) {
      alert("Erro de conexão.");
    }
  };

  useEffect(() => {
    carregarTurmas();
  }, []);

  const filtrados = turmas.filter(t => 
    t.codigo_turma.toLowerCase().includes(busca.toLowerCase()) ||
    (t.disciplina && t.disciplina.nome.toLowerCase().includes(busca.toLowerCase()))
  )

  return (
    <div className="relatorio-container">
      <header className="page-header">
        <h2>Relatório de Turmas</h2>
        <button className="btn-novo" onClick={() => navigate('/cadastro-turma')}>
          + Nova Turma
        </button>
      </header>

      <div className="search-bar">
        <FiSearch className="search-icon" />
        <input 
          type="text" 
          placeholder="Buscar por código ou disciplina..." 
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </div>

      <div className="tabela-card">
        {loading ? <p style={{padding:20}}>Carregando...</p> : (
            <table className="tabela-alunos">
            <thead>
                <tr>
                <th>Código</th>
                <th>Semestre</th>
                <th>Disciplina</th>
                <th>Professor</th>
                <th>Ações</th>
                </tr>
            </thead>
            <tbody>
                {filtrados.length > 0 ? (
                filtrados.map((turma) => (
                    <tr key={turma.id}>
                    <td><strong>{turma.codigo_turma}</strong></td>
                    
                    <td>
                        <span className="status-badge ativo">
                            {turma.semestre}
                        </span>
                    </td>
                    
                    <td>{turma.disciplina ? turma.disciplina.nome : 'Sem Disciplina'}</td>
                    <td>{turma.professor ? turma.professor.nome : 'Sem Professor'}</td>
                    <td className="acoes">
                        <button title="Editar" className="btn-icon editar" onClick={() => navigate(`/editar-turma/${turma.id}`)}>
                        <FiEdit />
                        </button>
                        <button title="Excluir" className="btn-icon excluir" onClick={() => handleDelete(turma.id)}>
                        <FiTrash2 />
                        </button>
                    </td>
                    </tr>
                ))
                ) : (
                <tr><td colSpan="5" className="sem-resultados">Nenhuma turma encontrada.</td></tr>
                )}
            </tbody>
            </table>
        )}
      </div>
    </div>
  )
}
