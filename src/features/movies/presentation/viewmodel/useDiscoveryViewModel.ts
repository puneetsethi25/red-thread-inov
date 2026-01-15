import { useState, useEffect, useCallback } from 'react';
import { Movie } from '../../domain/entities/movie';
import { UiState } from '../state/uiState';
import { getPopularMovies } from '../../domain/usecases/getPopularMovies';
import { discoveryCache } from '../state/discoveryCache';

export function useDiscoveryViewModel() {
    // Initialize from cache
    const [page, setPage] = useState(discoveryCache.page);
    const [state, setState] = useState<UiState<Movie[]>>({
        // If we have data in cache, show success immediately
        status: discoveryCache.data.length > 0 ? 'success' : 'idle',
        data: discoveryCache.data
    });

    const fetchMovies = useCallback(async (pageNum: number) => {
        setState(prev => ({ ...prev, status: 'loading' }));

        try {
            const newMovies = await getPopularMovies(pageNum);

            setState(prev => {
                const updatedData = pageNum === 1 ? newMovies : [...(prev.data || []), ...newMovies];

                // Update Cache
                discoveryCache.data = updatedData;
                discoveryCache.page = pageNum;

                return {
                    status: 'success',
                    data: updatedData
                };
            });
        } catch (error) {
            if (error instanceof Error) {
                setState(prev => ({ ...prev, status: 'error', error: error.message }));
            } else {
                setState(prev => ({ ...prev, status: 'error', error: 'An unexpected error occurred' }));
            }
        }
    }, []);

    useEffect(() => {
        // Only fetch if we don't have data for the current page, or if it's a new page request
        // Logic: If cache is empty, fetch page 1.
        // If page changes (load more), fetch that page.
        // If we just mounted and cache has data, DO NOT fetch (unless page > cache.page which shouldn't happen)

        const isHydrated = discoveryCache.data.length > 0;
        const targetPage = page;

        // If we are on page 1 and have data, don't refetch on mount
        if (targetPage === 1 && isHydrated && state.data && state.data.length > 0) {
            return;
        }

        // If we incremented page, we need to fetch
        // Check if we already have data for this page (simple check: if data length suggests we have pages)
        // Actually, simpler: If page > discoveryCache.page (stored), fetch. 
        // But we store page in cache after fetch.

        // Let's stick to: sync with 'page' state.
        // If 'page' state changes, and we haven't fetched it yet.
        // How to distinguish "Mount with existing data" vs "User clicked load more"?

        // On mount: page = cache.page.
        // If cache.page > 1 and data exists, we have nothing to do.

        // Issue: 'page' dependency will trigger this effect on mount.
        // We need to guard against re-fetching what's in cache.

        // If the 'page' requested matches what we believe is the 'last fetched page' logic?
        // Let's rely on the fact that 'setPage' updates state.

        // Simplified Logic: 
        // If page === discoveryCache.page AND discoveryCache.data has data => return (Restored State)
        // If page > discoveryCache.page => Fetch (Appended State)

        if (targetPage === discoveryCache.page && discoveryCache.data.length > 0) {
            // We are in sync with cache, no need to fetch (Restored from background)
            return;
        }

        fetchMovies(targetPage);
        // We must update cache.page inside fetchMovies success

    }, [fetchMovies, page]);

    const loadMore = () => {
        setPage(prev => prev + 1);
    };

    return {
        state,
        retry: () => fetchMovies(page),
        loadMore
    };
}
