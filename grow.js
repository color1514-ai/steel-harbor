// 키우기: 파츠 다섯 부위, 레벨, 특기를 규칙에 쓰는 숫자로 바꾼다 (그림 없음)
import {NEWC} from './pal.js';
export const TEAM=['valk','saber','atlas','helix','orion','igni','zeni','nox'],BASE=TEAM.slice(0,4),SLOT={wp:'무기',ar:'몸',bk:'등',lg:'다리',hd:'머리',am:'팔'},SLOTS=Object.keys(SLOT),COST=[4,10,20,30,40],MAXLV=15,MASTER=15;
/** 부위마다 [이름, 단계별 효과 설명] */
export const PARTS={
 valk:{wp:['장포신 라이플'],ar:['덧댐 장갑'],bk:['등 추진기'],lg:['충격 완충 다리'],hd:['다중 조준기'],am:['강화 팔']},
 saber:{wp:['추진 검날'],ar:['경량 장갑'],bk:['고속 추진기'],lg:['도약 다리'],hd:['간파 감지기'],am:['강화 팔']},
 atlas:{wp:['광선 대검'],ar:['중장갑'],bk:['등 추진기'],lg:['고정 말뚝 다리'],hd:['포탑 조준기'],am:['강화 팔']},
 helix:{wp:['대형 발사관'],ar:['반응 장갑'],bk:['비행 날개'],lg:['반동 흡수 다리'],hd:['유도 조준기'],am:['강화 팔']},
 orion:{wp:['연장 레일'],ar:['덧댐 장갑'],bk:['위장 망토'],lg:['고정 말뚝 다리'],hd:['장거리 조준기'],am:['강화 팔']},
 igni:{wp:['쌍발 화염포'],ar:['내열 장갑'],bk:['연료 탱크'],lg:['버팀 다리'],hd:['열 감지기'],am:['강화 팔']},
 zeni:{wp:['겹날 빔 소드'],ar:['근위 장갑'],bk:['겹날개'],lg:['비상 추진 다리'],hd:['전역 감지기'],am:['강화 팔']},
 nox:{wp:['톱날 대검'],ar:['흑요 장갑'],bk:['그림자 망토'],lg:['그림자 추진 다리'],hd:['야간 감지기'],am:['강화 팔']}};
/** 함께 싸우는 기체인지, 지금 출격하는 네 기체 */
export const has=(s,k)=>k==='orion'?!!s.nu:k==='zeni'?!!s.nz:k==='nox'?!!s.nx:k==='igni'?!!s.nf:true,squad=s=>s.sq?.length===4&&s.sq.every(k=>TEAM.includes(k)&&has(s,k))?s.sq:BASE;
/** 파츠 단계마다의 숫자. 4단계와 5단계는 옛 특별 장비가 하던 일을 이어받는다 */
export const PV={wp:[0,1,2,3,4,5],ar:[0,2,4,7,10,13],bk:[0,1,2,3,3,3],lg:[0,1,3,5,7,9],hd:[0,1,2,4,5,6],am:[0,1,3,5,7,9]},
 /** 숫자 말고 더 생기는 힘: [글, 숫자] */
 PX={wp:{5:['공격력 +1',{dmg:1}]},ar:{5:['턴마다 체력 1 회복',{regen:1}]},bk:{4:['첫 공격 +2',{fs:2}],5:['격파하면 한 번 더 행동',{again:1}]},lg:{5:['이동 +1',{mv:1}]},hd:{4:['필살기 강화',{ur:1}],5:['필살기 더 강화',{ur:1}]},am:{5:['격파하면 체력 2 회복',{vamp:2}]}},
 TIP={wp:'때릴 때마다 더 세게',ar:'더 오래 버텨요',bk:'더 멀리 움직여요',lg:'처음 맞는 공격을 막아요',hd:'안 다친 적을 더 세게 때려요',am:'맞붙어도 잘 버텨요'};
/** 파츠 모양 셋: [이름, 네 부위를 다 맞췄을 때 효과, 숫자]. 무기를 뺀 네 부위에 고른다 */
export const FORM={a:['표준','공격력 +1',{dmg:1}],b:['중장','방어막 +4',{grd:4}],c:['고속','이동 +1',{mv:1}]},FS=['ar','bk','lg','hd'],
 /** 파츠 하나마다 붙는 작은 효과 */
 FP={a:{hp:1},b:{grd:1},c:{fs:1}},
 /** 설계도: 그 전장을 별 셋으로 이기면 모양이 하나씩 열린다 */
 BP={0:['hd','c'],2:['ar','b'],4:['lg','c'],6:['bk','b'],8:['ar','c'],10:['lg','b'],12:['bk','c'],14:['hd','b']},
 bpAt=(sl,f)=>+Object.keys(BP).find(m=>BP[m][0]===sl&&BP[m][1]===f),hasF=(s,sl,f)=>f==='a'||(s.st?.[bpAt(sl,f)]||0)>2||s.lv>0,
 /** 지금 몸에 달려 있는 파츠: 빼 둔 부위는 0. f는 모양. */
 worn=(s,k)=>{const p=s.p?.[k]||{},o=s.po?.[k]||{},r={f:{}};for(const z of SLOTS){r[z]=o[z]?0:p[z]||0;const f=s.pf?.[k]?.[z];if(f&&hasF(s,z,f))r.f[z]=f}return r},
 /** 네 부위의 모양이 같으면 그 모양 */
 setOf=(s,k)=>{const w=worn(s,k),f=w.f.ar||'a';return FS.every(z=>w[z]&&(w.f[z]||'a')===f)?f:null},setN=(s,k,f)=>{const w=worn(s,k);return FS.filter(z=>w[z]&&(w.f[z]||'a')===f).length};
