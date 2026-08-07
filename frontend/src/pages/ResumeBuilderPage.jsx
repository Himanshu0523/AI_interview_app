import React, { useState } from 'react';
import Card from '@/shared/ui/Card';
import Button from '@/shared/ui/Button';
import Input from '@/shared/ui/Input';
import { useNavigate } from 'react-router-dom';

const ResumeBuilderPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [resumeData, setResumeData] = useState({
    name: 'Alex Chen',
    title: 'Senior Full-Stack Developer',
    email: 'alex@email.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    summary: 'Experienced developer with 5+ years building scalable web applications...',
    skills: ['JavaScript', 'React', 'Node.js', 'Python', 'TypeScript', 'AWS'],
    experience: [
      { company: 'Tech Corp', role: 'Senior Developer', period: '2020-Present', description: 'Led team of 5 developers...' },
      { company: 'Startup Inc', role: 'Developer', period: '2018-2020', description: 'Built React applications...' },
    ],
    education: { degree: 'B.S. Computer Science', school: 'UC Berkeley', year: '2018' },
    template: 'modern',
  });

  const templates = [
    { id: 'modern', name: 'Modern', color: '#667eea' },
    { id: 'classic', name: 'Classic', color: '#764ba2' },
    { id: 'minimal', name: 'Minimal', color: '#28a745' },
    { id: 'creative', name: 'Creative', color: '#ffc107' },
  ];

  const styles = {
    container: { maxWidth: '1400px', margin: '0 auto', padding: '2rem' },
    header: { textAlign: 'center', marginBottom: '2rem' },
    title: { fontSize: '2.5rem', fontWeight: 800, background: 'linear-gradient(135deg, #667eea, #764ba2)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' },
    steps: { display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '2rem' },
    step: (active) => ({
      display: 'flex', alignItems: 'center', gap: '0.5rem', color: active ? '#667eea' : '#718096', fontWeight: active ? 600 : 400
    }),
    stepNumber: (active) => ({
      width: '30px', height: '30px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: active ? '#667eea' : 'rgba(255,255,255,0.1)', color: active ? 'white' : '#718096', fontWeight: 700
    }),
    mainGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' },
    editor: { padding: '2rem', background: 'rgba(255,255,255,0.03)', borderRadius: '1.5rem', maxHeight: '600px', overflowY: 'auto' },
    preview: { padding: '2rem', background: 'white', borderRadius: '1.5rem', minHeight: '600px', color: '#1a1f2f' },
    templateGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' },
    templateCard: (selected) => ({
      padding: '1.5rem', textAlign: 'center', borderRadius: '1rem', cursor: 'pointer',
      border: `2px solid ${selected ? '#667eea' : 'rgba(255,255,255,0.1)'}`,
      background: selected ? 'rgba(102,126,234,0.1)' : 'rgba(255,255,255,0.02)'
    }),
    skillTag: { display: 'inline-block', padding: '0.3rem 0.8rem', background: 'rgba(102,126,234,0.15)', color: '#667eea', borderRadius: '1rem', fontSize: '0.85rem', margin: '0.2rem' },
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>📝 AI Resume Builder</h1>
        <p style={{ color: '#a0aec0' }}>Create a professional resume with AI-powered suggestions</p>
      </div>

      <div style={styles.steps}>
        {['Template', 'Personal Info', 'Experience', 'Skills'].map((s, i) => (
          <div key={i} style={styles.step(step === i + 1)}>
            <span style={styles.stepNumber(step === i + 1)}>{i + 1}</span>
            {s}
          </div>
        ))}
      </div>

      <div style={styles.mainGrid}>
        <div style={styles.editor}>
          {step === 1 && (
            <div>
              <h3 style={{ color: '#e2e8f0', marginBottom: '1rem' }}>Choose Template</h3>
              <div style={styles.templateGrid}>
                {templates.map(t => (
                  <div key={t.id} style={styles.templateCard(resumeData.template === t.id)}
                    onClick={() => setResumeData(prev => ({ ...prev, template: t.id }))}>
                    <div style={{ width: '100%', height: '80px', background: t.color, borderRadius: '0.5rem', marginBottom: '0.5rem', opacity: 0.3 }} />
                    <div style={{ color: '#e2e8f0', fontWeight: 600 }}>{t.name}</div>
                  </div>
                ))}
              </div>
              <Button variant="primary" style={{ marginTop: '1.5rem', width: '100%' }} onClick={() => setStep(2)}>Next Step →</Button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h3 style={{ color: '#e2e8f0', marginBottom: '1rem' }}>Personal Information</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <Input label="Full Name" value={resumeData.name} onChange={e => setResumeData(p => ({...p, name: e.target.value}))} />
                <Input label="Professional Title" value={resumeData.title} onChange={e => setResumeData(p => ({...p, title: e.target.value}))} />
                <Input label="Email" value={resumeData.email} onChange={e => setResumeData(p => ({...p, email: e.target.value}))} />
                <Input label="Phone" value={resumeData.phone} onChange={e => setResumeData(p => ({...p, phone: e.target.value}))} />
                <Input label="Location" value={resumeData.location} onChange={e => setResumeData(p => ({...p, location: e.target.value}))} />
                <Input label="Professional Summary" value={resumeData.summary} onChange={e => setResumeData(p => ({...p, summary: e.target.value}))} />
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                <Button variant="secondary" style={{ flex: 1 }} onClick={() => setStep(1)}>← Back</Button>
                <Button variant="primary" style={{ flex: 1 }} onClick={() => setStep(3)}>Next →</Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h3 style={{ color: '#e2e8f0', marginBottom: '1rem' }}>Work Experience</h3>
              {resumeData.experience.map((exp, i) => (
                <Card key={i} style={{ padding: '1rem', marginBottom: '1rem' }}>
                  <Input label="Company" value={exp.company} onChange={e => {/* update */}} />
                  <Input label="Role" value={exp.role} onChange={e => {/* update */}} />
                  <Input label="Period" value={exp.period} onChange={e => {/* update */}} />
                  <Input label="Description" value={exp.description} onChange={e => {/* update */}} />
                </Card>
              ))}
              <Button variant="secondary" style={{ width: '100%' }}>+ Add Experience</Button>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                <Button variant="secondary" style={{ flex: 1 }} onClick={() => setStep(2)}>← Back</Button>
                <Button variant="primary" style={{ flex: 1 }} onClick={() => setStep(4)}>Next →</Button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <h3 style={{ color: '#e2e8f0', marginBottom: '1rem' }}>Skills & Education</h3>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ color: '#a0aec0', marginBottom: '0.5rem', display: 'block' }}>Skills</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {resumeData.skills.map((skill, i) => (
                    <span key={i} style={styles.skillTag}>{skill} ✕</span>
                  ))}
                </div>
              </div>
              <Input label="Degree" value={resumeData.education.degree} />
              <Input label="School" value={resumeData.education.school} />
              <Input label="Year" value={resumeData.education.year} />
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                <Button variant="secondary" style={{ flex: 1 }} onClick={() => setStep(3)}>← Back</Button>
                <Button variant="primary" style={{ flex: 1 }} onClick={() => navigate('/resume')}>Generate Resume ✨</Button>
              </div>
            </div>
          )}
        </div>

        {/* Live Preview */}
        <div style={{ ...styles.preview, border: `3px solid ${templates.find(t => t.id === resumeData.template)?.color || '#667eea'}` }}>
          <div style={{ textAlign: 'center', borderBottom: '2px solid #eee', paddingBottom: '1rem', marginBottom: '1rem' }}>
            <h1 style={{ color: '#1a1f2f', marginBottom: '0.3rem' }}>{resumeData.name}</h1>
            <p style={{ color: '#667eea', fontWeight: 600 }}>{resumeData.title}</p>
            <p style={{ color: '#666', fontSize: '0.9rem' }}>
              {resumeData.email} | {resumeData.phone} | {resumeData.location}
            </p>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <h3 style={{ color: '#667eea', borderBottom: '2px solid #667eea', paddingBottom: '0.3rem', marginBottom: '0.5rem' }}>Summary</h3>
            <p style={{ color: '#444', lineHeight: 1.6 }}>{resumeData.summary}</p>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <h3 style={{ color: '#667eea', borderBottom: '2px solid #667eea', paddingBottom: '0.3rem', marginBottom: '0.5rem' }}>Skills</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {resumeData.skills.map((skill, i) => (
                <span key={i} style={{ padding: '0.2rem 0.6rem', background: '#f0f0f0', borderRadius: '0.5rem', fontSize: '0.85rem' }}>{skill}</span>
              ))}
            </div>
          </div>
          <div>
            <h3 style={{ color: '#667eea', borderBottom: '2px solid #667eea', paddingBottom: '0.3rem', marginBottom: '0.5rem' }}>Experience</h3>
            {resumeData.experience.map((exp, i) => (
              <div key={i} style={{ marginBottom: '0.8rem' }}>
                <div style={{ fontWeight: 600 }}>{exp.role} - {exp.company}</div>
                <div style={{ color: '#666', fontSize: '0.85rem' }}>{exp.period}</div>
                <p style={{ color: '#444', fontSize: '0.9rem' }}>{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilderPage;