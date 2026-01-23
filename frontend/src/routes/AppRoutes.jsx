import React from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import MainLayout from '../components/Layout/MainLayout';
import RelatorioPeriodos from '../pages/Relatorios/RelatorioPeriodos'; 


import Login from "../pages/Login/Login";
import CadastroAdmin from "../pages/CadastroAdmin/CadastroAdmin";


import Dashboard from '../pages/Dashboard/Dashboard';
import CadastroAluno from '../pages/CadastroAluno/CadastroAluno';
import CadastroProfessores from "../pages/CadastroProfessores/CadastroProfessores";
import CadastroDisciplina from '../pages/CadastroDisciplina/CadastroDisciplina';
import CadastroTurma from '../pages/CadastroTurma/CadastroTurma'; 
import CadastroPeriodoLetivo from '../pages/CadastroPeriodoLetivo/CadastroPeriodoLetivo';
import TrabalhoAvaliativo from '../pages/TrabalhoAvaliativo/TrabalhoAvaliativo';
import LancarTrabalho from '../pages/LancarTrabalho/LancarTrabalho';


import RelatorioAlunos from '../pages/Relatorios/RelatorioAlunos';
import RelatorioProfessores from '../pages/Relatorios/RelatorioProfessores';
import RelatorioDisciplinas from '../pages/Relatorios/RelatorioDisciplinas';
import RelatorioTurmas from '../pages/Relatorios/RelatorioTurmas'; 
import DetalheAluno from '../pages/DetalheAluno/DetalheAluno';


import Sobre from "../pages/Nav/Sobre";
import Inicio from "../pages/Nav/Inicio";
import Contato from "../pages/Nav/Contato";


const PrivateRoute = () => {
  const token = localStorage.getItem("token");
  return token ? <Outlet /> : <Navigate to="/login" replace />;
};

export default function AppRoutes() {
  return (
    <Routes>
      {/* rotas publicas */}
      <Route path="/login" element={<Login />} />
      <Route path="/cadastro-admin" element={<CadastroAdmin />} />

      {/* rotas privadas - só entra com login */}
      <Route element={<PrivateRoute />}>
        <Route path="/" element={<MainLayout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            
            <Route path="dashboard" element={<Dashboard />} />
            
            {/* alunos */}
            <Route path="cadastro-aluno" element={<CadastroAluno />} />
            <Route path="editar-aluno/:id" element={<CadastroAluno />} />
            <Route path="relatorio-alunos" element={<RelatorioAlunos />} />
            <Route path="aluno/:id" element={<DetalheAluno />} />

            {/* professores */}
            <Route path="cadastro-professores" element={<CadastroProfessores />} />
            <Route path="editar-professor/:id" element={<CadastroProfessores />} />
            <Route path="relatorio-professores" element={<RelatorioProfessores />} />

            {/* disciplinas */}
            <Route path="cadastro-disciplina" element={<CadastroDisciplina />} />
            <Route path="editar-disciplina/:id" element={<CadastroDisciplina />} />
            <Route path="relatorio-disciplinas" element={<RelatorioDisciplinas />} />

            {/* turmas o que faltava */}
            <Route path="cadastro-turma" element={<CadastroTurma />} />
            <Route path="editar-turma/:id" element={<CadastroTurma />} />
            <Route path="relatorio-turmas" element={<RelatorioTurmas />} />

            <Route path="editar-periodo/:id" element={<CadastroPeriodoLetivo />} />
            <Route path="relatorio-periodos" element={<RelatorioPeriodos />} />

            {/* outros */}
            <Route path="cadastro-periodo-letivo" element={<CadastroPeriodoLetivo />} />
            <Route path="trabalho-avaliativo" element={<TrabalhoAvaliativo />} />
            <Route path="lancar-trabalho" element={<LancarTrabalho />} />
            
            <Route path="inicio" element={<Inicio />} />
            <Route path="sobre" element={<Sobre />} />
            <Route path="contato" element={<Contato />} />

           <Route path="*" element={<div style={{ padding: 20 }}>Página não encontrada</div>} />


        </Route>
      </Route>
    </Routes>
  );
}
