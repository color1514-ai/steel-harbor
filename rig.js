// 진짜 기계처럼 움직이는 몸: 발은 땅을 딛고, 무릎은 접히고, 몸통과 팔은 관성으로 늦게 따라와 흔들린다
import * as T from 'three';
import {LIB} from './ally.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),cl=(v,a,b)=>v<a?a:v>b?b:v,ez=k=>k*k*(3-2*k),rnd=(a=1)=>(Math.random()-.5)*2*a,wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const A=V(),B=V(),C=V(),D=V(),E=V(),X=V(),Y=V(),Z=V(),H=V(),K=V(),P=V(),M=new T.Matrix4,Q=new T.Quaternion,Qs=new T.Quaternion,Qf=new T.Quaternion,Q0=new T.Quaternion,UP=V(0,1,0),XX=V(1,0,0);
/** 뼈마다 [빠르기, 멈추는 정도, 따라 흔들리는 크기, 한계]. 무겁고 큰 부위일수록 느리게 흔들린다 */
const SP={1:[15,.26,.2,.2],2:[24,.24,.24,.26],5:[17,.2,.26,.3],6:[21,.19,.32,.36],7:[17,.2,.26,.3],8:[21,.19,.32,.36],17:[19,.16,.3,.2],18:[19,.16,.3,.2]},HV={atlas:.8,igni:.85,howl:.8,colo:.62,levi:.62,anch:.75,spec:.85,obli:.85,heli:.72,tara:.85};
/** 서보 모터: 멈춰 있다가 정해진 빠르기로 돌고 딱 멈춘다 */
class Servo{constructor(amp,rate,lo,hi){this.a=amp;this.r=rate;this.lo=lo;this.hi=hi;this.x=0;this.g=0;this.t=Math.random()*lo}
 step(dt){if(this.x===this.g){this.t-=dt;if(this.t<0){this.t=this.lo+Math.random()*(this.hi-this.lo);this.g=Math.random()<.3?0:rnd(this.a)}}else{/* 부드럽게 떠나고 부드럽게 선다 */const d=this.g-this.x,r=this.r*1.15,a=r*3.2,w=Math.sign(d)*Math.min(r,Math.sqrt(2*a*Math.abs(d))*.8),c=a*dt;this.v=(this.v||0)+cl(w-(this.v||0),-c,c);this.x+=this.v*dt;if(Math.abs(this.g-this.x)<.0016&&Math.abs(this.v)<.03){this.x=this.g;this.v=0}}return this.x}}
class Spr{constructor(w,z,x=0){this.w=w;this.z=z;this.x=x;this.v=0}
 step(dt,g){for(let n=Math.max(1,Math.ceil(dt/.018)),h=dt/n,i=0;i<n;i++){this.v+=((g-this.x)*this.w*this.w-2*this.z*this.w*this.v)*h;this.x+=this.v*h}return this.x}}
