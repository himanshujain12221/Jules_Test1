// frontend/src/App.js
import { useState } from 'react';
import './App.css';

function App() {
  const [topic, setTopic] = useState('');
  const [studentAnswer, setStudentAnswer] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const response = await fetch('/api/analyze-answer', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ topic, student_answer: studentAnswer }),
      });

      if (!response.ok) {
        throw new Error('Something went wrong');
      }

      const data = await response.json();
      setAnalysis(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Misconception Detector</h1>
      </header>
      <main>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="topic">Topic</label>
            <input
              id="topic"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Photosynthesis"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="studentAnswer">Student's Answer</label>
            <textarea
              id="studentAnswer"
              value={studentAnswer}
              onChange={(e) => setStudentAnswer(e.target.value)}
              placeholder="e.g., Plants get their food from the soil."
              required
            />
          </div>
          <button type="submit" disabled={loading}>
            {loading ? 'Analyzing...' : 'Analyze Answer'}
          </button>
        </form>

        {error && <div className="error">{error}</div>}

        {analysis && (
          <div className="analysis-results">
            <div className="card">
              <h2>Misconception</h2>
              <p>{analysis.misconception}</p>
            </div>
            <div className="card">
              <h2>What the Student Thinks</h2>
              <p>{analysis.what_the_student_thinks}</p>
            </div>
            <div className="card">
              <h2>Correct Concept</h2>
              <p>{analysis.correct_concept}</p>
            </div>
            <div className="card">
              <h2>Step-by-Step Explanation</h2>
              <ul>
                {analysis.step_by_step.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ul>
            </div>
            <div className="card">
              <h2>Practice Questions</h2>
              <ul>
                {analysis.practice_questions.map((question, index) => (
                  <li key={index}>{question}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
