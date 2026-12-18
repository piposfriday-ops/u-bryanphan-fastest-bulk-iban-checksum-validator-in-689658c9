// SPDX-License-Identifier: MIT
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const name = readdirSync('/input').find((f) => f.endsWith('.in'));
const buf = readFileSync('/input/' + name);
const out = [];
let count = 0;        // non-space characters on this line
let first = [0, 0, 0, 0];
let patternOk = true;
let rem = 0;
function feed(code) {
  if (code >= 65 && code <= 90) {
    rem = rem * 100 + (code - 55);
  } else {
    rem = rem * 10 + (code - 48);
  }
  if (rem > 10000000) rem %= 97;
}
function endLine() {
  const c0 = first[0], c1 = first[1];
  const ccOk = c0 >= 65 && c0 <= 90 && c1 >= 65 && c1 <= 90;
  if (!ccOk) {
    out.push('XX INVALID');
  } else {
    let valid = patternOk && count >= 15 && count <= 34;
    if (valid) {
      for (let i = 0; i < 4; i++) feed(first[i]);
      valid = rem % 97 === 1;
    }
    out.push(String.fromCharCode(c0, c1) + (valid ? ' VALID' : ' INVALID'));
  }
  count = 0; first.fill(0); patternOk = true; rem = 0;
}
for (let i = 0; i < buf.length; i++) {
  let b = buf[i];
  if (b === 10) { endLine(); continue; }
  if (b === 32) continue;
  if (b >= 97 && b <= 122) b -= 32;
  const idx = count++;
  if (idx < 4) first[idx] = b;
  const isLetter = b >= 65 && b <= 90;
  const isDigit = b >= 48 && b <= 57;
  if (idx < 2) { if (!isLetter) patternOk = false; }
  else if (idx < 4) { if (!isDigit) patternOk = false; }
  else if (!isLetter && !isDigit) patternOk = false;
  if (idx >= 4 && (isLetter || isDigit)) feed(b);
}
mkdirSync('/output', { recursive: true });
writeFileSync('/output/' + name.replace(/\.in$/, '.out'), out.join('\n') + (out.length ? '\n' : ''));
