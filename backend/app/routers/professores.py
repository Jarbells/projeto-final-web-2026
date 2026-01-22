from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from .. import database, schemas, models

router = APIRouter(prefix="/professores", tags=["professores"])

# Listar todos
@router.get("/", response_model=List[schemas.ProfessorResponse])
def listar_professores(db: Session = Depends(database.get_db)):
    return db.query(models.Professor).all()

# Criar novo
@router.post("/", response_model=schemas.ProfessorResponse)
def criar_professor(professor: schemas.ProfessorCreate, db: Session = Depends(database.get_db)):
    # Verifica email ou CPF repetidos
    if db.query(models.Professor).filter(models.Professor.email == professor.email).first():
        raise HTTPException(status_code=400, detail="Email já cadastrado")
    if db.query(models.Professor).filter(models.Professor.cpf == professor.cpf).first():
        raise HTTPException(status_code=400, detail="CPF já cadastrado")

    db_prof = models.Professor(**professor.dict())
    db.add(db_prof)
    db.commit()
    db.refresh(db_prof)
    return db_prof

# Buscar pelo ID
@router.get("/{id}", response_model=schemas.ProfessorResponse)
def buscar_professor(id: int, db: Session = Depends(database.get_db)):
    prof = db.query(models.Professor).filter(models.Professor.id == id).first()
    if not prof:
        raise HTTPException(status_code=404, detail="Professor não encontrado")
    return prof

# PUT pra atualizar
@router.put("/{id}", response_model=schemas.ProfessorResponse)
def atualizar_professor(id: int, professor_update: schemas.ProfessorCreate, db: Session = Depends(database.get_db)):
    db_prof = db.query(models.Professor).filter(models.Professor.id == id).first()
    if not db_prof:
        raise HTTPException(status_code=404, detail="Professor não encontrado")

    # Atualiza campos de forma dinâmica
    dados = professor_update.dict(exclude_unset=True)
    for key, value in dados.items():
        setattr(db_prof, key, value)

    db.commit()
    db.refresh(db_prof)
    return db_prof

# Deletar
@router.delete("/{id}")
def deletar_professor(id: int, db: Session = Depends(database.get_db)):
    db_prof = db.query(models.Professor).filter(models.Professor.id == id).first()
    if not db_prof:
        raise HTTPException(status_code=404, detail="Professor não encontrado")
    
    db.delete(db_prof)
    db.commit()
    return {"message": "Professor excluído com sucesso"}
