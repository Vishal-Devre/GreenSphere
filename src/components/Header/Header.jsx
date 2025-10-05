import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import { 
  FaLeaf, 
  FaGlobeAmericas, 
  FaBook, 
  FaBolt, 
  FaCalculator, 
  FaUsers, 
  FaRecycle,
  FaSeedling,
  FaUser,
  FaCoins
} from 'react-icons/fa';
import './Header.css';

const Header = ({ theme, toggleTheme }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: FaGlobeAmericas },
    { path: '/learn', label: 'Learn', icon: FaBook },
    { path: '/quiz', label: 'Quiz', icon: FaBolt },
    { path: '/impact', label: 'My Impact', icon: FaCalculator },
    { path: '/community', label: 'Community', icon: FaUsers },
    { path: '/projects', label: 'Projects', icon: FaSeedling },
    { path: '/profile', label: 'Profile', icon: FaUser }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      setHasScrolled(scrollTop > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header 
      className={`header ${hasScrolled ? 'header-scrolled' : ''}`} 
      role="banner"
    >
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <Link to="/" className="logo" onClick={closeMobileMenu}>
            <FaLeaf className="logo-icon" />
            <span className="logo-text">GreenSphere</span>
          </Link>

          {/* Primary Navigation */}
          <nav className={`nav ${isMobileMenuOpen ? 'nav-open' : ''}`}>
            <ul className="nav-list">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <li key={item.path}>
                    <Link 
                      to={item.path}
                      className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                      onClick={closeMobileMenu}
                    >
                      <IconComponent className="nav-icon" />
                      <span className="nav-text">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Header Actions */}
          <div className="header-actions">
            {/* User Points Badge */}
            <div className="user-points" title="Your sustainability points">
              <FaCoins className="points-icon" />
              <span className="points-value">1,247</span>
            </div>

            {/* Theme Toggle */}
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />

            {/* Mobile Menu Toggle */}
            <button 
              className={`mobile-menu-toggle ${isMobileMenuOpen ? 'active' : ''}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="mobile-menu-overlay"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </header>
  );
};

export default Header;