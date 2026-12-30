import PageHeading from '../components/PageHeading';
import Pager from '../guide-fee/components/Pager';
import Pin from '../guide-fee/components/Pin';
import SheetCard from '../guide-fee/components/SheetCard';
import SheetTabs from '../guide-fee/components/SheetTabs';
import { COUNT, SHEETS } from '../guide-fee/sheets';
import { useSheetStack } from '../guide-fee/useSheetStack';

export default function GuideFeePage() {
  const {
    front, dx, dragging, showHint, width,
    stackRef, sheetRefs, pinRef,
    next, previous, goTo, onKeyDown,
    onPointerDown, onPointerMove, onPointerEnd,
  } = useSheetStack();

  return (
    <div className="-mx-4 overflow-x-clip px-4 md:-mx-16 md:px-16">
      <PageHeading title="[Guidelines FEE] BKK - INA by Ikigai">Mohon dibaca & diperhatikan sampai akhir agar tidak terjadi miskomunikasi</PageHeading>

      <SheetTabs active={SHEETS[front].tab} onSelect={goTo} />

      <p className={`mt-3 flex h-8 items-center justify-center gap-2 font-display text-base font-semibold text-pastel-pink-text transition-opacity duration-300 ${showHint ? 'opacity-100' : 'opacity-0'}`} aria-hidden={!showHint}>
        <svg className="w-5 h-5 fill-none stroke-current stroke-[2.4]" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 12H4M10 6l-6 6 6 6" /></svg>
        Silakan digeser
      </p>

      <div
        ref={stackRef}
        role="group"
        aria-roledescription="tumpukan kertas"
        aria-label="Panduan fee, pakai panah kiri dan kanan untuk ganti lembar"
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="focus-ring relative isolate mx-auto mt-6 grid w-full max-w-160 scroll-mt-32 rounded-xl px-1.5 md:px-0"
      >
        {SHEETS.map((sheet, i) => (
          <SheetCard
            key={sheet.id}
            ref={(el) => {
              sheetRefs.current[i] = el;
            }}
            sheet={sheet}
            index={i}
            front={front}
            dx={dx}
            dragging={dragging}
            width={width}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerEnd={onPointerEnd}
            onRestart={() => goTo(0)}
          />
        ))}
        <Pin ref={pinRef} />
      </div>

      <Pager current={front + 1} total={COUNT} onPrevious={previous} onNext={next} />
    </div>
  );
}
