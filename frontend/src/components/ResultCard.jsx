import { useNavigate } from "react-router-dom";

export default function ResultCard({ type, onClose }) {
  const navigate = useNavigate();
  
  const handleOk = () => {
    if (onClose) onClose();
    navigate("/");
  };

  const bgColor = type === "victory" ? "#22c55e" : "#ef4444";
  const textColor = "#fff";

  return (
    <div style={overlayStyle}>
      <div style={{ ...cardStyle, backgroundColor: bgColor, color: textColor }}>
        <h2>{type === "victory" ? "🎉 Victoire !" : "💀 Game Over !"}</h2>
        <p style={styles.message}>
          {type === "victory" 
            ? "Félicitations ! Vous avez atteint 100 points !" 
            : "Dommage... Vous êtes tombé à -20 points !"}
        </p>
        <button style={styles.button} onClick={handleOk}>
          OK
        </button>
      </div>
    </div>
  );
}

const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0, 0, 0, 0.7)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000,
};

const cardStyle = {
  padding: "40px",
  borderRadius: "12px",
  textAlign: "center",
  minWidth: "350px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
};

const styles = {
  message: {
    margin: "20px 0",
    fontSize: "18px",
    color: "#fff",
  },
  button: {
    padding: "12px 30px",
    background: "#fff",
    border: "none",
    borderRadius: "8px",
    color: "#2563eb",
    fontSize: "16px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
