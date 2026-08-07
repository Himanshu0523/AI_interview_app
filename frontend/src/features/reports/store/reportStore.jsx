import React, { createContext, useContext, useState, useCallback } from 'react';

const ReportContext = createContext();

export const ReportProvider = ({ children }) => {
  const [reports, setReports] = useState([]);
  const [currentReport, setCurrentReport] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchReports = useCallback(async () => {
    setIsLoading(true);
    setTimeout(() => {
      setReports([
        { id: 1, date: '2024-01-15', score: 85, skill: 'JavaScript' },
        { id: 2, date: '2024-01-10', score: 78, skill: 'Python' },
      ]);
      setIsLoading(false);
    }, 1000);
  }, []);

  const fetchReportById = useCallback(async (id) => {
    setIsLoading(true);
    setTimeout(() => {
      setCurrentReport({
        id,
        overallScore: 85,
        sections: [],
        strengths: [],
        improvements: [],
      });
      setIsLoading(false);
    }, 1000);
  }, []);

  return (
    <ReportContext.Provider value={{
      reports,
      currentReport,
      isLoading,
      fetchReports,
      fetchReportById,
    }}>
      {children}
    </ReportContext.Provider>
  );
};

export const useReportStore = () => {
  const context = useContext(ReportContext);
  if (!context) {
    throw new Error('useReportStore must be used within ReportProvider');
  }
  return context;
};