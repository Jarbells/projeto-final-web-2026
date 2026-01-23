import React, { useState } from 'react'
import './TrabalhoAvaliativo.css'

export default function TrabalhoAvaliativo() {

  const [filtros, setFiltros] = useState({
    periodo: '',
    status: '',
    disciplina: ''
  })

  function handleFiltroChange(e) {
    const { name, value } = e.target
    setFiltros(prev => ({ ...prev, [name]: value }))
  }

  return (
    <div className="pagina-trabalhos">

      {/* Cabeçalho da página */}
      <div className="topo-trabalhos">
        <h2>Trabalhos Avaliativos</h2>

        <div className="acoes-topo">
          <button className="btn-primario" onClick={() => navigate('lancar-trabalho')}>Lançar Trabalho</button>

          <button className="btn-secundario" onClick={() => navigate('lancar-notas')}>Lançar Notas</button>
        </div>
      </div>

      {/* Filtros */}
      <div className="filtros-trabalhos">
        <select name="periodo" onChange={handleFiltroChange}>
          <option value="">Período Letivo</option>
          <option value="2025-1">2025/1</option>
          <option value="2025-2">2025/2</option>
        </select>

        <select name="status" onChange={handleFiltroChange}>
          <option value="">Status</option>
          <option value="ativo">Ativo</option>
          <option value="encerrado">Encerrado</option>
          <option value="agendado">Agendado</option>
        </select>

        <select name="disciplina" onChange={handleFiltroChange}>
          <option value="">Disciplina</option>
          <option value="matematica">Matemática</option>
          <option value="portugues">Português</option>
        </select>
      </div>

      {/* Cards resumo */}
      <div className="cards-resumo">
        <div className="card-resumo">
          <span>Trabalhos Ativos</span>
          <strong>4</strong>
        </div>

        <div className="card-resumo">
          <span>Próximos do Prazo</span>
          <strong>2</strong>
        </div>

        <div className="card-resumo">
          <span>Encerrados</span>
          <strong>6</strong>
        </div>
      </div>

      {/* Lista de Trabalhos */}
      <div className="lista-trabalhos">

        <div className="trabalho-card">
          <div className="trabalho-info">
            <h4>Avaliação Bimestral</h4>
            <p>Matemática • Turma 2ºA • Entrega: 20/09/2025</p>
          </div>

          <div className="trabalho-status ativo">
            Ativo
          </div>

          <div className="trabalho-acoes">
            <button>Lançar Notas</button>
            <button>Detalhes</button>
          </div>
        </div>

        <div className="trabalho-card">
          <div className="trabalho-info">
            <h4>Trabalho em Grupo</h4>
            <p>Português • Turma 1ºB • Entrega: 05/09/2025</p>
          </div>

          <div className="trabalho-status encerrado">
            Encerrado
          </div>

          <div className="trabalho-acoes">
            <button>Detalhes</button>
          </div>
        </div>

      </div>
    </div>
  )
}
