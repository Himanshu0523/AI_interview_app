// src/pages/RegisterPage.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import Input from '@/shared/ui/Input';
import Button from '@/shared/ui/Button';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const { register, isLoading } = useAuthStore();
  const navigate = useNavigate();

  const handleChange = (field) => (e) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    
    try {
      await register(formData);
      navigate('/dashboard');
    } catch (error) {
      setErrors({ submit: 'Registration failed' });
    }
  };

  const styles = {
    title: {
      fontSize: '2rem',
      fontWeight: 700,
      color: '#e2e8f0',
      textAlign: 'center',
      marginBottom: '2rem',
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem',
    },
    footer: {
      textAlign: 'center',
      marginTop: '1.5rem',
      color: '#a0aec0',
    },
    link: {
      color: '#667eea',
      textDecoration: 'none',
      fontWeight: 600,
    },
  };

  return (
    <div>
      <h1 style={styles.title}>Create Account</h1>
      <form style={styles.form} onSubmit={handleSubmit}>
        <Input
          label="Full Name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange('name')}
          error={errors.name}
          icon="👤"
        />
        <Input
          label="Email"
          type="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange('email')}
          error={errors.email}
          icon="📧"
        />
        <Input
          label="Password"
          type="password"
          placeholder="Create password"
          value={formData.password}
          onChange={handleChange('password')}
          error={errors.password}
          icon="🔒"
        />
        <Input
          label="Confirm Password"
          type="password"
          placeholder="Confirm password"
          value={formData.confirmPassword}
          onChange={handleChange('confirmPassword')}
          error={errors.confirmPassword}
          icon="🔒"
        />
        {errors.submit && (
          <span style={{ color: '#dc3545', textAlign: 'center' }}>{errors.submit}</span>
        )}
        <Button type="submit" variant="primary" size="large" disabled={isLoading}>
          {isLoading ? 'Creating account...' : 'Sign Up'}
        </Button>
      </form>
      <p style={styles.footer}>
        Already have an account? <Link to="/login" style={styles.link}>Login</Link>
      </p>
    </div>
  );
};

export default RegisterPage;