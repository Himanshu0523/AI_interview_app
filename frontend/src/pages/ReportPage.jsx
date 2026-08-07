import React from 'react';
import { useParams } from 'react-router-dom';
import Card from '@/shared/ui/Card';
import Button from '@/shared/ui/Button';

const ReportPage = () => {
  const { id } = useParams();

  // Mock report data
  const report = {
    id: id,
    date: '2024-01-15',
    overallScore: 85,
    duration: '45 minutes',
    skill: 'JavaScript',
    difficulty: 'Medium',
    sections: [
      {
        title: 'Technical Knowledge',
        score: 88,
        feedback: 'Strong understanding of core concepts. Good explanation of closures and prototypes.',
        color: '#28a745',
      },
      {
        title: 'Problem Solving',
        score: 82,
        feedback: 'Good approach to problem-solving. Could improve on algorithm optimization.',
        color: '#ffc107',
      },
      {
        title: 'Communication',
        score: 90,
        feedback: 'Excellent communication skills. Clear and concise explanations.',
        color: '#28a745',
      },
      {
        title: 'Code Quality',
        score: 80,
        feedback: 'Clean code structure. Consider adding more comments and edge case handling.',
        color: '#ffc107',
      },
      {
        title: 'System Design',
        score: 85,
        feedback: 'Solid system design thinking. Good consideration of scalability.',
        color: '#28a745',
      },
    ],
    strengths: [
      'Strong understanding of JavaScript fundamentals',
      'Excellent verbal communication',
      'Good problem decomposition skills',
      'Clean and readable code',
    ],
    improvements: [
      'Practice more complex algorithm problems',
      'Deepen knowledge of async/await patterns',
      'Add more detailed code documentation',
      'Explore advanced React patterns',
    ],
    recommendations: [
      'Take advanced JavaScript course',
      'Practice LeetCode medium/hard problems',
      'Build a full-stack project with React and Node.js',
      'Study system design patterns',
    ],
  };

  const styles = {
    container: {
      maxWidth: '1000px',
      margin: '0 auto',
    },
    header: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      borderRadius: '1.5rem',
      padding: '2rem',
      marginBottom: '2rem',
      color: 'white',
    },
    headerTop: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '1rem',
    },
    scoreCircle: {
      width: '120px',
      height: '120px',
      borderRadius: '50%',
      background: 'rgba(255, 255, 255, 0.2)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      border: '3px solid rgba(255, 255, 255, 0.5)',
    },
    scoreNumber: {
      fontSize: '2.5rem',
      fontWeight: 800,
    },
    scoreLabel: {
      fontSize: '0.9rem',
      opacity: 0.9,
    },
    sectionGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '1.5rem',
      marginBottom: '2rem',
    },
    sectionCard: {
      background: 'rgba(255, 255, 255, 0.05)',
      borderRadius: '1.5rem',
      padding: '1.5rem',
      border: '1px solid rgba(255, 255, 255, 0.1)',
    },
    sectionHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '1rem',
    },
    sectionTitle: {
      color: '#e2e8f0',
      fontWeight: 600,
    },
    sectionScore: {
      fontSize: '1.5rem',
      fontWeight: 700,
    },
    progressBar: {
      width: '100%',
      height: '8px',
      background: 'rgba(255, 255, 255, 0.1)',
      borderRadius: '4px',
      overflow: 'hidden',
      marginBottom: '1rem',
    },
    progressFill: {
      height: '100%',
      borderRadius: '4px',
      transition: 'width 0.5s ease',
    },
    listContainer: {
      background: 'rgba(255, 255, 255, 0.05)',
      borderRadius: '1.5rem',
      padding: '1.5rem',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      marginBottom: '1.5rem',
    },
    listTitle: {
      color: '#e2e8f0',
      fontWeight: 600,
      fontSize: '1.2rem',
      marginBottom: '1rem',
    },
    listItem: {
      color: '#a0aec0',
      padding: '0.5rem 0',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.headerTop}>
          <div>
            <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Interview Report</h1>
            <p style={{ opacity: 0.9 }}>Date: {report.date} | Duration: {report.duration}</p>
            <p style={{ opacity: 0.9 }}>Skill: {report.skill} | Difficulty: {report.difficulty}</p>
          </div>
          <div style={styles.scoreCircle}>
            <span style={styles.scoreNumber}>{report.overallScore}</span>
            <span style={styles.scoreLabel}>Overall</span>
          </div>
        </div>
      </div>

      <div style={styles.sectionGrid}>
        {report.sections.map((section, index) => (
          <Card key={index} style={styles.sectionCard}>
            <div style={styles.sectionHeader}>
              <span style={styles.sectionTitle}>{section.title}</span>
              <span style={{ ...styles.sectionScore, color: section.color }}>
                {section.score}%
              </span>
            </div>
            <div style={styles.progressBar}>
              <div style={{
                ...styles.progressFill,
                width: `${section.score}%`,
                background: section.color,
              }} />
            </div>
            <p style={{ color: '#a0aec0', fontSize: '0.9rem', lineHeight: 1.6 }}>
              {section.feedback}
            </p>
          </Card>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        <div style={styles.listContainer}>
          <h3 style={styles.listTitle}>✅ Strengths</h3>
          {report.strengths.map((strength, index) => (
            <div key={index} style={styles.listItem}>
              <span>✅</span> {strength}
            </div>
          ))}
        </div>

        <div style={styles.listContainer}>
          <h3 style={styles.listTitle}>🔧 Areas for Improvement</h3>
          {report.improvements.map((improvement, index) => (
            <div key={index} style={styles.listItem}>
              <span>📝</span> {improvement}
            </div>
          ))}
        </div>
      </div>

      <div style={styles.listContainer}>
        <h3 style={styles.listTitle}>💡 Recommendations</h3>
        {report.recommendations.map((rec, index) => (
          <div key={index} style={styles.listItem}>
            <span>👉</span> {rec}
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
        <Button variant="primary" onClick={() => window.print()}>
          🖨️ Print Report
        </Button>
        <Button variant="secondary" onClick={() => {/* Share logic */}}>
          📤 Share Report
        </Button>
      </div>
    </div>
  );
};

export default ReportPage;