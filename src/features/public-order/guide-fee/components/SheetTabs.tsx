import { useEffect, useRef } from 'react';
import { reducedMotion } from '../motion';
import { TABS } from '../sheets';

export default function SheetTabs({ active, onSelect }: { active: string; onSelect: (index: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);

  // Tab aktif selalu kelihatan di layar kecil.
  useEffect(() => {
    const row = ref.current;
    const tab = row?.querySelector<HTMLElement>('[aria-current="true"]');
    if (row && tab) row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: reducedMotion() ? 'auto' : 'smooth' });
  }, [active]);

  return (
    <div ref={ref} role="group" aria-label="Lompat ke section" className="sheet-tabs">
      {TABS.map((tab) => (
        <button key={tab.label} type="button" className="sheet-tab" aria-current={tab.label === active} onClick={() => onSelect(tab.index)}>
          {tab.label}
        </button>
      ))}
    </div>
  );
}
