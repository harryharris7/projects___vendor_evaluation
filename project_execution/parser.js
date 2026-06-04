'use strict';

const fs   = require('fs');
const path = require('path');
const matter = require('gray-matter');

// planning/ root is one level above tools/
const PLANNING_ROOT = path.resolve(__dirname, '..');

// ─── low-level helpers ────────────────────────────────────────────────────────

function readFile(filePath) {
  try { return fs.readFileSync(filePath, 'utf8'); }
  catch { return null; }
}

function listDirs(dirPath) {
  try {
    return fs.readdirSync(dirPath, { withFileTypes: true })
      .filter(d => d.isDirectory())
      .map(d => d.name);
  } catch { return []; }
}

function listFiles(dirPath, ext) {
  try {
    return fs.readdirSync(dirPath, { withFileTypes: true })
      .filter(f => f.isFile() && f.name.endsWith(ext))
      .map(f => f.name);
  } catch { return []; }
}

// ─── section extractor ────────────────────────────────────────────────────────

function extractSection(content, heading) {
  const re = new RegExp(`##\\s+${heading}\\s*\\n([\\s\\S]*?)(?=\\n##\\s|$)`, 'i');
  const m = content.match(re);
  return m ? m[1].trim() : '';
}

// ─── parsers ──────────────────────────────────────────────────────────────────

function parseStory(filePath) {
  const raw = readFile(filePath);
  if (!raw) return null;

  const { data, content } = matter(raw);

  const acRaw = extractSection(content, 'Acceptance criteria');
  const acceptanceCriteria = (acRaw.match(/- \[(.)\] (.+)/g) || []).map(line => {
    const m = line.match(/- \[(.)\] (.+)/);
    return { done: m[1] === 'x', text: m[2] };
  });

  return {
    id:                data.id       || path.basename(filePath, '.md'),
    epic:              data.epic     || '',
    feature:           data.feature  || '',
    title:             data.title    || '',
    status:            data.status   || 'draft',
    priority:          data.priority || 'should-have',
    estimate:          data.estimate || 's',
    depends_on:        data.depends_on || [],
    userStory:         extractSection(content, 'User story'),
    context:           extractSection(content, 'Context'),
    acceptanceCriteria,
    governanceRules:   extractSection(content, 'Governance and business rules'),
    outOfScope:        extractSection(content, 'Out of scope for this story'),
    testNotes:         extractSection(content, 'Test notes'),
    filePath,
  };
}

function parseDirMeta(dirPath, prefix) {
  const readmePath = path.join(dirPath, 'README.md');
  const raw = readFile(readmePath);
  const dirName = path.basename(dirPath);
  const match = dirName.match(new RegExp(`^(${prefix}-\\d+)-(.+)$`));
  const lines = raw ? matter(raw).content.split('\n') : [];
  // first non-empty line after the heading is the description
  const desc = lines.slice(1).find(l => l.trim() && !l.startsWith('#')) || '';
  return {
    id:          match ? match[1] : dirName,
    slug:        dirName,
    name:        match ? match[2].replace(/-/g, ' ') : dirName,
    description: desc.trim(),
    readmePath,
    dirPath,
  };
}

// ─── tree walkers ─────────────────────────────────────────────────────────────

function getPhases() {
  return listDirs(PLANNING_ROOT)
    .filter(d => /^PHASE-\d+/.test(d))
    .sort()
    .map(d => parseDirMeta(path.join(PLANNING_ROOT, d), 'PHASE'));
}

function getEpicsForPhase(phaseSlug) {
  const dir = path.join(PLANNING_ROOT, phaseSlug);
  return listDirs(dir)
    .filter(d => /^EPIC-\d+/.test(d))
    .sort()
    .map(d => ({ ...parseDirMeta(path.join(dir, d), 'EPIC'), phaseSlug }));
}

function getFeaturesForEpic(phaseSlug, epicSlug) {
  const dir = path.join(PLANNING_ROOT, phaseSlug, epicSlug);
  return listDirs(dir)
    .filter(d => /^FEAT-\d+/.test(d))
    .sort()
    .map(d => ({ ...parseDirMeta(path.join(dir, d), 'FEAT'), phaseSlug, epicSlug }));
}

