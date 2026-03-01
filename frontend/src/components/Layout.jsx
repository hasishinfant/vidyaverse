import React, { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  BookOpen, 
  BarChart2, 
  Settings, 
  LogOut, 
  ChevronLeft,
  Globe,
  Bell,
  Sparkles,
  Target,
  Trophy,
  Zap
} from 'lucide-react';
import { supabase } from '../supabaseClient';

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard' },
  { icon: BookOpen, label: 'Practice', id: 'practice' },
  { icon: BarChart2, label: 'Analytics', id: 'analytics' },
  { icon: Target, label: 'Goals', id: 'goals' },
  { icon: Trophy, label: 'Achievements', id: 'achievements' },
  { icon: Settings, label: 'Settings', id: 'settings' },
];

const SidebarItem = ({ icon: Icon, label, active, collapsed, onClick }) => (
  <Motion.button
    whileHover={{ x: collapsed ? 0 : 4 }}
    whileTap={{ scale: 0.97 }}
    onClick={onClick}
    style={{
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      gap: collapsed ? 0 : '0.75rem',
      justifyContent: collapsed ? 'center' : 'flex-start',
      padding: collapsed ? '0.75rem' : '0.75rem 1rem',
      borderRadius: '0.875rem',
      border: active ? '1px solid rgba(99, 102, 241, 0.4)' : '1px solid transparent',
      background: active
        ? 'linear-gradient(135deg, rgba(99,102,241,0.2) 0%, rgba(139,92,246,0.15) 100%)'
        : 'transparent',
      color: active ? '#a5b4fc' : 'rgba(148,163,184,0.8)',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      position: 'relative',
      overflow: 'hidden',
    }}
    className="sidebar-item"
  >
    {active && (
      <span style={{
        position: 'absolute',
        left: 0,
        top: '50%',
        transform: 'translateY(-50%)',
        width: '3px',
        height: '60%',
        background: 'linear-gradient(to bottom, #6366f1, #8b5cf6)',
        borderRadius: '0 3px 3px 0',
      }} />
    )}
    <Icon size={20} strokeWidth={active ? 2.5 : 2} />
    <AnimatePresence initial={false}>
      {!collapsed && (
        <Motion.span
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: 'auto' }}
          exit={{ opacity: 0, width: 0 }}
          transition={{ duration: 0.2 }}
          style={{
            fontSize: '0.9rem',
            fontWeight: active ? 600 : 500,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            letterSpacing: '-0.01em',
          }}
        >
          {label}
        </Motion.span>
      )}
    </AnimatePresence>
  </Motion.button>
);

