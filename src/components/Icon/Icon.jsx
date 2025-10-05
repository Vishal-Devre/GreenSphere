import './Icon.css';

const Icon = ({ name, size = 24, color = 'currentColor', className = '' }) => {
  // All available SVG icons
  const svgIcons = [
    'leaf', 'earth', 'recycle', 'energy', 'water', 'tree', 
    'sun', 'moon', 'arrow-right', 'learn', 'quiz', 'impact', 'community'
  ];
  
  if (svgIcons.includes(name)) {
    return (
      <svg 
        width={size} 
        height={size} 
        className={`icon icon-${name} ${className}`}
        aria-hidden="true"
      >
        <use href={`/icons/eco-icons.svg#icon-${name}`} />
      </svg>
    );
  }

  // Fallback for any unexpected icons
  return (
    <span 
      className={`icon icon-${name} ${className}`}
      style={{ 
        fontSize: `${size}px`,
        color: color,
        display: 'inline-block',
        lineHeight: 1
      }}
      aria-hidden="true"
    >
      ❓
    </span>
  );
};

export default Icon;