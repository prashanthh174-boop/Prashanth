const S = window.SITE;
const $ = (s) => document.querySelector(s);
const all = (s) => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches;
const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
const two = (n) => String(n).padStart(2, '0');

const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};

/* ---------- content ---------- */
$('#marquee').append(...[...S.brands, ...S.brands].map((n) => el('span', { textContent: n })));
$('#glance').append(...S.glance.map(([k, v]) => el('div', {}, el('dt', { textContent: k }), el('dd', { textContent: v }))));
const contacts = [...(S.email ? [['Email me', 'mailto:' + S.email]] : []), ...S.links];
$('#contactLinks').append(...contacts.map(([label, href], i) => el('a', {
  className: i ? 'btn ghost' : 'btn', textContent: label, href, target: href.startsWith('mailto:') ? '' : '_blank', rel: 'noopener',
})), el('a', { className: 'btn ghost', textContent: 'Résumé', href: 'resume.html' }));
$('#servicesList').append(...S.services.map(([t, d]) => el('article', {}, el('h4', { textContent: t }), el('p', { textContent: d }))));
$('#processList').append(...S.process.map(([t, d]) => el('li', {}, el('strong', { textContent: t }), el('p', { textContent: d }))));
$('#toolsList').append(...S.tools.map(([k, n, u]) => el('li', {}, el('b', { textContent: k }), el('div', {}, n, el('small', { textContent: u })))));
$('#jobs').append(...S.experience.map((j) => el('li', {},
  el('time', { textContent: j.when }),
  el('div', {}, el('h4', {}, j.role, el('span', { textContent: ' · ' + j.company })), el('p', { textContent: j.text })))));
$('#year').textContent = new Date().getFullYear();

/* ---------- viewer ---------- */
const box = $('#box');
let list = [], at = 0;

function openBox(items, i, shape) {
  list = items;
  at = i;
  box.classList.toggle('tall', shape === 'tall');
  draw();
  if (!box.open) box.showModal();
}
function draw() {
  const v = list[at];
  const src = {
    youtube: `https://www.youtube.com/embed/${v.id}?autoplay=1&rel=0`,
    drive: `https://drive.google.com/file/d/${v.id}/preview`,
    instagram: `https://www.instagram.com/p/${v.id}/embed/`,
  }[v.type];
  const link = {
    youtube: `https://youtu.be/${v.id}`,
    drive: `https://drive.google.com/file/d/${v.id}/view`,
    instagram: `https://www.instagram.com/p/${v.id}/`,
  }[v.type] || v.src;
  $('#boxTitle').textContent = v.title;
  $('#boxLink').href = link;
  $('#boxBody').replaceChildren(src
    ? el('iframe', { src, title: v.title, allow: 'autoplay; fullscreen; encrypted-media; picture-in-picture', allowFullscreen: true })
    : el('img', { src: v.src, alt: v.title }));
}
const step = (d) => { at = (at + d + list.length) % list.length; draw(); };
$('#prev').onclick = () => step(-1);
$('#next').onclick = () => step(1);
$('#close').onclick = () => box.close();
box.onclick = (e) => { if (e.target === box) box.close(); };
box.onclose = () => $('#boxBody').replaceChildren();
box.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') step(-1);
  if (e.key === 'ArrowRight') step(1);
});

/* ---------- work: 3D carousel + grid ---------- */
const flow = $('#flow'), stage = $('#stage'), grid = $('#grid');
let cat = S.work[0], pos = 0, slides = [], autoPlay = !calm, hovering = false, flowSeen = false;

const coverOf = (v) => v.cover
  || (v.type === 'drive' ? `https://drive.google.com/thumbnail?id=${v.id}&sz=w800` : `https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`);
// Google Drive can refuse thumbnails when the page address is sent along.
const cover = (v) => el('img', { referrerPolicy: v.type === 'drive' ? 'no-referrer' : '', src: coverOf(v), alt: '', loading: 'lazy', draggable: false });

function arrange() {
  const n = slides.length;
  const w = slides[0].offsetWidth;
  slides.forEach((card, i) => {
    let d = i - pos;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    const a = Math.abs(d), side = Math.sign(d);
    const x = a ? side * (w * 0.6 + (a - 1) * w * 0.27) : 0;
    card.style.transform = `translateX(-50%) translateX(${x}px) translateZ(${a * -190}px) rotateY(${side * -44}deg)`;
    card.style.zIndex = 100 - a;
    card.style.opacity = a > 3 ? 0 : 1 - a * 0.14;
    card.style.pointerEvents = a > 3 ? 'none' : '';
    card.tabIndex = a ? -1 : 0;
    card.classList.toggle('front', !a);
  });
  $('#flowTitle').textContent = cat.items[pos].title;
  $('#flowCount').textContent = `${two(pos + 1)} / ${two(n)}`;
}
const go = (i) => { pos = (i + slides.length) % slides.length; arrange(); };
const byHand = (i) => { autoPlay = false; go(i); };

