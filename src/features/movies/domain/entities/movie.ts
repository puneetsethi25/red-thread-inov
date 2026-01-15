export interface Movie {
    id: number;
    title: string;
    overview: string;
    posterUrl: string;
    backdropUrl: string | null;
    rating: number; // 0-10
    formattedRating: string; // e.g. "7.8/10"
    releaseDate: string; // Formatted date
}