function getStoriesForFeature(phaseSlug, epicSlug, featSlug) {
  const dir = path.join(PLANNING_ROOT, phaseSlug, epicSlug, featSlug);
  return listFiles(dir, '.md')
    .filter(f => /^STORY-\d+/.test(f))
    .sort()
    .map(f => parseStory(path.join(dir, f)))
    .filter(Boolean)
    .map(s => ({ ...s, phaseSlug, epicSlug, featSlug }));
}

function findStoryById(id) {
  for (const phase of getPhases()) {
    for (const epic of getEpicsForPhase(phase.slug)) {
      for (const feat of getFeaturesForEpic(phase.slug, epic.slug)) {
        const stories = getStoriesForFeature(phase.slug, epic.slug, feat.slug);
        const found = stories.find(s => s.id === id);
        if (found) return found;
      }
    }
  }
  return null;
}

// ─── workflow-status.md parser ────────────────────────────────────────────────

function parseWorkflowStatus() {
  const filePath = path.join(PLANNING_ROOT, 'workflow-status.md');
  const raw = readFile(filePath);
  if (!raw) return [];

  const lines = raw.split('\n')
    .filter(l => l.startsWith('|') && !l.match(/^\|[\s\-|]+\|$/));

  if (lines.length < 2) return [];

  const headers = lines[0].split('|').map(h => h.trim()).filter(Boolean);

  return lines.slice(1).map(line => {
    const cells = line.split('|').map(c => c.trim()).filter(Boolean);
    const row = {};
    headers.forEach((h, i) => {
      row[h.toLowerCase().replace(/\s+/g, '_')] = cells[i] || '';
    });
    return row;
  }).filter(r => r.story_id);
}

// ─── writers ──────────────────────────────────────────────────────────────────

function writeStory(filePath, updates) {
  const raw = readFile(filePath);
  if (!raw) throw new Error('File not found: ' + filePath);

  const parsed = matter(raw);

  // update allowed frontmatter fields
  ['status', 'priority', 'estimate', 'title'].forEach(key => {
    if (updates[key] !== undefined) parsed.data[key] = updates[key];
  });

  // rewrite acceptance criteria checkboxes if provided
  let content = parsed.content;
  if (Array.isArray(updates.acceptanceCriteria)) {
    let acIndex = 0;
    content = content.replace(/- \[.\] .+/g, match => {
      const ac = updates.acceptanceCriteria[acIndex++];
      if (!ac) return match;
      return `- [${ac.done ? 'x' : ' '}] ${ac.text}`;
    });
  }

  fs.writeFileSync(filePath, matter.stringify(content, parsed.data), 'utf8');
}

function updateWorkflowStatus(storyId, newStatus) {
  const filePath = path.join(PLANNING_ROOT, 'workflow-status.md');
  let raw = readFile(filePath);
  if (!raw) throw new Error('workflow-status.md not found');

  // replace status column for matching story row
  const lines = raw.split('\n').map(line => {
    if (!line.startsWith('|')) return line;
    const cells = line.split('|').map(c => c.trim());
    if (cells[1] !== storyId) return line;
    // status is 7th column (index 7 in split including empty first/last)
    const parts = line.split('|');
    // find status position by checking headers separately
    // simple approach: rebuild with replaced status cell
    const statusIdx = parts.findIndex((p, i) =>
      i > 1 && ['draft','ready-for-dev','in-progress','review','done','deprecated'].includes(p.trim())
    );
    if (statusIdx > -1) parts[statusIdx] = ` ${newStatus} `;
    return parts.join('|');
  });

  fs.writeFileSync(filePath, lines.join('\n'), 'utf8');
}

module.exports = {
  PLANNING_ROOT,
  getPhases,
  getEpicsForPhase,
  getFeaturesForEpic,
  getStoriesForFeature,
  findStoryById,
  parseWorkflowStatus,
  writeStory,
  updateWorkflowStatus,
};
