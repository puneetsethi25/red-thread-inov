import { Movie } from '../entities/movie';
import { Video } from '../entities/video';

export interface MovieRepository {
    getPopularMovies(page?: number): Promise<Movie[]>;
    getMovieDetails(id: number): Promise<Movie>;
    getMovieVideos(id: number): Promise<Video[]>;
}
