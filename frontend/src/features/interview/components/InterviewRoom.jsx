import React from 'react';

const InterviewRoom = ({ videoRef, poseStatus, focusLevel, messages, children }) => {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
      <div style={{ background: '#0b0e17', borderRadius: '1.5rem', padding: '1rem', position: 'relative', border: '1px solid #2e405b' }}>
        <video ref={videoRef} style={{ width: '100%', borderRadius: '1rem', aspectRatio: '4/3', objectFit: 'cover' }} autoPlay muted />
        <div style={{ position: 'absolute', top: '20px', right: '20px', background: 'rgba(0,0,0,0.8)', padding: '0.5rem 1rem', borderRadius: '2rem', color: '#9effb0', fontSize: '0.9rem' }}>
          {poseStatus} | Focus: {focusLevel}%
        </div>
      </div>
      <div style={{ background: '#0b0e17', borderRadius: '1.5rem', padding: '1rem', border: '1px solid #2e405b', display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, overflowY: 'auto', maxHeight: '300px', marginBottom: '1rem' }}>
          {messages.map((msg, i) => (
            <div key={i} style={{ padding: '0.7rem 1.2rem', borderRadius: '1.5rem', marginBottom: '0.5rem', maxWidth: '80%', background: msg.type === 'ai' ? '#1f2f44' : '#0d4b7c', color: msg.type === 'ai' ? '#e0f0ff' : 'white', marginLeft: msg.type === 'user' ? 'auto' : '0' }}>
              {msg.text}
            </div>
          ))}
        </div>
        {children}
      </div>
    </div>
  );
};

export default InterviewRoom;