/** 특기: 3레벨과 6레벨에 둘 중 하나를 고른다 */
export const TRAIT={
 valk:[[['관통탄','뒤에 있는 적까지 맞혀요',{pierce:1}],['고속 구동','이동 +1, 방어막 +1',{mv:1,grd:1}]],[['대구경 탄','공격력 +1',{dmg:1}],['자동 수리','턴마다 체력 1 회복',{regen:1}]],[['지휘 통신','협공을 온 힘으로 해요',{duo:1}],['결전 사격','공격력 +1',{dmg:1}]]],
 saber:[[['연속 베기','적을 쓰러뜨리면 한 번 더 행동',{again:1}],['간파','방어막 +3',{grd:3}]],[['검기','한 칸 더 멀리 베요',{reach:1}],['거합','공격력 +1',{dmg:1}]],[['전투 회복','적을 쓰러뜨리면 체력 3 회복',{vamp:3}],['발도','안 다친 적에게 피해 +3',{fs:3}]]],
 atlas:[[['괴력','두 칸이나 밀어내요',{shove:1}],['강철 방벽','방어막 +3',{grd:3}]],[['지진 타격','부딪히면 피해 +2',{bump:2}],['자동 수리','턴마다 체력 1 회복',{regen:1}]],[['무쇠 심장','체력 +5',{hp:5}],['초유압 집게','공격력 +1',{dmg:1}]]],
 helix:[[['확산 탄두','옆의 적도 함께 다쳐요',{splash:1}],['장거리 유도','한 칸 더 멀리 쏴요',{range:1}]],[['대형 탄두','공격력 +1',{dmg:1}],['긴급 회피','이동 +1, 방어막 +1',{mv:1,grd:1}]],[['엄호 사격','협공을 온 힘으로 해요',{duo:1}],['파편 강화','옆으로 튀는 피해 +2',{splash:2}]]],
 orion:[[['과충전','안 다친 적에게 피해 +2',{fs:2}],['위장막','방어막 +3',{grd:3}]],[['초전도 레일','공격력 +1',{dmg:1}],['신속 배치','이동 +1, 방어막 +1',{mv:1,grd:1}]],[['지원 저격','협공을 온 힘으로 해요',{duo:1}],['한계 돌파','공격력 +1',{dmg:1}]]],
 igni:[[['네이팜','화상 피해 +2',{bn:2}],['방열 장막','방어막 +3',{grd:3}]],[['긴 불줄기','한 줄 더 멀리 태워요',{reach:1}],['고압 분사','공격력 +1',{dmg:1}]],[['불사조','적을 쓰러뜨리면 체력 3 회복',{vamp:3}],['과열','공격력 +1',{dmg:1}]]],
 zeni:[[['연속 돌격','적을 쓰러뜨리면 한 번 더 행동',{again:1}],['빛의 방패','방어막 +3',{grd:3}]],[['긴 빛날','한 칸 더 꿰뚫어요',{reach:1}],['최대 출력','공격력 +1',{dmg:1}]],[['빛의 순환','적을 쓰러뜨리면 체력 3 회복',{vamp:3}],['초월','공격력 +1',{dmg:1}]]],
 nox:[[['영혼 수확','적을 쓰러뜨리면 체력 3 회복',{vamp:3}],['그림자 장막','방어막 +3',{grd:3}]],[['긴 칼날','곧은 쪽으로 한 칸 더 멀리 베요',{reach:1}],['칠흑','공격력 +1',{dmg:1}]],[['연쇄 처형','적을 쓰러뜨리면 한 번 더 행동',{again:1}],['월식','공격력 +1',{dmg:1}]]]};
