const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1080 } });
  const files = process.argv.slice(3); let cells = '';
  for (const [i, f] of files.entries()) {
    const svg = fs.readFileSync(f, 'utf8');
    await p.setContent(`<html><body style="margin:0">${svg}</body></html>`);
    await p.screenshot({ path: f.replace('.svg', '.png'), clip: { x: 0, y: 0, width: 1080, height: 1080 } });
    const s = (n) => svg.replace('width="1080" height="1080"', `width="${n}" height="${n}"`);
    cells += `<div style="text-align:center;font:700 34px Inter"><div style="width:300px;height:300px;border-radius:50%;overflow:hidden;margin:0 auto 14px">${s(300)}</div>
      <div style="width:90px;height:90px;border-radius:50%;overflow:hidden;margin:0 auto 10px">${s(90)}</div>Opção ${i + 1}</div>`;
  }
  await p.setViewportSize({ width: 1080, height: 520 });
  await p.setContent(`<html><body style="margin:0;background:#fff;display:flex;justify-content:space-around;padding-top:30px">${cells}</body></html>`);
  await p.screenshot({ path: process.argv[2] }); await b.close();
})();
