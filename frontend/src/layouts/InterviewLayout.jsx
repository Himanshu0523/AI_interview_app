// src/layouts/InterviewLayout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import InterviewTimer from '../features/interview/components/InterviewTimer';
import ProgressBar from '../features/interview/components/ProgressBar';

const InterviewLayout = () => {
  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#0b0f1a',
      color: 'white',
      padding: '1rem'
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '1rem',
        padding: '0 1rem'
      }}>
        <ProgressBar />
        <InterviewTimer />
      </div>
      <Outlet />
    </div>
  );
};

export default InterviewLayout;