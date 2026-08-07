import React from 'react';
import { useRecorder } from '../hooks/useRecorder';
import Button from '@/shared/ui/Button';

const MicrophoneButton = () => {
  const { isRecording, startRecording, stopRecording } = useRecorder();
  return (
    <Button variant={isRecording ? 'danger' : 'secondary'} onClick={isRecording ? stopRecording : startRecording}
      style={{ animation: isRecording ? 'pulse 1.5s infinite' : 'none' }}>
      {isRecording ? '🔴 Stop' : '🎤 Record'}
      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.7} }`}</style>
    </Button>
  );
};

export default MicrophoneButton;