import React from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { useDetailsViewModel } from '../viewmodel/useDetailsViewModel';
import { Loader } from '../components/Loader';
import { ErrorState } from '../components/ErrorState';
import './DetailsScreen.css';
import { Movie } from '../../domain/entities/movie';

const DetailsScreen: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const location = useLocation();
    const navigate = useNavigate();

    // Retrieve passed movie from state if available
    const initialMovie = location.state?.movie as Movie | undefined;

    const { state, retry } = useDetailsViewModel(id, initialMovie);
    const goBack = () => navigate(-1);

    const [selectedVideo, setSelectedVideo] = React.useState<string | null>(null);
    // Access videos safely
    const videos = (state as any).videos;

    if (state.status === 'loading') return <Loader />;
    if (state.status === 'error') return <ErrorState message={state.error || 'Failed to load details'} onRetry={retry} />;

    const movie = state.data;
    if (!movie) return null;
    return (
        <div className="details-container">
            {/* 1. Fixed Top App Bar */}
            <header className="app-bar">
                <button className="icon-button" onClick={goBack} aria-label="Go back">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M19 12H5M12 19l-7-7 7-7" />
                    </svg>
                </button>
                <h1 className="app-bar-title">Movie details</h1>
                <button className="icon-button" aria-label="Menu">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="12" cy="5" r="1" />
                        <circle cx="12" cy="19" r="1" />
                    </svg>
                </button>
            </header>

            <div className="scrollable-content">
                {/* 2. Header Banner Strip */}
                <div className="movie-banner">
                    <h2 className="banner-title">{movie.title}</h2>
                </div>

                <div className="content-body">
                    {/* 3. Horizontal Row: Poster + Metadata */}
                    <div className="meta-row">
                        <div className="poster-container">
                            {movie.posterUrl ? (
                                <img src={movie.posterUrl} alt={movie.title} className="poster-image" />
                            ) : (
                                <div className="poster-placeholder">No Image</div>
                            )}
                        </div>
                        <div className="meta-info">
                            <div className="meta-header">
                                <span className="meta-year">{movie.releaseDate?.split(',')[1].trim() || 'N/A'}</span>
                                <span className="meta-duration">120 mins</span> {/* Hardcoded */}
                            </div>

                            <div className="meta-actions">
                                <span className="rating-text">{movie.formattedRating || 'N/A'}</span>
                                <button className="cta-button">
                                    Add to Favorite
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* 6. Synopsis */}
                    <p className="synopsis-text">
                        {movie.overview}
                    </p>

                    {/* 7. Trailers Section */}
                    <div className="trailers-section">
                        <h3 className="trailers-header">TRAILERS</h3>

                        {/* Config Disabled Fallback */}
                        {import.meta.env.VITE_ENABLE_TRAILERS !== 'true' ? (
                            <div className="trailers-list">
                                <div className="trailer-card">
                                    <span className="play-icon">▶</span>
                                    <span className="trailer-label">Play trailer 1</span>
                                </div>
                                <div className="trailer-card">
                                    <span className="play-icon">▶</span>
                                    <span className="trailer-label">Play trailer 2</span>
                                </div>
                            </div>
                        ) : (
                            /* Config Enabled Logic */
                            <>
                                {(state as any).videosLoading ? (
                                    /* Loading State */
                                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px', minHeight: '100px' }}>
                                        <Loader />
                                    </div>
                                ) : videos && videos.length > 0 ? (
                                    /* Dynamic List */
                                    <div className="trailers-list">
                                        {videos.map((video: any) => (
                                            <div
                                                key={video.id}
                                                className="trailer-card"
                                                onClick={() => setSelectedVideo(video.key)}
                                            >
                                                <span className="play-icon">▶</span>
                                                <span className="trailer-label">{video.name}</span>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    /* No Videos Found */
                                    <p style={{ padding: '0 16px', color: '#757575' }}>No trailers available.</p>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
            {/* Video Modal */}
            {selectedVideo && (
                <div className="video-modal-overlay" onClick={() => setSelectedVideo(null)}>
                    <div className="video-modal-content">
                        <button className="close-modal-button" onClick={() => setSelectedVideo(null)}>×</button>
                        <iframe
                            width="100%"
                            height="100%"
                            src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1`}
                            title="YouTube video player"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DetailsScreen;
