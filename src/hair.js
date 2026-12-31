/* Bao's hair, Chinese styles. It is thin and matt and lies close to the head: a smooth skin cap hides the folds of the bun, over it a thin layer of combed hair with fine lines */
import {BufferGeometry,BufferAttribute,Mesh,Color,Group,SphereGeometry,TorusGeometry,MeshLambertMaterial,CanvasTexture,SRGBColorSpace,RepeatWrapping} from 'three';
import {V,PI,cl,mix,sm,phys,limb,C} from './bun.js';
/* a round head just over the bun: a = way round (0 = front, + = his left), f = way down from the top (PI/2 = widest) */
const dome=(a,f,o=0)=>{const s=Math.max(0,Math.sin(Math.min(f,PI*.78))),c=Math.cos(f),r=1.004*Math.pow(s,f<PI/2?.88:.55)+o,y=c>0?Math.pow(c,.98)*(1.02+o):-Math.pow(-c,.95)*(.62+o);return V(Math.sin(a)*r,y,Math.cos(a)*r*C)};
const noise=(x,s)=>{const i=Math.floor(x),f=x-i,h=n=>{const q=Math.sin((n+s)*127.1)*43758.5453;return q-Math.floor(q)};return mix(h(i),h(i+1),f*f*(3-2*f))};
const INK=new Color('#0f0b0b'),LT=new Color('#4a3c3a');
const mat=()=>phys('#ffffff',{vertexColors:true,roughness:.72,clearcoat:0,sheen:.5,sheenRoughness:.5,sheenColor:new Color('#5c4d4b'),envMapIntensity:.7,side:2});
const mesh=(pos,col,ix,m)=>{const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(new Float32Array(pos),3));if(col)g.setAttribute('color',new BufferAttribute(new Float32Array(col),3));g.setIndex(ix);g.computeVertexNormals();const o=new Mesh(g,m);o.castShadow=o.receiveShadow=true;return o};
/* skin over the folds, so where there is no hair the head is smooth */
const skin=(m,A=72,F=26)=>{const pos=[],ix=[];for(let i=0;i<=F;i++)for(let j=0;j<=A;j++){const f=i/F*1.42,v=dome(j/A*2*PI,f,-.012-.05*Math.pow(i/F,8));pos.push(v.x,v.y,v.z)}for(let i=0;i<F;i++)for(let j=0;j<A;j++){const x=i*(A+1)+j,y=x+A+1;ix.push(x,y,x+1,x+1,y,y+1)}return mesh(pos,null,ix,m)};
/* combed hair: end(a) = how far down it goes; to = the points it is combed to; th = thickness; jag = little points at the edge */
function comb({end,to,th=.03,jag=.03,part=null,A=260,F=46,lines=1,soft=.10}){const pos=[],col=[],ix=[],k=new Color();
  for(let i=0;i<=F;i++)for(let j=0;j<=A;j++){const a=j/A*2*PI-PI,u=i/F,e=end(a)+jag*(noise(j/A*62,3)-.5)*2*(noise(j/A*9,8)*.7+.6),f=u*e,p0=dome(a,f);
    /* which hair is this? the direction away from the nearest knot */
    let best=9,ang=0;for(const q of to){const d=p0.clone().sub(q),D=d.length();if(D<best){best=D;ang=Math.atan2(d.x,d.z+d.y*-.55)+q.x*3}}
    const s=noise(ang*17,1)*.55+noise(ang*41,2)*.3+noise(ang*90,5)*.15,edge=sm(cl((1-u)/soft)),pr=part?Math.exp(-Math.pow((p0.x-part)/.022,2))*(p0.z>-.3?1:0):0;
    const o=th*edge+.022*lines*(s-.5)*edge-.030*pr;const v=dome(a,f,o);pos.push(v.x,v.y,v.z);k.copy(INK).lerp(LT,cl(.12+.75*Math.pow(s,2.2)*lines));if(pr>.4)k.lerp(new Color('#d9b79a'),.55*pr);col.push(k.r,k.g,k.b)}
  for(let i=0;i<F;i++)for(let j=0;j<A;j++){const x=i*(A+1)+j,y=x+A+1;ix.push(x,y,x+1,x+1,y,y+1)}return mesh(pos,col,ix,mat())}
