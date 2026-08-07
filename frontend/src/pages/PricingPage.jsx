import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '@/shared/ui/Button';
import Card from '@/shared/ui/Card';

const PricingPage = () => {
  const [isAnnual, setIsAnnual] = useState(true);
  const navigate = useNavigate();

  const plans = [
    {
      name: 'Starter',
      icon: '🚀',
      monthlyPrice: 0,
      annualPrice: 0,
      features: ['5 interviews/month', 'Basic skill analysis', 'Text-based feedback', 'Community support'],
      color: '#667eea',
      popular: false,
    },
    {
      name: 'Professional',
      icon: '💼',
      monthlyPrice: 29,
      annualPrice: 290,
      features: ['Unlimited interviews', 'Advanced AI feedback', 'Video & pose analysis', 'Code compiler', 'Priority support', 'Resume analysis'],
      color: '#764ba2',
      popular: true,
    },
    {
      name: 'Enterprise',
      icon: '🏢',
      monthlyPrice: 99,
      annualPrice: 990,
      features: ['Everything in Pro', 'Custom interview scenarios', 'Team management', 'API access', 'Dedicated support', 'Custom integrations', 'Analytics dashboard'],
      color: '#dc3545',
      popular: false,
    },
  ];

  const faqs = [
    { q: 'Can I switch plans?', a: 'Yes, you can upgrade or downgrade at any time. Changes take effect immediately.' },
    { q: 'Is there a free trial?', a: 'The Starter plan is always free. Professional plan comes with a 7-day free trial.' },
    { q: 'What payment methods?', a: 'We accept all major credit cards, PayPal, and bank transfers for Enterprise.' },
    { q: 'Can I cancel anytime?', a: 'Absolutely! No long-term contracts. Cancel with one click.' },
  ];

  const styles = {
    container: { maxWidth: '1200px', margin: '0 auto', padding: '2rem' },
    header: { textAlign: 'center', marginBottom: '3rem' },
    title: { fontSize: '3rem', fontWeight: 800, background: 'linear-gradient(135deg, #667eea, #764ba2)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '1rem' },
    subtitle: { color: '#a0aec0', fontSize: '1.2rem' },
    toggle: { display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', marginBottom: '3rem' },
    toggleLabel: { color: '#a0aec0', fontWeight: 500 },
    toggleSwitch: { width: '60px', height: '30px', borderRadius: '15px', background: '#667eea', position: 'relative', cursor: 'pointer' },
    toggleKnob: { width: '26px', height: '26px', borderRadius: '50%', background: 'white', position: 'absolute', top: '2px', transition: 'all 0.3s' },
    saveBadge: { background: 'rgba(40,167,69,0.2)', color: '#28a745', padding: '0.2rem 0.8rem', borderRadius: '1rem', fontSize: '0.85rem' },
    plansGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '4rem' },
    planCard: { padding: '2rem', textAlign: 'center', border: '2px solid transparent', position: 'relative', overflow: 'hidden' },
    popularBadge: { position: 'absolute', top: '20px', right: '-30px', background: '#667eea', color: 'white', padding: '0.3rem 3rem', transform: 'rotate(45deg)', fontSize: '0.8rem', fontWeight: 600 },
    planIcon: { fontSize: '3rem', marginBottom: '1rem' },
    planName: { color: '#e2e8f0', fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' },
    price: { fontSize: '3rem', fontWeight: 800, marginBottom: '0.5rem' },
    period: { color: '#a0aec0', fontSize: '0.9rem', marginBottom: '1.5rem' },
    featureList: { listStyle: 'none', textAlign: 'left', marginBottom: '2rem' },
    feature: { padding: '0.5rem 0', color: '#a0aec0', display: 'flex', alignItems: 'center', gap: '0.5rem' },
    faqGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem' },
    faqCard: { padding: '1.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '1rem' },
    faqQ: { color: '#e2e8f0', fontWeight: 600, marginBottom: '0.5rem' },
    faqA: { color: '#a0aec0', lineHeight: 1.6 },
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Simple, Transparent Pricing</h1>
        <p style={styles.subtitle}>Choose the plan that fits your interview preparation needs</p>
      </div>

      <div style={styles.toggle}>
        <span style={{ ...styles.toggleLabel, color: !isAnnual ? '#e2e8f0' : '#a0aec0' }}>Monthly</span>
        <div style={styles.toggleSwitch} onClick={() => setIsAnnual(!isAnnual)}>
          <div style={{ ...styles.toggleKnob, right: isAnnual ? '2px' : '32px' }} />
        </div>
        <span style={{ ...styles.toggleLabel, color: isAnnual ? '#e2e8f0' : '#a0aec0' }}>
          Annual <span style={styles.saveBadge}>Save 20%</span>
        </span>
      </div>

      <div style={styles.plansGrid}>
        {plans.map((plan, i) => (
          <Card key={i} style={{ ...styles.planCard, borderColor: plan.popular ? plan.color : 'transparent' }} hoverEffect>
            {plan.popular && <div style={styles.popularBadge}>Popular</div>}
            <div style={styles.planIcon}>{plan.icon}</div>
            <h3 style={styles.planName}>{plan.name}</h3>
            <div style={{ ...styles.price, color: plan.color }}>
              ${isAnnual ? (plan.annualPrice / 12).toFixed(0) : plan.monthlyPrice}
              <span style={{ fontSize: '1rem', color: '#a0aec0' }}>/mo</span>
            </div>
            <p style={styles.period}>
              {isAnnual ? `$${plan.annualPrice} billed annually` : 'Billed monthly'}
            </p>
            <ul style={styles.featureList}>
              {plan.features.map((f, j) => (
                <li key={j} style={styles.feature}>
                  <span style={{ color: plan.color }}>✓</span> {f}
                </li>
              ))}
            </ul>
            <Button variant={plan.popular ? 'primary' : 'secondary'} size="large" style={{ width: '100%' }}
              onClick={() => navigate(plan.name === 'Starter' ? '/register' : '/register')}>
              {plan.name === 'Starter' ? 'Start Free' : 'Get Started'}
            </Button>
          </Card>
        ))}
      </div>

      <div>
        <h2 style={{ ...styles.title, fontSize: '2rem', marginBottom: '2rem' }}>❓ Frequently Asked Questions</h2>
        <div style={styles.faqGrid}>
          {faqs.map((faq, i) => (
            <Card key={i} style={styles.faqCard}>
              <h3 style={styles.faqQ}>{faq.q}</h3>
              <p style={styles.faqA}>{faq.a}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PricingPage;