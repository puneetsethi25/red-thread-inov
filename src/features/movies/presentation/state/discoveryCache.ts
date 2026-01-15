import { Movie } from '../../domain/entities/movie';

interface DiscoveryCache {
    data: Movie[];
    page: number;
    scrollPosition: number;
}

export const discoveryCache: DiscoveryCache = {
    data: [],
    page: 1,
    scrollPosition: 0
};
