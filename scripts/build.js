#!/usr/bin/env node
/**
 * OpenSafar Static Site Build Script
 * Prepares the dist/ directory for GitHub Pages deployment.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

function copyRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

// Clean dist/
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

// Copy web app
copyRecursive(path.join(ROOT, 'app'), DIST);

// Copy transit data so it is accessible at /data/...
copyRecursive(path.join(ROOT, 'data'), path.join(DIST, 'data'));

// Copy licenses if present
for (const file of ['LICENSE', 'DATA_LICENSE.md']) {
  const src = path.join(ROOT, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(DIST, file));
  }
}

// Disable Jekyll processing on GitHub Pages
fs.writeFileSync(path.join(DIST, '.nojekyll'), '');

console.log('Built GitHub Pages site into dist/');
