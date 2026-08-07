import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '@/shared/ui/Card';
import Button from '@/shared/ui/Button';
import Input from '@/shared/ui/Input';

const BlogPage = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Interview Tips', 'Career Advice', 'Tech Trends', 'AI & ML', 'Success Stories'];

  const posts = [
    {
      id: 1, title: '10 Tips to Ace Your Technical Interview', excerpt: 'Master the art of technical interviews with these proven strategies...',
      category: 'Interview Tips', date: '2024-01-15', readTime: '8 min', author: 'Sarah Chen', image: '📝', featured: true
    },
    {
      id: 2, title: 'The Future of AI in Recruitment', excerpt: 'How artificial intelligence is transforming the hiring landscape...',
      category: 'AI & ML', date: '2024-01-12', readTime: '6 min', author: 'Mike Rodriguez', image: '🤖'
    },
    {
      id: 3, title: 'From Bootcamp to Senior Developer', excerpt: 'A journey of continuous learning and career growth in tech...',
      category: 'Success Stories', date: '2024-01-10', readTime: '5 min', author: 'Emily Watson', image: '🚀'
    },
    {
      id: 4, title: 'System Design Interview Guide', excerpt: 'Everything you need to know about system design interviews...',
      category: 'Interview Tips', date: '2024-01-08', readTime: '12 min', author: 'David Kim', image: '🏗️'
    },
    {
      id: 5, title: 'Top Programming Languages in 2024', excerpt: 'Which programming languages are most in demand this year...',
      category: 'Tech Trends', date: '2024-01-05', readTime: '7 min', author: 'Sarah Chen', image: '💻'
    },
    {
      id: 6, title: 'Negotiating Your Tech Salary', excerpt: 'Learn how to negotiate the best compensation package...',
      category: 'Career Advice', date: '2024-01-03', readTime: '9 min', author: 'Mike Rodriguez', image: '💰'
    },
  ];

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const styles = {
    container: { maxWidth: '1200px', margin: '0 auto', padding: '2rem' },
    header: { textAlign: 'center', marginBottom: '3rem' },
    title: { fontSize: '3rem', fontWeight: 800, background: 'linear-gradient(135deg, #667eea, #764ba2)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '1rem' },
    subtitle: { color: '#a0aec0', fontSize: '1.2rem' },
    searchBar: { maxWidth: '500px', margin: '0 auto 2rem' },
    categories: { display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0.8rem', marginBottom: '3rem' },
    categoryBtn: (active) => ({
      padding: '0.5rem 1.5rem', borderRadius: '2rem', border: '1px solid rgba(102,126,234,0.3)',
      background: active ? 'rgba(102,126,234,0.2)' : 'transparent', color: active ? '#667eea' : '#a0aec0',
      cursor: 'pointer', fontWeight: 500, transition: 'all 0.3s'
    }),
    postsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' },
    postCard: { padding: '1.5rem', cursor: 'pointer', height: '100%', display: 'flex', flexDirection: 'column' },
    featuredCard: { padding: '2rem', cursor: 'pointer', gridColumn: '1 / -1', display: 'flex', gap: '2rem', alignItems: 'center' },
    postImage: { fontSize: '4rem', marginBottom: '1rem' },
    postCategory: { display: 'inline-block', padding: '0.2rem 0.8rem', borderRadius: '1rem', fontSize: '0.8rem', fontWeight: 500, background: 'rgba(102,126,234,0.15)', color: '#667eea', marginBottom: '0.8rem' },
    postTitle: { color: '#e2e8f0', fontSize: '1.3rem', fontWeight: 600, marginBottom: '0.8rem' },
    postExcerpt: { color: '#a0aec0', fontSize: '0.95rem', lineHeight: 1.6, flex: 1 },
    postMeta: { display: 'flex', gap: '1rem', color: '#718096', fontSize: '0.85rem', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)' },
    newsletter: { textAlign: 'center', padding: '3rem', background: 'linear-gradient(135deg, rgba(102,126,234,0.1), rgba(118,75,162,0.1))', borderRadius: '2rem', marginTop: '4rem' },
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>📚 Blog & Resources</h1>
        <p style={styles.subtitle}>Insights, tips, and stories to boost your tech career</p>
      </div>

      <div style={styles.searchBar}>
        <Input placeholder="Search articles..." icon="🔍" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
      </div>

      <div style={styles.categories}>
        {categories.map(cat => (
          <button key={cat} style={styles.categoryBtn(activeCategory === cat)} onClick={() => setActiveCategory(cat)}>
            {cat}
          </button>
        ))}
      </div>

      <div style={styles.postsGrid}>
        {filteredPosts.map(post => (
          <Card key={post.id} style={post.featured ? styles.featuredCard : styles.postCard} hoverEffect onClick={() => navigate(`/blog/${post.id}`)}>
            <div style={styles.postImage}>{post.image}</div>
            <div>
              <span style={styles.postCategory}>{post.category}</span>
              <h3 style={styles.postTitle}>{post.title}</h3>
              <p style={styles.postExcerpt}>{post.excerpt}</p>
              <div style={styles.postMeta}>
                <span>👤 {post.author}</span>
                <span>📅 {post.date}</span>
                <span>⏱️ {post.readTime}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div style={styles.newsletter}>
        <h2 style={{ color: '#e2e8f0', fontSize: '2rem', marginBottom: '1rem' }}>📧 Stay Updated</h2>
        <p style={{ color: '#a0aec0', marginBottom: '2rem' }}>Get the latest interview tips and tech insights delivered to your inbox</p>
        <div style={{ display: 'flex', gap: '1rem', maxWidth: '500px', margin: '0 auto' }}>
          <Input placeholder="Enter your email" style={{ flex: 1 }} />
          <Button variant="primary">Subscribe</Button>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;