/* a round knot of hair, wound around */
function knot(p,r,sy=.86){const g=new SphereGeometry(1,72,52),q=g.attributes.position,co=[],k=new Color();for(let i=0;i<q.count;i++){const x=q.getX(i),y=q.getY(i),z=q.getZ(i),a=Math.atan2(z,x),c=Math.hypot(x,z),t=a/(2*PI)*1+Math.acos(cl(y,-1,1))/PI*3.4,w=Math.abs(((t%1)+1)%1*2-1),s=noise(t*13,4)*.6+noise(t*31,6)*.4,m=1-.075*Math.pow(1-w,3)*Math.min(1,c*3)+.02*(s-.5);q.setXYZ(i,x*m*r,y*m*r*sy,z*m*r);k.copy(INK).lerp(LT,cl(.10+.7*Math.pow(s,2)*w));co.push(k.r,k.g,k.b)}g.setAttribute('color',new BufferAttribute(new Float32Array(co),3));g.computeVertexNormals();const o=new Mesh(g,mat());o.castShadow=o.receiveShadow=true;o.position.copy(p);return o}
/* a red ribbon around a knot, with a small bow */
function ribbon(p,r,s=1,bow=1){const G=new Group(),red=phys('#e3251c',{roughness:.6,sheen:.6,sheenColor:new Color('#ff8a70')});const t=new Mesh(new TorusGeometry(r,.034*s,14,60),red);t.rotation.x=PI/2;t.castShadow=true;G.add(t);if(bow){const c=V(0,.0,r+.03);[-1,1].forEach(q=>{const l=limb([c,c.clone().add(V(.10*q*s,.075*s,.02)),c.clone().add(V(.17*q*s,.02*s,.0)),c.clone().add(V(.09*q*s,-.02*s,.02)),c],.030*s,.030*s,red);l.scale.z=1;G.add(l);G.add(limb([c,c.clone().add(V(.05*q*s,-.08*s,.03)),c.clone().add(V(.09*q*s,-.19*s,.02))],.030*s,.016*s,red))});const n=new Mesh(new SphereGeometry(.042*s,18,14),red);n.position.copy(c).add(V(0,0,.02));G.add(n)}G.position.copy(p);return G}
/* soft pointed strands for a small fringe or a tuft */
function strands(list){const pos=[],col=[],ix=[],R=8,k=new Color();list.forEach(({p,w,h=.35})=>{const L=14,n0=pos.length/3;for(let i=0;i<=L;i++){const u=i/L*(p.length-1),q=Math.min(p.length-2,Math.floor(u)),e=u-q,P=n=>p[Math.max(0,Math.min(p.length-1,n))],cr=(a,b,c,d)=>.5*((2*b)+(-a+c)*e+(2*a-5*b+4*c-d)*e*e+(-a+3*b-3*c+d)*e*e*e),c=V(cr(P(q-1).x,P(q).x,P(q+1).x,P(q+2).x),cr(P(q-1).y,P(q).y,P(q+1).y,P(q+2).y),cr(P(q-1).z,P(q).z,P(q+1).z,P(q+2).z));
      const T=P(q+1).clone().sub(P(q)).normalize(),N=V(c.x,c.y,c.z).normalize();N.addScaledVector(T,-N.dot(T)).normalize();const B=V().crossVectors(T,N),v=i/L,W=Math.max(.003,w*Math.pow(Math.max(0,1-Math.pow(v,2.2)),.75));for(let j=0;j<=R;j++){const a=j/R*2*PI;pos.push(c.x+B.x*Math.cos(a)*W+N.x*Math.sin(a)*W*h,c.y+B.y*Math.cos(a)*W+N.y*Math.sin(a)*W*h,c.z+B.z*Math.cos(a)*W+N.z*Math.sin(a)*W*h);k.copy(INK).lerp(LT,.12+.35*Math.max(0,Math.cos(a*2)));col.push(k.r,k.g,k.b)}}for(let i=0;i<L;i++)for(let j=0;j<R;j++){const x=n0+i*(R+1)+j,y=x+R+1;ix.push(x,y,x+1,x+1,y,y+1)}});return mesh(pos,col,ix,mat())}
