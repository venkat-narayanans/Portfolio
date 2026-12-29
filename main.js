{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;
root.classList.toggle('calm', calm);
/* touch screens get the same moves made from cheap transforms, and the phone's own scrolling */
const touch = matchMedia('(pointer:coarse)').matches;
root.classList.toggle('touch', touch);
gsap.registerPlugin(ScrollTrigger);

/* smooth scrolling */
let lenis = null;
if (!calm && !touch) {
  lenis = new Lenis({ lerp: .1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const goTo = y => {
  if (lenis) return lenis.scrollTo(y, { duration: 1.4, force: true });
  scrollTo({ top: typeof y === 'number' ? y : y.getBoundingClientRect().top + scrollY, behavior: calm ? 'auto' : 'smooth' });
};
const hold = on => { lenis?.[on ? 'stop' : 'start'](); if (!lenis) root.classList.toggle('held', on); };  // page stays put behind the menu and sheet

/* big words: fill the width, and give under a finger like keys */
function big(el) {
  const text = el.textContent;
  el.innerHTML = '';
  const letters = [...text].map(c => Object.assign(document.createElement('span'), { ariaHidden: 'true', textContent: c }));
  const seat = Object.assign(document.createElement('span'), { className: 'seat' });
  el.append(...letters, seat);
  const fit = () => {
    el.style.fontSize = '100px';
    const w = seat.offsetLeft + seat.offsetWidth - letters[0].offsetLeft;
    el.style.fontSize = Math.min(100 * (el.clientWidth * .965) / w, innerHeight * .62) + 'px';
  };
  if (!calm) letters.forEach(s => s.addEventListener('pointerenter', () => gsap.timeline({ overwrite: true })
    .to(s, { scaleY: .74, scaleX: 1.1, duration: .12, ease: 'power2.out' }).to(s, { scaleY: 1, scaleX: 1, duration: .9, ease: 'elastic.out(1.1,.4)' })));
  /* a landing at the end of the word runs back through its letters */
  const shake = () => letters.forEach((s, i) => {
    const far = letters.length - 1 - i;
    gsap.timeline({ delay: far * .035 }).to(s, { yPercent: -13 / (1 + far * .35), duration: .12, ease: 'power2.out' }).to(s, { yPercent: 0, duration: .55, ease: 'bounce.out' });
  });
  return { letters, seat, fit, shake };
}
const name = big($('.name')), hi = big($('.hi'));
const seatIn = el => { const s = document.createElement('span'); s.className = 'seat'; s.setAttribute('aria-hidden', 'true'); el.append(s); return s; };

/* the semicolon: one hopper per part of the page, each in its own coordinates so native scrolling never shakes it */
const BODY = 'M50 110C74 110 90 126 90 152C90 196 62 226 26 238C20 240 16 232 21 228C38 216 46 204 47 190C25 189 10 172 10 150C10 126 27 110 50 110Z';
function hopper(box, onLand = () => {}) {
  const el = document.createElement('div');
  el.className = 'semi';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `<svg viewBox="0 0 100 240"><path d="${BODY}"/><g class="head"><circle cx="50" cy="40" r="40"/><g class="eyes"><ellipse cx="38" cy="38" rx="5.5" ry="9"/><ellipse cx="63" cy="38" rx="5.5" ry="9"/></g></g></svg>`;
  box.append(el);
  const svg = $('svg', el), head = $('.head', el), p = { x: 0, y: -400, s: .2, r: 0 };
  let stops = [], at = -1, want = -1, busy = false;
  const draw = () => { el.style.visibility = 'visible'; el.style.transform = `translate(${p.x}px,${p.y}px) rotate(${p.r}deg) scale(${p.s})`; };
  const spot = i => stops[i] || { x: stops[0]?.x ?? 0, y: -260, s: stops[0]?.s ?? .2 };  // -1 is up and out of sight
  function hop(i) {
    busy = true;
    const a = { ...p }, b = spot(i), d = Math.hypot(b.x - a.x, b.y - a.y), way = b.x < a.x ? -1 : 1;
    const time = gsap.utils.clamp(.26, .62, .24 + d / 1700), up = i === at ? 150 * b.s + 60 : gsap.utils.clamp(34, 170, d * .3), spin = d > 330 || i === at ? 360 * way : 0;
    gsap.timeline({ onComplete() { busy = false; if (want !== at) hop(want); } })
      .to(svg, { scaleY: .72, scaleX: 1.16, duration: .07, ease: 'power2.out' })
      .to(svg, { scaleY: 1.14, scaleX: .92, duration: .1 })
      .to(head, { y: -30, duration: time * .6, ease: 'power2.out' }, .07)
      .to({ t: 0 }, { t: 1, duration: time, ease: 'none', onUpdate() {
        const t = this.targets()[0].t;
        p.x = a.x + (b.x - a.x) * t; p.y = a.y + (b.y - a.y) * t - 4 * up * t * (1 - t);
        p.s = a.s + (b.s - a.s) * t; p.r = spin * t + (spin ? 0 : 14 * way * Math.sin(Math.PI * t));
        draw();
      }, onComplete() { p.r = 0; draw(); at = i; settle(); onLand(i); } }, .07);
  }
  const settle = () => {
    gsap.timeline().to(svg, { scaleY: .66, scaleX: 1.22, duration: .06, overwrite: true }).to(svg, { scaleY: 1, scaleX: 1, duration: .8, ease: 'elastic.out(1,.38)' });
    gsap.to(head, { y: 0, duration: .5, ease: 'bounce.out', overwrite: true });
  };
  return {
    el,
    /* list of [element, height as a share of its type size, stand on top of it?] */
    measure(list) {
      stops = list.map(([e, k, top]) => {
        const size = parseFloat(getComputedStyle(e).fontSize);
        let x = e.offsetWidth / 2, y = 0;
        for (let n = e; n && n !== box; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
        const h = size * k;
        if (top > 0) x -= size * .5;  // stands on the mark in front of it
        return { x, y: top === true ? y + size * .2 - h * .2 : y + e.offsetHeight - (top || 0) * size, s: h / 240 };
      });
      if (!busy) { Object.assign(p, spot(at)); draw(); }
    },
    lift(f) { stops.forEach((s, i) => s.y = f(s, i)); if (!busy) { Object.assign(p, spot(at)); draw(); } },
    get stops() { return stops; },
    go(i, still) { want = i; if (still) { at = i; Object.assign(p, spot(i)); draw(); return onLand(i); } if (!busy && want !== at) hop(want); },
    again() { if (!busy) hop(at); },
  };
}

/* work: bands made from projects.js */
const picture = p => p.image ? Object.assign(new Image(), { src: p.image, alt: '' })
  : Object.assign(document.createElement('div'), { innerHTML: `<svg class="art" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${p.art}</svg>` }).firstChild;
const work = $('.work'), bandBox = $('.bands');
const bands = PROJECTS.map((p, i) => {
  const b = document.createElement('button');
  b.className = 'band';
  b.innerHTML = '<span class="band-title"><b></b></span><span class="band-body"><span class="band-kind"></span><span class="band-about"></span><span class="band-open">Open it up</span></span><span class="pic"></span>';
  $('b', b).textContent = p.title;
  $('.band-kind', b).textContent = p.kind;
  $('.band-about', b).textContent = p.about;
  $('.pic', b).append(picture(p));
  b.seat = seatIn($('.band-title', b));
  b.onclick = () => openSheet(i);
  bandBox.append(b);
  return b;
});
/* scroll position that shows part i of a section that holds still */
const partAt = (el, n, i) => el.getBoundingClientRect().top + scrollY + (i + .5) / n * (el.offsetHeight - innerHeight);
const partNow = (el, n, early) => { const r = el.getBoundingClientRect(); return r.top > innerHeight * early ? -1 : gsap.utils.clamp(0, n - 1, Math.floor(-r.top / (r.height - innerHeight) * n)); };

/* wins: names on one side, a pile of snapshots on the other */
const wins = $('.wins'), pile = $('.pile'), rosette = $('.rosette');
const shots = WINS.map((w, i) => {
  const li = document.createElement('li'), b = document.createElement('button'), f = document.createElement('div');
  b.innerHTML = '<b></b><i class="sr"></i>';
  $('b', b).textContent = w.name;
  $('i', b).textContent = ' ' + w.kind;
  const seat = seatIn($('b', b));
  b.onclick = () => { if (!calm) goTo(partAt(wins, WINS.length, i)); };
  li.append(b);
  $('.wins-list').append(li);
  f.className = w.wide ? 'shot wide' : 'shot';
  if (w.image) f.append(Object.assign(new Image(), { decoding: 'async', src: w.image, alt: w.alt, width: 900, height: 720 }));
  else f.innerHTML = `<svg viewBox="0 0 500 400" aria-hidden="true">${w.art}</svg>`;
  f.append(Object.assign(document.createElement('p'), { textContent: w.kind, ariaHidden: 'true' }));
  pile.insertBefore(f, rosette);
  return { li, b, f, seat, tilt: [-5, 4, -2.5, 5.5, -4, 2.5][i % 6], x: [-3, 3, -1, 4, -4, 1][i % 6], y: w.wide ? -50 : [2, -3, 3, -1, -4, 1][i % 6] };
});

/* copy the email address */
const copy = $('.copy');
copy.onclick = async () => {
  try { await navigator.clipboard.writeText($('.mail').textContent); copy.textContent = 'Copied'; }
  catch { getSelection().selectAllChildren($('.mail')); copy.textContent = 'Selected, now press Ctrl+C'; }
  setTimeout(() => copy.textContent = 'Copy', 2500);
};

/* project sheet */
const sheet = $('.sheet');
let current = 0;
function fill(i) {
  current = (i + PROJECTS.length) % PROJECTS.length;
  const p = PROJECTS[current], link = $('.sheet-link');
  $('.sheet-art').replaceChildren(picture(p));
  $('#sheet-h').textContent = p.title;
  $('.sheet-kind').textContent = p.kind;
  $('.sheet-about').textContent = p.about;
  $('.sheet-stack').textContent = p.stack.join(', ');
  link.textContent = p.linkText;
  sheet.scrollTop = 0;
  link.hidden = !p.link;
  link.style.display = p.link ? '' : 'none';
  if (p.link) link.href = p.link;
  if (!calm) gsap.fromTo('.sheet-art > *', { yPercent: -100 }, { yPercent: 0, duration: .75, ease: 'bounce.out' });
}
function openSheet(i) { fill(i); sheet.showModal(); sheet.scrollTop = 0; hold(true); if (!calm) gsap.fromTo(sheet, { y: -innerHeight, rotation: -3 }, { y: 0, rotation: 0, duration: .6, ease: 'back.out(1.1)', clearProps: 'transform' }); }
sheet.setAttribute('data-lenis-prevent', '');
sheet.addEventListener('close', () => hold(false));
sheet.addEventListener('click', e => {
  const go = e.target.dataset.go;
  if (e.target === sheet || go === '0') sheet.close();
  else if (go) fill(current + +go);
});
sheet.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') fill(current + 1);
  if (e.key === 'ArrowLeft') fill(current - 1);
});

/* menu */
const menu = $('.menu'), menuBtn = $('.menu-btn'), bar = $('.bar');
let onBlue = false;
const links = $$('.menu-links a'), note = $('.menu-note');
let rest = '';
const say = t => {
  if (note.textContent === t) return;
  note.textContent = t;
};
const guide = hopper($('.menu-links'), i => { if (!calm && links[i]) gsap.fromTo(links[i], { y: 9 }, { y: 0, duration: .6, ease: 'elastic.out(1,.4)' }); });
links.forEach(a => {
  for (const n of ['pointerenter', 'focus']) a.addEventListener(n, () => { say(a.dataset.note); guide.go(links.indexOf(a), calm); });
  for (const n of ['pointerleave', 'blur']) a.addEventListener(n, () => say(rest));
  a.seat = seatIn(a);
});
const tick = () => { $('.clock').textContent = new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date()); };
setInterval(tick, 20000);
function setMenu(open) {
  menu.classList.toggle('open', open);
  menu.inert = !open;
  bar.classList.remove('away');
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.textContent = open ? 'Close' : 'Menu';
  bar.classList.toggle('light', open || onBlue);
  hold(open);
  if (!open) menuBtn.blur();
  if (open) {
    const mid = innerHeight / 2, now = [...links].reverse().find(a => { const r = $(a.hash === '#top' ? '.hero' : a.hash).getBoundingClientRect(); return r.top <= mid && r.bottom > mid; });
    links.forEach(a => a === now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    note.textContent = rest = (now || links[0]).dataset.note;
    tick();
    guide.go(-1, true);
    calm ? guide.go(links.indexOf(now || links[0]), true) : gsap.delayedCall(.75, () => { if (menu.classList.contains('open')) guide.go(links.indexOf(now || links[0])); });
  }
  if (open && !calm) gsap.from('.menu-me img', { yPercent: 100, duration: .8, delay: .4, ease: 'back.out(1.2)' });
  if (open && !calm) gsap.from('.menu-links li', { y: -innerHeight * .5, duration: .7, stagger: { each: .05, from: 'end' }, delay: .12, ease: 'bounce.out', clearProps: 'transform' });
}
menuBtn.onclick = () => setMenu(!menu.classList.contains('open'));
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  const id = a.getAttribute('href'), target = $(id);
  if (menu.classList.contains('open')) setMenu(false);
  goTo(id === '#top' ? 0 : target);
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
}));

