/* ===== PHONICSWORLD PROGRESS TRACKER ===== */
window.Progress = (function() {
  const KEY = 'phonicsworld_progress';

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; }
    catch { return {}; }
  }

  function save(data) {
    try { localStorage.setItem(KEY, JSON.stringify(data)); }
    catch {}
  }

  return {
    getAll() { return load(); },

    getGame(gameId) {
      const d = load();
      return d[gameId] || { highScore: 0, plays: 0, stars: 0, explored: [] };
    },

    saveGame(gameId, data) {
      const d = load();
      const existing = d[gameId] || { highScore: 0, plays: 0, stars: 0, explored: [] };
      d[gameId] = {
        ...existing,
        ...data,
        plays: (existing.plays || 0) + 1,
        lastPlayed: Date.now()
      };
      if (data.score !== undefined && data.score > existing.highScore) {
        d[gameId].highScore = data.score;
      }
      save(d);
      return d[gameId];
    },

    addExplored(gameId, item) {
      const d = load();
      const g = d[gameId] || { highScore: 0, plays: 0, stars: 0, explored: [] };
      if (!g.explored.includes(item)) g.explored.push(item);
      d[gameId] = g;
      save(d);
    },

    getExplored(gameId) {
      return this.getGame(gameId).explored || [];
    },

    getHighScore(gameId) {
      return this.getGame(gameId).highScore || 0;
    },

    getTotalStars() {
      const d = load();
      return Object.values(d).reduce((sum, g) => sum + (g.stars || 0), 0);
    },

    getWordsLearned() {
      const d = load();
      let total = 0;
      if (d['sight-word-flash']) total += (d['sight-word-flash'].explored || []).length;
      if (d['word-families'])   total += (d['word-families'].explored   || []).length;
      if (d['word-blender'])    total += (d['word-blender'].explored    || []).length;
      return total;
    },

    getLettersExplored() {
      const d = load();
      return ((d['alphabet-explorer'] || {}).explored || []).length;
    },

    getTotalPlays() {
      const d = load();
      return Object.values(d).reduce((sum, g) => sum + (g.plays || 0), 0);
    },

    clearAll() {
      save({});
    },

    starsForScore(score, total) {
      const pct = total > 0 ? score / total : 0;
      if (pct >= 0.9) return 3;
      if (pct >= 0.7) return 2;
      if (pct >= 0.4) return 1;
      return 0;
    }
  };
})();
