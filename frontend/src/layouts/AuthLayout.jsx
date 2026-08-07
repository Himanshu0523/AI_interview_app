// src/layouts/AuthLayout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
  const styles = {
    container: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(145deg, #0b0f1a 0%, #1a1f2f 100%)',
      padding: '2rem',
    },
    card: {
      background: 'rgba(18, 22, 33, 0.95)',
      backdropFilter: 'blur(20px)',
      borderRadius: '2rem',
      padding: '3rem',
      maxWidth: '450px',
      width: '100%',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;