from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from models import Base, User, GameHistory
from database import SessionLocal, engine
from pydantic import BaseModel
from typing import List

Base.metadata.create_all(bind=engine)

app = FastAPI(title="En-Game Backend")

class UserCreate(BaseModel):
    name: str

class UserOut(BaseModel):
    id: int
    name: str
    class Config:
        orm_mode = True

class GameHistoryCreate(BaseModel):
    user_id: int
    score: int

class GameHistoryOut(BaseModel):
    user_id: int
    score: int
    played_at: str
    class Config:
        orm_mode = True

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/users/", response_model=UserOut)
def create_user(user: UserCreate, db: Session = Depends(get_db)):
    db_user = db.query(User).filter(User.name == user.name).first()
    if db_user:
        return db_user
    db_user = User(name=user.name)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

@app.post("/history/", response_model=GameHistoryOut)
def add_game(history: GameHistoryCreate, db: Session = Depends(get_db)):
    db_history = GameHistory(user_id=history.user_id, score=history.score)
    db.add(db_history)
    db.commit()
    db.refresh(db_history)
    return db_history

@app.get("/history/{user_id}", response_model=List[GameHistoryOut])
def get_history(user_id: int, db: Session = Depends(get_db)):
    return db.query(GameHistory).filter(GameHistory.user_id == user_id).all()
