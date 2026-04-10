import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import profileImg from '../assets/profile.jpg';

const ScannerImage = ({ src, alt }: { src: string, alt: string }) => {
  const [scanPos, setScanPos] = useState(0);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      setScanPos(x);
    }
  };

  return (
    <div 
      className="scanner-container" 
      ref={containerRef}
      onMouseMove={handleMouseMove}
    >
      <img src={src} alt={alt} className="scanner-base" />
      <img 
        src={src} 
        alt={alt} 
        className="scanner-overlay" 
        style={{ clipPath: `inset(0 ${100 - scanPos}% 0 0)` }} 
      />
      <div className="scanner-line" style={{ left: `${scanPos}%` }} />
    </div>
  );
};

const Home: React.FC = () => {
  const { t } = useLanguage();
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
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
  }, []);

  return (
    <div className="home-page" style={{ position: 'relative' }}>
      
      {/* 1. Dynamic Hero */}
      <section className="section-padding hero" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
        <div className="huge-text" style={{ transform: `translateX(${-scrollY * 0.1}px)`, top: '15%' }}>
          AESTHETIC & TECHNOLOGY
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '2rem', width: '100%', zIndex: 2, alignItems: 'start' }}>
          <div className="vertical-text" style={{ paddingTop: '1rem' }}>{t('home.hero.sub')}</div>
          <div>
            <h1 style={{ 
              fontSize: 'clamp(3rem, 10vw, 9rem)', 
              lineHeight: '0.85', 
              marginBottom: '4rem', 
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontWeight: 700
            }}>
              {t('home.hero.title')}
            </h1>
            <div className="reveal-on-scroll" style={{ width: '100%', maxWidth: '900px' }}>
              <div className="video-container" style={{ width: '100%', aspectRatio: '16/9', borderRadius: '2px' }}>
                <img 
                  src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1200" 
                  alt="Motion Graphic" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(100%) brightness(0.7)' }}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem', opacity: 0.6, fontSize: '0.7rem', letterSpacing: '0.1em' }}>
                <span>SCROLL TO EXPLORE</span>
                <span>BASED IN SEOUL</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Selected Works - Editorial Grid */}
      <section className="section-padding">
        <header style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '2rem', marginBottom: '6rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <h2 style={{ fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '1rem', color: 'var(--accent)' }}>
              Selected Projects
            </h2>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontStyle: 'italic' }}>Archive 2024—26</div>
          </div>
          <Link to="/gallery" className="nav-links" style={{ textDecoration: 'none' }}>
            <span style={{ fontSize: '0.7rem', fontWeight: 'bold', letterSpacing: '0.2em' }}>VIEW ALL WORKS →</span>
          </Link>
        </header>
        
        <div className="hybrid-grid">
          {/* Main Piece */}
          <div className="grid-item reveal-on-scroll" style={{ gridColumn: '1 / 9' }}>
            <Link to="/project/aura" style={{ textDecoration: 'none', color: 'inherit' }}>
              <ScannerImage src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200" alt="Art 1" />
              <div style={{ marginTop: '2rem' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', marginBottom: '0.5rem' }}>Aura.</h3>
                <p style={{ opacity: 0.5, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Interaction Design / 2026</p>
              </div>
            </Link>
          </div>

          {/* Secondary Piece */}
          <div className="grid-item reveal-on-scroll" style={{ gridColumn: '10 / 13', marginTop: '15vw' }}>
            <Link to="/project/geometric" style={{ textDecoration: 'none', color: 'inherit' }}>
              <ScannerImage src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=600" alt="Art 2" />
              <div style={{ marginTop: '1.5rem' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>Geometric.</h3>
                <p style={{ opacity: 0.5, fontSize: '0.7rem' }}>Study 042</p>
              </div>
            </Link>
          </div>

          {/* Third Piece */}
          <div className="grid-item reveal-on-scroll" style={{ gridColumn: '2 / 6', marginTop: '5vw' }}>
             <ScannerImage src="https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=800" alt="Art 3" />
             <div style={{ marginTop: '1.5rem' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>Fluidity.</h3>
                <p style={{ opacity: 0.5, fontSize: '0.7rem' }}>Digital Motion</p>
             </div>
          </div>

          {/* Fourth Piece */}
          <div className="grid-item reveal-on-scroll" style={{ gridColumn: '7 / 13', marginTop: '-2vw' }}>
            <div className="video-container" style={{ aspectRatio: '16/9' }}>
              <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200" alt="Multimedia" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ marginTop: '1.5rem', textAlign: 'right' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem' }}>Commercial.</h3>
              <p style={{ opacity: 0.4, fontSize: '0.7rem' }}>Video Production / 2025</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Infinite Marquee */}
      <section className="marquee" style={{ margin: '8rem 0' }}>
        <div className="marquee-content">
          {[1, 2, 3].map(i => (
            <span key={i} style={{ fontSize: 'clamp(2rem, 8vw, 6rem)', fontFamily: 'var(--font-display)', fontStyle: 'italic', margin: '0 4rem', whiteSpace: 'nowrap', opacity: 0.8 }}>
              KIM KANG HEE — NOAH — CREATIVE TECH & DESIGN —
            </span>
          ))}
        </div>
      </section>

      {/* 4. Profile Section */}
      <section className="section-padding" style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '2rem' }}>
        <div className="grid-item reveal-on-scroll" style={{ gridColumn: '2 / 7' }}>
          <div className="video-container" style={{ aspectRatio: '4/5' }}>
            <img src={profileImg} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(100%)' }} />
          </div>
        </div>
        <div className="reveal-on-scroll" style={{ gridColumn: '8 / 12', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h2 style={{ fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '2rem', color: 'var(--accent)' }}>
            The Creator
          </h2>
          <h3 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontFamily: 'var(--font-display)', lineHeight: '1.1', marginBottom: '2.5rem', fontStyle: 'italic' }}>
            Noah Kim (Kimkanghee)
          </h3>
          <p style={{ fontSize: '1rem', lineHeight: '1.8', opacity: 0.7, marginBottom: '3rem' }}>
            A 2008-born creative bridging the gap between artistic expression and technological function. 
            Focusing on interactive experiences that challenge the boundaries of digital and physical mediums.
          </p>
          <Link to="/about" style={{ 
            fontSize: '0.8rem', 
            fontWeight: '600', 
            letterSpacing: '0.2em', 
            textDecoration: 'none', 
            color: 'var(--text)',
            borderBottom: '1px solid var(--accent)',
            width: 'fit-content',
            paddingBottom: '0.5rem'
          }}>
            DISCOVER THE JOURNEY
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Home;
