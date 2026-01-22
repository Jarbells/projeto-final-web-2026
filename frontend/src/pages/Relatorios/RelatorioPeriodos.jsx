import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiSearch, FiEdit, FiTrash2, FiCalendar } from 'react-icons/fi'
import './RelatorioAlunos.css' 

export default function RelatorioPeriodos() {
  const navigate = useNavigate()
  const [periodos, setPeriodos] = useState([])
  const [loading, setLoading] = useState(true)

  const carregarPeriodos = async () => {
    const token = localStorage.getItem("token");
    try {
      const response = await fetch("http://localhost:8000/periodos/", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (response.ok) {
        setPeriodos(await response.json());
      }
    } catch (error) {
      console.error("Erro ao carregar períodos");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm("Deseja excluir este período?")) return;
    const token = localStorage.getItem("token");
    try {
      const response = await fetch(`http://localhost:8000/periodos/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (response.ok) {
        alert("Período excluído!");
        carregarPeriodos();
      } else {
        const erro = await response.json();
        alert("Erro: " + (erro.detail || "Falha ao excluir."));
      }
    } catch (error) {
      alert("Erro de conexão.");
    }
  };

  useEffect(() => {
    carregarPeriodos();
  }, []);

  return (
    <div className="relatorio-container">
      <header className="page-header">
        <h2>Relatório de Períodos Letivos</h2>
        <button className="btn-novo" onClick={() => navigate('/cadastro-periodo-letivo')}>
          + Novo Período
        </button>
      </header>

      <div className="tabela-card">
        {loading ? <p style={{padding:20}}>Carregando...</p> : (
            <table className="tabela-alunos">
            <thead>
                <tr>
                <th>Nome</th>
                <th>Início</th>
                <th>Fim</th>
                <th>Status</th>
                <th>Ações</th>
                </tr>
            </thead>
            <tbody>
                {periodos.map((p) => (
                    <tr key={p.id}>
                    <td>
                        <div className="aluno-info">
                            <FiCalendar style={{marginRight:8, color:'#555'}}/>
                            <strong>{p.nome}</strong>
                        </div>
                    </td>
                    <td>{new Date(p.data_inicio).toLocaleDateString()}</td>
                    <td>{new Date(p.data_fim).toLocaleDateString()}</td>
                    <td>
                        <span className={`status-badge ${p.ativo ? 'ativo' : 'inativo'}`}>
                            {p.ativo ? 'Vigente' : 'Encerrado'}
                        </span>
                    </td>
                    <td className="acoes">
                        <button title="Editar" className="btn-icon editar" onClick={() => navigate(`/editar-periodo/${p.id}`)}>
                        <FiEdit />
                        </button>
                        <button title="Excluir" className="btn-icon excluir" onClick={() => handleDelete(p.id)}>
                        <FiTrash2 />
                        </button>
                    </td>
                    </tr>
                ))}
            </tbody>
            </table>
        )}
      </div>
    </div>
  )
}
