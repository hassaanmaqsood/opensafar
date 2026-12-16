#!/usr/bin/env node
/**
 * OpenSafar Data & Project Validator
 * Zero-dependency validation script for CI and local checks.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '../..');
let errors = 0;

function error(msg) {
  console.error(`ERROR: ${msg}`);
  errors += 1;
}

function ok(msg) {
  console.log(`OK: ${msg}`);
}

function walk(dir, extFilter) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full, extFilter));
    } else if (!extFilter || entry.name.endsWith(extFilter)) {
      results.push(full);
    }
  }
  return results;
}

// 1. Validate app/index.html
const indexHtml = path.join(ROOT, 'app', 'index.html');
if (!fs.existsSync(indexHtml)) {
  error('Missing app/index.html');
} else {
  const html = fs.readFileSync(indexHtml, 'utf8');
  if (html.trim().length === 0 || !html.includes('<html')) {
    error('app/index.html does not appear to be a valid HTML document');
  } else {
    ok('app/index.html is present and valid');
  }
}

// 2. Validate all JSON files in data/ and templates/
const jsonFiles = [
  ...walk(path.join(ROOT, 'data'), '.json'),
  ...walk(path.join(ROOT, 'templates'), '.json'),
];

for (const file of jsonFiles) {
  const rel = path.relative(ROOT, file);
  try {
    const parsed = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (rel.includes('islamabad-transit-data.json')) {
      if (!parsed.metadata || !parsed.stops) {
        error(`${rel}: missing required 'metadata' or 'stops' fields`);
      } else {
        for (const [stopKey, stop] of Object.entries(parsed.stops)) {
          if (typeof stop.latitude !== 'number' || typeof stop.longitude !== 'number') {
            error(`${rel}: stop '${stopKey}' has invalid coordinates`);
          }
        }
      }
    }
    ok(`Valid JSON: ${rel}`);
  } catch (err) {
    error(`Invalid JSON in ${rel}: ${err.message}`);
  }
}

// 3. Validate all CSV files in data/
const csvFiles = walk(path.join(ROOT, 'data'), '.csv');
for (const file of csvFiles) {
  const rel = path.relative(ROOT, file);
  const lines = fs
    .readFileSync(file, 'utf8')
    .split(/\r?\n/)
    .filter((l) => l.trim().length > 0);
  if (lines.length < 2) {
    error(`${rel}: CSV must have a header and at least one data row`);
    continue;
  }
  const header = lines[0].split(',').map((h) => h.trim());
  if (!header.includes('Latitude') || !header.includes('Longitude')) {
    error(`${rel}: CSV header missing Latitude/Longitude columns`);
    continue;
  }
  const latIdx = header.indexOf('Latitude');
  const lngIdx = header.indexOf('Longitude');
  let rowErrors = 0;
  for (let i = 1; i < lines.length; i += 1) {
    const cols = lines[i].split(',');
    const lat = Number(cols[latIdx]);
    const lng = Number(cols[lngIdx]);
    if (Number.isNaN(lat) || Number.isNaN(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      error(`${rel} line ${i + 1}: invalid coordinates (${cols[latIdx]}, ${cols[lngIdx]})`);
      rowErrors += 1;
    }
  }
  if (rowErrors === 0) {
    ok(`Valid CSV (${lines.length - 1} rows): ${rel}`);
  }
}

if (errors > 0) {
  console.error(`\nValidation failed with ${errors} error(s).`);
  process.exit(1);
}

console.log('\nAll validations passed!');
