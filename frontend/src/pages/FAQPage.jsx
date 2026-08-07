import React, { useState } from 'react';
import Card from '@/shared/ui/Card';

const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqCategories = [
    {
      category: 'General',
      icon: '🌐',
      items: [
        { q: 'What is AI Interview Platform?', a: 'An AI-powered platform that simulates real technical interviews with real-time feedback on your answers, posture, and focus.' },
        { q: 'Is it free to use?', a: 'Yes! We offer a free Starter plan with 5 interviews per month. Upgrade for unlimited access.' },
        { q: 'Which technologies are supported?', a: 'We support 30+ tech stacks including JavaScript, Python, React, Java, System Design, and more.' },
      ]
    },
    {
      category: 'Interviews',
      icon: '🎯',
      items: [
        { q: 'How does the AI interviewer work?', a: 'Our AI uses natural language processing to ask relevant questions, evaluate your answers, and provide instant feedback.' },
        { q: 'Can I practice specific topics?', a: 'Yes! Choose from various skills and difficulty levels to customize your interview experience.' },
        { q: 'Is the code compiler real?', a: 'Yes, we provide a real code compiler for JavaScript, Python, and more during technical interviews.' },
      ]
    },
    {
      category: 'Technical',
      icon: '⚙️',
      items: [
        { q: 'How does pose detection work?', a: 'Our system uses your webcam to analyze posture and ensure you maintain professional interview positioning.' },
        { q: 'Is my data secure?', a: 'Absolutely. We use enterprise-grade encryption and never share your personal data with third parties.' },
        { q: 'Can I use it on mobile?', a: 'Yes, our platform is fully responsive and works on desktop, tablet, and mobile devices.' },
      ]
    },
  ];

  const styles = {
    container: { maxWidth: '900px', margin: '0 auto', padding: '2rem' },
    header: { textAlign: 'center', marginBottom: '3rem' },
    title: { fontSize: '3rem', fontWeight: 800, background: 'linear-gradient(135deg, #667eea, #764ba2)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '1rem' },
    searchBar: { maxWidth: '500px', margin: '0 auto 3rem' },
    categorySection: { marginBottom: '2rem' },
    categoryHeader: { display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1rem', color: '#e2e8f0', fontSize: '1.5rem', fontWeight: 700 },
    faqItem: { borderBottom: '1px solid rgba(255,255,255,0.05)' },
    faqQuestion: {
      padding: '1.2rem 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      cursor: 'pointer', color: '#e2e8f0', fontWeight: 500
    },
    faqAnswer: { padding: '0 0 1.2rem 0', color: '#a0aec0', lineHeight: 1.6, display: 'none' },
    faqAnswerOpen: { display: 'block' },
    arrow: (isOpen) => ({
      transition: 'transform 0.3s', transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
      color: '#667eea', fontSize: '1.2rem'
    }),
    cta: { textAlign: 'center', padding: '3rem', marginTop: '3rem', background: 'linear-gradient(135deg, rgba(102,126,234,0.1), rgba(118,75,162,0.1))', borderRadius: '2rem' },
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>❓ Frequently Asked Questions</h1>
        <p style={{ color: '#a0aec0' }}>Find answers to common questions about our platform</p>
      </div>

      {faqCategories.map((cat, catIndex) => (
        <div key={catIndex} style={styles.categorySection}>
          <h2 style={styles.categoryHeader}><span>{cat.icon}</span> {cat.category}</h2>
          <Card style={{ padding: '0 1.5rem' }}>
            {cat.items.map((item, i) => {
              const globalIndex = `${catIndex}-${i}`;
              const isOpen = openIndex === globalIndex;
              return (
                <div key={i} style={styles.faqItem}>
                  <div style={styles.faqQuestion} onClick={() => setOpenIndex(isOpen ? null : globalIndex)}>
                    <span>{item.q}</span>
                    <span style={styles.arrow(isOpen)}>▼</span>
                  </div>
                  <div style={isOpen ? styles.faqAnswerOpen : styles.faqAnswer}>{item.a}</div>
                </div>
              );
            })}
          </Card>
        </div>
      ))}

      <div style={styles.cta}>
        <h2 style={{ color: '#e2e8f0', fontSize: '1.8rem', marginBottom: '1rem' }}>Still have questions?</h2>
        <p style={{ color: '#a0aec0', marginBottom: '1.5rem' }}>Our support team is ready to help you</p>
        <button style={{ background: '#667eea', border: 'none', color: 'white', padding: '0.8rem 2rem', borderRadius: '2rem', cursor: 'pointer', fontWeight: 600 }}
          onClick={() => window.location.href = '/contact'}>
          Contact Support
        </button>
      </div>
    </div>
  );
};

export default FAQPage;