// Checks the built site: internal links and files, no requests to other hosts, and what is still missing before going public
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';

const root = '_site', errors = new Set(), files = readdirSync(root, { recursive: true }).filter(f => f.endsWith('.html'));
const target = path => { const p = join(root, path); return existsSync(p) && statSync(p).isDirectory() ? join(p, 'index.html') : p; };

for (const file of files) {
  const html = readFileSync(join(root, file), 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/g, '$1');
  for (const [tag, name] of html.matchAll(/<(script|iframe|img|link|video|source)\b[^>]*>/g)) {
    const url = tag.match(/\s(?:src|href)="((?:https?:)?\/\/[^"]*)"/)?.[1];
    if (url && !/rel="(canonical|alternate|profile)"/.test(tag)) errors.add(`${file}: loads ${url}`);
  }
  for (const [, raw] of html.replace(/<(script|pre|code)\b[\s\S]*?<\/\1>/g, '').matchAll(/\s(?:href|src|poster)="([^"]*)"/g)) {
    if (/^([a-z]+:|\/\/|&#|$)/i.test(raw)) continue;
    const [path, hash] = decodeURI(raw).split('#');
    const p = path ? target(path.startsWith('/') ? path.split('?')[0] : join('/', dirname(file), path.split('?')[0])) : join(root, file);
    if (!existsSync(p)) errors.add(`${file}: broken link ${raw}`);
    else if (hash && p.endsWith('.html') && !new RegExp(`(id|name)="${hash}"`).test(readFileSync(p, 'utf8'))) errors.add(`${file}: no #${hash} in ${p}`);
  }
}

const json = f => JSON.parse(readFileSync(`src/_data/${f}.json`, 'utf8')), todo = [];
if (!json('site').subscribe.live) todo.push('Subscribe form is not live (src/_data/site.json)');
if (!json('company').registerCourt || !json('company').registerNumber) todo.push('Impressum has no register court or number (src/_data/company.json)');
if (!existsSync('src/privacy.md')) todo.push('No privacy notice (src/privacy.md)');

console.log(`${files.length} pages, ${errors.size} errors`);
for (const e of errors) console.log('  ' + e);
if (todo.length) console.log('Before going public:\n  ' + todo.join('\n  '));
process.exitCode = errors.size ? 1 : 0;
