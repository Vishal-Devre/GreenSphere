import Icon from '../Icon/Icon';
import './ThemeToggle.css';

const ThemeToggle = ({ theme, toggleTheme }) => {
  return (
    <button 
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      <div className="theme-toggle-track">
        <div className="theme-toggle-thumb">
          <Icon 
            name={theme === 'light' ? 'sun' : 'moon'} 
            size={16} 
          />
        </div>
      </div>
      <span className="sr-only">
        Current mode: {theme}, click to switch to {theme === 'light' ? 'dark' : 'light'} mode
      </span>
    </button>
  );
};

export default ThemeToggle;