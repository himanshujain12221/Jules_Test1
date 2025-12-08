// server.js
const express = require('express');
const cors = require('cors');
const path = require('path');
const analyzeAnswer = require('./src/analysis');

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Serve the frontend in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'public')));
}

app.post('/api/analyze-answer', async (req, res) => {
  try {
    const { topic, student_answer } = req.body;
    if (!topic || !student_answer) {
      return res.status(400).json({ error: 'Topic and student answer are required.' });
    }
    const analysis = await analyzeAnswer(topic, student_answer);
    res.json(analysis);
  } catch (error) {
    console.error('Error analyzing answer:', error);
    res.status(500).json({ error: 'An error occurred while analyzing the answer.' });
  }
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
