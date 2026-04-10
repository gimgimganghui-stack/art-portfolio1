import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Contact from './pages/Contact';
import Support from './pages/Support';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import ProjectDetail from './pages/ProjectDetail';
import Journal from './pages/Journal';
import JournalDetail from './pages/JournalDetail';
import ScrollToTop from './components/ScrollToTop';
import { LanguageProvider } from './hooks/useLanguage';
import { ThemeProvider } from './hooks/useTheme';

const useAuth = () => {
  const user = localStorage.getItem('user');
  return !!user;
};

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuth = useAuth();
  return isAuth ? <>{children}</> : <Navigate to="/login" />;
};

const App: React.FC = () => {
  const [loading, setLoading] = React.useState(true);
  const [cursorPos, setCursorPos] = React.useState({ x: 0, y: 0 });
  const [trailPos, setTrailPos] = React.useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = React.useState(false);
  const [isGlitching, setIsGlitching] = React.useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    
    // Scroll speed detection
    let lastScrollTop = 0;
    let scrollTimeout: number;
    const handleScroll = () => {
      const st = window.pageYOffset || document.documentElement.scrollTop;
      const speed = Math.abs(st - lastScrollTop);
      if (speed > 50) {
        setIsGlitching(true);
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => setIsGlitching(false), 150) as unknown as number;
      }
      lastScrollTop = st <= 0 ? 0 : st;
    };

    const moveCursor = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    // Smooth trailing logic
    let requestRef: number;
    const animateTrail = () => {
      setTrailPos(prev => ({
        x: prev.x + (cursorPos.x - prev.x) * 0.15,
        y: prev.y + (cursorPos.y - prev.y) * 0.15
      }));
      requestRef = requestAnimationFrame(animateTrail);
    };
    requestRef = requestAnimationFrame(animateTrail);

    const handleHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setIsHovering(!!target.closest('a, button, select, input'));
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleHover);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(requestRef);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleHover);
    };
  }, [cursorPos]);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <Router>
          <ScrollToTop />
          {/* Preloader */}
          <div className={`preloader ${!loading ? 'hidden' : ''}`}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', letterSpacing: '0.2em' }}>NOAH</h1>
          </div>

          {/* Digital Glitch Overlay */}
          <div className={`glitch-overlay ${isGlitching ? 'glitch-active' : ''}`} />

          {/* MassArt Style Cursor */}
          <div 
            className={`cursor-trail ${isHovering ? 'hovering' : ''}`}
            style={{ 
              left: `${trailPos.x}px`, 
              top: `${trailPos.y}px` 
            }}
          />
          <div 
            className="cursor-dot"
            style={{ 
              left: `${cursorPos.x}px`, 
              top: `${cursorPos.y}px` 
            }}
          />

          <div className="app-container">
          <Navbar />
          
          {/* Fixed Social Sidebar - Left Side */}
        <div className="social-sidebar" style={{ 
          position: 'fixed', left: '2rem', bottom: '2rem', 
          display: 'flex', flexDirection: 'column', gap: '1.5rem', zIndex: 1000 
        }}>
          {/* Instagram Icon - Updated Link */}
          <a href="https://www.instagram.com/nkoahee.zip/" target="_blank" rel="noopener noreferrer">
            <svg className="social-icon" style={{ width: '20px', height: '20px', fill: 'var(--text)', transition: 'all 0.3s' }} viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.058-1.69-.072-4.949-.072zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c.796 0 1.441.645 1.441 1.44s-.645 1.44-1.441 1.44c-.795 0-1.439-.645-1.439-1.44s.644-1.44 1.439-1.44z"/>
            </svg>
          </a>
          
          {/* Email Icon */}
          <a href="mailto:kimkanghee.design@gmail.com">
            <svg className="social-icon" style={{ width: '20px', height: '20px', fill: 'var(--text)', transition: 'all 0.3s' }} viewBox="0 0 24 24">
              <path d="M12 12.713l-11.985-9.713h23.97l-11.985 9.713zm0 2.574l12-9.725v15.438h-24v-15.438l12 9.725z"/>
            </svg>
          </a>
        </div>

        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/project/:id" element={<ProjectDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/journal/:id" element={<JournalDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/support" element={<Support />} />
            <Route path="/login" element={<Login />} />
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
    </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;
