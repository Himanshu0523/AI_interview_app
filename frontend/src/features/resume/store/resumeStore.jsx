import React, { createContext, useContext, useState, useCallback } from 'react';

const ResumeContext = createContext();

export const ResumeProvider = ({ children }) => {
  const [resume, setResume] = useState(null);
  const [skills, setSkills] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const uploadResume = useCallback((file) => {
    setIsLoading(true);
    setTimeout(() => {
      setResume(file);
      setIsLoading(false);
    }, 2000);
  }, []);

  const analyzeResume = useCallback((extractedSkills) => {
    setSkills(extractedSkills);
  }, []);

  const removeResume = useCallback(() => {
    setResume(null);
    setSkills([]);
  }, []);

  return (
    <ResumeContext.Provider value={{
      resume,
      skills,
      isLoading,
      uploadResume,
      analyzeResume,
      removeResume,
    }}>
      {children}
    </ResumeContext.Provider>
  );
};

export const useResumeStore = () => {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error('useResumeStore must be used within ResumeProvider');
  }
  return context;
};