// 규칙만 담은 파일. 확률이 없다. 적은 제 차례에 움직이고 닿으면 곧바로 때린다. 지금 턴을 끝내면 생길 일은 언제나 미리 보인다
export let W=6,H=8;export const DIR=[[0,-1],[1,0],[0,1],[-1,0]];
export const KIND={
 valk:{n:'발키온',side:'a',hp:12,mv:4,wp:'beam',dmg:2,w:'기관포',d:'일직선으로 쏘고 한 칸 밀어요'},
 saber:{n:'세이버',side:'a',hp:12,mv:4,wp:'blade',dmg:2,w:'대검',d:'앞 세 칸을 한 번에 베요'},
 atlas:{n:'아틀라스',side:'a',hp:16,mv:3,wp:'claw',dmg:3,w:'광선 대검',d:'힘껏 내려찍어 한 칸 밀어내요'},
 helix:{n:'헬릭스',side:'a',hp:12,mv:3,wp:'missile',dmg:3,w:'미사일',d:'건물 너머로 쏘고 둘레를 밀어내요'},
 orion:{n:'오라이온',side:'a',hp:11,mv:3,wp:'rail',dmg:2,line:1,w:'레일건',d:'한 줄의 적을 모두 꿰뚫어요'},
 igni:{n:'이그니스',side:'a',hp:13,mv:3,wp:'flame',dmg:2,w:'화염방사기',d:'앞쪽 네 칸에 불을 뿜고 화상을 입혀요'},
 zeni:{n:'제니스',side:'a',hp:13,mv:4,wp:'lance',dmg:3,fly:1,w:'빔 소드',d:'건물 위로 날아가 두 칸을 꿰뚫어요'},
 nox:{n:'녹스',side:'a',hp:13,mv:4,wp:'scythe',dmg:2,fly:1,w:'검은 대검',d:'한 바퀴 돌며 둘레 여덟 칸의 적을 모두 베요'},
 fang:{n:'러스트팽',side:'e',hp:2,mv:3,wp:'claw',dmg:1,hunt:8,d:'바로 옆을 물어뜯어요'},
 tara:{n:'타란튤라',side:'e',hp:3,mv:3,wp:'gun',dmg:1,d:'일직선으로 포를 쏴요'},
 phan:{n:'팬텀',side:'e',hp:1,mv:4,wp:'gun',dmg:1,hunt:6.8,d:'약하지만 빠른 저격수'},
 howl:{n:'하울러',side:'e',hp:3,mv:2,wp:'missile',dmg:1,d:'건물 너머로 포탄을 던져요'},
 anch:{n:'블랙앵커',side:'e',hp:5,mv:2,wp:'claw',dmg:2,heavy:1,d:'무거워서 밀리지 않아요'},
 spec:{n:'스펙터',side:'e',hp:7,mv:3,wp:'claw',dmg:2,boss:1,hunt:9,d:'빠르고 사나운 우두머리'},
 levi:{n:'레비아탄',side:'e',hp:14,mv:2,wp:'gun',dmg:2,heavy:1,line:1,boss:1,d:'한 줄을 모두 꿰뚫는 군함'},
 aegis:{n:'이지스',side:'e',hp:3,mv:3,wp:'gun',dmg:1,ward:2,d:'두 칸 안의 적에게 방어막을 줘요. 먼저 노리세요'},
 colo:{n:'콜로서스',side:'e',hp:16,mv:2,wp:'missile',dmg:2,heavy:1,boss:1,area:1,d:'십자로 포격해요. 반쯤 부서지면 깨어나요'},
 wrai:{n:'레이스',side:'e',hp:3,mv:4,wp:'blade',dmg:2,hunt:7.4,d:'앞 세 칸을 한 번에 베는 칼잡이'},
 obli:{n:'오블리비온',side:'e',hp:16,mv:3,wp:'lance',dmg:3,heavy:1,fly:1,boss:1,hunt:8,d:'건물 위로 날아와 두 칸을 꿰뚫어요. 반쯤 부서지면 깨어나요'},
 heli:{n:'헬리오스',side:'e',hp:18,mv:2,wp:'gun',dmg:3,heavy:1,line:1,boss:1,d:'태양빛으로 한 줄을 모두 태워요. 반쯤 부서지면 빛이 옆 칸까지 번져요'}};
/** 적의 갈래와, 우리 기체마다 잘 싸우는 상대(s)와 버거운 상대(w). 잘 싸우는 상대에게는 피해가 커지고 버거운 상대에게는 줄어든다 */
export const SORT={f:'빠른 적',g:'쏘는 적',h:'단단한 적'},CLS={fang:'f',phan:'f',wrai:'f',spec:'f',tara:'g',howl:'g',levi:'g',heli:'g',anch:'h',aegis:'h',colo:'h',obli:'h'};
export const ROLE={
 valk:{n:'지휘형',s:'',w:'',g:'버거운 상대가 없고, 혼자 떨어진 센 적에게 강해요',b:'크게 유리한 상대도 없어요',t:'누구를 넣을지 모를 때'},
 saber:{n:'돌격형',s:'g',w:'h',g:'쏘는 적에게 달려들어 여럿을 함께 베요',b:'단단한 적에게는 칼이 잘 안 들어요',t:'포와 총이 많은 전장'},
 atlas:{n:'방벽형',s:'h',w:'f',g:'체력이 가장 많고 단단한 적을 부숴요',b:'느려서 빠른 적을 자주 놓쳐요',t:'오래 버티거나 중장갑이 나올 때'},
 helix:{n:'포격형',s:'g',w:'f',g:'건물 너머의 쏘는 적을 먼저 부숴요',b:'빠른 적이 붙으면 힘들어요',t:'숨을 곳이 많은 전장'},
 orion:{n:'저격형',s:'h',w:'f',g:'장갑을 꿰뚫고 한 줄을 모두 맞혀요',b:'체력이 가장 적고 빠른 적에게 약해요',t:'단단한 적과 우두머리'},
 igni:{n:'화염형',s:'f',w:'h',g:'빠른 적 무리를 한꺼번에 태워요',b:'멀리 못 가고 단단한 적에게 약해요',t:'빠른 적이 몰려올 때'},
 zeni:{n:'비행형',s:'g',w:'h',g:'벽과 바다를 넘어 쏘는 적을 덮쳐요',b:'단단한 적에게는 힘이 덜 들어가요',t:'길이 막힌 전장'},
 nox:{n:'처형형',s:'f',w:'h',g:'둘러싸일수록 강하고 빠른 적을 베요',b:'단단한 적 하나와는 싸움이 길어져요',t:'적의 수가 많을 때'}};
