import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const styles = {
    footer: {
      background: 'rgba(18, 22, 33, 0.95)',
      borderTop: '1px solid rgba(255, 255, 255, 0.1)',
      padding: '3rem 2rem 1.5rem',
      marginTop: 'auto',
    },
    footerContent: {
      maxWidth: '1200px',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '2rem',
      marginBottom: '2rem',
    },
    footerSection: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.8rem',
    },
    footerTitle: {
      color: '#e2e8f0',
      fontWeight: 600,
      fontSize: '1.1rem',
      marginBottom: '0.5rem',
    },
    footerLink: {
      color: '#a0aec0',
      textDecoration: 'none',
      fontSize: '0.9rem',
      transition: 'color 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
    },
    footerText: {
      color: '#a0aec0',
      fontSize: '0.9rem',
      lineHeight: 1.6,
    },
    copyright: {
      textAlign: 'center',
      color: '#718096',
      paddingTop: '1.5rem',
      borderTop: '1px solid rgba(255, 255, 255, 0.05)',
      fontSize: '0.85rem',
      maxWidth: '1200px',
      margin: '0 auto',
    },
    socialLinks: {
      display: 'flex',
      gap: '1rem',
      marginTop: '0.5rem',
    },
    socialIcon: {
      width: '36px',
      height: '36px',
      borderRadius: '50%',
      background: 'rgba(255, 255, 255, 0.05)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      fontSize: '1.1rem',
      transition: 'all 0.3s ease',
      color: '#a0aec0',
      textDecoration: 'none',
    },
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.footerContent}>
        {/* Company Info */}
        <div style={styles.footerSection}>
          <h4 style={styles.footerTitle}>🤖 AI Interview Platform</h4>
          <p style={styles.footerText}>
            Master your technical interviews with AI-powered practice sessions,
            real-time feedback, and comprehensive skill analysis.
          </p>
          <div style={styles.socialLinks}>
            <a href="#" style={styles.socialIcon} title="Twitter">🐦</a>
            <a href="#" style={styles.socialIcon} title="LinkedIn">💼</a>
            <a href="#" style={styles.socialIcon} title="GitHub">🐙</a>
            <a href="#" style={styles.socialIcon} title="YouTube">📺</a>
          </div>
        </div>

        {/* Quick Links */}
        <div style={styles.footerSection}>
          <h4 style={styles.footerTitle}>Quick Links</h4>
          <Link to="/" style={styles.footerLink}>Home</Link>
          <Link to="/about" style={styles.footerLink}>About Us</Link>
          <Link to="/pricing" style={styles.footerLink}>Pricing</Link>
          <Link to="/blog" style={styles.footerLink}>Blog</Link>
          <Link to="/contact" style={styles.footerLink}>Contact</Link>
        </div>

        {/* Features */}
        <div style={styles.footerSection}>
          <h4 style={styles.footerTitle}>Features</h4>
          <Link to="/interview" style={styles.footerLink}>AI Mock Interviews</Link>
          <Link to="/resume-builder" style={styles.footerLink}>Resume Builder</Link>
          <Link to="/skill-gap" style={styles.footerLink}>Skill Gap Analysis</Link>
          <Link to="/schedule" style={styles.footerLink}>Interview Scheduling</Link>
          <Link to="/community" style={styles.footerLink}>Community</Link>
        </div>

        {/* Support & Legal */}
        <div style={styles.footerSection}>
          <h4 style={styles.footerTitle}>Support & Legal</h4>
          <Link to="/faq" style={styles.footerLink}>📖 FAQ</Link>
          <Link to="/contact" style={styles.footerLink}>📧 Contact Support</Link>
          <Link to="/terms" style={styles.footerLink}>📜 Terms of Service</Link>
          <Link to="/privacy" style={styles.footerLink}>🔒 Privacy Policy</Link>
          <a href="mailto:support@aiinterview.com" style={styles.footerLink}>
            ✉️ support@aiinterview.com
          </a>
        </div>
      </div>

      <div style={styles.copyright}>
        © {currentYear} AI Interview Platform. All rights reserved. | 
        Made with ❤️ for developers worldwide
      </div>
    </footer>
  );
};

export default Footer;