/** 발목에서 발볼과 뒤꿈치까지의 거리 (그림마다 발 크기가 다르다) */
const sole=(L,b,a)=>{const k='sole'+b;if(L[k])return L[k];const z=[];for(const e of L.geo)if(e.k&&/^(base|lg0)$/.test(e.grp)){const p=e.g.attributes.position,I=e.g.attributes.skinIndex,w=e.g.attributes.skinWeight;for(let i=0;i<p.count;i++){let m=0;for(let j=1;j<4;j++)if(w.getComponent(i,j)>w.getComponent(i,m))m=j;if(I.getComponent(i,m)===b&&p.getY(i)*e.s<a.y*.6)z.push(p.getZ(i)*e.s-a.z)}}z.sort((x,y)=>x-y);const n=z.length;return L[k]=n>20?[cl(z[n*.97|0]*.84,.3,1.5),cl(-z[n*.03|0]*.9,.15,.9)]:[.62,.35]};
/** 발을 q만큼 기울이면(앞꿈치로 서면 +, 뒤꿈치로 서면 -) 발목이 얼마나 올라가고 앞으로 가는지 */
const piv=(l,q,o)=>{const c=Math.cos(q),s=Math.sin(q),a=l.ay;if(q>0){o.y=a*(c-1)+l.tb*s;o.z=l.tb*(1-c)+a*s}else{o.y=a*(c-1)-l.hb*s;o.z=-l.hb*(1-c)+a*s}return o},PV={y:0,z:0},ss=k=>k<=0?0:k>=1?1:k*k*(3-2*k);
const basis=(q,dir,pole)=>{Y.copy(dir).normalize().negate();Z.copy(pole).addScaledVector(Y,-pole.dot(Y)).normalize();X.crossVectors(Y,Z);M.makeBasis(X,Y,Z);return q.setFromRotationMatrix(M)};
export class Rig{
 constructor(m,at,step){this.m=m;this.onstep=step;this.hv=HV[m.u.k]||1;this.S=0;this.p0=null;this.vs=V();this.ac=V();this.y0=m.yaw;this.yr=0;this.yl=m.yaw;this.air=0;this.limp=0;this.bob=this.swy=this.low=0;this.t=Math.random()*20;this.b={};this.sm={};this.rec=0;this.hit=0;
  for(const i in SP)if(m.G[i])this.b[i]=[0,1,2].map(()=>({x:0,v:0,p:null,pv:0}));
  this.drop=new Spr(17*this.hv,.34,.14);this.sx=new Spr(8,.62);this.sz=new Spr(12,.42);this.pit=new Spr(10,.42);this.rol=new Spr(9,.4);
  this.sv={hy:new Servo(.62,1.6,.7,2.4),hp:new Servo(.14,.6,1,2.8),ty:new Servo(.17,.4,1.2,3.4),w:new Servo(.2,.38,1.6,3.8),r5:new Servo(.11,.42,1,3),r6:new Servo(.24,.9,.8,2.6),r7:new Servo(.1,.42,1,3),r8:new Servo(.22,.9,.8,2.6),y6:new Servo(.17,.9,1,3),y8:new Servo(.17,.9,1,3)};
  if(!m.quad){const P0=at(0);this.P0=P0;this.leg=[[9,10,11],[12,13,14]].map((b,i)=>{const[h,n,a]=b.map(at),s=i?1:-1,u1=n.clone().sub(h),u2=a.clone().sub(n),z=V(0,0,1),r1=new T.Quaternion,r2=new T.Quaternion;basis(r1,u1,z).invert();basis(r2,u2,z).invert();
    const so=sole(LIB[m.u.k],b[2],a);return{b,s,tb:so[0],hb:so[1],ay:a.y,dz:0,h:h.clone().sub(P0),L1:u1.length(),L2:u2.length(),r1:r1.clone(),r2:r2.clone(),rest:a.clone(),t0:Math.atan2(n.z-h.z,h.y-n.y),hx:a.x*1.05,hz:a.z+(i?-.1:.14),p:V(),yaw:0,sw:0,t:0,d:.2,f:V(),fy:0,lh:0,fp:0,loc:a.clone(),K:V(),H:V()}});this.max=Math.min(...this.leg.map(l=>l.L1+l.L2))*.998}}
 /** 총을 쏘거나 맞거나 땅을 디딜 때의 충격 */
 kick(k,i,ax,v){const q=this.b[i];if(q)q[ax].v+=v*k}
 jolt(k=1){this.drop.v+=2.1*k;this.kick(k,1,0,.55);this.kick(k,2,0,.9);this.kick(k,5,0,-.5);this.kick(k,7,0,-.5);this.kick(k,6,0,-1);this.kick(k,8,0,-1);this.kick(k,17,0,.8);this.kick(k,18,0,.8)}
 snap(){const m=this.m,s=m.root.scale.x,c=Math.cos(m.yaw),n=Math.sin(m.yaw);for(const l of this.leg||[]){l.sw=0;l.lh=l.fp=l.dz=0;l.q0=null;l.p.set(m.pos.x+(l.hx*c+l.hz*n)*s,0,m.pos.z+(l.hz*c-l.hx*n)*s);l.yaw=m.yaw}this.p0=m.pos.clone();this.vs.set(0,0,0);this.ac.set(0,0,0);this.y0=m.yaw}
 /** 자세 계산이 끝난 뒤 부른다. 발과 골반을 다시 풀고 흔들림을 얹는다 */
 step(dt){const m=this.m,G=m.G,s=m.root.scale.x,quad=m.quad,b=(m.base??.1)+m.lift,fly=b>.45||m.fall;if(!this.p0)this.snap();
  const dx=m.pos.x-this.p0.x,dz=m.pos.z-this.p0.z,dl=Math.hypot(dx,dz);if(dl>3.2)this.snap();
  if(dt>0){this.t+=dt;const e=1-Math.exp(-dt*20);A.set(dl>3.2?0:dx/dt,0,dl>3.2?0:dz/dt);B.copy(this.vs);this.vs.lerp(A,e);B.sub(this.vs).multiplyScalar(-1/dt);this.yr+=(cl(wrap(m.yaw-this.yl)/dt,-6,6)-this.yr)*(1-Math.exp(-dt*12));this.yl=m.yaw;this.ac.lerp(B,1-Math.exp(-dt*12));this.p0.copy(m.pos);
   if(m.rec-this.rec>.25){const k=Math.min(1.6,m.rec)*this.hv*1.55;this.kick(k,1,0,-2.3);this.kick(k,2,0,1.5);this.kick(k,m.aimArm==='armL'?8:6,0,-3.4);this.kick(k,7,0,1.4);this.kick(k,17,0,-1.6);this.kick(k,18,0,-1.6);this.sz.v-=2.2*k;this.drop.v+=1.3*k}this.rec=m.rec;
   if(m.hitT-this.hit>.3){const k=m.hitT*this.hv*1.45,d=Math.random()<.5?1:-1;this.kick(k,1,1,2.2*d);this.kick(k,1,2,1.6*d);this.kick(k,2,1,-3*d);this.kick(k,5,2,-1.7);this.kick(k,7,2,1.7);this.kick(k,6,0,2.4);this.kick(k,8,0,2.4);this.drop.v+=1.6*k;this.sx.v+=1.4*d*k}this.hit=m.hitT}
  const cy=Math.cos(m.yaw),sy=Math.sin(m.yaw),vf=(this.vs.x*sy+this.vs.z*cy),sp=this.vs.length(),af=this.ac.x*sy+this.ac.z*cy,as=this.ac.x*cy-this.ac.z*sy,mv=cl(sp/5,0,1),calm=1-mv,live=m.dead?0:1;
  if(m.fall)this.limp=Math.min(1,this.limp+dt*2.6);else this.limp=0;
  if(!quad)this.feet(dt,s,fly,sp,b);
  // 골반: 무게를 디딘 발 쪽으로 옮기고, 속도가 바뀌면 몸이 기운다
  const sv=this.sv,I=live*calm*(1-cl(m.crouch*1.2,0,1))*(1-m.aim);let sw=0;if(!quad&&!this.gt)for(const l of this.leg)if(l.sw)sw-=l.s*.15*(1-Math.abs(2*l.t/l.d-1)*.4);
  if(dt>0){const w=sv.w.step(dt)*I;this.sx.step(dt,sw+w);this.sz.step(dt,cl(vf*.006,-.1,.1));this.pit.step(dt,cl(af*.0042,-.15,.17)+cl(vf*.009,-.1,.13));this.rol.step(dt,cl(-as*.0028,-.1,.1)-(sw+w)*.32);this.drop.step(dt,.13+Math.sin(this.t*1.55)*.05*I+m.crouch*.95+m.guard*.3+this.limp*1.1);this.air+=((fly?1:0)-this.air)*(1-Math.exp(-dt*(fly?16:30)))}
  const bz=Math.sin(this.t*83)*.5+Math.sin(this.t*131+1.3)*.5,bw=Math.sin(this.t*67+2)*.6+Math.sin(this.t*113)*.4,hum=live*(1.2*m.aim+.9*Math.min(1,m.crouch))*(m.ak>0||m.aim>0||m.crouch>.15?1:0),br=Math.sin(this.t*1.55)*I,b2=Math.sin(this.t*1.55-.9)*I;/* br: 유압이 오르내리는 느린 숨 */
  const S0=this.S*mv,c2=this.gt?(this.gp-.3)*4*Math.PI:0,nd=this.gt?Math.cos(c2-.9)*mv:0;this.nd=(this.nd||0)+(nd-(this.nd||0))*(1-Math.exp(-dt*14));/* 걸음마다 한 박자 늦게 고개와 가슴이 끄덕인다 */const g=G[0];g.rotation.x+=this.pit.x*.55;g.rotation.z+=this.rol.x-this.swy*.42;g.rotation.y+=S0*.1;
  // 몸통, 머리, 팔: 목표가 갑자기 멈추면 지나쳤다가 돌아온다
  // 자세가 갑자기 바뀌어도 관절은 이어서 움직인다
  for(const i in this.b){const r=G[i].rotation,q=this.sm[i]??=[r.x,r.y,r.z],w=dt>0?1-Math.exp(-dt*30):0;q[0]+=(r.x-q[0])*w;q[1]+=(r.y-q[1])*w;q[2]+=(r.z-q[2])*w;r.set(q[0],q[1],q[2])}
  if(dt>0)for(const i in this.b){const o=SP[i],r=G[i].rotation,q=this.b[i],R=[r.x,r.y,r.z],w=o[0]*this.hv;for(let a=0;a<3;a++){const c=q[a];if(c.p!=null){const tv=cl((R[a]-c.p)/dt,-13,13);c.v+=(tv-c.pv)*-o[2];c.pv=tv}c.p=R[a];const f=a===0?(i>4&&i<9?-af*.55:i==1?-af*.18:i>16?-af*.5:af*.3):0;for(let n=Math.max(1,Math.ceil(dt/.018)),h=dt/n,j=0;j<n;j++){c.v+=(f-c.x*w*w-2*o[1]*w*c.v)*h;c.x=cl(c.x+c.v*h,-o[3],o[3])}}}
  const ad=(i,x,y,z)=>{const q=this.b[i];if(!q)return;const r=G[i].rotation;r.x+=q[0].x*(i>4&&i<9?1-.8*mv:1-.5*mv)+x;r.y+=q[1].x+y;r.z+=q[2].x+z},S=this.S*(m.ak>0?m.ak*.7:0)*mv;
  if(dt>0)for(const k in sv)if(k!=='w')sv[k].step(dt);
  ad(1,this.pit.x*.6+bz*.0016*hum+br*.016+this.nd*.035,sv.ty.x*I-S*.13-S0*.17,-this.rol.x*.75+this.swy*.62);ad(2,sv.hp.x*I-this.pit.x*.7-b2*.02-this.nd*.062,sv.hy.x*I-sv.ty.x*I*.5+S*.12+S0*.2+cl(this.yr*.09,-.3,.3)*mv,-this.rol.x*.3-this.swy*.34);
  ad(5,sv.r5.x*I+bw*.0022*hum+S*.16+b2*.022,0,0);ad(6,sv.r6.x*I+bz*.005*hum,sv.y6.x*I,0);ad(7,sv.r7.x*I-bw*.0022*hum-S*.16+b2*.022,0,0);ad(8,sv.r8.x*I-bz*.005*hum,sv.y8.x*I,0);ad(17,0,0,0);ad(18,0,0,0);
  if(this.limp>0){const k=ez(this.limp);G[1].rotation.x+=.34*k;G[2].rotation.x+=.5*k;for(const i of[5,7])G[i].rotation.x+=.3*k}
  if(quad){g.position.y=m.Y0-(this.drop.x-.13)*.45+bz*.006*hum;return}
  this.solve(s,b,bz*.007*hum)}
 /** 두 발이 엇갈리지 않게: 발은 늘 몸의 제 쪽에 머물고, 몸이 돌면 디딘 발도 비틀린 만큼 따라 돈다. 옆으로 갈 때는 앞발을 벌리고 뒷발을 모으는 옆걸음이 된다 */
 side(l,v,s){const m=this.m,c=Math.cos(m.yaw),n=Math.sin(m.yaw),x=((v.x-m.pos.x)*c-(v.z-m.pos.z)*n)/s*l.s,h=Math.abs(l.hx),lo=h*.42,w=h*.3;/* 가까워질수록 부드럽게 막는다 */if(x>=lo+w)return;const q=(x-lo)/w,y=lo+(q<-4?0:w*Math.log1p(Math.exp(q*2.2))/2.2/1.05),d=(Math.max(y,x)-x)*l.s*s;v.x+=c*d;v.z-=n*d}
 /** 걸음: 발이 몸보다 앞에 닿고, 몸이 그 위를 지나가고, 뒤꿈치부터 떨어진다. 빨라지면 두 발이 다 뜨는 달리기가 된다 */
 feet(dt,s,fly,sp,b){const m=this.m,c=Math.cos(m.yaw),n=Math.sin(m.yaw),go=sp>1.4,W=this.wd=(this.wd??1)+((go?.66:1)-(this.wd??1))*(1-Math.exp(-dt*9));
  if(fly){this.snap();if(!m.fall)this.wasFly=1;this.gt=0;return}if(this.wasFly){this.wasFly=0;this.snap();this.drop.v+=9;this.jolt(1.7)}
  if(!dt)return;const home=l=>C.set(m.pos.x+(l.hx*W*c+l.hz*n)*s,0,m.pos.z+(l.hz*c-l.hx*W*n)*s),LL=this.max*s,tr=LL*1.02;/* tr: 한 발이 땅을 딛는 동안 몸이 나아가는 길이 */
  const step=l=>{l.sw=0;if(l.go){this.drop.v+=.7*this.hv;this.kick(.35,1,0,.55);this.kick(.35,2,0,.9)}else{l.lh=l.fp=l.dz=0;this.jolt(.4*this.hv)}if(l.go||l.e>.5)this.onstep?.(m,l.p.clone().setY(b))};
  for(const l of this.leg){home(l);l.e=Math.hypot(C.x-l.p.x,C.z-l.p.z);l.ey=Math.abs(wrap(m.yaw-l.yaw));if(l.e>4.4){l.p.copy(C);l.yaw=m.yaw;l.sw=0;l.e=0}}
  const[p,q]=this.leg;
  if(go){/* 사람 걸음의 차례: 뒤꿈치가 먼저 닿고, 발바닥이 눕고, 몸이 그 위를 지나가고, 앞꿈치로 밀어낸다 */
   const vk=cl(sp/5,0,1),Ls=LL*(.5+.46*vk),du=.62-.07*cl((sp-3)/4,0,1),T=2*Ls/Math.max(sp,1.7),sd=T*(1-du),ts=T*du,qo=.3+.34*vk,qh=.1+.2*vk;
   if(!this.gt){this.gt=1;const back=l=>(l.p.x-m.pos.x)*n+(l.p.z-m.pos.z)*c,a=p.sw?0:q.sw?1:back(p)<back(q)?0:1;this.gp=(a?du-.5+1:du)%1;this.gn=0}
   let bo=this.gn<.5?1.5:1;for(const l of this.leg)if(!l.sw&&l.e>LL*.62)bo=Math.max(bo,1+(l.e/LL-.62)*5);bo=Math.min(bo,2.2);this.gn+=dt/T*bo;
   this.gp=(this.gp+dt/T*bo)%1;for(const[i,l]of this.leg.entries()){const h=(this.gp+(i?.5:0))%1;
    if(h<du){if(l.sw&&l.t>.05){if(l.go&&l.tg)l.p.copy(l.tg);step(l)}l.sw=0;const a=h/du,z=this.gn<.35?0:1;l.fp=l.q0==null||a>.2?0:l.q0*(1-ss(a/.2));if(a>.2)l.q0=null;l.fp+=qo*z*ss((a-.5)/.5)**1.15;piv(l,l.fp,PV);l.lh=PV.y;l.dz=PV.z;continue}
    if(!l.sw||!l.go){l.sw=1;l.t=0;l.f.copy(l.p);l.fy=l.yaw;l.go=1;l.u0=(h-du)/(1-du);l.q1=l.fp}l.t+=dt;l.d=sd;const u=cl((h-du)/(1-du),0,1),k=cl((u-l.u0)/(1-l.u0+1e-3),0,1),e=k*k*k*(k*(6*k-15)+10)*.55+ss(k)*.45;/* 돌 때는 몸이 가 있을 자리와 방향을 미리 셈해서 딛는다 (발이 엇갈리지 않게) */const ta=(1-u)*sd/bo+ts*.5,yq=cl(this.yr*ta*.85,-1,1),y1=m.yaw+yq,cq=Math.cos(y1),sq=Math.sin(y1),ch=Math.cos(yq/2),sh=Math.sin(yq/2),vx=this.vs.x*ch+this.vs.z*sh,vz=this.vs.z*ch-this.vs.x*sh;C.set(m.pos.x+vx*ta+(l.hx*W*cq+l.hz*sq)*s,0,m.pos.z+vz*ta+(l.hz*cq-l.hx*W*sq)*s);this.side(l,C,s);(l.tg??=V()).copy(C);l.p.lerpVectors(l.f,C,e);l.yaw=l.fy+wrap(m.yaw+yq*.6-l.fy)*Math.min(1,e*1.3);
     l.fp=l.q1*(1-ss(k/.5))-qh*ss((k-.4)/.5);l.q0=l.fp;piv(l,l.fp,PV);l.lh=PV.y+(.1+.2*vk)*Math.sin(Math.PI*Math.pow(k,.8));l.dz=PV.z}
   const c2=this.gp-(du-.5)/2,am=Math.min(1,this.gn*2)*vk;this.bob=(.07*Math.cos(c2*4*Math.PI))*am;this.swy=-.17*Math.cos((this.gp-du/2)*2*Math.PI)*am;this.low=.2*am}
  else{this.gt=0;for(const l of p.e+p.ey>q.e+q.ey?[p,q]:[q,p]){const o=l===p?q:p;if(l.sw||m.dead)continue;if(!(l.e>.24||l.ey>.22))continue;if(o.sw&&o.t/o.d<.8)continue;l.sw=1;l.t=0;l.f.copy(l.p);l.fy=l.yaw;l.d=.3;l.go=0;l.z0=l.dz}
   for(const l of this.leg)if(l.sw){if(l.go){l.go=0;l.t=0;l.d=.2;l.f.copy(l.p);l.fy=l.yaw;l.l0=l.lh;l.f0=l.fp;l.z0=l.dz}l.t+=dt;const k=Math.min(1,l.t/l.d),e=ez(k);home(l);l.p.lerpVectors(l.f,C,e);l.yaw=l.fy+wrap(m.yaw-l.fy)*e;l.lh=l.l0!=null?l.l0*(1-e):.34*Math.sin(Math.PI*Math.pow(k,.85));l.fp=l.l0!=null?l.f0*(1-e):.12*Math.sin(k*Math.PI);l.dz=(l.z0||0)*(1-e);if(k>=1){l.l0=null;step(l)}}}
  if(!go){const z=Math.exp(-dt*9);this.bob*=z;this.swy*=z;this.low*=z;for(const l of this.leg)if(!l.sw&&l.fp){l.fp*=z;piv(l,l.fp,PV);l.lh=PV.y;l.dz=PV.z;if(Math.abs(l.fp)<.01)l.fp=l.lh=l.dz=0}}for(const l of this.leg){this.side(l,l.p,s);const y=wrap(l.yaw-m.yaw);if(Math.abs(y)>.6)l.yaw=m.yaw+Math.sign(y)*.6}let f=0;for(const l of this.leg){l.fz=((l.p.x-m.pos.x)*n+(l.p.z-m.pos.z)*c)/s;f+=l.fz*-l.s}this.S+=(cl(f/1.5,-1,1)-this.S)*(1-Math.exp(-dt*22))}
 solve(s,b,jt){const m=this.m,G=m.G,c=Math.cos(m.yaw),n=Math.sin(m.yaw),g=G[0],air=this.air,li=this.limp;let dr=this.drop.x*(1-air*.7);
  for(const l of this.leg){if(m.fall)l.loc.copy(l.rest);else{const x=(l.p.x-m.pos.x)/s,z=(l.p.z-m.pos.z)/s;l.loc.set(x*c-z*n,l.rest.y+l.lh,x*n+z*c)}l.ly=m.fall?0:wrap(l.yaw-m.yaw);l.q=l.fp;if(!m.fall){l.loc.x+=Math.sin(l.ly)*l.dz;l.loc.z+=Math.cos(l.ly)*l.dz;if(!l.sw&&!l.fp){const bk=cl(-(l.loc.z+.2)-.45,0,1.1);l.q=bk*.55;piv(l,l.q,PV);l.loc.y+=PV.y;l.loc.z+=PV.z}}
   if(air>.01){l.loc.x+=(l.hx-l.loc.x)*air;l.loc.y+=(l.rest.y+.16+(l.s>0?.3:0)-l.loc.y)*air;l.loc.z+=(l.rest.z-.35+(l.s>0?.5:0)-l.loc.z)*air;l.ly*=1-air;l.q=l.q*(1-air)+.45*air}}
  g.position.set(this.P0.x+this.sx.x+this.swy,this.P0.y-dr-this.bob-this.low+jt,this.P0.z+this.sz.x);Q0.setFromEuler(g.rotation);
  let ex=0;for(const l of this.leg){H.copy(l.h).applyQuaternion(Q0).add(g.position);const h=Math.hypot(H.x-l.loc.x,H.z-l.loc.z),mx=Math.sqrt(Math.max(.4,this.max**2-h*h));ex=Math.max(ex,H.y-l.loc.y-mx)}if(ex>0)g.position.y-=Math.min(1.3,ex);
  for(const[i,l]of this.leg.entries()){H.copy(l.h).applyQuaternion(Q0).add(g.position);D.copy(l.loc).sub(H);const d=cl(D.length(),.6,l.L1+l.L2-.002);D.normalize();E.set(l.s*(.3-.16*(1-(this.wd??1))/.34+.3*li),0,1).applyAxisAngle(UP,cl(l.ly,-.5,.5)*.5+g.rotation.y*.3);P.copy(E).addScaledVector(D,-E.dot(D)).normalize();const a=(l.L1**2-l.L2**2+d*d)/(2*d),hh=Math.sqrt(Math.max(0,l.L1**2-a*a));K.copy(H).addScaledVector(D,a).addScaledVector(P,hh);
   basis(Q,A.copy(K).sub(H),E).multiply(l.r1);basis(Qs,B.copy(H).addScaledVector(D,d).sub(K),E).multiply(l.r2);Qf.setFromAxisAngle(UP,l.ly).multiply(Z4.setFromAxisAngle(XX,l.q));const[x,y,z]=l.b;l.K.copy(K);l.H.copy(H);
   if(G[15+i])G[15+i].rotation.x=-Math.max(0,Math.atan2(K.z-H.z,H.y-K.y)-l.t0)*.7;
   G[z].quaternion.copy(Z4.copy(Qs).invert()).multiply(Qf);G[y].quaternion.copy(Z4.copy(Q).invert()).multiply(Qs);G[x].quaternion.copy(Z4.copy(Q0).invert()).multiply(Q)}}}
