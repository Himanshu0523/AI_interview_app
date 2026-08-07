// src/utils/scoreCalculator.js
export const calculateInterviewScore = (answers, metrics) => {
  const weights = {
    technicalAccuracy: 0.4,
    communication: 0.3,
    problemSolving: 0.2,
    codeQuality: 0.1,
  };

  const scores = {
    technicalAccuracy: metrics.technicalAccuracy || 0,
    communication: metrics.communication || 0,
    problemSolving: metrics.problemSolving || 0,
    codeQuality: metrics.codeQuality || 0,
  };

  return Object.entries(weights).reduce((total, [key, weight]) => {
    return total + (scores[key] * weight);
  }, 0);
};

export const getPerformanceLevel = (score) => {
  if (score >= 90) return 'Excellent';
  if (score >= 75) return 'Good';
  if (score >= 60) return 'Average';
  return 'Needs Improvement';
};