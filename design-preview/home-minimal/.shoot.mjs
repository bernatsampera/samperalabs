// Screenshots of the four minimal home prototypes, desktop and phone. Run: node design-preview/home-minimal/.shoot.mjs
import {chromium} from 'playwright-core';
import {mkdirSync} from 'node:fs';
const dir = new URL('.', import.meta.url).pathname; mkdirSync(dir + 'shots', {recursive: true});
const b = await chromium.launch(); let errors = 0;
for (const [w, h, tag] of [[1440, 1000, 'desk'], [390, 844, 'phone']]) {
  const p = await b.newPage({viewport: {width: w, height: h}});
  p.on('pageerror', (e) => { errors++; console.log('ERR', e.message); });
  for (const f of ['a-text', 'b-ascii', 'c-shots', 'd-sentence']) {
    await p.goto('file://' + dir + f + '.html'); await p.waitForTimeout(600);
    if (f === 'd-sentence') await p.hover('button[data-k="s"]');
    const over = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    if (over) { errors++; console.log('HSCROLL', f, tag); }
    await p.screenshot({path: `${dir}shots/${f}-${tag}.png`, fullPage: tag === 'desk'});
  }
}
await b.close(); console.log(errors ? 'FAIL ' + errors : 'OK'); process.exit(errors ? 1 : 0);
