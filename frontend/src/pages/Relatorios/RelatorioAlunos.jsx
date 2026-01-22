import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiSearch, FiEye, FiEdit, FiTrash2 } from 'react-icons/fi'
import './RelatorioAlunos.css'

export default function RelatorioAlunos() {
  const navigate = useNavigate()
  const [alunos, setAlunos] = useState([])
  const [busca, setBusca] = useState('')
  const [loading, setLoading] = useState(true)

  const carregarAlunos = async () => {
    const token = localStorage.getItem("token");
    
    try {
      const response = await fetch("http://localhost:8000/alunos/", {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setAlunos(data);
      } else {
        alert("Erro ao carregar alunos.");
      }
    } catch (error) {
      console.error("Erro de conexão:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm("Tem certeza que deseja excluir este aluno?")) return;

    const token = localStorage.getItem("token");
    try {
      const response = await fetch(`http://localhost:8000/alunos/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      if (response.ok) {
        alert("Aluno excluído com sucesso!");
        carregarAlunos(); 
      } else {
        alert("Erro ao excluir.");
      }
    } catch (error) {
      alert("Erro de conexão.");
    }
  };

  useEffect(() => {
    carregarAlunos();
  }, []);

  const alunosFiltrados = alunos.filter(aluno => 
    aluno.nome.toLowerCase().includes(busca.toLowerCase()) ||
    (aluno.curso_interesse && aluno.curso_interesse.toLowerCase().includes(busca.toLowerCase()))
  )

  return (
    <div className="relatorio-container">
      <header className="page-header">
        <h2>Relatório de Alunos</h2>
        <button className="btn-novo" onClick={() => navigate('/cadastro-aluno')}>
          + Novo Aluno
        </button>
      </header>

      <div className="search-bar">
        <FiSearch className="search-icon" />
        <input 
          type="text" 
          placeholder="Buscar por nome ou curso..." 
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </div>

      <div className="tabela-card">
        {loading ? (
            <p style={{padding: 20}}>Carregando dados...</p>
        ) : (
            <table className="tabela-alunos">
            <thead>
                <tr>
                <th>Matrícula</th>
                <th>Nome</th>
                <th>Curso</th>
                <th>Telefone</th>
                <th>Ações</th>
                </tr>
            </thead>
            <tbody>
                {alunosFiltrados.length > 0 ? (
                alunosFiltrados.map((aluno) => (
                    <tr key={aluno.id}>
                    <td>{aluno.matricula}</td>
                    <td>
                        <div className="aluno-info">
                        <span className="aluno-nome">{aluno.nome}</span>
                        <span className="aluno-email">{aluno.email}</span>
                        </div>
                    </td>


                    <td>{aluno.curso_interesse || 'Não informado'}</td>
                    <td>{aluno.telefone || '-'}</td>
                    <td className="acoes">
                        <button title="Ver Detalhes" className="btn-icon ver" onClick={() => navigate(`/aluno/${aluno.id}`)}>
                        <FiEye />
                        </button>


                        <button title="Editar" className="btn-icon editar" onClick={() => navigate(`/editar-aluno/${aluno.id}`)}>
                                <FiEdit />
                            </button>

                        <button title="Excluir" className="btn-icon excluir" onClick={() => handleDelete(aluno.id)}>
                        <FiTrash2 />
                        </button>
                    </td>
                    </tr>
                ))
                ) : (
                <tr>
                    <td colSpan="5" className="sem-resultados">Nenhum aluno encontrado.</td>
                </tr>
                )}
            </tbody>
            </table>
        )}
      </div>
    </div>
  )
}