/* layered hair made of many thin strands. Each one is flat, gets thinner to a point and has fine lines on it */
let seed=11;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647},rr=(a,b)=>a+(b-a)*rnd();
function hairTex(){const c=document.createElement('canvas');c.width=128;c.height=64;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,128,64);for(let i=0;i<128;i++){const v=noise(i/3,2)*.5+noise(i/1.3,7)*.5;x.fillStyle=`rgba(0,0,0,${(.62*(1-v)).toFixed(3)})`;x.fillRect(i,0,1,64)}const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.wrapS=t.wrapT=RepeatWrapping;t.anisotropy=8;return t}
/* light: a strand is a flat ribbon with a ridge, 6 times fewer triangles */
function layered(list,m,light){const L=light?6:10,R=light?2:6;const pos=[],col=[],uv=[],ix=[],k=new Color(),D=new Color('#120c0b'),M=new Color('#241814'),H=new Color('#5e4639');
  for(const s of list){const {a0,f0,a1,f1,w,bend=0,lift=.03,tip=.0,base=.02,tone=0,flip=0}=s,P=[],n0=pos.length/3,u0=rnd();
    for(let i=0;i<=L;i++){const u=i/L,a=mix(a0,a1,u)+bend*Math.sin(PI*u*.5)*u,f=mix(f0,f1,u);P.push(dome(a,f,base+lift*Math.sin(PI*Math.min(1,u*1.02))+tip*u*u*u))}
    for(let i=0;i<=L;i++){const u=i/L,c=P[i],T=P[Math.min(L,i+1)].clone().sub(P[Math.max(0,i-1)]).normalize(),N=V(c.x,c.y*1.05,c.z).normalize();N.addScaledVector(T,-N.dot(T)).normalize();const B=V().crossVectors(T,N),W=Math.max(.0015,w*(.55+.45*Math.min(1,u*3))*Math.pow(Math.max(0,1-Math.pow(u,2.1)),.85)),Hh=W*.15+.0022,f=mix(f0,f1,u);
      const sh=Math.exp(-Math.pow((f-.66)/.20,2))*.55+Math.exp(-Math.pow((f-1.25)/.16,2))*.18; /* a soft shine around the head */
      for(let j=0;j<=R;j++){const q=light?PI-j/R*PI:j/R*2*PI,cs=Math.cos(q),sn=Math.sin(q);pos.push(c.x+B.x*cs*W+N.x*sn*Hh,c.y+B.y*cs*W+N.y*sn*Hh,c.z+B.z*cs*W+N.z*sn*Hh);k.copy(D).lerp(M,cl(tone+.25*u)).lerp(H,cl(sh*(.35+.65*tone)));if(light)k.multiplyScalar(j==1?1.25:.55);col.push(k.r,k.g,k.b);uv.push(u0+cs*.5*Math.min(1,w*7),u)}}
    for(let i=0;i<L;i++)for(let j=0;j<R;j++){const x=n0+i*(R+1)+j,y=x+R+1;light?ix.push(x,x+1,y,x+1,y+1,y):ix.push(x,y,x+1,x+1,y,y+1)}}
  const o=mesh(pos,col,ix,m);o.geometry.setAttribute('uv',new BufferAttribute(new Float32Array(uv),2));return o}
function shag(G,light){seed=11;const m=light?new MeshLambertMaterial({color:new Color(1.24,1.53,1.80),emissive:'#100d0c',vertexColors:true}):phys('#ffffff',{vertexColors:true,map:hairTex(),roughness:.62,clearcoat:0,sheen:.35,sheenRoughness:.45,sheenColor:new Color('#8a6a58'),envMapIntensity:.75,side:2}),l=[],t=()=>rr(0,1),PA=-.42; /* PA = the parting, a little to one side */
  /* thin layer under the strands */
  {const o=comb({end:a=>{const c=Math.max(0,Math.cos(a));return mix(1.44,.72,Math.pow(c,.75))},to:[V(PA*.35,1.0,-.1)],th:.018,jag:light?0:.05,A:light?40:150,F:light?9:22,lines:light?0:.7});G.add(o)}
  /* a piece = 3 strands that start apart and meet in one point */
  const piece=(o,n=3,sp=.10)=>{const tn=t();for(let i=0;i<n;i++){const q=n>1?i/(n-1)-.5:0;l.push({...o,a0:o.a0+q*sp*1.3,a1:o.a1+q*sp*.55+rr(-.012,.012),f1:o.f1-Math.abs(q)*.16+rr(-.03,.03),w:o.w*(i==(n>>1)?1:.8),base:o.base+(i==(n>>1)?.010:0),tone:cl(tn+rr(-.2,.2))})}};
  /* back: two layers, the lower one longer */
  for(let i=0;i<24;i++){const a=mix(1.40,2*PI-1.40,(i+.5)/24);piece({a0:a+rr(-.05,.05),f0:.50,a1:a+rr(-.08,.08),f1:rr(1.70,1.86),w:.080,lift:.028,tip:.022,base:.014},3,.17)}
  for(let i=0;i<17;i++){const a=mix(1.25,2*PI-1.25,(i+.5)/17);piece({a0:a+rr(-.06,.06),f0:.30,a1:a+rr(-.09,.09),f1:rr(1.24,1.52),w:.066,lift:.040,tip:rr(.03,.07),base:.028},3,.17)}
  /* sides: pieces in front of the ears down to the jaw, the points turn out a little */
  [-1,1].forEach(s=>{[[.98,1.50],[1.10,1.66],[1.24,1.76],[1.38,1.80],[1.52,1.74]].forEach(([x,f],i)=>piece({a0:s*x*.86,f0:.32,a1:s*x+s*rr(-.02,.03),f1:f+rr(-.04,.04),w:.058,bend:s*-.04,lift:.05,tip:.03+.01*i,base:.030},3,.12))});
  /* fringe: from the parting over the forehead to one side; the points end between the hair line and the eyes */
  [[-.56,1.15],[-.40,1.215],[-.22,1.18],[-.05,1.255],[.12,1.20],[.29,1.285],[.45,1.24],[.61,1.36],[.76,1.38],[.90,1.52]].forEach(([x,f],i)=>piece({a0:mix(PA-.10,.55,i/9),f0:.30,a1:x-.07,f1:f,w:.056,bend:.12,lift:.045,tip:.010,base:.036+.0016*i},3,.105));
  [[-.74,1.17],[-.90,1.38]].forEach(([x,f])=>piece({a0:x*.75,f0:.30,a1:x+.04,f1:f,w:.050,bend:-.05,lift:.06,tip:.015,base:.036},3,.105));
  /* crown: flat layers that all run straight down from the crown, side by side; only their points stand off a little */
  for(let i=0;i<22;i++){const a=i/22*2*PI+rr(-.05,.05);piece({a0:a,f0:.30,a1:a+rr(-.05,.05),f1:rr(.86,1.06),w:.066,lift:.010,tip:rr(.03,.06),base:.040},3,.24)}
  for(let i=0;i<18;i++){const a=i/18*2*PI+rr(-.05,.05);piece({a0:a,f0:.16,a1:a+rr(-.05,.05),f1:rr(.56,.72),w:.060,lift:.006,tip:rr(.018,.04),base:.050},3,.30)}
  /* the very top: smooth fine hair over the roots */
  G.add(comb({end:()=>.50,to:[V(0,1.06,0)],th:.062,jag:light?0:.10,A:light?110:300,F:light?6:16,lines:.55,soft:.75}));
  G.add(layered(l,m,light))}
