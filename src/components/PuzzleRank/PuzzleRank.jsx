import { useState } from 'react';
import './PuzzleRank.css';

const PuzzleRank = ({ items, onComplete, showResults = false, correctOrder = [] }) => {
  const [draggedItem, setDraggedItem] = useState(null);
  const [rankedItems, setRankedItems] = useState([...items]);
  const [dragOverIndex, setDragOverIndex] = useState(null);

  const handleDragStart = (e, index) => {
    setDraggedItem(index);
    e.dataTransfer.effectAllowed = 'move';
    setTimeout(() => {
      e.target.classList.add('dragging');
    }, 0);
  };

  const handleDragOver = (e, targetIndex) => {
    e.preventDefault();
    if (draggedItem === null || draggedItem === targetIndex) return;
    
    setDragOverIndex(targetIndex);
  };

  const handleDragLeave = () => {
    setDragOverIndex(null);
  };

  const handleDrop = (e, targetIndex) => {
    e.preventDefault();
    if (draggedItem === null || draggedItem === targetIndex) return;

    const newItems = [...rankedItems];
    const [draggedItemContent] = newItems.splice(draggedItem, 1);
    newItems.splice(targetIndex, 0, draggedItemContent);
    
    setRankedItems(newItems);
    setDraggedItem(targetIndex);
    setDragOverIndex(null);
  };

  const handleDragEnd = (e) => {
    e.target.classList.remove('dragging');
    setDraggedItem(null);
    setDragOverIndex(null);
  };

  const handleSubmit = () => {
    onComplete(rankedItems.map((item, index) => items.indexOf(item)));
  };

  // Check if item is in correct position (for results display)
  const getItemStatus = (currentIndex, item) => {
    if (!showResults) return '';
    
    const originalIndex = items.indexOf(item);
    const isCorrect = correctOrder[currentIndex] === originalIndex;
    return isCorrect ? 'correct' : 'incorrect';
  };

  return (
    <div className="puzzle-rank">
      <p className="puzzle-instructions">
        {showResults 
          ? "Here's how you ranked the items:" 
          : "Drag and drop to rank items from most to least impactful:"}
      </p>
      
      <div className="rank-list">
        {rankedItems.map((item, index) => (
          <div
            key={`${item}-${index}`}
            className={`rank-item ${
              draggedItem === index ? 'dragging' : ''
            } ${
              dragOverIndex === index ? 'drag-over' : ''
            } ${
              showResults ? getItemStatus(index, item) : ''
            }`}
            draggable={!showResults}
            onDragStart={!showResults ? (e) => handleDragStart(e, index) : undefined}
            onDragOver={!showResults ? (e) => handleDragOver(e, index) : undefined}
            onDragLeave={!showResults ? handleDragLeave : undefined}
            onDrop={!showResults ? (e) => handleDrop(e, index) : undefined}
            onDragEnd={!showResults ? handleDragEnd : undefined}
          >
            <span className="rank-number">{index + 1}</span>
            <span className="rank-text">{item}</span>
            {!showResults && (
              <span className="drag-handle" aria-label="Drag to reorder">
                ⋮⋮
              </span>
            )}
            {showResults && getItemStatus(index, item) === 'correct' && (
              <span style={{ color: '#10b981', marginLeft: 'auto' }}>✓</span>
            )}
            {showResults && getItemStatus(index, item) === 'incorrect' && (
              <span style={{ color: '#ef4444', marginLeft: 'auto' }}>✗</span>
            )}
          </div>
        ))}
      </div>

      {!showResults && (
        <button 
          className="btn btn-primary" 
          onClick={handleSubmit}
          style={{ width: '100%', padding: '1rem' }}
        >
          Submit Ranking
        </button>
      )}
    </div>
  );
};

export default PuzzleRank;