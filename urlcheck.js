const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath:'/usr/bin/google-chrome', headless:'new', args:['--no-sandbox','--disable-dev-shm-usage'] });
  const p = await b.newPage();
  await p.goto('https://share.streamlit.io/deploy?repository=basantpradhan454-a11y/tethervault-3d&branch=main&mainModule=streamlit_app.py', { waitUntil:'networkidle2', timeout:60000 }).catch(e=>console.log('goto err', e.message));
  console.log('final url:', p.url());
  const t = await p.evaluate(() => document.body.innerText.slice(0,300).replace(/\n+/g,' | '));
  console.log('text:', t);
  await b.close();
})();
