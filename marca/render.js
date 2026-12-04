const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const svg = fs.readFileSync(process.argv[2], 'utf8');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1080 }, deviceScaleFactor: 1 });
  await p.setContent(`<html><body style="margin:0">${svg}</body></html>`);
  await p.screenshot({ path: process.argv[3], clip: { x: 0, y: 0, width: 1080, height: 1080 } });
  // prévia recortada em círculo, como aparece no Instagram
  await p.setContent(`<html><body style="margin:0;background:#fff;display:flex;gap:40px;padding:40px;align-items:center">
    <div style="width:320px;height:320px;border-radius:50%;overflow:hidden">${svg.replace('width="1080" height="1080"','width="320" height="320"')}</div>
    <div style="width:110px;height:110px;border-radius:50%;overflow:hidden">${svg.replace('width="1080" height="1080"','width="110" height="110"')}</div></body></html>`);
  await p.setViewportSize({ width: 560, height: 400 });
  await p.screenshot({ path: process.argv[4] });
  await b.close();
})();