/** 1 잘 싸움, -1 버거움 */
export const edge=(a,e)=>{const q=ROLE[a],c=CLS[e];return!q||!c?0:q.s===c?1:q.w===c?-1:0};
const fit=(from,o,n)=>{if(n>1&&from?.side==='e'&&o.side==='a'){const q=edge(o.k,from.k);/* 잘 맞는 적에게는 덜 아프다 */return[q>0?Math.max(1,Math.round(n*.82)):q<0?Math.round(n*1.1):n,0]}const e=n>1&&from?.side==='a'&&o.side==='e'?edge(from.k,o.k):0;return[e>0?Math.max(n+1,Math.round(n*1.38)):e<0?Math.max(1,Math.round(n*.74)):n,e]};
/** 네 대가 이 전장의 적과 얼마나 잘 맞는지: 기체마다 적 수를 세어 더한다 */
export const suit=(k,m)=>{const q=MAPS[m],L=[...q.e,...Object.values(q.sp).flat(),...q.t==='rush'?RUSH.slice(1).map(k=>[k]):[]];return L.reduce((a,e)=>a+edge(k,e[0])*(e[0]===q.tg||q.t==='rush'&&KIND[e[0]].boss?6:KIND[e[0]].boss?2:1),0)/L.length};
/** 둘째 무기. 칼잡이는 세 칸 넘게 떨어지면 총(shot)을, 총잡이는 두 칸 안에서 칼(stab)을 쓴다 */
export const ALT={valk:'빔 세이버',orion:'고속도',helix:'전투 검',saber:'돌격소총',atlas:'어깨포',igni:'유탄포',zeni:'빔 라이플',nox:'그림자 라이플',fang:'등 기관총',anch:'함포',spec:'팔 기관포',wrai:'단총',obli:'이클립스 포',tara:'앞발 찍기',phan:'단검',howl:'쇠주먹',levi:'충각',aegis:'방패 치기',colo:'쇠주먹',heli:'태양검'};
/** 적 설명에 붙는 한 줄 */
export const altT=k=>MEL[KIND[k].wp]?`세 칸 넘게 떨어지면 ${ALT[k]}`:`두 칸 안에서는 ${ALT[k]}`;
const MEL={claw:1,blade:1,lance:1,flame:1,scythe:1};export const melee=u=>!!MEL[u.wp||KIND[u.k].wp];
/** 고를 수 있는 거리: 1은 바로 앞, 9는 칼잡이의 총, 나머지는 미사일이 떨어지는 칸 */
const RNG=u=>u.wp==='missile'?u.range?[1,3,4,5,6]:[1,3,4,5]:MEL[u.wp]?[1,9]:[1];
/** 한 줄에서 처음 막히는 칸과 거리. 우리 편도 막는다 */
const first=(s,u,x,y,d)=>{const[a,b]=DIR[d];let X=x+a,Y=y+b,n=1;while(inB(X,Y)){const o=at(s,X,Y);if(o&&o!==u||wall(s.g[Y][X]))return[X,Y,n];X+=a;Y+=b;n++}return null};
/** 이번 공격에 쓰는 무기 */
export const arm=(s,u,x,y,d,r)=>{if(MEL[u.wp])return r===9?'shot':u.wp;if(u.wp==='missile')return r===1?'stab':'missile';const f=first(s,u,x,y,d);return f&&f[2]<3?'stab':u.wp};
/** 둘째 무기의 공격력. 주 무기보다 약하다 */
export const altDmg=u=>{const b=KIND[u.k].boss;return MEL[u.wp]?Math.max(1,Math.floor(u.dmg*(b?.8:.6))):Math.ceil(u.dmg*(b?.85:.75))};
// B 사무소, S 창고, T 연료 탱크, P 변전소(지켜야 하는 건물) / C 컨테이너(막힘) / W 바다 / = 길
// hp, dm: 그 전장의 적에게 더하는 체력과 공격력
export const CH=[{n:'그레이 하버',t:'비 갠 오후',id:'day'},{n:'선셋 도크',t:'해 질 녘',id:'dusk'},{n:'블랙 레인',t:'비 오는 밤',id:'night'},{n:'화이트 포그',t:'안개 낀 새벽',id:'fog'},{n:'레드 스톰',t:'불타는 폭풍',id:'storm'},{n:'프로스트 엔드',t:'눈 내리는 새벽',id:'snow'},{n:'크림슨 문',t:'붉은 달이 뜬 밤',id:'moon'},{n:'라스트 던',t:'해가 뜨는 새벽',id:'dawn'}];
export const MAPS=[
 {set:'port',ch:0,t:'hold',c:['safe'],last:4,pw:5,hp:4,dm:2,g:['..=...','.B=.C.','W.=..T','W.====','.C..S=','.P...=','...C.=','.....='],a:[[1,6],[2,6],[2,5],[4,6]],e:[['fang',3,1],['tara',1,0]],sp:{2:[['fang',5,0]],3:[['phan',0,0]]}},
 {ch:0,set:'yard',t:'item',c:['fast',4],it:[[0,0],[7,1],[4,2]],last:5,pw:5,hp:6,dm:3,g:['..=..C..','.C=.B...','..=...T.','C.====..','..S..=C.','.P...=..','.....=..'],a:[[2,6],[3,6],[4,6],[6,6]],e:[['fang',3,1],['fang',5,1],['tara',3,0]],sp:{2:[['phan',0,1]],3:[['fang',7,0],['tara',4,0]]}},
 {ch:1,set:'bridge',t:'wipe',c:['sink',1],duel:1,last:99,pw:1,hp:17,dm:5,g:['..=..','.C=..','..=.O','W.=C.','..=..','.O=.W','..=..','C.=..','..=.C','..=..'],a:[[1,8],[3,7],[1,9],[3,9]],e:[['howl',3,0],['fang',1,2],['phan',3,2]],sp:{2:[['tara',1,0]],3:[['fang',3,0],['phan',0,1]]}},
 {ch:1,set:'city',t:'hold',c:['bump',1],last:4,pw:6,hp:12,dm:5,g:['..=..=..','.B=.C=.T','..=..=..','========','.C=.S=..','..=..=.B','.P=O.=..','..=..=..'],a:[[3,5],[4,6],[2,7],[5,6]],e:[['howl',3,0],['tara',0,2],['fang',4,2],['fang',6,2]],sp:{2:[['phan',7,0]],3:[['howl',0,0],['fang',6,0]]}},
 {set:'port',ch:2,t:'item',c:['lost',2],it:[[0,0],[5,0],[3,2],[0,4]],last:6,pw:7,hp:15,dm:4,g:['...=..W','.T.=C.W','...=.B.','C..=O..','.S.====','....C..','.C.P..T','W......'],a:[[2,5],[3,5],[2,6],[4,7]],e:[['anch',2,2],['fang',5,3],['tara',0,2]],sp:{2:[['phan',4,0]],3:[['howl',0,0],['phan',6,3]],4:[['fang',2,0],['tara',4,0]]}},
 {ch:2,set:'rig',t:'boss',c:['noult'],tg:'spec',bh:4.5,duel:1,last:99,pw:1,hp:16,dm:4,g:['W..C..W','.......','C..O..C','...=...','.C...C.','.O...O.','W.....W'],a:[[2,6],[4,6],[3,5],[3,6]],e:[['spec',3,1],['tara',0,1],['fang',6,1]],sp:{2:[['phan',1,0]],3:[['howl',5,0],['fang',4,0]],4:[['tara',2,0]]}},
 {ch:3,set:'yard',t:'wipe',c:['bump',2],duel:1,last:99,pw:1,hp:26,dm:6,g:['..=...=..','.C=.C.=C.','..=...=..','=========','..=.O.=..','.C=...=C.','..=...=..'],a:[[3,6],[4,6],[5,6],[4,5]],e:[['anch',4,2],['howl',4,0],['tara',8,2],['fang',1,2]],sp:{2:[['phan',0,0],['fang',8,0]],3:[['howl',3,0]],4:[['tara',5,0]]}},
 {ch:3,set:'bridge',t:'boss',c:['alive'],tg:'spec',bh:5.7,duel:1,last:99,pw:1,hp:22,dm:4,g:['..==..','.C==..','..==C.','W.==..','..==.O','O.==..','..==.W','.C==..','..==.C','..==..','..==..'],a:[[1,9],[4,9],[2,10],[3,10]],e:[['spec',2,2],['anch',3,1],['tara',0,0],['howl',4,0]],sp:{2:[['phan',5,1]],3:[['fang',1,0],['fang',5,0]],4:[['howl',1,2]]}},
 {ch:4,set:'city',t:'item',c:['lost',4],it:[[0,0],[8,2],[4,2],[0,5]],last:7,pw:9,hp:25,dm:8,g:['..=...=..','.B=.C.=T.','..=...=..','=========','.C=.S.=..','..=...=C.','.P=.O.=.B','..=...=..','..=...=..'],a:[[3,7],[5,7],[4,8],[3,6]],e:[['spec',4,0],['anch',5,2],['howl',3,0],['tara',8,0]],sp:{2:[['phan',0,2],['fang',7,0]],3:[['tara',1,0],['fang',8,1]],4:[['howl',5,0],['anch',3,2]]}},
 {ch:4,set:'deck',t:'boss',c:['alive'],tg:'levi',bh:8.6,duel:1,last:99,pw:1,hp:15,dm:6,g:['W..=..W','...=...','.C.=.C.','...=...','...=.O.','.O.=...','...=...','.C.=.C.','...=...','W..=..W'],a:[[2,8],[4,8],[2,9],[4,9]],e:[['levi',3,1],['anch',1,1],['howl',5,1]],sp:{2:[['fang',1,0],['phan',5,0]],3:[['tara',0,2]],4:[['spec',2,0]],5:[['fang',1,0],['phan',6,1]]}},
 {set:'port',ch:5,t:'hold',c:['lost',5],last:5,pw:9,hp:37,dm:8,g:['...=....','.B.=.C.B','...=.O..','.C.=====','...=..S.','.P.=.C..','...=..W.','.C...T..','........'],a:[[2,6],[4,6],[2,7],[4,7]],e:[['aegis',3,2],['anch',4,1],['tara',6,0],['fang',1,2]],sp:{2:[['phan',7,0],['fang',4,0]],3:[['howl',2,0]],4:[['aegis',2,1],['tara',7,2]]}},
 {ch:5,set:'yard',t:'boss',c:['alive'],tg:'colo',bh:7.7,duel:1,last:99,pw:1,hp:14,dm:7,g:['...===...','.C.===.C.','...===...','O.......O','=========','..C...C..','...O.O...','.C.....C.','.........'],a:[[3,8],[5,8],[4,7],[4,8]],e:[['colo',4,2],['aegis',6,2],['howl',2,2]],sp:{2:[['phan',0,0],['fang',8,2]],3:[['aegis',2,0]],4:[['tara',8,0],['phan',0,2]],5:[['anch',4,0]],6:[['fang',0,0],['phan',8,1]]}},
 {ch:6,set:'rig',t:'wipe',c:['alive'],duel:1,last:99,pw:1,hp:42,dm:8,g:['W......W','..C..C..','...==...','O.====.O','..====..','...==...','..C..C..','W......W'],a:[[2,7],[5,7],[3,6],[4,6]],e:[['wrai',3,1],['anch',1,2],['howl',6,0]],sp:{2:[['wrai',1,0],['phan',6,2]],3:[['aegis',4,0]],4:[['spec',3,0]]}},
 {ch:6,set:'deck',t:'boss',c:['fast',8],tg:'obli',bh:5.8,duel:1,last:99,pw:1,hp:17,dm:9,g:['W..=..W','...=...','.C.=.C.','...=...','O..=..O','...=...','...=...','.C.=.C.','...=...','...=...','W..=..W'],a:[[2,9],[4,9],[1,8],[5,8]],e:[['obli',3,1],['wrai',5,1],['howl',1,1]],sp:{2:[['phan',0,1],['tara',6,2]],3:[['wrai',0,3]],4:[['aegis',4,0],['fang',5,0]],5:[['tara',3,0]],6:[['wrai',6,1],['phan',1,0]]}},
 {ch:7,set:'city',t:'item',c:['lost',5],it:[[0,0],[8,0],[4,2],[0,5]],last:8,pw:12,hp:32,dm:10,g:['...=.=...','.C.=.=.B.','...=.=...','=========','.T.=.=.C.','...=O=...','.P.=.=.S.','=========','.C.....C.','.........'],a:[[3,9],[5,9],[2,8],[6,8]],e:[['wrai',4,1],['aegis',2,1],['anch',6,2],['howl',8,1]],sp:{2:[['phan',0,1],['tara',8,2]],3:[['wrai',2,0]],4:[['spec',6,0]],5:[['aegis',0,2],['fang',7,0]]}},
 {ch:7,set:'port',t:'boss',c:['alive'],tg:'heli',bh:7.9,duel:1,last:99,pw:1,hp:21,dm:10,g:['..=...=..','.C=...=C.','..=.O.=..','=========','O.=...=.O','..=.C.=..','.C=...=C.','=========','..=...=..','.........'],a:[[3,8],[5,8],[4,8],[4,9]],e:[['heli',4,1],['aegis',6,2],['wrai',2,2]],sp:{2:[['phan',0,0],['tara',8,2]],3:[['howl',8,0]],4:[['wrai',0,2],['fang',7,0]],5:[['anch',3,0]],6:[['aegis',5,0],['phan',8,1]],7:[['wrai',0,0]]}}];
