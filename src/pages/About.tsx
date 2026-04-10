import React, { useEffect } from 'react';
import profileImg from '../assets/profile.jpg';
import { useLanguage } from '../hooks/useLanguage';

const About: React.FC = () => {
  const { t } = useLanguage();

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal-on-scroll');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });
    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="about-page" style={{ padding: '15vh 6vw' }}>
      
      {/* 1. Introduction - Editorial Header */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '2rem', marginBottom: '15rem' }}>
        <div className="reveal-on-scroll" style={{ gridColumn: '1 / 6' }}>
          <h1 style={{ 
            fontSize: 'clamp(3rem, 8vw, 6rem)', 
            lineHeight: '0.9', 
            marginBottom: '4rem', 
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic'
          }}>
            About the <br /> 
            <span style={{ color: 'var(--accent)' }}>Creative Mind.</span>
          </h1>
          <div style={{ maxWidth: '400px', opacity: 0.6, fontSize: '1.1rem', lineHeight: '1.8' }}>
            <p style={{ marginBottom: '2rem' }}>
              Born in 2008, Noah Kim is a multi-disciplinary designer and creative technologist 
              based in Seoul. Focusing on the intersection of human emotion and digital precision.
            </p>
            <div className="vertical-text" style={{ height: '100px', marginLeft: '0' }}>STORY — ARCHIVE</div>
          </div>
        </div>

        <div className="grid-item reveal-on-scroll" style={{ gridColumn: '7 / 13', position: 'relative' }}>
          <div className="video-container" style={{ aspectRatio: '3/4', overflow: 'hidden' }}>
            <img 
              src={profileImg} 
              alt="Noah profile" 
              style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(100%) brightness(0.8)' }}
            />
          </div>
          <div style={{ 
            position: 'absolute', 
            bottom: '-3rem', 
            left: '-3rem', 
            background: 'var(--accent)', 
            color: '#000', 
            padding: '2rem',
            fontFamily: 'var(--font-display)',
            fontSize: '1.5rem',
            fontStyle: 'italic',
            fontWeight: 'bold',
            zIndex: 2
          }}>
            Est. 2008
          </div>
        </div>
      </section>

      {/* 2. Philosophy Section */}
      <section className="reveal-on-scroll" style={{ marginBottom: '15rem', borderLeft: '1px solid var(--border-color)', paddingLeft: '4rem', maxWidth: '800px' }}>
        <h2 style={{ fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '3rem', color: 'var(--accent)' }}>
          Philosophy
        </h2>
        <p style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontFamily: 'var(--font-display)', lineHeight: '1.2', marginBottom: '4rem' }}>
          "Code is not just logic; it's a medium for poetic expression. Design is not just aesthetics; it's a bridge for human connection."
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', fontFamily: 'var(--font-display)' }}>The Human Element</h3>
            <p style={{ opacity: 0.5, lineHeight: '1.8' }}>
              Exploring how technology can better serve human needs and emotional connections, 
              ensuring digital experiences feel natural and meaningful.
            </p>
          </div>
          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', fontFamily: 'var(--font-display)' }}>Generative Systems</h3>
            <p style={{ opacity: 0.5, lineHeight: '1.8' }}>
              Using code as a brush to create generative art and dynamic visual systems 
              that evolve and respond to environmental or user input.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Tech Stack / Capabilities */}
      <section style={{ marginBottom: '15rem' }}>
        <header style={{ marginBottom: '6rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: '1px solid var(--border-color)', paddingBottom: '2rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', fontStyle: 'italic' }}>Stack & Tools</h2>
          <span style={{ fontSize: '0.7rem', opacity: 0.4 }}>VERSATILITY IN CREATION</span>
        </header>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '4rem' }}>
          {[
            { cat: "Design", tools: ["Photoshop", "Illustrator", "Dimension"] },
            { cat: "3D", tools: ["Blender", "Meshmixer", "Fusion 360"] },
            { cat: "Motion", tools: ["After Effects", "Premiere Pro", "DaVinci"] },
            { cat: "Code", tools: ["Processing", "React", "TypeScript", "Vite"] }
          ].map((item, i) => (
            <div key={i} className="reveal-on-scroll">
              <h4 style={{ fontSize: '0.6rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '2rem' }}>{item.cat}</h4>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {item.tools.map((t, j) => (
                  <li key={j} style={{ fontSize: '1.1rem', marginBottom: '0.8rem', opacity: 0.8 }}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Future Vision - Large Typography */}
      <section className="reveal-on-scroll" style={{ background: 'var(--secondary-bg)', padding: '8rem 6rem', borderRadius: '4px', position: 'relative', overflow: 'hidden' }}>
        <div className="huge-text" style={{ top: '-10%', left: '-5%', opacity: 0.05 }}>FUTURE</div>
        <div style={{ position: 'relative', zIndex: 2 }}>
          <h2 style={{ fontSize: '0.65rem', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '3rem', color: 'var(--accent)' }}>Vision</h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {[
              { title: "Global Designer", desc: "Impact the world through innovative design-tech solutions." },
              { title: "Hybrid Projects", desc: "Bridge the gap between physical and digital spaces." },
              { title: "Tech Ethics", desc: "Advocate for accessible and ethically designed technology." }
            ].map((goal, i) => (
              <li key={i} style={{ marginBottom: '4rem' }}>
                <h3 style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', marginBottom: '1rem' }}>{goal.title}</h3>
                <p style={{ fontSize: '1.1rem', opacity: 0.5 }}>{goal.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

    </div>
  );
};

export default About;
