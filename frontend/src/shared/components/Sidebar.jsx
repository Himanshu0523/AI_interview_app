import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useUIStore } from '@/store/uiStore';

const Sidebar = () => {
  const location = useLocation();
  const { isSidebarOpen, toggleSidebar } = useUIStore();

  const menuItems = [
    { path: '/dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/interview', icon: '🎯', label: 'Start Interview' },
    { path: '/resume', icon: '📄', label: 'My Resume' },
    { path: '/resume-builder', icon: '✏️', label: 'Resume Builder' },
    { path: '/skill-gap', icon: '🎯', label: 'Skill Gap Analysis' },
    { path: '/schedule', icon: '📅', label: 'Schedule' },
    { path: '/community', icon: '👥', label: 'Community' },
    { path: '/profile', icon: '👤', label: 'Profile' },
    { path: '/settings', icon: '⚙️', label: 'Settings' },
  ];

  const styles = {
    sidebar: {
      width: isSidebarOpen ? '280px' : '0px',
      minWidth: isSidebarOpen ? '280px' : '0px',
      background: 'rgba(18, 22, 33, 0.95)',
      backdropFilter: 'blur(10px)',
      borderRight: '1px solid rgba(255, 255, 255, 0.1)',
      padding: isSidebarOpen ? '1.5rem 1rem' : '0',
      transition: 'all 0.3s ease',
      overflow: 'hidden',
      minHeight: 'calc(100vh - 70px)',
    },
    toggleBtn: {
      position: 'absolute',
      top: '80px',
      left: isSidebarOpen ? '260px' : '10px',
      zIndex: 1001,
      width: '30px',
      height: '30px',
      borderRadius: '50%',
      background: '#667eea',
      border: 'none',
      color: 'white',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1rem',
      transition: 'all 0.3s ease',
    },
    menuList: {
      listStyle: 'none',
      display: 'flex',
      flexDirection: 'column',
      gap: '0.3rem',
      padding: 0,
      margin: 0,
    },
    menuItem: {
      padding: '0.8rem 1rem',
      borderRadius: '0.8rem',
      textDecoration: 'none',
      color: '#a0aec0',
      display: 'flex',
      alignItems: 'center',
      gap: '0.8rem',
      transition: 'all 0.3s ease',
      fontSize: '0.95rem',
    },
    activeMenuItem: {
      background: 'rgba(102, 126, 234, 0.2)',
      color: '#667eea',
      fontWeight: 600,
    },
    sectionTitle: {
      color: '#718096',
      fontSize: '0.75rem',
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '1px',
      padding: '0.8rem 1rem',
      marginTop: '1rem',
    },
  };

  return (
    <>
      <button
        style={styles.toggleBtn}
        onClick={toggleSidebar}
        title={isSidebarOpen ? 'Close sidebar' : 'Open sidebar'}
      >
        {isSidebarOpen ? '◀' : '▶'}
      </button>

      <aside style={styles.sidebar}>
        {isSidebarOpen && (
          <>
            <div style={styles.sectionTitle}>Main Menu</div>
            <ul style={styles.menuList}>
              {menuItems.slice(0, 3).map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    style={{
                      ...styles.menuItem,
                      ...(location.pathname === item.path ? styles.activeMenuItem : {}),
                    }}
                    onMouseEnter={(e) => {
                      if (location.pathname !== item.path) {
                        e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (location.pathname !== item.path) {
                        e.target.style.background = 'transparent';
                      }
                    }}
                  >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div style={styles.sectionTitle}>Tools</div>
            <ul style={styles.menuList}>
              {menuItems.slice(3, 7).map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    style={{
                      ...styles.menuItem,
                      ...(location.pathname === item.path ? styles.activeMenuItem : {}),
                    }}
                    onMouseEnter={(e) => {
                      if (location.pathname !== item.path) {
                        e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (location.pathname !== item.path) {
                        e.target.style.background = 'transparent';
                      }
                    }}
                  >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div style={styles.sectionTitle}>Account</div>
            <ul style={styles.menuList}>
              {menuItems.slice(7).map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    style={{
                      ...styles.menuItem,
                      ...(location.pathname === item.path ? styles.activeMenuItem : {}),
                    }}
                    onMouseEnter={(e) => {
                      if (location.pathname !== item.path) {
                        e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (location.pathname !== item.path) {
                        e.target.style.background = 'transparent';
                      }
                    }}
                  >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </aside>
    </>
  );
};

export default Sidebar;