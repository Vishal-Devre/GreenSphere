import { Link } from 'react-router-dom';
import { 
  FaGithub, 
  FaFacebook, 
  FaInstagram, 
  FaLinkedin,
  FaLeaf,
  FaTree,
  FaChartLine,
  FaUsers,
  FaHeart,
  FaGlobeAmericas
} from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    'Learn': [
      { path: '/learn/climate-change', label: 'Climate Change' },
      { path: '/learn/renewable-energy', label: 'Renewable Energy' },
      { path: '/learn/waste-reduction', label: 'Waste Reduction' },
      { path: '/learn/biodiversity', label: 'Biodiversity' }
    ],
    'Actions': [
      { path: '/projects/daily-challenges', label: 'Daily Challenges' },
      { path: '/projects/community-cleanup', label: 'Community Cleanup' },
      { path: '/projects/tree-planting', label: 'Tree Planting' },
      { path: '/projects/plastic-free', label: 'Plastic Free' }
    ],
    'Support': [
      { path: '/help', label: 'Help Center' },
      { path: '/contact', label: 'Contact Us' },
      { path: '/privacy', label: 'Privacy Policy' },
      { path: '/terms', label: 'Terms of Service' }
    ]
  };

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-content">
          {/* Main Footer Section */}
          <div className="footer-main">
            <div className="footer-brand">
              <Link to="/" className="footer-logo">
                <FaLeaf className="logo-icon" />
                GreenSphere
              </Link>
              <p className="footer-tagline">
                Cultivating a sustainable future through education, action, and community engagement.
              </p>
              <div className="social-links">
                <a 
                  href="https://github.com/Vishal-Devre/Vishal-Devre" 
                  className="social-link"
                  aria-label="Follow me on Github"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaGithub className="social-icon" />
                </a>
                <a 
                  href="https://facebook.com" 
                  className="social-link"
                  aria-label="Follow us on Facebook"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaFacebook className="social-icon" />
                </a>
                <a 
                  href="https://instagram.com/vishall.1211" 
                  className="social-link"
                  aria-label="Follow us on Instagram"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaInstagram className="social-icon" />
                </a>
                <a 
                  href="https://www.linkedin.com/in/vishaldevre/" 
                  className="social-link"
                  aria-label="Follow us on LinkedIn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaLinkedin className="social-icon" />
                </a>
              </div>
            </div>

            {/* Footer Links */}
            <div className="footer-links-grid">
              {Object.entries(footerLinks).map(([category, links]) => (
                <div key={category} className="footer-link-group">
                  <h3 className="footer-link-title">{category}</h3>
                  <ul className="footer-link-list">
                    {links.map(link => (
                      <li key={link.path}>
                        <Link to={link.path} className="footer-link">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="footer-newsletter">
            <div className="newsletter-content">
              <h3 className="newsletter-title">Stay Updated</h3>
              <p className="newsletter-description">
                Get the latest sustainability tips and community updates.
              </p>
              <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                <div className="newsletter-input-group">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="newsletter-input"
                    aria-label="Email for newsletter subscription"
                    required
                  />
                  <button type="submit" className="btn btn-primary newsletter-btn">
                    Subscribe
                  </button>
                </div>
                <p className="newsletter-note">
                  We respect your privacy. Unsubscribe at any time.
                </p>
              </form>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="footer-bottom">
            <div className="footer-bottom-content">
              <div className="footer-copyright">
                <p>&copy; {currentYear} GreenSphere. All rights reserved.</p>
              </div>
              
              <div className="footer-stats">
                <div className="stat">
                  <FaUsers className="stat-icon" />
                  <strong>12,847</strong>
                  <span>Actions Taken</span>
                </div>
                <div className="stat">
                  <FaTree className="stat-icon" />
                  <strong>5,291</strong>
                  <span>Trees Planted</span>
                </div>
                <div className="stat">
                  <FaChartLine className="stat-icon" />
                  <strong>89.2t</strong>
                  <span>CO₂ Reduced</span>
                </div>
              </div>

              <div className="footer-extra">
                <span className="eco-badge">
                  <FaGlobeAmericas className="eco-icon" />
                  Powered by Renewable Energy
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;