import React, { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import Input from '@/shared/ui/Input';
import Button from '@/shared/ui/Button';

const RegisterForm = ({ onSuccess }) => {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const { register, isLoading } = useAuthStore();

  const handleChange = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) { setError('Passwords do not match'); return; }
    try {
      await register(form);
      onSuccess?.();
    } catch {
      setError('Registration failed. Try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {error && <div style={{ padding: '0.8rem', background: 'rgba(220,53,69,0.1)', borderRadius: '0.5rem', color: '#dc3545', textAlign: 'center' }}>{error}</div>}
      <Input label="Full Name" value={form.name} onChange={handleChange('name')} placeholder="Enter your name" required />
      <Input label="Email" type="email" value={form.email} onChange={handleChange('email')} placeholder="Enter your email" required />
      <Input label="Password" type="password" value={form.password} onChange={handleChange('password')} placeholder="Create password" required />
      <Input label="Confirm Password" type="password" value={form.confirmPassword} onChange={handleChange('confirmPassword')} placeholder="Confirm password" required />
      <Button type="submit" variant="primary" size="large" disabled={isLoading}>{isLoading ? 'Creating...' : 'Create Account'}</Button>
    </form>
  );
};

export default RegisterForm;