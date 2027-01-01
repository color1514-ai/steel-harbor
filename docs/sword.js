// 아틀라스의 S급 대검: 피클이 그린 금속 칼과 날개 날밑(hilt.js), 금속 날 둘레로 타오르는 호박색 빛의 날
import * as T from 'three';import {V as HV,I as HI,M as HM} from './hilt.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),X1=V(1,0,0);
const C={};
/** 단계마다 [날 길이, 뿌리 폭의 반] */
const LV=[[4.72,.27],[4.74,.28],[4.76,.29],[4.78,.295],[4.8,.3],[4.84,.305]],SZ=.7,HS=.62,UP=.018;   // SZ: 대검 전체 크기 (기체 키보다 짧게)
/* 날의 윤곽: 길이 비율마다 폭 비율. 뿌리에서 조금 벌어졌다가 곧게 좁아져 바늘처럼 뾰족해진다 */
const OUT=[[0,.5],[.05,.95],[.12,1.08],[.2,.98],[.3,1],[.6,.93],[.84,.84],[.9,.62],[1,0]],wd=t=>{for(let i=1;i<OUT.length;i++)if(t<=OUT[i][0]){const[a,b]=OUT[i-1],[c,d]=OUT[i];return b+(d-b)*(t-a)/(c-a)}return 0};
/* 가운데가 두껍고 양쪽 끝이 종이처럼 얇은 마름모 단면. uv.x는 가운데에서 날끝까지(0~1), uv.y는 뿌리에서 칼끝까지 */
const lens=(z0,L,w,th,f=wd,T0=0,T1=1)=>{const P=[],U=[],I=[],n=40;for(let i=0;i<=n;i++){const t=T0+(T1-T0)*i/n,h=f(t)*w,c=th*Math.min(1,f(t)*1.25),z=z0+L*t;P.push(c,0,z, 0,h,z, -c,0,z, 0,-h,z);U.push(0,t,1,t,0,t,1,t);if(i<n)for(let k=0;k<4;k++){const a=i*4+k,b=i*4+(k+1)%4;I.push(a,b,a+4,b,b+4,a+4)}}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);const q=g.toNonIndexed();q.computeVertexNormals();return q};
const geo=l=>C[l]??=(()=>{const[L,w]=LV[l],z0=1.14,pl=(W,H)=>{const g=new T.PlaneGeometry(W,H);g.rotateX(Math.PI/2);g.rotateZ(Math.PI/2);g.translate(0,0,z0-.1+H/2);return g};
 return{L,w,z0,body:lens(z0,L,w,.034),fin:lens(0,1,.05,.03,t=>t<.25?.5+2*t:(1-t)/.75),gl:pl(w*4.4,L+.5)}})();
const hilt=(()=>{let m;return()=>m??=(()=>{const d=(t,A)=>new A(Uint8Array.from(atob(t),c=>c.charCodeAt(0)).buffer),v=d(HV,Int16Array),n=v.length/8,p=new Float32Array(n*3),o=new Float32Array(n*3),u=new Float32Array(n*2);
 for(let i=0;i<n;i++){for(let k=0;k<3;k++){p[i*3+k]=v[i*8+k]/3000*HS;o[i*3+k]=v[i*8+3+k]/32000}u[i*2]=v[i*8+6]/32000;u[i*2+1]=v[i*8+7]/32000}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(o,3));g.setAttribute('uv',new T.BufferAttribute(u,2));g.setIndex(new T.BufferAttribute(d(HI,Uint16Array),1));
 const t=new T.TextureLoader().load(HM);t.flipY=false;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
 return{g,m:new T.MeshStandardMaterial({map:t,color:'#f2f2ee',metalness:.42,roughness:.46,envMapIntensity:1.25})}})()})();
const VS='varying vec3 q;varying vec2 w;void main(){q=position;w=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
/* 날: 속은 투명한 호박색, 날 끝 선은 하얗게 달아오른다 */
const beam=q=>new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{r:{value:q.L/q.w}},vertexShader:VS,fragmentShader:'varying vec3 q;varying vec2 w;void main(){float e=w.x,t=w.y,g=smoothstep(.62,.97,e);vec3 k=mix(vec3(1.5,.58,.05),vec3(2.4,1.75,.85),g);k=mix(k,vec3(2.4,1.9,1.1),smoothstep(.9,1.,t));gl_FragColor=vec4(k,mix(.84,1.,max(g,smoothstep(.8,1.,t))));}'}),
 gm=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{c:{value:new T.Color('#ff9a1e')},k:{value:1}},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;uniform vec3 c;uniform float k;void main(){float x=abs(q.x-.5)*2.*mix(.8,2.1,q.y),y=smoothstep(0.,.1,q.y)*smoothstep(1.,.84,q.y),a=pow(max(0.,1.-x),2.8)*y;gl_FragColor=vec4(c*a*.6*k,1.);}'});
const gem=new T.PlaneGeometry(.5,.62),gg=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:VS,fragmentShader:'varying vec3 q;varying vec2 w;void main(){vec2 p=(w-.5)*2.;float a=pow(max(0.,1.-length(p)),2.);gl_FragColor=vec4(vec3(1.3,.62,.12)*a,1.);}'});
/** 자루를 쥔 손이 원점. ax는 날이 뻗는 쪽 */
export function greatSword(l=0){const q=geo(Math.min(5,l)),b=hilt(),g=new T.Group,i=new T.Group,ax=V(-.1,.83,.55).normalize(),x=X1.clone().addScaledVector(ax,-X1.dot(ax)).normalize();
 i.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,V().crossVectors(ax,x),ax));
 const add=(e,m,f)=>{const o=new T.Mesh(e,m);o.castShadow=true;f?.(o);i.add(o);return o};
 add(b.g,b.m);
 for(const k of[1,-1]){const o=new T.Mesh(gem,gg);o.rotation.y=k*Math.PI/2;o.position.set(k*.19,0,.93);o.renderOrder=7;i.add(o)}   // 가운데 보석의 빛
 if(l>2)for(const k of[1,-1])for(const[y,z,a,n]of[[.62,1.2,1.17,.62],[.56,.97,1.27,.42]]){const f=new T.Mesh(q.fin,q.m??=beam(q));f.position.set(0,k*y,z);f.rotation.x=-k*a;f.scale.set(1,1,n*(.8+.1*l));f.renderOrder=6;i.add(f)}   // 세 단계부터 날개에도 빛의 날
 const S=SZ*(1+UP*l);i.scale.setScalar(S);const B=new T.Group,y=new T.Mesh(q.body,q.m??=beam(q)),g1=new T.Mesh(q.gl,gm),g2=new T.Mesh(q.gl,gm);g2.rotation.z=Math.PI/2;g2.scale.y=.5;y.renderOrder=6;g1.renderOrder=g2.renderOrder=7;B.add(y,g1,g2);i.add(B);g.add(i);
 return{g,ax,B,at:ax.clone().multiplyScalar((q.z0+q.L)*S),lo:ax.clone().multiplyScalar(q.z0*S)}}
