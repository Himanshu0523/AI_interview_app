import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import Card from '@/shared/ui/Card';
import Button from '@/shared/ui/Button';

const DashboardPage = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const stats = [
    { label: 'Interviews Completed', value: '12', icon: '✅' },
    { label: 'Average Score', value: '85%', icon: '📊' },
    { label: 'Practice Hours', value: '24', icon: '⏱️' },
    { label: 'Skills Improved', value: '8', icon: '📈' },
  ];

  const styles = {
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
    },
    header: {
      marginBottom: '2rem',
    },
    welcome: {
      fontSize: '2rem',
      fontWeight: 700,
      color: '#e2e8f0',
      marginBottom: '0.5rem',
    },
    subtitle: {
      color: '#a0aec0',
      fontSize: '1.1rem',
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '1.5rem',
      marginBottom: '2rem',
    },
    statCard: {
      background: 'rgba(255, 255, 255, 0.05)',
      borderRadius: '1.5rem',
      padding: '1.5rem',
      border: '1px solid rgba(255, 255, 255, 0.1)',
    },
    statValue: {
      fontSize: '2.5rem',
      fontWeight: 700,
      color: '#667eea',
      marginBottom: '0.5rem',
    },
    statLabel: {
      color: '#a0aec0',
      fontSize: '0.9rem',
    },
    actions: {
      display: 'flex',
      gap: '1rem',
      flexWrap: 'wrap',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.welcome}>Welcome back, {user?.name || 'User'}! 👋</h1>
        <p style={styles.subtitle}>Here's your interview preparation overview</p>
      </div>

      <div style={styles.statsGrid}>
        {stats.map((stat, index) => (
          <Card key={index} style={styles.statCard} hoverEffect={true}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{stat.icon}</div>
            <div style={styles.statValue}>{stat.value}</div>
            <div style={styles.statLabel}>{stat.label}</div>
          </Card>
        ))}
      </div>

      <div style={styles.actions}>
        <Button variant="primary" size="large" onClick={() => navigate('/interview')}>
          🎯 Start New Interview
        </Button>
        <Button variant="secondary" size="large" onClick={() => navigate('/resume')}>
          📄 Upload Resume
        </Button>
      </div>
    </div>
  );
};

export default DashboardPage;