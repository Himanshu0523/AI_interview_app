import React from 'react';

const Avatar = ({ src, name, size = 'medium', online }) => {
  const sizes = { small: '32px', medium: '48px', large: '64px', xlarge: '96px' };
  const initials = name?.split(' ').map(n => n[0]).join('').toUpperCase() || '?';

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <div style={{
        width: sizes[size], height: sizes[size], borderRadius: '50%',
        background: src ? `url(${src}) center/cover` : 'linear-gradient(135deg, #667eea, #764ba2)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'white', fontWeight: 600, fontSize: size === 'small' ? '0.8rem' : '1rem'
      }}>
        {!src && initials}
      </div>
      {online !== undefined && (
        <div style={{
          position: 'absolute', bottom: '2px', right: '2px',
          width: '12px', height: '12px', borderRadius: '50%',
          background: online ? '#28a745' : '#718096',
          border: '2px solid #1a1f2f'
        }} />
      )}
    </div>
  );
};

export default Avatar;