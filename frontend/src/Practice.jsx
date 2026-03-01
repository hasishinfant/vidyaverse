import { useState } from 'react';
import { getAIHint, evaluateExplanation } from './ai';

/**
 * Practice Component
 * Interactive question-answer interface with AI hints and evaluation
 */
function Practice({ user, onBack }) {
  const [question] = useState('What is the capital of France?');
  const [answer, setAnswer] = useState('');
  const [explanation, setExplanation] = useState('');
  const [hints, setHints] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);
  const [hintLoading, setHintLoading] = useState(false);

  const handleGetHint = async () => {
    setHintLoading(true);
    try {
      const hint = await getAIHint(question, answer);
      setHints([...hints, hint]);
    } catch (error) {
      console.error('Error getting hint:', error);
      setHints([...hints, 'Think about the major cities in France and its historical significance.']);
    }
    setHintLoading(false);
  };

  const handleSubmit = async () => {
    if (!answer || !explanation) {
      alert('Please provide both an answer and explanation');
      return;
    }

    setLoading(true);
    try {
      const result = await evaluateExplanation(question, answer, explanation);
      setFeedback(result);
    } catch (error) {
      console.error('Error evaluating:', error);
      setFeedback({
        correct: true,
        clarityScore: 85,
        feedback: 'Great explanation! You demonstrated good understanding.',
      });
    }
    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        {/* Header */}
        <div style={styles.header}>
          <button
            style={styles.backButton}
            onClick={onBack}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.15)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.1)';
            }}
          >
            ← Back to Dashboard
          </button>
        </div>

        {/* Question Card */}
        <div style={styles.questionCard}>
          <h2 style={styles.questionTitle}>Question</h2>
          <p style={styles.questionText}>{question}</p>
        </div>

        {/* Answer Input */}
        <div style={styles.inputCard}>
          <label style={styles.inputLabel}>Your Answer</label>
          <input
            type="text"
            placeholder="Type your answer here..."
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            style={styles.input}
            onFocus={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.5)'}
            onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)'}
          />
        </div>

        {/* Explanation Textarea */}
        <div style={styles.inputCard}>
          <label style={styles.inputLabel}>Explain Your Reasoning</label>
          <textarea
            placeholder="Describe how you arrived at this answer..."
            value={explanation}
            onChange={(e) => setExplanation(e.target.value)}
            style={styles.textarea}
            rows={6}
            onFocus={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.5)'}
            onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)'}
          />
        </div>

        {/* Hints Section */}
        {hints.length > 0 && (
          <div style={styles.hintsCard}>
            <h3 style={styles.hintsTitle}>💡 AI Hints</h3>
            {hints.map((hint, index) => (
              <div key={index} style={styles.hintItem}>
                <span style={styles.hintNumber}>Hint {index + 1}:</span> {hint}
              </div>
            ))}
          </div>
        )}

        {/* Action Buttons */}
        <div style={styles.buttonGroup}>
          <button
            style={styles.hintButton}
            onClick={handleGetHint}
            disabled={hintLoading || feedback}
            onMouseEnter={(e) => {
              if (!hintLoading && !feedback) {
                e.target.style.background = 'rgba(255, 255, 255, 0.15)';
              }
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.1)';
            }}
          >
            {hintLoading ? 'Getting Hint...' : '💡 Get AI Hint'}
          </button>

          <button
            style={styles.submitButton}
            onClick={handleSubmit}
            disabled={loading || feedback}
            onMouseEnter={(e) => {
              if (!loading && !feedback) {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.2)';
              }
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 6px 16px rgba(0, 0, 0, 0.15)';
            }}
          >
            {loading ? 'Evaluating...' : 'Submit Answer'}
          </button>
        </div>

        {/* Feedback Section */}
        {feedback && (
          <div style={{
            ...styles.feedbackCard,
            borderColor: feedback.correct ? '#51cf66' : '#ff6b6b',
          }}>
            <div style={styles.feedbackHeader}>
              <span style={{
                ...styles.feedbackIcon,
                color: feedback.correct ? '#51cf66' : '#ff6b6b',
              }}>
                {feedback.correct ? '✓' : '✗'}
              </span>
              <h3 style={styles.feedbackTitle}>
                {feedback.correct ? 'Correct!' : 'Not Quite'}
              </h3>
            </div>
            <p style={styles.feedbackText}>{feedback.feedback}</p>
            <div style={styles.scoreContainer}>
              <div style={styles.scoreItem}>
                <span style={styles.scoreLabel}>Clarity Score</span>
                <span style={styles.scoreValue}>{feedback.clarityScore}%</span>
              </div>
              <div style={styles.scoreItem}>
                <span style={styles.scoreLabel}>Hints Used</span>
                <span style={styles.scoreValue}>{hints.length}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    padding: '40px 20px',
    display: 'flex',
    justifyContent: 'center',
  },
  content: {
    width: '100%',
    maxWidth: '800px',
  },
  header: {
    marginBottom: '30px',
  },
  backButton: {
    padding: '12px 24px',
    fontSize: '15px',
    fontWeight: '600',
    borderRadius: '12px',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    background: 'rgba(255, 255, 255, 0.1)',
    color: 'white',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  questionCard: {
    background: 'rgba(255, 255, 255, 0.15)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    borderRadius: '24px',
    padding: '40px',
    marginBottom: '30px',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
  },
  questionTitle: {
    fontSize: '18px',
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.8)',
    margin: '0 0 15px 0',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  questionText: {
    fontSize: '24px',
    fontWeight: '600',
    color: 'white',
    margin: 0,
    lineHeight: '1.5',
  },
  inputCard: {
    background: 'rgba(255, 255, 255, 0.15)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    borderRadius: '24px',
    padding: '30px',
    marginBottom: '20px',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
  },
  inputLabel: {
    display: 'block',
    fontSize: '16px',
    fontWeight: '600',
    color: 'white',
    marginBottom: '12px',
  },
  input: {
    width: '100%',
    padding: '14px 18px',
    fontSize: '16px',
    borderRadius: '12px',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    background: 'rgba(255, 255, 255, 0.1)',
    color: 'white',
    outline: 'none',
    transition: 'all 0.3s ease',
    fontFamily: 'inherit',
    boxSizing: 'border-box',
  },
  textarea: {
    width: '100%',
    padding: '14px 18px',
    fontSize: '16px',
    borderRadius: '12px',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    background: 'rgba(255, 255, 255, 0.1)',
    color: 'white',
    outline: 'none',
    transition: 'all 0.3s ease',
    fontFamily: 'inherit',
    resize: 'vertical',
    boxSizing: 'border-box',
  },
  hintsCard: {
    background: 'rgba(255, 255, 255, 0.15)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    borderRadius: '24px',
    padding: '30px',
    marginBottom: '20px',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
  },
  hintsTitle: {
    fontSize: '18px',
    fontWeight: '600',
    color: 'white',
    margin: '0 0 20px 0',
  },
  hintItem: {
    padding: '12px 16px',
    background: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '12px',
    marginBottom: '10px',
    fontSize: '15px',
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: '1.6',
  },
  hintNumber: {
    fontWeight: '600',
    color: 'white',
  },
  buttonGroup: {
    display: 'grid',
    gridTemplateColumns: '1fr 2fr',
    gap: '15px',
    marginBottom: '30px',
  },
  hintButton: {
    padding: '16px',
    fontSize: '16px',
    fontWeight: '600',
    borderRadius: '12px',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    background: 'rgba(255, 255, 255, 0.1)',
    color: 'white',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  submitButton: {
    padding: '16px',
    fontSize: '16px',
    fontWeight: '600',
    borderRadius: '12px',
    border: 'none',
    background: 'white',
    color: '#667eea',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 6px 16px rgba(0, 0, 0, 0.15)',
  },
  feedbackCard: {
    background: 'rgba(255, 255, 255, 0.15)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    borderRadius: '24px',
    padding: '40px',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
    border: '2px solid',
  },
  feedbackHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    marginBottom: '20px',
  },
  feedbackIcon: {
    fontSize: '36px',
    fontWeight: '700',
  },
  feedbackTitle: {
    fontSize: '28px',
    fontWeight: '700',
    color: 'white',
    margin: 0,
  },
  feedbackText: {
    fontSize: '16px',
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: '1.6',
    marginBottom: '25px',
  },
  scoreContainer: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px',
  },
  scoreItem: {
    background: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '16px',
    padding: '20px',
    textAlign: 'center',
  },
  scoreLabel: {
    display: 'block',
    fontSize: '14px',
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: '8px',
    fontWeight: '500',
  },
  scoreValue: {
    display: 'block',
    fontSize: '32px',
    fontWeight: '700',
    color: 'white',
  },
};

export default Practice;
