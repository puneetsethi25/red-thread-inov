import { useState, useEffect, useCallback } from 'react';
import { Movie } from '../../domain/entities/movie';
import { Video } from '../../domain/entities/video';
import { UiState } from '../state/uiState';
import { getMovieDetails } from '../../domain/usecases/getMovieDetails';
import { getMovieVideos } from '../../domain/usecases/getMovieVideos';

interface DetailsState extends UiState<Movie> {
    videos?: Video[];
    videosLoading?: boolean;
}

export function useDetailsViewModel(movieId: string | undefined, initialData?: Movie) {
    const [state, setState] = useState<DetailsState>({
        status: initialData ? 'success' : 'idle',
        data: initialData,
        videosLoading: initialData && import.meta.env.VITE_ENABLE_TRAILERS === 'true'
    });

    const fetchDetails = useCallback(async () => {
        if (!movieId) return;

        setState(prev => ({ ...prev, status: 'loading' }));
        try {
            const id = parseInt(movieId, 10);

            // Configuration check
            const enableTrailers = import.meta.env.VITE_ENABLE_TRAILERS === 'true';

            const promises: Promise<any>[] = [getMovieDetails(id)];
            if (enableTrailers) {
                promises.push(getMovieVideos(id));
            }

            const results = await Promise.all(promises);
            const movie = results[0];
            const videos = enableTrailers ? results[1] : undefined;

            setState({
                status: 'success',
                data: movie,
                videos: videos,
                videosLoading: false
            });
        } catch (error) {
            if (error instanceof Error) {
                setState({ status: 'error', error: error.message, videosLoading: false });
            } else {
                setState({ status: 'error', error: 'Failed to load movie details', videosLoading: false });
            }
        }
    }, [movieId]);

    useEffect(() => {
        if (!initialData && movieId) {
            fetchDetails();
        } else if (initialData && movieId) {
            const enableTrailers = import.meta.env.VITE_ENABLE_TRAILERS === 'true';
            if (enableTrailers) {
                setState(prev => ({ ...prev, videosLoading: true }));

                getMovieVideos(parseInt(movieId, 10))
                    .then(videos => {
                        setState(prev => ({ ...prev, videos, videosLoading: false }));
                    })
                    .catch(() => {
                        setState(prev => ({ ...prev, videosLoading: false }));
                    });
            }
        }
    }, [movieId, initialData, fetchDetails]);

    return {
        state,
        retry: fetchDetails
    };
}
