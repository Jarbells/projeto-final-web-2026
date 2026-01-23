import React, { useState } from 'react'
import './LancarTrabalho.css'

export default function LancarTrabalho() {

  const [form, setForm] = useState({
    titulo: '',
    descricao: '',
    prazo: '',
    status: 'ativo',
    disciplina: '',
    turma: '',
    periodo: '',
    tipo: '',
    notaMaxima: ''
  })

  function handleChange(e) {
    const { id, value } = e.target
    setForm(prev => ({ ...prev, [id]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    console.log('Trabalho lançado:', form)
    alert('Trabalho lançado com sucesso!')
  }

  return (
    <div className="pagina-lancar-trabalho">

      <h2>Lançamento de Trabalho Avaliativo</h2>

      <form className="form-trabalho" onSubmit={handleSubmit}>

        <div className="card">

          <h3>Dados do Trabalho</h3>

          <div className="grid-2">

            <div className="campo">
              <label htmlFor="titulo">Título</label>
              <input
                type="text"
                id="titulo"
                value={form.titulo}
                onChange={handleChange}
                required
              />
            </div>

            <div className="campo">
              <label htmlFor="disciplina">Disciplina</label>
              <select id="disciplina" value={form.disciplina} onChange={handleChange} required>
                <option value="">Selecione</option>
                <option value="1">Matemática</option>
                <option value="2">Português</option>
              </select>
            </div>

            <div className="campo">
              <label htmlFor="turma">Turma</label>
              <select id="turma" value={form.turma} onChange={handleChange} required>
                <option value="">Selecione</option>
                <option value="1">1º A</option>
                <option value="2">1º B</option>
                <option value="3">2º A</option>
                <option value="4">2º B</option>
              </select>
            </div>

            <div className="campo">
              <label htmlFor="periodo">Período Letivo</label>
              <select id="periodo" value={form.periodo} onChange={handleChange} required>
                <option value="">Selecione</option>
                <option value="2026.1">2026.1</option>
                <option value="2026.2">2026.2</option>
              </select>
            </div>

            <div className="campo">
              <label htmlFor="tipo">Tipo de Trabalho</label>
              <select id="tipo" value={form.tipo} onChange={handleChange}>
                <option value="">Selecione</option>
                <option value="prova">Prova</option>
                <option value="trabalho">Trabalho</option>
                <option value="atividade">Atividade</option>
              </select>
            </div>

            <div className="campo">
              <label htmlFor="prazo">Prazo de Entrega</label>
              <input
                type="date"
                id="prazo"
                value={form.prazo}
                onChange={handleChange}
                required
              />
            </div>

            <div className="campo">
              <label htmlFor="notaMaxima">Nota Máxima</label>
              <input
                type="number"
                id="notaMaxima"
                value={form.notaMaxima}
                onChange={handleChange}
                min="0"
                step="0.1"
                required
              />
            </div>

            <div className="campo">
              <label htmlFor="status">Status</label>
              <select id="status" value={form.status} onChange={handleChange}>
                <option value="ativo">Ativo</option>
                <option value="agendado">Agendado</option>
                <option value="encerrado">Encerrado</option>
              </select>
            </div>

          </div>

          <div className="campo">
            <label htmlFor="descricao">Descrição</label>
            <textarea
              id="descricao"
              rows="4"
              value={form.descricao}
              onChange={handleChange}
            />
          </div>

        </div>

        <div className="botoes-form">
          <button type="submit" className="btn-primario">
            Salvar Trabalho
          </button>
          <button type="button" className="btn-secundario">
            Cancelar
          </button>
        </div>

      </form>
    </div>
  )
}
