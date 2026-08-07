import React, { useState } from 'react';
import Button from '@/shared/ui/Button';

const AnswerInput = ({ onSubmit }) => {
  const [answer, setAnswer] = useState('');
  const handleSubmit = () => { if (answer.trim()) { onSubmit(answer); setAnswer(''); } };
  return (
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      <input style={{ flex: 1, padding: '0.8rem 1rem', background: '#1e2537', border: '1px solid #405b7c', borderRadius: '2rem', color: '#e2e8f0', outline: 'none' }}
        placeholder="Type your answer..." value={answer} onChange={e => setAnswer(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleSubmit()} />
      <Button variant="primary" onClick={handleSubmit}>📤 Submit</Button>
    </div>
  );
};

export default AnswerInput;