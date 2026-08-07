import { useState, useCallback } from 'react';
import { useInterviewStore } from '../store/interviewStore';

export const useInterview = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { currentQuestion, setCurrentQuestion, addAnswer, setInterviewState, interviewState } = useInterviewStore();

  const startInterview = useCallback(async (config) => {
    setIsLoading(true);
    try {
      setCurrentQuestion({ id: 1, text: `Explain closures in ${config.skill}.`, difficulty: config.difficulty, type: 'technical' });
      setInterviewState('in-progress');
    } finally { setIsLoading(false); }
  }, [setCurrentQuestion, setInterviewState]);

  const submitAnswer = useCallback((answer) => {
    addAnswer({ questionId: currentQuestion?.id, answer, timestamp: new Date() });
    setCurrentQuestion({ id: (currentQuestion?.id || 0) + 1, text: 'What is event delegation?', difficulty: 'Medium', type: 'technical' });
  }, [currentQuestion, addAnswer, setCurrentQuestion]);

  const endInterview = useCallback(async () => {
    setIsLoading(true);
    try { setInterviewState('completed'); return { score: 85 }; }
    finally { setIsLoading(false); }
  }, [setInterviewState]);

  return { currentQuestion, interviewState, isLoading, startInterview, submitAnswer, endInterview };
};