import React, { useState, useRef } from 'react';
import Button from '@/shared/ui/Button';
import Loader from '@/shared/ui/Loader';

const ResumeUploader = ({ onUpload, onAnalyze }) => {
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleFile = (f) => {
    setError(null);
    if (!f) return;
    if (!['application/pdf', 'application/msword', 'text/plain'].includes(f.type)) { setError('Invalid type'); return; }
    if (f.size > 5 * 1024 * 1024) { setError('File too large'); return; }
    setFile(f);
  };

  const handleUpload = async () => {
    if (!file) return;
    setIsUploading(true);
    try {
      await new Promise(r => setTimeout(r, 2000));
      onUpload?.(file);
      onAnalyze?.(['JavaScript', 'React', 'Node.js']);
    } catch { setError('Upload failed'); }
    finally { setIsUploading(false); }
  };

  return (
    <div>
      <div onClick={() => fileInputRef.current?.click()} onDragOver={e => { e.preventDefault(); setIsDragging(true); }} onDragLeave={() => setIsDragging(false)}
        onDrop={e => { e.preventDefault(); setIsDragging(false); handleFile(e.dataTransfer.files[0]); }}
        style={{ border: `2px dashed ${isDragging ? '#667eea' : 'rgba(255,255,255,0.2)'}`, borderRadius: '1.5rem', padding: '3rem', textAlign: 'center', cursor: 'pointer', background: isDragging ? 'rgba(102,126,234,0.1)' : 'rgba(255,255,255,0.02)' }}>
        <div style={{ fontSize: '3rem' }}>📁</div>
        <p style={{ color: '#a0aec0' }}>{file ? file.name : 'Drop resume here'}</p>
        <p style={{ color: '#718096', fontSize: '0.85rem' }}>PDF, DOCX, TXT</p>
        <input ref={fileInputRef} type="file" accept=".pdf,.docx,.txt" onChange={e => handleFile(e.target.files[0])} style={{ display: 'none' }} />
      </div>
      {error && <div style={{ color: '#dc3545', marginTop: '0.5rem' }}>⚠️ {error}</div>}
      {file && (
        <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: '#e2e8f0' }}>📎 {file.name} ({(file.size / 1024).toFixed(2)} KB)</span>
          {isUploading ? <Loader size="small" /> : <Button variant="primary" size="small" onClick={handleUpload}>Upload</Button>}
        </div>
      )}
    </div>
  );
};

export default ResumeUploader;