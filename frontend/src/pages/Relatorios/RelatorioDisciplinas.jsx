import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiSearch, FiEdit, FiTrash2, FiBook } from 'react-icons/fi'
import './RelatorioAlunos.css' 

export default function RelatorioDisciplinas() {
  const navigate = useNavigate()
  const [disciplinas, setDisciplinas] = useState([])
  const [busca, setBusca] = useState('')
  const [loading, setLoading] = useState(true)

  const carregarDisciplinas = async () => {
    const token = localStorage.getItem("token");
    try {
      const response = await fetch("http://localhost:8000/disciplinas/", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setDisciplinas(data);
      }
    } catch (error) {
      console.error("Erro ao carregar disciplinas:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm("Tem certeza que deseja excluir esta disciplina?")) return;
    const token = localStorage.getItem("token");
    try {
      const response = await fetch(`http://localhost:8000/disciplinas/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (response.ok) {
        alert("Disciplina excluída!");
        carregarDisciplinas();
      } else {
        alert("Erro ao excluir. Verifique se não há turmas vinculadas.");
      }
    } catch (error) {
      alert("Erro de conexão.");
    }
  };

  useEffect(() => {
    carregarDisciplinas();
  }, []);

  const filtrados = disciplinas.filter(d => 
    d.nome.toLowerCase().includes(busca.toLowerCase()) ||
    d.codigo.toLowerCase().includes(busca.toLowerCase())
  )

  return (
    <div className="relatorio-container">
      <header className="page-header">
        <h2>Relatório de Disciplinas</h2>
        <button className="btn-novo" onClick={() => navigate('/cadastro-disciplina')}>
          + Nova Disciplina
        </button>
      </header>

      <div className="search-bar">
        <FiSearch className="search-icon" />
        <input 
          type="text" 
          placeholder="Buscar por nome ou código..." 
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
                <th>Nome da Disciplina</th>
                <th>Carga Horária</th>
                <th>Ações</th>
                </tr>
            </thead>
            <tbody>
                {filtrados.length > 0 ? (
                filtrados.map((disc) => (
                    <tr key={disc.id}>
                    <td><strong>{disc.codigo}</strong></td>
                    <td>
                        <div className="aluno-info">
                            <FiBook style={{marginRight:8, color:'#555'}}/>
                            {disc.nome}
                        </div>
                    </td>
                    <td>{disc.carga_horaria} horas</td>
                    <td className="acoes">
                        <button title="Editar" className="btn-icon editar" onClick={() => navigate(`/editar-disciplina/${disc.id}`)}>
                        <FiEdit />
                        </button>
                        <button title="Excluir" className="btn-icon excluir" onClick={() => handleDelete(disc.id)}>
                        <FiTrash2 />
                        </button>
                    </td>
                    </tr>
                ))
                ) : (
                <tr><td colSpan="4" className="sem-resultados">Nenhuma disciplina encontrada.</td></tr>
                )}
            </tbody>
            </table>
        )}
      </div>
    </div>
  )
}
