import React from 'react';

const Badge = ({ children, variant = 'default', size = 'medium' }) => {
  const variants = {
    default: { bg: 'rgba(102,126,234,0.15)', color: '#667eea' },
    success: { bg: 'rgba(40,167,69,0.15)', color: '#28a745' },
    warning: { bg: 'rgba(255,193,7,0.15)', color: '#ffc107' },
    danger: { bg: 'rgba(220,53,69,0.15)', color: '#dc3545' },
    info: { bg: 'rgba(23,162,184,0.15)', color: '#17a2b8' },
  };
  const sizes = { small: { padding: '0.15rem 0.6rem', fontSize: '0.75rem' }, medium: { padding: '0.25rem 0.8rem', fontSize: '0.85rem' } };

  return (
    <span style={{
      borderRadius: '1rem', fontWeight: 500, display: 'inline-block',
      ...variants[variant], ...sizes[size]
    }}>{children}</span>
  );
};

export default Badge;