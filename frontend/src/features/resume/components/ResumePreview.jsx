import React from 'react';
import Card from '@/shared/ui/Card';

const ResumePreview = ({ resumeData }) => {
  const data = resumeData || {
    name: 'Alex Chen', title: 'Senior Developer', email: 'alex@example.com', phone: '+1 (555) 123-4567',
    skills: ['JavaScript', 'React', 'Node.js', 'Python'],
    experience: [{ company: 'Tech Corp', role: 'Senior Dev', period: '2020-Present', description: 'Led development of microservices.' }],
    education: { degree: 'B.S. Computer Science', school: 'UC Berkeley', year: '2018' }
  };

  return (
    <Card style={{ padding: '2rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1.5rem' }}>
        <h2 style={{ color: '#e2e8f0' }}>{data.name}</h2>
        <p style={{ color: '#667eea' }}>{data.title}</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', color: '#a0aec0', fontSize: '0.9rem' }}>
          <span>📧 {data.email}</span><span>📞 {data.phone}</span>
        </div>
      </div>
      <div style={{ marginBottom: '1.5rem' }}>
        <h3 style={{ color: '#667eea', borderBottom: '1px solid rgba(102,126,234,0.2)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Skills</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {data.skills.map((s, i) => <span key={i} style={{ background: 'rgba(102,126,234,0.15)', color: '#667eea', padding: '0.3rem 0.8rem', borderRadius: '1rem', fontSize: '0.85rem' }}>{s}</span>)}
        </div>
      </div>
      <div>
        <h3 style={{ color: '#667eea', borderBottom: '1px solid rgba(102,126,234,0.2)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Experience</h3>
        {data.experience.map((exp, i) => (
          <div key={i} style={{ paddingLeft: '1rem', borderLeft: '2px solid rgba(102,126,234,0.3)', marginBottom: '1rem' }}>
            <div style={{ color: '#e2e8f0', fontWeight: 600 }}>{exp.company}</div>
            <div style={{ color: '#a0aec0', fontSize: '0.9rem' }}>{exp.role} | {exp.period}</div>
            <p style={{ color: '#718096', fontSize: '0.85rem' }}>{exp.description}</p>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default ResumePreview;