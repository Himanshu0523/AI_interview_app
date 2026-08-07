// src/pages/NotFoundPage.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '@/shared/ui/Button';

const NotFoundPage = () => {
  const navigate = useNavigate();

  const styles = {
    container: {
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(145deg, #0b0f1a 0%, #1a1f2f 100%)',
      padding: '2rem',
      textAlign: 'center',
    },
    errorCode: {
      fontSize: '8rem',
      fontWeight: 800,
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      lineHeight: 1,
      marginBottom: '1rem',
    },
    title: {
      fontSize: '2rem',
      fontWeight: 600,
      color: '#e2e8f0',
      marginBottom: '1rem',
    },
    description: {
      color: '#a0aec0',
      marginBottom: '2rem',
      maxWidth: '400px',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.errorCode}>404</div>
      <h1 style={styles.title}>Page Not Found</h1>
      <p style={styles.description}>
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Button variant="primary" size="large" onClick={() => navigate('/')}>
        🏠 Go Home
      </Button>
    </div>
  );
};

export default NotFoundPage;