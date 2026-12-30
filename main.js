{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(pointer:coarse)').matches;
const root = document.documentElement, clamp = gsap.utils.clamp;
root.classList.toggle('calm', calm);

/* smooth scrolling on computers, the phone's own on phones */
let lenis = null;
if (!calm && !touch) {
  lenis = new Lenis({ lerp: .1 });
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const goTo = el => {
  const y = el === 0 ? 0 : el.getBoundingClientRect().top + scrollY;
  lenis ? lenis.scrollTo(y, { duration: 1.3, force: true }) : scrollTo({ top: y, behavior: calm ? 'auto' : 'smooth' });
};
const hold = on => { lenis?.[on ? 'stop' : 'start'](); root.classList.toggle('held', on); };

/* projects and wins */
const picture = p => p.image ? Object.assign(new Image(), { src: p.image, alt: '', width: 400, height: 500 })
  : Object.assign(document.createElement('div'), { innerHTML: `<svg class="art" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${p.art}</svg>` }).firstChild;
PROJECTS.forEach((p, i) => {
  const b = document.createElement('button');
  b.className = 'card build';
  b.innerHTML = '<span class="face" style="display:block"><span class="pic" style="display:block"></span><b class="t"></b><span class="k"></span></span>';
  $('.pic', b).append(picture(p));
  $('.t', b).textContent = p.title;
  $('.k', b).textContent = p.kind;
  b.onclick = () => openSheet(i);
  $('.cards').append(b);
});
const sizes = { wide: [1400, 710] };
WINS.forEach(w => {
  const li = document.createElement('li');
  li.className = w.wide ? 'shot build wide' : 'shot build';
  li.innerHTML = '<div class="face"><b class="t"></b><span class="k"></span></div>';
  const [width, height] = w.name.startsWith('Hack the') ? [1280, 904] : w.wide ? sizes.wide : [900, 720];
  $('.face', li).prepend(Object.assign(new Image(width, height), { decoding: 'async', src: w.image, alt: w.alt }));
  $('.t', li).textContent = w.name;
  $('.k', li).textContent = w.kind;
  $('.shots').append(li);
});

/* a rough draft of anything: same markup, redrawn by the stylesheet */
function draft(face) {
  const r = face.cloneNode(true);
  r.classList.add('rough');
  r.setAttribute('aria-hidden', 'true');
  r.inert = true;
  $$('[id]', r).forEach(e => e.removeAttribute('id'));
  $$('label', r).forEach(e => e.removeAttribute('for'));
  $$('textarea', r).forEach(e => e.placeholder = '');
  $$('img', r).forEach(img => {
    if (img.dataset.sketch) {  // a fresh image, so the photo never flashes where the sketch belongs
      const s = new Image(img.width, img.height);
      s.className = img.className; s.alt = ''; s.src = img.dataset.sketch;
      return img.replaceWith(s);
    }
    const box = document.createElement('div');
    box.className = 'hole';
    box.style.aspectRatio = `${img.width} / ${img.height}`;
    img.replaceWith(box);
  });
  face.before(r);
  return r;
}

/* the line that turns one into the other */
let finished = true;
const units = calm ? [] : $$('.build').map(el => {
  const face = $('.face', el), seam = document.createElement('i');
  draft(face);
  seam.className = 'seam';
  el.append(seam);
  return { el, face, seam, p: 0, was: -1, top: 0, h: 0, w: 0, x: 0 };
});
const hero = units.find(u => u.el.matches('.hero')), grip = $('.grip');
const measure = () => {
  for (const u of units) { const r = u.el.getBoundingClientRect(); u.top = r.top + scrollY; u.h = r.height; u.w = r.width; u.x = r.left; u.was = -1; }
};
function show(u) {
  if (Math.abs(u.p - u.was) < .0004) return;
  u.was = u.p;
  u.face.style.clipPath = u.p > .9995 ? 'none' : `inset(0 ${(100 - u.p * 100).toFixed(2)}% 0 0)`;
  const on = u.p > .002 && u.p < .998, move = `translateX(${(u.p * u.w).toFixed(1)}px)`;
  u.seam.style.visibility = on ? 'visible' : 'hidden';
  u.seam.style.transform = move;
  if (u === hero) {
    grip.style.visibility = 'visible';
    grip.style.transform = `translateX(${clamp(40, u.w - 40, u.p * u.w).toFixed(1)}px)`;
    grip.setAttribute('aria-valuenow', Math.round(u.p * 100));
    grip.setAttribute('aria-valuetext', `${Math.round(u.p * 100)}% ready`);
  }
}
/* where the line rests on the first screen: down the middle of the face */
const rest = () => { const m = $('.me', hero.face).getBoundingClientRect(); return (m.left + m.width * .47) / innerWidth; };
let own = 0, dragging = false, opening = true;
function frame() {
  const y = scrollY, h = innerHeight;
  for (const u of units) {
    if (u.top > y + h * 1.3 || u.top + u.h < y - h * .3) { if (u.was < 0) { u.p = u.top > y ? 0 : 1; show(u); } continue; }
    let t;
    if (u === hero) {
      if (opening) { show(u); continue; }
      t = own + (1 - own) * clamp(0, 1, (y - h * .06) / (h * .45));
    } else t = clamp(0, 1, (y + h * .9 - u.top - u.x / innerWidth * h * .12) / (Math.min(u.h, h) * .5 + h * .16));
    if (!finished) t = 0;
    u.p += (t - u.p) * (dragging && u === hero ? .45 : .13);
    if (Math.abs(t - u.p) < .0008) u.p = t;
    show(u);
  }
}

if (!calm) {
  /* dragging the line */
  const pull = e => { own = clamp(0, 1, e.clientX / innerWidth); };
  const ready = () => { if (!finished) setMode(true); };
  grip.addEventListener('pointerdown', e => { ready(); dragging = true; opening = false; grip.setPointerCapture(e.pointerId); pull(e); });
  grip.addEventListener('pointermove', e => { if (dragging) pull(e); });
  for (const n of ['pointerup', 'pointercancel']) grip.addEventListener(n, () => dragging = false);
  grip.addEventListener('keydown', e => {
    const d = { ArrowLeft: -.05, ArrowDown: -.05, ArrowRight: .05, ArrowUp: .05, Home: -1, End: 1 }[e.key];
    if (d) { e.preventDefault(); ready(); own = clamp(0, 1, own + d); }
  });
}

/* the switch: put the whole site back to a draft */
const mode = $('.mode');
function setMode(on) { finished = on; mode.setAttribute('aria-checked', on); root.classList.toggle('draft', !on); if (on && !own) own = rest(); }
mode.onclick = () => { opening = false; setMode(!finished); };

/* project sheet */
const sheet = $('.sheet');
let current = 0;
function fill(i) {
  current = (i + PROJECTS.length) % PROJECTS.length;
  const p = PROJECTS[current], link = $('.sheet-link'), art = picture(p), wrap = $('.sheet-art');
  wrap.replaceChildren(art);
  $('#sheet-h').textContent = p.title;
  $('.sheet-kind').textContent = p.kind;
  $('.sheet-about').textContent = p.about;
  $('.sheet-stack').textContent = p.stack.join(', ');
  link.textContent = p.linkText;
  sheet.scrollTop = 0;
  link.hidden = !p.link;
  link.style.display = p.link ? '' : 'none';
  if (p.link) link.href = p.link;
  if (!calm && !p.image) {
    const under = document.createElement('div');
    under.className = 'rough';
    under.append(art.cloneNode(true));
    $('svg', under).style.cssText = 'width:100%;height:100%';
    wrap.prepend(under);
    art.style.position = 'relative';
    gsap.fromTo(art, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: .9, delay: .25, ease: 'power3.inOut' });
  }
}
function openSheet(i) {
  fill(i); sheet.showModal(); sheet.scrollTop = 0; hold(true);
  if (!calm) gsap.fromTo(sheet, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: .5, ease: 'power3.inOut', clearProps: 'clipPath' });
}
sheet.setAttribute('data-lenis-prevent', '');
sheet.addEventListener('close', () => hold(false));
sheet.addEventListener('click', e => { const go = e.target.dataset.go; if (e.target === sheet || go === '0') sheet.close(); else if (go) fill(current + +go); });
sheet.addEventListener('keydown', e => { if (e.key === 'ArrowRight') fill(current + 1); if (e.key === 'ArrowLeft') fill(current - 1); });

