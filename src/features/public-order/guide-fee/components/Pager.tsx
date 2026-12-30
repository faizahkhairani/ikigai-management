interface Props {
  current: number;
  total: number;
  onPrevious: () => void;
  onNext: () => void;
}

function Chevron({ d }: { d: string }) {
  return (
    <svg className="w-5 fill-none stroke-current stroke-[2.6]" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export default function Pager({ current, total, onPrevious, onNext }: Props) {
  return (
    <div className="mt-9 flex items-center justify-center gap-5">
      <button type="button" aria-label="Lembar sebelumnya" onClick={onPrevious} className="arrow-btn">
        <Chevron d="m15 5-7 7 7 7" />
      </button>
      <p role="status" className="min-w-24 text-center font-display text-base font-semibold text-slate-800 tabular-nums">
        <span className="sr-only">Lembar </span>
        {current} <span className="text-slate-600">/ {total}</span>
      </p>
      <button type="button" aria-label="Lembar berikutnya" onClick={onNext} className="arrow-btn">
        <Chevron d="m9 5 7 7-7 7" />
      </button>
    </div>
  );
}
