// components/section-card.tsx
import type { ReactNode } from 'react';
import {
  Card, CardContent, CardDescription, CardHeader, CardTitle,
} from '@/components/ui/card';
import { cn } from 'cn';

type SectionCardProps = {
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode; // isi sebelah kanan header
  contentClassName?: string;
  children: ReactNode;
};

export function SectionCard({
  title, description, action, contentClassName, children,
}: SectionCardProps) {
  return (
    <Card className="min-w-0 gap-0 rounded-2xl border-slate-200 bg-white py-0">
      <CardHeader className="flex flex-row items-start justify-between gap-4 px-4 py-4 sm:px-5">
        <div className="min-w-0 space-y-1">
          <CardTitle className="flex items-center gap-2 text-lg font-bold">
            {title}
          </CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </CardHeader>

      <CardContent className="px-3 pb-3">
        <div className={cn('overflow-hidden rounded-xl border border-slate-200 p-3 shadow-xs', contentClassName)}>
          {children}
        </div>
      </CardContent>
    </Card>
  );
}