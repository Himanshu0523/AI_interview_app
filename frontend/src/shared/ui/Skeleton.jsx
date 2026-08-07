import React from 'react';

const Skeleton = ({ width = '100%', height = '20px', borderRadius = '0.5rem', count = 1 }) => {
  const items = Array.from({ length: count });
  
  return (
    <>
      {items.map((_, i) => (
        <div key={i} style={{
          width, height, borderRadius,
          background: 'linear-gradient(90deg, rgba(255,255,255,0.05) 25%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0.05) 75%)',
          backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite', marginBottom: '0.5rem'
        }} />
      ))}
      <style>{`@keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }`}</style>
    </>
  );
};

export default Skeleton;