/* 넓힌 전장: 번호마다 [오른쪽(또는 왼쪽)으로 민 칸, 아래로 민 칸, 우리 편을 더 내린 칸, 새 지도]. 맨 윗줄에서 나오던 적은 새 맨 윗줄에서 나온다 */
const pad=(g,l,r,t,b)=>[...t,...g.map((q,i)=>(l[i]||'')+q+(r[i]||'')),...b],BIG=[
 g=>[0,1,0,pad(g,[],['..','C.','..','==','..','..','.C','..'],['..=.....'],['.....=..'])],
 g=>[0,1,0,pad(g,[],[],['..=.....'],['..C..=..','.....=..'])],
 g=>[1,0,0,pad(g,'....C.....',[...'......C...'],[],['...=...'])],
 g=>[0,1,0,pad(g,[],[],['..=..=..'],['..=..=..'])],
 g=>[0,1,0,pad(g,[],'....=...',['...=....'],['........'])],
 ()=>[1,1,0,['W.......W','....C....','.........','.C..O..C.','....=....','..C...C..','..O...O..','.........','....C....','W.......W']],
 g=>[0,1,0,pad(g,[],[],['..=...=..'],['..=.C.=..','..=...=..'])],
 g=>[1,0,0,pad(g,'....C......','.....C.....',[],['...==...'])],
 g=>[0,1,0,pad(g,[],[],['..=...=..'],['..=...=..'])],
 ()=>[1,0,0,['W...=...W','....=....','..C.=.C..','....=....','.C..=.O..','..O.=....','....=..C.','..C.=.C..','....=....','....=....','W...=...W']],
 g=>[0,1,0,pad(g,[],'...=...C.',['...=.....'],['.........'])],
 g=>[0,1,0,pad(g,[],[],['...===...'],['.........'])],
 ()=>[0,1,0,['W......W','........','..C..C..','...==...','O.====.O','..====..','...==...','..C..C..','........','W......W']],
 ()=>[1,0,1,['W...=...W','....=....','..C.=.C..','....=....','.O..=..O.','....=....','C...=...C','....=....','..C.=.C..','....=....','....=....','W...=...W']],
 g=>[0,1,0,pad(g,[],[],['...=.=...'],[])],
 g=>[0,1,0,pad(g,[],[],['..=...=..'],[])]];
MAPS.forEach((q,i)=>{const[dx,dy,da,g]=BIG[i](q.g),mv=([x,y],k=0)=>[x+dx,y+dy+k];q.g=g;q.a=q.a.map(p=>mv(p,da));q.e=q.e.map(([k,...p])=>[k,...mv(p)]);for(const t in q.sp)q.sp[t]=q.sp[t].map(([k,x,y])=>[k,x+dx,y?y+dy:0]);if(q.it)q.it=q.it.map(p=>mv(p))});
MAPS.forEach((q,i)=>{const c=CH[q.ch];q.id=c.id;q.n=c.n;q.tm=c.t;q.st=i%2+1;q.k=`${q.ch+1}-${q.st}`});
/** 기습 작전: 이긴 횟수(w)와 씨앗(sd), 우리 레벨(lv)로 전장을 새로 짠다. 같은 값이면 늘 같은 전장 */
/** 전장마다 어울리는 우리 팀의 힘. 이보다 많이 강하면 정예 적이 나와 적도 함께 강해진다 */
export const FIT=[9.8,12,14.6,18,20.6,24.2,28,31.5,34.5,37.5,40,42,44.5,46.5,48.8,51],elite=(m,pw,lv=0)=>m<16&&pw>fitP(m,lv)*1.12?Math.min(1.6,pw/fitP(m,lv)/1.12-1):0;
export const EN=16,gen=({w=0,sd=1,lv=5})=>{let q=(sd*7919+w*104729+11)%2147483647||7;const r=()=>(q=q*16807%2147483647)/2147483647,pk=L=>L[r()*L.length|0];for(let i=0;i<5;i++)r();const B=MAPS[2+(r()*14|0)],fl=r()<.5,X=B.g[0].length,g=B.g.map(l=>fl?[...l].reverse().join(''):l),a=B.a.map(([x,y])=>[fl?X-1-x:x,y]),seen={},Q=a.map(p=>[...p]);for(const p of Q)seen[p]=1;while(Q.length){const[x,y]=Q.shift();for(const[i,j]of DIR){const m=x+i,n=y+j,c=g[n]?.[m];if(!c||seen[[m,n]]||'BSTPCWO'.includes(c))continue;seen[[m,n]]=1;Q.push([m,n])}}
 const du=!!B.duel,far=Object.keys(seen).map(k=>k.split(',').map(Number)).filter(p=>p[1]<=g.length-5).sort(()=>r()-.5),take=()=>far.pop(),t=du&&w%3===2?'boss':pk(du?['wipe']:['hold','item']),tg=t==='boss'?w%24===23?'heli':w%12===11?'colo':w%12===8?'obli':w%6===5?'levi':'spec':undefined,hard=w>7?['fang','tara','phan','howl','anch','aegis','wrai']:w>4?['fang','tara','phan','howl','anch','aegis']:w>2?['fang','tara','phan','howl','anch']:['fang','tara','phan','howl'],e=[],sp={};if(tg)e.push([tg,...take()]);while(e.length<3+(w>4))e.push([pk(hard),...take()]);const n=t==='hold'?3:4;for(let k=2;k<=n;k++)sp[k]=Array.from({length:1+(k<4&&r()<.4+w*.05)},()=>[pk(hard),...(take()||[0,0])]);
 const it=t==='item'?Array.from({length:3},take):undefined,last=du?99:{hold:4,item:6}[t],c=pk(du?[['alive'],['noult'],['fast',t==='boss'?7:6]]:[['safe'],['lost',3],['noult'],['fast',last-1]]),h=CH[r()*8|0];return MAPS[EN]={ch:8,set:B.set,duel:du?1:0,t,c:t==='hold'&&c[0]==='fast'?['lost',2]:c,it,tg,bh:tg==='levi'?3.4:tg==='colo'?3.8:tg==='obli'||tg==='heli'?4:4.2,last,pw:7+(lv>6)+(tg==='levi'||tg==='colo'||tg==='obli'||tg==='heli')*3,hp:Math.round(lv*lv*.19+w*1.3),dm:Math.max(0,Math.round(lv*.52-1.2+w*.24)),g,a,e,sp,id:h.id,n:'기습 작전',tm:h.t,st:w%2+1,k:w+1+'번째'}};
/** 보스 러시: 우두머리 다섯이 하나씩 온다. 앞의 것을 쓰러뜨리면 바로 다음이 내려온다 */
export const RUSH=['spec','levi','colo','obli','heli'],GUARD=[['phan',1,2],['fang',6,2],['tara',1,2],['phan',6,2],['fang',1,2]],
 rush=lv=>MAPS[EN]={ch:8,set:'deck',duel:1,t:'rush',c:['alive'],tg:'spec',bh:5.4,last:99,pw:1,hp:Math.round(lv*lv*.12),dm:Math.round(lv*.62-.6),g:['...==...','.C.==.C.','...==...','O..==..O','========','.C.==.C.','...==...','........','....C...','........','........'],a:[[2,8],[3,7],[5,7],[5,9]],e:[['spec',3,1],['fang',6,2]],sp:{},id:'moon',n:'보스 러시',tm:'붉은 달이 뜬 밤',st:1,k:''};
/** 전장 크기를 바꾼다. 챕터가 오를수록 넓어진다 */
export const use=q=>{W=q.g[0].length;H=q.g.length};
const isB=c=>c&&'BSTP'.includes(c),TEAM=['valk','saber','atlas','helix'];
export function start(m,up={},lv=0){const M=MAPS[m];use(M);const s={w:W,h:H,m,turn:1,last:M.last,g:M.g.map(r=>[...r]),b:{},u:[],pm:M.pw+(up.pw||0),power:M.pw+(up.pw||0),lost:0,kills:0,by:{},dk:{},id:0,mark:[],it:(M.it||[]).map(e=>[...e]),got:0,sunk:0,bumps:0,ults:0,gz:Math.min(GM,up.gz||0),lv,sx:up.sup?1.5:1,ex:elite(m,up.w||0,lv),duel:M.duel?1:0};if(s.duel)s.pm=s.power=1;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(isB(s.g[y][x])&&!s.duel)s.b[x+','+y]=2;
 (up.sq||TEAM).forEach((k,i)=>{const u=add(s,k,...M.a[i]);const p=up[k]||{};for(const a in p)u[a]=(u[a]||0)+p[a];u.max=u.hp;u.gmax=u.grd});M.e.forEach(e=>add(s,...e));if(s.duel&&!s.u.some(u=>u.side==='e'&&KIND[u.k].boss)){const c=s.u.filter(u=>u.side==='e').sort((p,q)=>q.hp-p.hp)[0];if(c)c.ace=1}mark(s);return s}
