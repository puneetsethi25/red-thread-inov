import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDiscoveryViewModel } from '../viewmodel/useDiscoveryViewModel';
import { PosterCard } from '../components/PosterCard';
import { Loader } from '../components/Loader';
import { ErrorState } from '../components/ErrorState';
import './DiscoveryScreen.css';
import { discoveryCache } from '../state/discoveryCache';

const DiscoveryScreen: React.FC = () => {
  const { state, retry, loadMore } = useDiscoveryViewModel();
  const navigate = useNavigate();

  // Scroll Restoration Logic
  useEffect(() => {
    // Restore scroll specific to this view
    window.scrollTo(0, discoveryCache.scrollPosition);

    const handleScroll = () => {
      // Debounce could be good here but optional for simple case
      discoveryCache.scrollPosition = window.scrollY;
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []); // Run once on mount

  const handleMovieClick = (movie: any) => {
    navigate(`/movie/${movie.id}`, { state: { movie } });
  };

  // Initial loading only
  if (state.status === 'loading' && (!state.data || state.data.length === 0)) {
    return <Loader />;
  }

  if (state.status === 'error' && (!state.data || state.data.length === 0)) {
    return <ErrorState message={state.error || 'Failed to load movies'} onRetry={retry} />;
  }

  return (
    <div className="discovery-container">
      <header className="discovery-header">
        <h1>Popular Movies</h1>
      </header>

      <div className="discovery-grid">
        {state.data?.map((movie) => (
          <PosterCard
            key={movie.id}
            movie={movie}
            onClick={handleMovieClick}
          />
        ))}
      </div>

      <div className="discovery-actions" style={{ padding: '20px', display: 'flex', justifyContent: 'center' }}>
        {state.status === 'loading' ? (
          <Loader />
        ) : (
          <button
            onClick={loadMore}
            style={{
              padding: '10px 20px',
              fontSize: '16px',
              backgroundColor: '#e50914',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Load More
          </button>
        )}
      </div>
    </div>
  );
};

export default DiscoveryScreen;
