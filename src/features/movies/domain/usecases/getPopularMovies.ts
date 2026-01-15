import { Movie } from '../entities/movie';
import { movieRepository } from '../../data/repository/movieRepositoryImpl';

export const getPopularMovies = async (page?: number): Promise<Movie[]> => {
    return movieRepository.getPopularMovies(page);
};
