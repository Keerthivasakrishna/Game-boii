// High score storage with localStorage

const HI_SCORE_PREFIX = 'arcade_hiscore_';

export const getHighScore = (gameId) => {
  const key = `${HI_SCORE_PREFIX}${gameId}`;
  const stored = localStorage.getItem(key);
  return stored ? parseInt(stored, 10) : 0;
};

export const setHighScore = (gameId, score) => {
  const key = `${HI_SCORE_PREFIX}${gameId}`;
  const currentHiScore = getHighScore(gameId);
  if (score > currentHiScore) {
    localStorage.setItem(key, String(score));
    return true;
  }
  return false;
};

export const getAllHighScores = () => {
  const scores = {};
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(HI_SCORE_PREFIX)) {
      const gameId = key.replace(HI_SCORE_PREFIX, '');
      scores[gameId] = parseInt(localStorage.getItem(key), 10);
    }
  }
  return scores;
};

export const clearHighScore = (gameId) => {
  const key = `${HI_SCORE_PREFIX}${gameId}`;
  localStorage.removeItem(key);
};

export const clearAllHighScores = () => {
  const keysToRemove = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(HI_SCORE_PREFIX)) {
      keysToRemove.push(key);
    }
  }
  keysToRemove.forEach(key => localStorage.removeItem(key));
};
