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

/* smooth curve through points */
const curve = p => p.reduce((d, [x, y], i) => {
  if (!i) return `M${x} ${y}`;
  const a = p[i - 2] || p[i - 1], b = p[i - 1], c = p[i + 1] || p[i];
  return d + `C${b[0] + (x - a[0]) / 6} ${b[1] + (y - a[1]) / 6} ${x - (c[0] - b[0]) / 6} ${y - (c[1] - b[1]) / 6} ${x} ${y}`;
}, '');

/* big words: fill the width, and stretch towards the pointer */
const setWidth = s => s.style.setProperty('--w', gsap.utils.clamp(50, 150, s.w + s.pull));
function stretchy(el) {
  const text = el.textContent;
  el.innerHTML = '';
  const letters = [...text].map(c => {
    const s = document.createElement('span');
    s.setAttribute('aria-hidden', 'true');
    s.textContent = c === ' ' ? '\u00a0' : c;
    s.w = 100;   // width set by arrival and scroll
    s.pull = 0;  // extra width from the pointer
    el.append(s);
    return s;
  });
  const fit = () => {
    letters.forEach(s => s.style.setProperty('--w', 100));
    el.style.fontSize = '100px';
    const z = letters.at(-1), w = z.offsetLeft + z.offsetWidth - letters[0].offsetLeft;  // true width, even mid-animation
    el.style.fontSize = Math.min(100 * (el.clientWidth * .965) / w, innerHeight * .62) + 'px';
    letters.forEach(setWidth);
  };
  const spread = x => {
    const g = letters.map(s => {
      if (x == null) return 0;
      const r = s.getBoundingClientRect();
      return Math.exp(-(((r.left + r.width / 2 - x) / (innerWidth * .15)) ** 2));
    });
    const mean = g.reduce((a, b) => a + b, 0) / g.length;
    letters.forEach((s, i) => gsap.to(s, { pull: 85 * (g[i] - mean), duration: .7, ease: 'power3.out', overwrite: 'auto', onUpdate: () => setWidth(s) }));
  };
  if (!calm && matchMedia('(hover:hover)').matches) {
    el.addEventListener('pointermove', e => spread(e.clientX));
    el.addEventListener('pointerleave', () => spread(null));
  }
  return { letters, fit };
}
const name = stretchy($('.name')), hi = stretchy($('.hi'));

/* projects on the washing line */
const track = $('.track');
const picture = p => p.image ? Object.assign(new Image(), { src: p.image, alt: '' })
  : Object.assign(document.createElement('div'), { innerHTML: `<svg class="art" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${p.art}</svg>` }).firstChild;
const prints = PROJECTS.map((p, i) => {
  const b = document.createElement('button');
  b.className = 'print';
  b.innerHTML = '<svg class="peg" viewBox="0 0 18 52" aria-hidden="true"><path d="M2 4Q2 0 6 0h6q4 0 4 4v44q0 4-4 4h-1V30H7v22H6q-4 0-4-4Z" fill="var(--sun)"/><path d="M1 20h16" stroke="var(--dark)" stroke-width="4"/></svg><b></b><i></i>';
  $('b', b).before(picture(p));
  $('b', b).textContent = p.title;
  $('i', b).textContent = p.kind;
  b.onclick = () => openSheet(i);
  track.append(b);
  return b;
});