/** 난이도마다의 적: 1은 전장표 그대로, 2는 첫 판을 끝낸 팀에서 다 자란 팀까지에 맞춰 세지고, 3부터는 판마다 더 단단하고 아프다. [체력, 공격] */
const C0=m=>[4+1.65*m,2+.43*m];
export const foeUp=(m,lv=0)=>{const M=MAPS[m];if(!lv||m>=16)return[M.hp+(lv||0)*2,M.dm];const[a,b]=C0(m),k=m/15,L=lv-2,h=lv===1?30+16*k:48+4*L,d=lv===1?8.6+4.4*k:13.4+.7*L;const B=M.t==='boss'||M.t==='rush';return[h*(B?.83+.05*k:1)*Math.min(1.15,Math.max(.8,M.hp/a)),d*(B?.81+.05*k:.97)*Math.min(1.1,Math.max(.88,M.dm/b))]};
const fitP=(m,lv)=>!lv?FIT[m]:lv===1?57+29*m/15:90;
function add(s,k,x,y){const K=KIND[k],M=MAPS[s.m],[mH,mD]=foeUp(s.m,s.lv),e=K.side==='e',hp=K.hp+(e?Math.round(mH*(K.boss?(M.bh||2.2):k==='phan'?.6:k==='anch'?1.3:1)*(1+(s.ex||0)*(K.boss?1.9:1.2))+(s.ex||0)*2):0),u={id:k+(s.id++),k,side:K.side,x,y,hp,max:hp,mv:K.mv,dmg:K.dmg+(e?Math.round(mD*(1+(s.ex||0)*(K.boss?.7:.55))+(s.ex||0)*.6):0),wp:K.wp,heavy:K.heavy||0,line:K.line||0,fly:K.fly||0,area:K.area||0,ward:K.ward||0,hunt:K.hunt||4.2,grd:0,fs:0,bump:0,ur:0,mvd:0,act:0,dir:-1,r:1};s.u.push(u);return u}
const mark=s=>{s.mark=(s.turn<s.last?MAPS[s.m].sp[s.turn+1]||[]:[]).map(e=>[...e])};
export const inB=(x,y)=>x>=0&&y>=0&&x<W&&y<H;
export const at=(s,x,y)=>s.u.find(u=>u.x===x&&u.y===y&&u.hp>0);
const wall=c=>c==='C'||c==='O'||isB(c);
/** 연료통이 터지면 네 이웃이 함께 다친다. 이웃이 연료통이면 이어서 터진다 */
export const blast=s=>2+MAPS[s.m].ch%8+(s.lv||0);
function blow(s,x,y,ev,from){s.g[y][x]='.';s.blows=(s.blows||0)+1;ev.push({t:'blow',x,y});for(const[a,b]of DIR){const X=x+a,Y=y+b;if(inB(X,Y))hurt(s,X,Y,s.b[X+','+Y]>0?1:blast(s),ev,from)}}
/** 갈 수 있는 칸. 먼저 같은 편을 비켜 가는 길을 찾고, 그래야만 닿는 칸은 같은 편을 뛰어넘어 간다 */
export function reach(s,u){const D={[u.x+','+u.y]:0},F={};if(u.mvd||u.act)return{D,F};const go=hop=>{const E={[u.x+','+u.y]:0},Q=[[u.x,u.y]],P={};while(Q.length){const[x,y]=Q.shift(),d=E[x+','+y];if(d>=u.mv)continue;for(const[a,b]of DIR){const X=x+a,Y=y+b,k=X+','+Y;if(!inB(X,Y)||k in E||!u.fly&&(wall(s.g[Y][X])||s.g[Y][X]==='W'))continue;const o=at(s,X,Y);if(o&&!u.fly&&(!hop||o.side!==u.side))continue;E[k]=d+1;P[k]=[x,y];Q.push([X,Y])}}for(const k in E)if(!(k in D)){D[k]=E[k];F[k]=P[k]}};go(0);if(!u.fly)go(1);for(const k in D){const[x,y]=k.split(',').map(Number),o=at(s,x,y);if(o&&o!==u||u.fly&&(wall(s.g[y][x])||s.g[y][x]==='W'))delete D[k]}return{D,F}}
export const path=(F,x,y)=>{const p=[[x,y]];while(F[p[0]+''])p.unshift(F[p[0]+'']);return p};
/** 가장 먼저 맞는 칸. 근접은 옆 칸, 총은 일직선의 첫 장애물, 미사일은 2~4칸 너머 */
export function aim(s,u,x,y,d,dist=1){const[a,b]=DIR[d],w=arm(s,u,x,y,d,dist);if(w==='stab'||w==='shot'){const f=first(s,u,x,y,d);return f&&(w==='stab'?f[2]<3:f[2]>2)?[f[0],f[1]]:null}if(w==='claw'||w==='blade'||w==='lance'||w==='flame'||w==='scythe')return inB(x+a,y+b)?[x+a,y+b]:null;if(w==='missile')return inB(x+a*dist,y+b*dist)?[x+a*dist,y+b*dist]:null;
 let X=x+a,Y=y+b;while(inB(X,Y)){const o=at(s,X,Y);if((o&&o!==u)||wall(s.g[Y][X]))return[X,Y];X+=a;Y+=b}return X-a===x&&Y-b===y?null:[X-a,Y-b]}
/** 맞는 칸 모두: [x, y, 피해, 곁다리인지]. 곁다리는 상대편만 다친다 */
/** 우두머리 필살기: [이름, 번지는 칸 수]. 한 턴 싸우고 다음 턴에 바로 터뜨리기를 되풀이한다. 쏘는 순간에 우리 기체가 가장 많이 모인 곳을 노린다 */
export const MEGA={spec:['블러드 러시',1],levi:['전탄 발사',2],colo:['용광로 포격',2],obli:['이클립스 드라이브',2],heli:['솔라 저지먼트',2]};
const RING=[0,1,2,3].flatMap(i=>[DIR[i],[DIR[i][0]+DIR[(i+1)%4][0],DIR[i][1]+DIR[(i+1)%4][1]]]);
/** 비스듬한 칸까지 날이 지나갈 틈이 있는지: 모서리에 벽이 있거나 양쪽을 같은 편이 막으면 못 지나간다 */
const gap=(s,u,x,y,X,Y)=>{const w=(a,b)=>inB(a,b)&&wall(s.g[b][a]),m=(a,b)=>at(s,a,b)?.side===u.side;return!w(X,y)&&!w(x,Y)&&!(m(X,y)&&m(x,Y))};
export function hits(s,u,x,y,d,dist=1){if(u.big)return u.big.map(([X,Y],i)=>[X,Y,s.b[X+','+Y]?1:i?megaDmg(u):u.dmg+2,0]).filter(q=>at(s,q[0],q[1])?.side!==u.side);
 const w=arm(s,u,x,y,d,dist),n0=w===u.wp?u.dmg:altDmg(u);/* 녹스의 대검(scythe): 둘레 여덟 칸의 적만 벤다. 가까이 선 적부터 */if(w==='scythe'){const L=RING.map((_,i)=>RING[(i+d*2)%8]).map(([a,b])=>[x+a,y+b,a&&b?Math.max(1,Math.round(n0*.6)):n0,1]);if(u.reach)for(const[a,b]of DIR)if(inB(x+a,y+b)&&!wall(s.g[y+b][x+a])&&!(at(s,x+a,y+b)?.side===u.side))L.push([x+a*2,y+b*2,n0,1]);return L.filter(q=>{const o=at(s,q[0],q[1]);return o&&o.side!==u.side&&(q[0]===x||q[1]===y||gap(s,u,x,y,q[0],q[1]))})}const t=aim(s,u,x,y,d,dist);if(!t)return[];/* 우리 로봇은 우리 로봇을 뚫고 때리지 않는다 */const pal=(X,Y)=>{const o=at(s,X,Y);return!!o&&o!==u&&o.side===u.side};if(u.side==='a'&&w!=='missile'&&pal(...t))return[];const hard=wall(s.g[t[1]][t[0]]),rl=w==='rail'||w==='lance',L=[[t[0],t[1],n0,rl&&at(s,...t)?.side===u.side?1:0]],[a,b]=DIR[d];
 if(w==='stab'&&u.k==='orion'&&Math.abs(t[0]-x)+Math.abs(t[1]-y)===1&&!wall(s.g[t[1]][t[0]])&&!pal(x+a*2,y+b*2))L.push([x+a*2,y+b*2,n0,1]);
 if(w==='blade'){for(const q of[-1,1])if(gap(s,u,x,y,x+a+b*q,y+b+a*q))L.push([x+a+b*q,y+b+a*q,Math.max(1,n0-1),1]);if(u.reach&&inB(x+a*2,y+b*2)&&!hard&&!pal(...t))L.push([x+a*2,y+b*2,n0,1])}
 if(w==='lance')for(let i=2,X=x+a,Y=y+b;i<3+(u.reach||0)&&inB(X,Y)&&!wall(s.g[Y][X])&&!pal(X,Y);i++){X+=a;Y+=b;if(inB(X,Y))L.push([X,Y,n0,s.g[Y][X]==='O'?0:1])}
 if(w==='flame'&&!hard)for(let i=2;i<3+(u.reach||0)&&!pal(x+a*(i-1),y+b*(i-1))&&!(inB(x+a*(i-1),y+b*(i-1))&&wall(s.g[y+b*(i-1)][x+a*(i-1)]));i++)for(const q of[0,-1,1])if(!q||(X=>!inB(...X)||!wall(s.g[X[1]][X[0]])&&!pal(...X))([x+a*(i-1)+b*q,y+b*(i-1)+a*q]))L.push([x+a*i+b*q,y+b*i+a*q,Math.max(1,n0-1),1]);
 if(u.area&&w===u.wp&&(!hard||w==='missile'))for(const[p,q]of DIR)L.push([t[0]+p,t[1]+q,Math.ceil(n0/2),0]);
 if(w==='missile'&&u.splash)for(const[p,q]of DIR)L.push([t[0]+p,t[1]+q,u.splash,1]);
 if(w===u.wp&&(u.line||u.pierce)&&!pal(...t)){let X=t[0],Y=t[1];while(!wall(s.g[Y][X])&&inB(X+a,Y+b)){X+=a;Y+=b;const o=at(s,X,Y),w=wall(s.g[Y][X]);if(o&&o.side===u.side)break;if(rl){if(o||s.g[Y][X]==='O')L.push([X,Y,n0,o?1:0])}else if(u.line)L.push([X,Y,n0,0]);else if(o){L.push([X,Y,n0,1]);break}if(w)break}}
 if(u.wide&&w===u.wp&&!hard)for(const[X,Y]of L.slice())for(const q of[-1,1]){const A=X+b*q,B=Y+a*q;if(inB(A,B)&&!wall(s.g[B][A])&&!L.some(z=>z[0]===A&&z[1]===B)&&!(A===x&&B===y))L.push([A,B,Math.ceil(n0/2),0,1])}
 return L.filter(q=>inB(q[0],q[1])&&(!q[3]||(o=>o&&o.side!==u.side)(at(s,q[0],q[1]))))}
/** 화상: 다음 차례가 되면 한 번 더 다친다 */
export const burnOf=u=>1+(u.dmg>>2)+(u.bn||0);
function hurt(s,x,y,n,ev,from){const o=at(s,x,y),k=x+','+y;if(o){let ed=0;[n,ed]=fit(from,o,n);if(o.grd>0){const q=Math.min(o.grd,n);o.grd-=q;n-=q;ev.push({t:'guard',id:o.id,n:q});if(!n)return}o.hp-=n;ev.push({t:'hit',id:o.id,n,hp:o.hp,ed});if(KIND[o.k].boss&&!o.rage&&o.hp>0&&o.hp<=o.max/2){o.rage=1;o.dmg++;o.mv++;if(o.k==='obli')o.reach=1;o.grd+=Math.round(o.max*.12);ev.push({t:'rage',id:o.id})}if(o.hp<=0){if(o.side==='e'){s.kills++;s.dk[o.k]=(s.dk[o.k]||0)+1;if(from?.side==='a')s.by[from.k]=(s.by[from.k]||0)+1;s.gz=Math.min(OD,s.gz+1)}ev.push({t:'die',id:o.id})}}else if(s.b[k]>0){const q=Math.min(s.m?n:1,s.b[k]);/* 첫 전장에서는 건물이 두 번을 버틴다 */s.b[k]-=q;s.lost+=q;s.power=Math.max(0,s.pm-s.lost);ev.push({t:'bhit',x,y,n:q,hp:s.b[k]});if(s.b[k]<=0){s.g[y][x]='x';delete s.b[k];ev.push({t:'bdie',x,y})}}else if(s.g[y]?.[x]==='O')blow(s,x,y,ev,from)}
function push(s,x,y,d,ev,from){const o=at(s,x,y);if(!o)return;if(o.heavy){ev.push({t:'hold',id:o.id});return}const X=x+DIR[d][0],Y=y+DIR[d][1];if(!inB(X,Y))return;if(at(s,X,Y)||wall(s.g[Y][X])){ev.push({t:'bump',id:o.id,x:X,y:Y});if(from.side==='a'&&o.side==='e')s.bumps++;hurt(s,X,Y,1,ev,from);if(o.hp>0)hurt(s,x,y,1+(o.side!==from.side?from.bump||0:0),ev,from);return}
 o.x=X;o.y=Y;ev.push({t:'push',id:o.id,x:X,y:Y});if(s.g[Y][X]==='W'){o.hp=0;if(o.side==='e'){s.kills++;s.dk[o.k]=(s.dk[o.k]||0)+1;if(from.side==='a')s.sunk++;if(from.side==='a')s.by[from.k]=(s.by[from.k]||0)+1;s.gz=Math.min(OD,s.gz+1)}ev.push({t:'sink',id:o.id});return}return 1}
