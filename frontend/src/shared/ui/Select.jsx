import React from 'react';

const Select = ({ label, options = [], error, style = {}, ...props }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
    {label && <label style={{ color: '#a0aec0', fontSize: '0.9rem', fontWeight: 500 }}>{label}</label>}
    <select style={{
      padding: '0.8rem 1rem', background: '#1e2537', border: `1px solid ${error ? '#dc3545' : '#405b7c'}`,
      borderRadius: '0.8rem', color: '#e2e8f0', fontSize: '1rem', outline: 'none', cursor: 'pointer', ...style
    }} {...props}>
      {options.map((opt, i) => <option key={i} value={opt.value}>{opt.label}</option>)}
    </select>
    {error && <span style={{ color: '#dc3545', fontSize: '0.85rem' }}>{error}</span>}
  </div>
);

export default Select;