/* wins: names on one side, a pile of snapshots on the other */
const wins = $('.wins'), pile = $('.pile'), rosette = $('.rosette');
const shots = WINS.map((w, i) => {
  const li = document.createElement('li'), b = document.createElement('button'), f = document.createElement('div');
  b.innerHTML = '<b></b><i class="sr"></i><svg viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true"><path d="M3 9C60 3 110 4 160 7S250 11 297 4"/></svg>';
  $('b', b).textContent = w.name;
  $('i', b).textContent = ' ' + w.kind;
  b.onclick = () => { if (!calm) goTo(winAt(i)); };
  li.append(b);
  $('.wins-list').append(li);
  f.className = w.wide ? 'shot wide' : 'shot';
  if (w.image) f.append(Object.assign(new Image(), { decoding: 'async', src: w.image, alt: w.alt, width: 900, height: 720 }));
  else f.innerHTML = `<svg viewBox="0 0 500 400" aria-hidden="true">${w.art}</svg>`;
  f.append(Object.assign(document.createElement('p'), { textContent: w.kind, ariaHidden: 'true' }));
  pile.insertBefore(f, rosette);
  return { li, b, f, tilt: [-5, 4, -2.5, 5.5, -4, 2.5][i % 6], x: [-3, 3, -1, 4, -4, 1][i % 6], y: w.wide ? -50 : [2, -3, 3, -1, -4, 1][i % 6] };
});
/* the scroll position that shows win i */
const winAt = i => wins.getBoundingClientRect().top + scrollY + (i + .5) / WINS.length * (wins.offsetHeight - innerHeight);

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
  if (!calm) gsap.fromTo('.sheet-art > *', { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: .8, ease: 'power4.inOut' });
}
function openSheet(i) { fill(i); sheet.showModal(); sheet.scrollTop = 0; hold(true); }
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
  if (!calm) gsap.fromTo(note, { clipPath: 'inset(-20% 100% -20% -5%)' }, { clipPath: 'inset(-20% -5% -20% -5%)', duration: .5, ease: 'power1.inOut', overwrite: true });
};
links.forEach(a => {
  for (const n of ['pointerenter', 'focus']) a.addEventListener(n, () => say(a.dataset.note));
  for (const n of ['pointerleave', 'blur']) a.addEventListener(n, () => say(rest));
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
    const mid = innerHeight / 2, now = [...links].reverse().find(a => { const r = $(a.hash === '#top' ? '.hero' : a.hash).getBoundingClientRect(); return r.top <= mid && r.bottom > mid; }) || links.find(a => a.hash === '#work' && ScrollTrigger.getById('work')?.isActive);
    links.forEach(a => a === now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    note.textContent = rest = (now || links[0]).dataset.note;
    tick();
  }
  if (open && !calm) gsap.from('.menu-me img', { yPercent: 100, duration: 1, delay: .25, ease: 'power4.out' });
  if (open && !calm) gsap.fromTo('.click path', { strokeDasharray: 50, strokeDashoffset: 50, opacity: 0 }, { strokeDashoffset: 0, opacity: 1, duration: .3, delay: 1.1, stagger: .06, overwrite: true });
  if (open && !calm) gsap.from('.menu-links a', { yPercent: 60, opacity: 0, duration: .8, stagger: .06, delay: .2, ease: 'power3.out', clearProps: 'transform,opacity' });
}
menuBtn.onclick = () => setMenu(!menu.classList.contains('open'));
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  const id = a.getAttribute('href'), target = $(id);
  if (menu.classList.contains('open')) setMenu(false);
  const pinned = id === '#work' && ScrollTrigger.getById('work');
  goTo(id === '#top' ? 0 : pinned ? pinned.start : target);
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
}));

