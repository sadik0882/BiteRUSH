// সব ছবি একবার public/img/ এ নামিয়ে রাখে:  node download-photos.js
const fs = require('fs');
const path = require('path');
const { TERMS, UA, resolvePhotos } = require('./photos');
const dir = path.join(__dirname, 'public', 'img');
const wait = ms => new Promise(r => setTimeout(r, ms));
const has = id => ['jpg', 'jpeg', 'png', 'webp'].some(x => fs.existsSync(path.join(dir, `${id}.${x}`)));

(async () => {
  fs.mkdirSync(dir, { recursive: true });
  const ids = TERMS.map((_, i) => i + 1).filter(id => !has(id));
  const urls = await resolvePhotos(ids);
  const failed = [];
  for (const id of ids) {
    let done = false;
    for (let n = 1; n <= 3 && urls[id] && !done; n++) {
      try {
        const r = await fetch(urls[id], { headers: UA, signal: AbortSignal.timeout(15000) });
        if (!r.ok || !String(r.headers.get('content-type')).startsWith('image/jpeg')) throw new Error('HTTP ' + r.status);
        fs.writeFileSync(path.join(dir, id + '.jpg'), Buffer.from(await r.arrayBuffer()));
        done = true;
      } catch (e) { await wait(3000 * n); }
    }
    console.log((done ? '✅ ' : '❌ ') + id + '  ' + TERMS[id - 1]);
    if (!done) failed.push(id);
    await wait(700);
  }
  console.log(failed.length ? `\nএই নম্বরগুলো হয়নি: ${failed.join(', ')} (আবার চালান, অথবা নিজে public/img/<নম্বর>.jpg রাখুন)` : '\nসব ছবি নামানো হয়েছে!');
})().catch(e => { console.log('হয়নি: ' + e.message); process.exitCode = 1; });
