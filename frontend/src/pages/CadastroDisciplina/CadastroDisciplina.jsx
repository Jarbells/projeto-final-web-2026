import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import './CadastroDisciplina.css' // Certifique-se de que o CSS existe, ou use um genérico

export default function CadastroDisciplina() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [form, setForm] = useState({
    nome: '',
    codigo: '',
    cargaHoraria: ''
  })

  // carregar dados se for edição
  useEffect(() => {
    if (isEditing) {
        const fetchDisciplina = async () => {
            const token = localStorage.getItem("token");
            try {
                const response = await fetch(`http://localhost:8000/disciplinas/${id}`, {
                    headers: { "Authorization": `Bearer ${token}` }
                });
                if (response.ok) {
                    const data = await response.json();
                    setForm({
                        nome: data.nome,
                        codigo: data.codigo,
                        cargaHoraria: data.carga_horaria
                    });
                }
            } catch (error) {
                console.error("Erro ao buscar disciplina");
            }
        };
        fetchDisciplina();
    }
  }, [id, isEditing]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    const dadosParaEnviar = {
        nome: form.nome,
        codigo: form.codigo,
        carga_horaria: parseInt(form.cargaHoraria) 
    };

    try {
        const url = isEditing 
            ? `http://localhost:8000/disciplinas/${id}`
            : "http://localhost:8000/disciplinas/";
        const method = isEditing ? "PUT" : "POST";

        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(dadosParaEnviar)
        });

        if (response.ok) {
            alert(isEditing ? "Disciplina atualizada!" : "Disciplina cadastrada!");
            if (isEditing) navigate('/relatorio-disciplinas');
            else setForm({ nome: '', codigo: '', cargaHoraria: '' }); 
        } else {
            const erro = await response.json();
            alert("Erro: " + (erro.detail || "Verifique os dados."));
        }
    } catch (error) {
        alert("Erro de conexão.");
    }
  }

  return (
    <div className="cadastro-container">
      <h2>{isEditing ? "Editar Disciplina" : "Cadastro de Disciplina"}</h2>
      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="grid-2">
            <div className="campo">
              <label>Nome da Disciplina:</label>
              <input 
                type="text" 
                name="nome" 
                value={form.nome} 
                onChange={handleChange} 
                placeholder="Ex: Matemática Financeira" 
                required 
              />
            </div>
            <div className="campo">
              <label>Código:</label>
              <input 
                type="text" 
                name="codigo" 
                value={form.codigo} 
                onChange={handleChange} 
                placeholder="Ex: MAT101" 
                required 
              />
            </div>
          </div>

          <div className="campo" style={{maxWidth: '200px'}}>
            <label>Carga Horária (h):</label>
            <input 
              type="number" 
              name="cargaHoraria" 
              value={form.cargaHoraria} 
              onChange={handleChange} 
              placeholder="60" 
              required 
            />
          </div>

          <div className="botoes-form">
            <button type="submit" className="btn-salvar">
                {isEditing ? "Salvar Alterações" : "Cadastrar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
