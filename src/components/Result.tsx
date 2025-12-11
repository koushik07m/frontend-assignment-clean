

interface ResultProps {
  score: number;
  total: number;
  onRestart: () => void;
}

export default function Result({ score, total, onRestart }: ResultProps) {
  const percentage = Math.round((score / total) * 100);

  return (
    <div style={{ textAlign: "center" }}>
      {/* Top Note */}
      <div
        style={{
          color: "#4a6fa5",
          fontSize: "20px",
          fontWeight: 600,
          marginBottom: "20px",
        }}
      >
        Keep Learning!
      </div>

      {/* Title */}
      <h2
        style={{
          color: "#0c2a43",
          fontWeight: 700,
          marginBottom: "10px",
          fontSize: "32px",
        }}
      >
        Your Final score is
      </h2>

      {/* Score */}
      <div
        style={{
          fontSize: "120px",
          fontWeight: 800,
          background: "linear-gradient(90deg,#00aaff,#7b61ff)",
          WebkitBackgroundClip: "text",
          color: "transparent",
          textShadow: "0 4px 30px rgba(0,0,0,0.12)",
          marginBottom: "20px",
        }}
      >
        {percentage}%
      </div>

      {/* Restart Button */}
      <button
        onClick={onRestart}
        className="small-btn"
        style={{
          background: "linear-gradient(90deg,#00aaff,#7b61ff)",
          color: "white",
          border: "none",
          padding: "12px 28px",
          borderRadius: "12px",
          fontSize: "18px",
          cursor: "pointer",
          boxShadow: "0 8px 16px rgba(0,0,0,0.15)",
        }}
      >
        Start Again
      </button>
    </div>
  );
}