export const need=l=>60+44*(l-1);
/** 예전 저장: 레벨과 채운 정도는 그대로 두고 새 경험치 눈금으로 옮긴다. 이미 얻은 무기도 그대로 */
export function slower(s){for(const k of TEAM){const g=s.g?.[k];if(!g?.x)continue;let x=g.x,l=1;while(l<MAXLV&&x>=34+20*(l-1)){x-=34+20*(l-1);l++}const f=l<MAXLV?x/(34+20*(l-1)):0;let n=0;for(let i=1;i<l;i++)n+=need(i);g.x=Math.round(n+f*(l<MAXLV?need(l):0))}s.gw={...s.gw};for(const g in OLDG)if((s.st?.[OLDG[g][0]]||0)>0||s.lv>0)s.gw[g]=1}
export const level=x=>{let l=1;while(l<MAXLV&&x>=need(l)){x-=need(l);l++}return{l,x:l<MAXLV?x:0,n:l<MAXLV?need(l):0}};
/** 레벨이 오를 때마다 얻는 것 */
export const PERK={2:'체력 +1',3:'특기 고르기',4:'필살기 2단계',5:'공격력 +1',6:'특기 고르기',7:'필살기 3단계',8:'공격력 +1',9:'특기 고르기',10:'필살기 4단계',11:'공격력 +1',12:'체력 +3',13:'방어막 +2',14:'공격력 +1',15:'마스터, 특기 여섯 개 모두'};
export const pilot=(g,k)=>g?.[k]||{x:0,t:[],k:0};
/** S급: 체력과 공격이 20% 높다. 값은 rules.js의 본디 [체력, 공격] */
const SB={valk:[12,2],atlas:[16,3],zeni:[13,3],nox:[13,2]};export const SG=Object.keys(SB),grade=k=>SB[k]?'S':'A';
export function stats(save){const o={sq:squad(save)};for(const k of TEAM){const p=worn(save,k),g=pilot(save.g,k),l=level(g.x).l,r={dmg:PV.wp[p.wp||0]+(SLOTS.every(z=>p[z]>2)?1:0)+(l>4)+(l>7)+(l>10)+(l>13),mv:PV.bk[p.bk||0],hp:PV.ar[p.ar||0]+PV.am[p.am||0]+(l>1)+(l>3)+(l>6)*2+(l>8)*2+(l>11)*3,grd:PV.lg[p.lg||0]+(l>12)*2,fs:PV.hd[p.hd||0],lv:l,ur:(l>3)+(l>6)+(l>9)};TRAIT[k].forEach((t,i)=>{for(const j of l>=MASTER?[0,1]:l>=3+i*3&&g.t?.[i]!=null?[g.t[i]]:[])for(const[a,b]of Object.entries(t[j][2]))r[a]=(r[a]||0)+b});const add=q=>{for(const a in q)r[a]=(r[a]||0)+q[a]},pi=PILOT[seatOf(save,k)];add({dmg:pi.s[0],hp:pi.s[1],mv:pi.s[2]});if(pi.any||pi.k===k)add(pi.t[2]);for(const z of SLOTS)for(const l in PX[z])if(p[z]>=+l)add(PX[z][l][1]);for(const z of FS)if(p[z])add(FP[p.f[z]||'a']);if(p.am)add({hp:2});add({fs:1});const fs=setOf(save,k);if(fs)add(FORM[fs][2]);for(let i=0;i<awOf(save,k);i++)add(AWK[i][3]);o[k]=r}const b=save.bf;if(b==='gz')o.gz=4;if(b==='pw')o.pw=2;if(b==='hp')for(const k of TEAM)o[k].hp+=2;const h=help(save);if(h){o.pw=(o.pw||0)+h;for(const k of TEAM)o[k].hp+=h}o.w=o.sq.reduce((a,k)=>a+worth(k,o[k]),0)/4;/* 지휘관 계급은 정예 잣대에 넣지 않는다. 적이 따라 세지지 않아야 성장이 느껴진다 */const c=cmd(save);if(c>1)for(const k of TEAM)o[k].hp+=1;if(c>2)o.gz=Math.max(o.gz||0,1);if(c>3)for(const k of TEAM)o[k].dmg+=1;if(c>4)o.sup=1;/* S급의 힘도 정예 잣대에 넣지 않는다 */for(const k of SG){const[h,d]=SB[k],r=o[k];r.hp=Math.round((h+r.hp)*1.2)-h;r.dmg=Math.round((d+r.dmg)*1.2)-d}return o}
/** 같은 전장에서 지면 다음 도전에 힘을 보탠다 (세 번까지) */
export const help=s=>s.ls&&s.ls.m===s.m?Math.min(3,s.ls.n):0;
/** 이긴 뒤 셋 중 하나를 고르는 보상 */
export const BUFF={gz:['필살기 충전','다음 전투를 게이지가 가득 찬 채 시작'],pw:['항구 보강','다음 전투에서 항구 체력 +2'],hp:['긴급 정비','다음 전투에서 모두 체력 +2']};
export function gifts(save,m,rnd=Math.random,st=2){const c=2+(m>>1)+st-1,k=squad(save).map(k=>[level(save.g[k].x).l*10+rnd()*14,k]).filter(q=>level(save.g[q[1]].x).l<MAXLV).sort((a,b)=>a[0]-b[0])[0]?.[1],B=Object.keys(BUFF),f=B[rnd()*B.length|0],b=B[(B.indexOf(f)+1)%B.length];return[{t:'c',n:c},k?{t:'x',k,n:Math.round(need(level(save.g[k].x).l)*(.45+.07*st))}:{t:'b',b},{t:'b',b:f}]}
export function take(save,g){if(g.t==='c')save.c+=g.n;else if(g.t==='x')save.g[g.k].x+=g.n;else save.bf=g.b}
/** 파일럿: 능력치 [공격, 체력, 이동]은 어느 로봇에 타도 더해지고, 특징은 전용 로봇에 탈 때만 살아난다. 제로는 어디서나 살아난다 */
export const PILOT={
 kai:{n:'카이',k:'valk',s:[1,2,0],t:['지휘','협공을 온 힘으로 해요',{duo:1,grd:1}],d:'침착한 지휘관. 혼자보다 함께일 때 강하다',q:'등은 내가 맡는다. 앞만 보고 가',q2:'내가 앞장선다. 모두 따라와'},
 rei:{n:'레이',k:'saber',s:[1,0,1],t:['연격','적을 쓰러뜨리면 한 번 더 움직여요',{again:1}],d:'냉정한 검사. 한 번 뽑으면 멈추지 않는다',q:'한 번이면 충분해',q2:'검이 울고 있어. 가자'},
 gar:{n:'가렛',k:'atlas',s:[0,4,0],t:['불굴','방어막 +3',{grd:3}],d:'든든한 맏형. 웃으면서 앞에 선다',q:'내 뒤에 서. 하나도 안 뚫린다',q2:'하하, 어깨 좀 풀어 볼까'},
 mia:{n:'미아',k:'helix',s:[0,2,1],t:['자가 수리','턴마다 체력 1 회복',{regen:1}],d:'밝은 천재 기술자. 부서지면 그 자리에서 고친다',q:'망가져도 괜찮아, 내가 고치니까!',q2:'기체 상태 최고야. 출발하자!'},
 eli:{n:'엘리',k:'orion',s:[1,1,0],t:['첫 발','안 다친 적에게 피해 +3',{fs:3}],d:'말 없는 저격수. 첫 발은 빗나간 적이 없다',q:'...보인다',q2:'바람, 거리, 전부 읽었어'},
 sca:{n:'스칼렛',k:'igni',s:[2,1,0],t:['투지','적을 쓰러뜨리면 체력 2 회복',{vamp:2}],d:'거침없는 돌격대장. 불길 한가운데서 웃는다',q:'다 태워 버리자고!',q2:'뜨겁게 한판 가 보자고!'},
 ser:{n:'세라',k:'zeni',s:[1,1,1],t:['집중','필살기 피해가 커져요',{ur:1}],d:'고요한 에이스. 화를 낸 모습을 본 사람이 없다',q:'이제, 끝내겠습니다',q2:'이 날개에 모두를 싣겠습니다'},
 zero:{n:'제로',k:'nox',any:1,s:[2,2,1],t:['동조','어떤 로봇이든 공격력 +1',{dmg:1}],d:'과거를 모르는 히든 파일럿. 어떤 로봇도 자기 몸처럼 다룬다',q:'이 기체, 나를 기억하고 있군',q2:'지시는 필요 없다. 내가 끝낸다'}},
 PIL=Object.keys(PILOT),own=k=>PIL.find(p=>PILOT[p].k===k),seatOf=(s,k)=>s.pi?.[k]||own(k),rides=(s,p)=>TEAM.find(k=>has(s,k)&&seatOf(s,k)===p),hasP=(s,p)=>p==='zero'?!!s.nx||(s.st?.[15]||0)>0||s.lv>0:has(s,PILOT[p].k);
