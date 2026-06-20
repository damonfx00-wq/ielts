export const getGenerationPrompt = (targetBand: number, topic: string) => `
You are an expert IELTS examiner and content creator. Create a complete IELTS Academic Reading Test.
Target Band Score: ${targetBand}
Topic Area: ${topic}

Requirements based on Target Band ${targetBand}:
- Band 5: 600-800 words, simple vocabulary
- Band 6: 900-1200 words, moderate vocabulary
- Band 7: 1200-1500 words, academic vocabulary
- Band 8-9: 1500-2200 words, complex structures

You must generate exactly 15 questions in total, distributed across these types:
- multiple_choice
- true_false_not_given
- matching_headings
- fill_in_the_blanks

Return ONLY a valid JSON object matching this exact structure:
{
  "id": "unique-test-id",
  "title": "Title of the Passage",
  "passage": "Full reading passage text here. Use markdown for paragraphs and headings.",
  "wordCount": 1200,
  "difficulty": ${targetBand},
  "questions": [
    {
      "id": "q1",
      "type": "multiple_choice",
      "questionText": "What is the main idea of paragraph 1?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": "Option A"
    },
    {
      "id": "q2",
      "type": "true_false_not_given",
      "questionText": "The author believes that AI will replace doctors completely.",
      "correctAnswer": "False"
    }
  ]
}
`;

export const getEvaluationPrompt = (passage: string, questions: any[], userAnswers: Record<string, string>) => `
You are an expert IELTS examiner. Evaluate the student's answers for an IELTS Reading test.

Here are the questions and correct answers:
${JSON.stringify(questions, null, 2)}

Here are the student's answers:
${JSON.stringify(userAnswers, null, 2)}

Evaluate each answer. If the student made a minor spelling mistake in a fill-in-the-blank but it's clearly the right word, you may mark it correct. For multiple choice and true/false, it must be exact.

Return ONLY a valid JSON object with the evaluation results matching this exact structure:
{
  "score": 10,
  "totalQuestions": 15,
  "accuracy": 66.6,
  "estimatedBand": 6.5,
  "timeTakenMs": 0,
  "feedback": [
    {
      "questionId": "q1",
      "isCorrect": true,
      "userAnswer": "Option A",
      "correctAnswer": "Option A",
      "explanation": "Paragraph 1 clearly states..."
    }
  ]
}
`;
