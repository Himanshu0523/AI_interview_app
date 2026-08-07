import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '@/shared/ui/Button';
import Card from '@/shared/ui/Card';

const AboutPage = () => {
  const navigate = useNavigate();

  const teamMembers = [
    { name: 'Dr. Sarah Chen', role: 'AI Research Lead', avatar: '👩‍🔬', bio: 'PhD in Machine Learning with 10+ years in NLP' },
    { name: 'Mike Rodriguez', role: 'Full Stack Lead', avatar: '👨‍💻', bio: 'Expert in React, Node.js, and system architecture' },
    { name: 'Emily Watson', role: 'UX Designer', avatar: '👩‍🎨', bio: 'Creating intuitive and accessible user experiences' },
    { name: 'David Kim', role: 'DevOps Engineer', avatar: '👨‍🔧', bio: 'Ensuring 99.9% uptime and smooth deployments' },
  ];

  const stats = [
    { value: '50K+', label: 'Interviews Conducted' },
    { value: '95%', label: 'User Satisfaction' },
    { value: '30+', label: 'Tech Stacks' },
    { value: '24/7', label: 'AI Availability' },
  ];

  const styles = {
    container: { maxWidth: '1200px', margin: '0 auto', padding: '2rem' },
    hero: {
      textAlign: 'center', padding: '4rem 2rem',
      background: 'linear-gradient(135deg, rgba(102,126,234,0.1), rgba(118,75,162,0.1))',
      borderRadius: '2rem', marginBottom: '3rem'
    },
    heroTitle: { fontSize: '3rem', fontWeight: 800, background: 'linear-gradient(135deg, #667eea, #764ba2)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '1rem' },
    heroSubtitle: { fontSize: '1.2rem', color: '#a0aec0', maxWidth: '700px', margin: '0 auto', lineHeight: 1.8 },
    section: { marginBottom: '4rem' },
    sectionTitle: { fontSize: '2rem', fontWeight: 700, color: '#e2e8f0', textAlign: 'center', marginBottom: '2rem' },
    statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem' },
    statCard: { textAlign: 'center', padding: '2rem', background: 'rgba(255,255,255,0.03)', borderRadius: '1.5rem', border: '1px solid rgba(255,255,255,0.08)' },
    statValue: { fontSize: '2.5rem', fontWeight: 800, color: '#667eea', marginBottom: '0.5rem' },
    statLabel: { color: '#a0aec0', fontSize: '1rem' },
    teamGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' },
    teamCard: { padding: '2rem', textAlign: 'center', background: 'rgba(255,255,255,0.03)', borderRadius: '1.5rem', border: '1px solid rgba(255,255,255,0.08)' },
    avatar: { fontSize: '4rem', marginBottom: '1rem' },
    memberName: { color: '#e2e8f0', fontWeight: 600, fontSize: '1.2rem', marginBottom: '0.3rem' },
    memberRole: { color: '#667eea', fontSize: '0.9rem', marginBottom: '0.8rem' },
    memberBio: { color: '#a0aec0', fontSize: '0.9rem', lineHeight: 1.5 },
    timeline: { position: 'relative', paddingLeft: '2rem' },
    timelineItem: { position: 'relative', paddingBottom: '2rem', paddingLeft: '2rem', borderLeft: '2px solid rgba(102,126,234,0.3)' },
    timelineDot: { position: 'absolute', left: '-8px', top: '0', width: '14px', height: '14px', borderRadius: '50%', background: '#667eea' },
    timelineYear: { color: '#667eea', fontWeight: 700, marginBottom: '0.5rem' },
    timelineText: { color: '#a0aec0', lineHeight: 1.6 },
    cta: { textAlign: 'center', padding: '3rem', background: 'linear-gradient(135deg, rgba(102,126,234,0.2), rgba(118,75,162,0.2))', borderRadius: '2rem' },
  };

  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Revolutionizing Interview Preparation</h1>
        <p style={styles.heroSubtitle}>
          We combine cutting-edge AI with real-time feedback to help you master technical interviews.
          Practice with confidence and land your dream job.
        </p>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>📊 Platform Statistics</h2>
        <div style={styles.statsGrid}>
          {stats.map((stat, i) => (
            <Card key={i} style={styles.statCard} hoverEffect>
              <div style={styles.statValue}>{stat.value}</div>
              <div style={styles.statLabel}>{stat.label}</div>
            </Card>
          ))}
        </div>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>👥 Meet Our Team</h2>
        <div style={styles.teamGrid}>
          {teamMembers.map((member, i) => (
            <Card key={i} style={styles.teamCard} hoverEffect>
              <div style={styles.avatar}>{member.avatar}</div>
              <h3 style={styles.memberName}>{member.name}</h3>
              <p style={styles.memberRole}>{member.role}</p>
              <p style={styles.memberBio}>{member.bio}</p>
            </Card>
          ))}
        </div>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>🚀 Our Journey</h2>
        <div style={styles.timeline}>
          {[
            { year: '2022 Q1', text: 'Founded with a mission to democratize interview preparation' },
            { year: '2022 Q3', text: 'Launched beta version with 1,000 early adopters' },
            { year: '2023 Q1', text: 'Reached 10,000 users and introduced AI-powered feedback' },
            { year: '2023 Q3', text: 'Added real-time pose detection and focus monitoring' },
            { year: '2024 Q1', text: 'Expanded to 50K+ users with 30+ tech stacks' },
          ].map((item, i) => (
            <div key={i} style={styles.timelineItem}>
              <div style={styles.timelineDot} />
              <div style={styles.timelineYear}>{item.year}</div>
              <p style={styles.timelineText}>{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.cta}>
        <h2 style={{ color: '#e2e8f0', fontSize: '2rem', marginBottom: '1rem' }}>Ready to Start?</h2>
        <p style={{ color: '#a0aec0', marginBottom: '2rem' }}>Join thousands of developers who improved their interview skills</p>
        <Button variant="primary" size="large" onClick={() => navigate('/register')}>Get Started Free</Button>
      </div>
    </div>
  );
};

export default AboutPage;