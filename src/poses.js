import {V,PI,cl,mix,sm} from './bun.js';
/* every mood of the live Bao: ts = seconds in this mood, t = running time. All values are blended, so he moves softly from one to the next */
const S=Math.sin,A=Math.abs,hop=(ts,T,n,h)=>{const u=ts/T;return u<n?{y:h*Math.pow(A(S(PI*u)),.8),sq:A(S(PI*u))<.25?.13*(1-A(S(PI*u))/.25):-.05}:{y:0,sq:.025*S(ts*2.4)}};
export const DOWN=(s,t)=>V((1.1+.02*S(t*2+s))*s,.44+.02*S(t*2),.46);
const br=t=>.022*S(t*2.2),up=(s,w)=>V((1.19+.05*w)*s,1.3+.1*w,.34);
export const STATES={
 happy:(ts,t)=>{const c=t%5.2,j=c<.5?S(c/.5*PI):0;return{k:'happy',sq:br(t),y:.1*j,roll:.045*S(t*1.2),yaw:.12+.1*S(t*.6)}},
 blink:(ts,t)=>({...STATES.happy(ts,t),bl:1}),
 think:(ts,t)=>({k:'think',sq:br(t),roll:.1+.02*S(t),yaw:.16,pitch:-.04,r:V(.62,.62,1.12)}),
 curious:(ts,t)=>({k:'curious',sq:-.02,pitch:.1,roll:.05}),
 nod:(ts,t)=>({k:'nod',pitch:.16*A(S(ts*8))*(ts<.8?1:0),sq:br(t),r:V(1.12,.75,.62)}),
 oops:(ts,t)=>({k:'oops',roll:-.09,sq:br(t),yaw:-.08,l:V(-.86,.9,.92)}),
 bored:(ts,t)=>({k:'bored',sq:.07+br(t),roll:.13*S(t*.9),pitch:.05,free:1}),
 yawn:(ts,t)=>({k:'yawn',sq:-.06*S(cl(ts/1.6)*PI),pitch:-.16*S(cl(ts/2)*PI),r:V(.4,.85,1.18),free:1}),
 sleep:(ts,t)=>({k:'sleep',sq:.09+.04*S(t*1.5),roll:.14,pitch:.1,free:1}),
 wake:(ts,t)=>({k:'wake',y:.2*S(cl(ts/.35)*PI),l:up(-1,0),r:up(1,0),snap:30}),
 plead:(ts,t)=>({k:'plead',sq:.03+br(t),l:V(-.17,.42,1.2),r:V(.17,.42,1.2),roll:.05*S(t*2)}),
 dizzy:(ts,t)=>({k:'dizzy',roll:.16*S(ts*7),yaw:.25*S(ts*5),free:1,l:V(-1.2,.8+.1*S(ts*9),.4),r:V(1.2,.8-.1*S(ts*9),.4)}),
 giggle:(ts,t)=>({k:'giggle',y:.05*A(S(ts*13)),roll:.08*S(ts*13),l:V(-.5,.4,1.12),r:V(.5,.4,1.12)}),
 /* right */
 thumb:(ts,t)=>({k:'thumb',thumb:1,...hop(ts,.42,1,.26),yaw:-.32,roll:.09+.03*S(ts*3),l:V(-.98,.5,.72),r:V(1.17,1.0+.05*A(S(ts*5))*(ts<2?1:.3),.72)}),
 cheer:(ts,t)=>{const w=S(ts*12);return{k:'cheer',...hop(ts,.5,4,.26),yaw:.22*S(ts*4),roll:.05*S(ts*6),l:up(-1,w),r:up(1,-w)}},
 clap:(ts,t)=>{const c=ts<2.6?.5+.5*S(ts*17):.5+.5*S(ts*7),x=.13+.2*c;return{k:'clap',...hop(ts,.42,2,.16),roll:.09*S(ts*4.2),yaw:.1*S(ts*2.1),l:V(-x,.5,1.24),r:V(x,.5,1.24)}},
 love:(ts,t)=>{const u=cl(ts/.8);return{k:'love',...hop(ts,.8,1,.3),free:1,yaw:ts<.8?-2*PI*(1-sm(u)):.15*S(ts*2),roll:.06*S(ts*5),l:up(-1,S(ts*9)*.7),r:up(1,-S(ts*9)*.7),snap:60}},
 brush:(ts,t)=>({k:'brush',brush:1,...hop(ts,.42,2,.2),yaw:-.2,roll:.06*S(ts*3),l:V(-.98,.5,.72),r:V(1.06+.07*S(ts*7),1.0+.08*S(ts*9),.7)}),
 /* wrong */
 head:(ts,t)=>({k:'head',sq:.04+br(t),yaw:ts<1.5?.24*S(ts*9)*(1-ts/1.7):.16,roll:-.1,pitch:.06,l:V(-1.04,.4,.6),r:V(.93+.03*S(ts*11),1.32+.03*S(ts*11),.5)}),
 cry:(ts,t)=>({k:'cry',sq:.11+.035*S(ts*5),roll:.06*S(ts*1.6),pitch:.13,free:1,l:V(-1.02,.32,.55),r:V(1.02,.32,.55)}),
 hide:(ts,t)=>{const c=ts%3.4,p=c>1.7&&c<2.9?sm(cl((c-1.7)/.2))*(1-sm(cl((c-2.6)/.25))):0;return{k:'hide',sq:.07+br(t),pitch:.08,roll:-.08*p,free:1,l:V(-.33,.99,1.13),r:V(.33,.99,1.13).lerp(V(.72,.62,1.02),p)}},
 sad:(ts,t)=>({k:'sad',sq:.05+br(t),roll:-.07,pitch:.08,l:V(-1.03,.36,.55),r:V(1.03,.36,.55)})
};
for(const [a,b] of [['joy0','clap'],['joy1','cheer'],['joy2','thumb'],['joy3','love'],['sad0','cry'],['sad1','head'],['sad2','hide']])STATES[a]=STATES[b];
