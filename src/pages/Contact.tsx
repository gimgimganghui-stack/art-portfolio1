import React, { useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <div className="contact-page" style={{ maxWidth: '1000px', margin: '0 auto', padding: '10vw 5vw' }}>
      <header style={{ marginBottom: '8rem', textAlign: 'left' }}>
        <h1 style={{ fontSize: '5rem', fontFamily: 'var(--font-display)', marginBottom: '2rem', lineHeight: '1' }}>
          {t('contact.title') || "Let's Create."}
        </h1>
        <p style={{ fontSize: '1.5rem', opacity: 0.7, maxWidth: '600px', lineHeight: '1.6' }}>
          {t('contact.desc') || "Currently open for commissions and global collaborations."}
        </p>
      </header>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8rem' }}>
        {/* Left: Contact Form */}
        <section>
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group" style={{ marginBottom: '3rem' }}>
              <label style={{ display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '1rem', color: 'var(--accent)' }}>Name</label>
              <input 
                type="text" 
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="Your name"
                style={{ width: '100%', background: 'none', border: 'none', borderBottom: '1px solid rgba(0,0,0,0.2)', padding: '1rem 0', fontSize: '1.2rem', outline: 'none', color: 'var(--text)' }}
              />
            </div>
            <div className="form-group" style={{ marginBottom: '3rem' }}>
              <label style={{ display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '1rem', color: 'var(--accent)' }}>Email</label>
              <input 
                type="email" 
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="your@email.com"
                style={{ width: '100%', background: 'none', border: 'none', borderBottom: '1px solid rgba(0,0,0,0.2)', padding: '1rem 0', fontSize: '1.2rem', outline: 'none', color: 'var(--text)' }}
              />
            </div>
            <div className="form-group" style={{ marginBottom: '4rem' }}>
              <label style={{ display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '1rem', color: 'var(--accent)' }}>Message</label>
              <textarea 
                required
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                placeholder="Tell me about your project"
                rows={4}
                style={{ width: '100%', background: 'none', border: 'none', borderBottom: '1px solid rgba(0,0,0,0.2)', padding: '1rem 0', fontSize: '1.2rem', outline: 'none', color: 'var(--text)', resize: 'none' }}
              />
            </div>
            <button 
              type="submit" 
              disabled={status !== 'idle'}
              style={{ 
                background: 'var(--text)', color: 'var(--bg)', border: 'none', 
                padding: '1.5rem 4rem', fontSize: '0.8rem', letterSpacing: '0.3em', 
                textTransform: 'uppercase', fontWeight: 'bold', cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              {status === 'sending' ? 'Sending...' : status === 'success' ? 'Sent!' : 'Send Message'}
            </button>
          </form>
        </section>

        {/* Right: Info */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
          <div>
            <h4 style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', opacity: 0.4, marginBottom: '1.5rem' }}>Email</h4>
            <a href="mailto:kimkanghee.design@gmail.com" className="contact-link" style={{ fontSize: '1.8rem', textDecoration: 'none', color: 'inherit', fontWeight: '500' }}>
              kimkanghee.design@gmail.com
            </a>
          </div>
          <div>
            <h4 style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', opacity: 0.4, marginBottom: '1.5rem' }}>Social</h4>
            <a href="https://instagram.com/nkoahee.zip" target="_blank" rel="noopener noreferrer" className="contact-link" style={{ fontSize: '1.8rem', textDecoration: 'none', color: 'inherit', fontWeight: '500' }}>
              @nkoahee.zip
            </a>
          </div>
          <div style={{ marginTop: 'auto', padding: '2rem', background: 'var(--accent)', color: 'white' }}>
            <p style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
              "Design is not just what it looks like and feels like. Design is how it works."
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contact;
