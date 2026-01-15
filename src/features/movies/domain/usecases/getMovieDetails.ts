import { Movie } from '../entities/movie';
import { movieRepository } from '../../data/repository/movieRepositoryImpl';

export const getMovieDetails = async (id: number): Promise<Movie> => {
    return movieRepository.getMovieDetails(id);
};
