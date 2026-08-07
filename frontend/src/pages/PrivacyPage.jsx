import React from 'react';

const PrivacyPage = () => {
  const sections = [
    { title: 'Information We Collect', content: 'We collect information you provide directly, such as account details and resume data. We also collect usage data and interview performance metrics.' },
    { title: 'How We Use Your Data', content: 'Your data is used to provide personalized interview experiences, improve our AI algorithms, and generate performance reports.' },
    { title: 'Data Security', content: 'We implement industry-standard security measures including encryption at rest and in transit to protect your personal information.' },
    { title: 'Data Sharing', content: 'We do not sell your personal data. We may share anonymized, aggregated data for research purposes.' },
    { title: 'Your Rights', content: 'You have the right to access, correct, or delete your personal data at any time through your account settings.' },
    { title: 'Cookies', content: 'We use essential cookies for authentication and optional cookies for analytics. You can control cookie preferences in your browser settings.' },
  ];

  const styles = {
    container: { maxWidth: '800px', margin: '0 auto', padding: '2rem' },
    title: { fontSize: '2.5rem', fontWeight: 800, background: 'linear-gradient(135deg, #667eea, #764ba2)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '0.5rem' },
    lastUpdated: { color: '#718096', marginBottom: '3rem' },
    section: { marginBottom: '2rem', padding: '1.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.05)' },
    sectionTitle: { color: '#e2e8f0', fontSize: '1.2rem', fontWeight: 600, marginBottom: '0.8rem' },
    sectionContent: { color: '#a0aec0', lineHeight: 1.8 },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🔒 Privacy Policy</h1>
      <p style={styles.lastUpdated}>Last updated: January 1, 2024</p>
      {sections.map((section, i) => (
        <div key={i} style={styles.section}>
          <h2 style={styles.sectionTitle}>{section.title}</h2>
          <p style={styles.sectionContent}>{section.content}</p>
        </div>
      ))}
    </div>
  );
};

export default PrivacyPage;