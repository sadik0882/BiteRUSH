// খাবারের আসল ছবি খোঁজে উইকিপিডিয়া / Wikimedia Commons থেকে (শুধু JPG ফটো, ডায়াগ্রাম নয়)
// প্রতি id: উইকিপিডিয়া আর্টিকেল। "File:..." হলে সরাসরি সেই ফটো।
const TERMS = [
  'Biryani','Beef curry','Fried rice','Chow mein','Hamburger','Cheeseburger','Chicken salad','Omelette','Dal','Pizza',
  'Fried chicken','Buffalo wing','Shawarma','Potato chip','File:Beef Steak on Sizzling Plate.jpg','Seafood','Kebab','Sushi','Cheese','Avocado toast',
  'Honey','Cake','Ice cream','Rasgulla','Cola','Lassi','Fruit punch','Lemonade','Orange soft drink','Mineral water',
  'Iced coffee','Borhani','Mango juice','Milkshake','Limonana','Kacchi biryani','Tehari','Panipuri','Chotpoti','French fries',
  'Momo (food)','Mishti doi',
  // নতুন (43 থেকে)
  'Ras malai','Gulab jamun','Chomchom','Sandesh (confectionery)','Kala jamun','Jalebi','Kheer','Phirni','Laddu','Gajar ka halwa',
  'Chocolate brownie','Doughnut','Waffle','Pancake','Crème caramel',
  'Paratha','Naan','Khichdi','Ilish','Chicken tikka','Seekh kebab','Pasta','Samosa','Singara (food)','Spring roll','Haleem','Butter chicken'
];
const UA = { 'User-Agent': 'BiteRUSH/1.0 (student food delivery project)' };
const isJpg = s => /\.jpe?g$/i.test(s || '');
const fileUrl = f => 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(f.replace(/^File:/, '')) + '?width=500';

async function api(host, params) {
  const r = await fetch(`https://${host}/w/api.php?` + new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', ...params }),
    { headers: UA, signal: AbortSignal.timeout(10000) });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return (await r.json()).query || {};
}

async function searchCommons(term) {
  const q = await api('commons.wikimedia.org', { generator: 'search', gsrsearch: term.replace(/\(.*\)/, '') + ' filetype:bitmap', gsrnamespace: '6', gsrlimit: '10', prop: 'imageinfo', iiprop: 'url|mime', iiurlwidth: '500' });
  const hit = (q.pages || []).sort((a, b) => a.index - b.index).find(p => p.imageinfo?.[0]?.mime === 'image/jpeg');
  return hit?.imageinfo[0].thumburl;
}

// { id: url } ফেরত দেয়
async function resolvePhotos(ids) {
  const out = {};
  const articles = [];
  for (const id of ids) {
    const t = TERMS[id - 1];
    if (!t) continue;
    if (t.startsWith('File:')) out[id] = fileUrl(t); else articles.push([id, t]);
  }
  // একবারে অনেকগুলো চাই, যাতে উইকিপিডিয়া ব্লক না করে
  for (let i = 0; i < articles.length; i += 40) {
    const part = articles.slice(i, i + 40);
    const q = await api('en.wikipedia.org', { titles: part.map(a => a[1]).join('|'), redirects: '1', prop: 'pageimages', piprop: 'thumbnail|name', pithumbsize: '500', pilimit: '50' });
    const step = (list, t) => list?.find(x => x.from === t)?.to || t;
    for (const [id, term] of part) {
      const title = step(q.redirects, step(q.normalized, term));
      const page = q.pages?.find(p => p.title === title);
      if (page?.thumbnail && isJpg(page.pageimage)) out[id] = page.thumbnail.source;
    }
  }
  for (const [id, term] of articles) {
    if (out[id]) continue;
    try { const u = await searchCommons(term); if (u) out[id] = u; } catch (e) { console.log('[IMG] ' + term + ': ' + e.message); }
  }
  return out;
}

module.exports = { TERMS, UA, resolvePhotos };
