import React from 'react';
import { useLanguage } from '../hooks/useLanguage';

const Footer: React.FC = () => {
  const { t } = useLanguage();
  return (
    <footer style={{ 
      padding: '10vw 6vw 4vw', 
      borderTop: '1px solid var(--border-color)', 
      marginTop: '10rem',
      background: 'var(--bg)',
      color: 'var(--text)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div className="huge-text" style={{ bottom: '-5%', right: '0', opacity: 0.02 }}>
        CONTACT
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '4vw' }}>
        <div>
          <h2 style={{ 
            fontSize: 'clamp(2.5rem, 6vw, 6rem)', 
            lineHeight: '0.9', 
            marginBottom: '3rem', 
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic'
          }}>
            Let's create <br /> something bold.
          </h2>
          <p style={{ fontSize: '1rem', opacity: 0.5, maxWidth: '450px', lineHeight: '1.8' }}>
            Bridging the gap between artistic expression and technological function. 
            Available for selected collaborations and creative projects.
          </p>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingTop: '1rem' }}>
          <span style={{ fontSize: '0.65rem', opacity: 0.4, letterSpacing: '0.4em', textTransform: 'uppercase', color: 'var(--accent)' }}>Social</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <a href="https://www.instagram.com/nkoahee.zip/" target="_blank" rel="noopener noreferrer" style={{ fontSize: '1.2rem', textDecoration: 'none', color: 'var(--text)', transition: 'opacity 0.3s' }}>Instagram</a>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingTop: '1rem' }}>
          <span style={{ fontSize: '0.65rem', opacity: 0.4, letterSpacing: '0.4em', textTransform: 'uppercase', color: 'var(--accent)' }}>Contact</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <a href="mailto:kimkanghee.design@gmail.com" style={{ 
              fontSize: '1.2rem', 
              textDecoration: 'none', 
              color: 'var(--text)',
              borderBottom: '1px solid var(--accent)',
              width: 'fit-content'
            }}>Email Noah</a>
            <span style={{ fontSize: '0.9rem', opacity: 0.4, marginTop: '1rem' }}>GMT+9 SEOUL</span>
          </div>
        </div>
      </div>

      <div style={{ 
        marginTop: '10vw', 
        paddingTop: '2rem', 
        borderTop: '1px solid var(--border-color)', 
        display: 'flex', 
        justifyContent: 'space-between',
        fontSize: '0.65rem',
        letterSpacing: '0.1em',
        opacity: 0.4,
        textTransform: 'uppercase'
      }}>
        <span>&copy; {new Date().getFullYear()} NOAH KIMKANGHEE. ALL RIGHTS RESERVED.</span>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
