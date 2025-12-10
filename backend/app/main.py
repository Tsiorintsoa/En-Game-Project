from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import random

app = FastAPI(title="En-Game API", version="1.0.0")

# Configuration CORS pour permettre les requêtes du frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Modèle pour une case
class Case(BaseModel):
    number: int
    points: int

class GameState(BaseModel):
    score: int = 0
    cases: List[Case] = []
    game_over: bool = False
    victory: bool = False

@app.get("/")
def read_root():
    return {"message": "En-Game API is running!", "status": "healthy"}

@app.get("/health")
def health_check():
    return {"status": "ok"}

@app.get("/api/game/init")
def initialize_game():
    """Initialise un nouveau jeu avec 14 cases aléatoires"""
    cases = []
    for i in range(1, 15):
        points = random.randint(1, 9)
        cases.append({"number": i, "points": points})
    
    return {
        "cases": cases,
        "score": 0,
        "game_over_threshold": -20,
        "victory_threshold": 100
    }

@app.post("/api/game/turn")
def play_turn(current_score: int, current_cases: List[Case]):
    """Effectue un tour de jeu"""
    # Générer un nombre aléatoire 1-14
    random_case = random.randint(1, 14)
    
    # Déterminer si ajout ou soustraction
    is_addition = random.choice([True, False])
    
    # Trouver les points de la case
    case_data = next((c for c in current_cases if c["number"] == random_case), None)
    points = case_data["points"] if case_data else 0
    
    # Calculer le nouveau score
    points_change = points if is_addition else -points
    new_score = current_score + points_change
    
    # Vérifier les conditions de fin
    game_over = new_score <= -20
    victory = new_score >= 100
    
    return {
        "random_case": random_case,
        "points_change": points_change,
        "new_score": new_score,
        "is_addition": is_addition,
        "game_over": game_over,
        "victory": victory,
        "message": f"Case {random_case}: {'+' if is_addition else '-'}{points} points"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)