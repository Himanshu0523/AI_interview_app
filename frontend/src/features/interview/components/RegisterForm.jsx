
import React, { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import Input from '@/shared/ui/Input';
import Button from '@/shared/ui/Button';

const RegisterForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const { register, isLoading } = useAuthStore();

  const handleChange = (field) => (e) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      await register(formData);
      onSuccess?.();
    } catch (err) {
      setError('Registration failed. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {error && (
        <div style={{
          padding: '0.8rem',
          background: 'rgba(220, 53, 69, 0.1)',
          borderRadius: '0.5rem',
          color: '#dc3545',
          textAlign: 'center',
        }}>
          {error}
        </div>
      )}
      
      <Input
        label="Full Name"
        value={formData.name}
        onChange={handleChange('name')}
        placeholder="Enter your full name"
        required
      />
      
      <Input
        label="Email"
        type="email"
        value={formData.email}
        onChange={handleChange('email')}
        placeholder="Enter your email"
        required
      />
      
      <Input
        label="Password"
        type="password"
        value={formData.password}
        onChange={handleChange('password')}
        placeholder="Create a password"
        required
      />
      
      <Input
        label="Confirm Password"
        type="password"
        value={formData.confirmPassword}
        onChange={handleChange('confirmPassword')}
        placeholder="Confirm your password"
        required
      />
      
      <Button type="submit" variant="primary" size="large" disabled={isLoading}>
        {isLoading ? 'Creating Account...' : 'Create Account'}
      </Button>
    </form>
  );
};

export default RegisterForm;