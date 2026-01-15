import React from 'react';

interface ErrorStateProps {
    message: string;
    onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ message, onRetry }) => {
    return (
        <div style={{ textAlign: 'center', padding: '2rem', color: '#ff6b6b' }}>
            <h3>Something went wrong</h3>
            <p>{message}</p>
            {onRetry && (
                <button
                    onClick={onRetry}
                    style={{
                        padding: '8px 16px',
                        marginTop: '1rem',
                        backgroundColor: '#333',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Retry
                </button>
            )}
        </div>
    );
};
