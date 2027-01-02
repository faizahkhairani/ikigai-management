import { useState } from "react";
import type { RowSelectionState } from "@tanstack/react-table";
import { useBatches } from "@/features/batch/hooks/useBatch";
import OrderBulkActionBar from "../components/OrderBulkActionBar";
import OrderFilterBar from "../components/OrderFilterBar";
import OrderTable from "../components/OrderTable";
import { useBulkOrderActions } from "../hooks/useBulkOrderActions";
import { useOrders } from "../hooks/useOrders";
import type { OrderFilters, OrderStatus, PaymentStatus } from "../types";
import PageHeader from "@/components/common/PageHeader";
import { notifyBulkResult } from "../utils/notifyBulkResult";
import { toast } from "@/components/ui/toast";
import ExportOrdersDialog from "../components/ExportOrdersDialog";
import { useAuthStore } from "@/features/auth/store";
import OpenOrderDialog from "../components/OpenOrderDialog";
import { useCreateOrder } from "../hooks/useCreateOrder";
import OrderDetailDialog from "../components/OrderDetailDialog";
import TablePagination from "@/components/common/TablePagination";
import { useSearchParams } from "react-router-dom";
import { readFiltersFromUrl } from "../utils/readFiltersFromUrl";
import { useEffect } from "react";

const PAGE_SIZE_OPTIONS = [10, 20, 50];
const DEFAULT_PAGE_SIZE = 20;

const OrderPage = () => {
  // state untuk search
  const [searchParams] = useSearchParams();
  // state untuk nampung filter
  const [filters, setFilters] = useState<OrderFilters>(() =>
    readFiltersFromUrl(searchParams)
  );
  // state untuk nampung kolom yang dipilih tabel
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  // state buat halaman
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  // state buat nampung data order yg di klik untuk dibuka detailnya
  const [detailOrderId, setDetailOrderId] = useState<string | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const { batches } = useBatches();
  const { orders, pagination, isLoading, isFetching, error } = useOrders(
    filters,
    page,
    pageSize
  );
  const { bulkStatus, bulkPayment } = useBulkOrderActions();
  const createOrder = useCreateOrder();
  // Panel ini cuma bisa diakses akun admin (dicek juga di server), tombol muncul kalau profil admin ada
  const isAdmin = useAuthStore((state) => state.profile !== null);

  // Cuma order yang lagi tampil yang dihitung, id "sisa" dari filter lama diabaikan
  const selectedIds = orders
    .filter((order) => rowSelection[order.id])
    .map((order) => order.id);

  // Hasil filter bisa menyusut (misal setelah bulk update). Kalau halaman sekarang
  // jadi melebihi total halaman, mundur ke halaman terakhir.
  useEffect(() => {
    if (pagination && page > pagination.totalPages) {
      setPage(pagination.totalPages);
      setRowSelection({});
    }
  }, [pagination, page]);

  const handleApplyFilters = (next: OrderFilters) => {
    setFilters(next);
    setRowSelection({}); // filter berubah, pilihan lama jangan kebawa
  };

  const handleOpenDetail = (id: string) => {
    setDetailOrderId(id);
    setIsDetailOpen(true);
  };

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    setRowSelection({}); // aksi massal cuma berlaku untuk baris di halaman yang tampil
  };

  const handlePageSizeChange = (nextSize: number) => {
    setPageSize(nextSize);
    setPage(1);
    setRowSelection({});
  };

  const handleBulkStatus = (status: OrderStatus) =>
    bulkStatus.mutate(
      { orderIds: selectedIds, status },
      {
        onSuccess: (result) => {
          notifyBulkResult(result, orders, "diubah statusnya");
          setRowSelection({});
        },
        onError: (err: any) =>
          toast.add({
            type: "error",
            description: err.response?.data?.error ?? "Gagal mengubah status",
            priority: "high",
          }),
      }
    );

  const handleBulkPayment = (paymentStatus: PaymentStatus) =>
    bulkPayment.mutate(
      { orderIds: selectedIds, paymentStatus },
      {
        onSuccess: (result) => {
          notifyBulkResult(result, orders, "diubah status pembayarannya");
          setRowSelection({});
        },
        onError: (err: any) =>
          toast.add({
            type: "error",
            description:
              err.response?.data?.error ?? "Gagal mengubah pembayaran",
            priority: "high",
          }),
      }
    );

  if (error) return <p className="text-destructive">Gagal memuat order.</p>;

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <PageHeader
          title="Orders"
          description="Informasi dan pengelolaan pesanan barang."
          className="mb-0!"
        />

        <div className="flex shrink-0 items-center gap-2">
          {isAdmin && <ExportOrdersDialog />}

          <OpenOrderDialog
            batches={batches}
            onSubmit={createOrder.mutateAsync}
          />
        </div>
      </div>

      <OrderFilterBar
        filters={filters}
        batches={batches}
        onApply={handleApplyFilters}
      />

      {selectedIds.length > 0 && (
        <OrderBulkActionBar
          selectedCount={selectedIds.length}
          isPending={bulkStatus.isPending || bulkPayment.isPending}
          onChangeStatus={handleBulkStatus}
          onChangePayment={handleBulkPayment}
          onClear={() => setRowSelection({})}
        />
      )}

      <OrderTable
        orders={orders}
        isLoading={isLoading || isFetching}
        rowSelection={rowSelection}
        onRowSelectionChange={setRowSelection}
        onRowClick={handleOpenDetail}
      />

      <TablePagination
        pagination={pagination}
        isFetching={isFetching}
        itemLabel="order"
        pageSizeOptions={PAGE_SIZE_OPTIONS}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
      />
      <OrderDetailDialog
        orderId={detailOrderId}
        open={isDetailOpen}
        onOpenChange={setIsDetailOpen}
        onSuccess={() => setIsDetailOpen(false)}
      />
    </div>
  );
};

export default OrderPage;
