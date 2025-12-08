// tests/analysis.test.js
const analyzeAnswer = require('../src/analysis');

jest.mock('@google/generative-ai', () => {
  const mockGenerateContent = jest.fn().mockResolvedValue({
    response: {
      text: () => JSON.stringify({
        misconception: 'Test Misconception',
        what_the_student_thinks: 'Test Student Thought',
        correct_concept: 'Test Correct Concept',
        step_by_step: ['Step 1', 'Step 2'],
        practice_questions: ['Q1', 'Q2'],
      }),
    },
  });

  return {
    GoogleGenerativeAI: jest.fn(() => ({
      getGenerativeModel: jest.fn(() => ({
        generateContent: mockGenerateContent,
      })),
    })),
  };
});

describe('analyzeAnswer', () => {
  it('should return a structured analysis of the student answer', async () => {
    const topic = 'Test Topic';
    const studentAnswer = 'Test Answer';
    const result = await analyzeAnswer(topic, studentAnswer);

    expect(result).toHaveProperty('misconception', 'Test Misconception');
    expect(result).toHaveProperty('what_the_student_thinks', 'Test Student Thought');
    expect(result).toHaveProperty('correct_concept', 'Test Correct Concept');
    expect(result.step_by_step).toEqual(['Step 1', 'Step 2']);
    expect(result.practice_questions).toEqual(['Q1', 'Q2']);
  });
});
