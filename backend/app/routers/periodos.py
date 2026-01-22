from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from .. import database, schemas, models

router = APIRouter(prefix="/periodos", tags=["periodos"])

# Listar
@router.get("/", response_model=List[schemas.PeriodoResponse])
def listar_periodos(db: Session = Depends(database.get_db)):
    return db.query(models.PeriodoLetivo).all()

# Criar
@router.post("/", response_model=schemas.PeriodoResponse)
def criar_periodo(periodo: schemas.PeriodoCreate, db: Session = Depends(database.get_db)):
    db_periodo = models.PeriodoLetivo(**periodo.dict())
    db.add(db_periodo)
    db.commit()
    db.refresh(db_periodo)
    return db_periodo

# Fazer Busca pelo ID
@router.get("/{id}", response_model=schemas.PeriodoResponse)
def buscar_periodo(id: int, db: Session = Depends(database.get_db)):
    periodo = db.query(models.PeriodoLetivo).filter(models.PeriodoLetivo.id == id).first()
    if not periodo:
        raise HTTPException(status_code=404, detail="Período não encontrado")
    return periodo

# PUT
@router.put("/{id}", response_model=schemas.PeriodoResponse)
def atualizar_periodo(id: int, periodo_update: schemas.PeriodoCreate, db: Session = Depends(database.get_db)):
    db_periodo = db.query(models.PeriodoLetivo).filter(models.PeriodoLetivo.id == id).first()
    if not db_periodo:
        raise HTTPException(status_code=404, detail="Período não encontrado")
    
    db_periodo.nome = periodo_update.nome
    db_periodo.data_inicio = periodo_update.data_inicio
    db_periodo.data_fim = periodo_update.data_fim
    db_periodo.ativo = periodo_update.ativo
    
    db.commit()
    db.refresh(db_periodo)
    return db_periodo

# Deletar
@router.delete("/{id}")
def deletar_periodo(id: int, db: Session = Depends(database.get_db)):
    periodo = db.query(models.PeriodoLetivo).filter(models.PeriodoLetivo.id == id).first()
    if not periodo:
        raise HTTPException(status_code=404, detail="Período não encontrado")
    
    # Não vai apagar se tiver turma
    if periodo.turmas:
        raise HTTPException(status_code=400, detail="Não é possível apagar: Existem turmas vinculadas a este período.")

    db.delete(periodo)
    db.commit()
    return {"message": "Período excluído"}
