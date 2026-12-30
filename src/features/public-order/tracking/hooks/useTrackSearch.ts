import { useQuery } from '@tanstack/react-query';
import { trackService } from '../../services/TrackService';
import type {
  TrackSearchQuery,
  TrackSearchResult,
  TrackedOrderSummary,
} from '../../order-form/types';

const EMPTY_ORDERS: TrackedOrderSummary[] = [];
const EMPTY_BATCHES: TrackSearchResult['batches'] = [];

export const useTrackSearch = (
  query: TrackSearchQuery | null,
  page: number,
  pageSize: number
) => {
  const { data, isLoading, isFetching, error } = useQuery({
    queryKey: ['track-search', query, page, pageSize],
    queryFn: () => trackService.search(query as TrackSearchQuery, page, pageSize),
    enabled: !!query, // belum ada yang dicari = jangan fetch
  });

  return {
    orders: data?.orders ?? EMPTY_ORDERS,
    batches: data?.batches ?? EMPTY_BATCHES,
    pagination: data?.pagination ?? null,
    isLoading,
    isFetching,
    error,
  };
};