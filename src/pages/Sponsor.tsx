import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const Sponsor: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="sponsor-page reveal-on-scroll active" style={{ paddingBottom: '15rem', textAlign: 'center' }}>
      <header style={{ marginBottom: '10rem' }}>
        <h1 style={{ fontSize: '0.8rem', letterSpacing: '0.6em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '2rem' }}>
          Support My Vision
        </h1>
        <h2 style={{ fontSize: '4rem', fontFamily: 'var(--font-display)', fontWeight: '400', maxWidth: '800px', margin: '0 auto' }}>
          Your contribution fuels <br /> my creative journey.
        </h2>
      </header>

      <section style={{ maxWidth: '800px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
        <div style={{ padding: '3rem', background: '#fdfdfd', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: '1.5rem' }}>Direct Sponsorship</h3>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-secondary)' }}>
            예술적 탐구와 혁신적인 기술 융합을 위한 저의 작업에 직접 후원해 주세요. 여러분의 지원은 다음 프로젝트의 큰 동기가 됩니다.
          </p>
          <div style={{ marginTop: '3rem' }}>
            <h4 style={{ fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '1rem' }}>Bank Transfer</h4>
            <p>KB 국민은행 123456-78-90123 (김강희)</p>
          </div>
        </div>
        <div style={{ padding: '3rem', background: '#fdfdfd', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: '1.5rem' }}>Patreon / Buy Me a Coffee</h3>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-secondary)' }}>
            매달 정기 후원 또는 작은 커피 한 잔으로 저의 작업을 응원해 주세요. 후원자분들께는 독점적인 비하인드 콘텐츠를 제공합니다.
          </p>
          <div style={{ marginTop: '3rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <a href="#" style={{ display: 'block', padding: '1rem', background: 'var(--text)', color: '#fff', textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.9rem' }}>Visit Patreon</a>
            <a href="#" style={{ display: 'block', padding: '1rem', border: '1px solid var(--text)', color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.9rem' }}>Buy Me a Coffee</a>
          </div>
        </div>
      </section>

      <footer style={{ marginTop: '15rem', textAlign: 'center' }}>
        <p style={{ opacity: 0.3, fontSize: '0.8rem', letterSpacing: '0.1em' }}>Thank you for your invaluable support.</p>
      </footer>
    </div>
  );
};

export default Sponsor;
