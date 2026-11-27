/* The ride: three tap-to-play stop-motion cards (12 fps, stepped "pop" curve, like the rest of the site).
   Nothing moves until it's tapped; every tap plays it again from the start. */
(() => {
  const FPS = 12;
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = s => document.getElementById(s);
  const now = () => performance.now();
  const clamp = (v,a=0,b=1) => Math.max(a,Math.min(b,v));
  const pop = k => { if(k<=0) return 0; if(k>=1) return 1; return [0,.35,1.25,.88,1.06,1][Math.min(5,Math.floor(k*6))]; };
  const ease = k => k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
  const seg = (k,a,b) => clamp((k-a)/(b-a));

  if (matchMedia('(pointer:fine)').matches) document.querySelectorAll('.tapword').forEach(el => el.textContent = 'Click');

  /* a tiny frame loop that only runs while a card is playing */
  const cards = [];
  let ticking = false;
  function tick(){
    let busy = false;
    for (const c of cards) {
      if (c.t0 < 0) continue;
      const k = REDUCED ? 1 : clamp((now()-c.t0)/c.dur);
      c.draw(k, c);
      if (k < 1) busy = true;
      else { c.t0 = -1; c.btn.classList.remove('playing'); c.btn.classList.add('back'); setTimeout(() => c.btn.classList.remove('back'), 600); }
    }
    if (busy) setTimeout(tick, 1000/FPS); else ticking = false;
  }
  function card(btn, dur, draw, init){
    const c = {t0:-1, dur, draw, frame:0, btn:$(btn)};
    cards.push(c); if (init) init(c); draw(0, c);
    c.btn.addEventListener('click', () => { c.t0 = now(); c.frame = 0; c.btn.classList.remove('back'); c.btn.classList.add('playing'); if (!ticking) { ticking = true; tick(); } });
    return c;
  }

  /* desktop: the play button shows only while the mouse is over a picture, and follows the mouse */
  document.querySelectorAll('.play').forEach(btn => {
    const move = e => { if (e.pointerType !== 'mouse') return; const r = btn.getBoundingClientRect();
      btn.style.setProperty('--mx', (e.clientX - r.left) + 'px'); btn.style.setProperty('--my', (e.clientY - r.top) + 'px'); };
    btn.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse') return; move(e); btn.classList.add('hovering'); });
    btn.addEventListener('pointermove', move);
    btn.addEventListener('pointerleave', () => btn.classList.remove('hovering'));
  });

  /* 01 Seal it: the top folds down, the seal drops across the fold, the stamp thunks, "Sealed ✓" */
  const flap=$('s1flap'), face=$('s1flapFace'), inside=$('s1inside'), crease=$('s1crease'), sticker=$('s1sticker'), stamp=$('s1stamp'), badge1=$('s1badge');
  card('play1', 2600, k => {
    const f = pop(seg(k,.05,.38));                       // fold: 1 (standing open) → -0.62 (folded over)
    const s = 1 - 1.55*f;
    flap.setAttribute('transform', `translate(0 96) scale(1 ${s.toFixed(3)}) translate(0 -96)`);
    face.setAttribute('fill', s < 0 ? '#D8AE78' : '#C99A64');
    inside.setAttribute('opacity', s > .15 ? 1 : 0);
    crease.setAttribute('opacity', s < 0 ? 1 : 0);
    const d = pop(seg(k,.4,.66));                        // the seal drops in
    sticker.setAttribute('opacity', d > 0 ? 1 : 0);
    sticker.setAttribute('transform', `translate(0 ${(-110*(1-d)).toFixed(1)})`);
    const st = pop(seg(k,.68,.82));                      // stamp
    stamp.setAttribute('opacity', st > 0 ? 1 : 0);
    stamp.setAttribute('transform', `translate(160 104) scale(${(st>0 ? 1+(1-st)*.9 : 1).toFixed(2)}) translate(-160 -104)`);
    const b = pop(seg(k,.84,1));
    badge1.setAttribute('opacity', b > 0 ? 1 : 0);
    badge1.setAttribute('transform', `translate(265 76) scale(${b.toFixed(2)}) translate(-265 -76)`);
  });

  /* 02 Ride it: wheels turn, the road and the street go by, the van bobs, km tick up, bites stay at 0 */
  const posts=$('s2posts'), dash=$('s2dash'), speed=$('s2speed'), van=$('s2van'), w1=$('s2w1'), w2=$('s2w2'), km=$('s2km'), pill=$('s2pill');
  const NS='http://www.w3.org/2000/svg', postEls=[];
  for (let i=0;i<5;i++){
    const g=document.createElementNS(NS,'g');
    g.innerHTML = i%2 ? '<rect x="-3" y="-58" width="6" height="58" rx="2"/><rect x="-3" y="-58" width="22" height="5" rx="2"/><circle cx="18" cy="-52" r="5"/>'
                      : '<circle cx="0" cy="-16" r="16"/><circle cx="18" cy="-10" r="11"/>';
    posts.appendChild(g); postEls.push(g);
  }
  let rideKm=0, wheel=0, road=0, street=0;
  const placePosts=()=>postEls.forEach((g,i)=>{ const x=((i*84 - street)%420+420)%420 - 40; g.setAttribute('transform',`translate(${x.toFixed(1)} 166)`); });
  placePosts();
  card('play2', 3200, (k, c) => {
    if (k === 0 && c.t0 < 0) return;
    const v = Math.min(1, k/.15, (1-k)/.22);             // pull away, cruise, roll to a stop
    const go = k < 1 ? v : 0;
    wheel += 52*go; road += 17*go; street += 26*go; rideKm += .1*go;
    w1.setAttribute('transform', `translate(110 172) rotate(${wheel.toFixed(0)})`);
    w2.setAttribute('transform', `translate(220 172) rotate(${wheel.toFixed(0)})`);
    dash.setAttribute('stroke-dashoffset', road.toFixed(1));
    placePosts();
    c.frame++;
    const bob = go > .2 ? (c.frame%2 ? -1.6 : 0) : 0;
    van.setAttribute('transform', `translate(0 ${bob}) rotate(${(go>.2 && k<.2 ? -1.2 : k>.8 && k<1 ? .8 : 0)} 160 170)`);
    speed.setAttribute('opacity', go > .5 ? (c.frame%2 ? 1 : .55) : 0);
    speed.setAttribute('transform', `translate(${c.frame%2 ? -4 : 0} 0)`);
    km.textContent = rideKm.toFixed(1);
    pill.setAttribute('transform', k >= 1 ? 'translate(100 27) scale(1.08) translate(-100 -27)' : '');
    if (k >= 1) setTimeout(() => pill.setAttribute('transform',''), 160);
  });

  /* 03 Rip 2 Eat: the tab peels off, the rip runs up the middle, the halves open with a gap, crumbs pop */
  const L=$('s3left'), R=$('s3right'), tab=$('s3tab'), crumbsG=$('s3crumbs'), badge3=$('s3badge'), open3=$('s3open');
  const CR=[...Array(9)].map((_,i)=>{ const r=document.createElementNS(NS,'rect'); const s=4+(i%3)*2; r.setAttribute('width',s); r.setAttribute('height',s); r.setAttribute('rx',1.5); r.setAttribute('fill',['#FFD12E','#FFFDF6','#3ED6A0'][i%3]); r.setAttribute('opacity',0); crumbsG.appendChild(r); return {r, vx:(i-4)*2.2+(i%2?1:-1), vy:-7-(i%4)*2}; });
  card('play3', 2800, k => {
    const t = pop(seg(k,.02,.24));                       // the tab peels and drops away
    tab.setAttribute('transform', `translate(${(10*t).toFixed(1)} ${(26*t + (k>.24 ? 60*ease(seg(k,.24,.45)) : 0)).toFixed(1)}) rotate(${(24*t).toFixed(1)} 134 190)`);
    tab.setAttribute('opacity', k > .45 ? 0 : 1);
    const r = ease(seg(k,.26,.78));                      // the rip runs up: the halves swing apart from the top,
    const a = 6*r, gap = 2.2*r;                        // and end a little apart all the way up: two edges, never closed
    L.setAttribute('transform', `translate(${(-gap).toFixed(2)} 0) rotate(${a.toFixed(2)} 160 14)`);
    R.setAttribute('transform', `translate(${gap.toFixed(2)} 0) rotate(${(-a).toFixed(2)} 160 14)`);
    open3.setAttribute('stroke-width', (22*r).toFixed(1));
    const c = seg(k,.62,1);                              // crumbs jump out of the opening
    CR.forEach((p,i)=>{ const f=Math.floor(c*12); const x=160+p.vx*f, y=150+p.vy*f+1.6*f*f; p.r.setAttribute('x',x.toFixed(1)); p.r.setAttribute('y',y.toFixed(1)); p.r.setAttribute('opacity', c>0 && c<1 && y<225 ? 1 : 0); });
    const b = pop(seg(k,.8,1));
    badge3.setAttribute('opacity', b > 0 ? 1 : 0);
    badge3.setAttribute('transform', `translate(110 27) scale(${b.toFixed(2)}) translate(-110 -27)`);
  });
})();
