import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Home({ setUserId }) {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");

  const handleStart = async () => {
    if (!username) return alert("Entrez votre nom !");
    // Création ou récupération utilisateur
    const res = await fetch("http://localhost:8000/users/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: username }),
    });
    const user = await res.json();
    setUserId(user.id);
    navigate("/game");
  };

  return (
    <div style={styles.container}>
      <h1>En-Game</h1>
      <div style={styles.card}>
        <input
          type="text"
          placeholder="Entrez votre pseudo"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={styles.input}
        />
        <button style={styles.btn} onClick={handleStart}>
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
    gap: "20px",
  },
  card: {
    padding: "20px",
    borderRadius: "10px",
    background: "#1f2937",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  btn: {
    padding: "14px 30px",
    background: "#2563eb",
    border: "none",
    borderRadius: "8px",
    color: "white",
    fontSize: "18px",
    cursor: "pointer",
  },
};
