// src/App.tsx
import { useEffect, useState } from "react";

import QuestionCard from "./components/QuestionCard";
import Result from "./components/Result";
import { QUESTIONS } from "./data/questions";
import InstructionsModal from "./components/InstructionsModal";
import "./index.css"; // ensure css imported (if required)

export default function App() {
  const total = QUESTIONS.length;
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(total).fill(null));
  const [submitted, setSubmitted] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);
  const [isSelecting, setIsSelecting] = useState(false); // optional to disable input during delay

  const currentQ = QUESTIONS[index];

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!started || submitted || isSelecting) return;
      const n = Number(e.key);
      if (n >= 1 && n <= 4) selectOption(n - 1);
      if (e.key === "Escape") setShowInstructions(false);
      if (e.key.toLowerCase() === "s") skip();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, submitted, index, answers, isSelecting]);

  function skip() {
    if (index < total - 1) {
      setIndex(index + 1);
    }
  }
  function startQuiz() {
    setStarted(true);
    setIndex(0);
    setAnswers(Array(total).fill(null));
    setSubmitted(false);
  }

  // selectOption: marks answer, shows selection, then auto-advances after short delay
  function selectOption(idx: number) {
    if (isSelecting) return; // prevent double clicks during delay
    const copy = [...answers];
    copy[index] = idx;
    setAnswers(copy);

    // if not last question, auto-advance with small delay so user sees selection
    if (index < total - 1) {
      setIsSelecting(true);
      setTimeout(() => {
        setIndex((prev) => prev + 1);
        setIsSelecting(false);
      }, 300); // 300ms delay — tweak if you want faster/slower
    } else {
      // last question selected — do nothing (user can press Submit)
      // If you want to auto-submit on last answer, uncomment:
      // setSubmitted(true);
    }
  }

  function next() {
    if (index < total - 1) setIndex(index + 1);
  }
  function prev() {
    if (index > 0) setIndex(index - 1);
  }
  function submit() {
    setSubmitted(true);
  }

  // NEW: goBack (Back to start). Has confirmation if any answers exist.
  function goBack() {
    const anyAnswered = answers.some((a) => a !== null);
    if (anyAnswered) {
      const ok = window.confirm("You have answered some questions. Going back will reset the quiz. Continue?");
      if (!ok) return;
    }
    // reset and return to start screen
    setStarted(false);
    setIndex(0);
    setAnswers(Array(total).fill(null));
    setSubmitted(false);
  }

  // START SCREEN
  if (!started) {
    return (
      <>
        <InstructionsModal open={showInstructions} onClose={() => setShowInstructions(false)} />

        <div className="start-root">
          <div className="start-card panel">
            <div className="start-header">
              <div className="brand">
                <div className="logo soft-glow">Q</div>
                <div>
                  <div className="title">Test Your Knowledge</div>
                  <div className="subtitle">Answer all questions to see your results</div>
                </div>
              </div>

              <div className="header-right">
                <div className="progress-number">{index + 1}/{total}</div>
              </div>
            </div>

            

            <div className="start-body">
              <h2 className="start-head">Ready to test your knowledge?</h2>
              <p className="start-desc">
                This short quiz has {total} questions. Click Start to begin — answers are saved as you go.
              </p>

              <div className="start-actions">
                <button onClick={startQuiz} className="btn primary-cta" aria-label="Start Quiz">
                  <span className="cta-left" />
                  Start Quiz
                  <span className="cta-right" />
                </button>

                <button onClick={() => setShowInstructions(true)} className="btn ghost-cta" aria-label="View Instructions">
                  View Instructions
                </button>
              </div>

              <div className="start-note">
                <small>Tip: Press <kbd>1</kbd>–<kbd>4</kbd> to answer quickly</small>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  // RESULT SCREEN
  if (submitted) {
    const score = QUESTIONS.reduce((acc, q, i) => (answers[i] === q.correctIndex ? acc + 1 : acc), 0);
    return (
      <>
        <InstructionsModal open={showInstructions} onClose={() => setShowInstructions(false)} />
        <div className="app-root">
          <div className="panel">
            <div style={{ padding: 48 }}>
              <Result score={score} total={total} onRestart={() => { setStarted(false); setSubmitted(false); }} />
            </div>
          </div>
        </div>
      </>
    );
  }

  // QUIZ SCREEN
  return (
    <>
      <InstructionsModal open={showInstructions} onClose={() => setShowInstructions(false)} />
      <div className="app-root">
        <div className="panel">
          <div className="panel-header">
            <div className="brand">
              <div className="logo">Q</div>
              <div>
                <div className="title">Test Your Knowledge</div>
                <div className="subtitle">Creative front-end assignment</div>
              </div>
            </div>

            {/* RIGHT SIDE: Back button + progress */}
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <button
                onClick={goBack}
                className="small-btn"
                style={{ background: "transparent", border: "1px solid rgba(12,34,56,0.06)" }}
                title="Back to start"
              >
                ← Back
              </button>

              <div className="text-sm text-slate-600">Progress: {index + 1}/{total}</div>
            </div>
          </div>

          <div className="progress-row">
            <div className="progress-track" aria-hidden>
              <div className="progress-fill" style={{ width: `${Math.round(((index + 1) / total) * 100)}%` }} />
            </div>
            <div className="progress-text">{index + 1}/{total}</div>
          </div>

          <div className="panel-body">
            {/* Question number */}
            <div className="q-head">{index + 1}. {currentQ.text}</div>

            <div className="q-card">
              <QuestionCard q={currentQ} selectedIndex={answers[index]} onSelect={selectOption} />
            </div>

            <div className="footer-row">
              <div className="nav-left">
                <button onClick={prev} className="small-btn" disabled={index === 0 || isSelecting}>← Prev</button>

                <button onClick={skip} className="small-btn" disabled={isSelecting}>Skip</button>

                <button onClick={next} className="small-btn" disabled={index === total - 1 || isSelecting}>Next →</button>
              </div>

              <div className="right-note">
                {index === total - 1 ? (
                  <button onClick={submit} className="small-btn" style={{ background: "linear-gradient(90deg,var(--accent),var(--accent2))", color: "#fff", border: "none" }}>Submit</button>
                ) : (
                  "Answer all then submit"
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
