import {Scene,OrthographicCamera,Group,Mesh,CylinderGeometry,ConeGeometry,SphereGeometry,CapsuleGeometry,Color} from 'three';
import {Bun,OUT,V,PI,phys,renderer,lights,limb,front} from './bun.js';
window.__keep=1;
const R=8,vb=[-24,-34,168,150],K=46; /* view box units per 3D unit */
const r=renderer(1);r.setSize(vb[2]*R,vb[3]*R);r.shadowMap.enabled=true;const sc=new Scene();lights(r,sc);
/* camera: straight on, slightly from above; body centre lands on (60,63) */
const cam=new OrthographicCamera(-vb[2]/2/K,vb[2]/2/K,vb[3]/2/K,-vb[3]/2/K,.1,40),el=.15,cx=(vb[0]+vb[2]/2-60)/K,cy=-(vb[1]+vb[3]/2-63)/K;
const tgt=V(0,.86,0),dir=V(0,Math.sin(el),Math.cos(el)),up=V(0,Math.cos(el),-Math.sin(el));cam.position.copy(tgt).addScaledVector(dir,14).add(V(cx,0,0)).addScaledVector(up,cy);cam.lookAt(cam.position.clone().sub(dir));
const b=new Bun();sc.add(b.g);
const arms={al:b.arm(-1,V(-1.1,.42,.62),V(-1.05,.66,.52)),ar:b.arm(1,V(1.1,.42,.62),V(1.05,.66,.52))};
/* right arm up with a thumb */
{const t=b.arm(1,V(1.3,1.02,.5),V(1.12,.74,.5),.18);const th=limb([V(1.27,1.06,.56),V(1.25,1.2,.58),V(1.27,1.33,.56)],.078,.066,b.dough),e=new Mesh(new SphereGeometry(.067,24,18),b.dough);e.position.set(1.27,1.33,.56);e.castShadow=true;t.add(th,e);[0,1,2].forEach(i=>{const f=new Mesh(new CapsuleGeometry(.045,.1,8,16),b.dough);f.rotation.z=PI/2+.1;f.position.set(1.3,1.08-i*.085,.655-.012*i);f.castShadow=f.receiveShadow=true;t.add(f)});arms.at=t}
/* right arm up with a writing brush */
{const t=b.arm(1,V(1.26,1.0,.52),V(1.1,.72,.5),.18),G=new Group(),w=phys('#c98a45',{roughness:.4,clearcoat:.5}),d=phys('#7a3f1d',{roughness:.4}),ink=phys('#25201f',{roughness:.5});const s=new Mesh(new CylinderGeometry(.05,.05,.95,28),w);const f=new Mesh(new CylinderGeometry(.062,.05,.12,28),d);f.position.y=.5;const tip=new Mesh(new ConeGeometry(.085,.3,30),phys('#fff6e6',{roughness:.7}));tip.position.y=.69;tip.scale.set(1,1,1);const i=new Mesh(new ConeGeometry(.048,.17,30),ink);i.position.y=.765;const kn=new Mesh(new SphereGeometry(.055,18,14),d);kn.position.y=-.5;[s,f,tip,i,kn].forEach(m=>{m.castShadow=m.receiveShadow=true;G.add(m)});G.position.set(1.28,1.12,.62);G.rotation.z=-.22;t.add(G);arms.ab=t}
const outs={};for(const k in OUT){const g=OUT[k](b);if(k=='lantern'){g.position.set(1.16,-.12+.86-.42,.62);b.g.add(g)}else b.body.add(g);outs[k]=g}
const parts={body:[b.shell,b.twist,...b.feet],bodyh:[b.shell,...b.feet],...Object.fromEntries(Object.entries(arms).map(([k,v])=>[k,[v]])),...Object.fromEntries(Object.entries(outs).map(([k,v])=>['o_'+k,[v]]))};
const all=[...new Set(Object.values(parts).flat())];
window.layer=(name,hold)=>{all.forEach(o=>o.visible=parts[name].includes(o));const H=[];if(hold)parts[/cap|crown|hat/.test(name)?'bodyh':'body'].forEach(o=>{o.visible=true;const q=o.material.clone();q.colorWrite=false;H.push([o,o.material]);o.material=q;o.renderOrder=-1});r.render(sc,cam);const u=r.domElement.toDataURL('image/png');H.forEach(([o,m])=>{o.material=m;o.renderOrder=0});return u};
window.names=Object.keys(parts);window.ready=1;
