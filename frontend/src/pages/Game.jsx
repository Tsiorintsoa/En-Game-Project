import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import NumberGrid from "../components/NumberGrid";
import ScoreCard from "../components/ScoreCard";
import ResultCard from "../components/ResultCard";

export default function Game() {
  const navigate = useNavigate();

  const [cases, setCases] = useState([]);
  const [selectedCase, setSelectedCase] = useState(null);
  const [score, setScore] = useState(0);
  const [scoreCard, setScoreCard] = useState(null);
  const [randDisplay, setRandDisplay] = useState(null); // suspense du random

  useEffect(() => {
    const generated = [];
    for (let i = 1; i <= 14; i++) {
      const points = Math.floor(Math.random() * 9) + 1;
      generated.push({ number: i, points });
    }
    setCases(generated);
  }, []);

  const handleTurn = () => {
    // Suspense : on fait "tourner" le chiffre quelques fois avant de montrer le résultat
    let count = 0;
    const interval = setInterval(() => {
      const temp = Math.floor(Math.random() * 14) + 1;
      setRandDisplay({ number: temp, action: Math.random() > 0.5 ? "Ajout" : "Enlever" });
      count++;
      if (count > 10) { // 10 itérations pour suspense
        clearInterval(interval);

        // Choix final
        const finalNumber = Math.floor(Math.random() * 14) + 1;
        const randCase = cases.find((c) => c.number === finalNumber);
        if (!randCase) return;

        const isAdd = Math.random() > 0.5;
        const change = isAdd ? randCase.points : -randCase.points;
        const newScore = score + change;

        setScore(newScore);
        setSelectedCase(finalNumber);

        setScoreCard({
          previousScore: score,
          change,
          newScore,
        });

        setRandDisplay({ number: finalNumber, action: isAdd ? "Ajout" : "Enlever" });
      }
    }, 100); // vitesse du suspense
  };

  const handleDone = () => {
    setScoreCard(null);
    setSelectedCase(null);
  };

  const handleQuit = () => navigate("/");

  const isVictory = score >= 100;
  const isGameOver = score <= -20;

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <span>Game Over: -20 pts</span>
        <span>Score: {score}</span>
        <span>Victory: 100 pts</span>
        <button style={styles.quitBtn} onClick={handleQuit}>Quitter</button>
      </header>

      <main style={styles.main}>
        <aside style={styles.left}>
          <NumberGrid cases={cases} selected={selectedCase} />
        </aside>

        <section style={styles.right}>
          <h2>Tourner</h2>
          <p style={styles.desc}>Cliquez pour générer un chiffre aléatoire et voir si vous gagnez ou perdez des points.</p>
          <div style={styles.randomBox}>
            {randDisplay ? (
              <>
                <h1>{randDisplay.number}</h1>
                <p>{randDisplay.action}</p>
              </>
            ) : (
              <p>Appuyez sur "Tourner" pour commencer</p>
            )}
            <button style={styles.turnBtn} onClick={handleTurn} disabled={isVictory || isGameOver}>
              Tourner
            </button>
          </div>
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
        <ResultCard type={isVictory ? "victory" : "gameover"} onClose={() => {
          setScore(0);
          setSelectedCase(null);
          setScoreCard(null);
        }} />
      )}
    </div>
  );
}

const styles = {
  container: { padding: "20px", minHeight: "100vh", backgroundColor: "#1a1a1a", color: "white" },
  header: {
    display: "flex",
    justifyContent: "space-evenly",
    alignItems: "center",
    fontSize: "18px",
    marginBottom: "20px",
    gap: "10px",
  },
  quitBtn: {
    padding: "6px 12px",
    background: "#ef4444",
    border: "none",
    borderRadius: "5px",
    color: "white",
    cursor: "pointer",
  },
  main: { display: "flex", gap: "40px", justifyContent: "center", alignItems: "center" },
  left: { flex: 1, display: "flex", justifyContent: "center", alignItems: "center" },
  right: { flex: 0.8, textAlign: "center" },
  desc: { marginBottom: "20px", color: "#cfcfcf" },
  randomBox: {
    border: "2px solid #2563eb",
    borderRadius: "12px",
    padding: "20px",
    minHeight: "200px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "10px",
  },
  turnBtn: {
    padding: "12px 24px",
    background: "#2563eb",
    border: "none",
    borderRadius: "8px",
    color: "white",
    cursor: "pointer",
  },
};
