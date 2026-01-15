export interface MovieDTO {
    id: number;
    title: string;
    original_title: string;
    overview: string;
    poster_path: string | null;
    backdrop_path: string | null;
    vote_average: number;
    release_date: string;
}

export interface MovieListResponse {
    page: number;
    results: MovieDTO[];
    total_pages: number;
    total_results: number;
}

export interface VideoDTO {
    id: string;
    iso_639_1: string;
    iso_3166_1: string;
    key: string;
    name: string;
    site: string;
    size: number;
    type: string;
    official: boolean;
    published_at: string;
}

export interface VideoResponse {
    id: number;
    results: VideoDTO[];
}
