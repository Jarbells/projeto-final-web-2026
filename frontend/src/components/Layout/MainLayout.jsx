import React, { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import Sidebar from '../Sidebar/Sidebar'
import { FiLogOut, FiMenu } from 'react-icons/fi'
import './MainLayout.css' 

export default function MainLayout() {
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem("token")
    navigate("/login")
  }

  return (
    <div className="main-wrapper">
      {/* menu lateral */}
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

      {/* conteúdo principal */}
      <div className={`main-content ${isOpen ? 'sidebar-open' : ''}`}>
        
        {/* barra superior */}
        <header className="topbar">
            <div className="topbar-left">
                <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
                    <FiMenu />
                </button>
                <h2>Gestão Escolar</h2>
            </div>

            <nav className="topbar-nav">
                {/* botão início leva para o dashboard */}
                <button onClick={() => navigate('/dashboard')}>Início</button>
                
                <button onClick={() => navigate('/sobre')}>Sobre</button>
                <button onClick={() => navigate('/contato')}>Contato</button>
                <button className="btn-logout" onClick={handleLogout}>
                    <FiLogOut style={{marginRight: 5}}/> Sair
                </button>
            </nav>
        </header>

        {/* onde as páginas, Dashboard, Alunos entre outras são carregadas */}
        <div className="page-container">
            <Outlet />
        </div>

      </div>
    </div>
  )
}
