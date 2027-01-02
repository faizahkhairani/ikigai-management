import { useState } from 'react';
import { LoaderCircle, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { IDENTIFIER_LABEL, normalizeIdentifier } from '@/lib/customer';
import type { TrackSearchQuery } from '../../order-form/types';
import { cn } from "cn";

export type TrackSearchMode = 'resi' | 'phone' | 'identifier';

// tab = teks pendek di tombol pilihan, label = teks di atas input
const MODE_CONFIG: Record<
  TrackSearchMode,
  { tab: string; label: string; placeholder: string; inputMode: 'text' | 'tel' }
> = {
  resi: { tab: 'No resi', label: 'Nomor Resi', placeholder: 'Masukkan nomor resi paketmu', inputMode: 'text' },
  phone: { tab: 'No WA', label: 'Nomor WhatsApp', placeholder: 'Contoh: 08123456789', inputMode: 'tel' },
  identifier: {
    tab: 'Username',
    label: IDENTIFIER_LABEL,
    placeholder: 'Contoh: adhya0160',
    inputMode: 'text',
  },
};

type Props = {
  initialMode: TrackSearchMode;
  initialValue: string;
  isSearching: boolean;
  onSearch: (query: TrackSearchQuery) => void;
};

const TrackSearchForm = ({ initialMode, initialValue, isSearching, onSearch }: Props) => {
  const [mode, setMode] = useState(initialMode)
  const [value, setValue] = useState(initialValue);
  const [error, setError] = useState<string | null>(null);

  const config = MODE_CONFIG[mode];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSearching) return;
    const trimmed = mode === 'identifier' ? normalizeIdentifier(value) : value.trim();
    if (!trimmed) {
      setError(`${config.label} wajib diisi`);
      return;
    }
    setError(null);
    onSearch({ [mode]: trimmed } as TrackSearchQuery);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid grid-cols-3 gap-1 rounded-full bg-ik-sky p-1">
        {(Object.keys(MODE_CONFIG) as TrackSearchMode[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => {
              setMode(key);
              setError(null);
            }}
            className={cn(
              "focus-ring min-h-11 cursor-pointer rounded-full px-2 font-ik-title text-base transition-all sm:text-lg",
              mode === key
                ? "bg-white text-ik-rose"
                : "text-ik-mut hover:text-ik-ink"
            )}
          >
            {MODE_CONFIG[key].tab}
          </button>
        ))}
      </div>
      <Field data-invalid={!!error} className="gap-2">
        <FieldLabel htmlFor="track-query" className="font-bold text-ik-ink">
          {config.label}
        </FieldLabel>

        <div className="flex flex-col gap-2 sm:flex-row">
          <Input
            id="track-query"
            inputMode={config.inputMode}
            autoCapitalize="none"
            placeholder={config.placeholder}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            aria-invalid={!!error}
            className="ik-input"
          />

          <Button
            type="submit"
            variant="pink"
            disabled={isSearching}
            className="ik-btn h-12 w-full shrink-0 px-6 text-base sm:w-auto"
          >
            {isSearching ? (
              <LoaderCircle className="mr-2 size-4 animate-spin" aria-hidden />
            ) : (
              <Search className="mr-2 size-4" aria-hidden />
            )}
            {isSearching ? 'Mencari...' : 'Cari order'}
          </Button>
        </div>

        {error && <FieldError>{error}</FieldError>}
      </Field>
    </form>
  );
};

export default TrackSearchForm;