import React from 'react';
import Card from '@/shared/ui/Card';

const StrengthPanel = ({ strengths = [] }) => {
  const styles = {
    container: {
      padding: '1.5rem',
    },
    title: {
      color: '#28a745',
      fontWeight: 600,
      fontSize: '1.2rem',
      marginBottom: '1rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
    },
    list: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.8rem',
    },
    item: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.8rem',
      padding: '0.8rem',
      background: 'rgba(40, 167, 69, 0.05)',
      borderRadius: '0.8rem',
      borderLeft: '3px solid #28a745',
    },
    icon: {
      fontSize: '1.2rem',
    },
    text: {
      color: '#e2e8f0',
      fontSize: '0.95rem',
    },
  };

  return (
    <Card style={styles.container}>
      <h3 style={styles.title}>
        <span>✅</span> Strengths
      </h3>
      <div style={styles.list}>
        {strengths.length > 0 ? (
          strengths.map((strength, index) => (
            <div key={index} style={styles.item}>
              <span style={styles.icon}>💪</span>
              <span style={styles.text}>{strength}</span>
            </div>
          ))
        ) : (
          <p style={{ color: '#a0aec0' }}>No strengths recorded yet.</p>
        )}
      </div>
    </Card>
  );
};

export default StrengthPanel;