/** 녹스가 합류할 때 제로가 이미 다른 로봇에 타고 있으면, 쉬고 있는 파일럿을 녹스에 태운다 */
export function joinNox(s){s.nx=1;const b=TEAM.find(k=>k!=='nox'&&seatOf(s,k)==='zero');if(b){const f=PIL.find(p=>!TEAM.some(k=>k!=='nox'&&seatOf(s,k)===p));if(f)(s.pi??={}).nox=f}}
/** 파일럿 태우기: 다른 로봇에 타고 있었으면 서로 자리를 바꾼다. 쉬던 파일럿이면 지금 파일럿이 쉰다 */
export function seat(s,k,p){s.pi??={};const o=seatOf(s,k),b=rides(s,p);if(o===p||!hasP(s,p))return;s.pi[k]=p;if(b)s.pi[b]=o;for(const q of TEAM)if(q!==k&&q!==b&&has(s,q)&&seatOf(s,q)===p)s.pi[q]=own(q)}
export const EQ=['hd','ar','am','wp','bk','lg'];
/** 판 18까지 있던 특별 장비: [얻던 전장, 부위, 옮겨 줄 단계] */
const OLDG={g1:[1,'am',4],g2:[3,'wp',4],g3:[5,'am',5],g4:[7,'bk',4],g5:[9,'wp',5],g6:[11,'ar',5],g7:[13,'bk',5],g8:[15,'hd',5]};
/** 옛 기록: 팔은 가장 낮은 단계로 채워 주고, 특별 장비는 없애면서 그 힘을 같은 부위의 파츠 단계로 옮긴다. 쉬던 장비는 부품으로 준다 */
export function toSlots(s){if(!s.eq){s.eq=1;for(const k of TEAM){const p=s.p?.[k];if(p){const m=Math.min(...SLOTS.filter(z=>z!=='am').map(z=>p[z]||0));if(m)p.am=Math.max(p.am||0,m)}}}
 if(!s.pg){s.pg=1;let n=0;for(const g in OLDG){const[m,z,l]=OLDG[g],own=s.gw?.[g]||(s.st?.[m-1]||0)+(s.st?.[m]||0)>=5;if(!own)continue;n++;const k=s.ge?.[g];if(k&&TEAM.includes(k)){const p=(s.p??={})[k]??={};if((p[z]||0)<l)p[z]=l;else s.c+=20;if(s.po?.[k])delete s.po[k][z]}else s.c+=20}if(n)s.gone=n;delete s.ge;delete s.gw;delete s.gs}}
