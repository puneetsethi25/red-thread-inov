import { Routes, Route, Navigate } from 'react-router-dom';
import DiscoveryScreen from '../../features/movies/presentation/screens/DiscoveryScreen';
import DetailsScreen from '../../features/movies/presentation/screens/DetailsScreen';

const AppRouter = () => {
    return (
        <Routes>
            <Route path="/" element={<DiscoveryScreen />} />
            <Route path="/movie/:id" element={<DetailsScreen />} />
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
};

export default AppRouter;
