from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from .. import database, schemas, models

router = APIRouter(prefix="/turmas", tags=["turmas"])

# Listar já trazendo os dados aninhados de "Professor"" e "Disciplina"
@router.get("/", response_model=List[schemas.TurmaResponse])
def listar_turmas(db: Session = Depends(database.get_db)):
    return db.query(models.Turma).all()

# Criar
@router.post("/", response_model=schemas.TurmaResponse)
def criar_turma(turma: schemas.TurmaCreate, db: Session = Depends(database.get_db)):
    # Verifica se Disciplina já existe
    disciplina = db.query(models.Disciplina).filter(models.Disciplina.id == turma.disciplina_id).first()
    if not disciplina:
        raise HTTPException(status_code=404, detail="Disciplina não encontrada")
    
    # Verifica se Professor existe
    professor = db.query(models.Professor).filter(models.Professor.id == turma.professor_id).first()
    if not professor:
        raise HTTPException(status_code=404, detail="Professor não encontrado")

    nova_turma = models.Turma(**turma.dict())
    db.add(nova_turma)
    db.commit()
    db.refresh(nova_turma)
    return nova_turma

# Buscar por ID
@router.get("/{id}", response_model=schemas.TurmaResponse)
def buscar_turma(id: int, db: Session = Depends(database.get_db)):
    turma = db.query(models.Turma).filter(models.Turma.id == id).first()
    if not turma:
        raise HTTPException(status_code=404, detail="Turma não encontrada")
    return turma

# Atualizar
@router.put("/{id}", response_model=schemas.TurmaResponse)
def atualizar_turma(id: int, turma_update: schemas.TurmaCreate, db: Session = Depends(database.get_db)):
    db_turma = db.query(models.Turma).filter(models.Turma.id == id).first()
    if not db_turma:
        raise HTTPException(status_code=404, detail="Turma não encontrada")
    
    db_turma.codigo_turma = turma_update.codigo_turma
    db_turma.semestre = turma_update.semestre
    db_turma.disciplina_id = turma_update.disciplina_id
    db_turma.professor_id = turma_update.professor_id
    
    db.commit()
    db.refresh(db_turma)
    return db_turma

# Deletar
@router.delete("/{id}")
def deletar_turma(id: int, db: Session = Depends(database.get_db)):
    db_turma = db.query(models.Turma).filter(models.Turma.id == id).first()
    if not db_turma:
        raise HTTPException(status_code=404, detail="Turma não encontrada")
    
    db.delete(db_turma)
    db.commit()
    return {"message": "Turma excluída com sucesso"}
