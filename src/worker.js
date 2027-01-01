/* The 3D Bao lives in his own thread: building him, getting his materials ready and every frame happen here, so the page, its taps and its voices never wait for him.
   page -> {cv,dpr,k} once · {tap} · {live:{w,h,rest},s,k,id} · {state} · {look:[x,y]} · {play,w,k,id} · {hid} · {stop}
   here -> 'ready' · {go:id} (the first new picture is on the canvas) · 'slow' · 'lost'
   Loaded in a page instead (only for making pictures) the same file gives window.BAO3D. Build: esbuild src/worker.js --bundle --minify --format=iife --outfile=bao3d.js (three 0.188) */
import {Show} from './show.js';
if(typeof document=='undefined'){
  const mk=()=>new OffscreenCanvas(1,1),say=m=>postMessage(m);self.window=self;
  self.document={hidden:false,createElement:mk,createElementNS:mk,dispatchEvent:e=>say(e.type=='baoslow'?'slow':'lost')};
  if(!self.requestAnimationFrame){self.requestAnimationFrame=f=>setTimeout(()=>f(performance.now()),16);self.cancelAnimationFrame=clearTimeout}
  let b=null,tap=-1e3;const go=id=>requestAnimationFrame(()=>say({go:id})),
    /* small steps with room for the page's own pictures between them, and none within half a second of a tap: the graphics chip is shared */
    steps=(g,end)=>{const f=()=>{const w=520-(performance.now()-tap);if(w>0)return setTimeout(f,w);try{if(g.next().done)end();else setTimeout(f,16)}catch(x){say('lost')}};f()};
  onmessage=e=>{const m=e.data;try{
    if(m.tap)tap=performance.now();
    else if(m.cv){self.devicePixelRatio=m.dpr;b=Object.create(Show.prototype);steps(b.build(m.cv),()=>steps(b.warm(m.k),()=>say('ready')))}
    else if('hid' in m)document.hidden=m.hid;
    else if(!b)return;
    else if(m.live){b.live(m.live,null,m.s,m.k);go(m.id)}
    else if(m.state)b.want(m.state);
    else if(m.look)b.look(m.look[0],m.look[1]);
    else if(m.play){b.play(null,m.play,m.k,m.w);go(m.id)}
    else if(m.stop)b.stop();
  }catch(x){say('lost')}}}
