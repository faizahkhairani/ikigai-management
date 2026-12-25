import { useState } from 'react';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

type Props = {
  value: string; // pencarian yang sedang diterapkan
  onApply: (search: string) => void;
};

const CustomerSearchBar = ({ value, onApply }: Props) => {
  // draft = yang lagi diketik, belum memicu API
  const [draft, setDraft] = useState(value);
  const isDirty = draft.trim() !== value;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Enter juga masuk ke sini
    onApply(draft.trim());
  };

  const handleReset = () => {
    setDraft('');
    onApply('');
  };

  return (
    <form className="flex gap-3 items-center" onSubmit={handleSubmit}>
      {/* Ukuran dan gaya input disamakan dengan OrderFilterBar */}
      <div className="relative max-w-xs flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
        <Input
          className="h-9 w-full rounded-md border-slate-200 bg-white pl-9 text-sm shadow-sm placeholder:text-slate-400 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
          placeholder="Cari nama, identifier, atau no WA"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
        />
      </div>

      <div className="flex items-center gap-2">
        <Button type="submit" size="lg" className="rounded-md px-4" disabled={!isDirty}>
          Cari
        </Button>
        {(value || draft) && (
          <Button type="button" variant="ghost" size="lg" onClick={handleReset}>
            Reset
          </Button>
        )}
      </div>
    </form>
  );
};

export default CustomerSearchBar;