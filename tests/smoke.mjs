import { readFileSync, existsSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const checks = [
  ['title', html.includes('Merry Christmas')],
  ['three.js embedded', html.includes('THREE')],
  ['no google fonts', !html.includes('fonts.googleapis.com')],
  ['blessing panel', html.includes('btnBless')],
  ['photo ornaments', html.includes('__addPhotos')],
  ['gesture hook', html.includes('__gesture')],
  ['qr share', html.includes('btnQR')],
  ['poster', html.includes('btnPoster')],
  ['click-to-play music', html.includes('点击播放音乐')],
  ['readme exists', existsSync(new URL('../README.md', import.meta.url))],
];
let failed = 0;
for (const [name, ok] of checks) { console.log((ok ? 'PASS' : 'FAIL') + ' ' + name); if (!ok) failed++; }
if (failed) process.exit(1);
console.log('All smoke checks passed.');
