/* لوحات إضافية لمعاني الكلمات، ثم خريطة صورة كل كلمة في الفاتحة وجزء عمّ */
'use strict';
(()=>{
const {S,D,I,TAU,rays,dunes,stars,dust,rainf,grass,flames,beam,water,sky,haze,orb,dot,ln,gl,P,Q,hs,rg,mix,GO,WH,EM,herd}=PX;
const BG={n:[[6,8,30],[34,34,92]],e:[[18,14,22],[92,62,42]],g:[[8,24,26],[30,84,54]],r:[[24,8,12],[108,34,24]],p:[[18,10,34],[76,44,88]],b:[[6,16,38],[26,66,112]],w:[[24,18,30],[118,82,40]],k:[[10,10,18],[46,42,60]]};
const TN={go:GO,wh:[230,234,250],rd:[255,90,70],gn:[130,235,150],sk:[130,190,255],pu:[190,150,255],em:[255,140,70],gy:[130,130,165],sa:[255,200,130]};
const M={bob:o=>({dy:Math.sin(o.t*1.4)*o.M*.014}),sway:(o,i)=>({rot:Math.sin(o.t*1.3+i)*.07}),shake:o=>({dx:Math.sin(o.t*31)*o.M*.009,rot:Math.sin(o.t*24)*.03}),pulse:(o,i)=>({scale:1+.06*Math.sin(o.t*3.2+i)}),spin:(o,i)=>({rot:o.t*(i%2?-.5:.5)}),spinf:o=>({rot:o.t*2}),
 rise:o=>({dy:-o.R.h*.30*Q(o.t,.4,2.6)}),fall:o=>({dy:o.R.h*.34*Q(o.t,.5,1.3),rot:.7*Q(o.t,.5,1.3)}),grow:o=>({scale:.35+.65*Q(o.t,.2,1.8)}),shrink:o=>({scale:1-.55*Q(o.t,.8,2)}),fadeo:o=>({a:1-.82*Q(o.t,.8,1.8)}),
 left:o=>({dx:-o.M*.2*Q(o.t,.3,2.4)}),right:o=>({dx:o.M*.2*Q(o.t,.3,2.4)}),walkl:o=>({dx:-o.M*.05*o.t,dy:-Math.abs(Math.sin(o.t*5))*o.M*.014}),hit:o=>({rot:-.7+.8*Math.pow(Math.abs(Math.sin(o.t*2.6)),3)}),tilt:o=>({rot:-1.1*Q(o.t,.5,1.2)}),blink:o=>({sy:Math.sin(o.t*1.4)>.96?.12:1}),talk:o=>({sy:.86+.14*Math.abs(Math.sin(o.t*6))}),flip:()=>({flip:1}),
 orbit:(o,i)=>{const a=o.t*.45+i*1.26;return{dx:Math.cos(a)*o.M*.33,dy:Math.sin(a)*o.M*.20};},back:o=>({dx:Math.sin(Math.min(o.t*1.3,3.6))*o.M*.18})};
const rings=(g,o,c,v=.45)=>{for(let i=0;i<5;i++){const k=(i/5+o.t*.32)%1;g.strokeStyle=rg(c,(1-k)*.75);g.lineWidth=2.4;g.beginPath();g.arc(o.X(.5),o.Y(v),o.M*(.16+.5*k),0,TAU);g.stroke();}};
const sparksUp=(g,o,c=GO)=>{for(let i=0;i<30;i++){const f=(hs(i)+o.t*.2)%1;dot(g,o.X(.5+(hs(i+3)-.5)*.9),o.Y(1-f),1.3+hs(i)*1.6,c,Math.sin(f*Math.PI)*.9);}};
const ENV={gx:(g,o)=>{const cx=o.X(.5),cy=o.Y(.42);haze(g,cx,cy,o.M*.42,[150,150,255],.5);for(let i=0;i<230;i++){const f=i/230,a=f*9+(i%2)*Math.PI+o.t*.12+hs(i)*.5,r=o.M*(.03+.42*f);dot(g,cx+Math.cos(a)*r,cy+Math.sin(a)*r*.46,.9+hs(i+9)*1.9,i%3?[205,215,255]:GO,(1-f*.6)*P(o.t,f*.5,.7));}orb(g,cx,cy,o.M*.08,WH,.9);},st:(g,o)=>stars(g,o,90),ra:(g,o)=>rays(g,o,.5,.45,GO,.95,34,.42),du:(g,o)=>dunes(g,o,TN.sa,.78,4,.03),gr:(g,o)=>{dunes(g,o,TN.gn,.76,4,.03);grass(g,o,.97,60);},ds:(g,o)=>dust(g,o,.7,60,TN.sa,.6,.2),rn:(g,o)=>rainf(g,o,.1,60),gl:(g,o)=>haze(g,o.X(.5),o.Y(.46),o.M*.6,GO,.5*P(o.t,0,.8)),fl:(g,o)=>flames(g,o,.36,42,.85),wa:(g,o)=>water(g,o,.68,6),be:(g,o)=>beam(g,o,.5,GO,.22,.9),ri:(g,o)=>rings(g,o,GO),rr:(g,o)=>rings(g,o,TN.rd),su:(g,o)=>sparksUp(g,o),sk:(g,o)=>sky(g,o),sm:(g,o)=>{for(let i=0;i<20;i++)haze(g,o.X((hs(i)+o.t*.03)%1.2-.1),o.Y(.2+.65*hs(i+4)),o.M*.22,[84,78,96],.6*P(o.t,.1,.8));}};
/* مفتاح|خلفية|بيئة|شكل,س,ص,حجم,تأخير,حركة,لون ; ... */
`q|p|ri|question,.5,.44,.5,0,pulse
know|b|gl,su|brain,.5,.5,.44,0,pulse;lamp,.2,.3,.22,.2,bob,go;sparkles,.8,.28,.2,.3,pulse
differ|p||person,.2,.7,.36,0,,sk;person,.8,.7,.36,.05,,em;speech,.3,.32,.34,.2,bob,sk;speech,.72,.32,.34,.35,bob,em
flatland|g|sk,gr|tree,.2,.6,.34,.1,sway;house,.7,.64,.32,.2;sheep,.46,.8,.2,.35,bob
pegs|e|du|tent,.5,.44,.6,0;tent,.16,.56,.3,.15;tent,.84,.56,.3,.2
create|b|st,gl|globe,.5,.5,.32,0,spin;seedling,.5,.5,.18,.2,orbit;bird,.5,.5,.18,.25,orbit;fish,.5,.5,.16,.3,orbit;sun,.5,.5,.2,.35,orbit;moon,.5,.5,.16,.4,orbit
robe|n|st|robe,.5,.52,.66,0,sway,pu;moon,.82,.16,.22,.2
work|w|ra|wheat,.22,.56,.42,0,sway,go;pick,.54,.46,.42,.15,hit;bread,.8,.66,.32,.3;basket,.5,.84,.26,.4
build|e|du|bricks,.36,.64,.42,0;bricks,.68,.64,.42,.15;bricks,.52,.40,.42,.3;hammer,.82,.24,.3,.4,hit
strong|w|ra|shield,.5,.46,.6,0,pulse;muscle,.2,.74,.28,.25;muscle,.8,.74,.28,.3,flip
pour|b|wa|amphora,.36,.3,.46,0,tilt;drop,.62,.4,.12,.7,fall;drop,.68,.44,.1,.8,fall;drop,.58,.42,.1,.9,fall
plants|g|gr|tulip,.2,.62,.3,0,sway;seedling,.42,.66,.28,.1,sway;herb,.62,.6,.34,.15,sway;tulip,.82,.62,.3,.2,sway;sun,.8,.16,.22,.3,spin
forest|g|sk,gr|tree,.14,.5,.44,0,sway;tree,.38,.44,.5,.08,sway;tree,.64,.46,.5,.12,sway;tree,.88,.5,.44,.16,sway;palm,.5,.62,.4,.25,sway
day|b|gl|calendar,.5,.46,.6,0,bob;sun,.82,.2,.24,.3,spin
march|e|du,ds|person,.16,.62,.3,0,walkl,sk;person,.36,.66,.32,.05,walkl,go;person,.58,.62,.3,.1,walkl,pu;person,.78,.66,.32,.15,walkl,gn;person,.98,.62,.3,.2,walkl,sk
opendoor|w|ra|gate,.5,.5,.7,0,,go
mirage|e|du,ds|oasis,.5,.5,.46,0,fadeo,sk;sun,.8,.16,.26,0,spin
lurk|r|sm|trap,.5,.64,.5,0,pulse,em;eye,.34,.28,.26,.2,blink;eye,.66,.28,.26,.25,blink
tyrant|r|fl|crown,.5,.34,.46,0,pulse;whip,.5,.68,.44,.2,sway,em
refuge|e|gl|house,.5,.48,.56,0;retarrow,.5,.84,.24,.4,back,go
ages|p|st|hourglass,.5,.46,.5,0,sway;calendar,.18,.6,.28,.2,bob;calendar,.82,.6,.28,.3,bob
taste|k||tongue,.5,.62,.36,0,talk;cup,.5,.3,.36,.2,tilt,sk
cold|b|st|snow,.5,.4,.5,0,spin;ice,.26,.72,.3,.15,bob;ice,.74,.72,.3,.25,bob
drinkw|b|wa|flask,.5,.4,.48,0,sway,sk;drop,.2,.4,.18,.2,bob;drop,.8,.4,.18,.3,bob
boil|r|fl|pot,.5,.46,.48,0,shake;thermo,.84,.4,.4,.2,shake
filth|r|sm|drop,.3,.3,.24,0,fall;drop,.5,.24,.28,.1,fall;drop,.7,.32,.22,.2,fall;bucket,.5,.8,.3,0,,gy
reward|w|ra,su|trophy,.5,.46,.6,0,pulse
hope|n|st|person,.34,.7,.42,0,,sk;gstar,.68,.28,.34,.3,pulse
deny|r||book,.5,.48,.56,0;xmark,.5,.48,.42,.5,pulse
signs|n|st|sun,.22,.28,.28,0,spin;moon,.76,.26,.26,.1,bob;globe,.5,.5,.32,.2,spin;seedling,.22,.78,.26,.3,sway;mountain,.78,.76,.32,.35
taqwa|b|gl|shield,.5,.46,.66,0;heart,.5,.44,.3,.4,pulse
gems|p|su|gem,.5,.4,.44,0,pulse;necklace,.5,.74,.5,.2,sway,go;gem,.17,.34,.2,.3,bob;gem,.83,.34,.2,.35,bob
hear|p|ri|ear,.5,.46,.54,0,pulse
quiet|n|st|ear,.36,.46,.44,0;muted,.72,.48,.36,.3,pulse
between|b|sk|cloud,.3,.3,.4,0,bob;bird,.62,.42,.28,.1,left;globe,.5,.92,.6,0,spin
owns|w|gl|key,.5,.44,.54,0,sway;lock,.5,.8,.26,.3
speak|p||person,.28,.66,.46,0,,go;speech,.66,.34,.46,.2,pulse,sk
permit|w|be|key,.36,.46,.42,0,sway;check,.7,.48,.34,.4,pulse
truth|b|ra|check,.5,.46,.5,0,pulse
take|w|gl|hand,.32,.62,.44,0,right,go;book,.72,.4,.34,.2,bob
warn|r|rr|megaphone,.5,.44,.54,0,shake;bell,.2,.8,.24,.3,sway;bell,.8,.8,.24,.35,sway
near|w|ri|clock,.5,.46,.54,0,shake
look|b||magni,.42,.44,.6,0,sway;eye,.40,.40,.24,.3,blink
deeds|w|gl|open,.5,.72,.5,0;ledger,.5,.36,.44,.25,bob
soil|e|du,ds|rock,.3,.66,.26,0;rock,.62,.7,.3,.1;hand,.5,.34,.4,.2,shrink,sa
pull|k||hook0,.5,.2,.1;rope,.5,.42,.6,0,rise,sa;hand,.5,.8,.34,.1,rise,go
deep|b||wave,.5,.32,.54,0,sway;bubble0,.5,.5,.1;fish,.26,.72,.2,.2,left;fish,.78,.6,.16,.3,left
untie|p|gl|knot,.5,.44,.54,0,shrink,pu;sparkles,.5,.44,.4,1,pulse
swim|n|st|planet,.8,.24,.28,0,left;planet,.9,.54,.22,.1,left;comet,.7,.76,.3,.2,left;fullmoon,.95,.4,.18,.3,left
race|w|ds|run,.72,.4,.3,0,left,go;run,.9,.62,.34,.1,left,sk;run,.62,.8,.28,.2,left,pu
order|b|gl|gear,.36,.42,.46,0,spin;gear,.68,.62,.36,.1,spin;gear,.66,.24,.24,.2,spin
humble|k|sm|eye,.5,.44,.46,0,shrink;drop,.42,.62,.14,.6,fall;drop,.6,.62,.14,.9,fall
goback|e|du|retarrow,.5,.34,.42,0,back,go;tomb,.5,.72,.4,.2,,wh
pit|k|ds|well,.5,.52,.6,0,,sa
loss|r||moneybag,.5,.3,.36,0,shrink,go;coin,.34,.4,.14,.3,fall;coin,.5,.44,.14,.5,fall;coin,.66,.4,.14,.7,fall;brokenpot,.5,.84,.3,.2,,em
shout|r|rr|megaphone,.5,.46,.6,0,shake
come|e|du|walkm,.72,.54,.54,0,walkl,go
story|w|gl|scroll,.5,.44,.6,0,bob;quill,.82,.74,.26,.3,sway,go
pure|b|be,su|heart,.5,.52,.44,0,pulse;drop,.24,.36,.2,.2,bob;drop,.76,.36,.2,.3,bob;sparkles,.5,.2,.22,.4,pulse
disobey|r||hand,.36,.52,.5,0,,em;prohibit,.68,.44,.38,.3,pulse
turnaway|k|du|person,.28,.58,.42,0,left,gy;lamp,.74,.46,.34,.1,,go
hurry|e|du,ds|run,.7,.54,.58,0,walkl,go
punish|r|fl|chains,.5,.4,.54,0,shake;bolt,.8,.24,.28,.3
akhira|w|ra,su|gate,.5,.52,.54,0,,go;palm,.16,.62,.34,.2,sway;palm,.84,.62,.34,.25,sway
dunya|w||globe,.5,.42,.42,0,spin;coin,.2,.7,.2,.2,bob;house,.5,.82,.28,.25;gem,.8,.7,.2,.3,bob
lesson|b|gl|book,.5,.68,.48,0;brain,.5,.30,.34,.25,pulse
raised|n|st,su|cloud,.5,.62,.44,0,rise;star,.24,.6,.2,.1,rise;star,.76,.6,.2,.15,rise;moon,.5,.5,.22,.2,rise
perfect|b|gl|person,.5,.5,.5,0,,go;puzzle,.2,.34,.24,.2,sway;gear,.8,.34,.24,.25,spin;compass,.8,.74,.22,.35,sway
pasture|g|sk,gr|sheep,.3,.62,.34,0,bob;goat,.7,.62,.34,.1,bob;herb,.5,.82,.26,.25,sway
remember|p|su|person,.32,.68,.44,0,,go;brain,.66,.32,.36,.25,pulse
life|g|ra|heart,.5,.40,.36,0,pulse;seedling,.5,.76,.36,.2,grow
soul|n|st,gl|person,.5,.52,.6,0,,sk;heart,.5,.66,.18,.4,pulse
stopit|r||hand,.5,.48,.62,0,pulse,em
desire|r|fl|heart,.5,.42,.5,0,shake;coin,.2,.4,.2,.2,orbit;gem,.8,.4,.2,.25,orbit
finish|w|ri|hourglass,.4,.46,.46,0;target,.72,.62,.34,.25,pulse
stay|n|st,du|tent,.5,.52,.56,0;clock,.82,.24,.22,.3,sway
noble|w|ra|gem,.5,.44,.46,0,pulse;crown,.5,.2,.24,.3,bob
woe|r|rr|bheart,.5,.46,.54,0,shake
measure|b||puzzle,.36,.42,.4,0,sway;compass,.68,.58,.4,.2,spin
easyway|g|sk,gr|gate,.5,.44,.46,0,,go;feet,.5,.84,.2,.4,rise,go
death|k|sm|candle,.5,.46,.6,0,fadeo
command|w|ri|scroll,.38,.5,.46,0;megaphone,.74,.4,.34,.2,shake
crackland|e|ds|crack,.5,.56,.8,0,grow,em
deafen|r|rr|ear,.5,.46,.56,0,shake
brothers|b|gl|person,.34,.56,.46,0,,sk;person,.66,.56,.46,.1,,gn
mother|p|gl|parent,.5,.5,.6,0,pulse
fam|w|gl|family,.5,.5,.66,0
busy|k||person,.5,.62,.5,0,,go;question,.2,.3,.22,.2,bob;clock,.8,.3,.24,.3,shake;ledger,.5,.2,.22,.35,bob
joy|w|ra,su|person,.5,.6,.46,0,bob,go;tulip,.2,.7,.26,.2,sway;tulip,.8,.7,.26,.25,sway;sparkles,.5,.24,.26,.3,pulse
sinner|k|sm|person,.5,.5,.5,0,,gy;cuffs,.5,.82,.34,.3,sway,em
wander|e|du|camel,.7,.54,.54,0,left;camel,.24,.66,.3,.1,right
sin|k|sm|person,.5,.70,.42,0,,gy;rock,.5,.34,.42,.2,shake
oath|n|st|hand,.5,.54,.54,0,pulse,go;gstar,.5,.16,.24,.3,pulse
majesty|n|st|
trust|b|gl|shield,.4,.46,.5,0;key,.68,.6,.36,.25,sway
unseen|n|st,sm|gstar,.5,.42,.36,0,fadeo;cloud,.36,.44,.46,.5,right;cloud,.68,.5,.42,.6,left
meteor|r|st|meteor,.5,.46,.6,0,fall,em
worlds|n|st|globe,.5,.48,.36,0,spin;planet,.5,.48,.24,.1,orbit;fullmoon,.5,.48,.16,.15,orbit;comet,.5,.48,.2,.2,orbit;planet,.5,.48,.16,.25,orbit
tempt|r|sm|gem,.3,.36,.28,0,orbit;coin,.6,.36,.26,.1,orbit;crown,.5,.62,.3,.2,orbit;person,.5,.76,.36,0,,gy
form|b|gl|fetus,.36,.46,.44,0,grow,sa;retarrow,.6,.5,.16,.4,,go;person,.8,.54,.36,.7,grow,go
guard|n|st,gl|shield,.5,.46,.56,0;eye,.5,.42,.26,.4,blink
serve|w|gl|person,.3,.64,.4,0,,go;gift,.68,.5,.4,.25,bob
absent|k|sm|person,.5,.5,.46,0,fadeo,wh;question,.5,.46,.3,1.2,pulse
nothing|k||open,.5,.6,.6,0,,gy;xmark,.5,.28,.24,.5,pulse
measurebuy|e|du|basket,.32,.62,.4,0;rice,.32,.42,.3,.15,sway;coin,.7,.44,.24,.3,bob;moneybag,.7,.7,.32,.2,,go
short|r||scale,.5,.44,.62,0,sway;coin,.3,.76,.16,.5,fall
think|p||brain,.5,.42,.46,0,pulse;question,.8,.3,.22,.3,bob;question,.2,.3,.22,.4,bob
prison|k|sm|lock,.5,.48,.34,.1;cuffs,.5,.80,.36,.3,,gy;chains,.16,.46,.36,.2;chains,.84,.46,.36,.25
stampbook|w|gl|scroll,.5,.44,.54,0;seal,.68,.66,.3,.5,pulse,rd
aggress|r|rr|swords,.5,.46,.6,0,shake
recite|b|be,su|book,.5,.6,.6,0,bob;speech,.8,.26,.26,.3,pulse,go
oldtales|e|sm|scroll,.4,.46,.46,0,,gy;ruins,.72,.62,.42,.2,,sa
earn|k||pick,.34,.42,.4,0,hit;moneybag,.68,.6,.4,.2,,go
curtain|k|sm|doors,.5,.46,.66,0,,gy
burn|r|fl|fire,.5,.44,.6,0,pulse
witness|b|gl|eye,.32,.4,.32,0,blink;eye,.68,.4,.32,.05,blink;ledger,.5,.78,.34,.25
closeup|w|ra|ladder,.5,.56,.62,0,rise,go;gstar,.5,.16,.22,.3,pulse
wine|p|gl|teapot0,.2,.2,.1;amphora,.36,.48,.52,0;cup,.72,.62,.36,.2,,go
sealed|p|gl|amphora,.5,.52,.6,0;seal,.5,.24,.26,.4,pulse,rd
perfume|p|su|flask,.5,.54,.5,0,sway,pu;sparkles,.3,.24,.2,.2,rise;sparkles,.7,.24,.2,.3,rise
compete|w|ra,ds|run,.76,.6,.34,0,left,go;run,.92,.76,.34,.1,left,sk;trophy,.2,.36,.34,.2,pulse
drinkp|b|gl|drinking,.5,.5,.6,0,,sk
believe|w|ra|heart,.5,.44,.5,0,pulse;kaaba,.5,.82,.24,.3
laughat|r||lips,.5,.38,.44,0,talk;person,.22,.76,.3,.1,shake,em;person,.78,.76,.3,.15,shake,em
wink|r||eye,.32,.42,.36,0,blink;eye,.68,.42,.36,.1;person,.5,.82,.26,.2,,sk
pass|e|du|person,.8,.56,.42,0,walkl,em;person,.98,.6,.38,.1,walkl,em;person,.2,.62,.34,0,,sk
sent|w|be|envelope,.5,.46,.5,0,bob
do|e|du|pick,.3,.46,.38,0,hit;hammer,.7,.46,.38,.2,hit;plow,.5,.8,.4,.3,,sa
obeysky|n|st,su|gstar,.5,.3,.3,0,pulse;kneel,.5,.7,.46,.2,,go
stretch|e|ds|globe,.5,.36,.4,0,shrink;hill,.2,.74,.3,.3,fadeo;hill,.8,.74,.3,.35,fadeo
throwout|e|ds|crack,.5,.76,.56,0,,em;tomb,.24,.52,.24,.2,rise,wh;bone,.52,.56,.2,.3,rise;gem,.78,.52,.18,.35,rise
toil|e|du|climber,.5,.46,.7,0,,sa;boulder,.8,.24,.26,.3,sway,gy
meet|w|ra|person,.5,.62,.44,0,rise,go;gate,.5,.3,.36,.1,,go
righthand|w|ra|hand,.5,.58,.5,0,,go;ledger,.5,.26,.34,.3,bob
behindback|k|sm|person,.42,.5,.5,0,,gy;ledger,.76,.56,.32,.3,left,rd
sorrow|k|rn|person,.5,.6,.46,0,,gy;bheart,.5,.26,.28,.3,shake
gatherN|n|st|bird,.7,.24,.24,0,left;sheep,.74,.6,.24,.1,left;hut,.24,.66,.34,0;people0,.1,.1,.1;moon,.5,.14,.2,.2
stages|b|st|ladder,.5,.5,.76,0,,go;fetus,.2,.82,.2,.2,,sa;person,.5,.56,.24,.4,,sk;tomb,.8,.28,.2,.6,,wh
hidden|k|sm|heart,.5,.5,.46,0,,gy;lock,.5,.52,.24,.4
gladnews|w|ra|envelope,.5,.5,.44,0,bob;sparkles,.2,.3,.22,.2,pulse;sparkles,.8,.3,.22,.3,pulse
gooddeed|g|ra,su|seedling,.5,.62,.36,0,grow;open,.5,.88,.44,.1;heart,.5,.26,.24,.4,pulse
endless|w|ra|fountain,.5,.5,.56,0,pulse
castleS|n|st|gate,.24,.62,.36,0,,go;gate,.5,.5,.5,.1,,go;gate,.76,.62,.36,.2,,go
promise|w|gl|shake,.5,.48,.56,0,bob;calendar,.82,.24,.22,.3
fuel|r|fl|log,.5,.52,.6,0,,em
sitting|r|fl|person,.2,.42,.32,0,,gy;person,.4,.38,.32,.05,,gy;person,.6,.38,.32,.1,,gy;person,.8,.42,.32,.15,,gy
hate|r|rr|bheart,.5,.42,.4,0,shake;swords,.5,.78,.34,.2,,em
praise|w|ra,su|dua,.5,.62,.52,0;gstar,.5,.2,.26,.3,pulse
reign|n|st,ra|globe,.5,.66,.44,0,spin;crown,.5,.26,.36,.3,bob
persecute|r|fl|whip,.62,.4,.44,0,hit,em;person,.3,.62,.36,0,shake,sk
repent|b|be,su|dua,.5,.6,.5,0;drop,.38,.3,.12,.3,fall;heart,.5,.24,.2,.5,pulse
grip|r|rr|hand,.5,.46,.58,0,shrink,em;collision,.5,.46,.4,1,pulse
cycle|g|gr|seeds,.2,.56,.26,0;seedling,.46,.54,.3,.3,grow;tree,.76,.46,.42,.6,grow
forgive|b|be|dove,.5,.44,.46,0,bob;breakchain,.5,.8,.4,.3,,wh
love|p|ra|heart,.5,.46,.44,0,pulse;tulip,.2,.72,.24,.2,sway;tulip,.8,.72,.24,.25,sway
armyS|e|du,ds|helmet,.24,.52,.36,0,left,sa;helmet,.52,.46,.42,.1,left,sa;helmet,.82,.52,.36,.2,left,sa;swords,.5,.82,.28,.3
encircle|k||person,.5,.5,.36,0,,gy;bricks,.18,.34,.3,.1;bricks,.82,.34,.3,.15;bricks,.18,.72,.3,.2;bricks,.82,.72,.3,.25
tablet|w|ra|bricks0,.1,.1,.1;scroll,.5,.44,.46,0,bob;shield,.5,.46,.74,.3,,go
knock|n|st,ri|door,.5,.5,.6,0,shake;gstar,.82,.18,.22,.2,pulse
gush|b|wa|fountain,.5,.44,.6,0,pulse
bodyribs|k|gl|ribs,.62,.46,.5,0,pulse,wh;backp,.26,.5,.44,.15,,sa
helper|k||person,.3,.62,.42,0,,gy;hand,.72,.5,.4,.3,fadeo,go
serious|b|gl|scale,.36,.46,.46,0;book,.74,.52,.38,.2
joke|k||speech,.5,.42,.46,0,shake,pu;xmark,.5,.42,.32,.5,pulse
plot|k|sm|web,.5,.44,.74,0,,pu;trap,.5,.8,.3,.3,,em
wait|p||hourglass,.36,.48,.5,0,sway;clock,.7,.5,.38,.2
glorify|n|st,su|dua,.5,.66,.48,0;gstar,.5,.24,.34,.2,pulse;star,.2,.34,.16,.3,pulse;star,.8,.34,.16,.35,pulse
rust2|k|ds|herb,.3,.58,.4,0,shrink,gy;fallen,.64,.5,.4,.2,fall
forget|k||brain,.5,.46,.5,0,fadeo
loudq|p|ri|megaphone,.34,.44,.42,0,shake;muted,.74,.52,.32,.3
useful|g|ra|key,.3,.44,.34,0,sway;bread,.68,.4,.34,.15;lamp,.5,.76,.34,.25,,go
wretch|k|rn|person,.5,.54,.56,0,shrink,gy
nodie|r|fl|person,.34,.46,.36,0,shake,gy;hourglass,.7,.46,.36,.2,spin
better|w|ra|scale,.5,.5,.6,0,sway;gem,.3,.26,.2,.3,bob
eternal|n|st,ri|gstar,.5,.45,.46,0,pulse
tired|k|du|person,.36,.56,.46,0,shrink,gy;weight,.7,.6,.44,.2,shake,gy
fat|g|gr|cow,.5,.5,.6,0,bob
hungry|k||plate,.5,.48,.56,0,,gy;xmark,.78,.26,.2,.4,pulse
satisfied|w|gl,su|heart,.5,.46,.46,0,pulse;check,.74,.7,.24,.4,pulse
flow|b|wa|fountain,.5,.40,.44,0;wave,.24,.72,.3,.2,left;wave,.76,.76,.3,.25,left
arranged|p||cup,.2,.5,.28,0,,go;cup,.4,.5,.28,.08,,sk;cup,.6,.5,.28,.16,,go;cup,.8,.5,.28,.24,,sk
control|r||whip,.4,.44,.44,0,,em;prohibit,.7,.56,.38,.3,pulse
intellect|b|gl|person,.36,.6,.52,0,,sk;brain,.36,.42,.22,.3,pulse;lamp,.76,.44,.34,.3,,go
even|n|st|star,.32,.4,.3,0,pulse;star,.68,.4,.3,.05,pulse;gstar,.5,.74,.32,.3,pulse
adnation|e|du,ds|ruins,.5,.5,.76,0,,sa
notlike|e|ra|pillar,.24,.5,.52,0,,sa;pillar,.76,.5,.52,.1,,sa;crown,.5,.34,.3,.3,bob
town|e|du,sk|house,.18,.6,.3,0;house,.42,.54,.36,.08;mosque,.72,.5,.44,.14;palm,.92,.62,.3,.2,sway
corrupt|k|ds,sm|brokenwall,.5,.5,.6,0,shake,gy;axe,.82,.3,.3,.2,hit
scourge|r|rr|whip,.5,.42,.6,0,hit,em
test|p|gl|scale,.5,.44,.54,0,sway;question,.5,.82,.2,.3,pulse
narrow|k||coin,.5,.4,.3,0,shrink;emptyp0,.1,.1,.1;bowl,.5,.72,.4,.2,,gy
humiliate|k|rn|person,.5,.66,.4,0,shrink,gy;crown,.5,.24,.26,.2,fall
urge|w|gl|person,.24,.66,.38,0,,sk;speech,.5,.32,.32,.15,pulse,go;bread,.78,.62,.32,.25,bob
devour|r||plate,.5,.6,.5,0;moneybag,.5,.34,.3,.2,shrink,go
heritage|e|gl|house,.28,.52,.36,0;moneybag,.6,.6,.32,.1,,go;scroll,.8,.4,.28,.2
crush|r|ds|hammer,.6,.32,.5,0,hit;crack,.42,.74,.5,.2,,em
regret|k|rn|person,.5,.6,.48,0,shake,gy;clock,.8,.26,.26,.2,spin
tied|r||cuffs,.5,.42,.54,0,shake,gy;rope,.5,.8,.34,.2,,sa
peace|b|ra|dove,.5,.4,.5,0,bob;herb,.72,.62,.24,.2,sway
enter|g|ra|gate,.5,.44,.52,0,,go;person,.5,.82,.28,.3,rise,go
stepup|e|du|ladder,.62,.5,.6,0,,sa;person,.3,.7,.34,.2,rise,go
patience|b|gl|hourglass,.3,.5,.4,0;mountain,.68,.5,.48,.15
compassion|p|ra|open,.5,.7,.5,0;heart,.5,.38,.34,.2,pulse
leftside|r|fl|hand,.5,.5,.5,0,flip,em
shutin|r|fl|doors,.5,.48,.6,0,shake,em
followm|n|st|sun,.76,.6,.3,0,left;moon,.92,.34,.26,.2,left
coverdark|n|st|house,.5,.62,.4,0;robe,.5,.44,.7,.4,fadeo,pu
inspire|n|be,st|person,.5,.62,.48,0,,sk;gstar,.5,.18,.26,.2,fall
buriedheart|e|ds|heart,.5,.46,.44,0,shrink,gy;rock,.34,.68,.26,.3;rock,.62,.72,.3,.4
thamud|e|du|cave,.5,.5,.8,0,,sa
riseup|r|du|person,.5,.62,.5,0,rise,em;axe,.76,.4,.3,.2,rise
slay|r|du|camel,.42,.6,.52,0,fall;axe,.74,.3,.4,0,hit
various|p||run,.8,.3,.26,0,left,sk;feet,.24,.44,.22,.1,left,go;climber,.72,.66,.34,.2,,gn;pick,.3,.76,.26,.3,hit
charity|w|ra|open,.5,.72,.5,0;coin,.3,.42,.18,.1,rise;bread,.5,.4,.22,.2,rise;apple,.7,.42,.18,.3,rise
confirm|b|ra|book,.5,.52,.5,0;check,.74,.72,.28,.3,pulse
hardway|k|ds|boulder,.7,.34,.44,0,shake,gy;climber,.34,.58,.5,.1,,sa
fallpit|r|fl|falling,.5,.40,.5,0,fall,em
avoid|b|gl|shield,.5,.5,.5,0;fire,.16,.5,.26,.2,fadeo
face0|w|ra,be|kneel,.5,.6,.5,0,,go
nofarewell|w|be|heart,.5,.5,.44,0,pulse;dove,.76,.28,.26,.2,bob
poor|k||person,.36,.58,.46,0,,gy;bowl,.7,.72,.32,.2,,gy
wealth|w|su|moneybag,.36,.5,.42,0,,go;gem,.72,.5,.34,.15,pulse
beggar|k|gl|person,.34,.6,.44,0,,sa;open,.68,.72,.38,.2
tell|w|ri|megaphone,.36,.44,.40,0;gift,.72,.56,.38,.2,bob
backload|k|du|backp,.5,.54,.6,0,shake,sa;rock,.5,.2,.32,.2,shake
famous|w|ra|globe,.5,.6,.4,0,spin;megaphone,.24,.28,.28,.2,pulse;gstar,.76,.24,.26,.25,pulse
free|b|ra|breakchain,.5,.44,.6,0,,wh;clock,.82,.78,.22,.3
lowest|k|sm|stairs,.5,.5,.7,0,,gy;person,.76,.3,.26,.2,fall,gy
read|b|be|book,.5,.62,.6,0,bob;magni,.76,.32,.28,.3,sway
unknown|p|st|book,.5,.62,.5,0;question,.5,.26,.3,.3,pulse
returnto|n|st,be|retarrow,.5,.6,.44,0,back,go
forelock|r|rr|hand,.6,.4,.5,0,shake,em;person,.36,.66,.42,.1,shake,gy
liar|r||lips,.5,.42,.5,0,talk;xmark,.5,.72,.28,.4,pulse
club|k||people,.3,.54,.36,0,,gy;people,.7,.54,.36,.1,,gy;megaphone,.5,.26,.3,.2,shake
guards|r|fl|chains,.24,.42,.42,0,,em;fire,.5,.4,.5,.1,pulse;chains,.76,.42,.42,.15,,em
nearer|b|be,st|kneel,.5,.66,.46,0,rise,go
thousand|n|st|calendar,.24,.3,.24,0,bob;calendar,.5,.26,.24,.05,bob;calendar,.76,.3,.24,.1,bob;calendar,.24,.62,.24,.15,bob;moon,.5,.58,.34,.2,pulse;calendar,.76,.62,.24,.25,bob
idol|k|sm|pillar,.5,.5,.6,0,,gy;xmark,.5,.44,.34,.5,pulse
separate|k||person,.3,.56,.42,0,left,sk;person,.7,.56,.42,.05,right,em
sincere|b|be|heart,.5,.48,.5,0,pulse,wh
upright2|w|ra|pillar,.5,.5,.6,0,,go;compass,.8,.7,.24,.3
zakat|w|gl|rice,.24,.5,.34,0,sway;coin,.5,.4,.26,.1,bob;open,.5,.8,.44,.15;grapes,.78,.5,.28,.2,sway
creatures|g|sk,gr|deer,.28,.56,.36,0,bob;person,.52,.62,.32,.1,,go;bird,.76,.26,.24,.2,left;sheep,.78,.66,.3,.25,bob
heavyload|e|ds|weight,.5,.56,.5,0,rise,sa;gem,.2,.66,.2,.2,rise;coin,.8,.66,.18,.3,rise
newsearth|e|du,ri|globe,.36,.54,.42,0,shake;speech,.74,.3,.36,.25,pulse,go
scattered|e|ds|person,.2,.3,.24,0,left,sk;person,.8,.3,.24,0,right,go;person,.24,.72,.24,0,left,pu;person,.76,.72,.24,0,right,gn;person,.5,.5,.24,0,,wh
expert|b|gl|magni,.5,.44,.56,0,sway;ledger,.46,.4,.22,.3
scatterd|k|ds|butterfly,.3,.3,.2,0,left;butterfly,.7,.3,.2,.1,right;butterfly,.28,.7,.2,.15,left;butterfly,.74,.7,.2,.2,right
carded|p|ds|yarn,.5,.5,.5,0,grow;feather,.2,.3,.24,.2,rise;feather,.8,.34,.24,.3,rise
heavyw|g|gl|weight,.5,.5,.6,0,pulse,go
lightw|k||feather,.5,.44,.56,0,rise
goodlife|g|sk,gr|house,.3,.58,.36,0;fountain,.62,.62,.3,.1;tulip,.84,.7,.22,.2,sway;grapes,.5,.26,.24,.3,sway
distract|p||coin,.3,.3,.22,0,orbit;gem,.6,.3,.22,.1,orbit;house,.5,.5,.22,.2,orbit;person,.5,.56,.36,0,,gy
visit|k|st|tomb,.66,.54,.44,0,,wh;feet,.26,.76,.22,.2,left,go
certain|b|ra|eye,.5,.4,.5,0,blink;check,.5,.78,.26,.3,pulse
countmoney|w||coin,.24,.4,.2,0,bob;coin,.42,.4,.2,.1,bob;coin,.6,.4,.2,.2,bob;coin,.78,.4,.2,.3,bob;ledger,.5,.74,.36,.2
thrown|r|fl|person,.5,.2,.34,0,fall,gy
crushfire|r|fl|hammer,.5,.38,.5,0,hit
hearts|r|fl|heart,.24,.4,.28,0,shake;heart,.5,.34,.34,.1,shake;heart,.76,.4,.28,.2,shake
plotfail|k|sm|trap,.5,.5,.5,0,shake,em;xmark,.5,.44,.34,.6,pulse
baked|r|fl|bricks,.5,.46,.6,0,,em
eaten|e|du|goat,.68,.54,.44,0,bob;wheat,.3,.62,.34,.1,shrink,go
quraysh|e|du|tent,.24,.56,.36,0;kaaba,.6,.5,.38,.1;people,.84,.76,.26,.2,,sa
trip|e|du|camel,.7,.54,.56,0,walkl;compass,.2,.24,.26,.2,sway
winter|b|st|snow,.5,.36,.44,0,spin;hut,.5,.76,.36,.1
summer|w|ra|sun,.5,.40,.5,0,spin;palm,.2,.68,.34,.1,sway
safe|g|gl|shield,.5,.44,.6,0;house,.5,.42,.28,.3
fear|k|rr|person,.5,.54,.46,0,shake,gy;bolt,.8,.22,.28,.2
heedless|k||person,.36,.58,.46,0,,gy;clock,.72,.4,.34,.1,spin;pillow,.36,.84,.3,.2,,pu
neighbor|e||house,.24,.5,.34,0;house,.76,.5,.34,.05;jug,.5,.6,.24,.2,,sk;prohibit,.5,.32,.2,.5,pulse
abundance|b|be,wa|fountain,.5,.46,.5,0;gem,.2,.4,.18,.2,bob;grapes,.8,.4,.2,.25,sway
enemy|r|rr|bheart,.5,.38,.36,0,shake;swords,.5,.76,.36,.1
cutoff|k||tree,.5,.5,.56,0,fall,gy;axe,.82,.4,.32,0,hit
victory|w|ra,su|trophy,.5,.5,.5,0;gstar,.5,.16,.24,.3,pulse
opening|w|ra|key,.24,.44,.3,0,sway;gate,.62,.5,.5,.15,,go
flamef|r|fl|fire,.3,.46,.34,0,pulse;fire,.7,.44,.38,.1,pulse
woodwoman|r|fl|log,.5,.3,.4,0,bob,em;person,.5,.66,.44,0,,gy
neck|r||necklace,.5,.36,.56,0,sway,sa;rope,.5,.74,.36,.3,,sa
nochild|n|st,ri|
say|w|ri|lips,.5,.44,.46,0,talk
refugeG|n|be,st|person,.5,.66,.4,0,,go;shield,.5,.56,.72,.3,,sk
evil|r|sm|snake,.5,.46,.6,0,sway
breathk|p|sm|knot,.66,.48,.44,0,sway,pu;wind,.28,.44,.36,.1,right,wh
envy|r|sm|eye,.5,.36,.44,0,shrink;heart,.5,.76,.34,.2,shake
flee1|k|sm|smoke,.5,.46,.6,0,shrink,pu
menN|b|gl|people,.5,.36,.4,0,,sk;people,.24,.72,.36,.1,,go;people,.76,.72,.36,.15,,gn
kindle|r|fl|log,.5,.62,.4,0,,em;fire,.5,.34,.44,.2,grow
planetsfall|n|st|planet,.3,.24,.26,0,fall;fullmoon,.6,.2,.2,.2,fall;comet,.8,.3,.24,.1,fall
nurture2|b|be,st|globe,.5,.66,.44,0,spin;sun,.2,.32,.24,.2,spin;moon,.8,.32,.24,.25,bob
nurture3|g|sk,gr,rn|tree,.24,.52,.42,0,sway;deer,.62,.62,.34,.1,bob;bird,.72,.22,.24,.2,left
day2|w|ra|clock,.3,.5,.36,0,shake;calendar,.68,.5,.4,.1,bob
day3|n|st,ri|hourglass,.5,.44,.46,0,sway;sun,.2,.24,.24,.2,spin;moon,.8,.24,.24,.25,bob
look2|p|ri|eye,.5,.44,.54,0,blink
person2|e|du|walkm,.5,.54,.5,0,bob,sk
nurture|g|be|seedling,.5,.66,.4,0,grow;drop,.3,.34,.14,.2,fall;drop,.68,.34,.14,.4,fall
separ|b|gl|scale,.5,.44,.6,0;check,.24,.8,.2,.3;xmark,.76,.8,.2,.4`.split('\n').forEach(window.DSL=L=>{const[k,b,e,it]=L.split('|'),E=(e||'').split(',').filter(Boolean),T=(it||'').split(';').filter(Boolean).map(x=>{const a=x.split(',');return[a[0],+a[1],+a[2],+a[3],+(a[4]||0),a[5],a[6]]}).filter(a=>ICONS[a[0]]);if(S[k])throw new Error('dup '+k);
  D(k,...BG[b],(g,o)=>{E.forEach(x=>ENV[x](g,o));T.forEach((a,i)=>I(g,o,a[0],a[1],a[2],a[3],a[4]*.7,{...(a[5]?M[a[5]](o,i):0),tint:a[6]?TN[a[6]]:null}));});});
D('majesty',[5,6,26],[40,34,96],(g,o)=>{stars(g,o,150);for(let j=0;j<6;j++)gl(g,()=>g.ellipse(o.X(.5),o.Y(.40),o.M*(.16+.075*j),o.M*(.07+.034*j),0,0,TAU*P(o.t,j*.09,.9)),mix(GO,WH,j/7),.9-.1*j,2);haze(g,o.X(.5),o.Y(.38),o.M*.6,GO,.8);orb(g,o.X(.5),o.Y(.38),o.M*.16,WH,1);});
S.nochild=S.one;

/* ========== صورة كل كلمة ==========
   كل سطر آية، وكل مفتاح كلمة من كلماتها ذات المعنى (الأدوات لا تُحسب إلا في الفاتحة والنبأ). «-» صورة الآية الأساسية، «.» تبقى الصورة السابقة */
const WM={
1:`bism allah mercy heartlight
hamd lillah rabb worlds
mercy heartlight
reign day scales
sincere kneel dua helper2
lamp road upright2
road believe gifts . separ anger . . lost`,
78:`talk q
. news majesty
. . . differ
stopit know
. stopit know
. . earth flatland
mount pegs
create pair
night sleep quiet
. night robe
. daylight work
build raised heavens strong
. lamp sun
rain . rain drinkw pour
sprout . grain plants
garden forest
. day separ . near
day horn . . come march
opendoor heavens . skygates
mountmove mount . mirage
. hell . lurk
tyrant refuge
stay . ages
. taste . cold . drinkw
. boil filth
scales measure
. . . hope ledger
deny signs liar
. orbitall ledger pen
taste . hell . punish
. taqwa reward
forest grapes
gems brothers
cup wine
. hear . joke . liar
reward . nurture gifts scales
nurture heavens earth between . mercy . owns . speak
day rows descend . . . speak . . permit . mercy truth speak
. day truth . choose take . returnto refuge
. warn punish near day look person1 . akhira hands2 regret sinner regret . soil`,
79:`pull deep
untie peace
swim swim
race compete
order command
day quake deafen
wave2 quake
heartbeat day fear
eyes humble
speak q goback graves
. . bones dry
. goback loss
shout oneblow .
risen
come story tur
. reveal nurture valley pure tur
come pharaoh tyrant
say pure
guide nurture awe
look snake signs
deny disobey
turnaway hurry
people megashout
say . pharaoh tyrant
drowned . punish akhira dunya
lesson . awe
q strong create heavens raised
raised heavens perfect
night . sprout daylight
earth flatland
sprout . spring pasture
mount anchor2
fruit cattle
come quake strong
day remember person1 toil
opendoor hell . look
tyrant
choose life dunya
hell refuge
awe kneel nurture stopit soul desire
garden refuge
q hourglass . finish
q remember
nurture finish
warn awe
. day look stay sunset daylight`,
80:`frown turnaway
come blind
unknown . pure
remember useful lamp
wealth
turnto
. pure
come hurry
awe
distract
remember
choose remember
scrolls noble
raised pure
hands2 pen
noble pure
woe person1 deny
q . create
embryo create measure
road easyway
death graves
choose risen
stopit check2 command
look person1 food
. pour rain .
crackland earth .
sprout grain
grapes plants
olive2 palms
garden forest
fruit pasture
food cattle
come deafen
day flee person1 brothers
mother father
handshake family2
. person1 day busy .
bright day dawn
joy gladnews
gloom day soil
gloom smoke2
sinner tyrant`,
81:`sundark .
starfall .
mountmove .
camels wander
beasts gathered
sea seafire
soul pair
minegrave q
. sin slay2
scrolls .
heavens skytear
hell fuel
garden gardengate
know soul deeds
oath planets
ships unseen
night coverdark
dawn wind2
speak sent noble
strong majesty trust
obeysky trust
reveal truth
look dawn .
unseen locked
speak whisper meteor
q lost
remember worlds
. choose upright2
choose . one nurture worlds`,
82:`heavens skytear
planets planetsfall
sea seaburst
graves risen
know soul deeds behindback
person1 tempt nurture noble
create perfect scales
. form choose person1
deny scales
guard
noble pen
ledger do
gooddeed goodlife
sinner hell
burn day scales
absent
unknown day scales
unknown day scales
day owns soul soul nothing command day one`,
83:`woe cheat
measurebuy people .
measurebuy scale2 short
q think risen
day majesty
day risen people nurture worlds
pen sinner prison
unknown prison
stampbook .
woe day deny
deny day scales
deny . aggress sin
recite signs say oldtales .
rust3 rustheart earn
nurture day curtain
burn hell
say . deny
highbook gooddeed heavens
unknown highbook
stampbook .
witness closeup
gooddeed goodlife
couch eyes
look bright joy goodlife
drinkp wine sealed
sealed perfume compete .
pour spring
spring drinkp closeup
sinner believe laughat
pass wink
turnaway fam turnaway laughat
look lost
sent guard
day believe rustheart joy
couch eyes
scales rustheart do`,
84:`heavens skytear
hear nurture obeysky
earth stretch
throwout nothing
hear nurture obeysky
person1 . toil nurture climb meet
. highbook righthand
. scales ledger easyway
returnto fam joy
. badbook behindback .
. call2 sorrow
burn hell
fam joy
think goback
. nurture majesty
oath sunset
night gatherN
moon fullmoon
stages . heavens
believe
read book kneel
rustheart deny
allah . hidden
gladnews punish .
believe do gooddeed reward endless`,
85:`stars castleS
day promise
witness people
woe people trench
hell fuel
. sitting
do believe witness
hate believe allah majesty praise
reign heavens earth allah . orbitall ledger
persecute believe . repent punish hell . . burn
believe do gooddeed garden flow . gardenriver victory .
storm nurture strong
sprout cycle
forgive love
. majesty .
majesty . command
come story armyS
pharaoh thamud
rustheart deny
allah behindback encircle
book noble
tablet guard`,
86:`stars knock
unknown knock
stars piercestar
. soul . guard
look person1 q create
create rain gush
sprout . backb bodyribs
goback strong
day test hidden
strong helper
rain cycle
earth crackland
speak serious
joke
plot .
storm .
wait rustheart . wait`,
87:`glorify bism nurture majesty
create perfect
. measure guide
. sprout pasture
plants rust2 .
read forget
choose allah . loudq hidden
easyway .
remember useful lamp
remember awe
avoid wretch
burn hell strong
death nodie
victory pure
remember bism nurture kneel
choose life dunya
akhira better eternal
scrolls oldtales
scrolls kaaba tur`,
88:`come story coverdark
gloom day humble
do tired
burn hell boil
drinkp spring boil
food cactus
fat useful hungry
bright day goodlife
hurry satisfied
garden raised
hear joke
spring flow
couch raised
cup arranged
pillows arranged
pillows .
. eyes camel .
heavens raised
mount build
earth flatland
remember lamp
stopit control
turnaway rustheart
punish allah punish strong
nurture returnto
nurture ledger`,
89:`dawn
night moon
even star1
night followm
oath . intellect
look storm nurture adnation
adnation columns
columns notlike town
thamud rockcut rock2 valley
pharaoh pegs
tyrant town
. corrupt
pour nurture scourge punish
nurture storm
person1 test nurture noble gifts say nurture noble
test narrow food say nurture humiliate
noble orphan
urge food poor
devour heritage devour .
love money love .
crush earth crush .
majesty . descend rows .
come day hell day remember person1 q remember
say regret deeds life
day punish . .
tied . .
. soul peace
returnto nurture satisfied .
enter kneel
enter garden`,
90:`oath . kaaba
. kaaba . town
father fam
create person1 toil
think control .
say loss money wealth
think ledger .
create eyes
tongue say
guide fork
climb .
unknown climb
freechains neck
food day hungry
orphan fam
poor soil
believe urge patience urge compassion
people righthand
. rustheart signs people leftside
hell shutin`,
91:`sun daylight
moon followm
daylight .
night coverdark
heavens raised
earth flatland
soul perfect
inspire sinner taqwa
victory pure
loss buriedheart
deny thamud tyrant
. riseup wretch
say sent allah valleycamel allah drinkw
deny slay quake nurture sin crush
fear finish`,
92:`night coverdark
daylight .
create pair .
hurry various
givehand taqwa
confirm better
easyway .
locked wealth
deny better
hardway .
useful money fallpit
nurture guide
nurture akhira dunya
warn hell flamef
burn wretch
deny turnaway
avoid taqwa
givehand money pure
nothing give2 gifts reward
hope face0 nurture majesty
. satisfied`,
93:`daylight
night quiet
nofarewell nurture love
akhira better dunya
. gifts nurture satisfied
sheltered . safe
road . lamp
gifts narrow wealth
orphan stopit
beggar stopit
gifts nurture tell`,
94:`openchest heartlight
unburden . .
unburden .
raised famous
hardway ease
hardway ease
free climb
nurture heartlight`,
95:`figs olive2
tur .
. kaaba safe
create person1 noble perfect
lowest . .
believe do gooddeed reward endless
deny scales
. allah scales .`,
96:`read bism nurture create
create person1 clot
read nurture noble
pen .
know person1 unknown
person1 tyrant
look wealth
nurture returnto
look stopit
minaret .
look lamp
command taqwa
look deny turnaway
know . allah stars
. stopit forelock .
forelock liar sin
call2 club
call2 guards
stopit minaret returnto`,
97:`descend night qadr
unknown night qadr
night qadr better thousand calmoon
descend . . permit nurture . command
peace sunrise2 dawn`,
98:`. rustheart fam book idol separate come truth
sent allah recite scrolls pure
book upright2
separate scrolls book come truth
command kneel allah sincere scales upright2 kneel minaret charity zakat scales upright2
rustheart fam book idol hell . eternal evil creatures
believe do gooddeed better creatures
reward nurture garden . flow . gardenriver eternal . satisfied allah satisfied . awe nurture`,
99:`quake earth .
throwout earth heavyload
say person1 q
day newsearth .
. nurture sent .
day march people scattered look deeds
do scale2 atom better look
do scale2 atomdark evil look`,
100:`horses pant
- .
- dawn
- .
- .
person1 nurture rustheart
ledger
lovemoney money strong
. know risen graves
openheart .
nurture day ledger`,
101:`-
knock2
unknown -
day . people moths scatterd
mount . wool carded
heavyw heavy
goodlife satisfied
lightw lightpan
refuge abyss
unknown abyss
hell boil`,
102:`distract money
visit graves
. know
. know
. know . certain
look hell
look eyes certain
q day gifts`,
103:`-
person1 loss
believe do gooddeed urge truth urge patience`,
104:`woe . laughat tongue
gathered money countmoney
think money eternal
thrown crushfire
unknown crushfire
hell allah kindle
look hearts
shutin
firepillars .`,
105:`look storm nurture people elephant
. plot lostarmy
birds . .
birdstones stones2 baked
birdstones drygrass eaten`,
106:`caravan quraysh
. trip winter summer
kneel nurture kaaba
food hungry safe fear`,
107:`look deny scales
pushed orphan
urge food poor
woe kneel
kneel heedless
mirror
locked neighbor`,
108:`gifts kawthar
minaret nurture camel
enemy cutoff`,
109:`say rustheart
kneel idol
. kneel
. kneel idol
. kneel
fork . truth`,
110:`come victory allah opening
look people enter . allah march
glorify praise nurture repent forgive`,
111:`loss hands . . .
useful money earn
burn hell flamef
. woodwoman firewood
neck rope .`,
112:`say allah one
allah dua
nochild .
. notlike2 one`,
113:`say refugeG nurture dawn
evil .
evil night coverdark
evil breathk knot
evil envy .`,
114:`say refugeG nurture menN
reign menN
kneel menN
evil whisper flee1
whisper openheart menN
jinnmen .`};
/* أسماء مرادفة */
const AL={helper2:'sheltered',anger:'abyss',blow2:'shout',orbitall:'signs',choose:'fork',person1:'soul',hands2:'deeds',wave2:'sea',dry:'soil',call:'command',valley:'mount',guide:'lamp',awe:'taqwa',megashout:'shout',anchor2:'mount',olive2:'olivepalm',palms:'olivepalm',turnto:'beggar',check2:'truth',father:'mother',family2:'fam',smoke2:'gloom',gathered:'people',slay2:'minegrave',gardengate:'enter',ships:'swim',wind2:'dawn',scale2:'scales',rust3:'corrupt',call2:'club',backb:'backload',star1:'piercestar',rock2:'rockcut',give2:'givehand',openchest:'heartlight',figs:'figolive',calmoon:'moon',sunrise2:'dawn',knock2:'strike',stones2:'birdstones',notlike2:'majesty',oneblow:'strike'};
const VAR={nurture:['nurture','nurture2','nurture3'],day:['day','day2','day3'],look:['look','look2','eyes'],soul:['soul','person2','perfect'],say:['say','speak'],deny:['deny','liar'],do:['do','work'],create:['create','form','life'],kneel:['kneel','face0']},VC={};
const err=[];window.WMAP={};
for(const sid in WM){const su=SUR_BY_ID[sid],L=WM[sid].split('\n');if(L.length!==su.v.length)err.push(sid+' آيات '+L.length+'/'+su.v.length);
  WMAP[sid]=su.v.map((v,i)=>{const t=(L[i]||'').trim().split(/\s+/),c=v.w.filter(w=>!w.pt||+sid===1||+sid===78);if(t.length!==c.length)err.push(sid+':'+(i+1)+' '+t.length+'/'+c.length+' '+c.map(w=>strip(w[0])).join(' ')+' <= '+t.join(' '));let n=0,last=null;const main=PICMAIN(+sid,i);
    return v.w.map(w=>{if(w.pt&&+sid!==1&&+sid!==78)return last;let k=t[n++];if(k==='.'||!k)return last;if(k==='-')k=main;k=AL[k]||k;if(VAR[k]&&+sid>1){const c=VC[k]=(VC[k]||0)+1;k=VAR[k][c%VAR[k].length];}if(!S[k])err.push(sid+':'+(i+1)+' مفتاح '+k);return last=S[k]?k:last;});});}
window.PICERR=err;
const old=PIC;window.PIC=(sid,vi,wi,w)=>{const m=WMAP[sid]&&WMAP[sid][vi];return m?m[wi]||m.find(Boolean)||PICMAIN(sid,vi):old(sid,vi,wi,w);};
/* أول صورة في الآية هي صورة أول كلمة، فلا تومض صورة قبلها */
const pm=PICMAIN;window.PICFIRST=(sid,vi)=>{const m=WMAP[sid]&&WMAP[sid][vi];return m&&m.find(Boolean)||pm(sid,vi);};
})();
