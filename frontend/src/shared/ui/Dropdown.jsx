import React, { useState, useRef, useEffect } from 'react';

const Dropdown = ({ trigger, items = [], onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => { if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setIsOpen(false); };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} style={{ position: 'relative', display: 'inline-block' }}>
      <div onClick={() => setIsOpen(!isOpen)} style={{ cursor: 'pointer' }}>{trigger}</div>
      {isOpen && (
        <div style={{
          position: 'absolute', top: '100%', right: 0, minWidth: '200px',
          background: '#1a1f2f', borderRadius: '1rem', padding: '0.5rem',
          border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
          zIndex: 1000, marginTop: '0.5rem'
        }}>
          {items.map((item, i) => (
            <div key={i} onClick={() => { onSelect?.(item); setIsOpen(false); }}
              style={{
                padding: '0.7rem 1rem', borderRadius: '0.5rem', cursor: 'pointer',
                color: '#a0aec0', display: 'flex', alignItems: 'center', gap: '0.8rem',
                transition: 'all 0.2s'
              }}
              onMouseEnter={e => e.target.style.background = 'rgba(255,255,255,0.05)'}
              onMouseLeave={e => e.target.style.background = 'transparent'}>
              {item.icon && <span>{item.icon}</span>}
              {item.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dropdown;