/** 각성: 제로 코어는 하나뿐이라 한 로봇만 히든 기체가 된다. [필요한 부품, 로봇 레벨, 설명, 숫자] */
export const AWK=[[20,5,'공격력 +1, 체력 +4, 필살기 강화',{dmg:1,hp:4,ur:1}],[40,9,'빛날개. 공격력 +1, 이동 +1, 방어막 +3',{dmg:1,mv:1,grd:3}],[70,12,'빛칼 여섯 자루. 한 턴에 두 번 행동',{twin:1,hp:4}]],
 AWN={valk:'발키온 제로',saber:'세이버 오메가',atlas:'아틀라스 타이탄',helix:'헬릭스 노바',orion:'오라이온 저지',igni:'이그니스 피닉스',zeni:'제니스 인피니티',nox:'녹스 레퀴엠'},awOpen=s=>s.open>=6||s.lv>0||!!s.aw,
 awOf=(s,k)=>{const a=s.aw;if(!a||a.k!==k)return 0;const l=level(pilot(s.g,k).x).l;let n=a.l;while(n&&l<AWK[n-1][1])n--;return n};
/** 코어를 다른 로봇으로 옮긴다 */
export function core(s,k){s.aw={k,l:s.aw?.l||0};}
/** 한 번이라도 해 본 저장인지, 어디까지 했는지 한 줄 */
export const played=s=>!!s&&((s.st||[]).some(a=>a>0)||(s.n?.k||0)>0||s.open>0||s.lv>0||!!s.run||TEAM.some(k=>s.g?.[k]?.x>0)),where=s=>`${Math.min(8,((s.open||0)>>1)+1)}장, 별 ${(s.st||[]).reduce((a,b)=>a+(b||0),0)}개`;
export const canAwk=(s,k)=>{const n=s.aw?.l||0;return awOpen(s)&&n<3&&(!s.aw||s.aw.k===k)&&s.c>=AWK[n][0]&&level(pilot(s.g,k).x).l>=AWK[n][1]};
export function awaken(s,k){if(!canAwk(s,k))return 0;const n=s.aw?.l||0;s.c-=AWK[n][0];s.aw={k,l:n+1};return n+1}
export const nameOf=(s,k,n)=>awOf(s,k)?AWN[k]:n;
/** 아직 고르지 않은 특기 번호, 없으면 -1 */
export const openTrait=(save,k)=>{const g=pilot(save.g,k),l=level(g.x).l;return l>=MASTER?-1:[0,1,2].findIndex(i=>l>=3+i*3&&g.t?.[i]==null)};
export const canBuy=(save,k)=>SLOTS.some(sl=>{const l=save.p?.[k]?.[sl]||0;return l<maxP(save)&&save.c>=costOf(save,k,sl)});
/** 강화에 드는 부품. 다른 로봇이 이미 그 단계까지 올렸으면 만드는 법을 아니까 반값 (상황에 맞게 기체를 바꿔 타기 쉽게) */
export const costOf=(s,k,z)=>{const l=s.p?.[k]?.[z]||0,c=COST[l];return TEAM.some(q=>q!==k&&(s.p?.[q]?.[z]||0)>l)?c/2:c};
/** 파츠 단계는 장을 마칠 때 열린다: 1장 3단계, 5장 4단계, 7장 5단계 */
export const OPENX={3:2,4:10,5:14},maxP=s=>s.lv>0||s.open>13&&(s.st?.[13]||0)>0?5:s.open>=10?4:s.open>=2?3:2;
/** 계급: [이름, 필요한 격파 수, 오를 때 받는 부품]. 로봇마다 따로 오른다 */
export const RANK=[['신병',0,0],['숙련병',8,2],['에이스',20,4],['격추왕',45,6],['전설',100,10]],rank=n=>RANK.findLastIndex(q=>n>=q[1]);
/** 새로 오른 계급을 적고 상을 준다 */
export const promote=s=>TEAM.filter(k=>{const g=s.g[k],r=rank(g?.k||0),o=g?.r||0;if(r<=o)return false;for(let i=o+1;i<=r;i++)s.c+=RANK[i][2];g.r=r;return true}).map(k=>[k,s.g[k].r]);
/** 도색: 기체마다 네 벌. 이기면 얻는 도료로 사고, 마지막 한 벌은 우두머리나 훈장으로만 열린다 */
export const DYE=[0,6,12],
 /** 기체마다 [이름, 주된 색, 받치는 색, 포인트 색] */
 COLS={valk:[['순백','#e6e4de','#d8322a','#2f62c0'],['흑금','#23262c','#b98524','#8f959b'],['창공','#dfe4e6','#2f86d0','#e0641c'],['홍련','#7e1a1a','#d8d0c0','#e8c25a']],saber:[['군청','#3f6ab0','#e4dfd2','#d6a048'],['묵검','#1a1c21','#a9b0b7','#c8281c'],['자운','#4a2163','#e0dcd4','#c79a3c'],['진홍','#86161c','#e4dcc8','#cf9a33']],atlas:[['에메랄드','#1f8a5a','#efe9da','#d9ab4a'],['사막','#a87f36','#4a4438','#e4decc'],['회성','#6d767e','#2f353c','#e8b62a'],['황금 거신','#c08f2a','#1f2227','#a82a1c']],helix:[['청록','#2f98a4','#e2e4de','#e09a38'],['황룡','#cf9018','#2a2d31','#2fa8b8'],['설화','#d6d9d9','#a02a22','#2c3036'],['흑야','#22262e','#46505a','#2fcfb0']],orion:[['심해','#3c7594','#b6c2c8','#86d83a'],['백야','#cdd2d4','#2f5f86','#f0b020'],['네온','#26292c','#4f575c','#54ff2a'],['적월','#7e1a22','#2b2d32','#e4ded2']],igni:[['적흑','#c03a26','#4a4440','#e6bc62'],['용암','#b8480f','#26262a','#e4decc'],['창염','#24448a','#23262c','#3fb0ff'],['백염','#b9bec3','#222327','#e2560f']],zeni:[['성기사','#ece8de','#2f62b8','#d6a048'],['흑기사','#2a2d33','#8f1f2a','#aeb6bd'],['벚꽃','#ece6e2','#d07f9a','#6a8ad8'],['홍천','#8a1420','#e4d8bc','#d0a040']],nox:[['암흑','#6a6272','#6a46ac','#d2a85a'],['백금','#d6d4cc','#7d1420','#c79a3c'],['월야','#22386a','#c4cede','#7aa4e8'],['태양','#6a1c1a','#e0a030','#f0d8a0']]},
 /** 특별한 색을 여는 일: 우두머리 첫 격파나 훈장 */
 SPC={valk:['d','levi','레비아탄 쓰러뜨리기'],saber:['m','nd','훈장 철벽'],atlas:['d','colo','콜로서스 쓰러뜨리기'],helix:['m','k200','훈장 해체 전문가'],orion:['m','as','훈장 찰떡 호흡'],igni:['d','obli','오블리비온 쓰러뜨리기'],zeni:['d','heli','헬리오스 쓰러뜨리기'],nox:['m','s42','훈장 전설의 지휘관']},
 hasC=(s,k,i)=>!i||i>4||(i>3?cmd(s)>5:i>2?SPC[k][0]==='d'?(s.n?.d2?.[SPC[k][1]]||0)>0:!!s.md?.[SPC[k][1]]:!!s.cw?.[k]?.[i]),
 /** 이긴 뒤 받는 도료 */
 dyeOf=(star,boss)=>1+(star>2)+(boss?2:0),buyC=(s,k,i)=>{if(hasC(s,k,i)||i>2||(s.dye||0)<DYE[i])return 0;s.dye-=DYE[i];((s.cw??={})[k]??={})[i]=1;return 1},
 /** 총사령관의 금색 도장 */
 GOLD=['총사령관 금장','#c79a34','#23262c','#f2e2b4'],
 /** 예전 저장: 별로 이미 열어 둔 색은 그대로 갖는다 */
 oldC=s=>{const n=(s.st||[]).reduce((a,b)=>a+(b||0),0);for(const k in s.pt||{})if(s.pt[k]>2)s.pt[k]=(s.pt[k]-1)%2+1;s.cw={};if(n>=6)for(const k of TEAM)s.cw[k]={1:1,...(n>=14?{2:1}:{})};s.dye=Math.min(12,n>>1)},
 /** 예전 저장의 여덟 색을 세 벌로 옮긴다 */
 pick=(s,k)=>{const i=s.pt?.[k]||0;return hasC(s,k,i)?i:0};
