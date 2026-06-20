import { ReadingTest, TestResult } from '../types/test';

export interface LLMProvider {
  generateReadingTest(targetBand: number, topic: string, apiKey: string): Promise<ReadingTest>;
  evaluateAnswers(test: ReadingTest, userAnswers: Record<string, string>, apiKey: string): Promise<TestResult>;
}

export const parseJSONResponse = (text: string) => {
  try {
    // Attempt to extract JSON from markdown code blocks
    const match = text.match(/```json\n([\s\S]*?)\n```/);
    if (match && match[1]) {
      return JSON.parse(match[1]);
    }
    // Attempt to parse raw text just in case
    return JSON.parse(text);
  } catch (error) {
    console.error("Failed to parse LLM response:", text);
    throw new Error("Invalid response format from AI.");
  }
};