/** 레일건 빛줄기가 멈추는 칸: 벽이나 전장 끝 */
const far=(s,u,d)=>{const[a,b]=DIR[d];let X=u.x,Y=u.y;while(inB(X+a,Y+b)){if(at(s,X+a,Y+b)?.side===u.side)break;X+=a;Y+=b;if(wall(s.g[Y][X]))break}return[X,Y]};
/** 반격: 맞고 버틴 상대가 절반 힘으로 되받아친다. 기체 결전에서만, 한 기체가 한 턴에 한 번(우두머리는 두 번). 멈췄거나 필살기를 모으는 중이면 못 한다. 닿는 무기가 있어야 한다 */
export const backDmg=(s,t,u)=>{let b=null;if(!s.duel||(t.cb||0)>=(KIND[t.k].boss?2:1)||t.big||t.hp<=0||u.hp<=0||t.side===u.side)return b;for(let d=0;d<4;d++)for(const r of RNG(t))for(const[X,Y,n]of hits(s,t,t.x,t.y,d,r))if(X===u.x&&Y===u.y&&(!b||n>b.n))b={n,d,w:arm(s,t,t.x,t.y,d,r)};if(b)b.n=Math.max(1,b.n>>1);return b};
function back(s,u,ev){const T=[...new Set(ev.filter(e=>e.t==='hit'||e.t==='guard').map(e=>e.id))].map(id=>by(s,id)).filter(Boolean);for(const t of T){const b=backDmg(s,t,u);if(!b)continue;t.cb=(t.cb||0)+1;ev.push({t:'back',id:t.id,to:u.id},{t:'fire',id:t.id,x:u.x,y:u.y,w:b.w,d:b.d,end:[u.x,u.y],cells:[[u.x,u.y]]});hurt(s,u.x,u.y,b.n,ev,t);return}}
/** 공격 한 번. 아군이면 행동을 마친 것으로 적는다 */
export function attack(s,u,d,dist=1){const w=arm(s,u,u.x,u.y,d,dist),L=hits(s,u,u.x,u.y,d,dist),ev=[],k0=s.kills,B=u.big;if(L.length){const[x,y]=B?B[0]:L[0];ev.push({t:'fire',id:u.id,x,y,w:B?'mega':w,d,end:w==='rail'?far(s,u,d):(L.findLast(q=>!q[4]&&(DIR[d][0]?q[1]===u.y:q[0]===u.x))||L[0]).slice(0,2),cells:L.map(q=>[q[0],q[1]])});for(const[X,Y,n]of L){const o=at(s,X,Y);hurt(s,X,Y,n+(u.fs&&o&&o.side!==u.side&&o.hp===o.max?u.fs:0),ev,u)}
  if(w==='missile'){if(u.side==='a')DIR.forEach(([a,b],i)=>{if(!(x+a===u.x&&y+b===u.y))push(s,x+a,y+b,i,ev,u)})}else if(u.side==='a'&&w!=='blade'&&w!=='rail'&&w!=='lance'&&w!=='flame'&&w!=='scythe'&&w!=='shot'&&!(w==='stab'&&u.k==='orion')){if(push(s,x,y,d,ev,u)&&u.shove&&u.hp>0)push(s,x+DIR[d][0],y+DIR[d][1],d,ev,u)}}
 if(w==='flame')for(const h of ev)if(h.t==='hit'){const o=by(s,h.id);if(o&&o.side!==u.side&&o.hp>0)o.burn=Math.max(o.burn||0,burnOf(u))}
 /* 협공: 맞은 적 바로 옆에 우리 로봇이 있으면 한 번 거든다 */if(u.side==='a')for(const h of ev.filter(e=>e.t==='hit'||e.t==='guard')){const o=by(s,h.id);if(!o||o.side==='a'||o.hp<=0)continue;const pw=a=>a.duo?a.dmg:Math.max(1,a.dmg>>1),a=DIR.map(([p,q])=>at(s,o.x+p,o.y+q)).filter(q=>q&&q!==u&&q.side==='a').sort((p,q)=>pw(q)-pw(p))[0];if(a){ev.push({t:'duo',id:a.id,to:o.id});hurt(s,o.x,o.y,pw(a),ev,a);s.duos=(s.duos||0)+1;break}}
 if(!B&&u.hp>0)back(s,u,ev);
 if(u.side==='a'){u.act=u.mvd=1;if(u.vamp&&s.kills>k0&&u.hp>0&&u.hp<u.max){u.hp=Math.min(u.max,u.hp+u.vamp);ev.push({t:'mend',id:u.id})}if(u.again&&s.kills>k0&&!u.used&&u.hp>0){u.used=1;u.act=u.mvd=0;ev.push({t:'again',id:u.id})}}if(u.twin&&!u.t2&&u.hp>0&&u.act){u.t2=1;u.act=u.mvd=0;ev.push({t:'again',id:u.id})}s.u=s.u.filter(o=>o.hp>0);return ev}
