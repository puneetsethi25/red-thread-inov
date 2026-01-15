import { describe, it, expect } from '@jest/globals';
import { MovieMapper } from '../../data/mappers/movieMapper';
import { MovieDTO } from '../../data/dto/movieDto';

describe('MovieMapper', () => {
    const mockDto: MovieDTO = {
        id: 123,
        title: 'Test Movie',
        original_title: 'Original Test Movie',
        overview: 'A test movie',
        poster_path: '/path.jpg',
        backdrop_path: '/back.jpg',
        vote_average: 8.5,
        release_date: '2023-01-01'
    };

    it('builds correct posterUrl for grid size', () => {
        const movie = MovieMapper.toDomain(mockDto, 'grid');
        expect(movie.posterUrl).toBe('https://image.tmdb.org/t/p/w185/path.jpg');
    });

    it('builds correct posterUrl for detail size', () => {
        const movie = MovieMapper.toDomain(mockDto, 'detail');
        expect(movie.posterUrl).toBe('https://image.tmdb.org/t/p/w342/path.jpg');
    });

    it('uses title if original_title is empty', () => {
        const dtoWithNoOriginal = { ...mockDto, original_title: '' };
        const movie = MovieMapper.toDomain(dtoWithNoOriginal);
        expect(movie.title).toBe('Test Movie');
    });

    it('formats rating correctly', () => {
        const movie = MovieMapper.toDomain(mockDto);
        expect(movie.formattedRating).toBe('8.5/10');
    });
});
