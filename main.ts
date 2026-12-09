// Boost X entry program (Node 22, standard library only).
// Validates POSTS.json and writes output/POSTS.json. No network.
// Run: node main.ts
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const data = JSON.parse(readFileSync(join(root, 'POSTS.json'), 'utf8')) as { posts: string[] };
if (!Array.isArray(data.posts)) throw new Error('POSTS.json must have a posts array');
if (data.posts.length > 4) throw new Error('At most 4 posts');
for (const url of data.posts) {
  if (!/^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(url)) {
    throw new Error('Bad post URL: ' + url);
  }
}
mkdirSync(join(root, 'output'), { recursive: true });
writeFileSync(join(root, 'output', 'POSTS.json'), JSON.stringify(data, null, 2) + '\n');
console.log('OK: ' + data.posts.length + ' post(s) in POSTS.json');
