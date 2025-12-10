export default function ScoreCard({ previousScore, change, newScore, onDone, theme = "light" }) {
  const isDark = theme === "dark";

  return (
    <div style={{ ...styles.overlay, backgroundColor: isDark ? "rgba(0,0,0,0.7)" : "rgba(255,255,255,0.5)" }}>
      <div style={{ ...styles.card, background: isDark ? "#333" : "white", color: isDark ? "white" : "black" }}>
        <h2>
          Score {change > 0 ? "ajout +" : "enlevé -"} {Math.abs(change)} pts
        </h2>
        <p>
          Avant : {previousScore} pts → Maintenant : {newScore} pts
        </p>
        <button style={styles.btn} onClick={onDone}>
          Done
        </button>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  card: {
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center",
    minWidth: "300px",
  },
  btn: {
    marginTop: "15px",
    padding: "10px 20px",
    border: "none",
    borderRadius: "5px",
    background: "#2563eb",
    color: "white",
    cursor: "pointer",
  },
};
