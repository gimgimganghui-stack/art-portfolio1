import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const Gallery: React.FC = () => {
  const [filter, setFilter] = React.useState('All');
  const categories = ['All', 'Interaction', 'Graphic Design', '3D Art', 'Motion', 'Digital Craft'];

  useEffect(() => {
    const handleScroll = () => {
      const elements = document.querySelectorAll('.reveal-on-scroll');
      elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.9) {
          el.classList.add('active');
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, [filter]); // Re-check when filter changes

  const artworks = [
    { id: '01', title: 'Digital Senses', category: 'Interaction', year: '2026', size: 'large', url: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=1200' },
    { id: '02', title: 'Geometric Flow', category: 'Graphic Design', year: '2025', size: 'small', url: 'https://images.unsplash.com/photo-1614850523296-e8c041de4398?auto=format&fit=crop&q=80&w=800' },
    { id: '03', title: 'Aura of Light', category: '3D Art', year: '2026', size: 'medium', url: 'https://images.unsplash.com/photo-1550684376-efcbd6e3f031?auto=format&fit=crop&q=80&w=800' },
    { id: '04', title: 'Tech Narrative', category: 'Motion', year: '2024', size: 'large', url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200' },
    { id: '05', title: 'Minimalist Void', category: 'Design Study', year: '2026', size: 'small', url: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=800' },
    { id: '06', title: 'Future Pulse', category: 'Digital Craft', year: '2025', size: 'medium', url: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&q=80&w=800' },
  ];

  const filteredArtworks = filter === 'All' ? artworks : artworks.filter(art => art.category === filter || (filter === 'Graphic Design' && art.category === 'Design Study'));

  return (
    <div className="gallery-page" style={{ padding: '8vw 0' }}>
      <header style={{ marginBottom: '12rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '0.8rem', letterSpacing: '0.6em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '2rem' }}>
          Curated Archive
        </h1>
        <h2 style={{ fontSize: '4rem', fontFamily: 'var(--font-display)', fontWeight: '400', marginBottom: '4rem' }}>Selected Works</h2>
        
        {/* Filter Navigation */}
        <div style={{ display: 'flex', gap: '3rem', justifyContent: 'center', flexWrap: 'wrap', maxWidth: '800px', margin: '0 auto' }}>
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setFilter(cat)}
              style={{ 
                background: 'none', border: 'none', cursor: 'pointer',
                fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.3em',
                padding: '0.5rem 0',
                borderBottom: filter === cat ? '2px solid var(--accent)' : '2px solid transparent',
                opacity: filter === cat ? 1 : 0.4,
                fontWeight: filter === cat ? '900' : '400',
                transition: 'all 0.3s ease',
                color: 'var(--text)'
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      <div className="hybrid-grid" style={{ gap: '8rem 4rem' }}>
        {filteredArtworks.map((art, index) => (
          <Link 
            to={`/project/${art.id}`}
            key={art.id} 
            className={`grid-item reveal-on-scroll active`} // Pre-activate for filtered items or handle via effect
            style={{ 
              gridColumn: art.size === 'large' ? '1 / 9' : art.size === 'medium' ? '4 / 11' : '8 / 13',
              marginTop: index % 2 === 0 ? '0' : '10vw',
              textDecoration: 'none',
              color: 'inherit'
            }}
          >
            <div className="gallery-item-wrapper" style={{ position: 'relative' }}>
              <img 
                src={art.url} 
                alt={art.title} 
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
              <div className="item-details" style={{ marginTop: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderBottom: '1px solid #eee', paddingBottom: '1rem' }}>
                  <span style={{ fontSize: '0.7rem', opacity: 0.4 }}>{art.id}</span>
                  <h3 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)' }}>{art.title}</h3>
                  <span style={{ fontSize: '0.8rem', color: 'var(--accent)', fontWeight: '600' }}>{art.year}</span>
                </div>
                <p style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.2em', marginTop: '1rem', color: 'var(--text-secondary)' }}>
                  {art.category}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <footer style={{ marginTop: '15rem', textAlign: 'center' }}>
        <p style={{ opacity: 0.3, fontSize: '0.8rem', letterSpacing: '0.1em' }}>End of Collection / 2026</p>
      </footer>
    </div>
  );
};

export default Gallery;