const Layout = ({ children, user }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [activeItem, setActiveItem] = useState('dashboard');

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const sidebarWidth = collapsed ? 72 : 256;

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      width: '100%',
      background: 'linear-gradient(135deg, #020617 0%, #0f172a 50%, #1e1b4b 100%)',
      position: 'relative',
    }}>
      {/* Ambient background blobs */}
      <div style={{
        position: 'fixed',
        top: '10%',
        left: '15%',
        width: 400,
        height: 400,
        background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 0,
      }} />
      <div style={{
        position: 'fixed',
        bottom: '10%',
        right: '10%',
        width: 500,
        height: 500,
        background: 'radial-gradient(circle, rgba(139,92,246,0.10) 0%, transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 0,
      }} />

      {/* ─── SIDEBAR ─── */}
      <Motion.aside
        animate={{ width: sidebarWidth }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          height: '100vh',
          zIndex: 50,
          display: 'flex',
          flexDirection: 'column',
          background: 'rgba(10, 15, 32, 0.85)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderRight: '1px solid rgba(255,255,255,0.06)',
          boxShadow: '4px 0 24px rgba(0,0,0,0.4), inset -1px 0 0 rgba(255,255,255,0.04)',
          overflow: 'hidden',
        }}
      >
        {/* Logo */}
        <div style={{
          padding: collapsed ? '1.5rem 0' : '1.5rem 1.25rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          justifyContent: collapsed ? 'center' : 'flex-start',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          minHeight: '5rem',
        }}>
          <div style={{
            width: 40,
            height: 40,
            borderRadius: '0.875rem',
            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            boxShadow: '0 4px 14px rgba(99,102,241,0.4)',
          }}>
            <Sparkles size={22} color="white" />
          </div>
          <AnimatePresence initial={false}>
            {!collapsed && (
              <Motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                style={{ overflow: 'hidden' }}
              >
                <div style={{
                  fontSize: '1.2rem',
                  fontWeight: 800,
                  background: 'linear-gradient(135deg, #e0e7ff 0%, #a5b4fc 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  letterSpacing: '-0.03em',
                  lineHeight: 1,
                }}>
                  VidyaVerse
                </div>
                <div style={{
                  fontSize: '0.65rem',
                  color: 'rgba(148,163,184,0.6)',
                  fontWeight: 500,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  marginTop: '2px',
                }}>
                  AI Learning
                </div>
              </Motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Collapse Toggle */}
        <div style={{
          padding: '0.75rem',
          display: 'flex',
          justifyContent: collapsed ? 'center' : 'flex-end',
        }}>
          <Motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setCollapsed(!collapsed)}
            style={{
              width: 32,
              height: 32,
              borderRadius: '0.5rem',
              border: '1px solid rgba(255,255,255,0.08)',
              background: 'rgba(255,255,255,0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'rgba(148,163,184,0.7)',
              transition: 'all 0.2s',
            }}
          >
            <Motion.div animate={{ rotate: collapsed ? 180 : 0 }} transition={{ duration: 0.3 }}>
              <ChevronLeft size={16} />
            </Motion.div>
          </Motion.button>
        </div>

        {/* Nav label */}
        {!collapsed && (
          <div style={{
            padding: '0.25rem 1.25rem',
            fontSize: '0.65rem',
            fontWeight: 700,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'rgba(148,163,184,0.4)',
            marginBottom: '0.25rem',
          }}>
            Navigation
          </div>
        )}

        {/* Nav Items */}
        <nav style={{ flex: 1, padding: '0.25rem 0.75rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          {NAV_ITEMS.map((item) => (
            <SidebarItem
              key={item.id}
              icon={item.icon}
              label={item.label}
              active={activeItem === item.id}
              collapsed={collapsed}
              onClick={() => setActiveItem(item.id)}
            />
          ))}
        </nav>

        {/* User Profile + Logout */}
        <div style={{
          padding: '0.75rem',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
        }}>
          {/* User avatar row */}
          {!collapsed && (
            <Motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.75rem 0.5rem',
                borderRadius: '0.875rem',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <div style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.85rem',
                fontWeight: 700,
                color: 'white',
                flexShrink: 0,
                border: '2px solid rgba(255,255,255,0.1)',
              }}>
                {user?.email?.[0]?.toUpperCase() || 'U'}
              </div>
              <div style={{ overflow: 'hidden', flex: 1 }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#e2e8f0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {user?.email?.split('@')[0] || 'User'}
                </div>
                <div style={{ fontSize: '0.65rem', color: 'rgba(148,163,184,0.5)', marginTop: '1px' }}>
                  Free Plan
                </div>
              </div>
              <div style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: '#10b981',
                boxShadow: '0 0 6px rgba(16,185,129,0.5)',
                flexShrink: 0,
              }} />
            </Motion.div>
          )}
          {collapsed && (
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              marginBottom: '0.25rem',
            }}>
              <div style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.85rem',
                fontWeight: 700,
                color: 'white',
                border: '2px solid rgba(255,255,255,0.1)',
              }}>
                {user?.email?.[0]?.toUpperCase() || 'U'}
              </div>
            </div>
          )}

          <Motion.button
            whileHover={{ backgroundColor: 'rgba(239,68,68,0.1)', borderColor: 'rgba(239,68,68,0.3)', color: '#f87171' }}
            whileTap={{ scale: 0.97 }}
            onClick={handleLogout}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              justifyContent: collapsed ? 'center' : 'flex-start',
              padding: collapsed ? '0.75rem' : '0.75rem 1rem',
              borderRadius: '0.875rem',
              border: '1px solid rgba(255,255,255,0.06)',
              background: 'rgba(255,255,255,0.02)',
              color: 'rgba(148,163,184,0.7)',
              cursor: 'pointer',
              fontSize: '0.9rem',
              fontWeight: 500,
              width: '100%',
              transition: 'all 0.2s ease',
            }}
          >
            <LogOut size={18} />
            <AnimatePresence initial={false}>
              {!collapsed && (
                <Motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  style={{ whiteSpace: 'nowrap', overflow: 'hidden' }}
                >
                  Log Out
                </Motion.span>
              )}
            </AnimatePresence>
          </Motion.button>
        </div>
      </Motion.aside>

      {/* ─── MAIN CONTENT ─── */}
      <Motion.div
        animate={{ marginLeft: sidebarWidth }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          minWidth: 0,
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Top Header Bar */}
        <header style={{
          position: 'sticky',
          top: 0,
          zIndex: 40,
          height: '4.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 2rem',
          background: 'rgba(10, 15, 32, 0.75)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          boxShadow: '0 1px 20px rgba(0,0,0,0.3)',
        }}>
          {/* Left: Page title */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              boxShadow: '0 0 10px rgba(99,102,241,0.6)',
            }} />
            <h2 style={{
              fontSize: '1.1rem',
              fontWeight: 700,
              color: '#e2e8f0',
              letterSpacing: '-0.02em',
            }}>
              {NAV_ITEMS.find(i => i.id === activeItem)?.label || 'Dashboard'}
            </h2>
          </div>

          {/* Right: Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {/* Language picker */}
            <button style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.4rem 0.875rem',
              borderRadius: '0.625rem',
              border: '1px solid rgba(255,255,255,0.08)',
              background: 'rgba(255,255,255,0.04)',
              color: '#94a3b8',
              cursor: 'pointer',
              fontSize: '0.8rem',
              fontWeight: 500,
              transition: 'all 0.2s',
            }}>
              <Globe size={15} color="#6366f1" />
              English
            </button>

            {/* Notification bell */}
            <button style={{
              position: 'relative',
              width: 38,
              height: 38,
              borderRadius: '0.625rem',
              border: '1px solid rgba(255,255,255,0.08)',
              background: 'rgba(255,255,255,0.04)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#94a3b8',
            }}>
              <Bell size={17} />
              <span style={{
                position: 'absolute',
                top: 7,
                right: 7,
                width: 7,
                height: 7,
                background: '#ef4444',
                borderRadius: '50%',
                border: '2px solid #0a0f20',
              }} />
            </button>

            {/* User avatar */}
            <div style={{
              width: 38,
              height: 38,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.85rem',
              fontWeight: 700,
              color: 'white',
              border: '2px solid rgba(255,255,255,0.12)',
              cursor: 'pointer',
              boxShadow: '0 3px 10px rgba(99,102,241,0.35)',
            }}>
              {user?.email?.[0]?.toUpperCase() || 'U'}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main style={{
          flex: 1,
          padding: '2rem',
          overflowY: 'auto',
        }}>
          {children}
        </main>
      </Motion.div>
    </div>
  );
};

export default Layout;
