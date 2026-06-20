import { LLMProvider, parseJSONResponse } from './llm';
import { ReadingTest, TestResult } from '../types/test';
import { getGenerationPrompt, getEvaluationPrompt } from '../lib/prompts';

export class OpenAIProvider implements LLMProvider {
  async generateReadingTest(targetBand: number, topic: string, apiKey: string): Promise<ReadingTest> {
    const prompt = getGenerationPrompt(targetBand, topic);
    
    const response = await fetch('/api/proxy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        url: 'https://api.openai.com/v1/chat/completions',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: {
          model: 'gpt-4o', // Or gpt-4-turbo
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.7,
          response_format: { type: 'json_object' }
        }
      })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`OpenAI API Error: ${error.error?.message || response.statusText}`);
    }

    const data = await response.json();
    return parseJSONResponse(data.choices[0].message.content);
  }

  async evaluateAnswers(test: ReadingTest, userAnswers: Record<string, string>, apiKey: string): Promise<TestResult> {
    const prompt = getEvaluationPrompt(test.passage, test.questions, userAnswers);
    
    const response = await fetch('/api/proxy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        url: 'https://api.openai.com/v1/chat/completions',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: {
          model: 'gpt-4o',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.2,
          response_format: { type: 'json_object' }
        }
      })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`OpenAI API Error: ${error.error?.message || response.statusText}`);
    }

    const data = await response.json();
    const result = parseJSONResponse(data.choices[0].message.content);
    // Ensure timeTakenMs is preserved from somewhere, maybe store handles it, or we just default it
    return result;
  }
}