const on=(a,f,o=.03)=>dome(a,f,o);
export function hair(style,dough,light){const G=new Group();if(!light)G.add(skin(dough));const fr=a=>Math.pow(Math.max(0,Math.cos(a)),1.0);
  if(style=='shag')shag(G,light);if(light)G.traverse(o=>{if(o.isMesh){o.renderOrder=-1;/* drawn first: the head behind it costs nothing then */o.castShadow=o.receiveShadow=false;if(!o.material.isMeshLambertMaterial)o.material=new MeshLambertMaterial({color:new Color(1.12,1.34,1.56),emissive:'#100d0c',vertexColors:true,side:2})}});
  if(style=='top'){/* one knot on top with a red ribbon, all hair combed up */const K=V(0,1.16,-.03);G.add(comb({end:a=>mix(1.50,.80,Math.pow(fr(a),.7))+.10*Math.exp(-Math.pow((Math.abs(a)-1.22)/.13,2)),to:[V(0,1.05,-.03)],th:.022,jag:.012}));G.add(knot(K,.235,.88));G.add(ribbon(V(0,1.035,-.03),.155,1))}
  if(style=='two'){/* two small knots with red ribbons and a parting */const s=.50,y=.92;G.add(comb({end:a=>mix(1.48,.84,Math.pow(fr(a),.7))+.08*Math.exp(-Math.pow((Math.abs(a)-1.22)/.13,2)),to:[V(-s,y,-.02),V(s,y,-.02)],th:.022,jag:.012,part:1e-9}));[-1,1].forEach(q=>{const k=knot(V(0,.13,0),.205,.9),r=ribbon(V(0,.02,0),.135,.8),g=new Group();g.add(k,r);g.position.set(s*q,y,-.02);g.rotation.z=-.42*q;G.add(g)})}
  if(style=='boy'){/* New Year picture boy: a small tuft in front, the rest of the head is smooth */const T=V(0,1.0,.16),l=[];for(let i=0;i<15;i++){const a=(i/14-.5)*2.1,w=1-Math.abs(i/14-.5)*.5;l.push({p:[on(a*1.2,.10,.0),on(a*.62,.40,.045),on(a*.42,.66,.045),on(a*.36,.80+.06*w,.018)],w:.068})}G.add(comb({end:a=>.44+.14*fr(a),to:[V(0,1.02,0)],th:.034,jag:.02}));G.add(strands(l))}
  if(style=='short'){/* short modern cut, open forehead, combed to one side */const l=[];for(let i=0;i<13;i++){const u=i/12,a=mix(-.72,.80,u);l.push({p:[on(a*.55-.25,.30,.02),on(a*.8-.10,.58,.05),on(a+.05,.80,.045),on(a+.20,.90+.035*Math.sin(i*2.3),.014)],w:.085})}G.add(comb({end:a=>mix(1.42,.82,Math.pow(fr(a),.55))+.16*Math.exp(-Math.pow((Math.abs(a)-1.25)/.12,2)),to:[V(-.25,1.0,-.15)],th:.028,jag:.02}));G.add(strands(l))}
  return G}
