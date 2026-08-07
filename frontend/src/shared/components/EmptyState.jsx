// src/shared/components/EmptyState.jsx
import React from 'react';
import Button from '@/shared/ui/Button';

const EmptyState = ({ 
  icon = '📭', 
  title = 'No data found', 
  description = 'There is nothing to display here yet.',
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
}) => {
  const styles = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '4rem 2rem',
      textAlign: 'center',
      minHeight: '300px',
    },
    icon: {
      fontSize: '4rem',
      marginBottom: '1.5rem',
      animation: 'float 3s ease-in-out infinite',
    },
    title: {
      fontSize: '1.5rem',
      fontWeight: 600,
      color: '#e2e8f0',
      marginBottom: '0.5rem',
    },
    description: {
      color: '#a0aec0',
      marginBottom: '2rem',
      maxWidth: '400px',
      lineHeight: 1.6,
    },
    actions: {
      display: 'flex',
      gap: '1rem',
      flexWrap: 'wrap',
      justifyContent: 'center',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.icon}>{icon}</div>
      <h3 style={styles.title}>{title}</h3>
      <p style={styles.description}>{description}</p>
      <div style={styles.actions}>
        {actionLabel && onAction && (
          <Button variant="primary" size="large" onClick={onAction}>
            {actionLabel}
          </Button>
        )}
        {secondaryActionLabel && onSecondaryAction && (
          <Button variant="secondary" size="large" onClick={onSecondaryAction}>
            {secondaryActionLabel}
          </Button>
        )}
      </div>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
};

export default EmptyState;