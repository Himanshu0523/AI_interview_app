import React from 'react';
import Card from '@/shared/ui/Card';

const WeaknessPanel = ({ weaknesses = [] }) => {
  const styles = {
    container: {
      padding: '1.5rem',
    },
    title: {
      color: '#ffc107',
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
      background: 'rgba(255, 193, 7, 0.05)',
      borderRadius: '0.8rem',
      borderLeft: '3px solid #ffc107',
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
        <span>🔧</span> Areas for Improvement
      </h3>
      <div style={styles.list}>
        {weaknesses.length > 0 ? (
          weaknesses.map((weakness, index) => (
            <div key={index} style={styles.item}>
              <span style={styles.icon}>📝</span>
              <span style={styles.text}>{weakness}</span>
            </div>
          ))
        ) : (
          <p style={{ color: '#a0aec0' }}>No areas for improvement recorded yet.</p>
        )}
      </div>
    </Card>
  );
};

export default WeaknessPanel;