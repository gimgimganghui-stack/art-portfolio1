import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';

const journalPosts: Record<string, any> = {
  '1': {
    date: '2026.03.15',
    title: 'The Intersection of Art and AI',
    category: 'Thoughts',
    content: `
      In 2026, the boundary between human creativity and machine intelligence has become a blur. 
      As a 2008-born creative, I've seen the rapid evolution of these tools. 
      This post explores how we can maintain our artistic soul while leveraging the power of neural networks.
      
      The key is not to compete with the machine, but to treat it as a new kind of brush—one that can 
      dream with us. My recent experiments with generative textures have shown that the most 
      interesting results come from the friction between human intent and machine randomness.
    `,
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200'
  },
  '2': {
    date: '2026.02.28',
    title: 'Why Minimalist Design Matters in 2026',
    category: 'Design',
    content: `
      Minimalism is no longer just an aesthetic choice; it's a necessity in an age of information overload. 
      In this journal entry, I reflect on the principles of "Less but Better" and how they apply to 
      modern interactive experiences.
      
      A truly minimalist interface doesn't just look clean—it thinks clearly. It respects the user's 
      attention and provides only what is essential for the moment.
    `,
    image: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=1200'
  },
  '3': {
    date: '2026.01.10',
    title: 'Experimenting with Generative Textures',
    category: 'Tech',
    content: `
      Texture is the soul of digital objects. This month, I've been diving deep into noise-based 
      generation techniques to create surfaces that feel alive. 
      
      Using Processing and custom GLSL shaders, I've developed a system that reacts to environmental 
      sound, creating a tactile visual experience that changes in real-time.
    `,
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200'
  }
};

const JournalDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { t } = useLanguage();
  const post = journalPosts[id || '1'];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!post) return <div style={{ padding: '10rem', textAlign: 'center' }}>Post not found.</div>;

  return (
    <div className="journal-detail reveal-on-scroll active" style={{ maxWidth: '900px', margin: '0 auto', paddingBottom: '15rem' }}>
      <header style={{ marginTop: '8rem', marginBottom: '4rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '2rem' }}>
          <span style={{ fontSize: '0.9rem', color: 'var(--accent)', fontWeight: '600' }}>{post.category}</span>
          <span style={{ fontSize: '0.9rem', opacity: 0.4 }}>{post.date}</span>
        </div>
        <h1 style={{ fontSize: '4rem', fontFamily: 'var(--font-display)', lineHeight: '1.1', marginBottom: '2rem' }}>
          {post.title}
        </h1>
      </header>

      <div style={{ width: '100%', height: '50vh', overflow: 'hidden', marginBottom: '5rem' }}>
        <img src={post.image} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>

      <article style={{ fontSize: '1.3rem', lineHeight: '2', color: 'var(--text-secondary)', whiteSpace: 'pre-line' }}>
        {post.content}
      </article>

      <div style={{ marginTop: '10rem', textAlign: 'center' }}>
        <Link to="/journal" style={{ fontSize: '0.8rem', letterSpacing: '0.3em', textTransform: 'uppercase', borderBottom: '1px solid #000', paddingBottom: '10px' }}>
          &larr; Back to Journal
        </Link>
      </div>
    </div>
  );
};

export default JournalDetail;
