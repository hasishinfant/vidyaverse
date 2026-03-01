import { useState, useEffect } from 'react';

/**
 * Dashboard Component
 * Displays user stats, CCI score, and language selector
 */
function Dashboard({ user, onStartPractice, onLogout }) {
  const [language, setLanguage] = useState('en');
  const [cciScore, setCciScore] = useState(85);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    // Extract name from email
    if (user?.email) {
      const name = user.email.split('@')[0];
      setUserName(name.charAt(0).toUpperCase() + name.slice(1));
    }
  }, [user]);

  const languages = {
    en: 'English',
    hi: 'हिंदी (Hindi)',
    ta: 'தமிழ் (Tamil)',
    te: 'తెలుగు (Telugu)',
  };

  const getConfidenceLevel = (score) => {
    if (score >= 80) return { text: 'Excellent', color: '#51cf66' };
    if (score >= 60) return { text: 'Good', color: '#ffd43b' };
    if (score >= 40) return { text: 'Fair', color: '#ff922b' };
    return { text: 'Needs Work', color: '#ff6b6b' };
  };

  const confidenceLevel = getConfidenceLevel(cciScore);

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        {/* Header */}
        <div style={styles.header}>
          <div>
            <h1 style={styles.welcomeText}>Welcome back, {userName}</h1>
            <p style={styles.emailText}>{user?.email}</p>
          </div>
          <button
            style={styles.logoutButton}
            onClick={onLogout}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.1)';
            }}
          >
            Logout
          </button>
        </div>

        {/* CCI Score Card */}
        <div style={styles.cciCard}>
          <div style={styles.cciHeader}>
            <h2 style={styles.cciTitle}>Confidence & Clarity Index</h2>
            <span
              style={{
                ...styles.confidenceBadge,
                background: confidenceLevel.color,
              }}
            >
              {confidenceLevel.text}
            </span>
          </div>
          <div style={styles.cciScoreContainer}>
            <div style={styles.cciScore}>{cciScore}</div>
            <div style={styles.cciMaxScore}>/ 100</div>
          </div>
          <div style={styles.progressBarContainer}>
            <div
              style={{
                ...styles.progressBar,
                width: `${cciScore}%`,
                background: confidenceLevel.color,
              }}
            ></div>
          </div>
          <p style={styles.cciDescription}>
            Your CCI score reflects your understanding and explanation quality
          </p>
        </div>

        {/* Language Selector */}
        <div style={styles.languageCard}>
          <label style={styles.languageLabel}>Learning Language</label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            style={styles.languageSelect}
          >
            {Object.entries(languages).map(([code, name]) => (
              <option key={code} value={code} style={{ background: '#1a1a2e', color: 'white' }}>
                {name}
              </option>
            ))}
          </select>
        </div>

        {/* Start Practice Button */}
        <button
          style={styles.startButton}
          onClick={onStartPractice}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-3px)';
            e.target.style.boxShadow = '0 12px 24px rgba(0, 0, 0, 0.2)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.15)';
          }}
        >
          Start Practice Session
        </button>

        {/* Stats Grid */}
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <div style={styles.statValue}>24</div>
            <div style={styles.statLabel}>Questions Solved</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statValue}>18</div>
            <div style={styles.statLabel}>Hints Used</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statValue}>92%</div>
            <div style={styles.statLabel}>Accuracy</div>
          </div>
        </div>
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
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '40px',
    flexWrap: 'wrap',
    gap: '20px',
  },
  welcomeText: {
    fontSize: '32px',
    fontWeight: '700',
    color: 'white',
    margin: '0 0 8px 0',
    letterSpacing: '-0.5px',
  },
  emailText: {
    fontSize: '16px',
    color: 'rgba(255, 255, 255, 0.7)',
    margin: 0,
  },
  logoutButton: {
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
  cciCard: {
    background: 'rgba(255, 255, 255, 0.15)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    borderRadius: '24px',
    padding: '40px',
    marginBottom: '30px',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
  },
  cciHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
    flexWrap: 'wrap',
    gap: '15px',
  },
  cciTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: 'white',
    margin: 0,
  },
  confidenceBadge: {
    padding: '6px 16px',
    borderRadius: '20px',
    fontSize: '14px',
    fontWeight: '600',
    color: 'white',
  },
  cciScoreContainer: {
    display: 'flex',
    alignItems: 'baseline',
    marginBottom: '20px',
  },
  cciScore: {
    fontSize: '72px',
    fontWeight: '700',
    color: 'white',
    lineHeight: 1,
    letterSpacing: '-2px',
  },
  cciMaxScore: {
    fontSize: '32px',
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.6)',
    marginLeft: '8px',
  },
  progressBarContainer: {
    width: '100%',
    height: '8px',
    background: 'rgba(255, 255, 255, 0.2)',
    borderRadius: '10px',
    overflow: 'hidden',
    marginBottom: '20px',
  },
  progressBar: {
    height: '100%',
    borderRadius: '10px',
    transition: 'width 0.5s ease',
  },
  cciDescription: {
    fontSize: '15px',
    color: 'rgba(255, 255, 255, 0.7)',
    margin: 0,
  },
  languageCard: {
    background: 'rgba(255, 255, 255, 0.15)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    borderRadius: '24px',
    padding: '30px',
    marginBottom: '30px',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
  },
  languageLabel: {
    display: 'block',
    fontSize: '16px',
    fontWeight: '600',
    color: 'white',
    marginBottom: '12px',
  },
  languageSelect: {
    width: '100%',
    padding: '14px 18px',
    fontSize: '16px',
    borderRadius: '12px',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    background: 'rgba(255, 255, 255, 0.1)',
    color: 'white',
    outline: 'none',
    cursor: 'pointer',
    fontFamily: 'inherit',
    fontWeight: '500',
  },
  startButton: {
    width: '100%',
    padding: '20px',
    fontSize: '18px',
    fontWeight: '600',
    borderRadius: '16px',
    border: 'none',
    background: 'white',
    color: '#667eea',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    marginBottom: '30px',
    boxShadow: '0 8px 16px rgba(0, 0, 0, 0.15)',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
  },
  statCard: {
    background: 'rgba(255, 255, 255, 0.15)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    borderRadius: '20px',
    padding: '30px',
    textAlign: 'center',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
  },
  statValue: {
    fontSize: '36px',
    fontWeight: '700',
    color: 'white',
    marginBottom: '8px',
    letterSpacing: '-1px',
  },
  statLabel: {
    fontSize: '14px',
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '500',
  },
};

export default Dashboard;
