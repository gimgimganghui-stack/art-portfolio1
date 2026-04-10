import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';

const Journal: React.FC = () => {
  const { t } = useLanguage();
  
  const posts = [
    { 
      id: '1', 
      date: '2026.03.15', 
      title: 'The Intersection of Art and AI', 
      category: 'Thoughts',
      excerpt: 'Exploring how generative models are reshaping our understanding of creativity and authorship in the digital age.'
    },
    { 
      id: '2', 
      date: '2026.02.28', 
      title: 'Why Minimalist Design Matters in 2026', 
      category: 'Design',
      excerpt: 'In a world of constant digital noise, minimalism isn\'t just an aesthetic choice—it\'s a functional necessity.'
    },
    { 
      id: '3', 
      date: '2026.01.10', 
      title: 'Experimenting with Generative Textures', 
      category: 'Tech',
      excerpt: 'A deep dive into using noise algorithms to create organic, ever-changing backgrounds for web applications.'
    }
  ];

  return (
    <div className="journal-page" style={{ padding: '10vw 5vw', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '4rem', marginBottom: '5rem' }}>Journal</h1>
      
      <div className="posts-list">
        {posts.map((post, idx) => (
          <Link 
            to={`/journal/${post.id}`}
            key={idx} 
            className="journal-post-item"
            style={{ 
              display: 'block',
              padding: '4rem 0', 
              borderBottom: '1px solid rgba(0,0,0,0.1)',
              cursor: 'pointer',
              textDecoration: 'none',
              color: 'inherit',
              transition: 'all 0.3s ease'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1.5rem' }}>
              <span style={{ fontSize: '0.8rem', opacity: 0.4 }}>{post.date}</span>
              <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent)', fontWeight: 'bold' }}>{post.category}</span>
            </div>
            <h3 style={{ fontSize: '2.5rem', fontWeight: '500', marginBottom: '1rem', lineHeight: '1.2' }}>{post.title}</h3>
            <p style={{ fontSize: '1.1rem', opacity: 0.6, maxWidth: '700px', lineHeight: '1.6' }}>{post.excerpt}</p>
            <div style={{ marginTop: '2rem', fontSize: '0.8rem', fontWeight: 'bold', borderBottom: '1px solid currentColor', width: 'fit-content' }}>
              READ MORE →
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Journal;
