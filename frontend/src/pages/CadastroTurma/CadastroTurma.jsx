import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import './CadastroTurma.css'

export default function CadastroTurma() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [professores, setProfessores] = useState([]);
  const [disciplinas, setDisciplinas] = useState([]);
  const [periodos, setPeriodos] = useState([]);

  const [form, setForm] = useState({
    codigoTurma: '',
    periodoId: '', 
    disciplinaId: '',
    professorId: ''
  })

  // carregar listas auxiliares - professores, disciplinas e periodos
  useEffect(() => {
    const fetchDadosAuxiliares = async () => {
        const token = localStorage.getItem("token");
        const headers = { "Authorization": `Bearer ${token}` };

        try {
            // busca professores
            const reqProf = await fetch("http://localhost:8000/professores/", { headers });
            setProfessores(await reqProf.json());

            // busca disciplinas
            const reqDisc = await fetch("http://localhost:8000/disciplinas/", { headers });
            setDisciplinas(await reqDisc.json());

            // busca períodos
            const reqPer = await fetch("http://localhost:8000/periodos/", { headers });
            if (reqPer.ok) {
                setPeriodos(await reqPer.json());
            }
        } catch (error) {
            console.error("Erro ao carregar listas", error);
        }
    };
    fetchDadosAuxiliares();
  }, []);

  // carregar dados da turma se for edição
  useEffect(() => {
    if (isEditing) {
        const fetchTurma = async () => {
            const token = localStorage.getItem("token");
            try {
                const response = await fetch(`http://localhost:8000/turmas/${id}`, {
                    headers: { "Authorization": `Bearer ${token}` }
                });
                if (response.ok) {
                    const data = await response.json();
                    setForm({
                        codigoTurma: data.codigo_turma,
                        periodoId: data.periodo_id, // usa o id do período
                        disciplinaId: data.disciplina_id,
                        professorId: data.professor_id
                    });
                }
            } catch (error) {
                console.error("Erro ao buscar turma");
            }
        };
        fetchTurma();
    }
  }, [id, isEditing]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    // validação
    if (!form.periodoId) {
        alert("Selecione um Período Letivo.");
        return;
    }

    const dadosParaEnviar = {
        codigo_turma: form.codigoTurma,
        periodo_id: parseInt(form.periodoId), // envia id inteira
        disciplina_id: parseInt(form.disciplinaId),
        professor_id: parseInt(form.professorId)
    };

    try {
        const url = isEditing ? `http://localhost:8000/turmas/${id}` : "http://localhost:8000/turmas/";
        const method = isEditing ? "PUT" : "POST";

        const response = await fetch(url, {
            method: method,
            headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
            body: JSON.stringify(dadosParaEnviar)
        });

        if (response.ok) {
            alert(isEditing ? "Turma atualizada!" : "Turma criada com sucesso!");
            if(isEditing) navigate('/relatorio-turmas');
            else setForm({ codigoTurma: '', periodoId: '', disciplinaId: '', professorId: '' });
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
      <h2>{isEditing ? "Editar Turma" : "Nova Turma"}</h2>
      <div className="form-card">
        <form onSubmit={handleSubmit}>
          
          <div className="grid-2">
            <div className="campo">
              <label>Código da Turma:</label>
              <input name="codigoTurma" value={form.codigoTurma} onChange={handleChange} placeholder="Ex: T01-Redes" required />
            </div>

            <div className="campo">
                <label>Período Letivo:</label>
                <select name="periodoId" value={form.periodoId} onChange={handleChange} required className="Opcoes">
                <option value="">Selecione...</option>
                {periodos.length > 0 ? (
                    periodos.map(per => (
                        <option key={per.id} value={per.id}>
                            {per.nome} {per.ativo ? '(Atual)' : ''}
                        </option>
                    ))
                ) : (
                    <option disabled>Nenhum período cadastrado</option>
                )}
                </select>
            </div>
          </div>

          <div className="grid-2">
            <div className="campo">
              <label>Disciplina:</label>
              <select name="disciplinaId" value={form.disciplinaId} onChange={handleChange} required className="Opcoes">
                <option value="">Selecione uma disciplina...</option>
                {disciplinas.map(d => (
                    <option key={d.id} value={d.id}>{d.nome} ({d.codigo})</option>
                ))}
              </select>
            </div>

            <div className="campo">
              <label>Professor:</label>
              <select name="professorId" value={form.professorId} onChange={handleChange} required className="Opcoes">
                <option value="">Selecione um professor...</option>
                {professores.map(p => (
                    <option key={p.id} value={p.id}>{p.nome}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="botoes-form">
            <button type="submit" className="btn-salvar">
                {isEditing ? "Salvar Alterações" : "Criar Turma"}
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}
