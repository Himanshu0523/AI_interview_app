// src/app/providers.jsx
import React from 'react';
import { AuthProvider } from '@/features/auth/store/authStore';
import { InterviewProvider } from '@/features/interview/store/interviewStore';
import { ResumeProvider } from '@/features/resume/store/resumeStore';
import { ReportProvider } from '@/features/reports/store/reportStore';
import { UIProvider } from '@/store/uiStore';

export const Providers = ({ children }) => {
  return (
    <UIProvider>
      <AuthProvider>
        <ResumeProvider>
          <InterviewProvider>
            <ReportProvider>
              {children}
            </ReportProvider>
          </InterviewProvider>
        </ResumeProvider>
      </AuthProvider>
    </UIProvider>
  );
};