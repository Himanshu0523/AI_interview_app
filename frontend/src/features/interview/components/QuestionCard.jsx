import React from 'react';
import Card from '@/shared/ui/Card';

const QuestionCard = ({ question }) => {
  if (!question) return null;
  const difficultyColors = { Easy: '#28a745', Medium: '#ffc107', Hard: '#dc3545' };
  return (
    <Card style={{ background: 'linear-gradient(135deg, rgba(102,126,234,0.1), rgba(118,75,162,0.1))', borderRadius: '1.5rem', padding: '2rem', border: '1px solid rgba(102,126,234,0.3)', marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <span style={{ background: 'rgba(102,126,234,0.2)', padding: '0.3rem 1rem', borderRadius: '1rem', color: '#667eea' }}>Question {question.id}</span>
        <span style={{ background: `rgba(${question.difficulty === 'Easy' ? '40,167,69' : question.difficulty === 'Medium' ? '255,193,7' : '220,53,69'},0.2)`, color: difficultyColors[question.difficulty], padding: '0.3rem 1rem', borderRadius: '1rem' }}>{question.difficulty}</span>
      </div>
      <p style={{ fontSize: '1.2rem', color: '#e2e8f0', lineHeight: 1.6 }}>{question.text}</p>
    </Card>
  );
};

export default QuestionCard;