/* where it can stand */
const words = $('.note p').textContent.trim().split(/\s+/).map(w => Object.assign(document.createElement('span'), { textContent: w }));
$('.note p').replaceChildren(...words.flatMap(w => [w, ' ']));
const skills = $$('.skills li'), asks = $$('.questions dt');
const skillSeats = skills.map(seatIn), askSeats = asks.map(seatIn), noteSeat = seatIn(words.at(-1));
const walk = [name.seat, ...words, ...skills], first = 1 + words.length;
const press = (el, by = 7) => gsap.fromTo(el, { y: by }, { y: 0, duration: .6, ease: 'elastic.out(1,.4)', overwrite: 'auto' });

const guideFlow = hopper($('.flow'), i => {
  words.forEach((w, n) => w.classList.toggle('lit', i > n || i - 1 === n));
  skills.forEach((s, n) => s.classList.toggle('on', i - first === n));
  if (calm) return;
  if (i === 0) name.shake();
  else if (i > 0 && i < first) press(words[i - 1], 12);
});
const guideAsk = hopper($('.questions'), i => { if (!calm && asks[i]) press(asks[i]); });
const guideHi = hopper($('.contact'), i => { if (!calm && i === 0) hi.shake(); });
let openBand = -2;
const slideBands = now => {
  if (now === openBand) return;
  openBand = now;
  const H = bandBox.clientHeight, lip = parseFloat(getComputedStyle($('.band-title')).height), n = bands.length;
  bands.forEach((b, i) => {
    b.classList.toggle('on', i === now);
    gsap.to(b, { y: i <= now ? i * lip : H - (n - i) * lip, duration: slideBands.still ? 0 : .7, ease: 'back.out(1.25)', overwrite: true });
  });
};
const guideWork = hopper(bandBox, i => slideBands(i));
const guideWins = hopper($('.wins-stage'), i => { if (!calm) { deal(i); if (shots[i]) press(shots[i].b, 5); } });

