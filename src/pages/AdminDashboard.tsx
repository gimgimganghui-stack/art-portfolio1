import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [artworks, setArtworks] = useState([
    { id: 1, title: 'Work 1', url: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=600' },
    { id: 2, title: 'Work 2', url: 'https://images.unsplash.com/photo-1614850523296-e8c041de4398?auto=format&fit=crop&q=80&w=600' },
  ]);
  const [newTitle, setNewTitle] = useState('');

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleAdd = () => {
    if (newTitle) {
      const newWork = {
        id: Date.now(),
        title: newTitle,
        url: `https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600&sig=${Date.now()}`,
      };
      setArtworks([...artworks, newWork]);
      setNewTitle('');
    }
  };

  const handleDelete = (id: number) => {
    setArtworks(artworks.filter(a => a.id !== id));
  };

  return (
    <div className="admin-dashboard">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' }}>
        <h1>Admin Dashboard</h1>
        <button onClick={handleLogout} style={{ background: '#333' }}>Log Out</button>
      </header>
      <section className="add-artwork" style={{ marginBottom: '4rem', background: '#111', padding: '2rem' }}>
        <h2>Add New Artwork</h2>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <input 
            type="text" 
            placeholder="Artwork Title" 
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            style={{ flex: 1, padding: '1rem', background: '#222', border: '1px solid #333', color: 'white' }}
          />
          <button onClick={handleAdd}>Upload</button>
        </div>
      </section>
      <section className="manage-gallery">
        <h2>Manage Current Portfolio</h2>
        <div className="gallery-grid" style={{ marginTop: '2rem' }}>
          {artworks.map((art) => (
            <div key={art.id} className="gallery-item" style={{ border: '1px solid #333' }}>
              <img src={art.url} alt={art.title} />
              <div style={{ padding: '1rem', background: '#111', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3>{art.title}</h3>
                <button onClick={() => handleDelete(art.id)} style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>Remove</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;
