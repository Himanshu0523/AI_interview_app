import React from 'react';

const Loader = ({ size = 'medium', color = '#667eea' }) => {
  const sizes = { small: '30px', medium: '50px', large: '80px' };
  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ width: sizes[size], height: sizes[size], border: `3px solid rgba(102,126,234,0.1)`, borderTopColor: color, borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default Loader;