/** 훈장: [이름, 설명, 목표, 지금까지, 상으로 주는 부품] */
const n=(s,k)=>s.n?.[k]||0,full=t=>s=>Math.max(...TEAM.map(k=>SLOTS.reduce((a,q)=>a+Math.min(t,s.p?.[k]?.[q]||0),0)));
export const total=s=>s.st.reduce((a,b)=>a+(b||0),0),MEDAL={
 w1:['첫 승리','전투에서 이기기',1,s=>n(s,'w'),2],k50:['고철 수집가','적 50대 격파',50,s=>n(s,'k'),4],k200:['해체 전문가','적 200대 격파',200,s=>n(s,'k'),8],
 sk:['바다 청소','적 5대를 바다에 빠뜨리기',5,s=>n(s,'s'),4],bl:['불꽃놀이','연료통 10번 터뜨리기',10,s=>n(s,'b'),4],ul:['결정타','필살기 15번 쓰기',15,s=>n(s,'u'),4],
 nd:['철벽','피해 없이 5번 이기기',5,s=>n(s,'d'),5],lv:['명조종사','9레벨 만들기',9,s=>Math.max(...TEAM.map(k=>level(s.g[k]?.x||0).l)),5],aw:['각성','한 로봇을 끝까지 각성시키기',3,s=>s.aw?.l||0,20],ge:['한계 돌파','파츠 하나를 5단계로 강화하기',5,s=>Math.max(...TEAM.map(k=>Math.max(0,...SLOTS.map(z=>s.p?.[k]?.[z]||0)))),15],ms:['마스터 조종사','15레벨 만들기',15,s=>Math.max(...TEAM.map(k=>level(s.g[k]?.x||0).l)),20],pt:['완전 무장','한 로봇의 여섯 부위를 모두 2단계로',12,full(2),5],ex:['EX 공명','한 로봇의 여섯 부위를 모두 3단계로',18,full(3),15],
 fs:['한 벌의 멋','네 부위를 같은 모양으로 맞추기',1,s=>TEAM.some(k=>setOf(s,k))?1:0,5],fa:['모양 수집가','모양 설계도 여덟 장 모으기',8,s=>Object.values(BP).filter(q=>hasF(s,...q)).length,12],dc:['색의 장인','색 여덟 벌 모으기',8,s=>TEAM.reduce((a,k)=>a+[1,2,3].filter(i=>hasC(s,k,i)).length,0),12],
 s15:['별 사냥꾼','별 15개 모으기',15,total,5],s30:['항구의 영웅','별 30개 모으기',30,total,10],s42:['전설의 지휘관','별 42개 모으기',42,total,20],as:['찰떡 호흡','협공 20번 하기',20,s=>n(s,'as'),5],od:['한마음','오버드라이브 3번 쓰기',3,s=>n(s,'od'),8],mx:['최강의 기체','12레벨 만들기',12,s=>Math.max(...TEAM.map(k=>level(s.g[k]?.x||0).l)),10],dy:['오늘도 출근','오늘의 작전 5번 성공',5,s=>n(s,'dy'),8],ob:['붉은 달을 넘어','오블리비온 쓰러뜨리기',1,s=>s.n?.d2?.obli||0,10],s48:['완전한 새벽','별 48개 모두 모으기',48,total,30],he:['새벽을 되찾다','헬리오스 쓰러뜨리기',1,s=>s.n?.d2?.heli||0,15],br:['왕좌 앞의 다섯','보스 러시 이기기',1,s=>s.br?.win||0,20],en:['불침번','기습 작전 5연승',5,s=>s.en?.best||0,8]};
