import { useEffect, useState } from "react";
import NumberGrid from "../components/NumberGrid";
import ScoreCard from "../components/ScoreCard";
import ResultCard from "../components/ResultCard";

export default function Game({ userId }) {
  const [cases, setCases] = useState([]);
  const [selectedCase, setSelectedCase] = useState(null);
  const [score, setScore] = useState(0);
  const [scoreCard, setScoreCard] = useState(null);

  useEffect(() => {
    const generated = [];
    for (let i = 1; i <= 14; i++) {
      const randomPoints = Math.floor(Math.random() * 9) + 1;
      generated.push({ number: i, points: randomPoints });
    }
    setCases(generated);
  }, []);

  const handleTurn = () => {
    const randNumber = Math.floor(Math.random() * 14) + 1;
    const randCase = cases.find((c) => c.number === randNumber);
    if (!randCase) return;

    const isAdd = Math.random() > 0.5;
    const change = isAdd ? randCase.points : -randCase.points;
    const newScore = score + change;

    setScore(newScore);
    setSelectedCase(randNumber);
    setScoreCard({ previousScore: score, change, newScore });
  };

  const handleDone = () => {
    setScoreCard(null);
    setSelectedCase(null);
  };

  const saveScore = async (finalScore) => {
    if (!userId) return;
    await fetch("http://localhost:8000/history/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: userId, score: finalScore }),
    });
  };

  const isVictory = score >= 100;
  const isGameOver = score <= -20;

  return (
    <div style={{ padding: "20px" }}>
      <header style={styles.header}>
        <span>Game Over: -20 pts</span>
        <span>Score: {score}</span>
        <span>Victory: 100 pts</span>
      </header>

      <main style={styles.main}>
        <aside>
          <NumberGrid cases={cases} selected={selectedCase} />
        </aside>

        <section style={styles.randomArea}>
          <h1>TOURNER</h1>
          <button
            style={styles.turnBtn}
            onClick={handleTurn}
            disabled={isVictory || isGameOver}
          >
            TOURNER
          </button>
        </section>
      </main>

      {scoreCard && (
        <ScoreCard
          previousScore={scoreCard.previousScore}
          change={scoreCard.change}
          newScore={scoreCard.newScore}
          onDone={handleDone}
        />
      )}

      {(isVictory || isGameOver) && (
        <ResultCard
          type={isVictory ? "victory" : "gameover"}
          onClose={() => saveScore(score)}
        />
      )}
    </div>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "18px",
    marginBottom: "20px",
  },
  main: {
    display: "flex",
    gap: "40px",
  },
  randomArea: {
    flexGrow: 1,
    textAlign: "center",
  },
  turnBtn: {
    marginTop: "20px",
    padding: "12px 24px",
    background: "#2563eb",
    border: "none",
    borderRadius: "8px",
    color: "white",
    cursor: "pointer",
  },
};