/* the line the pen draws */
const flow = $('.flow'), linePath = $('.line path'), pen = $('.pen');
let table = [], total = 0, spots = [], flowH = 0, penH = 60, lastTop = null;
function drawLine() {
  const W = flow.clientWidth, small = W <= 760;
  const at = (s, fx, fy) => { const e = $(s); return [W * fx, e.offsetTop + e.offsetHeight * fy]; };
  linePath.setAttribute('d', curve(small ? [
    at('.hero', .5, .99), at('.note', .8, .06), at('.note', .9, .11), at('.note', .8, .145), at('.note', .72, .1), at('.note', .84, .07), at('.note', .97, .2),
    at('.note', .975, .5), at('.note', .9, .84), at('.note', .3, .9), at('.note', .06, .95), at('.about', .3, .015), at('.about', .9, .03), at('.about', .965, .2), at('.about', .955, .5), at('.about', .965, .8), at('.about', .6, .94), at('.about', -.1, .97)
  ] : [
    at('.hero', .5, .99), at('.note', .56, .06), at('.note', .8, .09), at('.note', .885, .17), at('.note', .81, .23), at('.note', .76, .16), at('.note', .86, .11), at('.note', .9, .26),
    at('.note', .895, .5), at('.note', .86, .78), at('.note', .55, .87), at('.note', .12, .85), at('.note', .05, .93), at('.about', .2, .03), at('.about', .4, .1),
    at('.about', .425, .3), at('.about', .405, .5), at('.about', .43, .72), at('.about', .37, .84), at('.about', .28, .86), at('.about', .27, .81), at('.about', .35, .79), at('.about', .38, .88), at('.about', .2, .955), at('.about', -.06, .97)
  ]));
  total = linePath.getTotalLength();
  table = []; spots = []; flowH = flow.offsetHeight; penH = pen.clientHeight || 60; lastTop = null;
  let deepest = -1e9;
  for (let i = 0; i <= 500; i++) {
    const at = linePath.getPointAtLength(total * i / 500);
    spots.push([at.x, at.y]);
    deepest = Math.max(deepest, at.y);
    table.push(deepest);
  }
  linePath.style.strokeDasharray = `${total} ${total}`;
}
let drawn = 0;
function movePen() {
  if (calm || !total) return;
  const top = -scrollY;  // the flow starts at the top of the page
  if (top < -flowH - 200) return;
  const y = innerHeight * .64 - top;
  let i = table.findIndex(v => v > y);
  if (i < 0) i = 500;
  const want = top > -2 ? 0 : total * i / 500;
  if (top === lastTop && drawn === want) return;  // nothing moved
  lastTop = top;
  drawn += (want - drawn) * .12;
  if (Math.abs(want - drawn) < .3) drawn = want;
  linePath.style.strokeDashoffset = total - drawn;
  const f = drawn / total * 500, j = Math.min(499, Math.floor(f)), k = f - j, h = penH;
  const p = { x: spots[j][0] + (spots[j + 1][0] - spots[j][0]) * k, y: spots[j][1] + (spots[j + 1][1] - spots[j][1]) * k };
  const show = drawn > 4 && drawn < total - 40;
  pen.style.visibility = show ? 'visible' : 'hidden';
  linePath.style.visibility = drawn > 4 ? 'visible' : 'hidden';
  pen.style.transform = `translate(${p.x}px,${p.y - h}px) rotate(${gsap.utils.clamp(-22, 22, (want - drawn) * .05)}deg)`;
}
function drawRope() {
  const pts = [[-60, innerHeight * .2]];
  const y = prints[0].offsetTop - 2, head = $('.work-head').offsetWidth;
  pts.push([head * .5, y - 26]);
  prints.forEach((b, i) => {
    const x = b.offsetLeft + b.offsetWidth / 2, n = prints[i + 1];
    pts.push([x, y]);
    if (n) pts.push([(b.offsetLeft + b.offsetWidth + n.offsetLeft) / 2, y - 20]);
  });
  pts.push([track.offsetWidth + 80, y - 60]);
  $('.rope path').setAttribute('d', curve(pts));
}
const layout = () => { name.fit(); hi.fit(); drawLine(); drawRope(); };

