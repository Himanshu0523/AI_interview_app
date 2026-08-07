import React from 'react';

const Button = ({ children, variant = 'primary', size = 'medium', onClick, disabled, style = {}, type = 'button', ...props }) => {
  const variants = {
    primary: { background: 'linear-gradient(135deg, #667eea, #764ba2)', color: 'white' },
    secondary: { background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' },
    danger: { background: '#dc3545', color: 'white' }
  };
  const sizes = {
    small: { padding: '0.5rem 1rem', fontSize: '0.875rem' },
    medium: { padding: '0.75rem 1.5rem', fontSize: '1rem' },
    large: { padding: '1rem 2rem', fontSize: '1.125rem' }
  };

  return (
    <button type={type} onClick={onClick} disabled={disabled}
      style={{
        border: 'none', borderRadius: '2rem', cursor: 'pointer', fontWeight: 600,
        transition: 'all 0.3s', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
        ...variants[variant], ...sizes[size], ...(disabled ? { opacity: 0.6, cursor: 'not-allowed' } : {}), ...style
      }} {...props}>
      {children}
    </button>
  );
};

export default Button;