import React, { useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';

const Support: React.FC = () => {
  const { t } = useLanguage();
  const [selectedTier, setSelectedTier] = useState<{name: string, price: string} | null>(null);
  const [showCopyMessage, setShowCopyMessage] = useState(false);

  const bankInfo = "Toss Bank 1908-5371-2692"; 

  const handleCopy = () => {
    navigator.clipboard.writeText(bankInfo);
    setShowCopyMessage(true);
    setTimeout(() => setShowCopyMessage(false), 2000);
  };

  return (
    <div className="support-page" style={{ padding: '10vw 5vw', maxWidth: '1200px', margin: '0 auto' }}>
      {/* 1. Header */}
      <section style={{ textAlign: 'center', marginBottom: '8rem' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '5rem', marginBottom: '2rem' }}>{t('support.title')}</h1>
        <p style={{ fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto', lineHeight: '1.8', color: 'rgba(0,0,0,0.6)' }}>
          {t('support.desc')}
        </p>
      </section>

      {/* 2. Support Tiers */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0' }}>
        <div style={{ border: '1px solid var(--text)', padding: '5rem 4rem', textAlign: 'left', background: 'var(--bg)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ fontSize: '2.5rem', marginBottom: '2rem', textTransform: 'uppercase' }}>{t('support.tier1.name')}</h3>
            <p style={{ marginBottom: '3rem', opacity: 0.6, fontSize: '1.2rem' }}>{t('support.tier1.desc')}</p>
          </div>
          <div>
            <p style={{ color: 'var(--accent)', fontSize: '3rem', fontWeight: '900', marginBottom: '2rem' }}>$5</p>
            <button 
              onClick={() => setSelectedTier({name: t('support.tier1.name'), price: '$5'})}
              style={{ background: 'var(--text)', color: 'var(--bg)', border: 'none', padding: '1.5rem 2rem', cursor: 'pointer', width: '100%', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em' }}
            >{t('support.select')}</button>
          </div>
        </div>

        <div style={{ border: '1px solid var(--text)', borderLeft: 'none', borderRight: 'none', padding: '5rem 4rem', textAlign: 'left', background: 'var(--text)', color: 'var(--bg)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ background: 'var(--accent)', color: '#fff', padding: '0.2rem 1rem', display: 'inline-block', fontSize: '0.7rem', marginBottom: '1rem', letterSpacing: '0.1em' }}>MOST POPULAR</div>
            <h3 style={{ fontSize: '2.5rem', marginBottom: '2rem', textTransform: 'uppercase' }}>{t('support.tier2.name')}</h3>
            <p style={{ marginBottom: '3rem', opacity: 0.6, fontSize: '1.2rem' }}>{t('support.tier2.desc')}</p>
          </div>
          <div>
            <p style={{ color: 'var(--accent)', fontSize: '3rem', fontWeight: '900', marginBottom: '2rem' }}>$25</p>
            <button 
              onClick={() => setSelectedTier({name: t('support.tier2.name'), price: '$25'})}
              style={{ background: 'var(--accent)', color: '#fff', border: 'none', padding: '1.5rem 2rem', cursor: 'pointer', width: '100%', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em' }}
            >{t('support.select')}</button>
          </div>
        </div>

        <div style={{ border: '1px solid var(--text)', padding: '5rem 4rem', textAlign: 'left', background: 'var(--bg)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ fontSize: '2.5rem', marginBottom: '2rem', textTransform: 'uppercase' }}>{t('support.tier3.name')}</h3>
            <p style={{ marginBottom: '3rem', opacity: 0.6, fontSize: '1.2rem' }}>{t('support.tier3.desc')}</p>
          </div>
          <div>
            <p style={{ color: 'var(--accent)', fontSize: '3rem', fontWeight: '900', marginBottom: '2rem' }}>$100+</p>
            <button 
              onClick={() => setSelectedTier({name: t('support.tier3.name'), price: '$100+'})}
              style={{ background: 'var(--text)', color: 'var(--bg)', border: 'none', padding: '1.5rem 2rem', cursor: 'pointer', width: '100%', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em' }}
            >{t('support.select')}</button>
          </div>
        </div>
      </div>

      {/* 3. Modal Implementation */}
      {selectedTier && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 2000, backdropFilter: 'blur(10px)'
        }}>
          <div style={{
            background: 'var(--bg)', padding: '4rem', maxWidth: '500px', width: '90%',
            position: 'relative', textAlign: 'center', borderRadius: '10px'
          }}>
            <button 
              onClick={() => setSelectedTier(null)}
              style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}
            >✕</button>
            
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', marginBottom: '1rem' }}>{selectedTier.name}</h2>
            <p style={{ fontSize: '1.2rem', color: 'var(--accent)', fontWeight: 'bold', marginBottom: '2rem' }}>{selectedTier.price}</p>
            
            <div style={{ background: 'rgba(0,0,0,0.05)', padding: '2rem', marginBottom: '2rem', borderRadius: '5px' }}>
              <p style={{ fontSize: '0.8rem', opacity: 0.5, marginBottom: '0.5rem', textTransform: 'uppercase' }}>{t('support.modal.transfer')}</p>
              <p style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>{bankInfo}</p>
              <button 
                onClick={handleCopy}
                style={{ background: 'var(--text)', color: '#fff', border: 'none', padding: '0.5rem 1rem', fontSize: '0.8rem', cursor: 'pointer' }}
              >
                {showCopyMessage ? t('support.copied') : t('support.copy')}
              </button>
            </div>
            
            <p style={{ fontSize: '0.9rem', opacity: 0.6, lineHeight: '1.6' }}>
              {t('support.thanks')}
            </p>
          </div>
        </div>
      )}

      <section style={{ marginTop: '10rem', textAlign: 'center', opacity: 0.5 }}>
        <p>{t('support.other')}</p>
      </section>
    </div>
  );
};

export default Support;
