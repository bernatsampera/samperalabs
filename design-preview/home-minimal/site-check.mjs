// Screenshots of the redesigned site pages on the local dev server, desktop and phone.
// Run: node design-preview/home-minimal/site-check.mjs [base]   (default base http://localhost:4400)
// Output: design-preview/home-minimal/site-shots/<page>-<desk|phone>.png. Exit 1 on page errors or horizontal scroll.
import {chromium} from 'playwright-core';
const base = process.argv[2] || 'http://localhost:4400';
const dir = new URL('./site-shots/', import.meta.url).pathname;
const pages = [['home', '/'], ['work', '/work'], ['writing', '/writing'], ['about', '/about'], ['maat', '/maat'], ['post', '/posts/how-we-built-the-maat-admin-agent']];
const b = await chromium.launch({args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']});
let bad = 0;
for (const [w, h, tag] of [[1440, 900, 'desk'], [390, 844, 'phone']]) {
  const p = await b.newPage({viewport: {width: w, height: h}});
  p.on('pageerror', (e) => { bad++; console.log('ERR', tag, e.message); });
  for (const [name, path] of pages) {
    const r = await p.goto(base + path, {waitUntil: 'networkidle'}).catch((e) => ({status: () => e.message}));
    await p.waitForTimeout(1200);
    const over = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
    if (over) { bad++; console.log('HSCROLL', name, tag); }
    console.log(name, tag, r.status());
    await p.screenshot({path: `${dir}${name}-${tag}.png`, fullPage: !['about', 'maat', 'post'].includes(name)});
  }
}
await b.close(); console.log(bad ? 'FAIL ' + bad : 'OK'); process.exit(bad ? 1 : 0);