function layout() {
  name.fit(); hi.fit();
  const list = $('.skills');
  list.classList.add('measure');
  guideFlow.measure([[name.seat, .74], ...words.map((w, i) => i === words.length - 1 ? [noteSeat, .74] : [w, .5, true]), ...skillSeats.map(s => [s, .74])]);
  list.classList.remove('measure');
  guideAsk.measure(askSeats.map(s => [s, 1.25, 1.02]));
  guideHi.measure([[hi.seat, .74]]);
  guide.measure(links.map(a => [a.seat, .74]));
  guideWins.measure(shots.map(s => [s.seat, 1]));
  guideWork.measure(bands.map(b => [b.seat, .78]));
  const lip = parseFloat(getComputedStyle($('.band-title')).height);
  guideWork.lift((s, i) => i * lip + lip * .5 + s.s * 240 * .37);
  if (!calm) { const now = openBand; openBand = -2; slideBands.still = true; slideBands(now === -2 ? -1 : now); slideBands.still = false; }
}

/* contact: semicolons you drop, two balls and a stick each */
const pad = $('.pad'), ctx = pad.getContext('2d'), wipe = $('.wipe');
const shape = new Path2D(`M10 40a40 40 0 1 0 80 0a40 40 0 1 0-80 0Z${BODY}`), tints = ['--sun', '--paper', '--pen-pale', '--dark'].map(v => getComputedStyle(root).getPropertyValue(v));
const most = touch ? 26 : 44;
let heap = [], quiet = 0, running = false, seenPad = false, padW = 0, padH = 0;
const ball = (x, y, vx) => ({ x, y, px: x - vx, py: y });
function drop(x, y) {
  const s = gsap.utils.random(.3, .5) * (touch ? .62 : 1), a = gsap.utils.random(-1.2, 1.2), L = 55 * s, vx = gsap.utils.random(-2, 2);
  heap.push({ s, r: 41 * s, c: tints[heap.length % 4], a: ball(x + Math.sin(a) * L, y - Math.cos(a) * L, vx), b: ball(x - Math.sin(a) * L, y + Math.cos(a) * L, -vx) });
  if (heap.length > most) heap.shift();
  wipe.hidden = false;
  wake();
}
function step() {
  let moved = 0;
  const all = heap.flatMap(h => [[h.a, h.r, h], [h.b, h.r, h]]);
  for (const [q] of all) { const vx = (q.x - q.px) * .992, vy = (q.y - q.py) * .992; q.px = q.x; q.py = q.y; q.x += vx; q.y += vy + .42; }
  for (let k = 0; k < 5; k++) {
    for (const h of heap) {
      const dx = h.b.x - h.a.x, dy = h.b.y - h.a.y, d = Math.hypot(dx, dy) || 1, f = (d - 110 * h.s) / d / 2;
      h.a.x += dx * f; h.a.y += dy * f; h.b.x -= dx * f; h.b.y -= dy * f;
    }
    for (let i = 0; i < all.length; i++) for (let m = i + 1; m < all.length; m++) {
      const [q, r, h] = all[i], [w, r2, h2] = all[m];
      if (h === h2) continue;
      const dx = w.x - q.x, dy = w.y - q.y, R = r + r2;
      if (Math.abs(dx) > R || Math.abs(dy) > R) continue;
      const d = Math.hypot(dx, dy) || 1;
      if (d < R) { const f = (R - d) / d / 2; q.x -= dx * f; q.y -= dy * f; w.x += dx * f; w.y += dy * f; }
    }
    for (const [q, r] of all) {
      if (q.x < r) q.x = r; if (q.x > padW - r) q.x = padW - r;
      if (q.y > padH - r) { q.y = padH - r; q.px += (q.x - q.px) * .12; }
    }
  }
  for (const [q] of all) moved = Math.max(moved, Math.abs(q.x - q.px) + Math.abs(q.y - q.py));
  return moved;
}
function paint() {
  const r = Math.min(devicePixelRatio || 1, 2);
  ctx.setTransform(r, 0, 0, r, 0, 0);
  ctx.clearRect(0, 0, padW, padH);
  for (const h of heap) {
    const a = Math.atan2(h.b.x - h.a.x, h.b.y - h.a.y);
    ctx.save(); ctx.translate(h.a.x, h.a.y); ctx.rotate(-a); ctx.scale(h.s, h.s); ctx.translate(-50, -40);
    ctx.fillStyle = h.c; ctx.fill(shape); ctx.restore();
  }
}
let owed = 0;
const beat = (t, dt) => {
  owed = Math.min(owed + dt, 50);
  let m = 0;
  while (owed >= 16) { m = step(); owed -= 16; quiet = m < .5 ? quiet + 1 : 0; }
  paint();
  if (quiet > 40 || !seenPad) { running = false; gsap.ticker.remove(beat); }
};
const wake = () => { quiet = 0; if (!running && seenPad) { running = true; gsap.ticker.add(beat); } };
new ResizeObserver(() => {
  padW = pad.clientWidth; padH = pad.clientHeight;
  const r = Math.min(devicePixelRatio || 1, 2);
  pad.width = Math.round(padW * r); pad.height = Math.round(padH * r);
  paint(); wake();
}).observe(pad);
pad.addEventListener('click', e => { const r = pad.getBoundingClientRect(); drop(e.clientX - r.left, e.clientY - r.top); });
/* a passing pointer shoves the heap */
if (!touch) pad.addEventListener('pointermove', e => {
  const r = pad.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  let hit = false;
  for (const h of heap) for (const q of [h.a, h.b]) if (Math.hypot(q.x - x, q.y - y) < h.r + 16) { q.x += gsap.utils.clamp(-9, 9, e.movementX * .5); q.y += gsap.utils.clamp(-9, 4, e.movementY * .5); hit = true; }
  if (hit) wake();
});
wipe.onclick = () => { heap = []; wipe.hidden = true; paint(); };

