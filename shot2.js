const puppeteer = require('puppeteer-core');
(async () => {
  const [url, out, w, h] = [process.argv[2], process.argv[3], +(process.argv[4]||1280), +(process.argv[5]||900)];
  const browser = await puppeteer.launch({ executablePath:'/usr/bin/google-chrome', headless:'new',
    args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--hide-scrollbars'] });
  const page = await browser.newPage();
  await page.setViewport({ width:w, height:h, deviceScaleFactor:1 });
  const errs = [];
  page.on('pageerror', e => errs.push('pageerror: '+e.message));
  await page.goto(url, { waitUntil:'networkidle2', timeout:60000 }).catch(e=>errs.push('goto '+e.message));
  await new Promise(r => setTimeout(r, 13000));
  const info = await page.evaluate(() => {
    const f = document.querySelector('iframe');
    const r = f ? f.getBoundingClientRect() : null;
    return {
      viewport: [window.innerWidth, window.innerHeight],
      iframe: r ? [Math.round(r.width), Math.round(r.height)] : null,
      scrollH: document.documentElement.scrollHeight
    };
  });
  await page.screenshot({ path: out });
  console.log(JSON.stringify({ info, errs: errs.slice(0,5) }));
  await browser.close();
})();
