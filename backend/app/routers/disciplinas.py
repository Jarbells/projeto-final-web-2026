from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from .. import database, schemas, models

router = APIRouter(prefix="/disciplinas", tags=["disciplinas"])

# Listar Todas
@router.get("/", response_model=List[schemas.DisciplinaResponse])
def listar_disciplinas(db: Session = Depends(database.get_db)):
    return db.query(models.Disciplina).all()

# Criar Nova
@router.post("/", response_model=schemas.DisciplinaResponse)
def criar_disciplina(disciplina: schemas.DisciplinaCreate, db: Session = Depends(database.get_db)):
    # Verifica se código já existe
    if db.query(models.Disciplina).filter(models.Disciplina.codigo == disciplina.codigo).first():
        raise HTTPException(status_code=400, detail="Código da disciplina já existe")
    
    nova_disciplina = models.Disciplina(**disciplina.dict())
    db.add(nova_disciplina)
    db.commit()
    db.refresh(nova_disciplina)
    return nova_disciplina

# Buscar pelo ID
@router.get("/{id}", response_model=schemas.DisciplinaResponse)
def buscar_disciplina(id: int, db: Session = Depends(database.get_db)):
    disciplina = db.query(models.Disciplina).filter(models.Disciplina.id == id).first()
    if not disciplina:
        raise HTTPException(status_code=404, detail="Disciplina não encontrada")
    return disciplina

# Atualizar o (PUT)
@router.put("/{id}", response_model=schemas.DisciplinaResponse)
def atualizar_disciplina(id: int, disciplina_update: schemas.DisciplinaCreate, db: Session = Depends(database.get_db)):
    db_disciplina = db.query(models.Disciplina).filter(models.Disciplina.id == id).first()
    if not db_disciplina:
        raise HTTPException(status_code=404, detail="Disciplina não encontrada")
    
    # Atualizar os campos
    db_disciplina.nome = disciplina_update.nome
    db_disciplina.codigo = disciplina_update.codigo
    db_disciplina.carga_horaria = disciplina_update.carga_horaria
    
    db.commit()
    db.refresh(db_disciplina)
    return db_disciplina

# Deletar
@router.delete("/{id}")
def deletar_disciplina(id: int, db: Session = Depends(database.get_db)):
    db_disciplina = db.query(models.Disciplina).filter(models.Disciplina.id == id).first()
    if not db_disciplina:
        raise HTTPException(status_code=404, detail="Disciplina não encontrada")
    
    db.delete(db_disciplina)
    db.commit()
    return {"message": "Disciplina excluída com sucesso"}