/** 새로 이룬 훈장을 적고 상을 준다 */
export const award=s=>{s.md??={};const L=Object.keys(MEDAL).filter(k=>!s.md[k]&&MEDAL[k][3](s)>=MEDAL[k][2]);for(const k of L){s.md[k]=1;s.c+=MEDAL[k][4]}return L};
/** 이긴 뒤 얻는 부품과 경험치 */
export const reward=(m,win,star)=>win?{c:3+star+(m>>1),x:34+m*7+star*4}:{c:1+(m>>2),x:16+m*3};

/** 추천 세팅: 출격하는 네 대의 파일럿, 무기, 파츠, 빈 특기를 가장 알맞게 맞춘 새 저장을 돌려준다. 고쳐진 수도 함께 */
const TANK={atlas:1.5,saber:1.15,igni:1.1,nox:1.1,zeni:1.1,valk:1,helix:.8,orion:.8};
export const worth=(k,r)=>{const t=TANK[k],v=q=>r[q]||0;return v('dmg')*3.2+v('hp')*.55*t+Math.min(v('mv'),3)*1.15+Math.max(0,v('mv')-3)*.35+v('grd')*.75*t+v('fs')*.9+(v('again')?4:0)+v('regen')*2.2*t+v('vamp')*.95+v('ur')*1.5+(v('duo')?1.4:0)+v('pierce')*2+v('reach')*2.2+v('range')*1.8+v('splash')*1.7+v('shove')*1.1+v('bump')*.9+v('bn')*1.3};
export function recommend(s0,only){const s=JSON.parse(JSON.stringify(s0)),K=only||squad(s),W=k=>worth(k,stats(s)[k]),n={pi:0,p:0,t:0,c:0};s.pi??={};s.p??={};s.po??={};for(const k of K)if(s.po[k]){n.p+=SLOTS.filter(z=>s.po[k][z]&&s.p[k]?.[z]).length;delete s.po[k]}
 // 파일럿: 네 자리에 앉힐 수 있는 모든 조합 중 가장 좋은 것
 const Q=only?squad(s).filter(k=>!K.includes(k)):[],P=PIL.filter(p=>hasP(s,p)&&!Q.some(k=>seatOf(s,k)===p)),was=Object.fromEntries(TEAM.map(k=>[k,seatOf(s,k)])),M=K.map(k=>{const o=s.pi[k],r=P.map(p=>{s.pi[k]=p;return W(k)+(own(k)===p?.8:0)});if(o)s.pi[k]=o;else delete s.pi[k];return r});
 let best=K.reduce((a,k,i)=>a+M[i][P.indexOf(was[k])],0)+.05,pick=null;const go=(i,u,v,L)=>{if(i===K.length){if(v>best){best=v;pick=L}return}P.forEach((p,j)=>{if(!(u>>j&1))go(i+1,u|1<<j,v+M[i][j],[...L,p])})};go(0,0,0,[]);
 if(pick){const free=new Set(P);K.forEach((k,i)=>{s.pi[k]=pick[i];free.delete(pick[i])});for(const k of TEAM)if(!K.includes(k)&&!Q.includes(k)&&has(s,k)){const p=free.has(was[k])?was[k]:free.has(own(k))?own(k):[...free][0];s.pi[k]=p;free.delete(p)}n.pi=K.filter((k,i)=>pick[i]!==was[k]).length}
 // 빈 특기, 그리고 파츠: 부품 하나에 가장 큰 힘이 되는 것부터
 for(const k of K){let i;while((i=openTrait(s,k))>=0){const t=s.g[k].t??=[],v=[0,1].map(j=>{t[i]=j;return W(k)});t[i]=v[1]>v[0]?1:0;n.t++}}
 const mx=maxP(s),gain=(k,z)=>{const p=s.p[k]??={},l=p[z]||0;if(l>=mx||s.c<costOf(s,k,z))return-1;const a=W(k);p[z]=l+1;const d=W(k)-a;if(l)p[z]=l;else delete p[z];return(d+.02)/costOf(s,k,z)};const T=K.flatMap(k=>SLOTS.map(z=>[k,z,gain(k,z)]));for(;;){let b=null;for(const q of T)if(q[2]>0&&(!b||q[2]>b[2]))b=q;if(!b)break;const[k,z]=b,l=s.p[k][z]||0,c=costOf(s,k,z);s.c-=c;n.c+=c;s.p[k][z]=l+1;n.p++;for(const q of T)if(q[0]===k||q[1]===z||q[2]>0&&s.c<costOf(s,q[0],q[1]))q[2]=gain(q[0],q[1])}
 n.all=n.pi+n.p+n.t;return{s,n}}

