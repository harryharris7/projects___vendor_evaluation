const express = require('express');
const path = require('path');
const chokidar = require('chokidar');
const { walkStories, parseWorkflowStatus, PLANNING_ROOT } = require('./parser');

const app = express();
const PORT = 3001;

let cache = { stories: [], status: [], lastUpdate: null };

function refresh() {
  try {
    cache.stories = walkStories();
    cache.status = parseWorkflowStatus();
    cache.lastUpdate = new Date().toISOString();
    console.log(`[${cache.lastUpdate}] Cache refreshed: ${cache.stories.length} stories`);
  } catch (e) {
    console.error('Refresh error:', e.message);
  }
}

// Initial load
refresh();

// Watch for changes
const watcher = chokidar.watch(PLANNING_ROOT, {
  ignored: /(^|[\/\\])(node_modules|tools|\.)/,
  persistent: true, ignoreInitial: true
});
watcher.on('change', () => refresh());
watcher.on('add', () => refresh());
watcher.on('unlink', () => refresh());

// API
app.get('/api/stories', (req, res) => {
  let result = cache.stories;
  if (req.query.phase) result = result.filter(s => s.id && s.id.includes && cache.status.find(st => st.id === s.id && st.phase === req.query.phase));
  if (req.query.epic) result = result.filter(s => s.epic === req.query.epic);
  if (req.query.status) result = result.filter(s => s.status === req.query.status);
  if (req.query.priority) result = result.filter(s => s.priority === req.query.priority);
  if (req.query.q) {
    const q = req.query.q.toLowerCase();
    result = result.filter(s => (s.title || '').toLowerCase().includes(q) || (s.id || '').toLowerCase().includes(q));
  }
  res.json({ count: result.length, stories: result, lastUpdate: cache.lastUpdate });
});

app.get('/api/stories/:id', (req, res) => {
  const story = cache.stories.find(s => s.id === req.params.id);
  if (!story) return res.status(404).json({ error: 'Not found' });
  res.json(story);
});

app.get('/api/status', (req, res) => {
  res.json({ count: cache.status.length, rows: cache.status, lastUpdate: cache.lastUpdate });
});

app.get('/api/summary', (req, res) => {
  const stories = cache.stories;
  const phases = [...new Set(cache.status.map(s => s.phase))];
  const epics = [...new Set(stories.map(s => s.epic))];
  const byStatus = {};
  stories.forEach(s => { byStatus[s.status] = (byStatus[s.status] || 0) + 1; });
  const byPriority = {};
  stories.forEach(s => { byPriority[s.priority] = (byPriority[s.priority] || 0) + 1; });
  res.json({ totalStories: stories.length, phases: phases.length, epics: epics.length, byStatus, byPriority, lastUpdate: cache.lastUpdate });
});

// Serve dashboard
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'dashboard.html')));

app.listen(PORT, () => {
  console.log(`VEP Planning Dashboard running at http://localhost:${PORT}`);
  console.log(`Watching ${PLANNING_ROOT} for changes...`);
});
