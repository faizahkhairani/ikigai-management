import { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { toast } from '@/components/ui/toast';
import { useExportOrders } from '../hooks/useExportOrders';

const ExportOrdersDialog = () => {
  const [open, setOpen] = useState(false);
  const exportOrders = useExportOrders();

  const handleExport = () =>
    exportOrders.mutate(undefined, {
      onSuccess: () => setOpen(false),
      onError: () =>
        toast.add({
          type: 'error',
          description: 'Gagal export data order',
          priority: 'high',
        }),
    });

  return (
    <>
      <Button
        variant="white"
        className="text-sm py-5"
        onClick={() => setOpen(true)}
        disabled={exportOrders.isPending}
      >
        {exportOrders.isPending ? 'Mengekspor...' : 'Export Excel'}
        {exportOrders.isPending ? <Loader2 className="animate-spin" /> : <Download />}
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Export data order?</DialogTitle>
            <DialogDescription>
              Semua order dari semua batch akan diunduh sebagai file Excel (.xlsx). Filter yang
              sedang aktif tidak berpengaruh.
            </DialogDescription>
          </DialogHeader>

          <div className="flex justify-end gap-2">
            <Button
              variant="ghost"
              disabled={exportOrders.isPending}
              onClick={() => setOpen(false)}
            >
              Batal
            </Button>
            <Button disabled={exportOrders.isPending} onClick={handleExport}>
              {exportOrders.isPending ? 'Mengekspor...' : 'Export'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ExportOrdersDialog;