const Z4=new T.Quaternion;
/* ── 관절 부품: 무릎과 팔꿈치의 축, 몸을 접을 때마다 늘었다 줄었다 하는 유압 실린더 ── */
const CAP={valk:'#5a5148',saber:'#5f5236',atlas:'#4d4434',helix:'#5a4a30',orion:'#3c474c',igni:'#5c4524',zeni:'#7a6334',nox:'#4e4231'},cyl=(()=>{const a=.5,c=.08,g=new T.LatheGeometry([[0,-a],[1-c*1.6,-a],[1,-a+c],[1,a-c],[1-c*1.6,a],[0,a]].map(p=>new T.Vector2(...p)),14);g.computeVertexNormals();const h=g.toNonIndexed();h.computeVertexNormals();return h})();
/** 몸 표면까지의 거리를 한 번만 잰다 */
const probe=(L,at,ar,lg)=>{const kk='kit'+ar+lg;if(L[kk])return L[kk];const p=[],v=V();for(const e of L.geo)if(e.k&&(e.grp==='ar'+ar||e.grp==='lg'+lg||e.grp==='base')){const a=e.g.attributes.position;for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i).multiplyScalar(e.s);p.push([v.x,v.y,v.z+(e.z||0)])}}
 const band=(s,y,h,x0,rx,z0=0,rz=9)=>{const L=p.filter(q=>Math.abs(q[1]-y)<h&&q[0]*s>.05&&Math.abs(q[0]-x0)<rx&&Math.abs(q[2]-z0)<rz),n=L.length;if(n<9)return null;const X=L.map(q=>q[0]).sort((a,b)=>a-b),Z=L.map(q=>q[2]).sort((a,b)=>a-b),i=n*.07|0;return{x0:X[i],x1:X[n-1-i],z0:Z[i],z1:Z[n-1-i]}};return L[kk]={band}};
