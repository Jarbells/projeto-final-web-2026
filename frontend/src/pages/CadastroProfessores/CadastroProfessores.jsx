import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom' 
import './CadastroProfessores.css'
import useInputMasks from '../../hooks/useInputMasks'

export default function CadastroProfessores(){
    const { id } = useParams(); // pega o id da url
    const navigate = useNavigate();
    const isEditing = !!id; // Se tem id, é edição

    const [form, setForm] = useState({
        nomeProfessor: '',
        email: '',
        telefone: '',
        nascimento: '',
        cpf: '',
        AreaConhecimento: '',
        formacao: 'Graduação',
        Instituicao: '',
        anoFormacao: '',
        anoEntrada: '',
        rua: '',
        bairro: '',
        numResidencia: '',
        complemento: ''
    })
    
    const { formatPhone, formatCPF } = useInputMasks()

    // busca os dados se for edição
    useEffect(() => {
        if (isEditing) {
            const carregarDados = async () => {
                const token = localStorage.getItem("token");
                try {
                    const response = await fetch(`http://localhost:8000/professores/${id}`, {
                        headers: { "Authorization": `Bearer ${token}` }
                    });
                    if (response.ok) {
                        const data = await response.json();
                        // mete no formulário
                        setForm({
                            nomeProfessor: data.nome,
                            email: data.email,
                            telefone: data.telefone || '',
                            nascimento: data.data_nascimento || '',
                            cpf: data.cpf,
                            AreaConhecimento: data.area_conhecimento || '',
                            formacao: data.formacao || 'Graduação',
                            Instituicao: data.instituicao || '',
                            anoFormacao: data.ano_conclusao || '',
                            anoEntrada: data.data_entrada || '',
                            rua: data.endereco_rua || '',
                            bairro: data.endereco_bairro || '',
                            numResidencia: data.endereco_numero || '',
                            complemento: data.endereco_complemento || ''
                        });
                    } else {
                        alert("Erro ao carregar dados do professor.");
                        navigate('/relatorio-professores');
                    }
                } catch (error) {
                    console.error("Erro de conexão", error);
                }
            };
            carregarDados();
        }
    }, [id, isEditing, navigate]);
    
    function handleChange(e){
        const { id, value } = e.target
        let val = value
        if(id === 'telefone') val = formatPhone(value)
        if(id === 'cpf') val = formatCPF(value)
        setForm(prev => ({ ...prev, [id]: val }))
    }
    
    async function handleSubmit(e){
        e.preventDefault()
        const token = localStorage.getItem("token");
        
        // dados formatados bonitinho para o back
        const dadosParaEnviar = {
            nome: form.nomeProfessor,
            email: form.email,
            cpf: form.cpf,
            telefone: form.telefone,
            data_nascimento: form.nascimento || null,
            area_conhecimento: form.AreaConhecimento || null,
            formacao: form.formacao || null,
            instituicao: form.Instituicao || null,
            ano_conclusao: form.anoFormacao || null,
            data_entrada: form.anoEntrada || null,
            endereco_rua: form.rua || null,
            endereco_bairro: form.bairro || null,
            endereco_numero: form.numResidencia || null,
            endereco_complemento: form.complemento || null
        };

        try {
            // define url e metodo post ou put
            const url = isEditing 
                ? `http://localhost:8000/professores/${id}`
                : "http://localhost:8000/professores/";
            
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
                alert(isEditing ? 'Professor atualizado!' : 'Professor cadastrado!');
                if(isEditing) navigate('/relatorio-professores'); 
                else handleReset();
            } else {
                const erro = await response.json();
                alert("Erro: " + (erro.detail || JSON.stringify(erro)));
            }
        } catch (error) {
            alert("Erro de conexão com o servidor.");
        }
    }
    
    function handleReset(){
        setForm({
            nomeProfessor: '', email: '', telefone: '', nascimento: '', cpf: '',
            AreaConhecimento: '', formacao: 'Graduação', Instituicao: '',
            anoFormacao: '', anoEntrada: '', rua: '', bairro: '', numResidencia: '', complemento: ''
        })
    }
    
    return(
        <>
         <div>
            <h2 id="CadProfessor">{isEditing ? "Editar Professor" : "Cadastro de Professores"}</h2>
            <article>
                <form className="formProfessores" onSubmit={handleSubmit}>
                <div className="card">
                    <h3>Dados Pessoais</h3>
                    <div className="grid-3">
                    <div className="campo">
                        <label htmlFor="nomeProfessor">Nome:</label>
                        <input id="nomeProfessor" value={form.nomeProfessor} onChange={handleChange} placeholder="Nome Completo" required />
                    </div>
                    <div className="campo">
                        <label htmlFor="email">Email:</label>
                        <input id="email" type="email" value={form.email} onChange={handleChange} placeholder="Email" required />
                    </div>
                    <div className="campo">
                        <label htmlFor="telefone">Telefone:</label>
                        <input id="telefone" value={form.telefone} onChange={handleChange} placeholder="(XX) 9XXXX-XXXX" required />
                    </div>

                    <div className="campo">
                        <label htmlFor="nascimento">Data de Nascimento:</label>
                        <input id="nascimento" type="date" value={form.nascimento} onChange={handleChange} required />
                    </div>

                    <div className="campo">
                        <label htmlFor="cpf">CPF:</label>
                        <input id="cpf" value={form.cpf} onChange={handleChange} placeholder="999.999.999-99" required maxLength={14} />
                    </div>

                    </div>
                </div>

                <div className="card">
                    <h3>Formação</h3>
                    <div className="grid-3">
                    <div className="campo">
                        <label htmlFor="AreaConhecimento">Área de Conhecimento:</label>
                        <input id="AreaConhecimento" value={form.AreaConhecimento} onChange={handleChange} placeholder="Ex: Exatas, Biológicas..."/>
                    </div>

                    <div className="campo">
                        <label htmlFor="formacao">Formação:</label>
                        <select className="Opcoes" id="formacao" value={form.formacao} onChange={handleChange}>
                        <option value="Graduação">Graduação</option>
                        <option value="Mestrado">Mestrado</option>
                        <option value="Doutorado">Doutorado</option>
                        </select>
                    </div>

                    <div className="campo">
                        <label htmlFor="Instituicao">Instituição:</label>
                        <input type="text" id="Instituicao" value={form.Instituicao} onChange={handleChange} placeholder="Onde se formou"/>
                    </div>

                    <div className="campo">
                        <label htmlFor="anoFormacao">Data de Conclusão:</label>
                        <input id="anoFormacao" type="date" value={form.anoFormacao} onChange={handleChange} />
                    </div>

                     <div className="campo">
                        <label htmlFor="anoEntrada">Data de Admissão:</label>
                        <input id="anoEntrada" type="date" value={form.anoEntrada} onChange={handleChange} />
                    </div>


                    </div>
                </div>

                <div className="card">
                    <h3>Endereço</h3>
                    <div className="grid-3">
                    <div className="campo">
                        <label htmlFor="rua">Rua:</label>
                        <input id="rua" value={form.rua} onChange={handleChange} />
                    </div>
                    <div className="campo">
                        <label htmlFor="bairro">Bairro:</label>
                        <input id="bairro" value={form.bairro} onChange={handleChange} />
                    </div>
                    <div className="campo">
                        <label htmlFor="numResidencia">Número:</label>
                        <input id="numResidencia" type="number" value={form.numResidencia} onChange={handleChange} />
                    </div>
                    <div className="campo">
                        <label htmlFor="complemento">Complemento:</label>
                        <input id="complemento" value={form.complemento} onChange={handleChange} />
                    </div>
                    </div>
                </div>

                <div className="linha-flex botoes">
                    <button className="buttonAddProfessor" type="submit">
                        {isEditing ? "Salvar Alterações" : "Adicionar Professor"}
                    </button>
                    {!isEditing && <button className="buttonLimpar" type="button" onClick={handleReset}>Limpar</button>}
                </div>
                </form>
            </article>
            </div>
        </>
    )
}
