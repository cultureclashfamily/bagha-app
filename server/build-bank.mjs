// Builds bank.json: every phrase Ask Bagha may use, with how sure we are of it.
// Run from the repo root: node server/build-bank.mjs
import fs from 'node:fs';
const src = fs.readFileSync('src/content.ts', 'utf8');
const start = src.indexOf('{', src.indexOf('export const PH'));
let depth = 0, end = start;
for (; end < src.length; end++) { if (src[end] === '{') depth++; if (src[end] === '}' && --depth === 0) break; }
const PH = JSON.parse(src.slice(start, end + 1));
const forOf = t => (t === 'kids' ? 'Kids' : 'Adults');
const bank = Object.entries(PH).map(([id, p]) => ({ id, en: p.en, rom: p.rom, for: forOf(p.track), status: p.checked ? 'checked' : 'app', note: p.when }));
const have = new Set(bank.map(b => b.rom.toLowerCase()));
for (const [en, rom, f, status, note] of JSON.parse(fs.readFileSync('server/catalogue.json', 'utf8'))) {
  if (have.has(rom.toLowerCase())) continue;
  bank.push({ en, rom, for: f, status, ...(note ? { note } : {}) });
}
fs.writeFileSync('server/bank.json', JSON.stringify(bank, null, 1) + '\n');
console.log(bank.length, 'phrases;', bank.filter(b => b.status === 'checked').length, 'family checked');
