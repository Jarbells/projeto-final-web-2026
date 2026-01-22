import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import './CadastroAluno.css'
import useInputMasks from '../../hooks/useInputMasks'

export default function CadastroAluno(){
  const { id } = useParams(); 
  const navigate = useNavigate();
  const isEditing = !!id; 

  // estado inicial para não dar erro
  const [form, setForm] = useState({
    nomeAluno: '',
    email: '',
    telefone: '',
    nascimento: '',
    cpf: '',
    matricula: '', 
    curso: 'RedesDeComputadores',
    mae: '',
    pai: '',
    telefoneMae: '',
    telefonePai: '',
    rua: '',
    bairro: '',
    numResidencia: '',
    complemento: ''
  })

  const { formatPhone, formatCPF } = useInputMasks()

  useEffect(() => {
    if (isEditing) {
        const fetchAluno = async () => {
            const token = localStorage.getItem("token");
            try {
                const response = await fetch(`http://localhost:8000/alunos/${id}`, {
                    headers: { "Authorization": `Bearer ${token}` }
                });
                if (response.ok) {
                    const data = await response.json();
                    
                    // agora carrega a matrícula do banco 
                    setForm({
                        nomeAluno: data.nome,
                        email: data.email,
                        telefone: data.telefone || '',
                        nascimento: data.data_nascimento,
                        cpf: data.cpf,
                        matricula: data.matricula, 
                        curso: data.curso_interesse || 'RedesDeComputadores',
                        mae: data.nome_mae || '',
                        pai: data.nome_pai || '',
                        telefoneMae: data.telefone_mae || '',
                        telefonePai: data.telefone_pai || '',
                        rua: data.endereco_rua || '',
                        bairro: data.endereco_bairro || '',
                        numResidencia: data.endereco_numero || '',
                        complemento: data.endereco_complemento || ''
                    });
                }
            } catch (error) {
                console.error("Erro ao buscar aluno");
            }
        };
        fetchAluno();
    }
  }, [id, isEditing]);

  function handleChange(e){
    const { id, value } = e.target
    let val = value
    if(id === 'telefone' || id === 'telefoneMae' || id === 'telefonePai') val = formatPhone(value)
    if(id === 'cpf') val = formatCPF(value)
    setForm(prev => ({ ...prev, [id]: val }))
  }

  async function handleSubmit(e){
    e.preventDefault()
    const token = localStorage.getItem("token");

    if (!form.nomeAluno || !form.email || !form.cpf || !form.nascimento) {
        alert("Preencha os campos obrigatórios: Nome, Email, CPF e Nascimento.");
        return;
    }

    const dadosParaEnviar = {
        nome: form.nomeAluno,
        email: form.email,
        cpf: form.cpf,
        data_nascimento: form.nascimento, 
        
        // se já tem matrícula mantém. se não, cria nova.
        matricula: (isEditing && form.matricula) ? form.matricula : new Date().getTime().toString(),
        
        telefone: form.telefone || null,
        curso_interesse: form.curso,
        nome_mae: form.mae || null,
        nome_pai: form.pai || null,
        telefone_mae: form.telefoneMae || null,
        telefone_pai: form.telefonePai || null,
        endereco_rua: form.rua || null,
        endereco_bairro: form.bairro || null,
        endereco_numero: form.numResidencia || null,
        endereco_complemento: form.complemento || null
    };

    try {
        const url = isEditing 
            ? `http://localhost:8000/alunos/${id}`
            : "http://localhost:8000/alunos/";
        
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
            alert(isEditing ? 'Aluno atualizado com sucesso!' : 'Aluno cadastrado com sucesso!');
            if (isEditing) navigate('/relatorio-alunos');
            else handleReset(); 
        } else {
            // mantivemos o tratamento de erro pois ele é útil para avisar duplicidade de cpf e email
            const erro = await response.json();
            let msgErro = "Verifique os dados.";
            if (erro.detail && Array.isArray(erro.detail)) {
                msgErro = `Campo '${erro.detail[0].loc[1]}' inválido: ${erro.detail[0].msg}`;
            } else if (erro.detail) {
                msgErro = erro.detail;
            }
            alert("Erro ao salvar: " + msgErro);
        }
    } catch (error) {
        alert("Erro de conexão com o servidor.");
    }
  }

  function handleReset(){
    setForm({
      nomeAluno: '', email: '', telefone: '', nascimento: '', cpf: '', matricula: '',
      curso: 'RedesDeComputadores', mae: '', pai: '', telefoneMae: '',
      telefonePai: '', rua: '', bairro: '', numResidencia: '', complemento: ''
    })
  }

  return (
    <div>
      <h2 id="CadAluno">{isEditing ? "Editar Aluno" : "Cadastro de Alunos"}</h2>
      <article>
        <form className="formAluno" onSubmit={handleSubmit}>
          
          <div className="card">
            <h3>Dados Pessoais</h3>
            <div className="grid-3">
              <div className="campo">
                <label htmlFor="nomeAluno">Nome:</label>
                <input id="nomeAluno" value={form.nomeAluno} onChange={handleChange} required />
              </div>
              <div className="campo">
                <label htmlFor="email">Email:</label>
                <input id="email" type="email" value={form.email} onChange={handleChange} required />
              </div>
              <div className="campo">
                <label htmlFor="telefone">Telefone:</label>
                <input id="telefone" value={form.telefone} onChange={handleChange} required />
              </div>
              <div className="campo">
                <label htmlFor="nascimento">Data de Nascimento:</label>
                <input id="nascimento" type="date" value={form.nascimento} onChange={handleChange} required />
              </div>
              <div className="campo">
                <label htmlFor="cpf">CPF do Estudante:</label>
                <input id="cpf" value={form.cpf} onChange={handleChange} required maxLength={14} />
              </div>
               <div className="campo">
                <label htmlFor="curso">Curso:</label>
                <select className="Opcoes" id="curso" value={form.curso} onChange={handleChange}>
                  <option value="RedesDeComputadores">Redes de Computadores</option>
                  <option value="CienciadaComputacao">Ciência da Computação</option>
                  <option value="EngenhariaDaComputacao">Engenharia da Computação</option>
                  <option value="EngenhariaDeSoftware">Engenharia de Software</option>
                  <option value="SistemasDeInformacao">Sistemas de Informação</option>
                </select>
              </div>
            </div>
          </div>

          <div className="card">
            <h3>Informações dos Pais</h3>
            <div className="grid-2">
                <div className="campo"><label htmlFor="mae">Mãe:</label><input id="mae" value={form.mae} onChange={handleChange}/></div>
                <div className="campo"><label htmlFor="pai">Pai:</label><input id="pai" value={form.pai} onChange={handleChange}/></div>
                <div className="campo"><label htmlFor="telefoneMae">Tel. Mãe:</label><input id="telefoneMae" value={form.telefoneMae} onChange={handleChange}/></div>
                <div className="campo"><label htmlFor="telefonePai">Tel. Pai:</label><input id="telefonePai" value={form.telefonePai} onChange={handleChange}/></div>
            </div>
          </div>

          <div className="card">
            <h3>Endereço</h3>
            <div className="grid-3">
                <div className="campo"><label htmlFor="rua">Rua:</label><input id="rua" value={form.rua} onChange={handleChange}/></div>
                <div className="campo"><label htmlFor="bairro">Bairro:</label><input id="bairro" value={form.bairro} onChange={handleChange}/></div>
                <div className="campo"><label htmlFor="numResidencia">Número:</label><input id="numResidencia" value={form.numResidencia} onChange={handleChange}/></div>
                <div className="campo"><label htmlFor="complemento">Complemento:</label><input id="complemento" value={form.complemento} onChange={handleChange}/></div>
            </div>
          </div>

          <div className="linha-flex botoes">
            <button className="buttonAddAluno" type="submit">
                {isEditing ? "Salvar Alterações" : "Adicionar Aluno"}
            </button>
            {!isEditing && <button className="buttonLimpar" type="button" onClick={handleReset}>Limpar</button>}
          </div>
        </form>
      </article>
    </div>
  )
}
