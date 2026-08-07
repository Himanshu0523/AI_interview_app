import React, { useState, useEffect, useRef } from 'react';
import Card from '@/shared/ui/Card';
import ProgressRing from '@/shared/ui/ProgressRing';
import Badge from '@/shared/ui/Badge';

const LiveFeedbackPage = () => {
  const [metrics, setMetrics] = useState({
    clarity: 85,
    confidence: 78,
    technicalAccuracy: 92,
    communicationScore: 88,
    pace: 75,
    fillerWords: 12,
    eyeContact: 90,
    overallScore: 85
  });

  const [transcript, setTranscript] = useState([]);
  const [suggestions, setSuggestions] = useState([
    { type: 'improvement', text: 'Try to reduce filler words like "um" and "uh"' },
    { type: 'positive', text: 'Great technical explanation of closures!' },
    { type: 'suggestion', text: 'Consider providing more real-world examples' },
  ]);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        clarity: Math.min(100, prev.clarity + Math.random() * 2),
        confidence: Math.min(100, prev.confidence + Math.random() * 1.5),
        fillerWords: prev.fillerWords + (Math.random() > 0.7 ? 1 : 0),
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const styles = {
    container: { maxWidth: '1400px', margin: '0 auto', padding: '1rem' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' },
    title: { fontSize: '2rem', fontWeight: 700, color: '#e2e8f0' },
    liveIndicator: { display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', background: 'rgba(220,53,69,0.2)', borderRadius: '2rem' },
    liveDot: { width: '10px', height: '10px', borderRadius: '50%', background: '#dc3545', animation: 'pulse 1.5s infinite' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' },
    metricCard: { padding: '1.5rem', textAlign: 'center', background: 'rgba(255,255,255,0.03)', borderRadius: '1.5rem', border: '1px solid rgba(255,255,255,0.08)' },
    metricValue: { fontSize: '2.5rem', fontWeight: 800, color: '#667eea' },
    metricLabel: { color: '#a0aec0', fontSize: '0.9rem', marginTop: '0.5rem' },
    mainGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' },
    transcriptPanel: { background: 'rgba(255,255,255,0.03)', borderRadius: '1.5rem', padding: '1.5rem', maxHeight: '400px', overflowY: 'auto' },
    transcriptItem: { padding: '0.8rem', marginBottom: '0.5rem', borderRadius: '0.8rem', display: 'flex', gap: '0.8rem' },
    suggestionCard: { padding: '1rem', borderRadius: '1rem', marginBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.8rem' },
    scoreRing: { display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' },
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>🎯 Live Interview Feedback</h1>
        <div style={styles.liveIndicator}>
          <div style={styles.liveDot} />
          <span style={{ color: '#dc3545', fontWeight: 600 }}>LIVE</span>
        </div>
      </div>

      {/* Quick Metrics */}
      <div style={styles.grid}>
        <Card style={styles.metricCard} hoverEffect>
          <div style={styles.metricValue}>{metrics.clarity}%</div>
          <div style={styles.metricLabel}>Clarity Score</div>
        </Card>
        <Card style={styles.metricCard} hoverEffect>
          <div style={styles.metricValue}>{metrics.confidence}%</div>
          <div style={styles.metricLabel}>Confidence Level</div>
        </Card>
        <Card style={styles.metricCard} hoverEffect>
          <div style={styles.metricValue}>{metrics.technicalAccuracy}%</div>
          <div style={styles.metricLabel}>Technical Accuracy</div>
        </Card>
        <Card style={styles.metricCard} hoverEffect>
          <div style={styles.metricValue}>{metrics.eyeContact}%</div>
          <div style={styles.metricLabel}>Eye Contact</div>
        </Card>
      </div>

      <div style={styles.mainGrid}>
        {/* Real-time Transcript */}
        <div style={styles.transcriptPanel}>
          <h3 style={{ color: '#e2e8f0', marginBottom: '1rem' }}>📝 Live Transcript</h3>
          {[
            { speaker: 'AI', text: 'Can you explain the difference between let and var?', time: '00:32' },
            { speaker: 'You', text: 'The main difference is that let has block scope...', time: '00:45' },
            { speaker: 'AI', text: 'Great! Now can you give an example of a closure?', time: '01:20' },
            { speaker: 'You', text: 'A closure is when a function remembers...', time: '01:35' },
          ].map((item, i) => (
            <div key={i} style={{...styles.transcriptItem, background: item.speaker === 'AI' ? 'rgba(102,126,234,0.1)' : 'rgba(40,167,69,0.1)' }}>
              <span style={{ color: item.speaker === 'AI' ? '#667eea' : '#28a745', fontWeight: 600 }}>{item.speaker}:</span>
              <div>
                <span style={{ color: '#e2e8f0' }}>{item.text}</span>
                <span style={{ color: '#718096', fontSize: '0.8rem', marginLeft: '0.5rem' }}>{item.time}</span>
              </div>
            </div>
          ))}
        </div>

        {/* AI Suggestions */}
        <div>
          <h3 style={{ color: '#e2e8f0', marginBottom: '1rem' }}>💡 Real-time Suggestions</h3>
          {suggestions.map((suggestion, i) => (
            <Card key={i} style={{
              ...styles.suggestionCard,
              background: suggestion.type === 'positive' ? 'rgba(40,167,69,0.1)' :
                          suggestion.type === 'improvement' ? 'rgba(255,193,7,0.1)' : 'rgba(102,126,234,0.1)',
              border: `1px solid ${suggestion.type === 'positive' ? 'rgba(40,167,69,0.3)' :
                                  suggestion.type === 'improvement' ? 'rgba(255,193,7,0.3)' : 'rgba(102,126,234,0.3)'}`
            }}>
              <span>{suggestion.type === 'positive' ? '✅' : suggestion.type === 'improvement' ? '⚠️' : '💡'}</span>
              <span style={{ color: '#e2e8f0' }}>{suggestion.text}</span>
            </Card>
          ))}

          {/* Overall Score Ring */}
          <div style={{ ...styles.scoreRing, marginTop: '2rem' }}>
            <ProgressRing progress={metrics.overallScore} size={120} color="#667eea" />
            <div style={{ textAlign: 'center' }}>
              <div style={{ color: '#e2e8f0', fontWeight: 700, fontSize: '1.2rem' }}>Overall Score</div>
              <div style={{ color: '#667eea', fontSize: '0.9rem' }}>Keep going! You're doing great!</div>
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }`}</style>
    </div>
  );
};

export default LiveFeedbackPage;