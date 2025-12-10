import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>En-Game</h1>

      <div style={styles.card}>
        <p style={styles.welcome}>Bienvenue dans En-Game !</p>
        <p style={styles.desc}>Testez votre chance et accumulez des points en tournant le chiffre aléatoire.</p>

        <button style={styles.btn} onClick={() => navigate("/game")}>
          Commencer à jouer
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "30px",
    backgroundColor: "#1a1a1a",
    color: "white",
  },
  title: {
    fontSize: "4em",
    margin: 0,
  },
  card: {
    borderRadius: "12px",
    padding: "30px",
    backgroundColor: "#242424",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "15px",
    maxWidth: "400px",
    textAlign: "center",
  },
  welcome: {
    fontSize: "1.5em",
    fontWeight: "bold",
  },
  desc: {
    fontSize: "1em",
    color: "#cfcfcf",
  },
  btn: {
    marginTop: "15px",
    padding: "12px 25px",
    background: "#2563eb",
    border: "none",
    borderRadius: "8px",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
  },
};
