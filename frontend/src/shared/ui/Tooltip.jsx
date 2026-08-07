import React, { useState } from 'react';

const Tooltip = ({ children, content, position = 'top' }) => {
  const [isVisible, setIsVisible] = useState(false);

  const positions = {
    top: { bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: '8px' },
    bottom: { top: '100%', left: '50%', transform: 'translateX(-50%)', marginTop: '8px' },
    left: { right: '100%', top: '50%', transform: 'translateY(-50%)', marginRight: '8px' },
    right: { left: '100%', top: '50%', transform: 'translateY(-50%)', marginLeft: '8px' },
  };

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}
      onMouseEnter={() => setIsVisible(true)} onMouseLeave={() => setIsVisible(false)}>
      {children}
      {isVisible && (
        <div style={{
          position: 'absolute', ...positions[position],
          background: '#1a1f2f', color: '#e2e8f0', padding: '0.5rem 1rem',
          borderRadius: '0.5rem', fontSize: '0.85rem', whiteSpace: 'nowrap',
          zIndex: 1000, border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 10px 20px rgba(0,0,0,0.3)'
        }}>
          {content}
        </div>
      )}
    </div>
  );
};

export default Tooltip;