// Bygger uppläsningstexten för ElevenLabs ur manusen i audio/manus/.
// Synliga namn ändras aldrig: uttalsstödet läggs bara på texten som skickas till talsyntesen.
// Kör: node tools/tts-text.mjs   → skriver audio/tts/<id>.txt
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const manusDir = join(root, 'audio', 'manus');
const outDir = join(root, 'audio', 'tts');

// Uttalsstöd. Ordningen spelar roll: längre mönster först.
export const PRONUNCIATION = [
  [/TaliSence/g, 'Tallisens'],
  [/\bAI\b/g, 'A.I'],
  [/\bIT:s\b/g, 'I-T:s'],
  [/\bIT\b/g, 'I-T'],
  [/\bHR\b/g, 'Hå err'],
];

export function spokenText(id) {
  const src = readFileSync(join(manusDir, id + '.md'), 'utf8').replace(/\r/g, '');
  const i = src.indexOf('\n---\n');
  if (i < 0) throw new Error(id + ': manuset saknar strecket ---');
  return src.slice(i + 5).trim();
}

export function ttsText(text) {
  return PRONUNCIATION.reduce((t, [re, to]) => t.replace(re, to), text);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  mkdirSync(outDir, { recursive: true });
  for (const f of readdirSync(manusDir).filter(f => f.endsWith('.md') && f !== 'README.md')) {
    const id = f.slice(0, -3);
    const t = ttsText(spokenText(id));
    writeFileSync(join(outDir, id + '.txt'), t + '\n');
    console.log(id.padEnd(18), String(t.length).padStart(5), 'tecken');
  }
}
