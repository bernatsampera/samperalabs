import {chromium} from 'playwright-core';
const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1400,height:900}});
await p.goto('file:///Users/bsampera/Documents/tools/context-health/out/show-context/report.html'); await p.waitForTimeout(800);
await p.screenshot({path:'/Users/bsampera/Documents/projects/samperalabs/design-preview/home-minimal/img/context-health.png'}); await b.close();
