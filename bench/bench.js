// node bench/bench.js — breaks of a mixed text, best of five rounds
import { LineBreaker } from '../src/linebreaker.js';

const TEXT = ('Lorem ipsum dolor sit amet, consectetur adipiscing elit — « Contrat de prêt » n° 12-345/2026 (CREDIT); '
  + 'l’Emprunteur dispose d’un délai de 14 jours. 東京都の天気は晴れ。 مرحبا بالعالم שלום עולם 안녕하세요 '
  + 'https://example.com/path?x=1&y=2 $(12.50) 50% "quoted" — hyphen-ated, -start 🇫🇷👍🏽 ').repeat(2000);

function run () {
  const breaker = new LineBreaker(TEXT);
  let count = 0;
  while (breaker.nextBreak() !== null) {
    count++;
  }
  return count;
}

let best = Infinity;
let breaks = 0;
for (let round = 0; round < 5; round++) {
  const start = process.hrtime.bigint();
  for (let i = 0; i < 10; i++) {
    breaks = run();
  }
  best = Math.min(best, Number(process.hrtime.bigint() - start) / 1e6 / 10);
}
console.log(TEXT.length + ' chars, ' + breaks + ' breaks, ' + best.toFixed(2) + ' ms');