/* drawing pad: strokes are kept as fractions so they survive a resize */
const pad = $('.pad'), ctx = pad.getContext('2d'), wipe = $('.wipe');
let strokes = [], stroke = null;
function paint() {
  const r = Math.min(devicePixelRatio || 1, 2), w = pad.clientWidth, h = pad.clientHeight;
  if (pad.width !== Math.round(w * r) || pad.height !== Math.round(h * r)) { pad.width = Math.round(w * r); pad.height = Math.round(h * r); }
  ctx.setTransform(r, 0, 0, r, 0, 0);
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = getComputedStyle(root).getPropertyValue('--paper'); ctx.lineWidth = 6; ctx.lineCap = ctx.lineJoin = 'round';
  for (const s of strokes) {
    ctx.beginPath();
    s.forEach(([x, y], i) => i ? ctx.lineTo(x * w, y * h) : ctx.moveTo(x * w, y * h));
    if (s.length === 1) ctx.lineTo(s[0][0] * w + .1, s[0][1] * h);
    ctx.stroke();
  }
  wipe.hidden = !strokes.length;
}
const spot = e => { const r = pad.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
pad.addEventListener('pointerdown', e => { pad.setPointerCapture(e.pointerId); stroke = [spot(e)]; strokes.push(stroke); paint(); });
pad.addEventListener('pointermove', e => { if (stroke) { stroke.push(spot(e)); paint(); } });
pad.addEventListener('pointerup', () => stroke = null);
pad.addEventListener('pointercancel', () => { if (stroke) { strokes = strokes.filter(s => s !== stroke); stroke = null; paint(); } });  // the swipe was a scroll, not a drawing
wipe.onclick = () => { strokes = []; paint(); };
new ResizeObserver(paint).observe(pad);

/* opening braces, once per visit */
let gate = null;
if (!calm) {
  let seen; try { seen = sessionStorage.getItem('opened'); sessionStorage.setItem('opened', '1'); } catch {}
  if (!seen) {
    gate = document.createElement('div');
    gate.className = 'gate';
    gate.setAttribute('aria-hidden', 'true');
    gate.innerHTML = '<div><svg viewBox="-20 0 72 180"><path d="M44 6C14 3 10 18 12 44S16 80-14 88C16 96 14 106 12 132S14 173 44 170"/></svg></div><div><svg viewBox="-52 0 72 180"><path d="M-44 6C-14 3-10 18-12 44S-16 80 14 88C-16 96-14 106-12 132S-14 173-44 170"/></svg></div>';
    document.body.append(gate);
    setTimeout(() => gate?.remove(), 6000);  // never leave the page covered
  }
}

function motion() {
  if (calm) return;

  /* the introduction types itself; screen readers get the plain sentence */
  const line = $('.intro'), plain = line.textContent;
  line.innerHTML = '<span class="sr"></span><span aria-hidden="true"></span>';
  line.firstChild.textContent = plain;
  const keys = plain.split(/(\s+)/).flatMap(word => {
    const w = document.createElement('span');
    w.style.whiteSpace = word.trim() ? 'nowrap' : '';
    line.lastChild.append(w);
    return [...word].map(ch => { const c = document.createElement('span'); c.className = 'c'; c.textContent = ch; w.append(c); return c; });
  });
  const typeIntro = () => gsap.to({ n: 0 }, { n: keys.length, duration: keys.length * .032, ease: 'none', onUpdate() {
    const n = Math.round(this.targets()[0].n);
    keys.forEach((c, i) => { c.classList.toggle('on', i < n); c.classList.toggle('at', i === n - 1); });
  } });

  /* arrival */
  const lines = $$('.me .ln');
  lines.forEach(l => { const n = l.getTotalLength(); gsap.set(l, { strokeDasharray: n, strokeDashoffset: n }); });
  if (gate) {
    const p = $$('path', gate), n = p[0].getTotalLength();
    gsap.timeline({ onComplete: () => gate.remove() })
      .fromTo(p, { strokeDasharray: n, strokeDashoffset: n }, { strokeDashoffset: 0, duration: .65, ease: 'power2.inOut' })
      .to(gate.children[0], { xPercent: -101, duration: .9, ease: 'power4.inOut' }, .7)
      .to(gate.children[1], { xPercent: 101, duration: .9, ease: 'power4.inOut' }, .7);
  }
  const intro = gsap.timeline({ delay: gate ? 1 : 0, defaults: { ease: 'power3.out' } });
  intro.from('.name span', { yPercent: 115, duration: 1.1, stagger: .05, ease: 'power4.out' })
    .add(touch ? gsap.from('.name', { scaleX: .6, duration: 1.3, ease: 'elastic.out(1,.6)' })
      : gsap.fromTo(name.letters, { w: 50 }, { w: 100, duration: 1.3, stagger: .05, ease: 'elastic.out(1,.6)', onUpdate: () => name.letters.forEach(setWidth) }), .15)
    .from('.me img', { yPercent: 105, duration: 1.3, ease: 'power4.out' }, .35)
    .to(lines, { strokeDashoffset: 0, duration: 1, stagger: .14, ease: 'power2.inOut' }, 1.1)
    .add(typeIntro, .9);

  /* photo and doodles drift apart slightly with the pointer */
  const me = $('.me');
  if (matchMedia('(hover:hover)').matches) {
    const drift = [['.me img', 12], ['.doodles', -16]].map(([q, n]) => [gsap.quickTo(q, 'x', { duration: .9, ease: 'power3' }), n]);
    addEventListener('pointermove', e => drift.forEach(([to, n]) => to((e.clientX / innerWidth - .5) * n)));
  }

  /* leaving the hero: the figure ducks behind the name */
  gsap.to(me, { yPercent: 42, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  /* handwriting */
  const write = gsap.timeline({ scrollTrigger: { trigger: '.note p', start: 'top 82%', end: 'bottom 62%', scrub: .6 } });
  $$('.note span').forEach(s => write.fromTo(s, { clipPath: 'inset(-20% 100% -20% 0)' }, { clipPath: 'inset(-20% 0% -20% 0)', ease: 'none' }));

  /* skills breathe out as they pass the middle */
  const items = $$('.skills li');
  ScrollTrigger.create({ trigger: '.skills', start: 'top bottom', end: 'bottom top', onUpdate: () => {
    const reads = items.map(l => { const r = l.getBoundingClientRect(); return (r.top + r.height / 2) / innerHeight - .5; });
    items.forEach((l, i) => {
      const n = Math.round(Math.exp(-((reads[i] / .17) ** 2)) * 100) / 100;
      if (n === l.was) return;
      l.was = n;
      if (touch) { l.style.transform = `scaleX(${.55 + .6 * n})`; l.style.setProperty('--n', n * 100 + '%'); return; }
      l.style.setProperty('--w', 50 + 72 * n);
      l.style.setProperty('--n', n * 100 + '%');
    });
  } });

  /* washing line: sideways travel, prints swing with speed */
  let live = false, last = 0;
  const far = () => Math.max(0, track.scrollWidth - innerWidth);
  const slide = gsap.to(track, { x: () => -far(), ease: 'none', scrollTrigger: { id: 'work', trigger: '.work', start: 'top top', end: () => '+=' + far(), pin: true, anticipatePin: 1, scrub: true, invalidateOnRefresh: true, onToggle: s => live = s.isActive } });

  const swing = prints.map((b, i) => ({ b, a: 0, v: 0, k: .02 + (i % 3) * .004 }));
  gsap.ticker.add(() => {
    const x = gsap.getProperty(track, 'x'), dx = x - last;
    last = x;
    if (!live && swing.every(s => Math.abs(s.a) + Math.abs(s.v) < .02)) return;
    for (const s of swing) {
      s.v += -s.k * s.a - gsap.utils.clamp(-60, 60, dx) * .016;
      s.v *= .95;
      s.a = gsap.utils.clamp(-24, 24, s.a + s.v);
      s.b.style.transform = `rotate(${s.a}deg)`;
    }
  });
  /* keyboard: bring a focused print into view */
  prints.forEach(b => b.addEventListener('focus', () => {
    if (!b.matches(':focus-visible')) return;
    $('.work').scrollLeft = 0;
    const st = slide.scrollTrigger, want = b.offsetLeft + b.offsetWidth / 2 - innerWidth / 2;
    goTo(st.start + gsap.utils.clamp(0, far(), want));
  }));

  /* wins: each snapshot lands as its name comes up */
  let top = -1;
  shots.forEach(s => gsap.set(s.f, { y: () => innerHeight, rotation: s.tilt * 5 }));
  gsap.set(rosette, { scale: 0 });
  const deal = () => {
    const r = wins.getBoundingClientRect(), n = WINS.length;
    const now = r.top > innerHeight * .45 ? -1 : gsap.utils.clamp(0, n - 1, Math.floor(-r.top / (r.height - innerHeight) * n));
    if (now === top) return;
    let wait = 0;
    shots.forEach((s, i) => {
      s.li.classList.toggle('on', i === now);
      s.f.classList.toggle('under', i < now);
      if (i <= now && i > top) gsap.to(s.f, { xPercent: s.x, yPercent: s.y, y: 0, rotation: s.tilt, duration: .85, delay: wait++ * .07, ease: 'back.out(1.1)', overwrite: true });
      if (i > now && i <= top) gsap.to(s.f, { y: innerHeight, rotation: s.tilt * 5, duration: .6, ease: 'power2.in', overwrite: true });
    });
    if (now >= 0) $('b', rosette).textContent = now + 1;
    gsap.to(rosette, { scale: now < 0 ? 0 : 1, duration: .5, delay: top < 0 ? .5 : 0, ease: 'back.out(2)', overwrite: true });
    gsap.to('.frill', { rotation: now * 67.5, svgOrigin: '0 0', duration: .9, ease: 'back.out(1.6)', overwrite: true });
    top = now;
  };
  ScrollTrigger.create({ trigger: wins, start: 'top bottom', end: 'bottom top', onUpdate: deal, onRefresh: deal, onToggle: deal });
  shots.forEach((s, i) => s.b.addEventListener('focus', () => { if (s.b.matches(':focus-visible')) goTo(winAt(i)); }));

  /* "Open" tag */
  if (matchMedia('(hover:hover)').matches) {
    const tag = $('.tag'), tx = gsap.quickTo(tag, 'x', { duration: .35, ease: 'power3' }), ty = gsap.quickTo(tag, 'y', { duration: .35, ease: 'power3' });
    $('.work').addEventListener('pointermove', e => { tx(e.clientX); ty(e.clientY); tag.classList.toggle('on', !!e.target.closest('.print')); });
    $('.work').addEventListener('pointerleave', () => tag.classList.remove('on'));
    $('.work').addEventListener('click', () => tag.classList.remove('on'));
  }

  const arrive = { ease: 'none', scrollTrigger: { trigger: '.contact', start: 'top 60%', end: 'bottom bottom', scrub: .5 } };
  if (touch) gsap.fromTo('.hi', { scaleX: .5 }, { scaleX: 1, ...arrive });
  else gsap.fromTo(hi.letters, { w: 50 }, { w: 100, stagger: .04, onUpdate: () => hi.letters.forEach(setWidth), ...arrive });

  gsap.ticker.add(movePen);
}

document.fonts.load('900 100px Anybody').catch(() => {}).then(() => document.fonts.ready).then(() => {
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
});
}
