from fastapi import APIRouter, HTTPException
from .models import Case
from .database import SessionLocal

router = APIRouter()

@router.get("/cases")
def get_cases():
    db = SessionLocal()
    cases = db.query(Case).all()
    db.close()
    return cases

@router.get("/cases/{numero}")
def get_case(numero: int):
    db = SessionLocal()
    case = db.query(Case).filter(Case.numero == numero).first()
    db.close()
    if not case:
        raise HTTPException(status_code=404, detail="Case non trouvée")
    return case