/** 필살기: 게이지 네 칸이 차면 아무 기체나 하나가 쓴다. 적을 쓰러뜨리거나 턴이 지나면 한 칸씩 찬다 */
export const GM=4,OD=8,ULT={valk:['풀 버스트','가장 튼튼한 적을 집중 포격'],saber:['섬광 일섬','적 셋을 차례로 베기'],atlas:['어스 브레이커','하늘에서 내리꽂혀 광선 대검으로 땅을 가르기'],helix:['메테오 레인','모든 적에게 미사일 비'],orion:['하이퍼 레일','건물 너머까지 한 줄로 선 적을 모두 꿰뚫기'],igni:['인페르노','가까운 적 넷을 불태우고 큰 화상 입히기'],zeni:['노바 드라이브','하늘에서 내리꽂아 둘레의 적을 모두 날리기'],nox:['블랙 하베스트','가장 약한 적 다섯을 베고, 쓰러뜨린 만큼 회복']};
/** 힘겨루기: 기체 결전의 대장(우두머리나 대장기)과 우리 로봇이 바로 옆에서 맞붙어 체력이 90% 아래로 내려가면 한 번 벌어진다 */
export const grap=(s,a,e)=>!!(s.duel&&a&&e&&a.side==='a'&&e.side==='e'&&(KIND[e.k].boss||e.ace)&&!e.gr&&!e.big&&a.hp>0&&e.hp>0&&e.hp<=e.max*.9&&Math.abs(a.x-e.x)+Math.abs(a.y-e.y)===1);
/** 힘겨루기 결과. 1 이김: 크게 베고 적은 그 턴을 쉰다. -1 짐: 우리가 조금 다친다. 0 비김 */
export function clash(s,a,e,w){const ev=[];e.gr=1;if(w>0){hurt(s,e.x,e.y,Math.ceil(a.dmg*1.6),ev,a);if(e.hp>0){e.dir=-1;e.big=null;e.cb=9;e.stun=1;ev.push({t:'stun',id:e.id})}s.gz=Math.min(OD,s.gz+1)}else if(w<0){const n=Math.min(a.hp+a.grd-1,Math.ceil(e.dmg));if(n>0)hurt(s,a.x,a.y,n,ev,e)}s.u=s.u.filter(o=>o.hp>0);return ev}
export const canUlt=(s,u)=>!!u&&u.side==='a'&&u.hp>0&&s.gz>=GM&&s.u.some(e=>e.side==='e');
/** 하이퍼 레일이 지나갈 방향: 기체에서 뻗은 줄 가까이에 적이 가장 많은 쪽. 가까운 적부터 */
const lane=(s,u,T)=>{let B=null;for(const c of T){const n=Math.hypot(c.x-u.x,c.y-u.y)||1,a=(c.x-u.x)/n,b=(c.y-u.y)/n,L=T.map(e=>[(e.x-u.x)*a+(e.y-u.y)*b,Math.abs((e.x-u.x)*b-(e.y-u.y)*a),e]).filter(q=>q[0]>0&&q[1]<.8),v=L.length*10+L.filter(q=>q[2].dir>=0).length*2+L.reduce((p,q)=>p+q[2].hp,0)*.2;if(!B||v>B.v)B={v,L:L.sort((p,q)=>p[0]-q[0]).map(q=>q[2])}}/* 한 줄에 하나뿐이면 가장 튼튼한 적을 하나 더 겨눈다 */if(B.L.length<2){const o=T.find(e=>!B.L.includes(e));if(o)B.L.push(o)}return B.L};
/** 제니스가 내리꽂을 곳: 두 칸 안에 적이 가장 많은 자리 */
const crowd=(s,T)=>{let B=null;for(const c of T){const L=T.filter(e=>Math.abs(e.x-c.x)+Math.abs(e.y-c.y)<4),v=L.length*10+L.filter(e=>e.dir>=0).length*3+c.hp*.1;if(!B||v>B.v)B={v,L:[c,...L.filter(e=>e!==c)]}}return B.L};
export const ultDmg=u=>({valk:u.dmg*3+4+u.ur*2,saber:u.dmg+2+u.ur,atlas:Math.ceil(u.dmg*.9)+u.ur,helix:Math.ceil(u.dmg*.9)+u.ur,orion:u.dmg*2+2+u.ur*2,igni:u.dmg+u.ur,zeni:u.dmg+2+u.ur,nox:u.dmg+2+u.ur})[u.k];
export function ult(s,u){const T=s.u.filter(e=>e.side==='e').sort((a,b)=>b.hp-a.hp||(b.dir>=0)-(a.dir>=0)),n=ultDmg(u),L=u.k==='valk'?T.slice(0,1):u.k==='saber'?T.slice(0,3):u.k==='zeni'?crowd(s,T):u.k==='orion'?lane(s,u,T):u.k==='igni'?T.sort((a,b)=>Math.hypot(a.x-u.x,a.y-u.y)-Math.hypot(b.x-u.x,b.y-u.y)).slice(0,4):u.k==='nox'?T.sort((a,b)=>a.hp-b.hp).slice(0,5):T,out=[],gl=Math.max(0,s.gz-GM);s.ults++;/* 필살기는 행동을 쓰지 않는다. 이미 움직인 로봇도 쓸 수 있다 */for(const t of L){const ev=[];hurt(s,t.x,t.y,u.k==='zeni'&&t===L[0]?Math.round(n*1.25):n,ev,u);if(u.k==='igni'&&t.hp>0)t.burn=burnOf(u)*2;if(u.k==='valk')for(const e of T)if(e!==t&&Math.abs(e.x-t.x)+Math.abs(e.y-t.y)===1&&e.hp>0)hurt(s,e.x,e.y,u.dmg,ev,u);out.push({to:{id:t.id,x:t.x,y:t.y},ev})}if(u.k==='nox'){const c=L.filter(t=>t.hp<=0).length;if(c&&u.hp<u.max){u.hp=Math.min(u.max,u.hp+c*2);out[out.length-1].ev.push({t:'mend',id:u.id})}}s.gz=gl;s.u=s.u.filter(o=>o.hp>0);return{id:u.id,L:out,to:out[0].to,ev:out[0].ev}}
/** 오버드라이브: 게이지 여덟 칸을 모두 쓰고 서 있는 기체가 다 같이 모든 적을 때린다. 누구의 차례도 쓰지 않는다 */
/** 지원 사격: 화면을 두드려 부른다. 내 턴마다 한 번. 고른 적이 없으면 거의 쓰러진 적, 아니면 가장 튼튼한 적 */
/** 공중 지원: 두 번째 턴부터, 한 번 부르면 세 턴 뒤에 다시 올 수 있다. 크게 한 방 쏘고 떠난다. 우두머리는 30% 덜 아프다 */
export const SUPT=3,supIn=s=>s.sup?Math.max(0,s.sup+SUPT-s.turn):Math.max(0,2-s.turn);
export const supDmg=s=>{const A=s.u.filter(u=>u.side==='a');return A.length?Math.max(1,Math.round(A.reduce((a,u)=>a+u.dmg,0)/A.length*1.35*(s.sx||1))):0};
export function support(s,id){const n0=supDmg(s),E=s.u.filter(u=>u.side==='e'),n=e=>KIND[e.k].boss?Math.ceil(n0*.7):n0;if(!n0||!E.length||supIn(s))return null;const t=E.find(e=>e.id===id)||E.filter(e=>e.hp+(e.grd||0)<=n(e)).sort((a,b)=>b.hp-a.hp)[0]||[...E].sort((a,b)=>b.hp-a.hp)[0],ev=[];s.sup=s.turn;for(const e of E)if(e!==t&&Math.abs(e.x-t.x)+Math.abs(e.y-t.y)===1)hurt(s,e.x,e.y,Math.ceil(n(e)/2),ev);hurt(s,t.x,t.y,n(t),ev);return{id:t.id,ev}}
export const canOver=s=>s.gz>=OD&&s.u.filter(u=>u.side==='a').length>1&&s.u.some(e=>e.side==='e');
export const overDmg=s=>Math.ceil(s.u.filter(u=>u.side==='a').reduce((a,u)=>a+u.dmg+u.ur,0)*.6)+1;
export function overdrive(s){const A=s.u.filter(u=>u.side==='a'),n=overDmg(s),out=s.u.filter(e=>e.side==='e').map((t,i)=>{const ev=[];hurt(s,t.x,t.y,n,ev,A[i%A.length]);return{to:{id:t.id,x:t.x,y:t.y},ev}});s.gz=0;s.ults++;s.od=(s.od||0)+1;s.u=s.u.filter(o=>o.hp>0);return{A:A.map(u=>u.id),L:out}}
/** 자동일 때 누가 필살기를 쓰면 가장 좋은지 */
export const autoUlt=s=>{let B=null;for(const u of s.u)if(u.side==='a'&&canUlt(s,u)){const t=clone(s);ult(t,by(t,u.id));const v=score(t,1);if(!B||v>B.v)B={v,id:u.id}}return B?.id};
export const clone=s=>({...s,g:s.g.map(r=>r.slice()),b:{...s.b},it:s.it.slice(),by:{...s.by},dk:{...s.dk},u:s.u.map(u=>({...u}))});
/** 필살기: 한가운데는 온 힘, 둘레는 칠 할 */
const megaDmg=u=>Math.max(2,Math.round(u.dmg*.7));
/** 필살기를 다시 쓰기까지 쉬는 턴: 이번 전장의 목표 우두머리는 한 턴, 곁다리로 나온 우두머리는 두 턴 */
const rest=(s,u)=>u.k===MAPS[s.m].tg||MAPS[s.m].t==='rush'?1:2;
/** 다음 적 차례에 필살기를 쓰는 우두머리인지 */
export const loaded=u=>!!MEGA[u.k]&&u.mg===0&&!u.stun;
/** 필살기가 떨어질 칸들. 우리 기체가 가장 많이 들어가는 곳, 같으면 한가운데에 한 대가 서 있는 곳 */
function zone(s,u){const r=MEGA[u.k][1],A=s.u.filter(o=>o.side==='a'),F=s.u.filter(o=>o.side==='e'),near=(x,y,o)=>Math.abs(o.x-x)+Math.abs(o.y-y)<=r,seen={};let b=null;for(const a of A)for(const[i,j]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const x=a.x+i,y=a.y+j;if(!inB(x,y)||seen[x+','+y])continue;seen[x+','+y]=1;let v=0;for(const o of A)if(near(x,y,o))v+=10+(o.x===x&&o.y===y?2:0)+(o.hp+o.grd<=u.dmg+2?3:0)-o.hp*.02;for(const o of F)if(near(x,y,o))v-=.5;if(!b||v>b.v)b={v,x,y}}if(!b)return null;const C=[[b.x,b.y]];for(let q=1;q<=r;q++)for(let i=-q;i<=q;i++)for(const j of new Set([q-Math.abs(i),Math.abs(i)-q]))if(inB(b.x+i,b.y+j))C.push([b.x+i,b.y+j]);return C}
/** 적 하나의 차례: 자리를 옮기고, 닿는 상대가 있으면 그 자리에서 바로 때린다. 우두머리는 한 턴 걸러 필살기를 쓴다 */
export const ctx=s=>({aimed:{},tc:{},HU:hunters(s)});
const bites=(s,u)=>hits(s,u,u.x,u.y,u.dir,u.r).some(([x,y])=>at(s,x,y)?.side==='a'||s.b[x+','+y]);
export const PAT={spec:[['claw','블러드 클로'],['blade','참마 대검'],['gun','어깨 쌍포']],levi:[['gun','주포 관통'],['missile','미사일 비'],['claw','돌진 충각']],colo:[['missile','용광로 포격'],['claw','대지 망치'],['flame','쇳물 뿌리기']],obli:[['lance','마창 돌격'],['scythe','칼날 날개'],['blade','꼬리 쓸기']],heli:[['gun','태양 광선'],['blade','일식 대검'],['missile','불꽃 고리']]};
const setP=(u,i)=>{const w=PAT[u.k][i][0],K=KIND[u.k];u.wp=w;u.line=w==='gun'&&K.line?1:0;u.wide=u.rage&&u.k==='heli'&&w==='gun'?1:0;u.pt=i};
/** 우두머리가 이번에 쓸 공격: 바로 앞에 쓴 것은 빼고, 가장 많이 맞힐 것을 고른다 */
function pickP(s,u,C){let b=null;const x=u.x,y=u.y,o=u.pt??-1;for(let i=0;i<3;i++){if(i===o)continue;setP(u,i);const q=think(s,u,{aimed:{...C.aimed},tc:{...C.tc},HU:C.HU});u.x=x;u.y=y;const v=(q.v||0)+((s.turn+i)%3)*.4;if(!b||v>b.v)b={v,i}}setP(u,b.i)}
/** 우두머리는 한자리에 머물지 않는다. 쏘기 전에는 자리를 잡고, 때린 뒤에는 옆으로 돌거나 물러난다 */
function shift(s,u,mv,to){const m0=u.mv;u.mvd=u.act=0;u.mv=mv;const{D,F}=reach(s,u);u.mv=m0;const A=s.u.filter(o=>o.side==='a');let b=null;for(const k in D){const[x,y]=k.split(',').map(Number),n=D[k];if(!n)continue;const d=Math.min(...A.map(o=>Math.abs(o.x-x)+Math.abs(o.y-y)),99),v=-Math.abs(d-to)*2+n*.7+((x*5+y*11+s.turn*7)%7)*.2;if(!b||v>b.v)b={v,x,y}}if(!b)return null;const p=path(F,b.x,b.y);u.x=b.x;u.y=b.y;return p}
export function foe(s,u,C){if(u.stun){u.stun=0;return{id:u.id,p:[[u.x,u.y]],ev:[],ev2:[],rest:1}}const bs=MEGA[u.k];if(bs){u.mg??=rest(s,u);if(u.mg<=0){const Z=zone(s,u);if(Z){const p=shift(s,u,Math.min(3,u.mv),3)||[[u.x,u.y]];u.big=Z;const dx=Z[0][0]-u.x,dy=Z[0][1]-u.y;u.dir=Math.abs(dx)>Math.abs(dy)?dx>0?1:3:dy<0?0:2;u.r=1;const ev=attack(s,u,u.dir,1);u.big=null;u.dir=-1;u.mg=rest(s,u);return{id:u.id,p,ev,ev2:[],mega:1}}}else u.mg--;pickP(s,u,C)}const o=think(s,u,C);const d=u.dir;let ev=[],ev2=[];if(d>=0&&bites(s,u))ev=attack(s,u,d,u.r);
 /* 깨어난 우두머리는 다른 상대를 한 번 더 때린다 */if(u.rage&&u.hp>0&&ev.length&&over(s)!=='lose'){const was=new Set(ev.filter(e=>e.t==='hit'||e.t==='guard').map(e=>e.id));let b=null;for(let d=0;d<4;d++)for(const r of RNG(u))for(const q of hits(s,u,u.x,u.y,d,r)){const a=at(s,q[0],q[1]);if(a?.side==='a'&&!was.has(a.id)&&(!b||a.hp<b.h))b={h:a.hp,d,r}}if(b){const n=u.dmg;u.dmg=Math.max(1,Math.ceil(n*.6));ev2=attack(s,u,b.d,b.r);u.dmg=n}}
 let p2=null;if(bs&&ev.length&&u.hp>0&&over(s)!=='lose')p2=shift(s,u,2,melee(u)?1:3);if(bs)o.nm=PAT[u.k][u.pt][1];
 o.d=d;u.dir=-1;u.lock=null;return{...o,ev,ev2,p2}}
