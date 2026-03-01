import { useState, useEffect } from 'react';
import Login from './Login';
import Dashboard from './Dashboard';
import Practice from './Practice';
import { supabase } from './supabaseClient';

/**
 * Main App Component
 * Handles authentication state and view routing
 */
function App() {
  const [user, setUser] = useState(null);
  const [currentView, setCurrentView] = useState('login');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for active session on mount
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setCurrentView(session?.user ? 'dashboard' : 'login');
      setLoading(false);
    });

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setCurrentView(session?.user ? 'dashboard' : 'login');
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setCurrentView('login');
  };

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.loader}></div>
      </div>
    );
  }

  return (
    <div style={styles.appContainer}>
      {/* Login View */}
      {currentView === 'login' && (
        <Login onLoginSuccess={() => setCurrentView('dashboard')} />
      )}

      {/* Dashboard View */}
      {currentView === 'dashboard' && (
        <Dashboard
          user={user}
          onStartPractice={() => setCurrentView('practice')}
          onLogout={handleLogout}
        />
      )}

      {/* Practice View */}
      {currentView === 'practice' && (
        <Practice
          user={user}
          onBack={() => setCurrentView('dashboard')}
        />
      )}
    </div>
  );
}

const styles = {
  appContainer: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  loadingContainer: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
  loader: {
    width: '50px',
    height: '50px',
    border: '4px solid rgba(255, 255, 255, 0.3)',
    borderTop: '4px solid white',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
};

export default App;
