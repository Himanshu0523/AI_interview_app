import React, { useState, useEffect } from 'react';

const InterviewTimer = ({ duration = 3600, onTimeUp }) => {
  const [timeLeft, setTimeLeft] = useState(duration);
  useEffect(() => {
    if (timeLeft <= 0) { onTimeUp?.(); return; }
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, onTimeUp]);

  const format = (s) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;
  return <div style={{ background: 'rgba(102,126,234,0.2)', padding: '0.5rem 1.5rem', borderRadius: '2rem', color: '#667eea', fontWeight: 600 }}>⏱️ {format(timeLeft)}</div>;
};

export default InterviewTimer;