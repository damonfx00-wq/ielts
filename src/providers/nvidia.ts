import { LLMProvider, parseJSONResponse } from './llm';
import { ReadingTest, TestResult } from '../types/test';
import { getGenerationPrompt, getEvaluationPrompt } from '../lib/prompts';

export class NvidiaProvider implements LLMProvider {
  async generateReadingTest(targetBand: number, topic: string, apiKey: string): Promise<ReadingTest> {
    const prompt = getGenerationPrompt(targetBand, topic);
    
    // Using the NVIDIA NIM endpoint structure (OpenAI compatible)
    const response = await fetch('/api/proxy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        url: 'https://integrate.api.nvidia.com/v1/chat/completions',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: {
          model: 'meta/llama-3.1-70b-instruct',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.7,
          max_tokens: 4096,
          response_format: { type: 'json_object' }
        }
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`NVIDIA API Error: ${response.status} - ${errorText}`);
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
        url: 'https://integrate.api.nvidia.com/v1/chat/completions',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: {
          model: 'meta/llama-3.1-70b-instruct',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.2,
          max_tokens: 2048,
          response_format: { type: 'json_object' }
        }
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`NVIDIA API Error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    const result = parseJSONResponse(data.choices[0].message.content);
    return result;
  }
}
