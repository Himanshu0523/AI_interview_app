import React from 'react';
import { useInterviewStore } from '../store/interviewStore';

const ProgressBar = () => {
  const { questions, currentQuestion } = useInterviewStore();
  const progress = questions.length ? ((currentQuestion?.id || 0) / questions.length) * 100 : 0;
  return (
    <div style={{ flex: 1, maxWidth: '400px' }}>
      <div style={{ color: '#a0aec0', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Progress: {Math.round(progress)}%</div>
      <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
        <div style={{ width: `${progress}%`, height: '100%', background: 'linear-gradient(135deg, #667eea, #764ba2)', borderRadius: '4px', transition: 'width 0.5s' }} />
      </div>
    </div>
  );
};

export default ProgressBar;