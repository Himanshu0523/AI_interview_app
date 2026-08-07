
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import Button from '@/shared/ui/Button';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuthStore();
  const navigate = useNavigate();

  const styles = {
    nav: {
      background: 'rgba(18, 22, 33, 0.95)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      padding: '1rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
    },
    logo: {
      fontSize: '1.5rem',
      fontWeight: 700,
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      textDecoration: 'none',
    },
    navLinks: {
      display: 'flex',
      gap: '2rem',
      alignItems: 'center',
      listStyle: 'none',
      margin: 0,
      padding: 0,
    },
    link: {
      color: '#a0aec0',
      textDecoration: 'none',
      fontSize: '0.95rem',
      transition: 'color 0.3s ease',
      cursor: 'pointer',
    },
    userSection: {
      display: 'flex',
      gap: '1rem',
      alignItems: 'center',
    },
    username: {
      color: '#a0aec0',
      fontSize: '0.95rem',
    },
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logo}>
        🤖 AI Interview
      </Link>

      <ul style={styles.navLinks}>
        <li>
          <Link to="/" style={styles.link}>Home</Link>
        </li>
        <li>
          <Link to="/about" style={styles.link}>About</Link>
        </li>
        <li>
          <Link to="/pricing" style={styles.link}>Pricing</Link>
        </li>
        <li>
          <Link to="/blog" style={styles.link}>Blog</Link>
        </li>
        {isAuthenticated && (
          <>
            <li>
              <Link to="/dashboard" style={styles.link}>Dashboard</Link>
            </li>
            <li>
              <Link to="/interview" style={styles.link}>Interview</Link>
            </li>
            <li>
              <Link to="/community" style={styles.link}>Community</Link>
            </li>
          </>
        )}
        <li>
          <Link to="/contact" style={styles.link}>Contact</Link>
        </li>
      </ul>

      <div style={styles.userSection}>
        {isAuthenticated ? (
          <>
            <span style={styles.username}>👤 {user?.name || 'User'}</span>
            <Button variant="secondary" size="small" onClick={handleLogout}>
              Logout
            </Button>
          </>
        ) : (
          <>
            <Button variant="secondary" size="small" onClick={() => navigate('/login')}>
              Login
            </Button>
            <Button variant="primary" size="small" onClick={() => navigate('/register')}>
              Sign Up
            </Button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;