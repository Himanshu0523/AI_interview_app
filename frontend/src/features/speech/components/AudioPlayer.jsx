import React, { useRef, useState } from 'react';
import Button from '@/shared/ui/Button';

const AudioPlayer = ({ audioBlob, onClose }) => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  if (!audioBlob) return null;

  const togglePlay = () => { audioRef.current?.[isPlaying ? 'pause' : 'play'](); setIsPlaying(!isPlaying); };
  const format = (t) => `${Math.floor(t / 60)}:${Math.floor(t % 60).toString().padStart(2, '0')}`;

  return (
    <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '1rem', padding: '1rem', marginTop: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
        <span style={{ color: '#e2e8f0' }}>🎵 Recording</span>
        <Button variant="secondary" size="small" onClick={onClose}>✕</Button>
      </div>
      <audio ref={audioRef} src={URL.createObjectURL(audioBlob)} onTimeUpdate={() => setCurrentTime(audioRef.current?.currentTime)} onLoadedMetadata={() => setDuration(audioRef.current?.duration)} onEnded={() => setIsPlaying(false)} />
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <button onClick={togglePlay} style={{ background: '#667eea', border: 'none', width: '36px', height: '36px', borderRadius: '50%', color: 'white', cursor: 'pointer' }}>{isPlaying ? '⏸' : '▶'}</button>
        <div style={{ flex: 1, height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px' }}><div style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%`, height: '100%', background: '#667eea', borderRadius: '3px' }} /></div>
        <span style={{ color: '#a0aec0', fontSize: '0.85rem' }}>{format(currentTime)} / {format(duration)}</span>
      </div>
    </div>
  );
};

export default AudioPlayer;