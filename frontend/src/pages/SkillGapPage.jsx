import React, { useState } from 'react';
import Card from '@/shared/ui/Card';
import ProgressRing from '@/shared/ui/ProgressRing';
import Button from '@/shared/ui/Button';

const SkillGapPage = () => {
  const [targetRole, setTargetRole] = useState('Senior Frontend Developer');
  const [analysisDone, setAnalysisDone] = useState(false);

  const currentSkills = [
    { name: 'JavaScript', level: 85, required: 90 },
    { name: 'React', level: 80, required: 85 },
    { name: 'TypeScript', level: 60, required: 80 },
    { name: 'System Design', level: 45, required: 75 },
    { name: 'Testing', level: 55, required: 70 },
    { name: 'Performance Optimization', level: 50, required: 75 },
    { name: 'CSS/SCSS', level: 90, required: 80 },
    { name: 'Git/DevOps', level: 70, required: 70 },
  ];

  const learningPath = [
    { skill: 'TypeScript', resources: 3, timeToLearn: '2 weeks', priority: 'High' },
    { skill: 'System Design', resources: 5, timeToLearn: '4 weeks', priority: 'High' },
    { skill: 'Testing', resources: 4, timeToLearn: '3 weeks', priority: 'Medium' },
    { skill: 'Performance Optimization', resources: 3, timeToLearn: '2 weeks', priority: 'Medium' },
  ];

  const handleAnalyze = () => {
    setAnalysisDone(true);
  };

  const styles = {
    container: { maxWidth: '1200px', margin: '0 auto', padding: '2rem' },
    header: { textAlign: 'center', marginBottom: '3rem' },
    title: { fontSize: '2.5rem', fontWeight: 800, background: 'linear-gradient(135deg, #667eea, #764ba2)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '1rem' },
    input: { padding: '0.8rem 1.5rem', background: '#1e2537', border: '1px solid #405b7c', borderRadius: '2rem', color: '#e2e8f0', fontSize: '1rem', marginRight: '1rem' },
    skillsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' },
    skillCard: { padding: '1.5rem', textAlign: 'center', background: 'rgba(255,255,255,0.03)', borderRadius: '1.5rem', border: '1px solid rgba(255,255,255,0.08)' },
    gapBar: { width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden', marginTop: '1rem' },
    gapFill: (current, required) => ({
      width: `${(current / required) * 100}%`, height: '100%', borderRadius: '4px',
      background: current >= required ? '#28a745' : current >= required * 0.7 ? '#ffc107' : '#dc3545',
      transition: 'width 1s ease'
    }),
    learningPathGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' },
    pathCard: { padding: '1.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '1.5rem', border: '1px solid rgba(255,255,255,0.08)' },
    priorityBadge: (priority) => ({
      padding: '0.2rem 0.8rem', borderRadius: '1rem', fontSize: '0.8rem', fontWeight: 600,
      background: priority === 'High' ? 'rgba(220,53,69,0.2)' : 'rgba(255,193,7,0.2)',
      color: priority === 'High' ? '#dc3545' : '#ffc107'
    }),
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>🎯 Skill Gap Analyzer</h1>
        <p style={{ color: '#a0aec0', marginBottom: '2rem' }}>Compare your skills against target role requirements</p>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <span style={{ color: '#a0aec0', marginRight: '1rem' }}>Target Role:</span>
          <select style={styles.input} value={targetRole} onChange={e => setTargetRole(e.target.value)}>
            <option>Senior Frontend Developer</option>
            <option>Full Stack Developer</option>
            <option>Backend Developer</option>
            <option>DevOps Engineer</option>
            <option>Data Scientist</option>
          </select>
          <Button variant="primary" size="large" onClick={handleAnalyze}>Analyze Gap</Button>
        </div>
      </div>

      {analysisDone && (
        <>
          <h2 style={{ color: '#e2e8f0', marginBottom: '1.5rem' }}>📊 Skill Comparison</h2>
          <div style={styles.skillsGrid}>
            {currentSkills.map((skill, i) => (
              <Card key={i} style={styles.skillCard} hoverEffect>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ color: '#e2e8f0', fontWeight: 600 }}>{skill.name}</span>
                  <span style={{ color: skill.level >= skill.required ? '#28a745' : '#ffc107' }}>
                    {skill.level}% / {skill.required}%
                  </span>
                </div>
                <div style={styles.gapBar}>
                  <div style={styles.gapFill(skill.level, skill.required)} />
                </div>
                <div style={{ color: '#718096', fontSize: '0.85rem', marginTop: '0.5rem' }}>
                  Gap: {Math.max(0, skill.required - skill.level)}%
                </div>
              </Card>
            ))}
          </div>

          <h2 style={{ color: '#e2e8f0', marginTop: '2rem', marginBottom: '1.5rem' }}>📚 Personalized Learning Path</h2>
          <div style={styles.learningPathGrid}>
            {learningPath.map((item, i) => (
              <Card key={i} style={styles.pathCard} hoverEffect>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h3 style={{ color: '#e2e8f0', fontSize: '1.2rem' }}>{item.skill}</h3>
                  <span style={styles.priorityBadge(item.priority)}>{item.priority} Priority</span>
                </div>
                <div style={{ color: '#a0aec0', marginBottom: '1rem' }}>
                  <div>📚 {item.resources} learning resources</div>
                  <div>⏱️ Estimated time: {item.timeToLearn}</div>
                </div>
                <Button variant="secondary" size="small" style={{ width: '100%' }}>Start Learning</Button>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default SkillGapPage;