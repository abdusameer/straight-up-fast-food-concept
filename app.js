/* Straight Up Fast Food · website concept (unofficial, Lumera Creative)
   Menu data follows the printed menu graphic on straightupfastfood.com (Oct 2024). */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const money = n => '$' + (Math.round(n * 100) / 100).toFixed(n % 1 ? 2 : 0);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- MENU ---------- */
  // Ingredient cutouts (img/i/*.webp). Labels as they read on the printed menu.
  const ICON = {
    spinach: 'Spinach', kale: 'Kale', celery: 'Celery', cucumber: 'Cucumber', apple: 'Apple', greenapple: 'Green apple',
    banana: 'Banana', pineapple: 'Pineapple', mango: 'Mango', orange: 'Orange', strawberry: 'Strawberry', blueberry: 'Blueberry',
    blackberry: 'Blackberry', acai: 'Açaí', cacao: 'Cacao', dates: 'Dates', almondbutter: 'Almond butter', almond: 'Almond milk',
    oat: 'Oat', coconut: 'Coconut', rice: 'Rice milk', granola: 'Granola', coldbrew: 'Cold brew', vanilla: 'Vanilla',
    cinnamon: 'Cinnamon', spirulina: 'Spirulina', protein: 'Plant protein', bluemajik: 'Blue Majik', dragonfruit: 'Dragonfruit',
    seamoss: 'Sea moss', goji: 'Goji berries', ginger: 'Ginger', lemon: 'Lemon', lime: 'Lime', carrot: 'Carrot', mint: 'Mint', beet: 'Beet'
  };
  const icon = (id, cls = 'ico') => `<img class="${cls}" src="img/i/${id}.webp" alt="" width="96" height="96" loading="lazy" decoding="async">`;
  const RECIPE = {
    'crenshaw-blvd': ['cacao', 'granola', 'banana', 'dates', 'almondbutter', 'almond', 'coldbrew'],
    'arlington-ave': ['spinach', 'kale', 'apple', 'banana', 'celery', 'pineapple'],
    'st-andrews': ['spinach', 'kale', 'cacao', 'almondbutter', 'spirulina', 'dates', 'protein'],
    'western-ave': ['spinach', 'spirulina', 'apple', 'banana', 'almond'],
    'denker-blvd': ['blackberry', 'strawberry', 'blueberry', 'banana', 'almond'],
    'normandie-ave': ['spinach', 'celery', 'apple', 'banana', 'almond'],
    'vermont-ave': ['kale', 'apple', 'pineapple', 'granola', 'banana'],
    'hoover-street': ['blueberry', 'granola', 'kale', 'banana', 'almondbutter', 'protein', 'almond'],
    'figueroa-street': ['apple', 'acai', 'banana', 'blueberry', 'strawberry'],
    'main-street': ['strawberry', 'mango', 'banana', 'protein', 'almond'],
    'broadway': ['orange', 'banana', 'pineapple', 'mango'],
    'pico-blvd': ['cacao', 'granola', 'banana', 'vanilla', 'cinnamon', 'dates', 'rice'],
    'washington-blvd': ['acai', 'blueberry', 'strawberry', 'banana', 'almond'],
    'adams-blvd': ['strawberry', 'banana', 'apple', 'granola', 'almond'],
    'jefferson-blvd': ['blackberry', 'acai', 'apple', 'strawberry', 'banana'],
    'slauson-ave': ['blueberry', 'granola', 'spinach', 'banana', 'almondbutter', 'bluemajik', 'almond'],
    'acai-bowl': ['banana', 'acai', 'strawberry', 'blueberry'],
    'dragonfruit-bowl': ['banana', 'dragonfruit', 'strawberry', 'blueberry'],
    'crenshaw-bowl': ['banana', 'acai', 'cacao', 'dates', 'granola', 'coldbrew', 'almond'],
    'pico-bowl': ['banana', 'acai', 'cinnamon', 'vanilla', 'granola', 'dates', 'cacao', 'rice']
  };
  const BOWL_TOP = ['granola', 'strawberry', 'blueberry', 'banana', 'coconut'];
  const ADDONS = [['seamoss', 'Sea moss'], ['goji', 'Goji berries'], ['protein', 'Plant protein'], ['almondbutter', 'Almond butter'],
    ['granola', 'Granola'], ['spirulina', 'Spirulina'], ['bluemajik', 'Blue Majik'], ['dates', 'Dates']];
  const BASE_ICON = { Almond: 'almond', Oat: 'oat', Coconut: 'coconut', Rice: 'rice' };
  // a row of labeled ingredient tokens
  const tokens = ids => ids.map(id => `<li class="tok">${icon(id)}<span>${esc(ICON[id])}</span></li>`).join('');
  // a compact overlapping strip for cards
  const strip = (ids, max = 5) => `<span class="strip" aria-hidden="true">${ids.slice(0, max).map(id => icon(id, 'strip-i')).join('')}${ids.length > max ? `<span class="strip-more">+${ids.length - max}</span>` : ''}</span>`;

  // axis: v = runs north–south (x position), h = runs east–west (y position)
  const SMOOTHIES = [
    { id: 'crenshaw-blvd', name: 'Crenshaw Blvd', g: 'sweet', axis: 'v', at: 205, c: '#a6724b', ing: 'Cacao powder, granola, banana, dates, almond butter, almond milk, cold brew' },
    { id: 'arlington-ave', name: 'Arlington Ave', g: 'green', axis: 'v', at: 280, c: '#6a800f', ing: 'Spinach, kale, apple, banana, celery, pineapple' },
    { id: 'st-andrews', name: 'St Andrews', g: 'green', axis: 'v', at: 350, c: '#5b7208', ing: 'Spinach, kale, cacao nibs, almond butter, spirulina, dates, plant-based protein' },
    { id: 'western-ave', name: 'Western Ave', g: 'green', axis: 'v', at: 420, c: '#718b20', ing: 'Spinach, spirulina, apple, banana, almond milk' },
    { id: 'denker-blvd', name: 'Denker Blvd', g: 'berry', axis: 'v', at: 488, c: '#91454f', ing: 'Blackberry, strawberry, blueberry, banana, almond milk' },
    { id: 'normandie-ave', name: 'Normandie Ave', g: 'green', axis: 'v', at: 555, c: '#abb36e', ing: 'Spinach, celery, apple, banana, almond milk' },
    { id: 'vermont-ave', name: 'Vermont Ave', g: 'green', axis: 'v', at: 632, c: '#69871c', ing: 'Kale, apple, pineapple, granola, banana' },
    { id: 'hoover-street', name: 'Hoover Street', g: 'sweet', axis: 'v', at: 706, c: '#715562', ing: 'Blueberry, granola, kale, banana, almond butter, plant-based protein, almond milk' },
    { id: 'figueroa-street', name: 'Figueroa Street', g: 'berry', axis: 'v', at: 790, c: '#bd605f', ing: 'Apple, açaí, banana, blueberry, strawberry' },
    { id: 'main-street', name: 'Main Street', g: 'berry', axis: 'v', at: 870, c: '#b98d6e', ing: 'Strawberry, mango, banana, plant-based protein, almond milk' },
    { id: 'broadway', name: 'Broadway', g: 'sweet', axis: 'v', at: 945, c: '#cb962a', ing: 'Orange, banana, pineapple, mango' },
    { id: 'pico-blvd', name: 'Pico Blvd', g: 'sweet', axis: 'h', at: 80, c: '#ad7c51', ing: 'Horchata-inspired: cacao nibs, granola, banana, vanilla, cinnamon, dates, rice milk' },
    { id: 'washington-blvd', name: 'Washington Blvd', g: 'berry', axis: 'h', at: 180, c: '#aa5b5c', ing: 'Açaí, blueberry, strawberry, banana, almond milk' },
    { id: 'adams-blvd', name: 'Adams Blvd', g: 'sweet', axis: 'h', at: 300, c: '#aa7f62', ing: 'Strawberry, banana, apple, granola, almond milk' },
    { id: 'jefferson-blvd', name: 'Jefferson Blvd', g: 'berry', axis: 'h', at: 400, c: '#9d4a53', ing: 'Blackberry, açaí, apple, strawberry, banana' },
    { id: 'slauson-ave', name: 'Slauson Ave', g: 'sweet', axis: 'h', at: 640, c: '#2b4960', ing: 'Blueberry, granola, spinach, banana, almond butter, E3 Live Blue Majik, almond milk' }
  ];
  const GROUP = { green: 'Green smoothie', berry: 'Berry smoothie', sweet: 'Sweet & soothing smoothie' };

  const BOWLS = [
    { id: 'acai-bowl', name: 'Açaí Bowl', ing: 'Banana, açaí, strawberry, blueberry', c: '#6c3333' },
    { id: 'dragonfruit-bowl', name: 'Dragonfruit Bowl', ing: 'Banana, dragonfruit (pitaya), strawberry, blueberry', c: '#8d1642' },
    { id: 'crenshaw-bowl', name: 'Crenshaw Bowl', ing: 'Banana, açaí, cacao powder, dates, granola, cold brew, almond milk', c: '#491f15' },
    { id: 'pico-bowl', name: 'Pico Bowl', ing: 'Horchata-inspired: banana, açaí, cinnamon, vanilla, granola, dates, cacao powder, rice milk', c: '#884c2f' }
  ];

  const JUICES = [
    { n: 1, ing: 'Pineapple, apple, ginger, lime', c: '#f1c33f', r: ['pineapple', 'apple', 'ginger', 'lime'] },
    { n: 2, ing: 'Strawberry, apple, lemon, lime', c: '#e2475c', r: ['strawberry', 'apple', 'lemon', 'lime'] },
    { n: 3, ing: 'Carrot, apple, ginger, lemon', c: '#ef7d1f', r: ['carrot', 'apple', 'ginger', 'lemon'] },
    { n: 4, ing: 'Green apple, lemon, ginger', c: '#b9d23a', r: ['greenapple', 'lemon', 'ginger'] },
    { n: 5, ing: 'Cucumber, pineapple, green apple, mint', c: '#93cf74', r: ['cucumber', 'pineapple', 'greenapple', 'mint'] },
    { n: 6, ing: 'Spinach, kale, celery, cucumber, apple', c: '#2f7d33', r: ['spinach', 'kale', 'celery', 'cucumber', 'apple'] },
    { n: 7, ing: 'Carrot, apple, beet, lemon', c: '#a3243a', r: ['carrot', 'apple', 'beet', 'lemon'] }
  ];

  const BASES = ['As made', 'Almond', 'Oat', 'Coconut', 'Rice'];

  /* ---------- MAP ---------- */
  const NS = 'http://www.w3.org/2000/svg';
  const svgEl = (tag, attrs = {}, parent) => {
    const el = document.createElementNS(NS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(el);
    return el;
  };
  const map = $('.map');
  const blocks = $('.blocks', map);
  const streets = $('.streets', map);

  // faint neighborhood grid
  for (let x = 20; x < 1000; x += 42) svgEl('line', { x1: x, y1: 20, x2: x, y2: 700, class: 'minor' }, blocks);
  for (let y = 40; y < 720; y += 42) svgEl('line', { x1: 20, y1: y, x2: 980, y2: y, class: 'minor' }, blocks);

  const H = SMOOTHIES.filter(s => s.axis === 'h');
  const V = SMOOTHIES.filter(s => s.axis === 'v');
  [...H, ...V].forEach(s => {
    const g = svgEl('g', { class: `st g-${s.g}`, 'data-id': s.id, tabindex: 0, role: 'button', 'aria-label': `${s.name}, ${GROUP[s.g]}` }, streets);
    const line = s.axis === 'v'
      ? { x1: s.at, y1: 24, x2: s.at, y2: 700 }
      : { x1: 24, y1: s.at, x2: 976, y2: s.at };
    svgEl('line', { ...line, class: 'hit' }, g);
    svgEl('line', { ...line, class: 'road' }, g);
    const t = svgEl('text', { class: 'st-label' }, g);
    t.textContent = s.name.toUpperCase();
    if (s.axis === 'v') {
      t.setAttribute('transform', `translate(${s.at - 7} 290) rotate(-90)`);
    } else {
      t.setAttribute('x', 22);
      t.setAttribute('y', s.at - 10);
    }
  });
  // the "further south" break, drawn over the streets
  const gapG = svgEl('g', { 'aria-hidden': 'true', class: 'gap-g' }, map);
  svgEl('rect', { x: 0, y: 490, width: 1000, height: 62, class: 'gap' }, gapG);
  svgEl('path', { d: 'M0 490 ' + Array.from({ length: 25 }, () => 'l20 -6 l20 6').join(' '), class: 'gap-edge' }, gapG);
  svgEl('path', { d: 'M0 552 ' + Array.from({ length: 25 }, () => 'l20 6 l20 -6').join(' '), class: 'gap-edge' }, gapG);
  const gt = svgEl('text', { x: 500, y: 527, class: 'gap-label', 'text-anchor': 'middle' }, gapG);
  gt.textContent = 'further south';
  // truck pin above everything
  map.appendChild($('.truck-pin', map));

  /* ---------- motion helpers ---------- */
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const BOUNCE = 'cubic-bezier(.34,1.56,.64,1)';
  // The bounce is saved for picking a cup or a bowl (same rule as AGIIT).
  function bounceIn(el, dir = 1) {
    if (reduce || !el) return;
    el.animate([
      { transform: `translate(${56 * dir}px, 26px) rotate(${7 * dir}deg)`, opacity: 0 },
      { transform: 'none', opacity: 1 }
    ], { duration: 620, easing: BOUNCE });
  }
  function pulse(el) {
    if (reduce || !el) return;
    el.animate([{ transform: 'scale(.9)' }, { transform: 'scale(1.08)' }, { transform: 'scale(1)' }], { duration: 480, easing: 'ease-out' });
  }
  const tint = (c, pct) => `color-mix(in srgb, ${c} ${pct}%, var(--paper))`;

  /* ---------- SMOOTHIE STAGE (big cup + shelf, AGIIT-style) ---------- */
  const KINDS = [['green', 'Green'], ['berry', 'Berry'], ['sweet', 'Sweet & soothing']];
  const sip = $('.sip');
  const sipCup = $('[data-sip-cup]');
  const shelf = $('[data-sip-shelf]');
  // the big faint word: the street name without its suffix
  const word = n => n.replace(/\s+(Ave|Blvd|Street)$/i, '').replace(/^St /, 'St. ');
  shelf.innerHTML = KINDS.map(([k, label]) => `<div class="cup-group" id="sip-${k}" role="group" aria-label="${esc(label)}">
      <p class="cup-label"><i class="g-${k}"></i>${esc(label)}</p>
      <div class="cup-row">${SMOOTHIES.filter(s => s.g === k).map(s => `<button type="button" class="cup" data-sip="${s.id}" aria-pressed="false" style="--cup:${s.c}"><img src="img/cup/${s.id}-s.webp" width="160" height="200" alt="" loading="lazy" decoding="async"><span>${esc(s.name)}</span><b>$12</b></button>`).join('')}</div>
    </div>`).join('');
  const shelfCups = $$('.cup', shelf);
  let sipId = null;
  function paintSip(s) {
    sip.style.setProperty('--dc', tint(s.c, 30));
    sip.style.setProperty('--cup', s.c);
    sipCup.src = `img/cup/${s.id}.webp`; sipCup.alt = `${s.name} smoothie`;
    $('[data-sip-served]').src = `img/m/${s.id}.webp`;
    $('[data-sip-word]').textContent = word(s.name);
    $('[data-sip-name]').textContent = s.name;
    $('[data-sip-meta]').textContent = `${GROUP[s.g]} · $12`;
    $('[data-sip-ing]').innerHTML = tokens(RECIPE[s.id]);
  }
  function showSip(id, quiet) {
    if (id === sipId) return;
    const s = SMOOTHIES.find(x => x.id === id);
    const prev = shelfCups.findIndex(c => c.dataset.sip === sipId);
    const next = shelfCups.findIndex(c => c.dataset.sip === id);
    const dir = next >= prev ? 1 : -1;
    sipId = id;
    shelfCups.forEach(c => c.setAttribute('aria-pressed', String(c.dataset.sip === id)));
    const info = $$('.sip-info > *, .sip-served');
    if (quiet || reduce) { paintSip(s); return; }
    const out = sipCup.animate([{ transform: 'none', opacity: 1 }, { transform: `translateX(${-60 * dir}px) rotate(${-8 * dir}deg)`, opacity: 0 }], { duration: 220, easing: 'ease-in', fill: 'forwards' });
    info.forEach(el => el.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-8px)' }], { duration: 180, fill: 'forwards' }));
    const pre = new Image(); pre.src = `img/cup/${id}.webp`;
    Promise.all([out.finished, pre.decode().catch(() => {})]).then(() => {
      paintSip(s);
      sipCup.getAnimations().forEach(a => a.cancel());
      sipCup.animate([{ transform: `translate(${60 * dir}px, 30px) rotate(${8 * dir}deg)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 600, easing: BOUNCE });
      $('[data-sip-word]').animate([{ transform: `translate(calc(-50% + ${6 * dir}%), -50%)`, opacity: 0 }, { transform: 'translate(-50%, -50%)', opacity: 1 }], { duration: 600, easing: 'cubic-bezier(.2,.8,.2,1)' });
      info.forEach((el, i) => { el.getAnimations().forEach(a => a.cancel()); el.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 360, delay: 60 + i * 40, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }); });
      $$('[data-sip-ing] .tok').forEach((t, i) => t.animate([{ opacity: 0, transform: 'translateY(-18px) scale(.7)' }, { opacity: 1, transform: 'none' }], { duration: 460, delay: 140 + i * 45, easing: BOUNCE, fill: 'backwards' }));
    });
  }
  shelfCups.forEach(c => {
    c.addEventListener('click', () => showSip(c.dataset.sip));
    const warm = () => { const i = new Image(); i.src = `img/cup/${c.dataset.sip}.webp`; };
    c.addEventListener('pointerenter', warm, { once: true });
  });
  $('[data-sip-add]').addEventListener('click', e => {
    const s = SMOOTHIES.find(x => x.id === sipId);
    addItem({ name: `${s.name} smoothie`, price: 12 });
    const b = e.currentTarget; b.textContent = 'Added ✓';
    setTimeout(() => { b.textContent = 'Add to order'; }, 1400);
  });
  $('[data-sip-own]').addEventListener('click', () => openSheet(sipId));
  // kind chips scroll the shelf and follow it
  const jumps = $$('[data-sip-jump]');
  const groupX = g => $('#sip-' + g).offsetLeft - shelf.firstElementChild.offsetLeft;
  jumps.forEach(j => j.addEventListener('click', e => {
    e.preventDefault();
    shelf.scrollTo({ left: groupX(j.dataset.sipJump), behavior: reduce ? 'auto' : 'smooth' });
  }));
  shelf.addEventListener('scroll', () => {
    const x = shelf.scrollLeft + 40; let on = jumps[0];
    jumps.forEach(j => { if (groupX(j.dataset.sipJump) <= x) on = j; });
    if (shelf.scrollLeft + shelf.clientWidth >= shelf.scrollWidth - 4) on = jumps[jumps.length - 1];
    jumps.forEach(j => j === on ? j.setAttribute('aria-current', 'true') : j.removeAttribute('aria-current'));
  }, { passive: true });
  showSip('western-ave', true);

  /* ---------- CUSTOMIZE SHEET ---------- */
  const sheet = $('[data-sheet]');
  const stop = $('.stop');
  const stopImg = $('.stop-photo img', stop);
  const cupline = $('[data-cupline]');
  let current = SMOOTHIES.find(s => s.id === 'western-ave');
  let base = 'As made';
  const addons = new Set();

  const baseBox = $('[data-base]');
  baseBox.innerHTML = BASES.map(b => `<button type="button" data-v="${b}" aria-pressed="${b === base}">${BASE_ICON[b] ? icon(BASE_ICON[b]) : '<span class="ico ico-cup"></span>'}<span>${b}</span></button>`).join('');
  $('[data-addons]').innerHTML = ADDONS.map(([id, label]) => `<button type="button" data-v="${label}" data-i="${id}" aria-pressed="false">${icon(id)}<span>${esc(label)}</span></button>`).join('');
  const onTop = $('[data-ontop]');
  function renderOnTop() {
    const have = new Set($$('img', onTop).map(i => i.dataset.i));
    ADDONS.forEach(([id, label]) => {
      const on = addons.has(label);
      if (on && !have.has(id)) {
        const im = document.createElement('img'); im.src = `img/i/${id}.webp`; im.alt = ''; im.dataset.i = id; onTop.appendChild(im);
        if (!reduce) im.animate([{ transform: 'translateY(-36px) scale(.6) rotate(-12deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 520, easing: BOUNCE });
      } else if (!on && have.has(id)) $(`img[data-i="${id}"]`, onTop).remove();
    });
  }

  function renderCupline() {
    const bits = [base === 'As made' ? 'as made' : `${base.toLowerCase()} milk`, ...[...addons].map(a => '+ ' + a.toLowerCase())];
    cupline.innerHTML = `<span class="cup-dot" style="background:${current.c}"></span><b>${esc(current.name)}</b> <span>${bits.map(esc).join(' · ')}</span>`;
  }

  function setCup(id) {
    const s = SMOOTHIES.find(x => x.id === id);
    if (!s) return;
    current = s;
    hidePair();
    base = 'As made'; addons.clear();
    $$('button', baseBox).forEach(x => x.setAttribute('aria-pressed', x.dataset.v === base));
    $$('[data-addons] button').forEach(x => x.setAttribute('aria-pressed', 'false'));
    stop.dataset.g = s.g;
    stop.style.setProperty('--cup', s.c);
    $('[data-s=name]', stop).textContent = s.name;
    $('[data-s=group]', stop).textContent = GROUP[s.g];
    $('[data-s=ing]', stop).innerHTML = tokens(RECIPE[s.id]);
    $('.ico-cup', baseBox).style.background = s.c;
    onTop.innerHTML = '';
    stopImg.src = `img/m/${s.id}.webp`; stopImg.alt = `${s.name} smoothie in a Straight Up cup`;
    renderCupline();
  }

  let sheetFocus;
  function openSheet(id) {
    setCup(id);
    sheetFocus = document.activeElement;
    sheet.hidden = false;
    document.documentElement.classList.add('locked');
    requestAnimationFrame(() => sheet.classList.add('open'));
    bounceIn(stopImg, 1);
    $('.stop-x', stop).focus({ preventScroll: true });
  }
  function closeSheet() {
    sheet.classList.remove('open');
    if (drawer.hidden) document.documentElement.classList.remove('locked');
    setTimeout(() => { sheet.hidden = true; }, 260);
    if (sheetFocus) sheetFocus.focus({ preventScroll: true });
  }
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open]'); if (o) { openSheet(o.dataset.open); return; }
    const q = e.target.closest('[data-quick]');
    if (q) {
      const s = SMOOTHIES.find(x => x.id === q.dataset.quick);
      addItem({ name: `${s.name} smoothie`, price: 12 });
      q.textContent = 'Added ✓'; q.classList.add('done');
      setTimeout(() => { q.textContent = 'Add'; q.classList.remove('done'); }, 1400);
      return;
    }
    if (e.target.closest('[data-close-sheet]')) closeSheet();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !sheet.hidden && drawer.hidden) closeSheet(); });

  /* ---------- STREET MAP (its own story section) ---------- */
  const sc = $('.street-card');
  function selectStreet(id, { quiet = false } = {}) {
    const s = SMOOTHIES.find(x => x.id === id);
    if (!s) return;
    $$('.st', map).forEach(g => g.classList.toggle('on', g.dataset.id === id));
    map.classList.add('has-on');
    sc.style.setProperty('--cup', s.c);
    sc.dataset.id = id;
    const img = $('[data-sc-img]', sc); img.src = `img/m/${s.id}.webp`; img.alt = `${s.name} smoothie`;
    $('[data-sc-name]', sc).textContent = s.name;
    $('[data-sc-group]', sc).textContent = GROUP[s.g];
    $('[data-sc-ing]', sc).innerHTML = tokens(RECIPE[s.id]);
    $('[data-sc-order]', sc).textContent = `Order ${s.name}`;
    // on phones the map scrolls sideways: bring a north–south street into view
    const wrap = map.closest('.map-wrap');
    if (wrap && wrap.scrollWidth > wrap.clientWidth + 4 && s.axis === 'v') {
      const x = s.at / 1000 * map.getBoundingClientRect().width;
      wrap.scrollTo({ left: Math.max(0, x - wrap.clientWidth / 2), behavior: quiet || reduce ? 'auto' : 'smooth' });
    }
    if (!quiet) bounceIn(img, 1);
  }
  streets.addEventListener('click', e => {
    const g = e.target.closest('.st'); if (g) selectStreet(g.dataset.id);
  });
  streets.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const g = e.target.closest('.st'); if (!g) return;
    e.preventDefault(); selectStreet(g.dataset.id);
  });
  $('[data-sc-order]').addEventListener('click', () => openSheet(sc.dataset.id));

  baseBox.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    base = b.dataset.v;
    $$('button', baseBox).forEach(x => x.setAttribute('aria-pressed', x === b));
    renderCupline();
  });
  $('[data-addons]').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const on = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', on);
    on ? addons.add(b.dataset.v) : addons.delete(b.dataset.v);
    renderCupline(); renderOnTop();
  });

  /* ---------- PAIRING (after Add, like AGIIT's drink pairing) ---------- */
  const pairEl = $('[data-pair]');
  const PAIRS = {
    green: [{ k: 'j6' }, { k: 'j5' }, { k: 'b:acai-bowl' }],
    berry: [{ k: 'b:dragonfruit-bowl' }, { k: 'j2' }, { k: 'coco' }],
    sweet: [{ k: 'b:pico-bowl' }, { k: 'j3' }, { k: 'coco' }]
  };
  const pairItem = k => {
    if (k === 'coco') return { name: 'Fresh coconut water', price: 8, sw: '#efe9d8', why: 'Clean and light next to something rich.' };
    if (k[0] === 'j') { const j = JUICES[+k.slice(1) - 1]; return { name: `Pressed juice No. ${j.n}`, detail: j.ing, price: 10, sw: j.c, why: j.ing }; }
    const b = BOWLS.find(x => 'b:' + x.id === k); return { name: b.name, price: 14, img: `img/m/${b.id}.webp`, why: b.ing };
  };
  function showPair() {
    $('[data-pair-title]').textContent = `Goes with ${current.name}`;
    $('[data-pair-list]').innerHTML = PAIRS[current.g].map(({ k }) => {
      const it = pairItem(k);
      return `<li><button type="button" class="pair-item" data-pair-add="${k}" aria-pressed="false">
        ${it.img ? `<img src="${it.img}" alt="" width="64" height="64">` : `<span class="pair-sw" style="--c:${it.sw}"></span>`}
        <span class="pair-txt"><b>${esc(it.name)}</b><small>${esc(it.why)}</small></span>
        <span class="pair-price">+${money(it.price)}</span></button></li>`;
    }).join('');
    pairEl.hidden = false;
    stop.classList.add('pairing');
    if (!reduce) $$('.pair > *', stop).forEach((el, i) => el.animate([{ transform: 'translateY(14px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, delay: i * 60, easing: 'ease-out', fill: 'backwards' }));
    $('.pair-item', pairEl).focus({ preventScroll: true });
  }
  function hidePair() { if (pairEl) { pairEl.hidden = true; stop.classList.remove('pairing'); } }
  pairEl.addEventListener('click', e => {
    const b = e.target.closest('[data-pair-add]');
    if (b) {
      const it = pairItem(b.dataset.pairAdd);
      const on = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', on);
      if (on) addItem(it, { quiet: true }); else removeOne(it);
      return;
    }
    if (e.target.closest('[data-pair-close]')) { hidePair(); $('[data-add-smoothie]').focus(); }
    if (e.target.closest('[data-open-cart]')) { hidePair(); closeSheet(); }
  });

  $('[data-add-smoothie]').addEventListener('click', () => {
    const detail = [base !== 'As made' ? `${base} milk base` : '', ...addons].filter(Boolean).join(' · ');
    addItem({ name: `${current.name} smoothie`, price: 12, detail, addons: addons.size }, { quiet: true });
    addons.clear();
    $$('[data-addons] button').forEach(b => b.setAttribute('aria-pressed', 'false'));
    renderCupline(); onTop.innerHTML = '';
    showPair();
  });

  /* ---------- BOWLS: a pick-one stage ---------- */
  const bowlsSec = $('#bowls');
  let bowl = BOWLS[0];
  $('[data-bowl-picks]').innerHTML = BOWLS.map((b, i) => `
    <button type="button" role="radio" aria-checked="${i === 0}" data-bowl="${b.id}" style="--c:${b.c}">
      <img src="img/m/${b.id}.webp" alt="" width="96" height="96" loading="lazy"><span>${esc(b.name)}</span>
    </button>`).join('');
  function pickBowl(id, quiet) {
    const b = BOWLS.find(x => x.id === id); if (!b) return;
    const dir = BOWLS.indexOf(b) >= BOWLS.indexOf(bowl) ? 1 : -1;
    const changed = b !== bowl; bowl = b;
    $$('[data-bowl]').forEach(x => x.setAttribute('aria-checked', x.dataset.bowl === id));
    bowlsSec.style.setProperty('--stage', tint(b.c, 22));
    bowlsSec.style.setProperty('--cup', b.c);
    const img = $('[data-bowl-img]'); img.src = `img/m/${b.id}.webp`; img.alt = b.name;
    $('[data-bowl-name]').textContent = b.name;
    $('[data-bowl-ing]').innerHTML = tokens(RECIPE[b.id]);
    if (!quiet && changed) bounceIn(img, dir);
  }
  $('[data-bowl-picks]').addEventListener('click', e => { const b = e.target.closest('[data-bowl]'); if (b) pickBowl(b.dataset.bowl); });
  $('[data-bowl-picks]').addEventListener('keydown', e => {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) return;
    e.preventDefault();
    const i = (BOWLS.indexOf(bowl) + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1) + BOWLS.length) % BOWLS.length;
    pickBowl(BOWLS[i].id); $(`[data-bowl="${BOWLS[i].id}"]`).focus();
  });
  $('[data-add-bowl]').addEventListener('click', () => addItem({ name: bowl.name, price: 14 }));
  pickBowl(bowl.id, true);

  /* ---------- JUICE SHELF ---------- */
  $('[data-shelf]').innerHTML = JUICES.map(j => `
    <div class="bottle" role="listitem" style="--c:${j.c}">
      <button class="bottle-glass" type="button" aria-expanded="false" aria-label="Juice No. ${j.n}: ${esc(j.ing)}">
        <span class="cap"></span><span class="liquid"></span><span class="tag">No.${j.n}</span>
      </button>
      <div class="bottle-info">
        <ul class="toks toks-sm" aria-label="${esc(j.ing)}">${tokens(j.r)}</ul>
        <button class="btn btn-line btn-sm" type="button" data-add='${esc(JSON.stringify({ name: `Pressed juice No. ${j.n}`, detail: j.ing, price: 10 }))}'>Add $10</button>
      </div>
    </div>`).join('');
  $('[data-shelf]').addEventListener('click', e => {
    const g = e.target.closest('.bottle-glass'); if (!g) return;
    const bottle = g.parentElement;
    const open = !bottle.classList.contains('open');
    $$('.bottle').forEach(b => { b.classList.remove('open'); $('.bottle-glass', b).setAttribute('aria-expanded', 'false'); });
    if (open) { bottle.classList.add('open'); g.setAttribute('aria-expanded', 'true'); }
  });

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-add]'); if (!b) return;
    addItem(JSON.parse(b.dataset.add));
  });

  /* ---------- ORDERING ---------- */
  const STORE = 'suff-order-v1';
  const saved = (() => { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch { return {}; } })();
  const state = {
    cart: saved.cart || [],
    step: 'cart',
    when: 'asap', name: saved.name || '', phone: saved.phone || '', note: '', text: true,
    pay: 'window', tip: 0,
    last: saved.last || null
  };
  const persist = () => {
    try { localStorage.setItem(STORE, JSON.stringify({ cart: state.cart, name: state.name, phone: state.phone, last: state.last })); } catch {}
  };

  const drawer = $('[data-drawer]');
  const body = $('[data-body]');
  const foot = $('[data-foot]');
  const toast = $('[data-toast]');
  let toastT;

  const count = () => state.cart.reduce((n, i) => n + i.qty, 0);
  const subtotal = () => state.cart.reduce((n, i) => n + i.qty * i.price, 0);
  const tipAmt = () => Math.round(subtotal() * state.tip) / 100;

  const keyOf = item => `${item.name}|${item.detail || ''}`;
  function addItem(raw, { quiet = false } = {}) {
    const item = { name: raw.name, price: raw.price, detail: raw.detail || '', addons: raw.addons || 0 };
    const key = keyOf(item);
    const hit = state.cart.find(i => i.key === key);
    if (hit) hit.qty++; else state.cart.push({ key, qty: 1, ...item });
    persist(); syncCount();
    pulse($('.cart-btn'));
    if (quiet) return;
    clearTimeout(toastT);
    toast.innerHTML = `<span>Added ${esc(item.name)}</span><button type="button" data-open-cart>View order (${count()})</button>`;
    toast.classList.add('show');
    toastT = setTimeout(() => toast.classList.remove('show'), 3200);
  }
  function removeOne(raw) {
    const i = state.cart.findIndex(x => x.key === keyOf({ name: raw.name, detail: raw.detail || '' }));
    if (i < 0) return;
    if (--state.cart[i].qty <= 0) state.cart.splice(i, 1);
    persist(); syncCount();
  }

  function syncCount() {
    const n = count();
    $$('[data-count]').forEach(el => { el.textContent = n; });
    $('.cart-btn').setAttribute('aria-label', `Open order, ${n} item${n === 1 ? '' : 's'}`);
    $('.cart-btn').classList.toggle('has', n > 0);
    document.body.classList.toggle('has-cart', n > 0);
  }

  // pickup slots: ASAP plus every 15 min for the next 2 hours
  function slots() {
    const out = [];
    const t = new Date(); t.setSeconds(0, 0);
    t.setMinutes(Math.ceil((t.getMinutes() + 20) / 15) * 15);
    for (let i = 0; i < 8; i++) {
      out.push(t.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }));
      t.setMinutes(t.getMinutes() + 15);
    }
    return out;
  }

  const STEPS = ['cart', 'pickup', 'pay', 'done'];
  function go(step) {
    state.step = step;
    render();
    body.scrollTop = 0;
    const f = $('input, button', body); if (f && step !== 'cart') f.focus({ preventScroll: true });
  }

  function render() {
    const s = state.step;
    $$('[data-step-dot]').forEach(li => {
      const i = STEPS.indexOf(li.dataset.stepDot), cur = STEPS.indexOf(s);
      li.classList.toggle('on', i === cur); li.classList.toggle('past', i < cur);
    });
    $('[data-back]').hidden = !(s === 'pickup' || s === 'pay');
    $('#drawer-title').textContent = { cart: 'Your order', pickup: 'Pickup', pay: 'Pay', done: 'Order placed' }[s];
    ({ cart: rCart, pickup: rPickup, pay: rPay, done: rDone })[s]();
  }

  function rCart() {
    if (!state.cart.length) {
      body.innerHTML = `<div class="empty"><p class="bl">Nothing yet.</p><p>Pick a street, grab a bowl, or take a bottle off the shelf.</p>
        <a class="btn btn-ink" href="#smoothies" data-close-cart>Browse smoothies</a>
        ${state.last ? `<button class="btn btn-line" type="button" data-track>Track your last order (${esc(state.last.no)})</button>` : ''}</div>`;
      foot.innerHTML = '';
      return;
    }
    body.innerHTML = `<ul class="lines">${state.cart.map((i, k) => `
      <li class="line">
        <div class="line-main"><b>${esc(i.name)}</b>${i.detail ? `<small>${esc(i.detail)}</small>` : ''}</div>
        <div class="qty" aria-label="Quantity of ${esc(i.name)}">
          <button type="button" data-q="${k}" data-d="-1" aria-label="One fewer">−</button>
          <span>${i.qty}</span>
          <button type="button" data-q="${k}" data-d="1" aria-label="One more">+</button>
        </div>
        <span class="line-price">${money(i.qty * i.price)}</span>
      </li>`).join('')}</ul>
      ${state.cart.some(i => i.addons) ? '<p class="demo-note">Add-ons are priced at the truck and added at pickup.</p>' : ''}
      ${!state.cart.some(i => /coconut/i.test(i.name)) ? `<button class="upsell" type="button" data-add='${esc(JSON.stringify({ name: 'Fresh coconut water', price: 8 }))}'>+ Fresh coconut water <span>$8</span></button>` : ''}`;
    foot.innerHTML = `<div class="total"><span>Subtotal</span><b>${money(subtotal())}</b></div>
      <button class="btn btn-ink btn-wide" type="button" data-next="pickup">Choose pickup time</button>
      <a class="btn btn-line btn-wide" href="https://www.doordash.com/store/straight-up-fast-food-los-angeles-31537903/" target="_blank" rel="noopener">Want it delivered? DoorDash</a>`;
  }

  function rPickup() {
    const sl = slots();
    if (state.when !== 'asap' && !sl.includes(state.when)) state.when = 'asap';
    body.innerHTML = `
      <fieldset class="opt"><legend>When</legend>
        <div class="chips chips-time" data-when>
          <button type="button" data-v="asap" aria-pressed="${state.when === 'asap'}">ASAP <small>about 10–15 min</small></button>
          ${sl.map(t => `<button type="button" data-v="${t}" aria-pressed="${state.when === t}">${t}</button>`).join('')}
        </div>
      </fieldset>
      <p class="demo-note">Pick up at the walk-up window, 2600 S Vermont Ave. The truck posts its hours on Instagram; these times are an example.</p>
      <label class="field"><span>Name for the order</span>
        <input type="text" data-f="name" autocomplete="given-name" value="${esc(state.name)}" placeholder="So we can call it out" required></label>
      <label class="field"><span>Phone <small>optional</small></span>
        <input type="tel" data-f="phone" autocomplete="tel" inputmode="tel" value="${esc(state.phone)}" placeholder="(323) 555-0123"></label>
      <label class="check"><input type="checkbox" data-f="text" ${state.text ? 'checked' : ''}> Text me when it's ready</label>
      <label class="field"><span>Note for the truck <small>optional</small></span>
        <textarea data-f="note" rows="2" placeholder="Allergies, extra ice, no ice…">${esc(state.note)}</textarea></label>`;
    foot.innerHTML = `<p class="err" data-err hidden>Add a name so the truck can call your order.</p>
      <button class="btn btn-ink btn-wide" type="button" data-next="pay">Continue to pay</button>`;
  }

  function rPay() {
    const st = subtotal();
    body.innerHTML = `
      <fieldset class="opt"><legend>Pay with</legend>
        <div class="pay-opts" data-pay>
          <button type="button" data-v="window" aria-pressed="${state.pay === 'window'}"><b>Pay at the window</b><small>Card or cash when you pick up</small></button>
          <button type="button" data-v="online" aria-pressed="${state.pay === 'online'}"><b>Pay online now</b><small>Hand-off to a secure card checkout (not connected in this demo)</small></button>
        </div>
      </fieldset>
      <fieldset class="opt"><legend>Tip the crew</legend>
        <div class="chips" data-tip>
          ${[0, 10, 15, 20].map(p => `<button type="button" data-v="${p}" aria-pressed="${state.tip === p}">${p ? p + '%' : 'No tip'}${p ? ` <small>${money(Math.round(st * p) / 100)}</small>` : ''}</button>`).join('')}
        </div>
      </fieldset>
      <div class="summary">
        <div><span>${count()} item${count() === 1 ? '' : 's'}</span><span>${money(st)}</span></div>
        <div><span>Tip</span><span>${money(tipAmt())}</span></div>
        <div><span>Pickup</span><span>${state.when === 'asap' ? 'ASAP' : state.when} · ${esc(state.name)}</span></div>
        <div class="sum-total"><span>Total</span><span>${money(st + tipAmt())}</span></div>
      </div>`;
    foot.innerHTML = `<p class="demo-note">Demo: placing the order sends nothing to the truck.</p>
      <button class="btn btn-ink btn-wide" type="button" data-place>Place order · ${money(st + tipAmt())}</button>`;
  }

  let trackT;
  function rDone() {
    const o = state.last;
    if (!o) { go('cart'); return; }
    const stages = ['Received', 'Blending', 'Ready at the window'];
    const elapsed = (Date.now() - o.at) / 1000;
    const stage = Math.min(2, Math.floor(elapsed / 8)); // demo pace: a stage every 8 s
    body.innerHTML = `
      <div class="receipt stub">
        <p class="kicker">Order number</p>
        <p class="order-no">${esc(o.no)}</p>
        <p>${esc(o.name)}, ${o.when === 'asap' ? 'your order is coming up in about 10–15 minutes' : `see you at ${esc(o.when)}`}. Walk-up window, 2600 S Vermont Ave.</p>
        <ol class="track">${stages.map((t, i) => `<li class="${i < stage ? 'past' : i === stage ? 'on' : ''}"><span></span>${t}</li>`).join('')}</ol>
        <p class="demo-note">${stage < 2 ? 'Demo tracker: it moves on its own every few seconds.' : o.text && o.phone ? `In the live version, a text goes to ${esc(o.phone)} now.` : 'Head to the window and give your name.'}</p>
        <ul class="lines lines-sm">${o.items.map(i => `<li class="line"><div class="line-main"><b>${i.qty} × ${esc(i.name)}</b>${i.detail ? `<small>${esc(i.detail)}</small>` : ''}</div><span class="line-price">${money(i.qty * i.price)}</span></li>`).join('')}</ul>
        <div class="summary"><div class="sum-total"><span>${o.pay === 'window' ? 'Due at the window' : 'Paid online (demo)'}</span><span>${money(o.total)}</span></div></div>
      </div>`;
    foot.innerHTML = `<button class="btn btn-line btn-wide" type="button" data-new>Start a new order</button>`;
    clearTimeout(trackT);
    if (stage < 2 && !drawer.hidden) trackT = setTimeout(() => { if (state.step === 'done') rDone(); }, 1000);
  }

  // events inside the drawer
  drawer.addEventListener('click', e => {
    const q = e.target.closest('[data-q]');
    if (q) {
      const it = state.cart[+q.dataset.q];
      it.qty += +q.dataset.d;
      if (it.qty <= 0) state.cart.splice(+q.dataset.q, 1);
      persist(); syncCount(); render(); return;
    }
    const pick = (sel, key, cast = v => v) => {
      const b = e.target.closest(`${sel} button`); if (!b) return false;
      state[key] = cast(b.dataset.v); render(); return true;
    };
    if (pick('[data-when]', 'when') || pick('[data-pay]', 'pay') || pick('[data-tip]', 'tip', Number)) return;

    const nx = e.target.closest('[data-next]');
    if (nx) {
      if (nx.dataset.next === 'pay') {
        const er = $('[data-err]');
        if (!state.name.trim()) {
          er.textContent = 'Add a name so the truck can call your order.'; er.hidden = false;
          $('[data-f=name]').focus(); return;
        }
      }
      go(nx.dataset.next); return;
    }
    if (e.target.closest('[data-back]')) { go(STEPS[STEPS.indexOf(state.step) - 1]); return; }
    if (e.target.closest('[data-place]')) {
      state.last = {
        no: 'SU-' + String(Math.floor(1000 + Math.random() * 9000)),
        at: Date.now(), items: state.cart.map(i => ({ ...i })),
        name: state.name.trim(), phone: state.phone.trim(), text: state.text,
        when: state.when, pay: state.pay, total: subtotal() + tipAmt()
      };
      state.cart = []; state.tip = 0; state.note = '';
      persist(); syncCount(); go('done');
      if (!reduce) $('.stub', body).animate([{ transform: 'translateY(40px) rotate(-2deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 560, easing: BOUNCE });
      return;
    }
    if (e.target.closest('[data-track]')) { go('done'); return; }
    if (e.target.closest('[data-new]')) { state.last = null; persist(); go('cart'); }
  });
  drawer.addEventListener('input', e => {
    const f = e.target.dataset.f; if (!f) return;
    state[f] = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    if (f === 'name' && state.name.trim()) { const er = $('[data-err]'); if (er) er.hidden = true; }
    persist();
  });

  let lastFocus;
  function openCart() {
    lastFocus = document.activeElement;
    if (state.step === 'done' && !state.last) state.step = 'cart';
    drawer.hidden = false;
    requestAnimationFrame(() => drawer.classList.add('open'));
    document.documentElement.classList.add('locked');
    render();
    $('.x', drawer).focus({ preventScroll: true });
  }
  function closeCart() {
    drawer.classList.remove('open');
    document.documentElement.classList.remove('locked');
    clearTimeout(trackT);
    setTimeout(() => { drawer.hidden = true; }, 280);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  document.addEventListener('click', e => {
    if (e.target.closest('[data-open-cart]')) { toast.classList.remove('show'); openCart(); }
    else if (e.target.closest('[data-close-cart]')) closeCart();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !drawer.hidden) closeCart();
    if (e.key === 'Tab' && !drawer.hidden) { // keep focus in the drawer
      const f = $$('button:not([hidden]), a[href], input, textarea', $('.drawer-panel')).filter(x => x.offsetParent);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* ---------- REVEAL ---------- */
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { rootMargin: '0px 0px -10% 0px' });
  $$('.sec-head, .sip-head, .bottle, .mission, .truck-card, .cater').forEach(el => { el.classList.add('rv'); io.observe(el); });

  selectStreet('vermont-ave', { quiet: true });
  addEventListener('load', () => selectStreet(sc.dataset.id, { quiet: true }), { once: true });
  setCup('western-ave');
  syncCount();
  if (location.hash === '#order') openCart();
})();
