from pydantic import BaseModel
from typing import Optional, List
from datetime import date

# User "Autenticação"
class UserCreate(BaseModel):
    email: str
    password: str

class UserResponse(BaseModel):
    id: int
    email: str
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

# Período Letivo
class PeriodoBase(BaseModel):
    nome: str
    data_inicio: date
    data_fim: date
    ativo: bool = True

class PeriodoCreate(PeriodoBase):
    pass

class PeriodoResponse(PeriodoBase):
    id: int
    class Config:
        from_attributes = True

# Disciplina
class DisciplinaBase(BaseModel):
    nome: str
    codigo: str
    carga_horaria: int

class DisciplinaCreate(DisciplinaBase):
    pass

class DisciplinaResponse(DisciplinaBase):
    id: int
    class Config:
        from_attributes = True

# Professor
class ProfessorBase(BaseModel):
    nome: str
    email: str
    cpf: str
    telefone: Optional[str] = None
    data_nascimento: Optional[date] = None
    
    # Acadêmico
    area_conhecimento: Optional[str] = None
    formacao: Optional[str] = None
    instituicao: Optional[str] = None
    ano_conclusao: Optional[date] = None
    data_entrada: Optional[date] = None
    
    # Endereço
    endereco_rua: Optional[str] = None
    endereco_bairro: Optional[str] = None
    endereco_numero: Optional[str] = None
    endereco_complemento: Optional[str] = None

class ProfessorCreate(ProfessorBase):
    pass

class ProfessorResponse(ProfessorBase):
    id: int
    class Config:
        from_attributes = True

# Turma agora já conhece Periodo, Disciplina e Professor
class TurmaBase(BaseModel):
    codigo_turma: str
    periodo_id: int
    disciplina_id: int
    professor_id: int

class TurmaCreate(TurmaBase):
    pass

class TurmaResponse(TurmaBase):
    id: int
    disciplina: Optional[DisciplinaResponse] = None 
    professor: Optional[ProfessorResponse] = None
    periodo: Optional[PeriodoResponse] = None # Agora funciona!
    class Config:
        from_attributes = True

# Aluno tem que vir por último, pois depende de Turma
class AlunoBase(BaseModel):
    nome: str
    matricula: str
    email: str
    cpf: str
    data_nascimento: date
    
    # Campos opcionais
    telefone: Optional[str] = None
    curso_interesse: Optional[str] = None
    nome_mae: Optional[str] = None
    nome_pai: Optional[str] = None
    telefone_mae: Optional[str] = None
    telefone_pai: Optional[str] = None
    endereco_rua: Optional[str] = None
    endereco_bairro: Optional[str] = None
    endereco_numero: Optional[str] = None
    endereco_complemento: Optional[str] = None
    
    turma_id: Optional[int] = None

class AlunoCreate(AlunoBase):
    pass

class AlunoResponse(AlunoBase):
    id: int
    turma: Optional[TurmaResponse] = None
    class Config:
        from_attributes = True
