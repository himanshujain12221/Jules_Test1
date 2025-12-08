// src/analysis.js
require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function analyzeAnswer(topic, studentAnswer) {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

  const prompt = `
    Analyze the following student's answer for a given topic and identify the misconception.
    Provide the output in a JSON format with the following keys:
    "misconception", "what_the_student_thinks", "correct_concept", "step_by_step", "practice_questions".

    Topic: ${topic}
    Student's Answer: ${studentAnswer}
  `;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = await response.text();

  try {
    // The Gemini API might return the JSON wrapped in markdown.
    const jsonText = text.replace(/```json\n/g, '').replace(/\n```/g, '');
    return JSON.parse(jsonText);
  } catch (error) {
    console.error('Error parsing JSON from Gemini API:', error);
    // You might want to return a more structured error or a fallback response
    return {
      error: "Failed to parse the analysis from the AI. The response might not be valid JSON.",
      rawResponse: text,
    };
  }
}

module.exports = analyzeAnswer;
