
import React, { useState, useRef } from 'react';
import Button from '@/shared/ui/Button';
import Loader from '@/shared/ui/Loader';

const ResumeUploader = ({ onUpload, onAnalyze }) => {
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileSelect = (selectedFile) => {
    setError(null);
    
    if (!selectedFile) return;
    
    const allowedTypes = ['application/pdf', 'application/msword', 'text/plain'];
    const maxSize = 5 * 1024 * 1024; // 5MB
    
    if (!allowedTypes.includes(selectedFile.type)) {
      setError('Invalid file type. Please upload PDF, DOCX, or TXT files.');
      return;
    }
    
    if (selectedFile.size > maxSize) {
      setError('File too large. Maximum size is 5MB.');
      return;
    }
    
    setFile(selectedFile);
  };

  const handleUpload = async () => {
    if (!file) return;
    
    setIsUploading(true);
    setError(null);
    
    try {
      // Simulate upload
      await new Promise(resolve => setTimeout(resolve, 2000));
      onUpload?.(file);
      
      // Simulate analysis
      const mockSkills = ['JavaScript', 'React', 'Node.js', 'Python', 'SQL'];
      onAnalyze?.(mockSkills);
    } catch (err) {
      setError('Upload failed. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileSelect(e.dataTransfer.files[0]);
  };

  const styles = {
    container: {
      width: '100%',
    },
    dropZone: {
      border: `2px dashed ${isDragging ? '#667eea' : 'rgba(255, 255, 255, 0.2)'}`,
      borderRadius: '1.5rem',
      padding: '3rem',
      textAlign: 'center',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      background: isDragging ? 'rgba(102, 126, 234, 0.1)' : 'rgba(255, 255, 255, 0.02)',
    },
    icon: {
      fontSize: '3rem',
      marginBottom: '1rem',
    },
    text: {
      color: '#a0aec0',
      marginBottom: '0.5rem',
    },
    hint: {
      color: '#718096',
      fontSize: '0.85rem',
    },
    fileInfo: {
      marginTop: '1.5rem',
      padding: '1rem',
      background: 'rgba(255, 255, 255, 0.05)',
      borderRadius: '1rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    fileName: {
      color: '#e2e8f0',
      fontWeight: 500,
    },
    fileSize: {
      color: '#718096',
      fontSize: '0.85rem',
    },
    error: {
      marginTop: '1rem',
      padding: '0.8rem',
      background: 'rgba(220, 53, 69, 0.1)',
      borderRadius: '0.5rem',
      color: '#dc3545',
      fontSize: '0.9rem',
    },
  };

  return (
    <div style={styles.container}>
      <div
        style={styles.dropZone}
        onClick={() => fileInputRef.current?.click()}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div style={styles.icon}>📁</div>
        <p style={styles.text}>
          {file ? file.name : 'Drag & drop your resume here'}
        </p>
        <p style={styles.hint}>or click to browse (PDF, DOCX, TXT)</p>
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.docx,.txt"
          onChange={(e) => handleFileSelect(e.target.files[0])}
          style={{ display: 'none' }}
        />
      </div>

      {error && <div style={styles.error}>⚠️ {error}</div>}

      {file && (
        <div style={styles.fileInfo}>
          <div>
            <div style={styles.fileName}>📎 {file.name}</div>
            <div style={styles.fileSize}>
              {(file.size / 1024).toFixed(2)} KB
            </div>
          </div>
          {isUploading ? (
            <Loader size="small" />
          ) : (
            <Button variant="primary" size="small" onClick={handleUpload}>
              Upload & Analyze
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default ResumeUploader;