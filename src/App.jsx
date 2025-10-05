import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useTheme } from './hooks/useTheme';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Loader from './components/Loader/Loader';
import './styles/App.css';

// Lazy load pages for code splitting - use lazy() instead of React.lazy()
const Home = lazy(() => import('./pages/Home/Home'));
const Learn = lazy(() => import('./pages/Learn/Learn'));
const Quiz = lazy(() => import('./pages/Quiz/Quiz'));
const Impact = lazy(() => import('./pages/Impact/Impact'));
const Community = lazy(() => import('./pages/Community/Community'));
const Projects = lazy(() => import('./pages/Projects/Projects'));
const Profile = lazy(() => import('./pages/Profile/Profile'));

function App() {
  const { theme, toggleTheme } = useTheme();
  const [isLoading, setIsLoading] = useState(true);
  const [hasSeenLoader, setHasSeenLoader] = useState(() => {
    return sessionStorage.getItem('hasSeenLoader') === 'true';
  });

  useEffect(() => {
    if (hasSeenLoader) {
      setIsLoading(false);
      return;
    }

    const timer = setTimeout(() => {
      setIsLoading(false);
      setHasSeenLoader(true);
      sessionStorage.setItem('hasSeenLoader', 'true');
    }, 3000);

    return () => clearTimeout(timer);
  }, [hasSeenLoader]);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <Router>
      <div className="app" data-theme={theme}>
        <Header theme={theme} toggleTheme={toggleTheme} />
        <main className="main-content">
          <Suspense fallback={<div className="loading-spinner">Loading...</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/learn" element={<Learn />} />
              <Route path="/quiz" element={<Quiz />} />
              <Route path="/impact" element={<Impact />} />
              <Route path="/community" element={<Community />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;