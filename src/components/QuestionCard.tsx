// src/components/QuestionCard.tsx
export default function QuestionCard({
  q,
  selectedIndex,
  onSelect,
}: {
  q: { text: string; options: string[]; correctIndex?: number };
  selectedIndex: number | null;
  onSelect: (i: number) => void;
}) {
  return (
    <div className="options-wrapper">
      {q.options.map((opt: string, i: number) => {
        const isSelected = selectedIndex === i;

        return (
          <button
            key={i}
            onClick={() => onSelect(i)}
            className={`option-card ${isSelected ? "selected" : ""}`}
          >
            <span className="option-number">{i + 1}.</span>
            <span>{opt}</span>
          </button>
        );
      })}
    </div>
  );
}
