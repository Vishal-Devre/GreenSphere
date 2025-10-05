import './Loader.css';

const Loader = () => {
  return (
    <div className="loader-overlay" role="status" aria-label="Loading GreenSphere">
      <div className="loader-content">
        <div className="logo-animation">
          <div className="leaf leaf-1"></div>
          <div className="leaf leaf-2"></div>
          <div className="leaf leaf-3"></div>
          <div className="circle"></div>
        </div>
        <h1 className="loader-title">GreenSphere</h1>
        <p className="loader-subtitle">Cultivating a Sustainable Future</p>
        <div className="progress-bar">
          <div className="progress-fill"></div>
        </div>
      </div>
    </div>
  );
};

export default Loader;