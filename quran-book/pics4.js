/* مراجعة الرسوم: الكلام عن الله نور وخطّ وزخرفة فقط، ولا صورة إنسان في الكلام عن النبي وأهل البيت (ع)،
   ثم تُعطى كل لقطة لوحة لا تتكرر في التطبيق كله */
'use strict';
(()=>{
const {S,D,I,TAU,rays,stars,dust,flames,beam,water,dunes,haze,orb,dot,ln,gl,P,Q,hs,rg,mix,GO,WH,EM}=PX;
const TE=[120,225,205],SK=[130,190,255],GN=[130,235,150],PU=[190,150,255],SA=[255,200,130];
/* تعريف مشهد يحلّ محلّ القديم */
const put=L=>{delete S[L.split('|')[0]];DSL(L)};
/* ---------- الزخرفة ---------- */
const star=(g,x,y,r,a,n=8,k=.765)=>{for(let i=0;i<=n*2;i++){const A=a+i*Math.PI/n,q=i%2?r*k:r;g[i?'lineTo':'moveTo'](x+q*Math.cos(A),y+q*Math.sin(A));}};
const archP=(g,x,w,b,s,t)=>{g.moveTo(x-w,b);g.lineTo(x-w,s);g.bezierCurveTo(x-w,s-(s-t)*.45,x-w*.2,t+(s-t)*.35,x,t);g.bezierCurveTo(x+w*.2,t+(s-t)*.35,x+w,s-(s-t)*.45,x+w,s);g.lineTo(x+w,b);g.closePath();};
const domeP=(g,x,b,w,h)=>{g.moveTo(x-w*.8,b);g.bezierCurveTo(x-w*1.35,b-h*.45,x-w*.55,b-h*.72,x,b-h);g.bezierCurveTo(x+w*.55,b-h*.72,x+w*1.35,b-h*.45,x+w*.8,b);g.closePath();};
const ORN=[
 (g,o,c)=>{const x=o.X(.5),y=o.Y(.5),r=o.M;[[.46,o.t*.08],[.38,-o.t*.08],[.30,o.t*.05]].forEach(([q,a],i)=>gl(g,()=>star(g,x,y,r*q,a),c,.85*P(o.t,i*.15,.8),2));},
 (g,o,c)=>{const x=o.X(.5),r=o.M;[[.42,-.46],[.36,-.38],[.30,-.30]].forEach(([w,t],i)=>gl(g,()=>archP(g,x,r*w,o.Y(.5)+r*.46,o.Y(.5)-r*.08,o.Y(.5)+r*t),c,.9*P(o.t,i*.15,.8),2));},
 (g,o,c)=>{const x=o.X(.5),y=o.Y(.5),r=o.M*.24;for(let i=0;i<12;i++){const A=i*TAU/12+o.t*.05;gl(g,()=>g.arc(x+Math.cos(A)*r,y+Math.sin(A)*r,r*.86,0,TAU),c,.38*P(o.t,i*.05,.8),1.5);}},
 (g,o,c)=>{const x=o.X(.5),y=o.Y(.5);for(let j=0;j<5;j++){const r=o.M*(.30+.045*j),n=30+j*8;for(let i=0;i<n;i++){const A=i*TAU/n+o.t*.08*(j%2?-1:1);dot(g,x+Math.cos(A)*r,y+Math.sin(A)*r,1.2+j*.45,c,.9*P(o.t,j*.12,.7));}}},
 (g,o,c)=>{const x=o.X(.5),b=o.Y(.5)+o.M*.26;[1,.88].forEach(k=>gl(g,()=>domeP(g,x,b,o.M*.36*k,o.M*.72*k),c,.9*P(o.t,.1,.9),2));for(const s of[-1,1]){gl(g,()=>{g.rect(x+s*o.M*.43-o.M*.025,b-o.M*.5,o.M*.05,o.M*.66)},c,.8,2);gl(g,()=>domeP(g,x+s*o.M*.43,b-o.M*.5,o.M*.035,o.M*.12),c,.9,2);}gl(g,()=>g.rect(x-o.M*.46,b+o.M*.02,o.M*.92,o.M*.05),c,.8,2);},
 (g,o,c)=>{const q=o.M*.19;for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)gl(g,()=>star(g,o.X(.5)+i*q,o.Y(.5)+j*q,q*.48,0),c,(Math.abs(i)<2&&Math.abs(j)<2?.10:.5)*P(o.t,.05*(Math.abs(i)+Math.abs(j)),.7),1.4);},
 (g,o,c)=>{for(let i=0;i<5;i++){const u=.1+i*.2,l=o.M*(.10+.07*(i%2)+.03*Math.abs(2-i));ln(g,o.X(u),o.R.y,o.X(u),o.Y(.0)+l,c,.8,1.6);I(g,o,'lamp',u,l/o.R.h+.07,.17,i*.1);}for(let i=0;i<=40;i++)dot(g,o.X(i/40),o.Y(.93)+Math.sin(i*.8+o.t)*3,1.8,c,.8);},
 (g,o,c)=>{const w=o.M*.46,h=o.M*.27,x=o.X(.5),y=o.Y(.5);[1,.88].forEach(k=>gl(g,()=>{const a=w*k,b=h*k,q=b*.45;g.moveTo(x-a+q,y-b);g.lineTo(x+a-q,y-b);g.quadraticCurveTo(x+a-q,y-b+q,x+a,y-b+q);g.lineTo(x+a,y+b-q);g.quadraticCurveTo(x+a-q,y+b-q,x+a-q,y+b);g.lineTo(x-a+q,y+b);g.quadraticCurveTo(x-a+q,y+b-q,x-a,y+b-q);g.lineTo(x-a,y-b+q);g.quadraticCurveTo(x-a+q,y-b+q,x-a+q,y-b);},c,.9*P(o.t,.1,.8),2));for(const s of[-1,1])gl(g,()=>star(g,x,y+s*o.M*.38,o.M*.07,o.t*.2),c,.9,1.8);},
 (g,o,c)=>{rays(g,o,.5,.5,c,1.05,48,.6);gl(g,()=>g.arc(o.X(.5),o.Y(.5),o.M*.3,0,TAU),c,.9,2);},
 (g,o,c)=>{const x=o.X(.5),y=o.Y(.5);for(let j=0;j<3;j++)gl(g,()=>star(g,x,y,o.M*(.47-.07*j),(j%2?-1:1)*o.t*.06,12-j*2,.86),c,.85*P(o.t,j*.15,.8),2);},
 (g,o,c)=>{const x=o.X(.5),y=o.Y(.5);for(let i=0;i<16;i++){const A=i*TAU/16+o.t*.04,r0=o.M*.28,r1=o.M*.47;gl(g,()=>{const p=(r,d)=>[x+Math.cos(A+d)*r,y+Math.sin(A+d)*r];g.moveTo(...p(r0,0));g.quadraticCurveTo(...p(r1*.86,-.17),...p(r1,0));g.quadraticCurveTo(...p(r1*.86,.17),...p(r0,0));},c,.8*P(o.t,i*.04,.7),1.7);}gl(g,()=>g.arc(x,y,o.M*.28,0,TAU),c,.8,1.8);},
 (g,o,c)=>{for(let i=0;i<3;i++){const x=o.X(.5)+(i-1)*o.M*.32,k=i===1?1:.78;gl(g,()=>archP(g,x,o.M*.145*k*(i===1?1.35:1),o.Y(.5)+o.M*.46,o.Y(.5)-o.M*.06*k,o.Y(.5)-o.M*.44*k),c,.85*P(o.t,i*.12,.8),2);}}];
/* لوحة خطّ: اسم من أسماء الله أو كلمة نورانية داخل زخرفة */
const PAL=[[[6,20,30],[16,64,72],GO],[[14,10,34],[52,36,104],SA],[[6,24,22],[20,82,60],GO],[[8,12,36],[30,54,120],WH],[[24,14,22],[100,66,42],SA],[[10,22,34],[34,88,96],TE],[[18,8,26],[78,38,84],GO]];
let cn=0;const seenC=new Set(),orU={};
/* لكل كلمة زخرفتها ولونها، ولا يعود الزوج نفسه أبدًا */
const cal=(k,s,n=cn,back)=>{cn++;delete S[k];const U=orU[s]||(orU[s]=Array(12).fill(0)),mn=Math.min(...U);let oi=n%12,pi=(n*3+(n/7|0))%7;while(U[oi]>mn)oi=(oi+1)%12;while(seenC.has(s+oi+'|'+pi))pi=(pi+1)%7;seenC.add(s+oi+'|'+pi);U[oi]++;const p=PAL[pi],f=ORN[oi];D(k,p[0],p[1],(g,o)=>{stars(g,o,50,.6);if(back)back(g,o);haze(g,o.X(.5),o.Y(.5),o.M*.5,p[2],.45*P(o.t,0,.9));f(g,o,p[2]);
  const a=P(o.t,.35,1.1),z=o.M*(s.length>9?.16:s.length>6?.2:.26);g.save();g.globalAlpha*=a;g.font=`${z}px "Amiri Quran","Amiri",serif`;g.textAlign='center';g.textBaseline='middle';g.direction='rtl';g.shadowColor=rg(p[2],.95);g.shadowBlur=z*.4;g.fillStyle=rg(mix(p[2],[255,255,255],.72),1);const b=1+.012*Math.sin(o.t*1.6);g.translate(o.X(.5),o.Y(.5));g.scale(b,b);g.fillText(s,0,0);g.fillText(s,0,0);g.restore();});S[k].cal=s;};
/* ---------- المشاهد المصحّحة ---------- */
`rahim|g|gr|fountain,.5,.46,.52,0,pulse;tulip,.16,.7,.28,.15,sway;tulip,.84,.7,.28,.2,sway;butterfly,.74,.2,.2,.3,bob
rahman2|b|ra,rn|globe,.5,.56,.5,0,spin;sun,.18,.2,.26,.1,spin;cloud,.76,.2,.34,.2,bob
ease|g|gr|bolt,.16,.22,.3,0,fadeo;sun,.62,.34,.46,.3,spin;tulip,.3,.76,.24,.5,sway;tulip,.72,.78,.24,.6,sway
ease2|g|gl,su|lock,.3,.62,.3,0,fadeo,gy;key,.42,.36,.34,.1,sway;gate,.72,.52,.44,.3
upright2|w|ra|compass,.5,.4,.54,0,back;lamp,.18,.78,.26,.2,bob;lamp,.82,.78,.26,.25,bob
onlyyou|b|be,st|kneel,.5,.62,.52,0
kneel|n|gl|mihrab,.5,.42,.7,0;kneel,.5,.86,.3,.25
kneel2|g|gl|kneel,.42,.56,.56,0;tasbih,.8,.46,.34,.25,sway
kneel3|b|st|shrine,.5,.42,.66,0;turbah,.5,.88,.18,.3
face0|w|ra|kneel,.5,.5,.66,0
kaabaman|w|be|kaaba,.5,.38,.48,0;kneel,.5,.82,.28,.2
turnidol|p||idolst,.72,.46,.52,0,,gy;kneel,.26,.64,.34,.1,fadeo,gy
refuse2|b|be|kneel,.3,.6,.42,0;idolst,.76,.5,.44,.1,,gy;xmark,.76,.48,.3,.35,pulse
refuseidol|k|gl|idolst,.5,.48,.6,0,,gy;prohibit,.5,.48,.7,.35,pulse
neverbow|k|sm|idolst,.74,.46,.48,0,,gy;crack,.5,.5,.34,.25;kneel,.24,.6,.34,.1
bothways|p|gl|kaaba,.24,.5,.38,0;brokenwall,.5,.62,.24,.15;idolst,.78,.5,.4,.1,,gy
idol|k|sm|idolst,.5,.48,.64,0,,gy;xmark,.5,.46,.34,.4,pulse
glorify|n|st,su|tasbih,.5,.48,.66,0,sway
wishsky|n|be,st|dua,.5,.6,.54,0
awelight|b|be,st|heart,.5,.54,.42,0,shake
climbnear|n|be,st,su|kneel,.5,.64,.56,0
eternal|n|st,ri|tree,.5,.48,.56,0,sway;sparkles,.2,.24,.2,.2,pulse;sparkles,.8,.26,.2,.3,pulse
oath|n|st,be|rahle,.5,.6,.56,0;star8,.5,.2,.2,.2,pulse
forelock|r|rr|rope,.5,.26,.4,0,shake;person,.5,.68,.44,.1,shake,gy
pull|k|st,be|tomb,.5,.74,.4,0,,gy;sparkles,.5,.5,.24,.2,rise
waitglass|p|st|hourglass,.42,.5,.5,0,sway;moon,.78,.26,.24,.2,bob
noble|w|ra|rahle,.5,.5,.68,0,pulse
noblegift|w|ra,su|gift,.5,.54,.5,0,bob;star8,.5,.18,.18,.2,pulse
nobleangel|n|st,be|star8,.5,.34,.36,0,pulse,go;star8,.22,.66,.24,.15,pulse,wh;star8,.78,.66,.24,.25,pulse,wh
distract|p||gem,.3,.3,.3,0,bob;house,.7,.42,.36,.1;coin,.3,.68,.28,.2,spin;moneybag,.7,.78,.28,.25,bob
beggar|e|gl|open,.5,.7,.52,0;bread,.5,.36,.26,.2,bob
attend|w|gl|door,.36,.5,.5,0;moneybag,.74,.62,.34,.2,bob
backweight|k|gl|rock,.5,.36,.52,0,shake;crack,.5,.78,.42,.25
soundmind|b|be,st|greendome,.5,.54,.66,0
forget|b|be|rahle,.42,.6,.54,0;lamp,.8,.3,.3,.2,bob
payback|e|gl|gift,.28,.6,.34,0,bob;scale,.68,.46,.46,.1
refugeG|n|be,st|shield,.5,.48,.6,0,pulse;star8,.5,.46,.26,.3,pulse
ifknow|b|gl|lamp,.34,.44,.46,0,bob;question,.74,.42,.34,.25,pulse
seesdeep|n|gx,st|lamp,.5,.78,.26,.3,bob
witness|b|gl,st|ledger,.5,.62,.4,0;star8,.2,.28,.22,.1,pulse;star8,.5,.2,.24,.2,pulse;star8,.8,.28,.22,.3,pulse
guard|b|gl,st|shield,.4,.46,.5,0,pulse;ledger,.76,.6,.32,.2
inspire|n|be,st|person,.5,.66,.44,0,,sk;lamp,.5,.24,.28,.25,pulse
puremen|n|st,su|star8,.5,.4,.4,0,pulse,wh;star8,.2,.62,.24,.15,pulse,wh;star8,.8,.62,.24,.25,pulse,wh
angelsobey|n|st|star8,.5,.28,.34,0,pulse,go;star8,.16,.64,.18,.1,pulse,wh;star8,.39,.7,.18,.15,pulse,wh;star8,.61,.7,.18,.2,pulse,wh;star8,.84,.64,.18,.25,pulse,wh
lordangels|n|st,be,su|star8,.5,.28,.26,0,fall,go;star8,.2,.22,.18,.1,fall,wh;star8,.8,.22,.18,.2,fall,wh
mightwing|n|st,be|star8,.5,.42,.54,0,pulse,go;feather,.16,.6,.3,.2,sway;feather,.84,.6,.3,.25,sway
farlight|n|st,ri|star8,.5,.42,.4,0,pulse,go
sent|w|be,su|scroll,.5,.5,.54,0,bob
woodwoman|r|fl|hijabi,.5,.62,.5,0,,gy;log,.5,.22,.36,.2,shake
believe|w|ra|hijabi,.34,.56,.5,0;kaaba,.74,.46,.36,.2
compassion|p|gl|open,.5,.72,.5,0;bread,.34,.4,.24,.2,bob;herb,.66,.4,.24,.25,bob
lovewealth|w|gl|coin,.28,.34,.26,0,spin;gem,.72,.32,.28,.1,bob;moneybag,.5,.68,.42,.2,pulse
peace|b|wa,st|moon,.5,.34,.4,0,bob
softtalk|b|be|speech,.5,.38,.44,0,talk,go;tulip,.5,.78,.28,.2,sway
dovepair|g|gr,su|tulip,.26,.58,.36,0,sway;tulip,.5,.5,.44,.1,sway;tulip,.74,.58,.36,.2,sway
twodeal|g|be,su|gate,.5,.42,.58,0;tulip,.16,.8,.22,.2,sway;tulip,.84,.8,.22,.25,sway
freechains|w|ra|breakchain,.5,.52,.6,0,pulse;bird,.24,.2,.24,.4,rise;bird,.78,.22,.22,.5,rise
lordkaaba|w|ra,be|kaaba,.5,.5,.64,0
smilecup|g|gr,su|necklace,.5,.36,.42,0,sway;tulip,.22,.68,.28,.15,sway;tulip,.78,.68,.28,.2,sway
castleS0|n|st|moon,.5,.5,.3,0
helpcome|g|ra,su|banner,.36,.48,.62,0,sway;banner,.76,.56,.4,.2,sway
opening|w|ra|kaaba,.62,.5,.52,0;key,.2,.4,.34,.25,bob
warn|r|rr|megaphone,.5,.42,.56,0,shake;fire,.18,.8,.24,.25,pulse;fire,.82,.8,.24,.3,pulse
daybell|w|rr|scale,.46,.42,.54,0;calendar,.8,.78,.26,.2
bill|r||ledger,.44,.44,.5,0;coin,.8,.72,.24,.2,shake
highbed|g|be|bed,.5,.38,.58,0,bob;pillar,.26,.78,.32,.1,,go;pillar,.74,.78,.32,.1,,go
notlike|e|ra|pillar,.2,.52,.54,0,,sa;gate,.5,.5,.4,.15,,sa;pillar,.8,.52,.54,.1,,sa
notbuilt|w|du|columns,.44,.5,.62,0;question,.86,.24,.24,.2,pulse
domeskies2|n|st,ri|shield,.5,.46,.44,0,pulse,sk;planet,.18,.24,.24,.1,bob;planet,.82,.24,.24,.15,bob
frown|k|sm|cloud,.5,.36,.56,0,shake,gy;cane,.5,.74,.36,.2
reveal|n|be,st|tree,.5,.54,.56,0,sway;fire,.5,.46,.2,.3,pulse
reward|w|ra,su|trophy,.5,.46,.64,0,spin
crowngate|w|ra|gate,.62,.5,.52,0;gift,.22,.66,.34,.2,bob
victory|w|ra,su|gate,.5,.48,.54,0;star8,.18,.26,.22,.2,pulse;star8,.82,.26,.22,.25,pulse
compete|w|ra|run,.6,.62,.4,.1,left,go;run,.84,.66,.36,.2,left,sk;gate,.2,.44,.36,0
say|e|ri|speech,.5,.48,.58,0,talk,em
laughat|r||speech,.5,.3,.4,0,shake,em;person,.24,.7,.34,.1,shake,em;person,.76,.7,.34,.15,shake,em
liehead|r||speech,.42,.44,.46,0,shake,em;xmark,.72,.34,.26,.2,pulse;question,.76,.72,.24,.25,pulse
mercy|g|gr,rn|cloud,.5,.2,.62,0,bob;tree,.22,.6,.38,.1,sway;deer,.56,.68,.32,.2;tulip,.84,.72,.26,.25,sway
sheltered|b|be,su|open,.5,.62,.62,0
stopit|r|rr|speech,.5,.46,.56,0,shake,em;prohibit,.5,.44,.3,.3,pulse
charity|w|ra,su|basket,.5,.66,.44,0;coin,.24,.32,.2,.1,fall;bread,.5,.22,.24,.2,fall;apple,.76,.32,.2,.3,fall
famous|b|ri,st|greendome,.5,.54,.6,0
heartlight|g|gl,su|mihrab,.5,.5,.72,0,pulse
unburden|w|ra|rock,.7,.6,.4,0,fall,gy;sparkles,.36,.38,.36,.3,pulse
kingmen|p|st,be|globe,.5,.38,.44,0,spin;people,.5,.8,.44,.2`.split('\n').forEach(put);delete S.castleS0;
/* بروج السماء: مجموعات نجوم لا قلاع */
delete S.castleS;D('castleS',[4,8,28],[24,34,88],(g,o)=>{stars(g,o,120);[[[.1,.3],[.2,.18],[.32,.24],[.36,.38],[.24,.44],[.1,.3]],[[.55,.16],[.66,.24],[.78,.18],[.9,.28],[.82,.4],[.66,.24]],[[.2,.7],[.34,.62],[.5,.66],[.62,.58],[.76,.66],[.88,.6]]].forEach((L,j)=>{const p=P(o.t,.3+j*.4,1);gl(g,()=>L.forEach(([u,v],i)=>g[i?'lineTo':'moveTo'](o.X(u),o.Y(v))),SK,.7*p,1.6);L.forEach(([u,v],i)=>orb(g,o.X(u),o.Y(v),o.M*(.035+.012*Math.sin(o.t*2+i)),GO,p));});});
/* المرصاد قنطرة على الصراط */
delete S.spotwrong;D('spotwrong',[24,8,10],[110,36,22],(g,o)=>{flames(g,o,.38,44,.9);I(g,o,'bridge',.5,.5,.8,0);I(g,o,'lamp',.14,.24,.22,.3);I(g,o,'lamp',.86,.24,.22,.35);});
delete S.pair;D('pair',[14,14,38],[58,48,84],(g,o)=>{I(g,o,'person',.3,.5,.46,0);I(g,o,'hijabi',.7,.5,.46,.15);orb(g,o.X(.5),o.Y(.5),o.M*.08,GO,P(o.t,.8,1));});
/* أسماء الله ونوره */
Object.entries({lillah:'لِلَّه',praise:'الْحَمِيد',love:'الْوَدُود',forgive:'الْغَفُور',sayone:'هُوَ',one:'اللَّه',nochild:'أَحَد',reign:'الْمُلْك',onlylight:'رَبّ',closelight:'رَبّ',lordgift:'رَبّ',lordknow:'رَبّ',lordbook:'الْأَكْرَم',lordroad:'رَبّ',lordshelter:'رَبّ',lordreturn:'رَبّ',lordmercy:'رَبّ',lordnight:'رَبّ',generous:'الْكَرِيم'}).forEach(([k,s])=>cal(k,s));
/* إعادة ضبط كلمات بعينها */
const err=[],nx=(sid,x)=>{const m=/^(\d+):(\d+)(-\d+)?(\D\w*)$/.exec(x),a=WMAP[sid][m[1]-1];if(!S[m[4]]||a[+m[2]]===undefined)err.push(sid+' '+x);for(let j=+m[2];j<=(m[3]?-m[3]:+m[2]);j++)a[j]=m[4];};
const at=(sid,vi,w,k)=>{const v=SUR_BY_ID[sid].v[vi-1];const n=v.w.map((x,i)=>[strip(x[0]).replace(/ٱ/g,'ا'),i]).filter(x=>w.includes(x[0]));if(!n.length||!S[k])err.push(`${sid}:${vi} ${w} ${k}`);n.forEach(x=>WMAP[sid][vi-1][x[1]]=k);};
at(82,6,['الكريم'],'generous');at(82,11,['كراما'],'nobleangel');at(80,16,['كرام'],'nobleangel');at(81,19,['كريم'],'nobleangel');at(89,15,['أكرمن'],'noblegift');at(89,17,['كلا','بل'],'noblegift');
at(80,6,['فأنت','له','تصدى'],'attend');at(94,6,['يسرا'],'ease2');at(89,20,['وتحبون','حبا','جما'],'lovewealth');
at(89,29,['عبدى'],'kneel3');at(107,4,['للمصلين'],'kneel2');at(98,5,['ويقيموا'],'kneel2');at(109,4,['عابد','ما'],'refuse2');at(92,20,['وجه'],'closelight');
/* لا إنسان ولا عضو في خطاب النبي (ص) ووصف أمير المؤمنين (ع) */
at(81,23,['ولقد','رءاه'],'farlight');at(87,7,['إلا','ما','شاء'],'tablet');at(87,8,['ونيسرك','لليسرى'],'ease2');at(92,20,['إلا','ابتغاء'],'lamp');
at(94,5,['فإن','مع','العسر'],'backweight');at(94,6,['إن','مع','العسر'],'climb');at(107,1,['أرءيت','الذى'],'unknown');at(110,2,['ورأيت'],'proofcome');at(109,1,['قل','يأيها'],'sayloud');at(113,1,['قل'],'recite');
window.PICERR4=err;
/* ---------- لا تتكرر لوحة: كل عودة للرسم تأخذ إطارًا وتركيبًا ولونًا جديدًا ---------- */
const WIN=[
 (g,x,y,r)=>archP(g,x,r*.94,y+r,y-r*.1,y-r*1.12),
 (g,x,y,r)=>g.arc(x,y,r*.98,0,TAU),
 (g,x,y,r)=>star(g,x,y,r*1.16,Math.PI/8,8,.82),
 (g,x,y,r)=>{for(let i=0;i<=8;i++){const A=Math.PI/8+i*TAU/8;g[i?'lineTo':'moveTo'](x+r*1.06*Math.cos(A),y+r*1.06*Math.sin(A));}},
 (g,x,y,r)=>domeP(g,x,y+r,r*.94,r*2.1),
 (g,x,y,r)=>{for(let i=0;i<=72;i++){const A=i*TAU/72,q=r*(.97+.07*Math.cos(A*12));g[i?'lineTo':'moveTo'](x+q*Math.cos(A),y+q*Math.sin(A));}},
 (g,x,y,r)=>{const q=r*.3,a=r*.98;g.moveTo(x-a+q,y-a);g.lineTo(x+a-q,y-a);g.quadraticCurveTo(x+a-q,y-a+q,x+a,y-a+q);g.lineTo(x+a,y+a-q);g.quadraticCurveTo(x+a-q,y+a-q,x+a-q,y+a);g.lineTo(x-a+q,y+a);g.quadraticCurveTo(x-a+q,y+a-q,x-a,y+a-q);g.lineTo(x-a,y-a+q);g.quadraticCurveTo(x-a+q,y-a+q,x-a+q,y-a);},
 (g,x,y,r)=>star(g,x,y,r*1.14,0,12,.88)];
const EDGE=[
 (g,o,c)=>{for(let i=0;i<14;i++){const L=i%2?.03:.97;gl(g,()=>star(g,o.X(L),o.Y((i>>1)/6),o.M*.045,o.t*.2+i),c,.7*P(o.t,i*.04,.6),1.5);}},
 (g,o,c)=>{for(let i=0;i<4;i++){const u=[.06,.17,.83,.94][i],l=o.R.h*[.2,.1,.1,.2][i];ln(g,o.X(u),o.R.y,o.X(u),o.R.y+l,c,.7,1.5);I(g,o,'lamp',u,l/o.R.h+.05,.13,i*.1);}},
 (g,o,c)=>{for(let j=0;j<2;j++)for(let i=0;i<=46;i++)dot(g,o.X(i/46),o.Y(j?.985:.015)+Math.sin(i*.55+o.t+j)*o.M*.012,1.8,c,.8);},
 (g,o,c)=>{for(let i=0;i<9;i++){const x=o.X((i+.5)/9),w=o.R.w/9*.46;gl(g,()=>archP(g,x,w,o.Y(1.01),o.Y(.95),o.Y(.87)),c,.55*P(o.t,i*.05,.6),1.4);}},
 (g,o,c)=>stars(g,o,80),
 (g,o,c)=>{const q=o.R.w/6;for(let i=0;i<=6;i++)for(let j=0;j<=Math.ceil(o.R.h/q);j++)gl(g,()=>star(g,o.R.x+i*q,o.R.y+j*q,q*.44,0),c,.16,1.2);},
 (g,o,c)=>rays(g,o,.5,.5,c,1.1,40,.35)];
const CP=[GO,TE,SA,SK,GN,PU,WH],BG=[[10,26,34],[16,56,60],[24,16,30],[74,48,40],[10,14,38],[34,46,108],[12,28,20],[36,76,48],[22,10,34],[70,40,86]];
const h=s=>{let a=7;for(const c of s)a=(a*31+c.charCodeAt(0))>>>0;return a;};
const NOM=/question|speech|hand|book|rahle|kaaba|ledger|scroll/;
const variant=(k,n)=>{const s=S[k],id=k+'~'+n,q=h(k)+n,wi=q%WIN.length,ei=(q+(q/8|0))%EDGE.length,c=CP[(q*3+(n>>3))%7],b=(q%5)*2;
 const mir=s.pic&&n%2===1&&!s.txt;const m=(a,z)=>a.map((v,i)=>Math.round(v*.45+z[i]*.55));
 S[id]={pic:1,fx:s.fx,base:k,c:[m(s.c[0],BG[b]),m(s.c[1],BG[b+1])],f:(g,R,t,L,w)=>{
  const M=Math.min(R.w*.92,R.h*.95),o={R,t,M,X:u=>R.x+R.w*u,Y:v=>R.y+R.h*v},x=o.X(.5),y=o.Y(.5),r=M*.42,W=WIN[wi];EDGE[ei](g,o,c);
  g.save();g.beginPath();W(g,x,y,r);g.clip();const l=g.createLinearGradient(0,y-r*1.2,0,y+r*1.2);l.addColorStop(0,rg(s.c[0],1));l.addColorStop(1,rg(s.c[1],1));g.fillStyle=l;g.fillRect(x-r*1.3,y-r*1.3,r*2.6,r*2.6);
  if(mir){g.translate(2*x,0);g.scale(-1,1);}const z=r*1.86,R2={x:x-z/2,y:y-z/2,w:z,h:z,u:(R.u||4)*z/M,fs:(R.fs||14)*.8};s.f(g,R2,t,null,'');g.restore();
  const a=P(t,.1,.9);gl(g,()=>W(g,x,y,r),c,.95*a,2.4);gl(g,()=>W(g,x,y,r*1.07),c,.5*a,1.4);}};return id;};
/* أسماء الله لا تُؤطَّر مكررة، بل يُكتب كل موضع بزخرفة أخرى */
cal('allah','اللَّه',4);S[ 'one'].cal='اللَّه';

const ALT={};`night|n|st|moon,.3,.3,.36,0,bob;tent,.66,.66,.42,.15
night|n|st|moon,.72,.24,.24,0,bob;palm,.26,.56,.5,.1,sway;camel,.68,.72,.32,.2
unknown|p|gl|question,.5,.4,.5,0,pulse;scroll,.5,.82,.3,.2
unknown|b|sm|door,.4,.5,.5,0;question,.78,.36,.3,.2,pulse
unknown|n|st|question,.28,.34,.3,0,pulse;magni,.62,.56,.44,.15,back
lamp|w|gl|candle,.5,.5,.58,0
lamp|n|st,be|shrine,.42,.54,.58,0;lamp,.84,.34,.26,.2,bob
lamp|b|gl|compass,.36,.4,.4,0,back;lamp,.7,.58,.4,.15,bob
earth|e|du|mountain,.3,.5,.4,0;palm,.74,.52,.46,.1,sway
earth|g|gr|hill,.5,.56,.6,0;tree,.8,.52,.3,.15,sway;sheep,.22,.76,.22,.2
earth|b|st,gx|globe,.5,.42,.36,0,spin
hell|r|fl|volcano,.5,.48,.62,0,shake
hell|r|fl,sm|chains,.24,.4,.32,0,sway;fire,.6,.46,.46,.1,pulse
hell|r|fl|log,.5,.44,.56,0,shake;fire,.5,.24,.28,.2,pulse
majesty|n|st,ra|star8,.5,.46,.6,0,spin
majesty|b|st|mountain,.5,.58,.64,0;sparkles,.5,.2,.26,.2,pulse
majesty|p|gx,st|sparkles,.5,.42,.2,0,pulse
remember|b|gl|book,.4,.6,.5,0;lamp,.76,.34,.34,.15,bob
remember|n|st|tasbih,.36,.5,.5,0,sway;book,.72,.64,.36,.15
remember|w|be|scroll,.5,.44,.52,0;brain,.78,.78,.24,.2,pulse
q|b|gl|person,.3,.62,.42,0,,sk;question,.68,.4,.44,.15,pulse
q|n|st|question,.24,.4,.28,0,pulse;question,.5,.5,.42,.1,pulse;question,.76,.4,.28,.2,pulse
know|b|be|book,.5,.66,.48,0;brain,.5,.28,.32,.15,pulse
know|w|gl|hourglass,.32,.5,.42,0;brain,.7,.48,.42,.15,pulse
heavens|n|gx,st|moon,.8,.2,.18,0,bob
heavens|b|st,sk|sun,.5,.42,.34,0,spin;bird,.24,.6,.2,.1;bird,.74,.66,.18,.15
liar|r|rr|scroll,.5,.46,.52,0;xmark,.5,.46,.36,.3,pulse
liar|k|sm|speech,.4,.42,.46,0,shake,em;mirror,.76,.62,.34,.15
liar|r||tongue,.36,.5,.36,0,talk;snake,.72,.52,.4,.15,sway
punish|r|fl|whip,.5,.42,.52,0,shake,em
punish|r|rr,sm|bolt,.32,.36,.42,0,shake;bolt,.7,.44,.42,.1,shake
people|b|gl|people,.5,.48,.66,0
people|e|du,ds|walkm,.24,.6,.34,0,,sa;walkm,.5,.54,.4,.1,,go;walkm,.76,.6,.34,.2,,sk
money|w|gl|coin,.3,.5,.36,0,spin;coin,.56,.36,.3,.1,spin;coin,.7,.64,.34,.2,spin
money|e|su|moneybag,.36,.56,.46,0;necklace,.74,.4,.34,.15,sway;gem,.72,.76,.24,.2,bob
stopit|k|rr|prohibit,.5,.46,.6,0,shake
stopit|r|rr|megaphone,.38,.46,.46,0,shake;xmark,.74,.44,.34,.2,pulse
garden|g|sk,gr|palm,.24,.46,.5,0,sway;fountain,.54,.6,.38,.15,pulse;grapes,.82,.4,.32,.2,sway
garden|g|wa,sk|palm,.18,.4,.44,0,sway;palm,.82,.4,.44,.1,sway;gate,.5,.4,.36,.15
garden|g|gr,su|tulip,.16,.64,.3,0,sway;apple,.42,.3,.24,.1,bob;tree,.6,.5,.5,.1,sway;butterfly,.86,.26,.2,.2,bob
tyrant|r|rr|whip,.32,.46,.42,0,shake,em;person,.7,.56,.46,.1,,gy
tyrant|e|fl|pyramid,.4,.5,.5,0,,em;crown,.78,.34,.28,.2,tilt
scales|w|ra|scale,.5,.4,.52,0,sway;ledger,.2,.8,.24,.2;ledger,.8,.8,.24,.25
scales|b|st|scale,.38,.5,.5,0;gem,.78,.36,.24,.15,bob;weight,.78,.7,.26,.2
look2|b|gl|person,.28,.6,.42,0,,sk;eye,.7,.42,.38,.15,blink
look2|n|st|eye,.3,.44,.36,0,blink;eye,.7,.44,.36,.05,blink;sparkles,.5,.76,.22,.2,pulse
eyes|p|gl|eye,.5,.44,.56,0,blink
eyes|b|ra|eye,.36,.5,.42,0,blink;globe,.74,.5,.34,.15,spin
deny|r|sm|scroll,.42,.46,.5,0,,gy;fire,.7,.62,.34,.2,pulse
deny|k||person,.3,.6,.42,0,,gy;book,.72,.6,.36,.1;xmark,.72,.34,.24,.25,pulse
face0|b|st|mihrab,.5,.48,.7,0
face0|g|gl|turbah,.5,.44,.34,0,pulse;kneel,.5,.78,.38,.15
face0|n|st,be|shrine,.5,.48,.66,0
burn|r|fl|fire,.3,.46,.4,0,pulse;fire,.7,.46,.4,.1,pulse
burn|r|fl,sm|person,.5,.5,.42,0,shake,em
gifts|w|ra|gift,.5,.5,.5,0,bob;fish,.18,.3,.22,.15;bread,.82,.3,.22,.2
gifts|g|gr,sk|cow,.3,.6,.38,0;wheat,.72,.54,.4,.1,sway;drop,.52,.24,.2,.2,bob
mount|k|st|mountain,.5,.5,.66,0
mount|e|du|hill,.3,.54,.42,0;mountain,.68,.48,.52,.1
daylight|b|sk,ra|sun,.5,.42,.46,0,spin;bird,.22,.66,.2,.15
daylight|w|gr|sun,.76,.24,.32,0,spin;tulip,.26,.64,.32,.1,sway;tulip,.52,.66,.28,.15,sway
work|e|du|plow,.4,.56,.46,0,walkl;wheat,.76,.52,.36,.15,sway
work|b||hammer,.32,.42,.4,0,hit;wrench,.7,.5,.4,.15,sway
ledger|b|be|ledger,.36,.52,.48,0;quill,.74,.48,.42,.15,sway
ledger|n|st,gl|scroll,.5,.42,.48,0;scale,.5,.8,.28,.2
fork|n|st|compass,.5,.4,.48,0,back;feet,.5,.82,.24,.2
fork|p|gl|door,.28,.5,.42,0,,go;door,.72,.5,.42,.1,,gy
command|n|st,ri|scroll,.5,.48,.56,0,pulse
command|w|be|seal,.5,.62,.36,0,pulse;scroll,.5,.32,.4,.1
turnaway|k|sm|feet,.3,.6,.36,0,left;book,.72,.52,.4,.1
turnaway|r||person,.3,.56,.46,0,left,gy;ear,.72,.44,.3,.1;xmark,.72,.44,.24,.25,pulse
say|w|gl|megaphone,.5,.46,.54,0,shake
say|b|ri|person,.3,.6,.42,0,,go;speech,.68,.36,.38,.15,talk,go
look|p|gl|eye,.32,.46,.38,0,blink;magni,.7,.52,.42,.15,back
look|n|st|magni,.5,.46,.56,0,back
fam|w|gl|house,.5,.4,.52,0;family,.5,.8,.34,.15
fam|b|gl|parent,.32,.52,.44,0;person,.72,.52,.42,.1,,sk
dawn|n|st|sun,.5,.62,.4,0,rise;cloud,.22,.3,.3,.1;cloud,.8,.34,.28,.15
dawn|w|wa|sun,.5,.5,.42,0,rise;bird,.24,.24,.18,.2;bird,.76,.2,.16,.25
better|w|be|gem,.5,.42,.46,0,pulse;coin,.24,.8,.2,.2;coin,.76,.8,.2,.25
better|g|gl|check,.68,.4,.34,0,pulse;gate,.34,.52,.46,.1
evil|r|sm|web,.5,.46,.56,0,sway,gy;snake,.5,.62,.34,.2,sway
evil|k|fl|cactus,.32,.5,.42,0;fire,.7,.52,.4,.15,pulse
form|p|gl|fetus,.5,.44,.52,0,pulse;drop,.18,.74,.18,.15
form|b|gl|dna,.32,.48,.48,0,spin;person,.7,.52,.46,.15,,sk
sprout|g|rn|seedling,.5,.56,.6,0,grow
sprout|e|du|herb,.28,.58,.38,0,sway;seedling,.54,.62,.34,.1,grow;wheat,.8,.54,.4,.2,sway
signs|b|gx,st|moon,.8,.72,.22,0,bob
signs|w|be|book,.5,.62,.5,0;sun,.24,.26,.24,.1,spin;moon,.76,.26,.22,.15,bob
truth|b|be|book,.42,.56,.5,0;check,.8,.34,.26,.2,pulse
truth|w|gl|scale,.5,.44,.54,0;check,.5,.82,.22,.2,pulse
deeds|b|gl|ledger,.5,.48,.58,0;check,.24,.24,.22,.15,pulse;xmark,.78,.24,.2,.2,pulse
deeds|n|st|scroll,.34,.5,.46,0;scale,.72,.48,.42,.1
food|e|gl|plate,.5,.46,.56,0;bread,.5,.82,.22,.2
food|g|gr|wheat,.24,.54,.4,0,sway;basket,.58,.62,.42,.1;grapes,.84,.3,.24,.2
book|n|st,be|rahle,.5,.54,.62,0
book|w|ra|book,.5,.42,.48,0,pulse;lamp,.5,.8,.26,.2
urge|w|gl|person,.24,.6,.36,0,,go;bread,.72,.5,.36,.15,bob
urge|b||megaphone,.32,.42,.42,0,shake;bowl,.72,.62,.38,.15
raised|b|st,ra|cloud,.5,.3,.5,0,rise;star,.2,.64,.2,.1,pulse;star,.5,.72,.2,.15,pulse;star,.8,.64,.2,.2,pulse
refuge|r|fl|cave,.5,.48,.6,0
refuge|g|gr,sk|hut,.5,.52,.56,0;palm,.84,.44,.4,.15,sway
pen|n|st,be|quill,.5,.46,.6,0,sway
pen|b|gl|quill,.32,.44,.44,0,sway;scroll,.7,.56,.44,.1
returnto|w|be|gate,.5,.42,.5,0;feet,.5,.84,.26,.2,rise
returnto|b|st,ri|retarrow,.5,.46,.52,0,back,sk
sinner|r|fl|person,.4,.5,.46,0,shake,gy;chains,.76,.46,.36,.15
sinner|k|sm|person,.5,.62,.44,0,,gy;rock,.5,.26,.36,.2,shake
graves|e|du|tomb,.5,.5,.6,0
graves|n|st,sm|tomb,.28,.56,.4,0;tree,.74,.46,.46,.1,sway
loss|k|ds|moneybag,.36,.5,.4,0,fall;hourglass,.72,.46,.4,.1
risen|n|be,st|tomb,.5,.76,.36,0,shake;walkm,.5,.4,.36,.2,rise,wh
wealth|w|ra|necklace,.3,.42,.4,0,sway;moneybag,.7,.56,.42,.1
scrolls|b|be|scroll,.32,.5,.44,0;scroll,.68,.5,.44,.1
goodlife|g|gr,su|pillow,.22,.7,.26,0;fountain,.5,.5,.44,.1,pulse;apple,.8,.62,.24,.2
think|n|st|person,.34,.62,.44,0,,sk;question,.7,.34,.36,.15,pulse
coverdark|n|st,sm|cloud,.34,.42,.5,0;moon,.7,.32,.32,.1,fadeo
coverlamp|k|sm|candle,.5,.46,.54,0,fadeo
do|b||gear,.32,.46,.4,0,spinf;person,.7,.56,.42,.1,,sk
kaaba|n|st,be|kaaba,.5,.5,.6,0
kaaba|g|gl|kaaba,.34,.5,.44,0;shrine,.76,.46,.4,.15
reward|g|ra|gate,.5,.44,.54,0;gift,.5,.82,.24,.2
akhira|n|st,ra|gate,.36,.5,.5,0;fire,.78,.54,.34,.15,pulse
useful|b|be|book,.5,.64,.44,0;seedling,.5,.28,.32,.15,grow
punish|r|fl|trap,.5,.5,.5,0,shake,em`.split('\n').forEach(L=>{const i=L.indexOf('|'),k=L.slice(0,i),A=ALT[k]||(ALT[k]=[]),id=k+'_'+(A.length+1);if(!S[k])err.push('ALT '+k);L.split('|')[2+1].split(';').forEach(x=>ICONS[x.split(',')[0]]||err.push(id+' '+x));DSL(id+L.slice(i));A.push(id);});
const used={},nb={},go=(sid,a,v)=>{let last=null,id=null;for(let j=0;j<a.length;j++){const k=a[j];if(!k)continue;if(k===last){a[j]=id;continue;}last=k;let k0=k;const m0=nb[k]=(nb[k]||0)+1;if(ALT[k]){const A=[k,...ALT[k]];k0=A[(m0-1)%A.length];}const n=used[k0]=(used[k0]||0)+1;id=k0;if(n>1){id=k0+'~'+n;if(!S[id]){if(S[k0].cal){cal(id,S[k0].cal,cn+n);S[id].base=k0;}else variant(k0,n);}}a[j]=id;}};
const txt=new Set('bism lillah talk sleep q unknown think whysign crossroads righthand leftside absent crossman rain moon'.split(' '));txt.forEach(k=>S[k]&&(S[k].txt=1));
SURAHS.forEach(s=>{if(WMAP[s.id])WMAP[s.id].forEach(a=>go(s.id,a));});
window.PICUSE=used;
})();
