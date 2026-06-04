'use strict';

const express  = require('express');
const path     = require('path');
const chokidar = require('chokidar');
const parser   = require('./parser');

const app  = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

// serve dashboard.html at root
app.use(express.static(path.join(__dirname)));

// ─── in-memory cache ──────────────────────────────────────────────────────────
// key  → { data, cachedAt }
// TTL is a safety fallback — chokidar handles real-time invalidation
const cache = new Map();
const TTL   = 60_000;

function cached(key, fn) {
  const hit = cache.get(key);
  if (hit && Date.now() - hit.cachedAt < TTL) return hit.data;
  const data = fn();
  cache.set(key, { data, cachedAt: Date.now() });
  return data;
}

function invalidate(...patterns) {
  for (const key of cache.keys()) {
    if (patterns.some(p => key.includes(p))) cache.delete(key);
  }
}

function invalidateAll() {
  cache.clear();
  console.log('[cache] cleared all');
}

// ─── file watcher ─────────────────────────────────────────────────────────────
const watcher = chokidar.watch(parser.PLANNING_ROOT, {
  ignored:        /(node_modules|\.git|tools)/,
  persistent:     true,
  ignoreInitial:  true,
  awaitWriteFinish: { stabilityThreshold: 100, pollInterval: 50 },
});

function onFileChange(filePath) {
  const rel   = path.relative(parser.PLANNING_ROOT, filePath);
  const parts = rel.split(path.sep);
  console.log(`[watch] ${rel}`);

  if (rel === 'workflow-status.md') { invalidate('status'); return; }
  if (rel === 'README.md')          { invalidate('phases'); return; }

  const storyMatch = rel.match(/(STORY-\d+)\.md$/);
  if (storyMatch) invalidate(storyMatch[1], 'stories:', 'status');

  const feat  = parts.find(p => /^FEAT-/.test(p));
  const epic  = parts.find(p => /^EPIC-/.test(p));
  const phase = parts.find(p => /^PHASE-/.test(p));

  if (feat)  invalidate(`stories:${feat}`, `features:${epic || ''}`);
  if (epic)  invalidate(`epics:${phase || ''}`);
  if (phase) invalidate('phases');
}

watcher.on('change', onFileChange);
watcher.on('add',    onFileChange);
watcher.on('unlink', invalidateAll);

// ─── route helpers ────────────────────────────────────────────────────────────
function ok(res, data)    { res.json({ ok: true,  data }); }
function err(res, e, status = 500) {
  console.error('[error]', e.message);
  res.status(status).json({ ok: false, error: e.message });
}

// ─── read routes ──────────────────────────────────────────────────────────────

// GET /api/phases
app.get('/api/phases', (req, res) => {
  try { ok(res, cached('phases', () => parser.getPhases())); }
  catch (e) { err(res, e); }
});

// GET /api/phases/:phaseSlug/epics
app.get('/api/phases/:phaseSlug/epics', (req, res) => {
  const { phaseSlug } = req.params;
  try { ok(res, cached(`epics:${phaseSlug}`, () => parser.getEpicsForPhase(phaseSlug))); }
  catch (e) { err(res, e); }
});

// GET /api/phases/:phaseSlug/epics/:epicSlug/features
app.get('/api/phases/:phaseSlug/epics/:epicSlug/features', (req, res) => {
  const { phaseSlug, epicSlug } = req.params;
  try { ok(res, cached(`features:${epicSlug}`, () => parser.getFeaturesForEpic(phaseSlug, epicSlug))); }
  catch (e) { err(res, e); }
});

// GET /api/phases/:phaseSlug/epics/:epicSlug/features/:featSlug/stories
app.get('/api/phases/:phaseSlug/epics/:epicSlug/features/:featSlug/stories', (req, res) => {
  const { phaseSlug, epicSlug, featSlug } = req.params;
  try { ok(res, cached(`stories:${featSlug}`, () => parser.getStoriesForFeature(phaseSlug, epicSlug, featSlug))); }
  catch (e) { err(res, e); }
});

// GET /api/stories/:id  — find a story by ID across the whole tree
app.get('/api/stories/:id', (req, res) => {
  const { id } = req.params;
  try {
    const story = cached(`story:${id}`, () => parser.findStoryById(id));
    if (!story) return err(res, new Error(`Story ${id} not found`), 404);
    ok(res, story);
  } catch (e) { err(res, e); }
});

// GET /api/status  — workflow-status.md as structured rows
app.get('/api/status', (req, res) => {
  try { ok(res, cached('status', () => parser.parseWorkflowStatus())); }
  catch (e) { err(res, e); }
});

// GET /api/search?q=  — fast search over status rows (no story file reads)
app.get('/api/search', (req, res) => {
  const q = (req.query.q || '').toLowerCase().trim();
  if (!q) return ok(res, []);
  try {
    const rows = cached('status', () => parser.parseWorkflowStatus());
    ok(res, rows.filter(r =>
      Object.values(r).some(v => String(v).toLowerCase().includes(q))
    ));
  } catch (e) { err(res, e); }
});

// ─── write routes ─────────────────────────────────────────────────────────────

// PATCH /api/stories/:id  — update story fields, write back to markdown
app.patch('/api/stories/:id', (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  try {
    const story = parser.findStoryById(id);
    if (!story) return err(res, new Error(`Story ${id} not found`), 404);

    parser.writeStory(story.filePath, updates);

    if (updates.status) parser.updateWorkflowStatus(id, updates.status);

    // invalidate affected cache keys
    invalidate(id, `stories:${story.featSlug}`, 'status');

    console.log(`[write] ${id} updated`);
    ok(res, { message: `${id} updated` });
  } catch (e) { err(res, e); }
});

// ─── start ────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log('');
  console.log('  ┌─────────────────────────────────────────┐');
  console.log('  │   VEP Planning Dashboard                │');
  console.log(`  │   → http://localhost:${PORT}              │`);
  console.log('  │                                         │');
  console.log('  │   Watching planning/ for changes...     │');
  console.log('  │   Ctrl+C to stop                        │');
  console.log('  └─────────────────────────────────────────┘');
  console.log('');
});
