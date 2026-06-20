import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ProviderType, ReadingTest, TestResult } from '../types/test';

interface TestState {
  // Config
  apiKey: string;
  provider: ProviderType;
  targetBand: number;
  topic: string;
  
  // Test Data
  currentTest: ReadingTest | null;
  answers: Record<string, string>;
  testStatus: 'idle' | 'in_progress' | 'completed';
  timeRemaining: number; // in seconds
  testResult: TestResult | null;

  // Actions
  setApiKey: (key: string) => void;
  setProvider: (provider: ProviderType) => void;
  setTargetBand: (band: number) => void;
  setTopic: (topic: string) => void;
  startTest: (test: ReadingTest) => void;
  setAnswer: (questionId: string, answer: string) => void;
  setTimeRemaining: (time: number) => void;
  submitTest: (result: TestResult) => void;
  resetTest: () => void;
  clearAllData: () => void;
}

export const useTestStore = create<TestState>()(
  persist(
    (set) => ({
      apiKey: '',
      provider: 'openai',
      targetBand: 7,
      topic: 'Mixed',
      
      currentTest: null,
      answers: {},
      testStatus: 'idle',
      timeRemaining: 60 * 60, // 60 minutes default
      testResult: null,

      setApiKey: (key) => set({ apiKey: key }),
      setProvider: (provider) => set({ provider }),
      setTargetBand: (targetBand) => set({ targetBand }),
      setTopic: (topic) => set({ topic }),
      
      startTest: (test) => set({ 
        currentTest: test, 
        answers: {}, 
        testStatus: 'in_progress',
        timeRemaining: 60 * 60,
        testResult: null
      }),
      
      setAnswer: (questionId, answer) => set((state) => ({
        answers: { ...state.answers, [questionId]: answer }
      })),
      
      setTimeRemaining: (time) => set({ timeRemaining: time }),
      
      submitTest: (result) => set({
        testStatus: 'completed',
        testResult: result
      }),
      
      resetTest: () => set({
        currentTest: null,
        answers: {},
        testStatus: 'idle',
        timeRemaining: 60 * 60,
        testResult: null
      }),
      
      clearAllData: () => set({
        apiKey: '',
        provider: 'openai',
        targetBand: 7,
        topic: 'Mixed',
        currentTest: null,
        answers: {},
        testStatus: 'idle',
        timeRemaining: 60 * 60,
        testResult: null
      })
    }),
    {
      name: 'ielts-test-storage',
      // Only persist configuration, not the in-progress test state so reloading might clear the test but keeps the keys.
      // Actually we can persist everything if we want, but let's just persist everything.
    }
  )
);
