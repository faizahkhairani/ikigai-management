import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { flushSync } from 'react-dom';
import { draggedPose, play, pose, reducedMotion, returningPose, THROWN, wrap } from './motion';
import { LAST } from './sheets';

interface DragStart {
  id: number;
  x: number;
  y: number;
  lastX: number;
  lastTime: number;
  speed: number;
  locked: boolean;
}

export function useSheetStack() {
  const [front, setFront] = useState(0);
  const [dx, setDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const [width, setWidth] = useState(360);

  const stackRef = useRef<HTMLDivElement>(null);
  const sheetRefs = useRef<(HTMLElement | null)[]>([]);
  const pinRef = useRef<SVGSVGElement>(null);
  const start = useRef<DragStart | null>(null);
  const busy = useRef(false);

  // Pertama dibuka: lembar depan goyang sekali.
  useEffect(() => {
    const shake = play(
      sheetRefs.current[0],
      [{ transform: pose(0) }, { transform: 'translateX(-34px) rotate(-2.5deg)' }, { transform: 'translateX(12px) rotate(1deg)' }, { transform: pose(0) }],
      { duration: 900, delay: 500, easing: 'ease-in-out' },
    );
    return () => shake?.animation.cancel();
  }, []);

  /** Lebar kertas, dipakai untuk mengukur jauhnya geseran. */
  const paperWidth = () => stackRef.current?.offsetWidth ?? 360;

  function pokePin() {
    play(
      pinRef.current,
      [
        { transform: 'translateY(0) rotate(0deg)' },
        { transform: 'translateY(-26px) rotate(10deg)', offset: 0.35 },
        { transform: 'translateY(-26px) rotate(10deg)', offset: 0.55 },
        { transform: 'translateY(3px) scaleY(0.88)', offset: 0.8 },
        { transform: 'translateY(0) rotate(0deg)' },
      ],
      { duration: 560, easing: 'ease-out' },
    );
  }

  /** Kalau lagi di bagian bawah kertas, balik ke judul lembar yang baru. */
  function showTop() {
    const el = stackRef.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start', behavior: reducedMotion() ? 'auto' : 'smooth' });
  }

  function show(target: number) {
    flushSync(() => {
      setFront(target);
      setDx(0);
      setDragging(false);
    });
  }

  /** Lempar lembar depan ke samping, lalu selipkan ke belakang. */
  async function throwAway(target: number, from = pose(0)) {
    if (busy.current) return;
    busy.current = true;
    setShowHint(false);
    pokePin();
    const paper = sheetRefs.current[front];
    const out = play(paper, [{ transform: from }, { transform: THROWN }], { duration: 260, easing: 'ease-in', fill: 'forwards' });
    await out?.done;
    show(target);
    play(paper, [{ transform: THROWN }, { transform: pose(wrap(front - target)) }], { duration: 340, easing: 'ease-out' });
    out?.animation.cancel();
    busy.current = false;
    showTop();
  }

  /** Ambil lembar dari tumpukan, lalu taruh lagi di depan. */
  async function bringBack(target: number, from?: string) {
    if (busy.current) return;
    busy.current = true;
    setShowHint(false);
    pokePin();
    const paper = sheetRefs.current[target];
    const out = from ? null : play(paper, [{ transform: pose(wrap(target - front)) }, { transform: THROWN }], { duration: 220, easing: 'ease-in', fill: 'forwards' });
    await out?.done;
    show(target);
    const back = play(paper, [{ transform: from ?? THROWN }, { transform: pose(0) }], { duration: 320, easing: 'ease-out' });
    out?.animation.cancel();
    await back?.done;
    busy.current = false;
    showTop();
  }

  const next = () => void throwAway(wrap(front + 1));
  const previous = () => void bringBack(wrap(front - 1));

  function goTo(target: number) {
    if (target === front) return;
    void (target > front ? throwAway(target) : bringBack(target));
  }

  function onPointerDown(e: PointerEvent<HTMLElement>) {
    if (busy.current || start.current || (e.pointerType === 'mouse' && e.button !== 0)) return;
    start.current = { id: e.pointerId, x: e.clientX, y: e.clientY, lastX: e.clientX, lastTime: e.timeStamp, speed: 0, locked: false };
  }

  function onPointerMove(e: PointerEvent<HTMLElement>) {
    const s = start.current;
    if (!s || s.id !== e.pointerId) return;
    const moveX = e.clientX - s.x;
    const moveY = e.clientY - s.y;
    if (!s.locked) {
      if (Math.abs(moveY) > 10 && Math.abs(moveY) > Math.abs(moveX)) {
        start.current = null; // scroll biasa, bukan geser kertas
        return;
      }
      if (Math.abs(moveX) < 8) return;
      s.locked = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      setWidth(paperWidth());
      setDragging(true);
    }
    const elapsed = e.timeStamp - s.lastTime;
    if (elapsed > 0) s.speed = (e.clientX - s.lastX) / elapsed;
    s.lastX = e.clientX;
    s.lastTime = e.timeStamp;
    setDx(moveX);
  }

  function onPointerEnd(e: PointerEvent<HTMLElement>, cancelled = false) {
    const s = start.current;
    if (!s || s.id !== e.pointerId) return;
    start.current = null;
    if (!s.locked) return;

    const distance = e.clientX - s.x;
    const flick = Math.abs(distance) > 30 && Math.abs(s.speed) > 0.5 && Math.sign(s.speed) === Math.sign(distance) && e.timeStamp - s.lastTime < 80;
    const far = Math.abs(distance) > Math.min(120, paperWidth() * 0.25);

    if (!cancelled && (flick || far)) {
      if (distance < 0) void throwAway(wrap(front + 1), draggedPose(distance));
      else void bringBack(wrap(front - 1), returningPose(distance, paperWidth()));
      return;
    }

    // Geseran pendek: balik ke posisi semula.
    if (dx > 0) {
      play(sheetRefs.current[wrap(front - 1)], [{ transform: returningPose(dx, paperWidth()), opacity: 1 }, { transform: THROWN, opacity: 0, offset: 0.5 }, { transform: pose(LAST), opacity: 1 }], { duration: 360, easing: 'ease-out' });
    }
    setDragging(false);
    setDx(0);
  }

  function onKeyDown(e: KeyboardEvent<HTMLElement>) {
    if (e.key === 'ArrowRight') next();
    else if (e.key === 'ArrowLeft') previous();
    else return;
    e.preventDefault();
  }

  return {
    front, dx, dragging, showHint, width,
    stackRef, sheetRefs, pinRef,
    next, previous, goTo, onKeyDown,
    onPointerDown, onPointerMove, onPointerEnd,
  };
}
