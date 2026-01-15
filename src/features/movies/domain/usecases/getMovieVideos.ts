import { Video } from '../entities/video';
import { movieRepository } from '../../data/repository/movieRepositoryImpl';

export const getMovieVideos = async (id: number): Promise<Video[]> => {
    return movieRepository.getMovieVideos(id);
};
