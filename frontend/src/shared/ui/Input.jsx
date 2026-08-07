import React from 'react';

const Input = ({ label, error, icon, style = {}, ...props }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
    {label && <label style={{ color: '#a0aec0', fontSize: '0.9rem', fontWeight: 500 }}>{label}</label>}
    <div style={{ position: 'relative' }}>
      {icon && <span style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)' }}>{icon}</span>}
      <input style={{
        width: '100%', padding: '0.8rem 1rem', paddingLeft: icon ? '2.5rem' : '1rem',
        background: '#1e2537', border: `1px solid ${error ? '#dc3545' : '#405b7c'}`, borderRadius: '0.8rem',
        color: '#e2e8f0', fontSize: '1rem', outline: 'none', ...style
      }} {...props} />
    </div>
    {error && <span style={{ color: '#dc3545', fontSize: '0.85rem' }}>{error}</span>}
  </div>
);

export default Input;