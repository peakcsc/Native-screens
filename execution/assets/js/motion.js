/* Native Screens motion layer */
(function(){
  var rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var d=document,root=d.documentElement;
  // scroll progress bar (4)
  var bar=d.createElement('div');bar.className='ns-progress';bar.setAttribute('aria-hidden','true');d.body.appendChild(bar);
  var par=d.querySelector('.hero-video')||d.querySelector('.svc-hero figure img');
  if(par&&!rm&&matchMedia('(min-width:861px)').matches)par.classList.add('ns-parallax');
  var tick=false;
  function onScroll(){if(tick)return;tick=true;requestAnimationFrame(function(){
    var h=root.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?scrollY/h:0)+')';
    if(par&&par.classList.contains('ns-parallax')&&scrollY<innerHeight*1.2)par.style.transform='translate3d(0,'+(scrollY*0.25)+'px,0) scale(1.08)'; // parallax (3)
    tick=false;});}
  addEventListener('scroll',onScroll,{passive:true});onScroll();
  if(rm||!('IntersectionObserver' in window))return;
  // section + scroll reveals (1,4) with stagger
  root.classList.add('ns-m');
  var sel='.section-eyebrow,.section-title,.section-sub,.svc-card,.review-card,.trust-point,.area-column,.faq-item,.price-strip > *,.gallery-header,.gallery-footer,.social-links,main h2,.quick-facts,.svc-gallery figure,.svc-options > *,.guide-list li,.pg-item,.guide-table-wrap';
  var els=[].slice.call(d.querySelectorAll(sel)).filter(function(e){var r=e.getBoundingClientRect();var pr=e.parentElement;return r.top>innerHeight*0.9&&!e.closest('.hero,.site-header,.svc-hero')&&!(pr.scrollWidth>pr.clientWidth+4)});
  els.forEach(function(e){var p=e.parentElement,i=[].indexOf.call(p.children,e);e.style.setProperty('--d',Math.min(i,6)*0.07+'s');e.classList.add('ns-reveal');});
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('ns-in');io.unobserve(x.target);}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
  els.forEach(function(e){io.observe(e)});
  // cursor interactions (5): spotlight + gentle tilt + magnetic buttons
  if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
  d.querySelectorAll('.svc-card,.review-card').forEach(function(c){
    c.addEventListener('pointermove',function(ev){var r=c.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width,y=(ev.clientY-r.top)/r.height;
      c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');
      c.style.transform='perspective(900px) rotateX('+((.5-y)*5)+'deg) rotateY('+((x-.5)*5)+'deg) translateY(-4px)';});
    c.addEventListener('pointerleave',function(){c.style.transform='';});
  });
  d.querySelectorAll('.btn,.social-link').forEach(function(b){
    b.addEventListener('pointermove',function(ev){var r=b.getBoundingClientRect();b.style.transform='translate('+((ev.clientX-r.left-r.width/2)*.15)+'px,'+((ev.clientY-r.top-r.height/2)*.25)+'px)';});
    b.addEventListener('pointerleave',function(){b.style.transform='';});
  });
})();
