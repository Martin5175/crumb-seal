/* Crumb Seal story engine for the Fry Box and Boxes & Bowls pages.
   Same rules as the home page: the story screen is a locked sequence, one scroll gesture moves one step,
   steps play at a stop-motion frame rate, and after the last step the next scroll releases the page.
   Clicking the story screen makes the sticker-style rip. Nothing moves on its own. */
window.CS = (() => {
  const FPS = 12;
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const now = () => performance.now();
  const clamp = (v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  const pop = k => { if(k<=0) return 0; if(k>=1) return 1; return [0,.35,1.25,.88,1.06,1][Math.min(5,Math.floor(k*6))]; };
  const ease = k => k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
  const hump = k => Math.sin(Math.PI*clamp(k));
  const rnd = a => (Math.random()*2-1)*a;

  /* stepped tweens */
  const tw = {};
  function setT(n,to,dur=500,delay=0){ if(tw[n] && tw[n].to===to) return; const c=val(n); tw[n]={from:c,to,t0:now()+(REDUCED?0:delay),dur:REDUCED?1:dur}; }
  function jump(n,to){ tw[n]={from:to,to,t0:0,dur:1}; }
  function val(n){ const t=tw[n]; if(!t) return 0; const k=clamp((now()-t.t0)/t.dur); return t.from+(t.to-t.from)*k; }

  const atTop = () => scrollY <= 2;
  /* phones and portrait tablets: copy on top, the scene fills the rest of the screen */
  const STACK = matchMedia('(max-aspect-ratio: 9/10), (max-width: 600px)');
  /* never rip or drop crumbs on these */
  const NO_RIP = 'a,button,input,textarea,label,nav,header,[role=button],.no-rip';

  /* steps: pos = scroll distance of each step in "full scrolls" (½ allowed) */
  function steps({pos, onStep, start=0}){
    const UNIT=160, LAST=pos.length-1;
    let cur=start, g=null;
    const release=()=>scrollTo({top:innerHeight, behavior:REDUCED?'auto':'smooth'});
    function goTo(i){ i=Math.max(0,Math.min(LAST,i)); if(i===cur) return; const prev=cur; cur=i; onStep(cur,prev); }
    function feed(dy){
      const t=now();
      if(!g || t-g.t>220) g={start:cur,acc:0,t,released:false};
      g.t=t; g.acc+=dy;
      const p0=pos[g.start], want=clamp(p0+g.acc/UNIT,p0-1,p0+1);
      if(g.acc>0){
        if(g.start===LAST){ if(!g.released && g.acc>UNIT*.35){ g.released=true; release(); } return; }
        let i=g.start; while(i<LAST && pos[i+1]<=want+.12 && pos[i+1]-p0<=1.001) i++;
        if(i>cur) goTo(i);
      } else {
        let i=g.start; while(i>0 && pos[i-1]>=want-.12 && p0-pos[i-1]<=1.001) i--;
        if(i<cur) goTo(i);
      }
    }
    addEventListener('wheel', e=>{
      if(!atTop()) return;
      e.preventDefault();
      feed(e.deltaY*(e.deltaMode===1?33:e.deltaMode===2?innerHeight:1));
    }, {passive:false});
    /* touch: one swipe = one full step (no half steps on a phone). Up = next, down = back.
       After the last step, the next swipe up releases the page. */
    const fwd=()=>{ if(cur===LAST) return release(); let i=cur+1; while(i<LAST && pos[i]%1) i++; goTo(i); };
    const back=()=>{ let i=cur-1; while(i>0 && pos[i]%1) i--; goTo(i); };
    onSwipe(dir=>dir>0?fwd():back());
    canBack=()=>cur>0;
    addEventListener('keydown', e=>{
      if(!atTop() || e.target.closest('input,textarea,button,a,[role=button]')) return;
      const fwd=['ArrowDown','PageDown',' '].includes(e.key), back=['ArrowUp','PageUp'].includes(e.key);
      if(!fwd&&!back) return; e.preventDefault();
      if(fwd){ if(cur===LAST) release(); else goTo(cur+1); } else goTo(cur-1);
    });
    onStep(cur,-1);
    return { get cur(){return cur;}, goTo, LAST };
  }

  /* crumbs */
  const layer=document.getElementById('crumbs'); let crumbs=[];
  const colors=['#FFD12E','#FFFDF6','#3ED6A0'];
  function crumb(x,y,vx,vy,life){
    if(crumbs.length>70) crumbs.shift().el.remove();
    const el=document.createElement('div'); el.className='crumb';
    const s=5+Math.random()*7; el.style.width=el.style.height=s+'px';
    el.style.background=colors[(Math.random()*3)|0]; el.style.transform=`translate(${x}px,${y}px)`;
    layer.appendChild(el); crumbs.push({el,x,y,vx,vy,r:Math.random()*90,life});
  }
  function burst(x,y,n){ for(let i=0;i<n;i++){ const a=Math.random()*Math.PI*2, v=4+Math.random()*8; crumb(x,y,Math.cos(a)*v,Math.sin(a)*v-5,14+((Math.random()*9)|0)); } }

  /* the rip, like the sticker's rip line */
  const rl=document.getElementById('cracks'), NS='http://www.w3.org/2000/svg';
  let rips=[];
  const GAP=[0,0,4,8,11,11,11,9,7,5,4,4,4], DOTS=[1,1,.6,.2,0,0,0,0,0,0,0,0,0], OP=[1,1,1,1,1,1,1,1,1,1,.7,.4,.15];
  function ripAt(x,y,n=14){
    const L=95+Math.random()*35, ang=(Math.random()-.5)*70;
    const grp=document.createElementNS(NS,'g'); grp.setAttribute('transform',`translate(${x} ${y}) rotate(${ang.toFixed(1)})`);
    const mk=(fill,stroke)=>{ const p=document.createElementNS(NS,'path'); p.setAttribute('fill',fill); if(stroke){ p.setAttribute('stroke',stroke); p.setAttribute('stroke-width','1.6'); p.setAttribute('stroke-linejoin','round'); p.setAttribute('stroke-linecap','round'); } return p; };
    const slit=mk('rgba(14,30,92,.62)'), eTop=mk('none','#FFFDF6'), eBot=mk('none','#FFFDF6');
    const perf=document.createElementNS(NS,'path'); perf.setAttribute('d',`M${-L/2},0 H${L/2}`);
    perf.setAttribute('stroke','#FFFDF6'); perf.setAttribute('stroke-width','2.4'); perf.setAttribute('stroke-linecap','round'); perf.setAttribute('stroke-dasharray','0.1 6'); perf.setAttribute('fill','none');
    grp.append(slit,eTop,eBot,perf); rl.appendChild(grp);
    rips.push({g:grp,slit,eTop,eBot,perf,L,f:0,x,y,ang,n});
  }
  /* the rip is two torn edges: they open up in the middle and run toward each other at the ends,
     but never meet (no closed, rounded ends). A thin gap stays visible all the way along. */
  function drawRip(r){
    const gap=GAP[r.f], half=r.L/2, xs=[]; for(let x=-half;x<=half+.01;x+=2.5) xs.push(x);
    const tooth=(x,ph)=>{ const m=((x+half+ph)%10+10)%10; return (m>2.5&&m<7.5)?2.2:0; };   // flat-topped teeth, like the sticker edge
    const w=x=>gap/2*(.42+.58*Math.pow(1-Math.pow(x/half,2),.75)) + (gap>0?1.2:0);   // wide in the middle, still clearly apart at the ends
    const o=Math.min(1,gap/3);
    const up=xs.map(x=>[x,-w(x)-tooth(x,0)*o*(w(x)/(gap/2||1))]);
    const dn=xs.map(x=>[x, w(x)+tooth(x,5)*o*(w(x)/(gap/2||1))]);
    const f=p=>p[0].toFixed(1)+','+p[1].toFixed(1), line=a=>'M'+f(a[0])+a.slice(1).map(p=>' L'+f(p)).join('');
    if(gap>0){
      r.slit.setAttribute('d', line(up)+dn.slice().reverse().map(p=>' L'+f(p)).join('')+' Z');
      r.eTop.setAttribute('d', line(up)); r.eBot.setAttribute('d', line(dn));
    } else { r.slit.setAttribute('d','M0,0'); r.eTop.setAttribute('d','M0,0'); r.eBot.setAttribute('d','M0,0'); }
    r.perf.setAttribute('opacity',DOTS[r.f]);
    r.g.setAttribute('opacity',OP[r.f]);
  }
  addEventListener('pointerdown', e=>{
    if(e.pointerType!=='mouse' || e.button!==0 || REDUCED || !atTop()) return;   // touch rips on tap, below
    if(e.target.closest(NO_RIP)) return;
    ripAt(e.clientX,e.clientY);
  });

  /* touch on the story screen: a swipe moves the story, a tap (not on a link or button) rips */
  const swipeFns=[], tapFns=[], moveFns=[];
  function onSwipe(fn){ swipeFns.push(fn); }
  let canBack=()=>false;
  function onTap(fn){ tapFns.push(fn); }
  function onTouchMove(fn){ moveFns.push(fn); }
  let tg=null;
  addEventListener('touchstart', e=>{
    if(e.touches.length!==1){ tg=null; return; }
    const t=e.touches[0];
    tg={x0:t.clientX,y0:t.clientY,t0:now(),top:atTop(),used:false,moved:false,target:e.target};
  }, {passive:true});
  addEventListener('touchmove', e=>{
    if(!tg) return;
    const t=e.touches[0], dx=t.clientX-tg.x0, dy=tg.y0-t.clientY;
    if(Math.hypot(dx,dy)>10) tg.moved=true;
    if(!tg.top || !atTop()) return;          // started below the story: normal scrolling
    if(tg.native===undefined) tg.native = dy<0 && !canBack();   // pulling down with nothing to go back to: pull-to-refresh
    if(tg.native) return;
    e.preventDefault();
    moveFns.forEach(fn=>fn(t.clientX,t.clientY));
    if(tg.used || Math.abs(dy)<28 || Math.abs(dy)<Math.abs(dx)) return;
    tg.used=true; swipeFns.forEach(fn=>fn(dy>0?1:-1));
  }, {passive:false});
  addEventListener('touchend', ()=>{
    const g=tg; tg=null;
    if(!g || g.moved || !g.top || !atTop() || now()-g.t0>600) return;
    if(g.target.closest && g.target.closest(NO_RIP)) return;
    tapFns.forEach(fn=>fn(g.x0,g.y0));
    if(!REDUCED) ripAt(g.x0,g.y0);
  });
  addEventListener('touchcancel', ()=>{ tg=null; });

  /* the story screen scrolls away with the page */
  const stage=document.getElementById('stage');
  const onScroll=()=>{ stage.style.transform='translateY('+(-Math.min(scrollY,innerHeight*1.2))+'px)'; stage.style.visibility=scrollY>innerHeight*1.25?'hidden':''; };
  addEventListener('scroll', onScroll, {passive:true}); addEventListener('resize', onScroll);
  if('scrollRestoration' in history) history.scrollRestoration='manual';

  /* mouse position for parallax */
  const mouse={x:.5,y:.5};
  addEventListener('pointermove', e=>{ mouse.x=e.clientX/innerWidth; mouse.y=e.clientY/innerHeight; }, {passive:true});

  /* nav items drop in once */
  function navIn(k){ document.querySelectorAll('nav .ni').forEach((a,i)=>{ const v=pop(clamp(k*1.6-.3-i*.15)); a.style.opacity=v?1:0; a.style.transform=v>=1?'none':`translateY(${(1-v)*-30}px)`; a.style.pointerEvents=v?'auto':'none'; }); }

  function loop(render){
    const tick=()=>{
      try{
        if(scrollY>innerHeight*1.25){            // the story is off screen: rest, keep the main thread free for scrolling
          if(crumbs.length){ crumbs.forEach(c=>c.el.remove()); crumbs=[]; }
          if(rips.length){ rips.forEach(k=>k.g.remove()); rips=[]; }
          setTimeout(tick,1000/FPS); return;
        }
        if(innerWidth && innerHeight) render();
        crumbs=crumbs.filter(c=>{ c.vy+=2.2; c.x+=c.vx; c.y+=c.vy; c.r+=37; c.life--; c.el.style.transform=`translate(${c.x}px,${c.y}px) rotate(${c.r}deg)`; c.el.style.opacity=c.life<4?.4:1; if(c.life<=0){c.el.remove();return false} return true; });
        rips=rips.filter(k=>{
          if(k.f>=GAP.length){ k.g.remove(); return false; }
          drawRip(k);
          if(k.f===2){ const a=k.ang*Math.PI/180; for(let i=0;i<k.n;i++){ const t=(Math.random()-.5)*k.L*.6; crumb(k.x+Math.cos(a)*t,k.y+Math.sin(a)*t,(Math.random()-.5)*7,-5-Math.random()*7,14+((Math.random()*8)|0)); } }
          k.f++; return true;
        });
      }catch(err){ console.error(err); }
      setTimeout(tick,1000/FPS);
    };
    scrollTo(0,0); onScroll(); tick();
  }

  return { STACK, onTap, onTouchMove, setT, jump, val, pop, ease, hump, clamp, rnd, steps, loop, burst, crumb, navIn, mouse, atTop, REDUCED, now };
})();
