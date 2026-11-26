#!/usr/bin/env node
/**
 * Static site checker — runs locally (`npm run check`) and in GitHub Actions CI.
 * Fails (exit code 1) on:
 *  - links / images pointing to files that do not exist
 *  - #anchors that do not exist on the target page
 *  - product / blog / compare ids in links that are missing from assets/js/data.js
 *  - product or blog images referenced in data.js that do not exist
 *  - duplicate element ids within a page
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const errors = [];
const fail = (msg) => errors.push(msg);
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const exists = (rel) => fs.existsSync(path.join(ROOT, rel));

// Load shared data exactly as the browser does.
const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(read('assets/js/data.js'), sandbox);
const { products, blogs } = sandbox.VR_DATA;
const hasProduct = (id) => products.some((p) => p.id === id);
const hasBlog = (id) => blogs.some((b) => b.id === id);

const pages = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html'));
const idsOf = (html) => [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
const pageIds = Object.fromEntries(pages.map((p) => [p, new Set(idsOf(read(p)))]));

const sources = [
  ...pages,
  'assets/js/main.js',
  'assets/js/data.js',
  'assets/css/style.css'
].map((rel) => [rel, read(rel)]);

const EXTERNAL = /^(https?:|mailto:|tel:|data:|javascript:)/i;

for (const [name, text] of sources) {
  for (const m of text.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = m[1].replace(/&amp;/g, '&');
    if (EXTERNAL.test(url) || url.includes('${')) continue; // external or JS template placeholder

    if (url.startsWith('#')) {
      if (name.endsWith('.html') && url.length > 1 && !pageIds[name].has(url.slice(1))) fail(`${name}: missing anchor ${url}`);
      continue;
    }

    const [beforeHash, hash] = url.split('#');
    const [file, query] = beforeHash.split('?');
    if (!exists(file)) { fail(`${name}: missing file ${url}`); continue; }
    if (hash && pageIds[file] && !pageIds[file].has(hash)) fail(`${name}: missing anchor ${url}`);

    if (query) {
      const q = new URLSearchParams(query);
      const id = q.get('id');
      if (id && file === 'product-details.html' && !hasProduct(id)) fail(`${name}: unknown product id in ${url}`);
      if (id && file === 'blog-post.html' && !hasBlog(id)) fail(`${name}: unknown blog id in ${url}`);
      (q.get('ids') || '').split(',').filter(Boolean).forEach((x) => { if (!hasProduct(x)) fail(`${name}: unknown compare id "${x}" in ${url}`); });
    }
  }
}

for (const p of products) for (const c of p.colors) if (!exists(c.img)) fail(`data.js: missing image ${c.img} (${p.id})`);
for (const b of blogs) {
  if (!exists(b.image)) fail(`data.js: missing image ${b.image} (${b.id})`);
  for (const m of b.content.matchAll(/href="([^"]+)"/g)) {
    if (!EXTERNAL.test(m[1]) && !exists(m[1].split(/[?#]/)[0])) fail(`data.js: blog "${b.id}" links to missing ${m[1]}`);
  }
}

for (const p of pages) {
  const all = idsOf(read(p));
  const dupes = [...new Set(all.filter((x, i) => all.indexOf(x) !== i))];
  if (dupes.length) fail(`${p}: duplicate ids ${dupes.join(', ')}`);
}

if (errors.length) {
  console.error(`✖ Site check failed with ${errors.length} problem(s):`);
  errors.forEach((e) => console.error('  - ' + e));
  process.exit(1);
}
console.log(`✔ Site check passed: ${pages.length} pages, ${products.length} products, ${blogs.length} posts — no broken links or missing assets.`);
