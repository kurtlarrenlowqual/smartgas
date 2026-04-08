import React, { useState, useEffect } from 'react';
import Dashboard from './pages/Dashboard';

export default function App() {
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        // Check if backend is available
        fetch('/api/fuel-entries')
            .then(() => setIsReady(true))
            .catch(() => console.log('Backend connecting...'));
    }, []);

    return (
        <div>
            {isReady ? (
                <Dashboard />
            ) : (
                <div style={{ textAlign: 'center', padding: '40px' }}>
                    <h2>Loading...</h2>
                    <p>Connecting to backend...</p>
                </div>
            )}
        </div>
    );
}
