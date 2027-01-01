/* Native Screens homepage enhancement. Keep main.js, motion.js and both original forms. */
(() => {
  'use strict';
  const get = (selector, parent = document) => parent.querySelector(selector);
  const all = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));
  const hero = get('#hero.hero-stage');
  const nav = get('#top .nav-container');
  if (!hero || !nav || hero.dataset.nsEnhanced) return;
  hero.dataset.nsEnhanced = 'true';

  const base = new URL('.', document.currentScript.src);
  const asset = file => new URL(file, base).href;
  const lineIcon = path => '<svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="'+path+'"/></svg>';
  const arrow = lineIcon('M5 12H19M12 5l7 7-7 7');
  const diagonal = lineIcon('M5 19 19 5M6 5h13v13');
  const make = (tag, cls) => Object.assign(document.createElement(tag), {className:cls});
  const reduced = window.matchMedia('(prefers-reduced-motion:reduce)');

  // Reuse the live logo and navigation. The source, alt text and link destinations stay intact.
  const logo = get('.hero-logo-big', hero);
  if (logo) {
    const home = make('a','ns-home');
    home.href = '#top';
    home.setAttribute('aria-label','Native Screens home');
    home.append(logo);
    nav.prepend(home);
  }
  const header = get('#top');
  const tint = () => header.classList.toggle('ns-tint', scrollY > 64);
  tint();
  window.addEventListener('scroll', tint, {passive:true});
  const menu = get('#navLinks'), toggle = get('#hamburger');
  if (menu && toggle) {
    toggle.setAttribute('aria-controls', menu.id);
    const sync = () => toggle.setAttribute('aria-expanded', String(menu.classList.contains('open')));
    sync();
    new MutationObserver(sync).observe(menu,{attributes:true,attributeFilter:['class']});
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.classList.contains('open')) {
        toggle.click();
        toggle.focus();
      }
    });
    document.addEventListener('click', event => {
      if (menu.classList.contains('open') && !nav.contains(event.target)) toggle.click();
    });
  }
  const phone = get('.nav-phone .phone-icon');
  if (phone && !phone.textContent.trim()) phone.innerHTML = lineIcon('M6 3H3q-1 0-1 2c1 9 8 16 17 17q2 0 2-1v-5l-5-2-2 2q-4-2-6-6l2-2-2-5Z');

  const actions = make('div','ns-actions');
  actions.innerHTML = '<a class="ns-primary" href="#quoteForm">Get a Free Estimate '+diagonal+'</a><a href="#gallery">Explore Our Work '+lineIcon('M12 4v16m-7-7 7 7 7-7')+'</a>';
  hero.append(actions);
  const heroForm = get('#quoteForm');
  if (heroForm) {
    // Keep the target available after the site's own success handler hides the form.
    const action = get('a', actions);
    const observe = () => {action.href = heroForm.hidden ? '#quoteSuccess' : '#quoteForm'};
    observe();
    new MutationObserver(observe).observe(heroForm,{attributes:true,attributeFilter:['hidden']});
  }

  const controls = make('div','ns-controls');
  controls.setAttribute('role','group');
  controls.setAttribute('aria-label','Outdoor living scenes');
  controls.innerHTML = '<span aria-live="polite" class="ns-scene"></span><button aria-label="Previous scene" type="button">'+arrow+'</button><button aria-label="Next scene" type="button">'+arrow+'</button>';
  hero.append(controls);
  const video = get('#heroVideo');
  const projectPhotos = getComputedStyle(hero).getPropertyValue('--ns-sunrise').trim();
  const labels = projectPhotos ? ['Pool enclosure','Screen installation','Poolside'] : ['Screened pool','Covered patio','Poolside'];
  let scene = 0;
  function update(change) {
    scene = (scene + change + labels.length) % labels.length;
    hero.dataset.nsScene = scene;
    get('.ns-scene',controls).textContent = labels[scene]+'  ·  0'+(scene+1)+' / 03';
    if (video) {
      if (scene === 2 && !reduced.matches && video.querySelector('source')) {
        video.play().catch(() => {});
      } else video.pause();
    }
  }
  all('button',controls).forEach((b,i)=>b.addEventListener('click',()=>update(i ? 1 : -1)));
  if (video) {
    video.addEventListener('play', () => {
      if (scene !== 2 || reduced.matches) video.pause();
    });
  }
  update(0);
  let start;
  hero.addEventListener('touchstart',event=>{
    start = event.target.closest('.ns-actions,.hero-corner,.ns-quick,.hero-reviews-widget,button,a,input') ? null : event.touches[0];
  },{passive:true});
  hero.addEventListener('touchend',event=>{
    if (!start) return;
    const end = event.changedTouches[0], dx = start.clientX-end.clientX;
    if (Math.abs(dx)>55 && Math.abs(dx)>1.6*Math.abs(end.clientY-start.clientY)) update(Math.sign(dx));
    start=null;
  },{passive:true});

  // The quick links point to existing service pages and inherit their current names.
  const quick = make('nav','ns-quick');
  quick.setAttribute('aria-label','Screen services');
  const icons = [
    ['pool-enclosures','pool'], ['screen-enclosures-patio','patio'], ['rescreens','rescreen'],
    ['aluminum-patio','roof'], ['super-gutters','gutter'], ['hurricane-shutters','shutters']
  ];
  for (const [slug,icon] of icons) {
    const link = get('#services .svc-card[href*="'+slug+'"]');
    if (!link) continue;
    const shortcut = make('a','ns-shortcut');
    shortcut.href = link.getAttribute('href');
    shortcut.innerHTML = '<svg viewBox="0 0 64 48" aria-hidden="true"><use href="'+asset('services.svg')+'#'+icon+'"/></svg>';
    shortcut.append(get('strong',link)?.textContent || link.textContent.trim());
    quick.append(shortcut);
  }
  if (quick.childElementCount === icons.length) hero.append(quick);

  // Enhance the existing gallery, including its real photos and original lightbox handler.
  const track = get('#sliderTrack');
  if (track && track.childElementCount) {
    const byPhoto = new Set();
    const photos = all('.slide-item',track).filter(item => {
      const src = get('img',item)?.getAttribute('src');
      if (!src || byPhoto.has(src)) {item.hidden=true;return false}
      byPhoto.add(src);return true;
    });
    if (photos.length) {
      // Feature a mix of finished projects and work in progress, retaining every unique photo.
      const featured = ['hero-bg.webp','job-59-t.webp','gallery-pool-4.webp','job-54-t.webp','gallery-work-1.webp','gallery-pool-5.webp'];
      const rank = item => {
        const file = get('img',item).src.split('/').pop();
        const i = featured.indexOf(file);
        return i === -1 ? featured.length : i;
      };
      photos.sort((a,b)=>rank(a)-rank(b));
      photos.forEach(item => track.append(item));
      track.classList.add('ns-gallery');
      photos.forEach(item => {
        item.tabIndex = 0;
        item.setAttribute('role','button');
        item.setAttribute('aria-label','Enlarge '+get('img',item).alt);
        item.addEventListener('keydown',event=>{
          if (event.key === 'Enter' || event.key === ' ') {event.preventDefault();item.click()}
        });
      });
      const bar = make('div','ns-gallery-tools');
      const prev = make('button','ns-gprev'), next = make('button','ns-gnext');
      const count = make('span','ns-count');
      count.setAttribute('aria-live','polite');
      let current=0;
      const show = direction => {
        const batches = Math.ceil(photos.length/6);
        current = (current+direction+batches)%batches;
        photos.forEach((photo,i)=>{photo.hidden=Math.floor(i/6)!==current});
        count.textContent = (current*6+1)+'–'+Math.min(current*6+6,photos.length)+' of '+photos.length;
      };
      [prev,next].forEach((button,i)=>{
        button.type='button';
        button.setAttribute('aria-label',(i?'Next':'Previous')+' project photos');
        button.innerHTML=arrow;
        button.addEventListener('click',()=>show(i ? 1 : -1));
      });
      bar.append(prev,count,next);
      if (photos.length>6) get('#gallery .gallery-header')?.append(bar);
      show(0);
    }
  }

  // Visualizer kept separate from the real project gallery.
  const gallery = get('#gallery');
  if (gallery) {
    const section = make('section','ns-compare');
    section.setAttribute('aria-label','Pool enclosure visualizer');
    section.innerHTML =
      '<div class="ns-comparison-intro"><p>Enclosure visualizer</p><span>Drag to see the difference a screen enclosure makes.</span></div>'+
      '<div class="ns-wipe"><img loading="lazy" decoding="async" alt="Screened pool deck" src="'+asset('pool.webp')+'">'+
      '<img class="ns-open" loading="lazy" decoding="async" alt="The same pool deck without screens" src="'+asset('open.webp')+'">'+
      '<div class="ns-handle" aria-hidden="true"><span>‹ &nbsp; ›</span></div>'+
      '<input aria-label="Compare open and screened pool deck" type="range" min="0" max="100" value="44"></div>';
    const range=get('input',section);
    const compare=()=>{
      section.style.setProperty('--split',range.value+'%');
      range.setAttribute('aria-valuetext',range.value+'% open, '+(100-range.value)+'% screened');
    };
    range.addEventListener('input',compare);
    compare();
    gallery.after(section);
  }
})();
