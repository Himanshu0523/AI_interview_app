import React from 'react';
import Card from '@/shared/ui/Card';
import Button from '@/shared/ui/Button';

const RecommendationPanel = ({ recommendations = [] }) => {
  const styles = {
    container: {
      padding: '1.5rem',
    },
    title: {
      color: '#667eea',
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
      gap: '1rem',
    },
    item: {
      padding: '1rem',
      background: 'rgba(102, 126, 234, 0.05)',
      borderRadius: '1rem',
      border: '1px solid rgba(102, 126, 234, 0.1)',
    },
    itemHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '0.5rem',
    },
    itemTitle: {
      color: '#e2e8f0',
      fontWeight: 500,
      fontSize: '0.95rem',
    },
    itemDescription: {
      color: '#a0aec0',
      fontSize: '0.85rem',
      lineHeight: 1.5,
    },
    priority: {
      padding: '0.2rem 0.6rem',
      borderRadius: '1rem',
      fontSize: '0.75rem',
      fontWeight: 600,
    },
  };

  const getPriorityStyle = (priority) => {
    switch (priority) {
      case 'High': return { background: 'rgba(220, 53, 69, 0.2)', color: '#dc3545' };
      case 'Medium': return { background: 'rgba(255, 193, 7, 0.2)', color: '#ffc107' };
      case 'Low': return { background: 'rgba(40, 167, 69, 0.2)', color: '#28a745' };
      default: return { background: 'rgba(102, 126, 234, 0.2)', color: '#667eea' };
    }
  };

  return (
    <Card style={styles.container}>
      <h3 style={styles.title}>
        <span>💡</span> Recommendations
      </h3>
      <div style={styles.list}>
        {recommendations.length > 0 ? (
          recommendations.map((rec, index) => (
            <div key={index} style={styles.item}>
              <div style={styles.itemHeader}>
                <span style={styles.itemTitle}>{rec.title}</span>
                {rec.priority && (
                  <span style={{ ...styles.priority, ...getPriorityStyle(rec.priority) }}>
                    {rec.priority}
                  </span>
                )}
              </div>
              <p style={styles.itemDescription}>{rec.description}</p>
            </div>
          ))
        ) : (
          <p style={{ color: '#a0aec0' }}>No recommendations available yet.</p>
        )}
      </div>
    </Card>
  );
};

export default RecommendationPanel;