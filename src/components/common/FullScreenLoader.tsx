// components/full-screen-loader.tsx
import { Loader2 } from 'lucide-react';

export function FullScreenLoader() {
  return (
    <div
    data-theme="pink"
    role="status"
    className="flex min-h-dvh flex-col items-center justify-center gap-3 bg-background"
    >
      <Loader2 className="size-10 animate-spin text-primary motion-reduce:animate-none" />
      <p className="animate-pulse text-sm text-muted-foreground">Sebentar ya...</p>
    </div>
  );
}