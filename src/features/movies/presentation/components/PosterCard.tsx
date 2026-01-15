import React from 'react';
import { Movie } from '../../domain/entities/movie';
import './PosterCard.css';

interface PosterCardProps {
    movie: Movie;
    onClick: (movie: Movie) => void;
}

export const PosterCard: React.FC<PosterCardProps> = ({ movie, onClick }) => {
    return (
        <div className="poster-card" onClick={() => onClick(movie)} role="button" aria-label={`View details for ${movie.title}`}>
            {movie.posterUrl ? (
                <img
                    src={movie.posterUrl}
                    alt={movie.title}
                    className="poster-image"
                    loading="lazy"
                    onError={(e) => {
                        // Fallback if image fails to load
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.nextElementSibling?.classList.remove('hidden');
                    }}
                />
            ) : null}

            {/* Fallback or if no poster url */}
            <div className={`poster-placeholder ${movie.posterUrl ? 'hidden' : ''}`} style={{ display: movie.posterUrl ? 'none' : 'flex' }}>
                <span>{movie.title}</span>
            </div>

            <div className="poster-rating">
                {movie.formattedRating}
            </div>
        </div>
    );
};
