// LoadSpinner.tsx
import React from 'react';
import './LoadSpinner.css'; // Import your CSS file

const LoadSpinner: React.FC = () => {
    return (
        <div className="spinner-container">
            <div className="spinner"></div>
        </div>
    );
};

export default LoadSpinner;
