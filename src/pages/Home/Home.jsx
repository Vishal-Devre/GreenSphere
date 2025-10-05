import { Link } from 'react-router-dom';
import { 
  FaLeaf, 
  FaGlobeAmericas, 
  FaRecycle, 
  FaBolt, 
  FaBook, 
  FaCalculator, 
  FaUsers, 
  FaSeedling,
  FaArrowRight,
  FaTree,
  FaTint,
  FaChartLine
} from 'react-icons/fa';
import './Home.css';

const Home = () => {
  const features = [
    {
      icon: FaBook,
      title: 'Learn & Educate',
      description: 'Discover environmental topics through interactive lessons and articles.',
      path: '/learn',
      color: '#10b981'
    },
    {
      icon: FaBolt,
      title: 'Quiz & Puzzles',
      description: 'Test your knowledge with engaging quizzes and environmental puzzles.',
      path: '/quiz',
      color: '#3b82f6'
    },
    {
      icon: FaCalculator,
      title: 'Impact Calculator',
      description: 'Calculate your carbon footprint and track your environmental impact.',
      path: '/impact',
      color: '#f59e0b'
    },
    {
      icon: FaUsers,
      title: 'Community',
      description: 'Connect with like-minded individuals and local environmental initiatives.',
      path: '/community',
      color: '#8b5cf6'
    }
  ];

  const stats = [
    { value: '12,847', label: 'Actions Taken', icon: FaLeaf },
    { value: '5,291', label: 'Trees Planted', icon: FaTree },
    { value: '89.2t', label: 'CO₂ Reduced', icon: FaChartLine },
    { value: '3,456', label: 'Active Members', icon: FaUsers }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                Cultivate a <span className="text-gradient">Sustainable Future</span>
              </h1>
              <p className="hero-description">
                Join GreenSphere in making a real impact on our planet. Learn, act, and track your 
                environmental journey with our comprehensive sustainability platform.
              </p>
              <div className="hero-actions">
                <Link to="/quiz" className="btn btn-primary btn-large">
                  <FaBolt />
                  Start Your Journey
                </Link>
                <Link to="/learn" className="btn btn-secondary btn-large">
                  <FaBook />
                  Learn More
                </Link>
              </div>
            </div>
            <div className="hero-visual">
              <div className="floating-elements">
                <div className="floating-element element-1">
                  <FaLeaf className="floating-icon" />
                </div>
                <div className="floating-element element-2">
                  <FaGlobeAmericas className="floating-icon" />
                </div>
                <div className="floating-element element-3">
                  <FaRecycle className="floating-icon" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="stat-card">
                  <div className="stat-icon">
                    <IconComponent />
                  </div>
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>How You Can Make a Difference</h2>
            <p>Explore our tools and resources to start your sustainability journey</p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <Link to={feature.path} key={index} className="feature-card">
                  <div 
                    className="feature-icon" 
                    style={{ '--icon-color': feature.color }}
                  >
                    <IconComponent className="feature-svg" />
                  </div>
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                  <div className="feature-arrow">
                    <FaArrowRight />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <div className="cta-content">
              <h2>Ready to Make an Impact?</h2>
              <p>Join thousands of environmental champions and start your journey today.</p>
              <Link to="/projects" className="btn btn-primary btn-large">
                <FaSeedling />
                Get Started Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;