let startX = 0, swiped = false;

function showCategory(next) {
  cat = next;
  pos = 0;
  flow.className = 'flow ' + cat.shape;
  grid.className = 'grid ' + cat.shape;
  $('#note').textContent = cat.note;
  slides = cat.items.map((v, i) => {
    const card = el('button', { type: 'button', className: 'slide', ariaLabel: v.title }, cover(v));
    card.onclick = () => {
      if (swiped) return;
      if (i === pos) openBox(cat.items, i, cat.shape); else byHand(i);
    };
    return card;
  });
  stage.replaceChildren(...slides);
  grid.replaceChildren(...cat.items.map((v, i) => {
    const card = el('button', { type: 'button', className: 'card' },
      el('span', { className: 'thumb' }, cover(v)), el('span', { className: 'name', textContent: v.title }));
    card.onclick = () => openBox(cat.items, i, cat.shape);
    return card;
  }));
  if (!$('#carousel').hidden) arrange();
  for (const b of $('#tabs').children) b.setAttribute('aria-selected', b.dataset.key === cat.key);
}

$('#tabs').append(...S.work.map((c) => {
  const b = el('button', { type: 'button', role: 'tab' }, c.label, el('sup', { textContent: c.items.length }));
  b.dataset.key = c.key;
  b.onclick = () => showCategory(c);
  return b;
}));
showCategory(S.work[0]);
$('#reel').onclick = () => openBox(S.work[0].items, 0, 'wide');

function setView(asGrid) {
  grid.hidden = !asGrid;
  $('#carousel').hidden = asGrid;
  $('#asGrid').setAttribute('aria-pressed', asGrid);
  $('#asCarousel').setAttribute('aria-pressed', !asGrid);
  if (!asGrid) arrange();
}
$('#asGrid').onclick = () => setView(true);
$('#asCarousel').onclick = () => setView(false);
$('#flowPrev').onclick = () => byHand(pos - 1);
$('#flowNext').onclick = () => byHand(pos + 1);

flow.onpointerdown = (e) => { startX = e.clientX; swiped = false; };
flow.onpointermove = (e) => {
  if (!e.buttons) return;
  const dx = e.clientX - startX;
  if (Math.abs(dx) < 60) return;
  swiped = true;
  startX = e.clientX;
  byHand(pos - Math.sign(dx));
};
$('#carousel').onpointerenter = () => { hovering = true; };
$('#carousel').onpointerleave = () => { hovering = false; };
$('#carousel').addEventListener('keydown', (e) => {
  const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
  if (!d) return;
  e.preventDefault();
  byHand(pos + d);
  if (e.target.classList.contains('slide')) slides[pos].focus({ preventScroll: true });
});
new IntersectionObserver(([e]) => { flowSeen = e.isIntersecting; }, { threshold: 0.5 }).observe(flow);
setInterval(() => {
  if (autoPlay && flowSeen && !hovering && !box.open && !document.hidden && !$('#carousel').hidden) go(pos + 1);
}, 4200);

/* ---------- design: 3D ring ---------- */
const wrap = $('#ringWrap'), ring = $('#ring');
const turn = 360 / S.gallery.length;
let angle = 0, speed = 0, lastX = 0, travelled = 0, radius = 0, frame = 0, held = false;

const faces = S.gallery.map((g, i) => {
  const face = el('button', { type: 'button', className: 'face', ariaLabel: `${g.title} ${i + 1}` },
    el('img', { src: g.src, alt: '', loading: 'lazy', draggable: false }));
  face.onclick = () => { if (travelled < 8) openBox(S.gallery, i, 'wide'); };
  face.onfocus = () => { if (face.matches(':focus-visible')) { angle = -i * turn; speed = 0; spin(); } };
  return face;
});
ring.append(...faces);

const spin = () => { ring.style.transform = `translateZ(${-radius}px) rotateY(${angle}deg)`; };
function sizeRing() {
  radius = Math.round((ring.offsetWidth / 2) / Math.tan(Math.PI / faces.length) + 20);
  faces.forEach((f, i) => { f.style.transform = `rotateY(${i * turn}deg) translateZ(${radius}px)`; });
  spin();
}
function animate() {
  if (!held) {
    speed *= 0.94;
    const idle = calm || wrap.matches(':hover') || wrap.contains(document.activeElement) || box.open ? 0 : 0.09;
    angle += speed + idle;
    spin();
  }
  frame = requestAnimationFrame(animate);
}
wrap.onpointerdown = (e) => { held = true; lastX = e.clientX; travelled = 0; speed = 0; };
wrap.onpointermove = (e) => {
  if (!held) return;
  const dx = e.clientX - lastX;
  lastX = e.clientX;
  travelled += Math.abs(dx);
  speed = dx * 0.22;
  angle += speed;
  spin();
};
addEventListener('pointerup', () => { held = false; });
addEventListener('pointercancel', () => { held = false; });
// Only animate while the ring is on screen, to stay light on the computer.
new IntersectionObserver(([e]) => {
  cancelAnimationFrame(frame);
  if (e.isIntersecting) animate();
}).observe(wrap);
sizeRing();

