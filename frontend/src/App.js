import React, { useState } from 'react';
import './App.css';

function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [emoji, setEmoji] = useState('');

  const handleAnalyze = () => {
    fetch('http://localhost:3001/analyze', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text }),
    })
      .then((response) => response.json())
      .then((data) => {
        setResult(data);
        if (data.score > 5) {
          setEmoji('😄');
        } else if (data.score > 0) {
          setEmoji('😊');
        } else if (data.score < -5) {
          setEmoji('😠');
        } else if (data.score < 0) {
          setEmoji('😞');
        } else {
          setEmoji('😐');
        }
      })
      .catch((error) => console.error('Error:', error));
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>VibeCheck</h1>
        <div className="content-container">
          <textarea
            rows="10"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter text to analyze..."
          />
          {result && (
            <div className="result">
              <h2>Analysis Result</h2>
              <p style={{ fontSize: '4em' }}>{emoji}</p>
              <p><strong>Score:</strong> {result.score}</p>
              <p><strong>Comparative:</strong> {result.comparative}</p>
            </div>
          )}
        </div>
        <button onClick={handleAnalyze}>Analyze Sentiment</button>
      </header>
    </div>
  );
}

export default App;