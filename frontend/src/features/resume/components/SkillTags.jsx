import React, { useState } from 'react';

const SkillTags = ({ skills = [], onAdd, onRemove, editable = false }) => {
  const [newSkill, setNewSkill] = useState('');
  const handleAdd = () => { if (newSkill.trim()) { onAdd?.(newSkill.trim()); setNewSkill(''); } };

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
      {skills.map((skill, i) => (
        <span key={i} style={{ background: 'rgba(102,126,234,0.15)', color: '#667eea', padding: '0.4rem 1rem', borderRadius: '2rem', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem', border: '1px solid rgba(102,126,234,0.2)' }}>
          {skill}
          {editable && <button onClick={() => onRemove?.(skill)} style={{ background: 'none', border: 'none', color: '#a0aec0', cursor: 'pointer' }}>✕</button>}
        </span>
      ))}
      {editable && (
        <>
          <input value={newSkill} onChange={e => setNewSkill(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleAdd()}
            placeholder="Add skill..." style={{ background: 'transparent', border: '1px dashed rgba(102,126,234,0.3)', borderRadius: '2rem', padding: '0.4rem 1rem', color: '#a0aec0', outline: 'none', width: '120px' }} />
          <button onClick={handleAdd} style={{ background: 'rgba(102,126,234,0.2)', border: 'none', color: '#667eea', padding: '0.4rem 1rem', borderRadius: '2rem', cursor: 'pointer' }}>+ Add</button>
        </>
      )}
    </div>
  );
};

export default SkillTags;