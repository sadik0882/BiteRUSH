(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const spring = 'cubic-bezier(.22,1,.36,1)';
  const q = s => document.querySelector(s);

  // ব্যাকগ্রাউন্ড: রেশমি আলোর ঢেউ আর ভাসমান সোনালি কণা
  const cv = document.createElement('canvas'); cv.id = 'fx'; cv.setAttribute('aria-hidden', 'true');
  document.body.prepend(cv);
  const g = cv.getContext('2d');
  const spark = document.createElement('canvas'); spark.width = spark.height = 32;
  const sg = spark.getContext('2d'), glow = sg.createRadialGradient(16, 16, 0, 16, 16, 16);
  glow.addColorStop(0, '#fff3c4'); glow.addColorStop(.25, '#ffb347'); glow.addColorStop(1, '#ff7a4500');
  sg.fillStyle = glow; sg.fillRect(0, 0, 32, 32);
  let w, h, dots, waves;
  const size = () => {
    w = cv.width = innerWidth; h = cv.height = innerHeight;
    dots = Array.from({ length: w < 700 ? 22 : 48 }, () => ({ x: Math.random() * w, y: Math.random() * h, r: 6 + Math.random() * 14, v: 10 + Math.random() * 26, p: Math.random() * 7 }));
    waves = [['255,122,69', .28], ['214,61,107', .62], ['255,183,71', .9]].map(([c, at], i) => {
      const grad = g.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, `rgba(${c},0)`); grad.addColorStop(.5, `rgba(${c},.55)`); grad.addColorStop(1, `rgba(${c},0)`);
      return { grad, at, i };
    });
  };
  let last = 0;
  const draw = now => {
    const t = now / 1000, dt = Math.min((now - last) / 1000, .05); last = now;
    g.clearRect(0, 0, w, h);
    g.lineWidth = 1.2;
    for (const wv of waves) {
      g.strokeStyle = wv.grad;
      for (let k = 0; k < 11; k++) {
        g.beginPath();
        for (let x = 0; x <= w + 24; x += 24) {
          const y = h * wv.at + Math.sin(x / 260 + t * .55 + wv.i * 2 + k * .13) * (60 + k * 5) + Math.sin(x / 120 - t * .35 + k * .21) * 22 + k * 7;
          x ? g.lineTo(x, y) : g.moveTo(x, y);
        }
        g.stroke();
      }
    }
    for (const d of dots) {
      d.y -= d.v * dt; if (d.y < -d.r) { d.y = h + d.r; d.x = Math.random() * w; }
      g.globalAlpha = .45 + .4 * Math.sin(t * 1.6 + d.p);
      g.drawImage(spark, d.x + Math.sin(t * .7 + d.p) * 18, d.y, d.r, d.r);
    }
    g.globalAlpha = 1;
    if (!still) requestAnimationFrame(draw);
  };
  size(); addEventListener('resize', () => { size(); if (still) draw(0); });
  requestAnimationFrame(draw);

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

  document.body.insertAdjacentHTML('beforeend', '<div id="chat" role="dialog"><b>BiteRUSH AI</b><div id="chatLog" aria-live="polite"></div><form id="chatForm" style="display:grid"><input id="chatIn" maxlength="300" autocomplete="off"></form></div><button id="orb" aria-label="AI assistant">✦</button>');
  const $ = id => document.getElementById(id);
  const say = (text, me) => { const p = document.createElement('p'); p.textContent = text; if (me) p.className = 'me'; $('chatLog').append(p); p.scrollIntoView({ block: 'nearest' }); return p; };
  $('orb').onclick = () => {
    $('chat').classList.toggle('open');
    $('chatIn').placeholder = lang === 'bn' ? 'প্রশ্ন লিখুন...' : 'Type a question...';
    if (!$('chatLog').children.length) say(lang === 'bn' ? 'আসসালামু আলাইকুম! কী খেতে চান? বাজেটও বলতে পারেন।' : 'Hi! What would you like to eat? You can tell me your budget.');
    $('chatIn').focus();
  };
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
