(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const spring = 'cubic-bezier(.22,1,.36,1)';
  const q = s => document.querySelector(s);

  // ব্যাকগ্রাউন্ডে ভাসমান আলো
  document.body.insertAdjacentHTML('afterbegin', '<div id="fx" aria-hidden="true"><i></i><i></i><i></i><i></i></div>');

  // হিরো: বাছাই করা খাবার ঘুরে ঘুরে আসে
  const picks = [
    { id: 36, bn: 'কাচ্চি বিরিয়ানি', en: 'Kacchi Biryani' },
    { id: 5, bn: 'বার্গার ও ফ্রাই', en: 'Burger + Fries' },
    { id: 10, bn: 'পিৎজা', en: 'Pizza' },
    { id: 43, bn: 'রসমালাই', en: 'Rasmalai' }
  ];
  const words = {
    bn: { tag: '🔥 আজকের বাছাই', head: 'ক্ষুধা লাগলেই<br><b>BiteRUSH</b>', sub: 'গরম খাবার, পছন্দের স্বাদ, সোজা আপনার দরজায়।', cta: 'অর্ডার করুন →' },
    en: { tag: '🔥 Today’s pick', head: 'Hungry?<br><b>BiteRUSH</b> it.', sub: 'Hot food and favourite flavours, straight to your door.', cta: 'Order now →' }
  };
  q('#sectionTitle').insertAdjacentHTML('beforebegin',
    '<section class="hero" id="hero"><div><small></small><h1></h1><p></p><button class="hero-cta" type="button"></button></div>' +
    '<div class="stage"><img alt=""><span class="glass-chip a"></span><span class="glass-chip b"></span></div></section>');
  const hero = q('#hero'), plate = hero.querySelector('img'), sel = q('#langSel');
  let n = 0;
  const show = () => {
    const l = sel.value === 'bn' ? 'bn' : 'en', t = words[l], f = picks[n];
    hero.querySelector('small').textContent = t.tag;
    hero.querySelector('h1').innerHTML = t.head;
    hero.querySelector('p').textContent = t.sub;
    hero.querySelector('button').textContent = t.cta;
    plate.alt = f[l];
    if (plate.getAttribute('src') !== '/img/' + f.id) {
      plate.src = '/img/' + f.id;
      if (!still) plate.animate([{ opacity: 0, transform: 'rotate(-60deg) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 900, easing: spring });
    }
    hero.querySelector('.a').textContent = f[l];
    const item = typeof allFoods !== 'undefined' && allFoods.find(x => x.id === f.id);
    hero.querySelector('.b').innerHTML = item ? `${priceHTML(item)} <em>-${item.off}%</em>` : '';
  };
  hero.querySelector('button').addEventListener('click', () => q(`#foodGrid img[src="/img/${picks[n].id}"]`)?.closest('.food-card').click());
  sel.addEventListener('change', show);
  show();
  if (!still) setInterval(() => { if (!document.hidden && !hero.matches(':hover')) { n = (n + 1) % picks.length; show(); } }, 4500);
  // শুধু "সব" ক্যাটাগরিতে, আর সার্চ না করলে দেখাবে
  const sync = () => {
    const first = q('#catBar .cat-btn');
    hero.style.display = !q('#searchInput').value && (!first || first.classList.contains('active')) ? '' : 'none';
  };
  new MutationObserver(() => { sync(); show(); }).observe(q('#foodGrid'), { childList: true });
  sync();

  // কার্ডের উপর আলো মাউসের সাথে ঘোরে
  if (fine && !still) q('#foodGrid').addEventListener('pointermove', e => {
    const c = e.target.closest('.food-card'); if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    c.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });

  if (!still) {
    // কার্ড স্ক্রল করলে একটার পর একটা আসে
    const io = new IntersectionObserver(list => {
      list.filter(e => e.isIntersecting).forEach((e, i) => {
        io.unobserve(e.target);
        e.target.style.opacity = '';
        e.target.animate([{ opacity: 0, transform: 'translateY(36px) scale(.94)', }, { opacity: 1, transform: 'none' }],
          { duration: 700, delay: Math.min(i, 8) * 70, easing: spring, fill: 'backwards' });
      });
    });
    const watch = () => document.querySelectorAll('.food-card').forEach(c => { c.style.opacity = 0; io.observe(c); });
    new MutationObserver(watch).observe(q('#foodGrid'), { childList: true });
    watch();
  }

  // ক্যাটাগরির নিচে স্লাইড করা হাইলাইট
  const bar = q('#catBar');
  const pill = document.createElement('span'); pill.id = 'pill';
  const movePill = () => {
    const a = bar.querySelector('.cat-btn.active'); if (!a) return;
    if (!pill.isConnected) bar.prepend(pill);
    Object.assign(pill.style, { width: a.offsetWidth + 'px', height: a.offsetHeight + 'px', transform: `translate(${a.offsetLeft}px,${a.offsetTop}px)` });
  };
  new MutationObserver(movePill).observe(bar, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  addEventListener('resize', movePill); document.fonts?.ready.then(movePill); movePill();

  // কার্টে যোগ করলে ছবিটা উড়ে কার্টে যায়
  q('#detailsAdd').addEventListener('click', () => {
    if (still) return;
    const img = q('#detailsImg'), from = img.getBoundingClientRect(), to = q('#cartCount').getBoundingClientRect();
    const g = img.cloneNode(); g.removeAttribute('id'); g.className = 'flyer';
    Object.assign(g.style, { left: from.left + 'px', top: from.top + 'px', width: from.width + 'px', height: from.height + 'px' });
    document.body.append(g);
    const dx = to.left + to.width / 2 - (from.left + from.width / 2), dy = to.top + to.height / 2 - (from.top + from.height / 2);
    g.animate([
      { transform: 'none', borderRadius: '16px', opacity: 1 },
      { transform: `translate(${dx * .4}px,${dy * .4 - 90}px) scale(.35)`, borderRadius: '50%', opacity: 1, offset: .5 },
      { transform: `translate(${dx}px,${dy}px) scale(.05)`, borderRadius: '50%', opacity: .4 }
    ], { duration: 850, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = () => {
      g.remove();
      q('#cartBtn').animate([{ transform: 'scale(1)' }, { transform: 'scale(1.16)' }, { transform: 'scale(.96)' }, { transform: 'scale(1)' }], { duration: 450, easing: spring });
    };
  });

  // অর্ডার সফল: টিক আঁকা হয় আর কনফেটি
  q('.success-icon').innerHTML = '<svg viewBox="0 0 80 80" width="88" height="88" aria-hidden="true"><circle cx="40" cy="40" r="36" pathLength="1"/><path d="M24 41l11 11 21-23" pathLength="1"/></svg>';
  const ok = q('#successModal');
  let was = false;
  new MutationObserver(() => {
    const open = ok.classList.contains('open');
    if (open && !was && !still) for (let i = 0; i < 60; i++) {
      const p = document.createElement('i'); p.className = 'confetti';
      p.style.background = ['#ff7a45', '#d63d6b', '#ffc53d', '#2fbf71', '#6b5cff'][i % 5];
      document.body.append(p);
      const a = Math.random() * 6.28, d = 90 + Math.random() * 220;
      p.animate([{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d + 180}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }],
        { duration: 1100 + Math.random() * 700, easing: 'cubic-bezier(.15,.7,.4,1)' }).onfinish = () => p.remove();
    }
    was = open;
  }).observe(ok, { attributes: true, attributeFilter: ['class'] });

  document.body.insertAdjacentHTML('beforeend', '<div id="chat" role="dialog"><div class="chat-head"><b>BiteRUSH AI</b><button type="button" id="chatClose" aria-label="Close">✕</button></div><div id="chatLog" aria-live="polite"></div><form id="chatForm"><input id="chatIn" maxlength="300" autocomplete="off"><button id="chatSend" aria-label="Send">➤</button></form></div><button id="orb" aria-label="AI assistant">✦</button>');
  const $ = id => document.getElementById(id);
  const say = (text, me) => { const p = document.createElement('p'); p.textContent = text; if (me) p.className = 'me'; $('chatLog').append(p); p.scrollIntoView({ block: 'nearest' }); return p; };
  // ভাষা বদলালে চ্যাটের লেখাও বদলায়
  let hello;
  const relabel = () => {
    $('chatIn').placeholder = lang === 'bn' ? 'প্রশ্ন লিখুন...' : 'Type a question...';
    if (hello) hello.textContent = lang === 'bn' ? 'আসসালামু আলাইকুম! কী খেতে চান? বাজেটও বলতে পারেন।' : 'Hi! What would you like to eat? You can tell me your budget.';
  };
  $('langSel').addEventListener('change', relabel);
  $('orb').onclick = () => {
    const open = $('chat').classList.toggle('open');
    if (!hello) hello = say('');
    relabel();
    if (open) $('chatIn').focus();
  };
  $('chatClose').onclick = () => $('chat').classList.remove('open');
  $('chat').addEventListener('keydown', e => { if (e.key === 'Escape') $('chat').classList.remove('open'); });
  $('chatForm').onsubmit = async e => {
    e.preventDefault();
    const q = $('chatIn').value.trim(); if (!q) return;
    $('chatIn').value = ''; say(q, true);
    const p = say('…');
    try {
      const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: q, lang }) });
      p.textContent = (await r.json()).reply;
    } catch { p.textContent = lang === 'bn' ? 'সংযোগে সমস্যা, আবার চেষ্টা করুন।' : 'Connection problem, try again.'; }
  };
})();
