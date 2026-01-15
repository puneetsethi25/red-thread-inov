import { formatDate } from '../../../../core/utils/dateUtils';
import { MovieDTO } from '../dto/movieDto';
import { Movie } from '../../domain/entities/movie';

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/';
const POSTER_SIZE_GRID = 'w185';
const POSTER_SIZE_DETAIL = 'w342'; // or 'original'

export const MovieMapper = {
    toDomain(dto: MovieDTO, type: 'grid' | 'detail' = 'grid'): Movie {
        const posterSize = type === 'grid' ? POSTER_SIZE_GRID : POSTER_SIZE_DETAIL;
        const posterUrl = dto.poster_path
            ? `${IMAGE_BASE_URL}${posterSize}${dto.poster_path}`
            : ''; // We will handle fallback in UI if empty or use a placeholder asset

        return {
            id: dto.id,
            title: dto.original_title || dto.title, // Requirement: original_title
            overview: dto.overview,
            posterUrl,
            backdropUrl: dto.backdrop_path ? `${IMAGE_BASE_URL}w780${dto.backdrop_path}` : null,
            rating: dto.vote_average,
            formattedRating: `${dto.vote_average.toFixed(1)}/10`,
            releaseDate: formatDate(dto.release_date),
        };
    }
};
