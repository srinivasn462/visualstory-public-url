#!/usr/bin/env node
/**
 * Optional: copy publicSearchPaths from the VisualStory monorepo.
 *   VISUALSTORY_ROOT=/path/to/VisualStory node scripts/sync-from-visualstory.cjs
 */
const fs = require('fs');
const path = require('path');

const vsRoot = process.env.VISUALSTORY_ROOT || path.resolve(__dirname, '../../VisualStory');
const src = path.join(vsRoot, 'src/config/publicSearchPaths.json');
const dest = path.resolve(__dirname, '../data/public-search-paths.json');

if (!fs.existsSync(src)) {
  console.error(`Missing ${src}. Set VISUALSTORY_ROOT or clone VisualStory alongside this repo.`);
  process.exit(1);
}
fs.copyFileSync(src, dest);
console.log(`Copied ${src} → ${dest}`);
require('./generate-urls.cjs');