/** 지금 턴을 끝내면 벌어질 일: 로봇과 건물마다 잃는 체력, 적마다 갈 길과 노리는 곳 */
export function forecast(s){const t=clone(s),u={},b={},E=[],C=ctx(t);for(const id of s.u.filter(u=>u.side==='e').map(u=>u.id)){const e=by(t,id);if(!e)continue;const q=foe(t,e,C),f=q.ev.find(v=>v.t==='fire'&&v.id===id);let hit=0,to=null;for(const v of[...q.ev,...q.ev2]){if(v.t==='hit'&&by(s,v.id)?.side==='a'){u[v.id]=(u[v.id]||0)+v.n;hit=1;to??=v.id}if(v.t==='guard'&&by(s,v.id)?.side==='a'){hit=1;to??=v.id}if(v.t==='bhit'){b[v.x+','+v.y]=(b[v.x+','+v.y]||0)+v.n;hit=1}}E.push({id,p:q.p,mega:q.mega,to,L:f?f.cells:[],hit});if(over(t)==='lose'&&!t.duel)break}return{u,b,E}}
export const by=(s,id)=>s.u.find(u=>u.id===id);
export function foes(s){const ev=[],C=ctx(s);for(const id of s.u.filter(u=>u.side==='e').map(u=>u.id)){const u=by(s,id);if(u){const q=foe(s,u,C);ev.push(q.ev,q.ev2)}if(over(s))break}return ev}
export const over=s=>{if(!s.duel&&s.power<=0||!s.u.some(u=>u.side==='a'))return'lose';const M=MAPS[s.m],none=!s.u.some(u=>u.side==='e')&&!s.mark.length&&!Object.keys(M.sp).some(k=>+k>s.turn+1);if(M.t==='item'?!s.it.length:M.t==='rush'?(s.rk||0)>=RUSH.length-1&&!s.u.some(u=>KIND[u.k].boss):M.t==='boss'?!s.u.some(u=>u.k===M.tg):none)return'win';return s.turn>s.last?M.t==='hold'?'win':'lose':null};
/** 보급품 상자 위에 멈추면 바로 싣는다 */
export const grab=(s,u)=>{if(u.side!=='a'||!s.it.length)return 0;const i=s.it.findIndex(q=>q[0]===u.x&&q[1]===u.y);if(i<0)return 0;s.it=s.it.filter((_,j)=>j!==i);s.got++;return 1};
/** 전장마다 하나씩 있는 도전 과제 */
export const CHAL={lost:['건물 피해 N 이하로 이기기',(s,n)=>s.lost<=n],safe:['건물 피해 없이 이기기',s=>!s.lost],fast:['N턴 안에 끝내기',(s,n)=>Math.min(s.turn,s.last)<=n],sink:['적을 바다에 빠뜨리기',(s,n)=>s.sunk>=n],noult:['필살기 없이 이기기',s=>!s.ults],alive:['로봇을 모두 지키기',s=>s.u.filter(u=>u.side==='a').length===4],bump:['적을 N번 부딪히게 하기',(s,n)=>s.bumps>=n]};
/** 관제실에서 오는 무전 한 줄 */
export const RADIO=['녹슨 기계들이 부두로 올라온다. 건물부터 지켜라.','보급선이 상자를 떨어뜨렸다. 적보다 먼저 실어라.','해 지기 전에 도크를 되찾는다. 하나도 남기지 마라.','포격이 시작됐다. 지원이 올 때까지 버텨라.','항구가 정전됐다. 빗속에서 비상 부품을 챙겨라.','지휘기 스펙터 확인. 저놈만 잡으면 적은 물러난다.','안개 속에 적이 숨어 있다. 모두 찾아 쓰러뜨려라.','스펙터가 더 강해져서 돌아왔다. 이번에 끝내라.','폭풍이 온다. 마지막 전투에 쓸 탄약을 모아라.','군함 레비아탄이 항구로 들어왔다. 여기서 끝낸다.','눈보라 속에서 방벽기 이지스가 나타났다. 저놈부터 부숴라.','걸어 다니는 요새, 콜로서스다. 항구를 끝까지 지켜라.','붉은 달이 떴다. 칼을 든 레이스 부대가 온다. 뭉쳐 서지 마라.','제니스를 본떠 만든 검은 기체, 오블리비온이다. 여기서 모두 끝낸다.','밤이 끝나 간다. 마지막 싸움에 쓸 물자를 챙겨라.','적의 심장, 헬리오스다. 해가 다 뜨기 전에 쓰러뜨려라.','기습이다. 이길수록 더 강한 적이 온다.'];
export const chal=m=>{const[k,n]=MAPS[m].c;return CHAL[k][0].replace('N',k==='lost'?n*20:n)},chalOk=s=>{const[k,n]=MAPS[s.m].c;return CHAL[k][1](s,n)};
/** 별: 이기면 하나, 항구 체력이 반 이상이면 하나, 도전 과제를 이루면 하나 */
export const star=s=>1+(s.duel?s.u.filter(u=>u.side==='a').length>2:s.power>=s.pm/2)+chalOk(s);
/** 적 도감에 적는 공략 한 줄 */
export const TIP={heli:'한 줄로 서지 마세요. 깨어나면 빛 옆 칸도 위험해요',fang:'몸이 약하니 다가오기 전에 먼저 치세요. 바다 옆이면 빠뜨리세요',tara:'일직선만 쏴요. 벽 뒤에 서거나 먼저 달려들어 부수세요',phan:'체력이 가장 적어요. 먼저 잡아 수를 줄이세요',howl:'멀리서 던지니 먼저 달려들어 부수세요',anch:'밀리지 않아요. 센 공격을 모아 부수세요',spec:'한 턴 걸러 필살기를 써요. 모여 있으면 함께 맞으니 흩어지세요',levi:'나란히 서지 마세요. 필살기가 넓게 퍼지니 서로 떨어지세요',aegis:'방어막을 나눠 주기 전에 먼저 부수세요',colo:'깨어난 다음이 진짜예요. 필살기를 아껴 두세요',wrai:'나란히 서면 함께 베여요. 로봇을 떨어뜨려 세우세요',obli:'깨어나면 세 칸까지 꿰뚫어요. 같은 줄을 피하고 협공으로 몰아치세요'};
/** 임무 한 줄 */
export const goal=m=>{const M=MAPS[m];return{hold:`${M.last}턴 동안 항구 지키기`,wipe:'적을 모두 쓰러뜨리기',item:`${M.last}턴 안에 보급품 ${M.it?.length}개 싣기`,boss:`${KIND[M.tg]?.n} 쓰러뜨리기`,rush:'우두머리 다섯을 차례로 쓰러뜨리기'}[M.t]};
/** 전투 종류: [이름, 지는 조건] */
export const mode=m=>MAPS[m].duel?['기체 결전','맞고 버티면 서로 반격해요. 모두 쓰러지면 져요']:['항구 방어전','항구 체력이 다 닳거나 로봇이 모두 쓰러지면 져요'];
/** 다음 라운드: 예고한 적이 나타난다 */
export function next(s){const ev={spawn:[],heal:[],burn:[]};for(const u of s.u.filter(u=>u.burn>0)){const n=u.burn;u.burn=0;if(u.hp>0){ev.burn.push({t:'burn',id:u.id});hurt(s,u.x,u.y,n,ev.burn,s.u.find(a=>a.k==='igni'))}}s.u=s.u.filter(o=>o.hp>0);s.turn++;if(s.turn>s.last)return ev;s.gz=Math.min(OD,s.gz+1);if(MAPS[s.m].t==='rush'&&(s.rk||0)<RUSH.length-1&&!s.u.some(u=>KIND[u.k].boss)){s.rk=(s.rk||0)+1;s.mark=[[RUSH[s.rk],3,1],GUARD[s.rk]];ev.boss=1}for(const[k,x,y]of s.mark){let p=[x,y];if(at(s,x,y)||wall(s.g[y][x])){p=null;for(let r=1;r<5&&!p;r++)for(let i=0;i<W*H&&!p;i++){const X=i%W,Y=i/W|0;if(Math.abs(X-x)+Math.abs(Y-y)===r&&!at(s,X,Y)&&!wall(s.g[Y][X])&&s.g[Y][X]!=='W')p=[X,Y]}}if(p)ev.spawn.push(add(s,k,...p).id)}
 for(const u of s.u){u.mvd=u.act=u.used=u.t2=u.cb=0;if(u.regen&&u.hp<u.max){u.hp=Math.min(u.max,u.hp+u.regen);ev.heal.push(u.id)}}ev.ward=wards(s);mark(s);return ev}