/** 화면에 보이는 숫자는 규칙 숫자의 스무 배 (체력, 공격, 방어막, 피해, 회복) */
export const X=20,big=t=>t.replace(/((?:첫 )?공격력?|체력|방어막|피해) \+(\d+)/g,(_,a,n)=>`${a} +${n*X}`).replace(/(\d+) 회복/g,(_,n)=>n*X+' 회복');
{const go=o=>{for(const k in o)if(typeof o[k]==='string')o[k]=big(o[k]);else if(o[k]&&typeof o[k]==='object')go(o[k])};for(const o of[PX,TRAIT,PERK,BUFF,PILOT,AWK,FORM])go(o)}
/** 파츠 하나마다 붙는 작은 효과 글 */
export const FPT={a:`체력 +${X}`,b:`방어막 +${X}`,c:`첫 공격 +${X}`};

/* ── 단계별 성장: 지휘관 계급, 성장 길, 전리품 ── */
/** 지휘관 계급: [이름, 모은 별, 모든 기체가 받는 힘] */
export const CMD=[['훈련병',0,'지휘관의 첫걸음'],['하사',6,'이길 때마다 부품 1개 더'],['중사',14,`모든 기체 체력 +${X}`],['소위',22,'필살기 한 칸 찬 채 시작'],['대위',30,`모든 기체 공격 +${X}`],['대령',40,'지원 사격 피해 1.5배'],['총사령관',48,'모든 기체 황금 도장']],cmd=s=>{const t=(s.st||[]).reduce((a,b)=>a+(b||0),0);return CMD.findLastIndex(q=>t>=q[1])};
/** 성장 길: 전장마다 받는 것. [종류, 번호]. r 로봇, b 파츠 설계도, c 제로 코어, x 파츠 강화 단계, z 히든 파일럿 */
const WHO={3:'orion',7:'igni',11:'zeni',13:'nox'};
export const ROAD=Array.from({length:16},(_,m)=>[...WHO[m]?[['r',WHO[m]]]:[],...m===5?[['c']]:m===15?[['z']]:[],...{1:[['x',3]],9:[['x',4]],13:[['x',5]]}[m]||[],...BP[m]?[['b',BP[m]]]:[]]);
export const gotR=(s,[t,k])=>t==='r'?has(s,k):t==='b'?hasF(s,...k):t==='c'?awOpen(s):t==='x'?maxP(s)>=k:hasP(s,'zero');
/** 이 전장에서 아직 받을 것. need: 이기기만 하면 0, 아니면 필요한 별 수. far면 이 전장만으로는 모자란다 */
export const leftR=(s,m)=>(ROAD[m]||[]).filter(r=>!gotR(s,r)).map(r=>{return{r,need:r[0]==='b'?3:0}});
/** 다음에 받을 가장 가까운 보상: 지금 전장부터 앞으로, 없으면 지나온 곳에서 */
export const nextR=(s,from)=>{for(const m of[...Array(16).keys()].map(i=>(from+i)%16)){const L=leftR(s,m);if(L.length)return{m,...L.find(q=>q.r[0]!=='b')||L[0]}}return null};
export const BOSS=['spec','levi','colo','obli','heli'];
/** 처음부터 고를 수 있는 밝은 색 넷. 저장된 번호가 바뀌지 않게 맨 뒤에 붙인다 */
for(const k of TEAM)COLS[k].push(GOLD,...NEWC[k].map(q=>q.slice(0,4)));
