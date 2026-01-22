import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import './CadastroPeriodoLetivo.css'

export default function CadastroPeriodoLetivo() {
  const { id } = useParams(); // pega o ID da URL
  const navigate = useNavigate();
  const isEditing = !!id; // se tem ID, é edição

  const [form, setForm] = useState({
    nome: '',
    dataInicio: '',
    dataFim: '',
    ativo: true
  })

  // carregar dados se for edição
  useEffect(() => {
    if (isEditing) {
        const fetchPeriodo = async () => {
            const token = localStorage.getItem("token");
            try {
                const response = await fetch(`http://localhost:8000/periodos/${id}`, {
                    headers: { "Authorization": `Bearer ${token}` }
                });
                if (response.ok) {
                    const data = await response.json();
                    setForm({
                        nome: data.nome,
                        dataInicio: data.data_inicio,
                        dataFim: data.data_fim,
                        ativo: data.ativo
                    });
                }
            } catch (error) {
                console.error("Erro ao buscar período");
            }
        };
        fetchPeriodo();
    }
  }, [id, isEditing]);

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm({ ...form, [e.target.name]: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    const dados = {
        nome: form.nome,
        data_inicio: form.dataInicio,
        data_fim: form.dataFim,
        ativo: form.ativo
    }

    try {
        // cria post ou atualiza put
        const url = isEditing ? `http://localhost:8000/periodos/${id}` : "http://localhost:8000/periodos/";
        const method = isEditing ? "PUT" : "POST";

        const response = await fetch(url, {
            method: method,
            headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
            body: JSON.stringify(dados)
        });

        if (response.ok) {
            alert(isEditing ? "Período atualizado!" : "Período criado com sucesso!");
            navigate('/relatorio-periodos'); 
        } else {
            const erro = await response.json();
            alert("Erro: " + (erro.detail || "Falha ao salvar."));
        }
    } catch (error) {
        alert("Erro de conexão.");
    }
  }

  return (
    <div className="cadastro-container">
      <h2>{isEditing ? "Editar Período" : "Novo Período Letivo"}</h2>
      <div className="form-card">
        <form onSubmit={handleSubmit}>
            <div className="campo">
                <label>Nome do Semestre:</label>
                <input name="nome" value={form.nome} onChange={handleChange} placeholder="Ex: 2026.1" required />
            </div>
            
            <div className="grid-2">
                <div className="campo">
                    <label>Início:</label>
                    <input type="date" name="dataInicio" value={form.dataInicio} onChange={handleChange} required />
                </div>
                <div className="campo">
                    <label>Fim:</label>
                    <input type="date" name="dataFim" value={form.dataFim} onChange={handleChange} required />
                </div>
            </div>

            <div className="campo-checkbox">
                <label>
                    <input type="checkbox" name="ativo" checked={form.ativo} onChange={handleChange} />
                    Semestre Ativo (Vigente)
                </label>
            </div>

            <div className="botoes-form">
                <button type="submit" className="btn-salvar">
                    {isEditing ? "Salvar Alterações" : "Cadastrar Período"}
                </button>
            </div>
        </form>
      </div>
    </div>
  )
}
