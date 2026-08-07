import React, { useState, useEffect } from 'react';

const RecordingIndicator = ({ isRecording, duration = 0 }) => {
  const [dots, setDots] = useState('');
  useEffect(() => { if (isRecording) { const i = setInterval(() => setDots(p => p.length >= 3 ? '' : p + '.'), 500); return () => clearInterval(i); } }, [isRecording]);
  if (!isRecording) return null;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0.6rem 1rem', background: 'rgba(220,53,69,0.2)', borderRadius: '2rem', border: '1px solid rgba(220,53,69,0.3)' }}>
      <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#dc3545', animation: 'blink 1s infinite' }} />
      <span style={{ color: '#dc3545', fontWeight: 600, fontSize: '0.9rem' }}>Recording{dots}</span>
      <span style={{ color: '#ff6b6b', fontSize: '0.9rem' }}>{Math.floor(duration / 60)}:{String(duration % 60).padStart(2, '0')}</span>
      <style>{`@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }`}</style>
    </div>
  );
};

export default RecordingIndicator;