import React, { useState } from 'react';
import Button from '@/shared/ui/Button';
import Input from '@/shared/ui/Input';
import Card from '@/shared/ui/Card';

const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const styles = {
    container: { maxWidth: '900px', margin: '0 auto', padding: '2rem' },
    header: { textAlign: 'center', marginBottom: '3rem' },
    title: { fontSize: '3rem', fontWeight: 800, background: 'linear-gradient(135deg, #667eea, #764ba2)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '1rem' },
    subtitle: { color: '#a0aec0', fontSize: '1.1rem' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' },
    contactInfo: { display: 'flex', flexDirection: 'column', gap: '1.5rem' },
    infoCard: { display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.08)' },
    infoIcon: { fontSize: '2rem' },
    form: { display: 'flex', flexDirection: 'column', gap: '1.5rem' },
    textarea: {
      width: '100%', padding: '0.8rem 1rem', background: '#1e2537', border: '1px solid #405b7c',
      borderRadius: '0.8rem', color: '#e2e8f0', fontSize: '1rem', outline: 'none', resize: 'vertical', minHeight: '150px'
    },
    successMsg: { padding: '1rem', background: 'rgba(40,167,69,0.2)', borderRadius: '0.8rem', color: '#28a745', textAlign: 'center' },
    socialLinks: { display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' },
    socialBtn: { width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '1.5rem' },
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>📬 Get in Touch</h1>
        <p style={styles.subtitle}>Have questions? We'd love to hear from you.</p>
      </div>

      <div style={styles.grid}>
        <div style={styles.contactInfo}>
          {[
            { icon: '📧', title: 'Email', content: 'support@aiinterview.com' },
            { icon: '📞', title: 'Phone', content: '+1 (555) 123-4567' },
            { icon: '📍', title: 'Office', content: '123 Tech Street, San Francisco, CA 94105' },
            { icon: '🕐', title: 'Hours', content: 'Mon-Fri: 9AM - 6PM PST' },
          ].map((item, i) => (
            <Card key={i} style={styles.infoCard}>
              <span style={styles.infoIcon}>{item.icon}</span>
              <div>
                <div style={{ color: '#e2e8f0', fontWeight: 600 }}>{item.title}</div>
                <div style={{ color: '#a0aec0' }}>{item.content}</div>
              </div>
            </Card>
          ))}
        </div>

        <Card style={{ padding: '2rem' }}>
          {submitted && <div style={styles.successMsg}>✅ Message sent successfully! We'll get back to you soon.</div>}
          <form style={styles.form} onSubmit={handleSubmit}>
            <Input label="Name" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="Your name" required />
            <Input label="Email" type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} placeholder="your@email.com" required />
            <Input label="Subject" value={form.subject} onChange={e => setForm(p => ({ ...p, subject: e.target.value }))} placeholder="How can we help?" required />
            <div>
              <label style={{ color: '#a0aec0', fontSize: '0.9rem', display: 'block', marginBottom: '0.3rem' }}>Message</label>
              <textarea style={styles.textarea} value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} placeholder="Tell us more..." required />
            </div>
            <Button type="submit" variant="primary" size="large">Send Message</Button>
          </form>
        </Card>
      </div>

      <div style={styles.socialLinks}>
        {['🐦', '💼', '🐙', '📺'].map((icon, i) => (
          <div key={i} style={styles.socialBtn}>{icon}</div>
        ))}
      </div>
    </div>
  );
};

export default ContactPage;