/* menu */
const menu = $('.menu'), menuBtn = $('.menu-btn'), bar = $('.bar'), links = $$('.menu-links a');
const tick = () => $$('.clock').forEach(c => c.textContent = new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date()));
if (!calm) draft($('.face', menu));
setInterval(tick, 20000); tick();
function setMenu(open) {
  menu.classList.toggle('open', open);
  menu.inert = !open;
  bar.classList.remove('away');
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.textContent = open ? 'Close' : 'Menu';
  hold(open);
  if (!open) return;
  const now = [...links].reverse().find(a => $(a.hash === '#top' ? '.hero' : a.hash).getBoundingClientRect().top <= innerHeight / 2);
  links.forEach(a => a === now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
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
let lastY = scrollY;
addEventListener('scroll', () => {
  if (Math.abs(scrollY - lastY) < 6) return;
  bar.classList.toggle('away', scrollY > lastY && scrollY > 120 && !menu.classList.contains('open'));
  lastY = scrollY;
}, { passive: true });

/* a rough idea, typed on one side and finished on the other */
const idea = $('#idea'), out = $('.contact .face:not(.rough) .try-out p'), send = $('.contact .face:not(.rough) .send');
const tidy = t => { t = t.trim().replace(/\s+/g, ' ').replace(/\bi\b/g, 'I'); return t && t[0].toUpperCase() + t.slice(1) + (/[.!?]$/.test(t) ? '' : '.'); };
const dress = () => {
  const t = tidy(idea.value), n = (t || tidy(idea.placeholder)).length;
  out.textContent = t || tidy(idea.placeholder);
  out.style.fontSize = n > 90 ? '.62em' : '';
  out.style.fontSize = n > 90 ? 'clamp(24px,3.2vw,58px)' : n > 48 ? 'clamp(28px,4.2vw,76px)' : '';
  send.href = 'mailto:venkatnarayananns@gmail.com' + (t ? `?subject=${encodeURIComponent('A rough idea')}&body=${encodeURIComponent(idea.value.trim())}` : '');
};
idea.addEventListener('input', dress);
dress();

/* copy the email address */
const copy = $('.contact .face:not(.rough) .copy'), mail = $('.contact .face:not(.rough) .mail');
copy.onclick = async () => {
  try { await navigator.clipboard.writeText(mail.textContent); copy.textContent = 'Copied'; }
  catch { getSelection().selectAllChildren(mail); copy.textContent = 'Selected, now press Ctrl+C'; }
  setTimeout(() => copy.textContent = 'Copy', 2500);
};

/* start: the page arrives as a draft, then gets built */
if (!calm) {
  measure();
  gsap.ticker.add(frame);
  new ResizeObserver(() => { measure(); if (!opening && !dragging && own) own = own > .97 || own < .03 ? own : rest(); }).observe(document.body);
  const faces = $$('.me').map(i => i.decode().catch(() => {}));
  Promise.race([Promise.all([document.fonts.ready, ...faces]), new Promise(r => setTimeout(r, 2500))]).then(() => {
    measure();
    own = rest();
    if (!opening) return;
    gsap.timeline({ onComplete: () => opening = false })
      .to(hero, { p: 1, duration: 1.3, delay: .5, ease: 'power2.inOut' })
      .to(hero, { p: () => own, duration: .9, ease: 'back.out(1.3)' });
  });
}
}
