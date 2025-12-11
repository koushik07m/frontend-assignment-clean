// src/components/InstructionsModal.tsx


export default function InstructionsModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.35)",
        backdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "600px",
          maxWidth: "90%",
          background: "white",
          borderRadius: "18px",
          padding: "28px 32px",
          boxShadow: "0 18px 40px rgba(0,0,0,0.12)",
          position: "relative",
          animation: "fadeIn 0.25s ease-out",
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 14,
            right: 14,
            background: "transparent",
            border: "none",
            fontSize: "22px",
            cursor: "pointer",
            color: "#333",
          }}
        >
          ×
        </button>

        <h2 style={{ marginBottom: "16px", fontSize: "24px", fontWeight: 700 }}>
          Quiz Instructions
        </h2>

        <p style={{ color: "#666", marginBottom: "18px" }}>
          Welcome — read these quick points before starting the quiz.
        </p>

        <div style={{ lineHeight: "1.7", fontSize: "16px", color: "#222" }}>
          <p>
            <strong>Questions:</strong> Multiple choice — choose one answer per
            question.
          </p>
          <p>
            <strong>Navigation:</strong> Use <b>Prev</b> / <b>Next</b> buttons.
            Answers auto-save.
          </p>
          <p>
            <strong>Submit:</strong> Only available on the last question. After
            submitting, your score appears.
          </p>
          <p>
            <strong>Keyboard:</strong> Press <b>1–4</b> to choose options.
            Press <b>Esc</b> to close instructions.
          </p>
          <p>
            <strong>Accessibility:</strong> All buttons are focusable and screen
            reader friendly.
          </p>
        </div>

        <div style={{ marginTop: "24px", textAlign: "right" }}>
          <button
            onClick={onClose}
            style={{
              padding: "10px 20px",
              background: "#0aa1ff",
              color: "white",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontSize: "15px",
            }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
