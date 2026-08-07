import React, { useEffect, useState } from 'react';

const Toast = ({ message, type = 'info', duration = 3000, onClose }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => { setIsVisible(false); setTimeout(onClose, 300); }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const colors = {
    success: { bg: 'rgba(40,167,69,0.9)', icon: '✅' },
    error: { bg: 'rgba(220,53,69,0.9)', icon: '❌' },
    warning: { bg: 'rgba(255,193,7,0.9)', icon: '⚠️' },
    info: { bg: 'rgba(102,126,234,0.9)', icon: 'ℹ️' },
  };

  return (
    <div style={{
      position: 'fixed', top: '20px', right: '20px', zIndex: 3000,
      padding: '1rem 1.5rem', borderRadius: '1rem', color: 'white',
      background: colors[type].bg, backdropFilter: 'blur(10px)',
      display: 'flex', alignItems: 'center', gap: '0.8rem',
      transform: isVisible ? 'translateX(0)' : 'translateX(120%)',
      opacity: isVisible ? 1 : 0, transition: 'all 0.3s ease',
      boxShadow: '0 10px 30px rgba(0,0,0,0.3)', minWidth: '300px'
    }}>
      <span>{colors[type].icon}</span>
      <span style={{ flex: 1 }}>{message}</span>
      <button onClick={() => { setIsVisible(false); setTimeout(onClose, 300); }}
        style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '1.2rem' }}>✕</button>
    </div>
  );
};

export default Toast;