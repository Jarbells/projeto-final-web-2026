import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiSearch, FiEdit, FiTrash2, FiUser } from 'react-icons/fi'
import './RelatorioAlunos.css' 

export default function RelatorioProfessores() {
  const navigate = useNavigate()
  const [professores, setProfessores] = useState([])
  const [busca, setBusca] = useState('')
  const [loading, setLoading] = useState(true)

  const carregarProfessores = async () => {
    const token = localStorage.getItem("token");
    try {
      const response = await fetch("http://localhost:8000/professores/", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setProfessores(data);
      }
    } catch (error) {
      console.error("Erro ao carregar professores:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm("Tem certeza que deseja excluir este professor?")) return;
    const token = localStorage.getItem("token");
    try {
      const response = await fetch(`http://localhost:8000/professores/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (response.ok) {
        alert("Professor excluído!");
        carregarProfessores();
      } else {
        alert("Erro ao excluir.");
      }
    } catch (error) {
      alert("Erro de conexão.");
    }
  };

  useEffect(() => {
    carregarProfessores();
  }, []);

  const filtrados = professores.filter(p => 
    p.nome.toLowerCase().includes(busca.toLowerCase()) ||
    (p.area_conhecimento && p.area_conhecimento.toLowerCase().includes(busca.toLowerCase()))
  )

  return (
    <div className="relatorio-container">
      <header className="page-header">
        <h2>Relatório de Professores</h2>
        <button className="btn-novo" onClick={() => navigate('/cadastro-professores')}>
          + Novo Professor
        </button>
      </header>

      <div className="search-bar">
        <FiSearch className="search-icon" />
        <input 
          type="text" 
          placeholder="Buscar por nome ou área..." 
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </div>

      <div className="tabela-card">
        {loading ? <p style={{padding:20}}>Carregando...</p> : (
            <table className="tabela-alunos">
            <thead>
                <tr>
                <th>Nome</th>
                <th>Área / Formação</th>
                <th>Telefone</th>
                <th>Email</th>
                <th>Ações</th>
                </tr>
            </thead>
            <tbody>
                {filtrados.length > 0 ? (
                filtrados.map((prof) => (
                    <tr key={prof.id}>
                    <td>
                        <div className="aluno-info">
                            <FiUser style={{marginRight:8, color:'#555'}}/>
                            <span className="aluno-nome">{prof.nome}</span>
                        </div>
                    </td>
                    <td>
                        {prof.area_conhecimento || '-'} <br/>
                        <small style={{color:'#777'}}>{prof.formacao}</small>
                    </td>
                    <td>{prof.telefone}</td>
                    <td>{prof.email}</td>
                    <td className="acoes">

                        <button title="Editar" className="btn-icon editar" onClick={() => navigate(`/editar-professor/${prof.id}`)}>
                        <FiEdit />
                        </button>
                        <button title="Excluir" className="btn-icon excluir" onClick={() => handleDelete(prof.id)}>
                        <FiTrash2 />
                        </button>
                    </td>
                    </tr>
                ))
                ) : (
                <tr><td colSpan="5" className="sem-resultados">Nenhum professor encontrado.</td></tr>
                )}
            </tbody>
            </table>
        )}
      </div>
    </div>
  )
}
