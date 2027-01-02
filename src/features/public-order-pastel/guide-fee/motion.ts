import { COUNT } from './sheets';

/** Kemiringan tiap lapis: depan lurus, belakangnya selang-seling. */
const TILT = [0, -2.4, 2.1, -1.3, 1.1];
export const THROWN = 'translateX(-118%) rotate(-12deg)';

export const wrap = (i: number) => (i + COUNT) % COUNT;
export const pose = (layer: number) => `translateX(0px) rotate(${TILT[layer % TILT.length]}deg)`;
export const draggedPose = (distance: number) => `translateX(${distance}px) rotate(${distance * 0.03}deg)`;
export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Lembar sebelumnya masuk dari kiri mengikuti jari (geser kanan). */
export function returningPose(distance: number, width: number) {
  const p = Math.min(1, distance / (width * 0.9));
  return `translateX(${-118 * (1 - p)}%) rotate(${-12 * (1 - p)}deg)`;
}

export function play(el: Element | null, frames: Keyframe[], options: KeyframeAnimationOptions) {
  if (!el || reducedMotion()) return null;
  const animation = el.animate(frames, options);
  const done = animation.finished.then(() => undefined, () => undefined);
  return { animation, done };
}
