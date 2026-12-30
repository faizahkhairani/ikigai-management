import type { PointerEvent, Ref } from 'react';
import { draggedPose, pose, returningPose, wrap } from '../motion';
import { COUNT, LAST } from '../sheets';
import type { Sheet } from '../sheets';

interface Props {
  ref: Ref<HTMLElement>;
  sheet: Sheet;
  index: number;
  front: number;
  dx: number;
  dragging: boolean;
  width: number;
  onPointerDown: (e: PointerEvent<HTMLElement>) => void;
  onPointerMove: (e: PointerEvent<HTMLElement>) => void;
  onPointerEnd: (e: PointerEvent<HTMLElement>, cancelled?: boolean) => void;
  onRestart: () => void;
}

export default function SheetCard({ ref, sheet, index, front, dx, dragging, width, onPointerDown, onPointerMove, onPointerEnd, onRestart }: Props) {
  const layer = wrap(index - front);
  const isFront = layer === 0;
  const isReturning = dx > 0 && layer === LAST;
  // Tulisan di lapis belakang disembunyikan, supaya yang ngintip cuma kertasnya.
  const isBlank = layer > 1 && !isReturning;
  const isMoving = dragging && (isReturning || (isFront && dx < 0));
  const transform = isReturning ? returningPose(dx, width) : isFront && dx < 0 ? draggedPose(dx) : pose(layer);

  return (
    <article
      ref={ref}
      aria-hidden={!isFront}
      aria-labelledby={`fee-${sheet.id}`}
      onPointerDown={isFront ? onPointerDown : undefined}
      onPointerMove={isFront ? onPointerMove : undefined}
      onPointerUp={isFront ? onPointerEnd : undefined}
      onPointerCancel={isFront ? (e) => onPointerEnd(e, true) : undefined}
      className={`sheet-card ${sheet.color}`}
      data-front={isFront}
      data-dragging={dragging}
      data-blank={isBlank}
      data-moving={isMoving}
      style={{ transform, zIndex: isReturning ? COUNT + 1 : COUNT - layer, opacity: isReturning ? Math.min(1, dx / 40) : 1 }}
    >
      <header className="flex items-start gap-3">
        <span className="mt-0.5 grid h-8 min-w-10 place-items-center rounded-lg bg-pastel-pink-text px-2 font-display text-base font-semibold text-white">{sheet.no}</span>
        <div className="min-w-0 flex-1">
          <h2 id={`fee-${sheet.id}`} className="font-display text-[22px] leading-tight font-semibold text-slate-900 uppercase md:text-[26px]">{sheet.title}</h2>
          <p className="mt-1 text-slate-600">{sheet.intro}</p>
        </div>
        {sheet.part && <span className="mt-1.5 shrink-0 text-[13px] font-bold text-slate-600">{sheet.part}</span>}
      </header>

      <div className="mt-5 grid gap-4 text-slate-700">{sheet.body}</div>

      {index === LAST && (
        <div className="mt-auto flex flex-col items-center gap-6 pt-8">
          <p className="read-stamp">Udah dibaca semua ✓</p>
          <button type="button" tabIndex={isFront ? 0 : -1} onClick={onRestart} className="focus-ring min-h-12 cursor-pointer rounded-full bg-pastel-pink-text px-7 font-display text-[15px] font-semibold text-white shadow-[0_4px_0_#f8c8de] hover:bg-pink-700">
            Baca lagi
          </button>
        </div>
      )}
    </article>
  );
}
