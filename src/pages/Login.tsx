import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'noah2026') { 
      localStorage.setItem('user', 'noah');
      navigate('/admin');
    } else {
      setError('Unauthorized access.');
    }
  };

  return (
    <div className="login-page" style={{ maxWidth: '400px', margin: '100px auto', textAlign: 'center' }}>
      <h2>Noah's Admin Portal</h2>
      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input 
          type="password" 
          placeholder="Admin Password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ padding: '1rem', background: '#1a1a1a', border: '1px solid #333', color: 'white' }}
        />
        <button type="submit">Authenticate</button>
      </form>
      {error && <p style={{ color: 'var(--accent-color)', marginTop: '1rem' }}>{error}</p>}
    </div>
  );
};

export default Login;
