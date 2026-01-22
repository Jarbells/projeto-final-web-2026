import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { FiArrowLeft, FiUser, FiMail, FiBook, FiPhone, FiMapPin } from 'react-icons/fi'
import './DetalheAluno.css'

export default function DetalheAluno() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [aluno, setAluno] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchAluno = async () => {
            const token = localStorage.getItem("token");
            try {
                const response = await fetch(`http://localhost:8000/alunos/${id}`, {
                    headers: {
                        "Authorization": `Bearer ${token}`
                    }
                });
                
                if (response.ok) {
                    const data = await response.json();
                    setAluno(data);
                } else {
                    alert("Aluno não encontrado.");
                    navigate('/relatorio-alunos');
                }
            } catch (error) {
                console.error("Erro ao buscar aluno:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchAluno();
    }, [id, navigate]);

    if (loading) return <div className="carregando">Carregando dados do servidor...</div>
    if (!aluno) return null;

    return (
        <div className="detalhe-container">
            <button className="btn-voltar" onClick={() => navigate('/relatorio-alunos')}>
                <FiArrowLeft /> Voltar para Lista
            </button>

            <div className="ficha-aluno">
                <header className="ficha-header">
                    <div className="avatar-placeholder">
                        {aluno.nome.charAt(0)}
                    </div>
                    <div className="header-info">
                        <h2>{aluno.nome}</h2>
                        <span className="matricula">Matrícula: {aluno.matricula}</span>
                    </div>
                    <span className="status-tag ativo">
                        Ativo
                    </span>
                </header>

                <div className="ficha-body">
                    <div className="info-item">
                        <FiMail className="icone" />
                        <div>
                            <label>Email</label>
                            <p>{aluno.email}</p>
                        </div>
                    </div>

                    <div className="info-item">
                        <FiBook className="icone" />
                        <div>
                            <label>Curso de Interesse</label>
                            <p>{aluno.curso_interesse || "Não informado"}</p>
                        </div>
                    </div>

                    <div className="info-item">
                        <FiPhone className="icone" />
                        <div>
                            <label>Telefone</label>
                            <p>{aluno.telefone || "Não informado"}</p>
                        </div>
                    </div>

                    <div className="info-item">
                        <FiUser className="icone" />
                        <div>
                            <label>CPF</label>
                            <p>{aluno.cpf}</p>
                        </div>
                    </div>

                    <div className="info-item">
                        <FiUser className="icone" />
                        <div>
                            <label>Filiação</label>
                            <p>Mãe: {aluno.nome_mae || "-"}</p>
                            <p>Pai: {aluno.nome_pai || "-"}</p>
                        </div>
                    </div>

                    <div className="info-item">
                        <FiMapPin className="icone" />
                        <div>
                            <label>Endereço</label>
                            <p>
                                {aluno.endereco_rua}, {aluno.endereco_numero} <br/>
                                {aluno.endereco_bairro}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
