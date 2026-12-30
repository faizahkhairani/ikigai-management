import { useSearchParams } from 'react-router-dom';
import TrackSearchForm, { type TrackSearchMode } from '../tracking/components/TrackSearchForm';
import TrackSearchResults from '../tracking/components/TrackSearchResults';
import { useTrackSearch } from '../tracking/hooks/useTrackSearch';
import type { TrackSearchQuery } from '../order-form/types';
import PageHeading from '../components/PageHeading';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const PAGE_SIZE = 10;

const TrackSearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const pageParam = Number(searchParams.get('page'));
  const page = Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1;
  const batchId = searchParams.get('batchId') || undefined;
  const resi = searchParams.get('resi');
  const phone = searchParams.get('phone');

  const identifier = searchParams.get('identifier');
  const batchFilter = batchId ? { batchId } : {};

  let query: TrackSearchQuery | null = null;
  let mode: TrackSearchMode = 'resi';
  if (resi) {
    query = { resi, ...batchFilter };
  } else if (phone) {
    query = { phone, ...batchFilter };
    mode = 'phone';
  } else if (identifier) {
    query = { identifier, ...batchFilter };
    mode = 'identifier';
  }

  const {
    orders,
    batches,
    pagination,
    isLoading,
    isFetching,
    error,
  } = useTrackSearch(query, page, PAGE_SIZE);
  const batchOptions = [
    { value: 'all', label: 'Semua batch' },
    ...(batchId && !batches.some((batch) => batch.id === batchId)
      ? [{ value: batchId, label: 'Batch terpilih' }]
      : []),
    ...batches.map((batch) => ({ value: batch.id, label: batch.name })),
  ];

  return (
  <div className="mx-auto flex flex-col gap-5">
    <PageHeading title="Track Your Order">Pantau pesanan dan informasi pengiriman jastip IKIGAI dalam satu halaman.</PageHeading>
    <div className="rounded-3xl bg-white border border-dashed border-pink-200 ring-1 ring-stone-200/70 p-4">
      <TrackSearchForm
        initialMode={mode}
        initialValue={resi || phone || identifier || ''}
        onSearch={(next) =>
          setSearchParams({ ...next, ...(batchId ? { batchId } : {}) })
        }
      />
      {query && (batches.length > 0 || batchId) && (
        <div className="mt-4 flex flex-col justify-end gap-2 sm:flex-row sm:items-center">
          <label
            htmlFor="track-batch-filter"
            className="text-sm font-extrabold text-stone-700"
          >
            Filter batch
          </label>
          <Select
            items={batchOptions}
            value={batchId ?? 'all'}
            onValueChange={(value) => {
              const nextParams = new URLSearchParams(searchParams);
              nextParams.delete('page');
              if (!value || value === 'all') {
                nextParams.delete('batchId');
              } else {
                nextParams.set('batchId', value);
              }
              setSearchParams(nextParams);
            }}
          >
            <SelectTrigger
              id="track-batch-filter"
              className="h-10 w-full rounded-xl border-stone-200 bg-white sm:w-64"
            >
              <SelectValue placeholder="Semua batch" />
            </SelectTrigger>
            <SelectContent>
              {batchOptions.map((batch) => (
                <SelectItem key={batch.value} value={batch.value}>
                  {batch.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}
    </div>

    {error && (
      <div className="border-l-2 border-rose-400 bg-rose-50/60 py-3 pl-4 pr-3 text-sm text-rose-700">
        {(error as any).response?.data?.error ??
          "Gagal mencari order. Coba lagi."}
      </div>
    )}

    {query && !error && (
      <TrackSearchResults
        orders={orders}
        isLoading={isLoading}
        isFetching={isFetching}
        pagination={pagination}
        onPageChange={(nextPage) => {
          const nextParams = new URLSearchParams(searchParams);
          nextParams.set('page', String(nextPage));
          setSearchParams(nextParams);
        }}
      />
    )}
  </div>
);
};

export default TrackSearchPage;