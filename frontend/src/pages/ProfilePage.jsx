import React, { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import Input from '@/shared/ui/Input';
import Button from '@/shared/ui/Button';
import Card from '@/shared/ui/Card';

const ProfilePage = () => {
  const { user } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: user?.name || 'Alex Chen',
    email: user?.email || 'alex@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    bio: 'Full-stack developer with 5 years of experience in web technologies.',
    linkedin: 'linkedin.com/in/alexchen',
    github: 'github.com/alexchen',
  });

  const handleChange = (field) => (e) => {
    setProfile(prev => ({ ...prev, [field]: e.target.value }));
  };

  const handleSave = () => {
    setIsEditing(false);
    // Save to API
  };

  const styles = {
    container: {
      maxWidth: '800px',
      margin: '0 auto',
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '2rem',
    },
    title: {
      fontSize: '2rem',
      fontWeight: 700,
      color: '#e2e8f0',
    },
    avatar: {
      width: '100px',
      height: '100px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '3rem',
      marginBottom: '1.5rem',
    },
    card: {
      background: 'rgba(255, 255, 255, 0.05)',
      borderRadius: '1.5rem',
      padding: '2rem',
      border: '1px solid rgba(255, 255, 255, 0.1)',
    },
    form: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '1.5rem',
    },
    fullWidth: {
      gridColumn: '1 / -1',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>👤 Profile</h1>
        <Button
          variant={isEditing ? 'primary' : 'secondary'}
          onClick={() => isEditing ? handleSave() : setIsEditing(true)}
        >
          {isEditing ? '💾 Save Changes' : '✏️ Edit Profile'}
        </Button>
      </div>

      <Card style={styles.card}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={styles.avatar}>👤</div>
          <h2 style={{ color: '#e2e8f0', marginBottom: '0.5rem' }}>{profile.name}</h2>
          <p style={{ color: '#a0aec0' }}>{profile.email}</p>
        </div>

        <div style={styles.form}>
          <Input
            label="Full Name"
            value={profile.name}
            onChange={handleChange('name')}
            disabled={!isEditing}
            icon="👤"
          />
          <Input
            label="Email"
            type="email"
            value={profile.email}
            onChange={handleChange('email')}
            disabled={!isEditing}
            icon="📧"
          />
          <Input
            label="Phone"
            value={profile.phone}
            onChange={handleChange('phone')}
            disabled={!isEditing}
            icon="📞"
          />
          <Input
            label="Location"
            value={profile.location}
            onChange={handleChange('location')}
            disabled={!isEditing}
            icon="📍"
          />
          <div style={styles.fullWidth}>
            <Input
              label="Bio"
              value={profile.bio}
              onChange={handleChange('bio')}
              disabled={!isEditing}
              icon="📝"
            />
          </div>
          <Input
            label="LinkedIn"
            value={profile.linkedin}
            onChange={handleChange('linkedin')}
            disabled={!isEditing}
            icon="💼"
          />
          <Input
            label="GitHub"
            value={profile.github}
            onChange={handleChange('github')}
            disabled={!isEditing}
            icon="🐙"
          />
        </div>
      </Card>
    </div>
  );
};

export default ProfilePage;