/** 우리 로봇을 노리는 적: 결전에서는 모두, 방어전에서는 절반쯤 */
const hunters=s=>{const E=s.u.filter(u=>u.side==='e');if(s.duel)return new Set(E.map(u=>u.id));const H=new Set(E.filter(u=>KIND[u.k].hunt).map(u=>u.id));for(const u of E)if(H.size<Math.ceil(E.length/2)&&!u.ward)H.add(u.id);return H};
/** 적 하나가 갈 자리와 때릴 쪽을 정하고 그 자리로 옮긴다 */
function think(s,u,{aimed,tc,HU}){u.mvd=u.act=0;u.big=u.lock=null;u.dir=-1;const hu=HU.has(u.id);const{D,F}=reach(s,u);let best=null;const ox=u.x,oy=u.y;for(const k in D){const[x,y]=k.split(',').map(Number);u.x=x;u.y=y;for(let d=0;d<4;d++)for(const r of RNG(u)){const L=hits(s,u,x,y,d,r);let v=0;for(const[X,Y,n]of L){const o=at(s,X,Y),q=X+','+Y;let z=o&&o!==u?o.side==='a'?(hu?10-(tc[o.id]||0)*3.4+(o.hp+o.grd<=n?3:0)-o.hp*.06:4.2):-2.5:s.b[q]?hu?.5:6:0;if(z>0)z-=(aimed[q]||0)*(hu?.5:3.2);v+=z}if(v<=0)continue;v-=D[k]*.12;if(u.ward)v+=s.u.filter(o=>o.side==='e'&&o!==u&&Math.abs(o.x-x)+Math.abs(o.y-y)<3).length*1.6;v+=((x*7+y*13+d*5+s.turn*3)%10)*.09;if(!best||v>best.v)best={v,x,y,d,r,L}}}u.x=ox;u.y=oy;
  if(!best&&hu){let q=99;const A=s.u.filter(o=>o.side==='a');for(const k in D){const[x,y]=k.split(',').map(Number);for(const o of A){const z=Math.abs(o.x-x)+Math.abs(o.y-y)+(tc[o.id]||0)*1.5+D[k]*.05;if(z<q){q=z;const dx=o.x-x,dy=o.y-y;best={x,y,d:Math.abs(dx)>Math.abs(dy)?dx>0?1:3:dy<0?0:2,r:u.wp==='missile'?3:1,lk:o.id}}}}}
  if(!best){let q=99;for(const k in D){const[x,y]=k.split(',').map(Number);for(const c in s.b){const[a,b]=c.split(',').map(Number),z=Math.abs(a-x)+Math.abs(b-y);if(z<q){q=z;best={x,y,d:-1,r:1}}}}}
  const p=best?path(F,best.x,best.y):[[u.x,u.y]];if(best){u.x=best.x;u.y=best.y;u.dir=best.d;u.r=best.r;if(hu){const o=best.lk?null:(best.L||[]).map(c=>at(s,c[0],c[1])).filter(o=>o?.side==='a').sort((p,q)=>(tc[p.id]||0)-(tc[q.id]||0))[0];u.lock=best.lk||o?.id||null;if(u.lock)tc[u.lock]=(tc[u.lock]||0)+1}if(best.L)for(const c of best.L)aimed[c[0]+','+c[1]]=(aimed[c[0]+','+c[1]]||0)+1}return{id:u.id,p,v:best?.v||0}}
/** 이지스가 두 칸 안의 적에게 방어막을 준다 */
export function wards(s){const W=[];for(const u of s.u)if(u.ward){const n=u.ward+(MAPS[s.m].dm>1),to=s.u.filter(o=>o.side==='e'&&o!==u&&!o.ward&&Math.abs(o.x-u.x)+Math.abs(o.y-u.y)<3&&o.grd<n);for(const o of to)o.grd=n;if(to.length)W.push({id:u.id,to:to.map(o=>o.id)})}return W}
/** 지금 상태에서 적이 때리면 얼마나 잃는지까지 보고 매기는 점수 */
/** 적이 누구를 얼마나 때릴지 빠르게 어림한다 (수를 많이 견줄 때만) */
function guess(s){const t=clone(s),HU=hunters(t),A=t.u.filter(u=>u.side==='a'),tc={};for(const e of t.u){if(e.side!=='e')continue;const hit=(o,n)=>{const q=Math.min(o.grd,n);o.grd-=q;o.hp-=n-q};if(loaded(e)){const Z=zone(t,e);if(Z)for(const o of A)if(o.hp>0&&Z.some(c=>c[0]===o.x&&c[1]===o.y))hit(o,Z[0][0]===o.x&&Z[0][1]===o.y?e.dmg+2:megaDmg(e));continue}if(!HU.has(e.id)){if(Object.keys(t.b).length)t.power--;continue}let b=null;for(const o of A){if(o.hp<=0)continue;const d=Math.abs(o.x-e.x)+Math.abs(o.y-e.y),n=melee(e)?d<=e.mv+1?e.dmg:altDmg(e):e.dmg,v=10-(tc[o.id]||0)*3.4+(o.hp+o.grd<=n?3:0)-o.hp*.06-d*.12;if(d<=e.mv+7&&(!b||v>b.v))b={v,o,n}}if(b){tc[b.o.id]=(tc[b.o.id]||0)+1;hit(b.o,b.n)}}t.u=t.u.filter(o=>o.hp>0);return t}
export function score(s,deep=0){if(over(s)==='win')return 900+s.power*8;let v=0;const tg=MAPS[s.m].tg;for(const q of s.it)v-=18+Math.min(...s.u.filter(u=>u.side==='a').map(u=>Math.abs(u.x-q[0])+Math.abs(u.y-q[1])),12)*.7;const t=deep?clone(s):guess(s);if(deep)foes(t);for(const u of t.u)v+=u.side==='a'?9+u.hp*3.2+u.grd*1.2:-Math.max(1,u.hp-(u.burn||0)*.8)*(u.k===tg||tg&&s.rk&&KIND[u.k].boss?4.5:3)-9;v+=t.power*8;if(t.power<=0)v-=500;return v+s.u.filter(u=>u.side==='a').length}
export function options(s,u,target){const{D}=reach(s,u),L=[],ox=u.x,oy=u.y;for(const k in D){const[x,y]=k.split(',').map(Number);u.x=x;u.y=y;for(let d=0;d<4;d++)for(const r of RNG(u)){if(d&&r===1&&u.wp==='scythe')continue;const Z=hits(s,u,x,y,d,r),T=Z.flatMap(q=>s.g[q[1]][q[0]]==='O'?DIR.map(([a,b])=>at(s,q[0]+a,q[1]+b)):[at(s,q[0],q[1])]).filter(o=>o&&o!==u&&o.side!==u.side),cell=typeof target==='string'&&target.includes(',');if(cell?!Z.some(q=>q[0]+','+q[1]===target):!T.length||(target&&!T.some(o=>o.id===target)))continue;const f=u.wp==='scythe'&&r===1&&(by(s,target)||T[0]),fx=f?f.x-x:0,fy=f?f.y-y:0;L.push({x,y,d:f?Math.abs(fx)>Math.abs(fy)?fx>0?1:3:fy<0?0:2:d,r,c:D[k],t:target||T[0].id,b:Z.some(q=>s.g[q[1]][q[0]]==='O')})}}u.x=ox;u.y=oy;return L}
export function best(s,u,target){let L=options(s,u,target);for(const o of L){const t=clone(s),v=by(t,u.id);v.x=o.x;v.y=o.y;grab(t,v);attack(t,v,o.d,o.r);o.t0=t;o.v=score(t)-o.c*.05}L.sort((a,b)=>b.v-a.v);/* 사람이 고른 상대면 위쪽 몇 수는 적의 차례까지 정확히 본다 */if(target&&L.length>1){L=L.slice(0,6);for(const o of L)o.v=score(o.t0,1)-o.c*.05;L.sort((a,b)=>b.v-a.v)}const b=L[0];if(b)delete b.t0;return b||null}
/** 고른 기체가 이 적을 때리면 생길 일: 적마다 잃는 체력, 쓰러지는지, 밀려나는 자리 */
export function preview(s,u,target){const o=best(s,u,target);if(!o)return null;const t=clone(s),v=by(t,u.id);v.x=o.x;v.y=o.y;grab(t,v);const P0={};for(const e of s.u)P0[e.id]=[e.x,e.y,e.hp];const ev=attack(t,v,o.d,o.r),R={};let bk=0;for(const e of ev){if(e.t==='back')bk=e.id;if(bk){if(e.t==='hit'&&e.id===u.id)(R[bk]??={n:0}).bk=e.n;if(e.t==='die'&&e.id===u.id)(R[bk]??={n:0}).bko=1;continue}if(e.t==='hit')(R[e.id]??={n:0}).n+=e.n;if(e.t==='die'||e.t==='sink')(R[e.id]??={n:0}).ko=e.t;if(e.t==='duo')(R[e.to]??={n:0}).duo=1;if(e.t==='push')Object.assign(R[e.id]??={n:0},{to:[e.x,e.y]})}for(const k in R)R[k].from=P0[k];return{o,R}}
/** 자동: 순서를 바꿔 가며 가장 덜 잃는 수를 고른다 */
export function auto(s,cap=8){const ids=s.u.filter(u=>u.side==='a'&&!u.act).map(u=>u.id),perm=l=>l.length<2?[l]:l.flatMap((x,i)=>perm([...l.slice(0,i),...l.slice(i+1)]).map(p=>[x,...p]));let P=perm(ids),B=null;if(P.length>cap){const st=P.length/cap;P=Array.from({length:cap},(_,i)=>P[(i*st+(i*5+s.turn)%st)|0])}for(const p of P){const t=clone(s),L=[];for(const id of p){const u=by(t,id);if(!u)continue;const o=best(t,u),base=score(t);let m=null;if(!o||o.v<=base){const{D}=reach(t,u);for(const k in D){const[x,y]=k.split(',').map(Number),c=clone(t),q=by(c,id);q.x=x;q.y=y;grab(c,q);const near=Math.min(...t.u.filter(e=>e.side==='e').map(e=>Math.abs(e.x-x)+Math.abs(e.y-y)),9),v=score(c)-near*.3;if(!m||v>m.v)m={x,y,v}}}
   if(o&&(!m||o.v>=m.v)){u.x=o.x;u.y=o.y;grab(t,u);attack(t,u,o.d,o.r);L.push({id,...o})}else if(m){u.x=m.x;u.y=m.y;u.mvd=1;grab(t,u);L.push({id,x:m.x,y:m.y})}}const v=score(t,1);if(!B||v>B.v)B={v,L}}return B?.L||[]}

/** 두 자리 사이가 벽이나 다른 로봇에 막혔는지. skip은 막힌 것으로 치지 않을 로봇 */
export const blockedLine=(s,x,y,X,Y,skip=[])=>{const n=Math.ceil(Math.hypot(X-x,Y-y)*5);for(let i=1;i<n;i++){const p=x+(X-x)*i/n,q=y+(Y-y)*i/n,a=Math.round(p),b=Math.round(q);if(a===x&&b===y||a===X&&b===Y||Math.max(Math.abs(p-a),Math.abs(q-b))>.46)continue;if(inB(a,b)&&wall(s.g[b][a]))return true;const o=at(s,a,b);if(o&&!skip.includes(o.id))return true}return false};
/** 그 칸이 벽이거나 같은 편이 서 있는지 (칼을 옆으로 휘두를 자리가 있는지 볼 때) */
export const solid=(s,x,y,side)=>inB(x,y)&&(wall(s.g[y][x])||at(s,x,y)?.side===side);
