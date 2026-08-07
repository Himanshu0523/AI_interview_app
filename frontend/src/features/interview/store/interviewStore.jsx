import React, { createContext, useContext, useState, useCallback } from 'react';

const InterviewContext = createContext();

export const InterviewProvider = ({ children }) => {
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [interviewState, setInterviewState] = useState('idle');

  const addAnswer = useCallback((answer) => {
    setAnswers(prev => [...prev, answer]);
  }, []);

  const resetInterview = useCallback(() => {
    setCurrentQuestion(null);
    setQuestions([]);
    setAnswers([]);
    setInterviewState('idle');
  }, []);

  return (
    <InterviewContext.Provider value={{
      currentQuestion,
      questions,
      answers,
      interviewState,
      setCurrentQuestion,
      setQuestions,
      addAnswer,
      setInterviewState,
      resetInterview,
    }}>
      {children}
    </InterviewContext.Provider>
  );
};

export const useInterviewStore = () => {
  const context = useContext(InterviewContext);
  if (!context) {
    throw new Error('useInterviewStore must be used within InterviewProvider');
  }
  return context;
};