/* ---------- timeline + scroll ---------- */
const FPS = 24;
const timecode = (seconds) => {
  const f = Math.floor(seconds * FPS);
  return [f / FPS / 3600, (f / FPS / 60) % 60, (f / FPS) % 60, f % FPS].map((n) => two(Math.floor(n))).join(':');
};
const sections = all('section[data-clip]');
const track = $('#track');
const clips = sections.map((s) => {
  const b = el('button', { type: 'button', textContent: s.dataset.clip });
  b.onclick = () => s.scrollIntoView();
  track.append(b);
  return b;
});
const maxScroll = () => Math.max(1, document.documentElement.scrollHeight - innerHeight);

function update() {
  const p = clamp(scrollY / maxScroll(), 0, 1);
  $('#playhead').style.left = `${p * 100}%`;
  $('#tc').textContent = timecode(p * 90); // the page plays like a 90-second reel
  $('#top').classList.toggle('solid', scrollY > 40);
  const jobs = $('#jobs').getBoundingClientRect();
  $('#jobs').style.setProperty('--fill', clamp((innerHeight * 0.7 - jobs.top) / jobs.height, 0, 1));
  let current = 0;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) current = i; });
  if (p > 0.995) current = sections.length - 1;
  clips.forEach((c, i) => c.classList.toggle('on', i === current));
  return current;
}
function measure() {
  sections.forEach((s, i) => { clips[i].style.flex = `${s.offsetHeight} 1 0`; });
  update();
}

let dragging = false, downX = 0;
track.onpointerdown = (e) => { downX = e.clientX; dragging = false; };
track.onpointermove = (e) => {
  if (!e.buttons) return;
  if (!dragging && Math.abs(e.clientX - downX) > 5) { dragging = true; track.setPointerCapture(e.pointerId); }
  if (!dragging) return;
  const r = track.getBoundingClientRect();
  scrollTo({ top: ((e.clientX - r.left) / r.width) * maxScroll(), behavior: 'instant' });
};

addEventListener('scroll', update, { passive: true });
addEventListener('resize', () => { measure(); sizeRing(); if (!$('#carousel').hidden) arrange(); });
new ResizeObserver(measure).observe($('main'));
addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || box.open) return;
  const d = { j: -1, l: 1 }[e.key.toLowerCase()];
  if (d) sections[clamp(update() + d, 0, sections.length - 1)].scrollIntoView();
});

/* ---------- hero + motion ---------- */
const video = $('#heroVideo');
video.src = S.heroVideo;
if (calm) { video.removeAttribute('autoplay'); video.preload = 'metadata'; }
new IntersectionObserver(([e]) => {
  $('#home').classList.toggle('paused', !e.isIntersecting);
  if (e.isIntersecting && !calm) video.play().catch(() => {}); else video.pause();
}).observe($('#home'));

const name = $('#name');
name.ariaLabel = name.textContent;
name.replaceChildren(...[...name.textContent].map((letter, i) => {
  const span = el('span', { textContent: letter, ariaHidden: 'true' });
  span.style.setProperty('--i', i);
  return span;
}));

if (!calm) {
  // Content is visible by default; this only adds the entrance as it scrolls into view.
  const rise = new IntersectionObserver((entries) => entries.filter((e) => e.isIntersecting).forEach((e, i) => {
    e.target.animate([{ opacity: 0, transform: 'translateY(48px)' }, { opacity: 1, transform: 'none' }],
      { duration: 900, delay: i * 90, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
    rise.unobserve(e.target);
  }), { threshold: 0.12 });
  all('h2, h3, .glance div, .jobs li, .cards article, .process li, .tools li, .about blockquote, .about p').forEach((n) => rise.observe(n));

  all('[data-count]').forEach((n) => {
    const end = Number(n.dataset.count), t0 = performance.now() + 900;
    const tick = (t) => {
      const k = clamp((t - t0) / 1400, 0, 1);
      n.textContent = Math.round(end * (1 - (1 - k) ** 3));
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

if (mouse && !calm) {
  const offset = (e, node) => {
    const r = node.getBoundingClientRect();
    return [(e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5];
  };
  $('#home').onpointermove = (e) => {
    const [x, y] = offset(e, $('#home'));
    $('#film').style.transform = `translate(${x * -18}px, ${y * -12}px)`;
  };
  all('.cards article').forEach((card) => {
    card.onpointermove = (e) => {
      const [x, y] = offset(e, card);
      card.style.transform = `perspective(800px) rotateX(${y * -7}deg) rotateY(${x * 7}deg) translateY(-4px)`;
    };
    card.onpointerleave = () => { card.style.transform = ''; };
  });
}

measure();
