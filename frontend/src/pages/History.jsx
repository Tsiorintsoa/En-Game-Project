import { useEffect, useState } from "react";

export default function History({ userId }) {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:8000/history/${userId}`)
      .then((res) => res.json())
      .then((data) => setHistory(data));
  }, [userId]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Historique du joueur {userId}</h1>
      <ul>
        {history.map((h) => (
          <li key={h.played_at}>
            {new Date(h.played_at).toLocaleString()} — Score : {h.score}
          </li>
        ))}
      </ul>
    </div>
  );
}
