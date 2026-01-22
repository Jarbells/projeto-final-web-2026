from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from .. import database, schemas, models

router = APIRouter(prefix="/alunos", tags=["alunos"])

# Listar
@router.get("/", response_model=List[schemas.AlunoResponse])
def listar_alunos(db: Session = Depends(database.get_db)):
    return db.query(models.Aluno).all()

# Criar
@router.post("/", response_model=schemas.AlunoResponse)
def criar_aluno(aluno: schemas.AlunoCreate, db: Session = Depends(database.get_db)):
    db_aluno = models.Aluno(**aluno.dict())
    db.add(db_aluno)
    db.commit()
    db.refresh(db_aluno)
    return db_aluno

# Buscar por ID
@router.get("/{id}", response_model=schemas.AlunoResponse)
def buscar_aluno(id: int, db: Session = Depends(database.get_db)):
    aluno = db.query(models.Aluno).filter(models.Aluno.id == id).first()
    if not aluno:
        raise HTTPException(status_code=404, detail="Aluno não encontrado")
    return aluno

# Atualizar
@router.put("/{id}", response_model=schemas.AlunoResponse)
def atualizar_aluno(id: int, aluno_update: schemas.AlunoCreate, db: Session = Depends(database.get_db)):
    # Localiza o aluno
    db_aluno = db.query(models.Aluno).filter(models.Aluno.id == id).first()
    if not db_aluno:
        raise HTTPException(status_code=404, detail="Aluno não encontrado")

    # Atualiza cada campo enviado
    dados = aluno_update.dict(exclude_unset=True)
    for key, value in dados.items():
        setattr(db_aluno, key, value)

    db.commit()
    db.refresh(db_aluno)
    return db_aluno

# Deletar
@router.delete("/{id}")
def deletar_aluno(id: int, db: Session = Depends(database.get_db)):
    aluno = db.query(models.Aluno).filter(models.Aluno.id == id).first()
    if not aluno:
        raise HTTPException(status_code=404, detail="Aluno não encontrado")
    db.delete(aluno)
    db.commit()
    return {"message": "Aluno deletado com sucesso"}
