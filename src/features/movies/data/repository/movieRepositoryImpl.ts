import { tmdbDatasource } from '../../data/datasource/tmdbDatasource';
import { MovieMapper } from '../../data/mappers/movieMapper';
import { MovieRepository } from '../../domain/repository/movieRepository';
import { Movie } from '../../domain/entities/movie';

export class MovieRepositoryImpl implements MovieRepository {
    async getPopularMovies(page: number = 1): Promise<Movie[]> {
        const dtos = await tmdbDatasource.getPopularMovies(page);
        return dtos.map(dto => MovieMapper.toDomain(dto, 'grid'));
    }

    async getMovieDetails(id: number): Promise<Movie> {
        const dto = await tmdbDatasource.getMovieDetails(id);
        return MovieMapper.toDomain(dto, 'detail');
    }

    async getMovieVideos(id: number): Promise<import('../../domain/entities/video').Video[]> {
        const response = await tmdbDatasource.getMovieVideos(id);
        return response.results
            .filter(v => v.site === 'YouTube' && v.type === 'Trailer')
            .map(v => ({
                id: v.id,
                key: v.key,
                name: v.name,
                site: v.site,
                type: v.type,
                official: v.official
            }));
    }
}

export const movieRepository = new MovieRepositoryImpl();
