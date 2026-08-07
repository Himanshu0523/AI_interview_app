import React, { useState } from 'react';
import Card from '@/shared/ui/Card';
import Button from '@/shared/ui/Button';

const SettingsPage = () => {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    interviewReminders: true,
    darkMode: true,
    autoplayVideos: false,
    showTranscript: true,
    language: 'English',
    timezone: 'America/New_York',
  });

  const toggleSetting = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    // Save settings to API
    alert('Settings saved successfully!');
  };

  const styles = {
    container: {
      maxWidth: '800px',
      margin: '0 auto',
    },
    title: {
      fontSize: '2rem',
      fontWeight: 700,
      color: '#e2e8f0',
      marginBottom: '2rem',
    },
    card: {
      background: 'rgba(255, 255, 255, 0.05)',
      borderRadius: '1.5rem',
      padding: '2rem',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      marginBottom: '1.5rem',
    },
    sectionTitle: {
      fontSize: '1.3rem',
      fontWeight: 600,
      color: '#e2e8f0',
      marginBottom: '1.5rem',
    },
    settingRow: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem 0',
      borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    },
    settingLabel: {
      color: '#e2e8f0',
      fontSize: '1rem',
    },
    settingDescription: {
      color: '#718096',
      fontSize: '0.85rem',
      marginTop: '0.2rem',
    },
    toggle: {
      width: '50px',
      height: '26px',
      borderRadius: '13px',
      background: '#667eea',
      position: 'relative',
      cursor: 'pointer',
      transition: 'background 0.3s ease',
    },
    toggleOff: {
      background: '#3d5a80',
    },
    toggleKnob: {
      width: '22px',
      height: '22px',
      borderRadius: '50%',
      background: 'white',
      position: 'absolute',
      top: '2px',
      right: '2px',
      transition: 'right 0.3s ease',
    },
    toggleKnobOff: {
      right: '26px',
    },
    select: {
      padding: '0.5rem 1rem',
      background: '#1e2537',
      border: '1px solid #405b7c',
      borderRadius: '0.5rem',
      color: '#e2e8f0',
      outline: 'none',
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>⚙️ Settings</h1>

      <Card style={styles.card}>
        <h3 style={styles.sectionTitle}>🔔 Notifications</h3>
        
        <div style={styles.settingRow}>
          <div>
            <div style={styles.settingLabel}>Email Notifications</div>
            <div style={styles.settingDescription}>Receive interview results via email</div>
          </div>
          <div
            style={{
              ...styles.toggle,
              ...(!settings.emailNotifications ? styles.toggleOff : {}),
            }}
            onClick={() => toggleSetting('emailNotifications')}
          >
            <div style={{
              ...styles.toggleKnob,
              ...(!settings.emailNotifications ? styles.toggleKnobOff : {}),
            }} />
          </div>
        </div>

        <div style={styles.settingRow}>
          <div>
            <div style={styles.settingLabel}>Interview Reminders</div>
            <div style={styles.settingDescription}>Get reminded before scheduled interviews</div>
          </div>
          <div
            style={{
              ...styles.toggle,
              ...(!settings.interviewReminders ? styles.toggleOff : {}),
            }}
            onClick={() => toggleSetting('interviewReminders')}
          >
            <div style={{
              ...styles.toggleKnob,
              ...(!settings.interviewReminders ? styles.toggleKnobOff : {}),
            }} />
          </div>
        </div>
      </Card>

      <Card style={styles.card}>
        <h3 style={styles.sectionTitle}>🎨 Appearance</h3>
        
        <div style={styles.settingRow}>
          <div>
            <div style={styles.settingLabel}>Dark Mode</div>
            <div style={styles.settingDescription}>Use dark theme for the application</div>
          </div>
          <div
            style={{
              ...styles.toggle,
              ...(!settings.darkMode ? styles.toggleOff : {}),
            }}
            onClick={() => toggleSetting('darkMode')}
          >
            <div style={{
              ...styles.toggleKnob,
              ...(!settings.darkMode ? styles.toggleKnobOff : {}),
            }} />
          </div>
        </div>

        <div style={styles.settingRow}>
          <div>
            <div style={styles.settingLabel}>Language</div>
            <div style={styles.settingDescription}>Select your preferred language</div>
          </div>
          <select style={styles.select} value={settings.language}>
            <option>English</option>
            <option>Spanish</option>
            <option>French</option>
            <option>German</option>
          </select>
        </div>
      </Card>

      <Card style={styles.card}>
        <h3 style={styles.sectionTitle}>🎥 Interview Preferences</h3>
        
        <div style={styles.settingRow}>
          <div>
            <div style={styles.settingLabel}>Auto-play Videos</div>
            <div style={styles.settingDescription}>Automatically start video feed</div>
          </div>
          <div
            style={{
              ...styles.toggle,
              ...(!settings.autoplayVideos ? styles.toggleOff : {}),
            }}
            onClick={() => toggleSetting('autoplayVideos')}
          >
            <div style={{
              ...styles.toggleKnob,
              ...(!settings.autoplayVideos ? styles.toggleKnobOff : {}),
            }} />
          </div>
        </div>

        <div style={styles.settingRow}>
          <div>
            <div style={styles.settingLabel}>Show Transcript</div>
            <div style={styles.settingDescription}>Display AI responses as text</div>
          </div>
          <div
            style={{
              ...styles.toggle,
              ...(!settings.showTranscript ? styles.toggleOff : {}),
            }}
            onClick={() => toggleSetting('showTranscript')}
          >
            <div style={{
              ...styles.toggleKnob,
              ...(!settings.showTranscript ? styles.toggleKnobOff : {}),
            }} />
          </div>
        </div>
      </Card>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button variant="primary" onClick={handleSave}>
          💾 Save Settings
        </Button>
      </div>
    </div>
  );
};

export default SettingsPage;