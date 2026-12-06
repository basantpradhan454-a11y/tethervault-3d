const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath:'/usr/bin/google-chrome', headless:'new',
    args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--hide-scrollbars'] });
  const p = await b.newPage();
  await p.setViewport({ width: 1280, height: 860 });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file:///app/conversations/6b1290b2e76a175cd118c64d/index.html', { waitUntil:'load', timeout:60000 });
  await new Promise(r => setTimeout(r, 7000));
  const before = await p.evaluate(() => ({ fs: !!document.fullscreenElement, imm: document.body.classList.contains('immersive'), canvas: [document.querySelector('canvas').clientWidth, document.querySelector('canvas').clientHeight] }));
  await p.click('#btn-fullscreen');
  await new Promise(r => setTimeout(r, 1200));
  const after = await p.evaluate(() => ({ fs: !!document.fullscreenElement, imm: document.body.classList.contains('immersive'), canvas: [document.querySelector('canvas').clientWidth, document.querySelector('canvas').clientHeight], exitVisible: getComputedStyle(document.getElementById('exit-fs')).display }));
  await p.screenshot({ path: 'fs-on.png' });
  await p.click('#exit-fs');
  await new Promise(r => setTimeout(r, 800));
  const afterExit = await p.evaluate(() => ({ fs: !!document.fullscreenElement, imm: document.body.classList.contains('immersive'), panelVisible: getComputedStyle(document.getElementById('exchange-panel')).display }));
  console.log(JSON.stringify({ before, after, afterExit, errs: errs.slice(0,5) }, null, 1));
  await b.close();
})();
