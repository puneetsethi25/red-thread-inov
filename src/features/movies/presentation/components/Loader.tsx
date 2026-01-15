import React from 'react';
import './Loader.css';

export const Loader: React.FC = () => {
    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }}>
            <span className="loader"></span>
        </div>
    );
};
