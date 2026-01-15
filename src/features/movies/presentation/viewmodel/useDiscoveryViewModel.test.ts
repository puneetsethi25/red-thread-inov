import { jest, describe, it, expect, beforeEach } from '@jest/globals';
import { renderHook, waitFor } from '@testing-library/react';
import { useDiscoveryViewModel } from './useDiscoveryViewModel';
import { tmdbDatasource } from '../../data/datasource/tmdbDatasource';

// Don't mock the whole module, spy on the object methods
// jest.mock('../../data/datasource/tmdbDatasource');

describe('useDiscoveryViewModel', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('successful load transitions state Loading -> Success', async () => {
        // Spy and mock
        const spy = jest.spyOn(tmdbDatasource, 'getPopularMovies').mockResolvedValue([
            { id: 1, title: 'Movie 1', original_title: 'M1', poster_path: '/p1.jpg', vote_average: 8, release_date: '2022-01-01', overview: '', backdrop_path: null }
        ]);

        const { result } = renderHook(() => useDiscoveryViewModel());

        // Wait for success
        await waitFor(() => {
            expect(result.current.state.status).toBe('success');
        });

        expect(result.current.state.data).toHaveLength(1);
        expect(result.current.state.data?.[0].title).toBe('M1');

        spy.mockRestore();
    });

    it('failed load transitions state Loading -> Error', async () => {
        // Spy and mock error
        const spy = jest.spyOn(tmdbDatasource, 'getPopularMovies').mockRejectedValue(new Error('Network Error'));

        const { result } = renderHook(() => useDiscoveryViewModel());

        await waitFor(() => {
            expect(result.current.state.status).toBe('error');
        });

        expect(result.current.state.error).toBe('Network Error');

        spy.mockRestore();
    });
});
