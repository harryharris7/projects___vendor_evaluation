const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const PLANNING_ROOT = path.resolve(__dirname, '..');

function parseStoryFile(filePath) {
  const raw = fs.readFileSync(filePath, 'utf-8');
  const { data, content } = matter(raw);
  return { ...data, body: content.trim(), filePath };
}

function parseReadme(filePath) {
  const raw = fs.readFileSync(filePath, 'utf-8');
  return { body: raw, filePath };
}

function walkStories() {
  const stories = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.startsWith('STORY-') && entry.name.endsWith('.md')) {
        try { stories.push(parseStoryFile(full)); } catch (e) { /* skip */ }
      }
    }
  }
  walk(PLANNING_ROOT);
  return stories;
}

function parseWorkflowStatus() {
  const wsPath = path.join(PLANNING_ROOT, 'workflow-status.md');
  if (!fs.existsSync(wsPath)) return [];
  const raw = fs.readFileSync(wsPath, 'utf-8');
  const lines = raw.split('\n').filter(l => l.startsWith('| STORY-'));
  return lines.map(l => {
    const cols = l.split('|').map(c => c.trim()).filter(Boolean);
    return {
      id: cols[0], title: cols[1], epic: cols[2], feature: cols[3],
      phase: cols[4], priority: cols[5], status: cols[6], assignee: cols[7]
    };
  });
}

module.exports = { parseStoryFile, walkStories, parseWorkflowStatus, PLANNING_ROOT };
