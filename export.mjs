// Copy one template and only the files it uses into out/<name>.
// Usage: node export.mjs 22     (or: node export.mjs 022-receipts)
import fs from 'node:fs';
import path from 'node:path';

const root = import.meta.dirname ?? path.dirname(new URL(import.meta.url).pathname);
const arg = process.argv[2];
const list = JSON.parse(fs.readFileSync(path.join(root, 'templates.json'), 'utf8'));
const hit = list.find(t => t.slug === arg || String(t.n) === String(Number(arg)));
if (!hit) {
  console.error('Usage: node export.mjs <number or name>, for example: node export.mjs 22');
  process.exit(1);
}

const out = path.join(root, 'out', hit.slug);
const html = fs.readFileSync(path.join(root, 'templates', hit.slug + '.html'), 'utf8');

// Some file names are built in JavaScript, so a file counts as used when its name appears anywhere in the page.
const files = [];
for (const dir of ['clips', 'people', 'rooms', 'edits']) {
  const usesDir = html.includes(`assets/${dir}/`);
  if (!usesDir) continue;
  for (const f of fs.readdirSync(path.join(root, 'assets', dir))) {
    const base = f.replace(/\.[a-z0-9]+$/, '');
    if (dir === 'edits' || html.includes(base)) files.push(`${dir}/${f}`);
  }
}
for (const f of [...files, 'theme.js', 'site.js']) {
  const to = path.join(out, 'assets', f);
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(path.join(root, 'assets', f), to);
}
fs.writeFileSync(path.join(out, 'index.html'), html.replaceAll('../assets/', 'assets/'));
fs.copyFileSync(path.join(root, 'LICENSE'), path.join(out, 'LICENSE'));
console.log(`Done: out/${hit.slug} (${files.length + 4} files). Open index.html in a browser.`);