export class Kit{constructor(m,L,at,re){this.m=m;const vr=s=>m.lv[s]&&L.geo.some(e=>e.k&&e.grp===s+1)?1:0;this.key=''+vr('ar')+vr('lg');if(re&&m.kit.key===this.key)return;const{band}=probe(L,at,vr('ar'),vr('lg')),I=this.I=[],k=m.u.k,dk='#24262a',md='#4b4e52',rod='#b9b6ae',cap=CAP[k]||'#5d2a1c',ln=(b0,p0,b1,p1,r,c,o={})=>I.push({t:1,b0,p0:p0.clone().sub(at(b0)),b1,p1:p1.clone().sub(at(b1)),r,c,...o}),ds=(b,p,r,w,c)=>I.push({t:0,b,p:p.clone().sub(at(b)),r,w,c});
  if(!L.nk)for(const[h,n,a,s]of[[9,10,11,-1],[12,13,14,1]]){const H=at(h),N=at(n),F=at(a),z=band(s,N.y,.12,N.x,.75)||{x0:N.x-.35,x1:N.x+.35,z0:N.z-.4,z1:N.z+.4},w=Math.min(1.1,z.x1-z.x0),cx=(z.x0+z.x1)/2,zc=Math.max(N.z-.12,(z.z0+z.z1)/2-.05),K=V(cx,N.y,zc);
   ds(n,K,.23,w*.94,dk);ds(n,K,.12,w+.03,cap);
}
  if(!L.nk)for(const[u,f,s]of[[5,6,-1],[7,8,1]]){const U=at(u),N=at(f),z=band(s,N.y,.1,N.x,.42,N.z,.6)||{x0:N.x-.25,x1:N.x+.25,z0:N.z-.3,z1:N.z+.3},w=Math.min(.8,z.x1-z.x0),K=V((z.x0+z.x1)/2,N.y,(z.z0+z.z1)/2);ds(f,K,.14,w*.8,dk);ds(f,K,.08,w*.8+.05,cap);}
  const mt=this.mt=new T.MeshStandardMaterial({metalness:.55,roughness:.52,envMapIntensity:1.1});mt.clippingPlanes=m.mat.a.clippingPlanes;const g=this.g=new T.InstancedMesh(cyl,mt,I.length),c=new T.Color;I.forEach((e,i)=>g.setColorAt(i,c.set(e.c)));g.frustumCulled=false;g.castShadow=true;g.receiveShadow=true;g.matrixAutoUpdate=false;g.updateMatrixWorld=()=>{};g.matrixWorld.identity();m.root.add(g);this.qx=new T.Quaternion().setFromAxisAngle(V(0,0,1),Math.PI/2)}
 step(){const G=this.m.G,s=this.m.root.scale.x,k=this.m.mat.u.uBurn.value;this.mt.color.setScalar(1-.75*k);this.I.forEach((e,i)=>{if(e.t){A.copy(e.p0).applyMatrix4(G[e.b0].matrixWorld);B.copy(e.p1).applyMatrix4(G[e.b1].matrixWorld);C.copy(B).sub(A);const n=C.length()||1e-3,l=e.f?n0(e,n):n;Q.setFromUnitVectors(UP,C.divideScalar(n));D.copy(A).addScaledVector(C,l/2);M.compose(D,Q,E.set(e.r*s,l,e.r*s))}else{G[e.b].matrixWorld.decompose(B,Q,C);D.copy(e.p).applyMatrix4(G[e.b].matrixWorld);Q.multiply(this.qx);M.compose(D,Q,E.set(e.r*s,e.w*s,e.r*s))}this.g.setMatrixAt(i,M)});this.g.instanceMatrix.needsUpdate=true}
 remove(){this.g.parent?.remove(this.g);this.g.dispose();this.mt.dispose()}}
const n0=(e,n)=>e.l??=n*e.f;
