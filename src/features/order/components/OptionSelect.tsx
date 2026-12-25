import { useState } from 'react';
import { CheckIcon, PlusCircleIcon } from 'lucide-react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from 'cn';

type Props<T extends string> = {
  emptyLabel: string;
  value?: T;
  options: { value: T; label: string }[];
  onChange: (value?: T) => void;
  className?: string;
};

const OptionSelect = <T extends string>({
  emptyLabel,
  value,
  options,
  onChange,
  className,
}: Props<T>) => {
  const [open, setOpen] = useState(false);
  const current = options.find((option) => option.value === value);

  const select = (next?: T) => {
    onChange(next);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        className={cn(
          'flex h-9 w-fit max-w-full items-center gap-2 self-start rounded-md border border-dashed border-slate-300 bg-white px-3 text-sm text-black outline-none transition-colors',
          'hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-100 data-popup-open:border-blue-400',
          className
        )}
      >
        <PlusCircleIcon className="size-4 shrink-0 text-slate-500" />
        <span className="whitespace-nowrap font-medium">{emptyLabel}</span>
        {current && (
          <>
            <span className="h-4 w-px bg-slate-200" />
            <span className="truncate rounded bg-slate-100 px-1.5 py-0.5 text-xs">
              {current.label}
            </span>
          </>
        )}
      </PopoverTrigger>

      <PopoverContent align="start" className="w-48 gap-0 p-1">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={option.value === value}
            onClick={() =>
              select(option.value === value ? undefined : option.value)
            }
            className="flex w-full items-center justify-between gap-2 rounded-sm px-2 py-1.5 text-left text-sm hover:bg-slate-100"
          >
            {option.label}
            {option.value === value && <CheckIcon className="size-4" />}
          </button>
        ))}

        {current && (
          <button
            type="button"
            onClick={() => select(undefined)}
            className="mt-1 w-full border-t px-2 py-1.5 text-center text-sm hover:bg-slate-100"
          >
            Hapus filter
          </button>
        )}
      </PopoverContent>
    </Popover>
  );
};

export default OptionSelect;