/* wins: each snapshot lands when the semicolon reaches its name */
let topShot = -1;
function deal(now) {
  let wait = 0;
  shots.forEach((s, i) => {
    s.li.classList.toggle('on', i === now);
    s.f.classList.toggle('under', i < now);
    if (i <= now && i > topShot) gsap.to(s.f, { xPercent: s.x, yPercent: s.y, y: 0, rotation: s.tilt, duration: .6, delay: wait++ * .06, ease: 'bounce.out', overwrite: true });
    if (i > now && i <= topShot) gsap.to(s.f, { y: -innerHeight * 1.7, rotation: s.tilt * 5, duration: .5, ease: 'power2.in', overwrite: true });
  });
  if (now >= 0) $('b', rosette).textContent = now + 1;
  gsap.to(rosette, { scale: now < 0 ? 0 : 1, duration: .5, delay: topShot < 0 ? .4 : 0, ease: 'back.out(2)', overwrite: true });
  gsap.to('.frill', { rotation: now * 67.5, svgOrigin: '0 0', duration: .9, ease: 'back.out(1.6)', overwrite: true });
  topShot = now;
}

/* opening, once per visit */
let gate = null;
if (!calm) {
  let seen; try { seen = sessionStorage.getItem('opened'); sessionStorage.setItem('opened', '1'); } catch {}
  if (!seen) {
    gate = document.createElement('div');
    gate.className = 'gate';
    gate.setAttribute('aria-hidden', 'true');
    gate.innerHTML = '<div></div>';
    document.body.append(gate);
    setTimeout(() => gate?.remove(), 6000);  // never leave the page covered
  }
}

