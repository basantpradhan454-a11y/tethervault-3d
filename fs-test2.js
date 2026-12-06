const puppeteer = require('puppeteer-core');
const st = p => p.evaluate(() => ({
  fs: !!document.fullscreenElement,
  imm: document.body.classList.contains('immersive'),
  canvas: [document.querySelector('canvas').clientWidth, document.querySelector('canvas').clientHeight],
  exitBtn: getComputedStyle(document.getElementById('exit-fs')).display,
  header: getComputedStyle(document.querySelector('header')).display,
  panel: getComputedStyle(document.getElementById('exchange-panel')).display
}));
(async () => {
  const b = await puppeteer.launch({ executablePath:'/usr/bin/google-chrome', headless:'new',
    args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--hide-scrollbars'] });
  const p = await b.newPage();
  await p.setViewport({ width: 1280, height: 860 });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file:///app/conversations/6b1290b2e76a175cd118c64d/index.html', { waitUntil:'load', timeout:60000 });
  await new Promise(r => setTimeout(r, 6000));
  console.log('BEFORE ', JSON.stringify(await st(p)));
  await p.evaluate(() => document.getElementById('btn-fullscreen').click());
  await new Promise(r => setTimeout(r, 1500));
  console.log('AFTER  ', JSON.stringify(await st(p)));
  await p.screenshot({ path: 'fs-on.png' });
  await p.evaluate(() => document.getElementById('btn-fullscreen').click());
  await new Promise(r => setTimeout(r, 1200));
  console.log('TOGGLED', JSON.stringify(await st(p)));
  await p.evaluate(() => document.getElementById('btn-fullscreen').click());
  await new Promise(r => setTimeout(r, 1200));
  console.log('AGAIN  ', JSON.stringify(await st(p)));
  if (await p.evaluate(() => document.body.classList.contains('immersive'))) {
    await p.evaluate(() => document.getElementById('exit-fs').click());
    await new Promise(r => setTimeout(r, 900));
    console.log('EXIT   ', JSON.stringify(await st(p)));
  }
  console.log('ERRS', JSON.stringify(errs.slice(0,5)));
  await b.close();
})();
