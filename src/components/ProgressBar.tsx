
export default function ProgressBar({ current, total }: { current:number; total:number; }) {
  const pct = Math.round((current/total)*100);
  return (
    <div className="w-full">
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${pct}%` }} aria-hidden="true" />
      </div>
      <div className="text-xs text-slate-500 mt-2">{current} / {total}</div>
    </div>
  );
}
