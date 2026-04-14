'use client';

import { useState, useCallback } from 'react';
import {
  QuestionCategory,
  Difficulty,
  AnswerMode,
  GeneratedQuestion,
  Feedback,
} from '@/lib/types';

type Step = 'config' | 'answering' | 'feedback';

interface InterviewState {
  step: Step;
  category: QuestionCategory;
  difficulty: Difficulty;
  jobDescription: string;
  currentQuestion: GeneratedQuestion | null;
  answerMode: AnswerMode;
  answer: string;
  feedback: Feedback | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: InterviewState = {
  step: 'config',
  category: 'behavioral',
  difficulty: 'medium',
  jobDescription: '',
  currentQuestion: null,
  answerMode: 'free-form',
  answer: '',
  feedback: null,
  isLoading: false,
  error: null,
};

export function useInterview() {
  const [state, setState] = useState<InterviewState>(initialState);

  const setCategory = useCallback((category: QuestionCategory) => {
    setState((s) => ({ ...s, category }));
  }, []);

  const setDifficulty = useCallback((difficulty: Difficulty) => {
    setState((s) => ({ ...s, difficulty }));
  }, []);

  const setJobDescription = useCallback((jobDescription: string) => {
    setState((s) => ({ ...s, jobDescription }));
  }, []);

  const setAnswerMode = useCallback((answerMode: AnswerMode) => {
    setState((s) => ({ ...s, answerMode, answer: '' }));
  }, []);

  const setAnswer = useCallback((answer: string) => {
    setState((s) => ({ ...s, answer }));
  }, []);

  const generateQuestion = useCallback(async () => {
    setState((s) => ({ ...s, isLoading: true, error: null }));

    try {
      const res = await fetch('/api/generate-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: state.category,
          difficulty: state.difficulty,
          jobDescription: state.jobDescription || undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate question');
      }

      const question: GeneratedQuestion = data;
      setState((s) => ({
        ...s,
        currentQuestion: question,
        step: 'answering',
        answer: '',
        answerMode: 'free-form',
        feedback: null,
        isLoading: false,
      }));
    } catch (e) {
      setState((s) => ({
        ...s,
        isLoading: false,
        error: e instanceof Error ? e.message : 'Failed to generate question. Please check your API key and try again.',
      }));
    }
  }, [state.category, state.difficulty, state.jobDescription]);

  const submitAnswer = useCallback(async () => {
    if (!state.currentQuestion || !state.answer) return;

    setState((s) => ({ ...s, isLoading: true, error: null }));

    try {
      const res = await fetch('/api/evaluate-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: state.currentQuestion.question,
          category: state.currentQuestion.category,
          difficulty: state.currentQuestion.difficulty,
          answerMode: state.answerMode,
          answer: state.answer,
          multipleChoiceOptions: state.currentQuestion.multipleChoiceOptions,
          jobDescription: state.jobDescription || undefined,
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to evaluate answer');
      }

      const feedback: Feedback = await res.json();
      setState((s) => ({
        ...s,
        feedback,
        step: 'feedback',
        isLoading: false,
      }));
    } catch {
      setState((s) => ({
        ...s,
        isLoading: false,
        error: 'Failed to evaluate your answer. Please try again.',
      }));
    }
  }, [state.currentQuestion, state.answer, state.answerMode, state.jobDescription]);

  const newQuestion = useCallback(() => {
    setState((s) => ({
      ...s,
      step: 'config',
      currentQuestion: null,
      answer: '',
      feedback: null,
      error: null,
    }));
  }, []);

  const tryAgain = useCallback(() => {
    setState((s) => ({
      ...s,
      step: 'answering',
      answer: '',
      feedback: null,
      error: null,
    }));
  }, []);

  return {
    state,
    setCategory,
    setDifficulty,
    setJobDescription,
    setAnswerMode,
    setAnswer,
    generateQuestion,
    submitAnswer,
    newQuestion,
    tryAgain,
  };
}
