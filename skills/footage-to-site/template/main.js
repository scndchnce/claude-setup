// Scroll-scrubbed hero, word fill, and a form that sends nothing. No build step, no libraries.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- HERO: frame sequence scrubbed by scroll ---------- */
(async () => {
  const canvas = document.querySelector('.hero-canvas');
  const hero = document.querySelector('.hero');
  if (!canvas || !hero) return;
  let manifest;
  try { manifest = await (await fetch(canvas.dataset.manifest)).json(); } catch { return; }
  // Phones and small tablets get the 1080 set (keeps them under the 8 MB budget); larger screens get 1920.
  const phone = Math.min(innerWidth, innerHeight) <= 820 || matchMedia('(pointer: coarse)').matches;
  const pattern = manifest.sizes[phone ? '1080' : '1920'] || Object.values(manifest.sizes)[0];
  const url = (i) => pattern.replace('%04d', String(i + 1).padStart(4, '0'));
  const n = manifest.count;
  const frames = new Array(n);
  const ctx = canvas.getContext('2d');
  let want = reduce ? Math.floor(n * 0.6) : 0, drawn = -1;

  const load = (i) => frames[i] || (frames[i] = new Promise((res) => {
    const img = new Image(); img.decoding = 'async';
    img.onload = () => { frames[i] = img; res(img); if (Math.abs(i - want) < 2 || drawn < 0) draw(); };
    img.onerror = () => res(null);
    img.src = url(i);
  }));

  // Nearest frame that has actually loaded, so a frame is always showing.
  const nearest = (i) => {
    for (let d = 0; d < n; d++) {
      for (const j of [i - d, i + d]) if (j >= 0 && j < n && frames[j] instanceof HTMLImageElement) return frames[j];
    }
    return null;
  };
  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    drawn = -1; draw();
  }
  function draw() {
    const img = nearest(want); if (!img) return;
    const key = frames.indexOf(img); if (key === drawn) return; drawn = key;
    const cw = canvas.width, ch = canvas.height, s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
    const w = img.naturalWidth * s, h = img.naturalHeight * s;
    // data-focus-x / data-focus-y (0–1) on the canvas pick which part stays in view when cropping, e.g. the door.
    const fx = Number(canvas.dataset.focusX ?? 0.5), fy = Number(canvas.dataset.focusY ?? 0.5);
    ctx.drawImage(img, (cw - w) * fx, (ch - h) * fy, w, h);
    canvas.dataset.frame = String(key); // read by the check script
  }
  function onScroll() {
    const r = hero.getBoundingClientRect();
    const span = hero.offsetHeight - innerHeight;
    const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
    want = Math.round(p * (n - 1));
    if (!(frames[want] instanceof HTMLImageElement)) load(want);
    draw();
  }

  addEventListener('resize', size);
  // Coarse first (every 8th frame), then fill in, so scrubbing works early.
  await load(want);
  size();
  if (reduce) return;
  addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true });
  const order = [];
  for (const step of [8, 4, 2, 1]) for (let i = 0; i < n; i += step) if (!order.includes(i)) order.push(i);
  for (let k = 0; k < order.length; k += 6) await Promise.all(order.slice(k, k + 6).map(load));
})();

/* ---------- NAV: solid once past the hero, so headings don't slide under see-through text ---------- */
{
  const nav = document.querySelector('.nav'), hero = document.querySelector('.hero');
  const set = () => nav?.classList.toggle('solid', !hero || hero.getBoundingClientRect().bottom < 80);
  addEventListener('scroll', set, { passive: true }); set();
}

/* ---------- STATEMENT: words fill in as you scroll ---------- */
document.querySelectorAll('[data-fill]').forEach((el) => {
  el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(' ');
  if (reduce) return;
  const words = el.querySelectorAll('.w');
  const tick = () => {
    const r = el.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35)));
    const on = Math.round(p * words.length);
    words.forEach((w, i) => w.classList.toggle('on', i < on));
  };
  addEventListener('scroll', () => requestAnimationFrame(tick), { passive: true });
  tick();
});

/* ---------- FORM: preview only until Steve approves a destination ---------- */
document.querySelectorAll('form[data-sends="none"]').forEach((f) => {
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    f.querySelector('.form-note')?.removeAttribute('hidden');
  });
});