function motion() {
  if (calm) {
    guideFlow.go(0, true); guideHi.go(0, true);
    words.forEach(w => w.classList.add('lit'));
    return;
  }

  /* the introduction drops in, word by word */
  const line = $('.intro'), plain = line.textContent;
  line.innerHTML = '<i class="sr"></i><b aria-hidden="true" style="font-weight:inherit"></b>';
  line.firstChild.textContent = plain;
  plain.split(' ').forEach(w => { const o = document.createElement('span'), n = document.createElement('span'); n.textContent = w; o.append(n); line.lastChild.append(o, ' '); });

  let ready = false;
  const intro = gsap.timeline({ delay: gate ? 1.15 : .1 });
  if (gate) {
    const actor = hopper(gate), s = Math.min(innerWidth, innerHeight) * .42 / 240;
    actor.measure([[gate, 0]]);
    Object.assign(actor.stops[0], { x: innerWidth / 2, y: innerHeight * .6, s });
    actor.go(-1, true); actor.go(0);
    gsap.timeline({ onComplete: () => gate.remove() })
      .to(gate.firstChild, { yPercent: 104, rotation: 4, duration: .7, ease: 'power3.in' }, .85)
      .to(actor.el, { opacity: 1, duration: .01, onStart: () => actor.go(-1) }, .8);
  }
  intro.from('.halo circle', { y: -260, duration: .9, ease: 'bounce.out' }, .15)
    .from('.halo path', { y: -330, duration: .7, ease: 'bounce.out' }, 0)
    .from('.name span', { yPercent: 125, duration: .8, stagger: .045, ease: 'back.out(1.5)' }, .1)
    .from('.me img', { yPercent: 105, duration: 1, ease: 'back.out(1.05)' }, .3)
    .from('.intro span span', { yPercent: -110, duration: .5, stagger: .025, ease: 'back.out(1.6)' }, .7)
    .add(() => { ready = true; look(); }, 1.15);

  if (matchMedia('(hover:hover)').matches) {
    const drift = [['.me img', 10], ['.halo', -22]].map(([q, n]) => [gsap.quickTo(q, 'x', { duration: .9, ease: 'power3' }), n]);
    addEventListener('pointermove', e => drift.forEach(([to, n]) => to((e.clientX / innerWidth - .5) * n)));
  }
  guideFlow.el.classList.add('poke');
  guideFlow.el.addEventListener('click', () => guideFlow.again());

  /* leaving the hero: the figure ducks behind the name */
  gsap.to('.me', { yPercent: 42, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  shots.forEach(s => gsap.set(s.f, { y: () => -innerHeight * 1.7, rotation: s.tilt * 5 }));
  gsap.set(rosette, { scale: 0 });

  /* one look at the scroll position decides where each semicolon should be */
  const questions = $('.questions'), contact = $('.contact');
  let askTop = 0, hiTop = 0, flowEnd = 0;
  const learn = () => { askTop = questions.offsetTop; hiTop = contact.offsetTop; flowEnd = $('.flow').offsetHeight; };
  learn();
  ScrollTrigger.addEventListener('refresh', () => { learn(); look(); });
  const lastAbove = (stops, y) => { let n = -1; stops.forEach((s, i) => { if (s.y < y) n = i; }); return n; };
  let rained = false;
  function look() {
    if (!ready) return;
    const y = scrollY, h = innerHeight;
    if (y < flowEnd) guideFlow.go(y < h * .22 ? 0 : Math.max(0, lastAbove(guideFlow.stops, y + h * .62)));
    guideWork.go(partNow(work, bands.length, .35));
    guideWins.go(partNow(wins, WINS.length, .4));
    if (y + h > askTop && y < hiTop) guideAsk.go(lastAbove(guideAsk.stops, y + h * .66 - askTop));
    if (y + h > hiTop) guideHi.go(y + h > hiTop + guideHi.stops[0].y ? 0 : -1);
  }
  addEventListener('scroll', look, { passive: true });
  new IntersectionObserver(([e]) => {
    seenPad = e.isIntersecting;
    if (!seenPad) return;
    wake();
    if (!rained) { rained = true; for (let i = 0; i < (touch ? 10 : 18); i++) gsap.delayedCall(.25 + i * .13, () => drop(padW * gsap.utils.random(.12, .88), -30)); }
  }, { threshold: .35 }).observe(pad);

  /* keyboard: bring a focused band or win into view */
  const follow = (el, list) => list.forEach((b, i) => b.addEventListener('focus', () => { if (b.matches(':focus-visible')) goTo(partAt(el, list.length, i)); }));
  follow(work, bands);
  follow(wins, shots.map(s => s.b));
}

const fonts = document.fonts.load('900 100px Anybody').catch(() => {}).then(() => document.fonts.ready);
const patience = new Promise(r => setTimeout(r, 2000));  // a slow font server must not hold the page up
Promise.race([fonts, patience]).then(() => {
  layout();
  motion();
  ScrollTrigger.create({ trigger: '.contact', start: 'top 40px', end: 'max', onToggle: s => { onBlue = s.isActive; bar.classList.toggle('light', onBlue || menu.classList.contains('open')); } });
  /* top bar steps aside on the way down, returns on the way up */
  let lastY = scrollY;
  addEventListener('scroll', () => {
    if (Math.abs(scrollY - lastY) < 6) return;
    bar.classList.toggle('away', scrollY > lastY && scrollY > 120 && !menu.classList.contains('open'));
    lastY = scrollY;
  }, { passive: true });
  ScrollTrigger.addEventListener('refreshInit', layout);
  ScrollTrigger.refresh();
  fonts.then(() => ScrollTrigger.refresh());
});
}
