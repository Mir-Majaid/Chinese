import {Scene,PerspectiveCamera,Group,Mesh,SphereGeometry,LatheGeometry,TorusGeometry,CylinderGeometry,PlaneGeometry,Vector2,Color,MeshBasicMaterial,DoubleSide} from 'three';
import {V,PI,cl,mix,sm,phys,renderer,lights,limb,radial} from './bun.js';
import {Model,add,tex} from './model.js';
import {STATES,DOWN} from './poses.js';
const E={io:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,o:t=>1-Math.pow(1-t,3),i:t=>t*t,l:t=>t,s:sm,back:t=>{const c=1.9;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)}};
/* track: [[time,value,ease into this key]...] */
function K(t,k){if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(t<k[i][0]){const a=k[i-1],b=k[i];return mix(a[1],b[1],E[b[2]||'s']((t-a[0])/(b[0]-a[0])))}return k[k.length-1][1]}
const SC=.74;
class Show{
  /* cv = the canvas of a page, drawn from a worker. Without it he makes his own canvas: only for making the pictures */
  constructor(cv){for(const _ of this.build(cv));}
  *build(cv){
    const r=this.r=renderer(Math.min(2.5,Math.max(2,window.devicePixelRatio||1)),cv);this.cv=r.domElement;this.wk=!!cv;if(!cv){this.cv.className='bao3d';this.cv.setAttribute('aria-hidden','true')}this.cv.addEventListener('webglcontextlost',()=>{this.stop();if(!cv)this.cv.remove();if(one===this)one=null;document.dispatchEvent(new Event('baolost'))});
    const S=this.scene=new Scene();lights(r,S);this.cam=new PerspectiveCamera(24,1,.1,80);yield;
    this.root=new Group();S.add(this.root);this.jmp=new Group();this.root.add(this.jmp);this.spin=new Group();this.jmp.add(this.spin);const b=this.b=new Model();b.g.position.y=-.86;this.spin.add(b.g);this.root.scale.setScalar(SC);yield;
    this.steamer();yield;this.drum();yield;this.sky();yield;
    this.shM=new MeshBasicMaterial({map:radial([[0,'rgba(60,42,24,.5)'],[.35,'rgba(60,42,24,.28)'],[.7,'rgba(60,42,24,.07)'],[1,'rgba(60,42,24,0)']],256),transparent:true,depthWrite:false});
    this.sh=[0,1].map(()=>{const m=new Mesh(new PlaneGeometry(2.5,2.1),this.shM.clone());m.rotation.x=-PI/2;m.position.y=.004;S.add(m);return m});
    const pt=radial([[0,'rgba(255,255,255,.9)'],[.45,'rgba(248,250,252,.5)'],[.8,'rgba(236,242,248,.1)'],[1,'rgba(230,238,246,0)']]),pd=radial([[0,'rgba(196,184,170,.75)'],[.45,'rgba(200,188,174,.4)'],[1,'rgba(205,195,182,0)']]);
    this.puffs=[...Array(34)].map((_,i)=>{const m=new Mesh(new PlaneGeometry(.8,.8),new MeshBasicMaterial({map:i<24?pt:pd,transparent:true,opacity:0,depthWrite:false,toneMapped:false}));m.visible=false;S.add(m);return{m,a:9,v:V(),w:i<24}});
    this.size(320,340);
  }
  size(w,h){const pr=Math.min(2.5,Math.max(2,window.devicePixelRatio||1));if(this.w===w&&this.h===h&&this.pr===pr)return;this.w=w;this.h=h;if(this.pr!==pr){this.pr=pr;this.r.setPixelRatio(pr)}this.r.setSize(w,h,false);this.cam.aspect=w/h;this.cam.updateProjectionMatrix()}
  outfit(k){this.b.outfit(k)}
  names(){return['pop','drum','sky']}
  /* bamboo steamer */
  steamer(){const G=this.st=new Group();this.scene.add(G);const wv=tex(512,128,(x,w,h)=>{x.fillStyle='#e9c07c';x.fillRect(0,0,w,h);for(let i=0;i<16;i++)for(let j=0;j<4;j++){const o=(i+j)%2;x.fillStyle=o?'#f2cf90':'#d9a75d';x.fillRect(i*32+1,j*32+1,30,30);x.fillStyle='rgba(110,64,18,.28)';o?x.fillRect(i*32,j*32+28,32,4):x.fillRect(i*32+28,j*32,4,32);x.fillStyle='rgba(255,244,214,.5)';x.fillRect(i*32+4,j*32+5,o?24:4,o?3:22)}},5,1);
    const side=phys('#ffffff',{map:wv,roughness:.55,clearcoat:.25,side:DoubleSide}),rim=phys('#dba459',{roughness:.45,clearcoat:.4}),dk=phys('#b57a37',{roughness:.6});
    const w=add(G,new CylinderGeometry(1.16,1.12,.66,96,1,true),side);w.position.y=.38;[[.07,1.15],[.7,1.19]].forEach(([y,r])=>{const t=add(G,new TorusGeometry(r,.062,16,110),rim);t.rotation.x=PI/2;t.position.y=y});const fl=add(G,new CylinderGeometry(1.1,1.1,.05,72),dk);fl.position.y=.5;const cl0=add(G,new CylinderGeometry(1.0,1.02,.03,72),phys('#fffaf0',{roughness:.95}));cl0.position.y=.54;
    const Ld=this.lid=new Group();this.scene.add(Ld);const pts=[];for(let i=0;i<=20;i++){const a=i/20;pts.push(new Vector2(Math.max(.001,1.14*a),.34*(1-a*a)))}const lw=tex(256,256,(x)=>{x.fillStyle='#efc887';x.fillRect(0,0,256,256);for(let i=0;i<8;i++)for(let j=0;j<8;j++){x.fillStyle=(i+j)%2?'#f6d79c':'#dcab62';x.fillRect(i*32+1,j*32+1,30,30);x.fillStyle='rgba(110,64,18,.22)';(i+j)%2?x.fillRect(i*32,j*32+28,32,4):x.fillRect(i*32+28,j*32,4,32)}},7,2);
    add(Ld,new LatheGeometry(pts,96),phys('#ffffff',{map:lw,roughness:.55,clearcoat:.25,side:DoubleSide}));const lr=add(Ld,new CylinderGeometry(1.17,1.17,.16,96,1,true),side);lr.position.y=-.04;const t=add(Ld,new TorusGeometry(1.17,.055,16,100),rim);t.rotation.x=PI/2;t.position.y=-.1;const kn=add(Ld,new TorusGeometry(.13,.045,14,36),rim);kn.position.y=.42}
  /* big red drum */
  drum(){const G=this.dr=new Group();this.scene.add(G);const pts=[];for(let i=0;i<=24;i++){const u=i/24*2-1;pts.push(new Vector2(1.02+.2*(1-u*u),.52+u*.5))}const red=phys('#e4281d',{roughness:.22,clearcoat:1,clearcoatRoughness:.06}),gold=phys('#ffc93a',{metalness:.5,roughness:.22,clearcoat:.8,emissive:new Color('#ff9d00'),emissiveIntensity:.2});add(G,new LatheGeometry(pts,96),red);
    this.skin=add(G,new CylinderGeometry(1.03,1.03,.05,96),phys('#fff1d6',{roughness:.6,clearcoat:.2}));this.skin.position.y=1.03;[1.0,.04].forEach(y=>{const t=add(G,new TorusGeometry(1.035,.05,16,110),gold);t.rotation.x=PI/2;t.position.y=y});for(let i=0;i<26;i++)[.9,.15].forEach(y=>{const a=i/26*2*PI,s=add(G,new SphereGeometry(.043,14,10),gold);s.position.set(Math.sin(a)*1.095,y,Math.cos(a)*1.095)});
    const pc=tex(256,256,(x)=>{x.fillStyle='#ffd24a';x.beginPath();x.arc(128,128,122,0,7);x.fill();x.fillStyle='#d8231a';x.beginPath();x.arc(128,128,106,0,7);x.fill();x.fillStyle='#ffe08a';x.font='900 150px "Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('棒',128,138)});const g=new PlaneGeometry(.6,.6,24,20),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),yy=p.getY(i),r=1.02+.2*(1-(yy/.5)**2)+.02;p.setXYZ(i,Math.sin(x/r)*r,yy+.52,Math.cos(x/r)*r)}g.computeVertexNormals();add(G,g,phys('#ffffff',{map:pc,transparent:true,roughness:.35,clearcoat:.8}),false)}
  /* sky lantern */
  sky(){const G=this.sk=new Group();this.scene.add(G);const pts=[];for(let i=0;i<=30;i++){const u=i/30;pts.push(new Vector2(u>.97?.001:mix(.52,.82,sm(cl(u/.6)))*Math.sqrt(Math.max(.0001,1-Math.pow(cl((u-.6)/.4),2.4))),u*1.7))}
    const tx=tex(512,512,(x)=>{const g=x.createLinearGradient(0,512,0,0);g.addColorStop(0,'#fff3b0');g.addColorStop(.35,'#ffb347');g.addColorStop(1,'#f0552e');x.fillStyle=g;x.fillRect(0,0,512,512);x.fillStyle='rgba(150,30,10,.85)';x.font='900 120px "Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif';x.textAlign='center';x.textBaseline='middle';[0,256].forEach(o=>{x.fillText('加',o+128,205);x.fillText('油',o+128,335)})});tx.offset.x=.25;
    add(G,new LatheGeometry(pts,72),phys('#ffffff',{map:tx,emissive:new Color('#ffffff'),emissiveMap:tx,emissiveIntensity:.62,roughness:.8,side:DoubleSide}));const r=add(G,new TorusGeometry(.52,.025,12,64),phys('#b57a37',{roughness:.6}));r.rotation.x=PI/2;const fl=add(G,new SphereGeometry(.12,20,16),new MeshBasicMaterial({color:'#fff6c8',toneMapped:false}),false);fl.position.y=.12;fl.scale.y=1.5;
    this.ropes=[-1,1].map(s=>{const m=add(this.scene,new CylinderGeometry(.013,.013,1,10),phys('#8a5a2b',{roughness:.7}));return m});this.glow=new Mesh(new PlaneGeometry(4.4,4.4),new MeshBasicMaterial({map:radial([[0,'rgba(255,200,90,.6)'],[.4,'rgba(255,180,70,.2)'],[1,'rgba(255,170,60,0)']],256),transparent:true,depthWrite:false,toneMapped:false}));this.scene.add(this.glow)}
  puff(p,v,white,s=1){let q=null;for(const o of this.puffs)if(o.w==white&&(!q||o.a>q.a))q=o;q.a=0;q.m.visible=true;q.m.position.copy(p);q.v.copy(v);q.s=s*(.7+Math.random()*.6);q.l=white?1.15:.7}
  reset(v){this.v=v;this.root.scale.setScalar(SC);this.spin.visible=true;this.t=0;this.fired=0;this.sm=0;this.puffs.forEach(p=>{p.a=9;p.m.visible=false});this.st.visible=this.lid.visible=v=='pop';this.dr.visible=v=='drum';this.sk.visible=this.glow.visible=v=='sky';this.ropes.forEach(r=>r.visible=v=='sky');this.pose(0,0)}
  pose(t,dt){const f=(this[this.v]||(()=>({}))).call(this,t,dt),J=this.jmp,b=this.b,sq=f.sq||0;
    this.root.position.set(f.x||0,(f.y||0)+.86*SC*(1-sq)+(f.sink||0),f.z||0);J.scale.set(1+sq*.5,1-sq,1+sq*.5);this.spin.rotation.set(f.flip||0,f.yaw||0,f.roll||0);
    this.scene.updateMatrixWorld(true);const h=f.arms||0,wv=f.wv||0;[0,1].forEach(i=>{const s=i?1:-1,dn=V(1.1*s,.42,.45),upv=V((1.2+.06*Math.sin(t*15+i))*s,1.36+wv*.14*Math.sin(t*13+i*2),.36),to=f.hands?f.hands[i]:null;const u=Array.isArray(h)?h[i]:h;const p=dn.lerp(upv,cl(u,0,1.15));if(to&&to[0])p.lerp(to[1],to[0]);this.b.hand(i,p)});b.arms.forEach(a=>a.H.visible=true);b.brushG.visible=false;
    const air=cl((f.y||0)/.6);b.feet.forEach((o,i)=>{const s=i?1:-1;o.position.set(.36*s,-.06*air,mix(.2,.26,air));o.rotation.x=.45*air});
    const bk=f.eye??((t%2.6)<.1?.7:0);this.b.faceIs(bk>=.9?'giggle':f.wide>1.1?'wake2':'happy',bk<.9?cl(bk/.7):0,t);
    const g0=f.ground||0,s0=this.sh[0],up=cl(((f.y||0)-g0)/2);s0.visible=!f.nosh;s0.position.set(f.x||0,g0+.006,(f.z||0)+.04);s0.scale.setScalar((1-.45*up)*.82);s0.material.opacity=1-.75*up;const s1=this.sh[1];s1.visible=!!f.prop;if(f.prop){s1.position.set(f.prop[0],.005,.05);s1.scale.set(1.25*f.prop[1],1.3*f.prop[1],1);s1.material.opacity=f.prop[1]}
    const c=f.cam||[2.7,1.62,12.6];this.cam.position.set(0,c[0],c[2]);this.cam.lookAt(0,c[1],0);
    this.puffs.forEach(q=>{if(!q.m.visible)return;q.a+=dt;const u=q.a/q.l;if(u>=1){q.m.visible=false;return}q.v.multiplyScalar(1-1.8*dt);q.m.position.addScaledVector(q.v,dt);q.m.quaternion.copy(this.cam.quaternion);q.m.scale.setScalar(q.s*(.5+1.5*E.o(u)));q.m.material.opacity=.85*(1-u)*(1-u)*cl(u*7)});
    const ev=f.ev||[];while(dt&&this.fired<ev.length&&t>=ev[this.fired][0])ev[this.fired++][1]()}
  burst(y,n,white,sp,x=0){for(let i=0;i<n;i++){const a=i/n*2*PI+Math.random()*.4;this.puff(V(x+Math.cos(a)*.5,y,Math.sin(a)*.4),V(Math.cos(a)*sp,.5+Math.random()*(white?2.2:.5),Math.sin(a)*sp*.6),white,white?1.5:1)}}
  bounce(t,t0,T,h,n,k=.55){let q=t-t0,hh=h;for(let i=0;i<n;i++){if(q<T)return 4*hh*(q/T)*(1-q/T);q-=T;hh*=k;T*=Math.sqrt(k)}return 0}
  /* 1: the steamer shakes, the lid flies off and he shoots out */
  pop(t,dt){const t0=1.0,a=cl(t/t0),sh=t<t0?Math.sin(t*44)*.055*a*a:0,fl=1-.54;this.st.rotation.z=sh*.7+(t>1.86?Math.sin((t-1.86)*26)*.05*Math.exp(-(t-1.86)*7):0);this.st.position.set(0,t<t0?Math.abs(Math.sin(t*22))*.05*a*a:0,0);
    const u=t-t0,L=this.lid;if(u<0){L.position.set(0,.84+this.st.position.y+Math.abs(Math.sin(t*31))*.07*a*a,0);L.rotation.set(0,0,sh*1.5)}else{L.position.set(1.9*u,.84+10.5*u-4.6*u*u,-3.4*u);L.rotation.set(-2.6*u,1.5*u,-4.6*u)}
    if(dt&&t<t0+.5){this.sm+=dt;const g=t<t0?.12-.075*a:.03;while(this.sm>g){this.sm-=g;const q=Math.random()*2*PI;this.puff(V(Math.cos(q)*1.12,t<t0?.86:.7,Math.sin(q)*1.05),V(Math.cos(q)*.5,.9+Math.random(),Math.sin(q)*.3),true,t<t0?.8:1.3)}}
    this.spin.visible=u>=0;const T=.86,base=.55,y=u<0?base:u<T?base+4*1.95*(u/T)*(1-u/T):base+this.bounce(t,t0+T,.4,.42,3,.42)+(u>2.2?.0:0),v=u<T&&u>0;
    const ld=t-(t0+T);return{y,flip:0,yaw:u<0?0:u<T?E.s(cl(u/(T*.94)))*2*PI:0,sq:u<0?.42:v?-.16*Math.sin(PI*cl(u/T)*1)+.02:K(ld,[[0,.0],[.07,.26,'o'],[.2,-.08],[.36,.04],[.46,.14],[.62,0]])+(ld>1.1?.03*Math.sin(t*7):0),roll:ld>1?.07*Math.sin(t*7):0,sink:u<0?-.5:0,arms:u<0?0:K(u,[[0,.2],[.3,1.05,'o'],[.7,.8],[1.0,.35],[1.25,1.05,'back']]),wv:ld>.4?1:0,eye:u<0?1:u<.5?0:u<T?0:ld<.5?0:ld<1.6?1:undefined,wide:v?1.18:1.02,mh:v?1.25:1.08,nosh:1,prop:[0,1],cam:[K(t,[[.9,2.6],[1.3,3.0,'o'],[2.2,2.7]]),K(t,[[.9,1.35],[1.3,1.75,'o'],[2.2,1.45]]),K(t,[[1.7,12.4],[2.7,10.9]])],
      ev:[[t0,()=>this.burst(.8,14,true,1.5)],[t0+T,()=>this.burst(.75,6,true,.9)]]}}
  /* 2: bounces on the drum, higher every time, then a double flip */
  drum_(){}
  sky_(t,dt){const dn=2.05,y=t<dn?K(t,[[0,-2.6],[1.25,.78,'o'],[dn,.62,'s']]):Math.max(0,.62-2.86*(t-dn)**2),g=t-dn-.466,hold=1-sm(cl((t-dn)/.12)),x=Math.sin(t*1.7)*.32*(t<dn?1:Math.max(0,1-(t-dn)*1.4)),rl=t<dn?Math.cos(t*1.7)*.13:Math.max(0,1-(t-dn)*2)*.05;
    const Lx=t<dn?x:mix(x,.75,E.i(cl((t-dn)/1.6))),Ly=(t<dn?y:.62+(t-dn)*1.9)+1.62;this.sk.position.set(Lx*.98-rl*.8,Ly,-.1);this.sk.rotation.set(0,.1*Math.sin(t*1.3),rl*.8);this.glow.position.set(Lx,Ly+.7,-.9);this.glow.quaternion.copy(this.cam.quaternion);this.glow.material.opacity=.75+.1*Math.sin(t*11);
    const ld=g;const o={y:y+(g>0?this.bounce(t,dn+.466,.36,.34,3,.42):0),x,roll:rl+(g>1?.07*Math.sin(t*7):0),sq:g<0?-.05*hold:K(g,[[0,0],[.07,.28,'o'],[.2,-.08],[.34,.03],[.44,.13],[.6,0]]),arms:t<dn?1.06:K(t,[[dn,1.05],[dn+.45,.8],[dn+.6,.2],[dn+.95,1.05,'back']]),wv:t<dn?0:1,eye:t<.9?1:t<dn?undefined:g<.45?0:1,wide:t>dn&&g<.3?1.18:1.02,mh:t>dn&&g<.2?1.3:1.05,cam:[2.9,K(t,[[dn+.3,1.98],[3.2,1.6]]),K(t,[[dn+.3,14.2],[3.3,11.8]])],ev:[[dn+.466,()=>this.burst(.05,8,false,1.3,x)]]};
    if(t<dn&&t>1.0)o.hands=[[0],[sm(cl((t-1.0)/.2))*(1-sm(cl((t-1.85)/.2))),V(1.3+.08*Math.sin(t*16),1.3+.12*Math.cos(t*16),.5)]];
    this.after=()=>{const on=t<dn+.02;this.ropes.forEach((r,i)=>{r.visible=true;const s=i?1:-1,a=this.b.g.localToWorld(this.b.arms[i].H.position.clone()),bb=this.sk.localToWorld(V(.5*s,0,0));if(!on||i&&o.hands&&o.hands[1][0]>.05&&o.hands[1][0]<=1&&t<1.9)a.copy(bb).add(V(.02*Math.sin(t*9),-.75,0));const d=bb.clone().sub(a),l=d.length();r.position.copy(a).addScaledVector(d,.5);r.scale.y=l;r.quaternion.setFromUnitVectors(V(0,1,0),d.normalize())})};return o}
  /* ---- live: the Bao beside the question ---- */
  liveCam(){const c=this.cam;c.fov=17;c.position.set(0,2.35,9.75);c.lookAt(0,1.24,0);c.updateProjectionMatrix()}
  live(on,host,state,outfit){this.stop();this.cv.className='blive';if(host&&this.cv.parentNode!==host)host.appendChild(this.cv);this.outfit(outfit);if(this.mode!='live'){this.mode='live';this.b.shape(1);this.reset('none');this.root.scale.setScalar(1);this.st.visible=this.lid.visible=this.dr.visible=this.sk.visible=this.glow.visible=false;this.sh[1].visible=false;this.P=null}
    this.size(on.w,on.h);this.liveCam();this.want(state);/* 30 pictures a second are enough for a small Bao, 9 while he sleeps; a phone that cannot follow gets the normal pictures */
    let last=performance.now(),lr=0,fr=0,slow=0;this.step(0);this.hd=last+(on.rest||120);/* he holds still while a new page moves in: both need the same graphics chip */const go=n=>{if(!this.wk&&!this.cv.isConnected||this.mode!='live'){this.raf=0;return}this.raf=requestAnimationFrame(go);if(document.hidden)return;const rg=lr?n-lr:0;lr=n;const gap=n-last;if(gap<(this.state=='sleep'?110:30)||n<(this.hd||0))return;last=n;const a=performance.now();this.step(Math.min(.05,Math.max(0,gap)/1000));if(rg&&rg<900&&!window.__keep){fr++;if(rg>52||performance.now()-a>14)slow++;if(fr>=36){if(slow>18){this.stop();document.dispatchEvent(new Event('baoslow'));return}fr=slow=0}}};this.raf=requestAnimationFrame(go)}
  want(s){if(this.state!==s){this.state=s;this.ts=0}}
  look(x,y){this.gx=x;this.gy=y}
  step(dt,dry){this.t+=dt;this.ts=(this.ts||0)+dt;this.lx=this.lx||0;this.ly=this.ly||0;this.gx=this.gx||0;this.gy=this.gy||0;const q=1-Math.exp(-dt*9);this.lx+=(this.gx-this.lx)*q;this.ly+=(this.gy-this.ly)*q;
    const t=this.t,f=(STATES[this.state]||STATES.happy)(this.ts,t),g=f.free?0:1,T={y:f.y||0,sq:f.sq||0,yaw:(f.yaw||0)+g*this.lx*.55,pitch:(f.pitch||0)+g*this.ly*.3,roll:(f.roll||0)-g*this.lx*.05,x:f.x||0};
    const L=(f.l||DOWN(-1,t)).clone(),R=(f.r||DOWN(1,t)).clone();
    if(!this.P)this.P={...T,L,R};else{const k=1-Math.exp(-dt*(f.snap||16));for(const n of['y','sq','yaw','pitch','roll','x'])this.P[n]+=(T[n]-this.P[n])*(n=='y'||n=='sq'?1-Math.exp(-dt*34):k);this.P.L.lerp(L,k);this.P.R.lerp(R,k)}
    const P=this.P,b=this.b;this.root.position.set(P.x,P.y+.86*(1-P.sq),0);this.jmp.scale.set(1+P.sq*.5,1-P.sq,1+P.sq*.5);this.spin.rotation.set(P.pitch,P.yaw,P.roll);this.scene.updateMatrixWorld(true);
    b.brushG.visible=!!f.brush;b.hand(0,P.L);b.hand(1,P.R,f.thumb||0);const air=cl(P.y/.4);b.feet.forEach((o,i)=>{o.position.y=-.05*air;o.rotation.x=.4*air});
    const u=(t%3.3),bl=f.bl??(u<.07?u/.07:u<.15?1-(u-.07)/.08:0);b.faceIs(f.k,bl,this.ts);b.eyes.forEach(E=>{E.G.children.forEach(o=>{o.position.x=g*this.lx*.035;o.position.y=-g*this.ly*.03})});
    const s0=this.sh[0];s0.visible=!this.nosh;s0.position.set(P.x,.006,.1);s0.scale.setScalar(1.12*(1-.4*air));s0.material.opacity=1-.6*air;if(!dry)this.r.render(this.scene,this.cam)}
  draw(dt){this.after=null;this.t+=dt;this.pose(this.t,dt);this.scene.updateMatrixWorld(true);if(this.after){this.after()}this.r.render(this.scene,this.cam)}
  stop(){cancelAnimationFrame(this.raf);this.raf=0}
  /* in the worker: everything he needs is made ready bit by bit, on a small canvas that nobody sees. A phone needs seconds to get all his materials ready, and hair and outfit have their own */
  *warm(k){this.size(320,326);this.outfit(k);yield;this.mode='show';this.r.setPixelRatio(1);this.r.setSize(64,64,false);this.pr=this.w=0;
    const M=new Set(),all=[],ms=[];this.scene.traverse(o=>{if(o.isMesh)[].concat(o.material).forEach(m=>{if(!M.has(m)){M.add(m);ms.push(o)}})});
    for(const o of new Set(ms)){try{this.r.compile(o,this.cam,this.scene)}catch(e){}yield}
    for(const m of M)for(const t of [m.map,m.emissiveMap])if(t&&t.image){try{this.r.initTexture(t)}catch(e){}yield}
    this.b.shape(1);this.reset('none');this.scene.traverse(o=>{all.push([o,o.visible]);o.visible=!o.isMesh});const L=all.filter(a=>a[0].isMesh).map(a=>a[0]);this.liveCam();this.scene.updateMatrixWorld(true);
    for(let i=0;i<L.length;i+=3){const a=L.slice(i,i+3);a.forEach(o=>{o.visible=true});this.r.render(this.scene,this.cam);a.forEach(o=>{o.visible=false});yield}
    all.forEach(([o,v])=>{o.visible=v});this.b.shape(0);this.cam.fov=24;this.cam.updateProjectionMatrix();
    for(const v of this.names()){this.reset(v);this.draw(0);yield;this.stop();for(let i=0;i<8;i++)this.draw(.2);yield}
    this.pr=this.w=0;this.size(126,118);this.live({w:126,h:118},null,'happy',k);this.stop();this.mode='';yield}
  /* gets everything ready without stopping the page: the graphics chip works beside it */
  prep(){const T=new Set();this.scene.traverse(o=>{const m=o.material;if(m)[].concat(m).forEach(q=>{if(q.map&&q.map.image)T.add(q.map)})});const L=[...T];
    const up=()=>new Promise(r=>{const f=()=>{const x=L.pop();if(!x)return r();try{this.r.initTexture(x)}catch(e){}setTimeout(f,24)};f()});
    /* one small hidden picture of the live Bao now, or the first question would have to wait for it */
    const first=()=>new Promise(r=>setTimeout(()=>{try{if(!this.raf&&this.mode!='live'&&!this.cv.isConnected){this.live({w:126,h:118},null,'happy',this.b.ok||'none');this.stop()}}catch(e){}r()},40));
    return(this.r.compileAsync?this.r.compileAsync(this.scene,this.cam):Promise.resolve()).then(up).then(first)}
  play(el,v,k,ww){this.stop();this.mode='show';this.b.shape(0);this.cv.className='bao3d';this.cam.fov=24;this.cam.updateProjectionMatrix();if(el)el.appendChild(this.cv);const w=Math.max(200,el?el.clientWidth:ww);this.size(w,Math.round(w*1.02));this.outfit(k);this.reset(v);let last=0;const go=n=>{if(!this.wk&&!this.cv.isConnected){this.raf=0;return}const d=last?Math.min(.05,(n-last)/1000):0;last=n;this.draw(d);this.raf=requestAnimationFrame(go)};this.draw(0);this.raf=requestAnimationFrame(go)}
}
Show.prototype.sky=function(o){return function(...a){return typeof a[0]=='number'?this.sky_(...a):o.call(this)}}(Show.prototype.sky);
Show.prototype.drum=function(o){return function(...a){return typeof a[0]=='number'?this.dance(...a):o.call(this)}}(Show.prototype.drum);
Show.prototype.dance=function(t){const top=1.05,J=[[.0,.55,2.3,0],[.55,.5,.75,0],[1.05,.62,1.15,1],[1.67,.86,1.95,2]];let y=0,yaw=0,flip=0,sq=0,hit=9,air=0;
  if(t<.55){const u=t/.55;y=top+2.6*(1-u*u);hit=9;air=1}else{for(const [a,T,h,n] of J.slice(1))if(t>=a&&t<a+T){const u=(t-a)/T;y=top+4*h*u*(1-u);air=1;hit=t-a;if(n==1)yaw=sm(cl(u/.95))*2*PI;if(n==2)flip=sm(cl(u/.96))*4*PI}
    if(t>=2.53){const g=t-2.53;hit=g;y=top+this.bounce(t,2.53,.38,.3,3,.4)}}
  const dent=hit<.4?.09*Math.exp(-hit*11)*Math.cos(hit*34):0;this.skin.position.y=1.03-dent;this.skin.scale.set(1,1,1);this.dr.scale.set(1+dent*.3,1-dent*.35,1+dent*.3);const g=t-2.53;
  sq=t<.55?-.1:hit<.12?mix(.3,-.1,hit/.12):-.1*(1-cl((hit-.12)/.3));if(g>0)sq=K(g,[[0,.05],[.07,.3,'o'],[.2,-.08],[.36,.03],[.46,.13],[.62,0]]);
  return{y,yaw,flip,sq,ground:top,roll:g>1?.07*Math.sin(t*7):0,arms:t<.55?1:g<0?(flip?.35:.95):K(g,[[0,.4],[.3,.2],[.6,1.05,'back']]),wv:g>0?1:.5,eye:g>.4&&g<1.7?1:g>0?undefined:flip?1:0,wide:t<.55?1.18:1.03,mh:air?1.2:1.06,prop:[0,1],cam:[K(t,[[0,3.1],[1.6,3.0],[2.1,3.35],[2.9,2.95]]),K(t,[[0,1.95],[1.6,1.95],[2.1,2.2],[2.9,1.75]]),K(t,[[1.6,14.4],[2.1,15.2],[3,13]])],
    ev:[[.55,()=>this.burst(1.08,5,false,1.2)],[1.05,()=>this.burst(1.08,5,false,1.2)],[1.67,()=>this.burst(1.08,6,false,1.4)],[2.53,()=>this.burst(1.08,8,false,1.6)]]}};
let one=null;
export {Show};const get=()=>one=one||new Show();
if(typeof document!='undefined')window.BAO3D={shows:['pop','drum','sky'],prep(){return get().prep()},hold(ms){if(one)one.hd=performance.now()+ms},warm(){const o=get();for(const v of o.names()){o.mode='show';o.reset(v);o.draw(0)}},play(el,v,k){get().play(el,v,k||'none')},into(el){if(one&&one.cv){el.appendChild(one.cv);return true}return false},stop(){if(one)one.stop()},
  live(host,w,h,state,k){get().live({w,h},host,state,k||'none')},state(s){if(one&&one.mode=='live')one.want(s)},look(x,y){if(one)one.look(x,y)},isLive(){return!!(one&&one.mode=='live'&&one.cv.isConnected)},
  at(v,t,k,w=390){const o=get();o.mode='show';o.cam.fov=24;o.cam.updateProjectionMatrix();o.size(w,Math.round(w*1.02));o.outfit(k||'none');o.reset(v);const n=Math.round(t*60);for(let i=0;i<n;i++){o.t+=1/60;o.after=null;o.pose(o.t,1/60)}o.draw(0);return o.cv.toDataURL('image/png')},
  still(state,t,k,w,h,sh,lx=0,ly=0){const o=get();o.stop();o.mode='';o.nosh=!sh;o.t=1;o.live({w,h},null,state,k||'none');o.stop();o.ts=0;o.state=state;o.gx=o.lx=lx;o.gy=o.ly=ly;const n=Math.round(t*60);for(let i=0;i<n;i++)o.step(1/60,1);o.step(1/600);return o.cv.toDataURL('image/png')},film(s){const o=get();o.want(s);o.step(1/60,1);o.step(1/60);return o.cv.toDataURL('image/png')},ground(){const o=get();o.liveCam();o.cam.updateMatrixWorld();return V(0,0,.1).project(o.cam).y}};
