export default function NumberGrid({ cases, selected }) {
  return (
    <div style={styles.grid}>
      {cases.map((c) => (
        <div
          key={c.number}
          style={{
            ...styles.cell,
            background: selected === c.number ? "#2563eb" : "#e5e7eb",
            color: selected === c.number ? "white" : "black",
          }}
        >
          <strong> {c.number}</strong>
          <br />
          <span>{c.points} pts</span>
        </div>
      ))}
    </div>
  );
}

const styles = {
  grid: {
    width: "500px",
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "10px",
    justifyitems: "center",
    
  },
  cell: {
    padding: "15px",
    borderRadius: "8px",
    textAlign: "center",
    border: "1px solid #d1d5db",
  },
};
