from sqlalchemy import Column, Integer, String, Date, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from .database import Base

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)

class Aluno(Base):
    __tablename__ = "alunos"
    
    id = Column(Integer, primary_key=True, index=True)
    nome = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    cpf = Column(String, unique=True, index=True)
    matricula = Column(String, unique=True, index=True)
    data_nascimento = Column(Date)
    
    # Novos campos adicionados para bater com o "front"
    telefone = Column(String, nullable=True)
    curso_interesse = Column(String, nullable=True)
    
    # Pais
    nome_mae = Column(String, nullable=True)
    nome_pai = Column(String, nullable=True)
    telefone_mae = Column(String, nullable=True)
    telefone_pai = Column(String, nullable=True)
    
    # Endereço
    endereco_rua = Column(String, nullable=True)
    endereco_bairro = Column(String, nullable=True)
    endereco_numero = Column(String, nullable=True)
    endereco_complemento = Column(String, nullable=True)

    turma_id = Column(Integer, ForeignKey("turmas.id"), nullable=True)
    turma = relationship("Turma", back_populates="alunos")


class Professor(Base):
    __tablename__ = "professores"
    
    id = Column(Integer, primary_key=True, index=True)
    nome = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    cpf = Column(String, unique=True)
    telefone = Column(String)
    data_nascimento = Column(Date)
    
    # Novos campos acadêmicos
    area_conhecimento = Column(String, nullable=True)
    formacao = Column(String, nullable=True) # graduação, mestrado, etc.
    instituicao = Column(String, nullable=True)
    ano_conclusao = Column(Date, nullable=True)
    data_entrada = Column(Date, nullable=True) # quando começou na instituição
    
    # Novos campos de endereço
    endereco_rua = Column(String, nullable=True)
    endereco_bairro = Column(String, nullable=True)
    endereco_numero = Column(String, nullable=True)
    endereco_complemento = Column(String, nullable=True)

    turmas = relationship("Turma", back_populates="professor")



class Disciplina(Base):
    __tablename__ = "disciplinas"
    id = Column(Integer, primary_key=True, index=True)
    nome = Column(String, index=True)
    codigo = Column(String, unique=True)
    carga_horaria = Column(Integer)
    turmas = relationship("Turma", back_populates="disciplina")

class Turma(Base):
    __tablename__ = "turmas"
    id = Column(Integer, primary_key=True, index=True)
    codigo_turma = Column(String, unique=True)
    
    # Mudei de "semestre" que estava em texto para "periodo_id" chave estrangeira
    periodo_id = Column(Integer, ForeignKey("periodos.id")) 
    
    disciplina_id = Column(Integer, ForeignKey("disciplinas.id"))
    professor_id = Column(Integer, ForeignKey("professores.id"))
    
    # Relacionamentos
    periodo = relationship("PeriodoLetivo", back_populates="turmas")
    disciplina = relationship("Disciplina", back_populates="turmas")
    professor = relationship("Professor", back_populates="turmas")
    alunos = relationship("Aluno", back_populates="turma")

class PeriodoLetivo(Base):
    __tablename__ = "periodos"
    id = Column(Integer, primary_key=True, index=True)
    nome = Column(String, unique=True) # exemplo: 2026.1
    data_inicio = Column(Date)
    data_fim = Column(Date)
    ativo = Column(Boolean, default=True) # se é o semestre atual
    
    # 1 período tem muitas turmas
    turmas = relationship("Turma", back_populates="periodo")
