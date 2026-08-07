import React, { useState, useRef } from 'react';
import { useResumeStore } from '@/store/resumeStore';
import Button from '@/shared/ui/Button';
import Card from '@/shared/ui/Card';
import Loader from '@/shared/ui/Loader';

const ResumePage = () => {
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState(null);
  const [skills, setSkills] = useState([]);
  const fileInputRef = useRef(null);
  const { uploadResume, analyzeResume } = useResumeStore();

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;
    
    const allowedTypes = ['application/pdf', 'application/msword', 'text/plain'];
    if (!allowedTypes.includes(selectedFile.type)) {
      setError('Invalid file type. Please upload PDF, DOCX, or TXT.');
      return;
    }
    if (selectedFile.size > 5 * 1024 * 1024) {
      setError('File too large. Maximum 5MB.');
      return;
    }
    
    setError(null);
    setFile(selectedFile);
  };

  const handleUpload = async () => {
    if (!file) return;
    setIsUploading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      uploadResume(file);
      const extractedSkills = ['JavaScript', 'React', 'Node.js', 'Python', 'SQL', 'Git'];
      setSkills(extractedSkills);
      analyzeResume(extractedSkills);
    } catch {
      setError('Upload failed. Try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const styles = {
    container: { maxWidth: '900px', margin: '0 auto' },
    title: { fontSize: '2rem', fontWeight: 700, color: '#e2e8f0', marginBottom: '0.5rem' },
    subtitle: { color: '#a0aec0', marginBottom: '2rem' },
    dropZone: {
      border: '2px dashed rgba(102,126,234,0.3)', borderRadius: '1.5rem', padding: '3rem',
      textAlign: 'center', background: 'rgba(102,126,234,0.05)', cursor: 'pointer', marginBottom: '1.5rem'
    },
    fileInfo: {
      background: 'rgba(255,255,255,0.05)', borderRadius: '1rem', padding: '1.5rem',
      marginTop: '1rem', border: '1px solid rgba(255,255,255,0.1)'
    },
    skillTag: {
      background: 'rgba(102,126,234,0.2)', color: '#667eea', padding: '0.3rem 1rem',
      borderRadius: '2rem', fontSize: '0.85rem', fontWeight: 500
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📄 Resume Upload</h1>
      <p style={styles.subtitle}>Upload your resume for AI analysis and skill extraction</p>
      
      <div style={styles.dropZone} onClick={() => fileInputRef.current?.click()}
        onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); handleFileSelect({ target: { files: [e.dataTransfer.files[0]] } }); }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📁</div>
        <p style={{ color: '#a0aec0' }}>Drag & drop or click to browse</p>
        <p style={{ color: '#718096', fontSize: '0.85rem' }}>PDF, DOCX, TXT (Max 5MB)</p>
        <input ref={fileInputRef} type="file" accept=".pdf,.docx,.txt" onChange={handleFileSelect} style={{ display: 'none' }} />
      </div>

      {error && <div style={{ color: '#dc3545', padding: '0.5rem', background: 'rgba(220,53,69,0.1)', borderRadius: '0.5rem', marginBottom: '1rem' }}>⚠️ {error}</div>}

      {file && (
        <Card style={styles.fileInfo}>
          <div style={{ color: '#e2e8f0', fontWeight: 600, marginBottom: '0.5rem' }}>📎 {file.name}</div>
          <p style={{ color: '#a0aec0', marginBottom: '1rem' }}>{(file.size / 1024).toFixed(2)} KB</p>
          {isUploading ? <Loader /> : <Button variant="primary" onClick={handleUpload}>🚀 Upload & Analyze</Button>}
        </Card>
      )}

      {skills.length > 0 && (
        <Card style={styles.fileInfo}>
          <h3 style={{ color: '#e2e8f0', marginBottom: '1rem' }}>🤖 Extracted Skills</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {skills.map((skill, i) => <span key={i} style={styles.skillTag}>{skill}</span>)}
          </div>
        </Card>
      )}
    </div>
  );
};

export default ResumePage;