import React from 'react';
import Card from '@/shared/ui/Card';

const ScoreCard = ({ title, score, feedback }) => {
  const color = score >= 90 ? '#28a745' : score >= 75 ? '#ffc107' : '#dc3545';
  return (
    <Card style={{ textAlign: 'center', padding: '2rem' }}>
      <div style={{ width: '100px', height: '100px', borderRadius: '50%', border: `3px solid ${color}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
        <span style={{ fontSize: '2rem', fontWeight: 700, color }}>{score}</span>
        <span style={{ fontSize: '0.9rem', color }}>/100</span>
      </div>
      <h3 style={{ color: '#e2e8f0', marginBottom: '0.5rem' }}>{title}</h3>
      <p style={{ color: '#718096', fontSize: '0.9rem' }}>{feedback}</p>
    </Card>
  );
};

export default ScoreCard;