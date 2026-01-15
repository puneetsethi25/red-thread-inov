import { httpClient } from '../../../../core/network/httpClient';
import { MovieDTO, MovieListResponse, VideoResponse } from '../dto/movieDto';
import { API_ENDPOINTS } from '../../../../core/network/apiEndpoints';

export const tmdbDatasource = {
    getPopularMovies: async (page: number = 1): Promise<MovieDTO[]> => {
        const response = await httpClient.get<MovieListResponse>(`${API_ENDPOINTS.MOVIES.POPULAR}?language=en-US&page=${page}`);
        return response.results;
    },

    getMovieDetails: async (id: number): Promise<MovieDTO> => {
        return httpClient.get<MovieDTO>(`${API_ENDPOINTS.MOVIES.DETAILS}${id}`);
    },

    getMovieVideos: async (id: number): Promise<VideoResponse> => {
        return httpClient.get<VideoResponse>(`${API_ENDPOINTS.MOVIES.DETAILS}${id}/videos`);
    }
};
