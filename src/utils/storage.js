// Local storage utilities for GreenSphere

export const storage = {
  // Get item from localStorage
  get: (key, defaultValue = null) => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return defaultValue;
    }
  },

  // Set item in localStorage
  set: (key, value) => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
      return false;
    }
  },

  // Remove item from localStorage
  remove: (key) => {
    try {
      window.localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error(`Error removing localStorage key "${key}":`, error);
      return false;
    }
  },

  // Clear all GreenSphere-related items
  clear: () => {
    try {
      const keysToRemove = [
        'greensphere-theme',
        'quiz-leaderboard',
        'user-badges',
        'user-impact-data',
        'hasSeenLoader'
      ];
      
      keysToRemove.forEach(key => {
        window.localStorage.removeItem(key);
      });
      return true;
    } catch (error) {
      console.error('Error clearing localStorage:', error);
      return false;
    }
  }
};

// Quiz-specific storage functions
export const quizStorage = {
  getLeaderboard: () => {
    return storage.get('quiz-leaderboard', []);
  },

  saveScore: (score, totalQuestions) => {
    const leaderboard = quizStorage.getLeaderboard();
    const newEntry = {
      score,
      totalQuestions,
      date: new Date().toISOString(),
      percentage: Math.round((score / (totalQuestions * 10)) * 100)
    };
    
    leaderboard.push(newEntry);
    // Keep only top 10 scores
    leaderboard.sort((a, b) => b.score - a.score);
    const topScores = leaderboard.slice(0, 10);
    
    storage.set('quiz-leaderboard', topScores);
    return topScores;
  },

  getHighScore: () => {
    const leaderboard = quizStorage.getLeaderboard();
    return leaderboard.length > 0 ? Math.max(...leaderboard.map(entry => entry.score)) : 0;
  }
};

// User progress storage
export const userStorage = {
  getBadges: () => {
    return storage.get('user-badges', []);
  },

  addBadge: (badgeId) => {
    const badges = userStorage.getBadges();
    if (!badges.includes(badgeId)) {
      badges.push(badgeId);
      storage.set('user-badges', badges);
    }
    return badges;
  },

  getImpactData: () => {
    return storage.get('user-impact-data', {
      carbonFootprint: 0,
      actionsCompleted: 0,
      treesPlanted: 0,
      lastUpdated: null
    });
  },

  updateImpactData: (updates) => {
    const currentData = userStorage.getImpactData();
    const newData = {
      ...currentData,
      ...updates,
      lastUpdated: new Date().toISOString()
    };
    storage.set('user-impact-data', newData);
    return newData;
  }
};

export default storage;