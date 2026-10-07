(() => {
  'use strict';

  const d = document;
  const html = d.documentElement;
  const $ = (s, c = d) => c.querySelector(s);
  const $$ = (s, c = d) => Array.from(c.querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const { locations: LOCS, menu: MENU } = window.CM;
  const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  /* ---------------------------------------------------------
     small renderers
     --------------------------------------------------------- */
  const pepper = on => `<svg class="${on ? 'on' : ''}" aria-hidden="true"><use href="#i-pepper"/></svg>`;
  const heatInner = n => (n > 0 ? [0, 1, 2].map(i => pepper(i < n)).join('') : '<span class="heat__none">No heat</span>');
  const heatHTML = n => `<span class="heat" role="img" aria-label="${n > 0 ? `Heat ${n} of 3` : 'Not spicy'}">${heatInner(n)}</span>`;
  const money = v => (Number.isInteger(v) ? String(v) : v.toFixed(2));

  $$('.heat[data-heat]').forEach(el => {
    const n = +el.dataset.heat;
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', n > 0 ? `Heat ${n} of 3` : 'Not spicy');
    el.innerHTML = heatInner(n);
  });
  $$('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

  /* ---------------------------------------------------------
     menu
     --------------------------------------------------------- */
  const tabsEl = $('.tabs');
  const tabsWrap = $('.tabs-wrap');
  const panelsEl = $('#menuPanels');
  const pill = $('.tabs__pill');
  const ALLERGENS = window.CM.allergens;

  const algHTML = list => (list && list.length
    ? `<span class="alg" role="img" aria-label="Contains ${list.map(a => ALLERGENS[a].toLowerCase()).join(', ')}">${list.map(a => `<span class="alg__i alg__i--${a}">${ALLERGENS[a]}</span>`).join('')}</span>`
    : '');
  const price = (v, from) => `${from ? '<small>from</small> ' : ''}<sup>$</sup>${money(v)}`;

  // Wings / Tenders / Half are the same price in every tier, so sizes that share a price share a cell
  const sizesHTML = sizes => {
    const cells = [];
    Object.entries(sizes).forEach(([label, v]) => {
      const last = cells[cells.length - 1];
      if (last && last.v === v) last.labels.push(label);
      else cells.push({ v, labels: [label] });
    });
    return `<dl class="tier__prices">${cells.map(c => `<div><dt>${c.labels.join(' · ')}</dt><dd>${price(c.v)}</dd></div>`).join('')}</dl>`;
  };

  const marks = it => `${it.star ? '<span class="chip chip--star">Our pick</span>' : ''}${it.pop ? '<span class="chip chip--pop">Popular</span>' : ''}${it.tag ? `<span class="chip">${it.tag}</span>` : ''}`;
  const krHTML = it => (it.kr ? `<span class="kr" lang="ko">${it.kr}</span>` : '');
  const metaHTML = it => (it.heat || (it.allergens && it.allergens.length) ? `<div class="dish__meta">${it.heat ? heatHTML(it.heat) : ''}${algHTML(it.allergens)}</div>` : '');

  const dishHTML = (it, i) => `
    <article class="dish${it.img ? '' : ' dish--plain'}" style="--i:${i}">
      ${it.img ? `<div class="dish__img"><img src="assets/menu/dishes/${it.img}.webp" alt="" loading="lazy" decoding="async"></div>` : ''}
      <div class="dish__body">
        ${marks(it) ? `<div class="dish__marks">${marks(it)}</div>` : ''}
        <h4 class="dish__name">${it.name}${krHTML(it)}</h4>
        ${it.desc ? `<p>${it.desc}</p>` : ''}
        ${metaHTML(it)}
      </div>
      ${it.price != null ? `<span class="dish__price">${price(it.price, it.from)}</span>` : ''}
    </article>`;

  const rowHTML = (it, i) => `
    <div class="mrow${it.img ? ' mrow--img' : ''}" style="--i:${i}">
      ${it.img ? `<img class="mrow__img" src="assets/menu/dishes/${it.img}.webp" alt="" loading="lazy" decoding="async">` : ''}
      <div class="mrow__body">
        <h4>${it.name}${krHTML(it)}${it.heat ? heatHTML(it.heat) : ''}${algHTML(it.allergens)}</h4>
        ${it.desc ? `<p>${it.desc}</p>` : ''}
      </div>
      ${it.price != null ? `<span class="mrow__price">${price(it.price, it.from)}</span>` : ''}
    </div>`;

  const chipsHTML = chips => `<ul class="opts">${chips.map((c, i) => `<li class="opt" style="--i:${i}"><span class="opt__name">${c.name}</span>${c.heat ? heatHTML(c.heat) : ''}${algHTML(c.allergens)}</li>`).join('')}</ul>`;

  const groupHTML = g => {
    const head = `<header class="tier__bar${g.sizes ? '' : ' tier__bar--plain'}">
        <h3 class="tier__title">${g.title}${g.flat ? ` <span class="tier__each">${price(g.flat)} each</span>` : ''}${algHTML(g.allergens)}</h3>
        ${g.sizes ? sizesHTML(g.sizes) : ''}
      </header>`;
    let body = '';
    if (g.items) body += `<div class="dishes${g.items.length === 1 ? ' dishes--solo' : ''}">${g.items.map(dishHTML).join('')}</div>`;
    if (g.chips) body += chipsHTML(g.chips);
    if (g.list) body += `<div class="mlist">${g.list.map(rowHTML).join('')}</div>`;
    return `<section class="tier${g.list ? ' tier--list' : ''}">${head}${body}${g.note ? `<p class="tier__note mono">${g.note}</p>` : ''}</section>`;
  };

  const tabs = MENU.map((sec, n) => {
    const b = d.createElement('button');
    b.className = 'tab';
    b.type = 'button';
    b.id = `tab-${sec.id}`;
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-controls', `panel-${sec.id}`);
    b.textContent = sec.label;
    tabsEl.appendChild(b);

    const p = d.createElement('div');
    p.className = `mpanel mpanel--${sec.id}`;
    p.id = `panel-${sec.id}`;
    p.setAttribute('role', 'tabpanel');
    p.setAttribute('aria-labelledby', b.id);
    p.innerHTML = `<p class="mpanel__head"><span class="mpanel__name">${sec.label}</span><span class="mpanel__kr kr" lang="ko" aria-hidden="true">${sec.kr}</span></p>${sec.groups.map(groupHTML).join('')}`;
    panelsEl.appendChild(p);

    b.addEventListener('click', () => selectTab(n, true));
    return { b, p };
  });

  let activeTab = -1;
  function movePill() {
    const t = tabs[activeTab];
    if (!t) return;
    pill.style.width = `${t.b.offsetWidth}px`;
    pill.style.height = `${t.b.offsetHeight}px`;
    pill.style.transform = `translate(${t.b.offsetLeft}px, ${t.b.offsetTop}px)`;
  }
  function selectTab(n, user) {
    if (n === activeTab) return;
    activeTab = n;
    tabs.forEach((t, i) => {
      const on = i === n;
      t.b.setAttribute('aria-selected', on);
      t.b.tabIndex = on ? 0 : -1;
      t.p.classList.toggle('is-active', on);
    });
    movePill();
    if (!user) return;
    if (tabsEl.scrollWidth > tabsEl.clientWidth) {
      const b = tabs[n].b;
      tabsEl.scrollTo({ left: b.offsetLeft - (tabsEl.clientWidth - b.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
    }
    // if the tab bar is stuck mid-panel, bring the start of the new section up under it
    const top = panelsEl.getBoundingClientRect().top;
    const bar = tabsWrap.getBoundingClientRect().bottom;
    if (top < bar - 4) scrollTo({ top: scrollY + top - bar - 12, behavior: reduce ? 'auto' : 'smooth' });
  }
  tabsEl.addEventListener('keydown', e => {
    const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!k) return;
    e.preventDefault();
    const n = (activeTab + k + tabs.length) % tabs.length;
    selectTab(n, true);
    tabs[n].b.focus();
  });
  selectTab(0);

  // the tab bar gets a backing once it sticks
  const sentinel = $('.tabs-sentinel');
  if (sentinel) {
    new IntersectionObserver(([e]) => {
      tabsWrap.classList.toggle('is-stuck', !e.isIntersecting && e.boundingClientRect.top < 200);
    }, { rootMargin: '-120px 0px 0px 0px' }).observe(sentinel);
  }

  /* ---------------------------------------------------------
     hours + open/closed status (always in Cincinnati time)
     --------------------------------------------------------- */
  const etFmt = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' });
  function nowET() {
    const parts = etFmt.formatToParts(new Date());
    const get = t => parts.find(p => p.type === t).value;
    return { day: DAYS.indexOf(get('weekday')), min: (+get('hour') % 24) * 60 + +get('minute') };
  }
  const clock = m => {
    m %= 1440;
    const h = Math.floor(m / 60), mm = m % 60;
    return `${h % 12 || 12}${mm ? ':' + String(mm).padStart(2, '0') : ''} ${h >= 12 ? 'PM' : 'AM'}`;
  };
  function statusFor(id) {
    const { day, min } = nowET();
    const hrs = LOCS[id].hours;
    const today = hrs[day];
    if (today && min >= today[0] && min < today[1]) {
      const left = today[1] - min;
      return left <= 45 ? { cls: 'soon', text: `Closes at ${clock(today[1])}` } : { cls: 'open', text: `Open · until ${clock(today[1])}` };
    }
    if (today && min < today[0]) return { cls: 'closed', text: `Opens ${clock(today[0])}` };
    for (let i = 1; i <= 7; i++) {
      const n = (day + i) % 7;
      if (hrs[n]) return { cls: 'closed', text: `Closed · opens ${i === 1 ? 'tomorrow' : DAYS[n]} ${clock(hrs[n][0])}` };
    }
    return { cls: 'closed', text: 'Closed' };
  }
  function paintStatus() {
    const { day } = nowET();
    Object.keys(LOCS).forEach(id => {
      const s = statusFor(id);
      $$(`[data-loc="${id}"] [data-status]`).forEach(el => {
        el.textContent = s.text;
        el.className = `status status--${s.cls}`;
      });
      $$(`[data-dot="${id}"]`).forEach(el => {
        el.className = `dot ${s.cls === 'closed' ? 'is-closed' : 'is-open'}`;
        el.title = s.text;
      });
    });
    $$('.hours [data-days]').forEach(row => row.classList.toggle('is-today', row.dataset.days.split(',').includes(String(day))));
  }
  paintStatus();
  setInterval(paintStatus, 60000);

  /* ---------------------------------------------------------
     order sheet + nearest location
     --------------------------------------------------------- */
  const sheet = $('#orderSheet');
  const geoMsg = $('[data-geo-msg]');
  const canModal = typeof sheet.showModal === 'function';

  function openSheet() {
    if (!canModal) { location.hash = '#locations'; return; }
    if (sheet.open) return;
    closeDrawer();
    sheet.showModal();
    sheet.scrollTop = 0; // focusing the close button must not scroll the off-screen panel into view
    requestAnimationFrame(() => requestAnimationFrame(() => { sheet.scrollTop = 0; sheet.classList.add('is-open'); }));
  }
  function closeSheet() {
    if (!sheet.open) return;
    sheet.classList.remove('is-open');
    setTimeout(() => sheet.close(), reduce ? 0 : 420);
  }
  // printed menu viewer
  const pmenu = $('#printMenu');
  function closePmenu() {
    if (!pmenu.open) return;
    pmenu.classList.remove('is-open');
    setTimeout(() => pmenu.close(), reduce ? 0 : 320);
  }
  d.addEventListener('click', e => {
    if (!e.target.closest('[data-print-menu]')) return;
    if (typeof pmenu.showModal !== 'function') { open('assets/menu/page-1.webp', '_blank', 'noopener'); return; }
    pmenu.showModal();
    pmenu.scrollTop = 0;
    requestAnimationFrame(() => requestAnimationFrame(() => pmenu.classList.add('is-open')));
  });
  pmenu.addEventListener('cancel', e => { e.preventDefault(); closePmenu(); });
  pmenu.addEventListener('click', e => { if (e.target === pmenu || e.target.classList.contains('pmenu__pages') || e.target.closest('[data-close]')) closePmenu(); });

  sheet.addEventListener('cancel', e => { e.preventDefault(); closeSheet(); });
  sheet.addEventListener('click', e => { if (e.target === sheet || e.target.closest('[data-close]')) closeSheet(); });
  d.addEventListener('click', e => {
    const t = e.target.closest('[data-order]');
    if (t) { e.preventDefault(); openSheet(); }
  });

  const say = msg => { geoMsg.textContent = msg; geoMsg.hidden = !msg; };
  const miles = (a, b) => {
    const R = 3958.8, rad = x => (x * Math.PI) / 180;
    const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  };
  function markNearest(here) {
    const dist = Object.entries(LOCS).map(([id, l]) => ({ id, mi: miles(here, l) })).sort((a, b) => a.mi - b.mi);
    dist.forEach(({ id, mi }, n) => {
      const label = mi < 10 ? mi.toFixed(1) : Math.round(mi);
      $$(`[data-loc="${id}"]`).forEach(el => {
        el.classList.toggle('is-nearest', n === 0);
        $$('[data-dist]', el).forEach(o => {
          o.textContent = el.classList.contains('loc') ? `${n === 0 ? 'Closest to you · ' : ''}${label} mi away` : ` · ${label} mi away`;
          o.hidden = false;
        });
      });
    });
    const best = dist[0];
    say(`Closest to you: ${LOCS[best.id].name}, about ${best.mi < 10 ? best.mi.toFixed(1) : Math.round(best.mi)} mi.`);
  }
  function findNearest(inline) {
    if (!('geolocation' in navigator)) {
      say('Location isn’t available on this device. Pick a spot below.');
      if (!inline) openSheet();
      return;
    }
    d.body.classList.add('is-locating');
    navigator.geolocation.getCurrentPosition(
      pos => {
        d.body.classList.remove('is-locating');
        markNearest({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        if (!inline) openSheet();
      },
      () => {
        d.body.classList.remove('is-locating');
        say('Couldn’t get your location. Pick a spot below.');
        if (!inline) openSheet();
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 }
    );
  }
  $$('[data-nearest]').forEach(b => b.addEventListener('click', () => findNearest(b.dataset.nearest === 'inline')));

  /* ---------------------------------------------------------
     nav + drawer
     --------------------------------------------------------- */
  const nav = $('#nav');
  const burger = $('.nav__burger');
  const drawer = $('#drawer');
  function setDrawer(open) {
    html.classList.toggle('nav-open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    drawer.setAttribute('aria-hidden', !open);
    d.body.style.overflow = open ? 'hidden' : '';
    if (open) { nav.classList.remove('is-hidden'); html.classList.remove('nav-gone'); }
  }
  function closeDrawer() { if (html.classList.contains('nav-open')) setDrawer(false); }
  burger.addEventListener('click', () => setDrawer(!html.classList.contains('nav-open')));
  $$('a', drawer).forEach(a => a.addEventListener('click', closeDrawer));
  d.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });

  /* ---------------------------------------------------------
     marquees — scroll velocity pushes them around
     --------------------------------------------------------- */
  const marquees = $$('.marquee').map(el => {
    const track = $('.marquee__track', el);
    const set = $('.marquee__set', el);
    const m = { el, track, set, speed: parseFloat(el.dataset.speed || 60), x: 0, w: 0, on: false };
    m.build = () => {
      $$('.marquee__set[data-clone]', track).forEach(n => n.remove());
      set.style.width = '';
      m.w = Math.ceil(set.scrollWidth) + 1;
      if (m.w < 4) return;
      set.style.width = `${m.w}px`;
      const copies = Math.ceil(el.offsetWidth / m.w) + 1;
      for (let i = 0; i < copies; i++) {
        const c = set.cloneNode(true);
        c.dataset.clone = '';
        c.setAttribute('aria-hidden', 'true');
        track.appendChild(c);
      }
      if (reduce) track.style.transform = `translate3d(${m.speed > 0 ? 0 : -m.w}px,0,0)`;
    };
    m.build();
    return m;
  });

  /* ---------------------------------------------------------
     scroll reveals
     --------------------------------------------------------- */
  html.classList.add('anim');
  // a fully clipped box never reports as intersecting, so clip reveals are watched via their parent
  const revealFor = new WeakMap();
  const revealIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      (revealFor.get(e.target) || e.target).classList.add('is-in');
      revealIO.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
  $$('[data-reveal]').forEach(el => {
    if (el.dataset.reveal === 'clip') { revealFor.set(el.parentElement, el); revealIO.observe(el.parentElement); }
    else revealIO.observe(el);
  });

  // steps light up as they cross the middle of the screen
  const steps = $$('[data-step]');
  const stepIO = new IntersectionObserver(entries => {
    entries.forEach(e => e.target.classList.toggle('is-on', e.isIntersecting));
  }, { rootMargin: '-34% 0px -34% 0px' });
  steps.forEach(s => stepIO.observe(s));

  // only animate what's on screen
  const watch = (el, cb) => {
    if (!el) return;
    new IntersectionObserver(es => es.forEach(e => cb(e.isIntersecting)), { rootMargin: '120px 0px' }).observe(el);
  };
  marquees.forEach(m => watch(m.el, v => { m.on = v; }));

  /* ---------------------------------------------------------
     scroll engine
     --------------------------------------------------------- */
  const hero = $('.hero');
  const plateSpin = $('.plate__spin');
  const plateRing = $('.plate__ring');
  const heroVisual = $('.hero__visual');
  const dock = $('#dock');
  const lineup = $('.lineup');
  const lineHead = $('.lineup__head');
  const lineView = $('.lineup__viewport');
  const lineTrack = $('.lineup__track');
  const stretch = $('.stretch');
  const allRows = $$('.stretch__row', stretch);
  let rows = allRows;
  const mqPin = matchMedia('(min-width: 960px) and (hover: hover) and (pointer: fine)');

  const pars = $$('[data-par]').map(el => ({ el, k: parseFloat(el.dataset.par), inHero: !!el.closest('.hero'), mid: 0, ty: 0 }));
  let vh = innerHeight, vw = innerWidth;
  let heroOn = true, stretchOn = false, lineOn = false;
  let pinned = false, travel = 0, lineTop = 0, lineX = 0;
  let sH = 0, rowBase = 0;
  let heroH = 0;

  watch(hero, v => { heroOn = v; });
  watch(stretch, v => { stretchOn = v; });
  watch(lineup, v => { lineOn = v; });

  function measure() {
    vh = innerHeight; vw = innerWidth;
    heroH = hero.offsetHeight;
    const sy = scrollY;
    pars.forEach(p => {
      const r = p.el.getBoundingClientRect();
      p.mid = r.top + sy - p.ty + r.height / 2;
    });

    // pinned horizontal lineup (desktop with a mouse only)
    pinned = mqPin.matches && !reduce && vh >= 600;
    lineup.classList.toggle('is-pinned', pinned);
    if (pinned) {
      lineView.scrollLeft = 0;
      travel = Math.max(0, lineTrack.scrollWidth - vw);
      lineup.style.setProperty('--travel', `${travel}px`);
      lineTop = lineup.getBoundingClientRect().top + sy;
    } else {
      lineup.style.removeProperty('--travel');
      lineTrack.style.transform = '';
      lineHead.style.transform = '';
    }

    // accordion type
    if (!reduce) {
      stretch.classList.add('is-live');
      rows = allRows.filter(r => getComputedStyle(r).display !== 'none');
      sH = stretch.offsetHeight;
      rowBase = (sH / rows.length) * 1.9;
      allRows.forEach(r => r.style.setProperty('--rh', `${rowBase}px`));
    }
    movePill();
  }

  // pointer drift in the hero
  let px = 0, py = 0, tx = 0, ty = 0;
  if (fine && !reduce) {
    hero.addEventListener('pointermove', e => {
      tx = (e.clientX / vw - 0.5) * 2;
      ty = (e.clientY / vh - 0.5) * 2;
    });
    hero.addEventListener('pointerleave', () => { tx = 0; ty = 0; });
  }

  let lastY = scrollY, vel = 0, dir = 1, lastT = performance.now(), spin = 0;
  function frameTick(t) {
    const dt = Math.min(0.05, (t - lastT) / 1000);
    lastT = t;
    const sy = scrollY;
    const dy = sy - lastY;
    lastY = sy;
    vel += (dy - vel) * 0.14;
    if (Math.abs(vel) > 1.5) dir += ((vel > 0 ? 1 : -1) - dir) * 0.1;
    const boost = 1 + Math.min(Math.abs(vel), 70) * 0.06;

    // nav hide / show, dock
    if (!html.classList.contains('nav-open')) {
      if (dy > 6 && sy > 260) nav.classList.add('is-hidden');
      else if (dy < -6 || sy < 120) nav.classList.remove('is-hidden');
      html.classList.toggle('nav-gone', nav.classList.contains('is-hidden'));
    }

    if (!reduce) {
      // marquees
      for (const m of marquees) {
        if (!m.on || !m.w) continue;
        m.x -= m.speed * dir * boost * dt;
        if (m.x <= -m.w) m.x += m.w;
        else if (m.x > 0) m.x -= m.w;
        m.track.style.transform = `translate3d(${m.x.toFixed(2)}px,0,0)`;
      }

      // hero: spinning plate + parallax
      px += (tx - px) * 0.06;
      py += (ty - py) * 0.06;
      if (heroOn) {
        spin += dt * 5 + dy * 0.09;
        plateSpin.style.rotate = `${spin.toFixed(2)}deg`;
        plateRing.style.rotate = `${(-spin * 0.55).toFixed(2)}deg`;
        heroVisual.style.setProperty('--px', `${(px * -14).toFixed(1)}px`);
        heroVisual.style.setProperty('--py', `${(py * -10).toFixed(1)}px`);
      }
      for (const p of pars) {
        if (p.inHero) {
          if (!heroOn) continue;
          p.ty = sy * p.k;
          p.el.style.translate = `${(px * p.k * 70).toFixed(1)}px ${(p.ty + py * p.k * 50).toFixed(1)}px`;
        } else {
          const off = p.mid - (sy + vh / 2);
          if (Math.abs(off) > vh) continue;
          p.ty = off * -p.k;
          p.el.style.translate = `0 ${p.ty.toFixed(1)}px`;
        }
      }

      // accordion rows
      if (stretchOn && sH) {
        let sum = 0;
        const w = rows.map((_, i) => {
          const v = 1 + 0.72 * Math.sin(t * 0.0012 + i * 1.3 + sy * 0.0035);
          sum += v;
          return v;
        });
        let y = 0;
        rows.forEach((r, i) => {
          const h = (sH * w[i]) / sum;
          r.style.transform = `translate3d(0,${y.toFixed(1)}px,0) scaleY(${(h / rowBase).toFixed(4)})`;
          y += h;
        });
      }
    }

    // pinned lineup
    if (pinned && lineOn) {
      const target = clamp(sy - lineTop, 0, travel);
      lineX += (target - lineX) * 0.14;
      if (Math.abs(target - lineX) < 0.3) lineX = target;
      const tr = `translate3d(${(-lineX).toFixed(1)}px,0,0)`;
      lineTrack.style.transform = tr;
      lineHead.style.transform = tr;
    }

    requestAnimationFrame(frameTick);
  }

  // keep keyboard focus visible inside the pinned track
  lineTrack.addEventListener('focusin', e => {
    if (!pinned) return;
    lineView.scrollLeft = 0;
    const card = e.target.closest('.card');
    if (!card) return;
    const want = clamp(card.offsetLeft - (vw - card.offsetWidth) / 2, 0, travel);
    scrollTo({ top: lineTop + want });
  });

  /* ---------------------------------------------------------
     fit the ring text to exactly one lap of the plate
     --------------------------------------------------------- */
  function fitRing() {
    const tp = $('[data-fit]');
    if (!tp || !tp.getComputedTextLength) return;
    const text = tp.parentNode;
    text.style.fontSize = '';
    const len = tp.getComputedTextLength();
    if (!len) return;
    const fs = parseFloat(getComputedStyle(text).fontSize) || 18;
    text.style.fontSize = `${(fs * +tp.dataset.fit) / len}px`;
  }

  /* ---------------------------------------------------------
     small screens: justify KOREAN / FRIED CHICKEN to the same width
     --------------------------------------------------------- */
  const mqWide = matchMedia('(min-width: 900px)');
  function fitHero() {
    const title = $('.hero__title');
    title.style.removeProperty('--f1');
    title.style.removeProperty('--f2');
    if (mqWide.matches) return;
    const probe = d.createElement('span');
    probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font-stretch:62%;font-size:100px;letter-spacing:-.015em';
    title.appendChild(probe);
    const em = t => { probe.textContent = t; return probe.getBoundingClientRect().width / 100; };
    const [a, b, c] = $$('.line > span', title).map(sp => em(sp.textContent));
    probe.remove();
    const W = title.clientWidth * 0.995;
    if (!a || !W) return;
    title.style.setProperty('--f1', `${(W / a).toFixed(2)}px`);
    title.style.setProperty('--f2', `${(W / (b + c + 0.2)).toFixed(2)}px`);
  }

  /* ---------------------------------------------------------
     boot
     --------------------------------------------------------- */
  let resizeT;
  addEventListener('resize', () => { clearTimeout(resizeT); resizeT = setTimeout(() => { fitHero(); measure(); marquees.forEach(m => m.build()); }, 160); });
  addEventListener('load', () => { measure(); marquees.forEach(m => m.build()); });
  mqPin.addEventListener('change', measure);

  const seen = (() => { try { return sessionStorage.getItem('cm-seen'); } catch (_) { return null; } })();
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const fontsReady = d.fonts && d.fonts.ready ? d.fonts.ready : Promise.resolve();

  measure();
  requestAnimationFrame(frameTick);

  fontsReady.then(() => { fitHero(); fitRing(); measure(); marquees.forEach(m => m.build()); });
  Promise.race([Promise.all([wait(reduce || seen ? 0 : 1050), fontsReady]), wait(2600)]).then(() => {
    html.classList.remove('is-loading');
    html.classList.add('is-loaded');
    try { sessionStorage.setItem('cm-seen', '1'); } catch (_) { /* private mode */ }
  });
})();
