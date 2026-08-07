// src/pages/LoginPage.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import Input from '@/shared/ui/Input';
import Button from '@/shared/ui/Button';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const { login, isLoading } = useAuthStore();
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!email) newErrors.email = 'Email is required';
    if (!password) newErrors.password = 'Password is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    
    try {
      await login({ email, password });
      navigate('/dashboard');
    } catch (error) {
      setErrors({ submit: 'Invalid credentials' });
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
      <h1 style={styles.title}>Welcome Back</h1>
      <form style={styles.form} onSubmit={handleSubmit}>
        <Input
          label="Email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          icon="📧"
        />
        <Input
          label="Password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          icon="🔒"
        />
        {errors.submit && (
          <span style={{ color: '#dc3545', textAlign: 'center' }}>{errors.submit}</span>
        )}
        <Button type="submit" variant="primary" size="large" disabled={isLoading}>
          {isLoading ? 'Logging in...' : 'Login'}
        </Button>
      </form>
      <p style={styles.footer}>
        Don't have an account? <Link to="/register" style={styles.link}>Sign up</Link>
      </p>
    </div>
  );
};

export default LoginPage;