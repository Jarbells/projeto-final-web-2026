from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from .. import database, models

router = APIRouter(prefix="/dashboard", tags=["dashboard"])

@router.get("/stats")
def get_dashboard_stats(db: Session = Depends(database.get_db)):
    return {
        "total_alunos": db.query(models.Aluno).count(),
        "total_professores": db.query(models.Professor).count(),
        "total_disciplinas": db.query(models.Disciplina).count(),
        "total_turmas": db.query(models.Turma).count(),
        "total_periodos": db.query(models.PeriodoLetivo).count()
    }
