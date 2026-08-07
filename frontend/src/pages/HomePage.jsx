import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import Button from '../shared/ui/Button';
import Card from '../shared/ui/Card';
import Footer from '../shared/components/Footer';

const HomePage = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuthStore();

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'radial-gradient(circle at 0% 0%, #0a0f1a 0%, #0d1117 50%, #0a0f1a 100%)',
      fontFamily: "'Inter', 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif",
      position: 'relative',
      overflowX: 'hidden',
    },
    // Animated background elements
    bgElement1: {
      position: 'absolute',
      top: '-20%',
      right: '-10%',
      width: '500px',
      height: '500px',
      background: 'radial-gradient(circle, rgba(102, 126, 234, 0.15) 0%, rgba(118, 75, 162, 0.05) 70%, transparent 100%)',
      borderRadius: '50%',
      filter: 'blur(60px)',
      pointerEvents: 'none',
    },
    bgElement2: {
      position: 'absolute',
      bottom: '-15%',
      left: '-5%',
      width: '600px',
      height: '600px',
      background: 'radial-gradient(circle, rgba(118, 75, 162, 0.12) 0%, rgba(102, 126, 234, 0.03) 70%, transparent 100%)',
      borderRadius: '50%',
      filter: 'blur(80px)',
      pointerEvents: 'none',
    },
    bgGrid: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundImage: 'linear-gradient(rgba(102, 126, 234, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(102, 126, 234, 0.03) 1px, transparent 1px)',
      backgroundSize: '50px 50px',
      pointerEvents: 'none',
    },
    hero: {
      padding: '8rem 2rem 6rem',
      textAlign: 'center',
      maxWidth: '1200px',
      margin: '0 auto',
      position: 'relative',
      zIndex: 2,
    },
    badge: {
      display: 'inline-block',
      background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.2), rgba(118, 75, 162, 0.2))',
      backdropFilter: 'blur(10px)',
      padding: '0.5rem 1.25rem',
      borderRadius: '50px',
      fontSize: '0.85rem',
      fontWeight: 500,
      color: '#a78bfa',
      marginBottom: '2rem',
      border: '1px solid rgba(167, 139, 250, 0.3)',
      letterSpacing: '0.5px',
    },
    heroTitle: {
      fontSize: '4.5rem',
      fontWeight: 800,
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      marginBottom: '1.5rem',
      letterSpacing: '-0.02em',
      lineHeight: 1.2,
    },
    heroSubtitle: {
      fontSize: '1.25rem',
      color: '#94a3b8',
      maxWidth: '700px',
      margin: '0 auto 2rem',
      lineHeight: 1.8,
    },
    statsContainer: {
      display: 'flex',
      justifyContent: 'center',
      gap: '3rem',
      marginTop: '3rem',
      flexWrap: 'wrap',
    },
    statItem: {
      textAlign: 'center',
    },
    statNumber: {
      fontSize: '2rem',
      fontWeight: 700,
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    },
    statLabel: {
      fontSize: '0.85rem',
      color: '#64748b',
      marginTop: '0.25rem',
    },
    buttonContainer: {
      display: 'flex',
      gap: '1rem',
      justifyContent: 'center',
      flexWrap: 'wrap',
      marginTop: '2rem',
    },
    primaryButton: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      border: 'none',
      color: 'white',
      padding: '0.875rem 2rem',
      borderRadius: '12px',
      fontSize: '1rem',
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
      position: 'relative',
      overflow: 'hidden',
    },
    secondaryButton: {
      background: 'rgba(255, 255, 255, 0.05)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      color: '#e2e8f0',
      padding: '0.875rem 2rem',
      borderRadius: '12px',
      fontSize: '1rem',
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      backdropFilter: 'blur(10px)',
    },
    featuresGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
      gap: '2rem',
      padding: '4rem 2rem',
      maxWidth: '1280px',
      margin: '0 auto',
      position: 'relative',
      zIndex: 2,
    },
    featureCard: {
      background: 'rgba(15, 23, 42, 0.6)',
      backdropFilter: 'blur(12px)',
      borderRadius: '1.5rem',
      padding: '2rem',
      border: '1px solid rgba(102, 126, 234, 0.2)',
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      position: 'relative',
      overflow: 'hidden',
    },
    featureIconWrapper: {
      width: '60px',
      height: '60px',
      background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.2), rgba(118, 75, 162, 0.2))',
      borderRadius: '16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '1.5rem',
      border: '1px solid rgba(102, 126, 234, 0.3)',
    },
    featureIcon: {
      fontSize: '2rem',
    },
    featureTitle: {
      fontSize: '1.25rem',
      fontWeight: 600,
      color: '#f1f5f9',
      marginBottom: '0.75rem',
    },
    featureDescription: {
      color: '#94a3b8',
      lineHeight: 1.6,
      fontSize: '0.9rem',
    },
    featureLink: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.5rem',
      marginTop: '1rem',
      color: '#a78bfa',
      fontSize: '0.85rem',
      fontWeight: 500,
      textDecoration: 'none',
      transition: 'gap 0.3s ease',
    },
    ctaSection: {
      textAlign: 'center',
      padding: '5rem 2rem',
      background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05), rgba(118, 75, 162, 0.05))',
      marginTop: '3rem',
      position: 'relative',
      zIndex: 2,
      borderTop: '1px solid rgba(102, 126, 234, 0.1)',
      borderBottom: '1px solid rgba(102, 126, 234, 0.1)',
    },
    ctaTitle: {
      fontSize: '2.5rem',
      fontWeight: 700,
      color: '#f1f5f9',
      marginBottom: '1rem',
      letterSpacing: '-0.01em',
    },
    ctaText: {
      color: '#94a3b8',
      marginBottom: '2rem',
      fontSize: '1.1rem',
      maxWidth: '600px',
      marginLeft: 'auto',
      marginRight: 'auto',
    },
    testimonialSection: {
      padding: '4rem 2rem',
      maxWidth: '1200px',
      margin: '0 auto',
      position: 'relative',
      zIndex: 2,
    },
    testimonialTitle: {
      textAlign: 'center',
      fontSize: '2rem',
      fontWeight: 700,
      color: '#f1f5f9',
      marginBottom: '3rem',
    },
    testimonialGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '2rem',
    },
    testimonialCard: {
      background: 'rgba(15, 23, 42, 0.4)',
      backdropFilter: 'blur(8px)',
      borderRadius: '1rem',
      padding: '1.5rem',
      border: '1px solid rgba(102, 126, 234, 0.1)',
    },
    testimonialText: {
      color: '#cbd5e1',
      lineHeight: 1.6,
      fontSize: '0.9rem',
      marginBottom: '1rem',
      fontStyle: 'italic',
    },
    testimonialAuthor: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
    },
    authorAvatar: {
      width: '40px',
      height: '40px',
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1rem',
      fontWeight: 600,
      color: 'white',
    },
    authorName: {
      color: '#f1f5f9',
      fontSize: '0.9rem',
      fontWeight: 600,
    },
    authorRole: {
      color: '#64748b',
      fontSize: '0.75rem',
    },
    footer: {
      background: '#0a0f1a',
      padding: '3rem 2rem 1.5rem',
      borderTop: '1px solid rgba(102, 126, 234, 0.1)',
    },
  };

  const features = [
    {
      icon: '🤖',
      title: 'AI-Powered Interviews',
      description: 'Experience realistic interview scenarios with our advanced AI interviewer that adapts to your skill level in real-time.',
    },
    {
      icon: '📹',
      title: 'Live Camera & Pose Detection',
      description: 'Real-time monitoring of your posture and focus levels using advanced computer vision to ensure professional interview conditions.',
    },
    {
      icon: '💻',
      title: 'Professional Code Compiler',
      description: 'Write, run, and debug code directly in the interview environment with multi-language support and instant feedback.',
    },
    {
      icon: '🎯',
      title: 'Smart Skill Tracking',
      description: 'Track your strengths and weaknesses over time with detailed analytics and personalized improvement recommendations.',
    },
    {
      icon: '🎤',
      title: 'Voice Interaction',
      description: 'Natural conversational interface with speech-to-text and real-time pronunciation feedback.',
    },
    {
      icon: '📊',
      title: 'Comprehensive Analytics',
      description: 'Get detailed reports on your performance with actionable insights and progress tracking over time.',
    },
  ];

  const testimonials = [
    {
      text: "This platform completely changed how I prepare for interviews. The AI feedback is incredibly accurate and helped me land my dream job at Google!",
      name: "Sarah Chen",
      role: "Software Engineer at Google",
      initial: "S",
    },
    {
      text: "The live coding environment with real-time feedback is a game-changer. I improved my problem-solving speed by 40% in just two weeks.",
      name: "Michael Rodriguez",
      role: "Full Stack Developer",
      initial: "M",
    },
    {
      text: "Best interview preparation tool I've ever used. The posture detection and speech analysis made me much more confident during actual interviews.",
      name: "Priya Patel",
      role: "Product Manager",
      initial: "P",
    },
  ];

  return (
    <div style={styles.container}>
      {/* Animated Background Elements */}
      <div style={styles.bgElement1} />
      <div style={styles.bgElement2} />
      <div style={styles.bgGrid} />

      {/* Hero Section */}
      <div style={styles.hero}>
        <div style={styles.badge}>
          🚀 AI-Powered Interview Platform
        </div>
        <h1 style={styles.heroTitle}>
          Master Your Next<br />Interview with AI
        </h1>
        <p style={styles.heroSubtitle}>
          Practice with our intelligent interview platform featuring real-time feedback, 
          posture detection, live coding challenges, and comprehensive skill analysis.
        </p>
        
        <div style={styles.statsContainer}>
          <div style={styles.statItem}>
            <div style={styles.statNumber}>10k+</div>
            <div style={styles.statLabel}>Active Users</div>
          </div>
          <div style={styles.statItem}>
            <div style={styles.statNumber}>95%</div>
            <div style={styles.statLabel}>Success Rate</div>
          </div>
          <div style={styles.statItem}>
            <div style={styles.statNumber}>50+</div>
            <div style={styles.statLabel}>Companies</div>
          </div>
        </div>

        <div style={styles.buttonContainer}>
          {isAuthenticated ? (
            <button 
              style={styles.primaryButton}
              onClick={() => navigate('/dashboard')}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.3)';
              }}
            >
              🚀 Go to Dashboard
            </button>
          ) : (
            <>
              <button 
                style={styles.primaryButton}
                onClick={() => navigate('/register')}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.3)';
                }}
              >
                Get Started Free
              </button>
              <button 
                style={styles.secondaryButton}
                onClick={() => navigate('/login')}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                }}
              >
                Sign In
              </button>
            </>
          )}
        </div>
      </div>

      {/* Features Grid */}
      <div style={styles.featuresGrid}>
        {features.map((feature, index) => (
          <div 
            key={index}
            style={styles.featureCard}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.borderColor = 'rgba(102, 126, 234, 0.4)';
              e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = 'rgba(102, 126, 234, 0.2)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={styles.featureIconWrapper}>
              <div style={styles.featureIcon}>{feature.icon}</div>
            </div>
            <h3 style={styles.featureTitle}>{feature.title}</h3>
            <p style={styles.featureDescription}>{feature.description}</p>
            <a href="#" style={styles.featureLink} onClick={(e) => e.preventDefault()}>
              Learn more →
            </a>
          </div>
        ))}
      </div>

      {/* Testimonials Section */}
      <div style={styles.testimonialSection}>
        <h2 style={styles.testimonialTitle}>
          What Our Users Say
        </h2>
        <div style={styles.testimonialGrid}>
          {testimonials.map((testimonial, index) => (
            <div key={index} style={styles.testimonialCard}>
              <p style={styles.testimonialText}>"{testimonial.text}"</p>
              <div style={styles.testimonialAuthor}>
                <div style={styles.authorAvatar}>{testimonial.initial}</div>
                <div>
                  <div style={styles.authorName}>{testimonial.name}</div>
                  <div style={styles.authorRole}>{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div style={styles.ctaSection}>
        <h2 style={styles.ctaTitle}>Ready to Ace Your Interview?</h2>
        <p style={styles.ctaText}>
          Join thousands of professionals who improved their interview skills with our AI platform.
        </p>
        <button 
          style={styles.primaryButton}
          onClick={() => navigate(isAuthenticated ? '/interview' : '/register')}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 6px 25px rgba(102, 126, 234, 0.5)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.3)';
          }}
        >
          Start Practicing Now →
        </button>
      </div>
    </div>
  );
};

export default HomePage;