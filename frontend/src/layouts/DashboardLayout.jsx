// src/layouts/DashboardLayout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '@/shared/components/Navbar';
import Sidebar from '@/shared/components/Sidebar';

const DashboardLayout = () => {
  const styles = {
    container: {
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
    },
    contentWrapper: {
      display: 'flex',
      flex: 1,
    },
    main: {
      flex: 1,
      padding: '2rem',
      background: '#0b0f1a',
    },
  };

  return (
    <div style={styles.container}>
      <Navbar />
      <div style={styles.contentWrapper}>
        <Sidebar />
        <main style={styles.main}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;