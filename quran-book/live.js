/* الآية الحيّة: تلاوة واحدة متصلة، ومع كل كلمة تُنطق يظهر معناها ومشهدها، ثم الخلاصة */
'use strict';
const HEAD1=[
 [['أبدأ','باسم',['أبدأ']],['الإلهُ','المعبود'],['رحمةٌ','عامّة',['المؤمن','الكافر']],['رحمةٌ','دائمة',['دائمة']]],
 [['كلُّ','الثناء',['الجميل','الثناء','الحمد']],['يعود إلى','الله'],['المالكُ','المدبّر',['المالك','المدبّر']],['كلُّ','العوالم',['عالَم']]],
 [['رحمةٌ','عامّة',['المؤمن','الكافر']],['رحمةٌ','دائمة',['دائمة']]],
 [['صاحبُ','المُلك',['المُلك']],['يومُ','القيامة',['الوقت المحدّد']],['الجزاءُ','والحساب',['العمل','الجزاء']]],
 [['لك','وحدك',['وحدك']],['نخضع','ونتذلّل',['خضوع']],['ومنك','وحدك',['وحدك']],['نطلب','العون',['العون']]],
 [['أوصِلنا','إلى المطلوب',['المطلوب']],['الطريقُ','الواضح',['واضح واسع']],['بلا','انحراف',['مستقيم']]],
 [['طريقُ','أهل الإيمان',['واضح واسع']],['أولئك','الذين'],['أعطيتَ','النعمة',['الإيمان','العلم']],['على أهل','الإيمان'],['طريقٌ','مغاير'],['من','هبطوا',['هبوط']],['أي على','أولئك'],['ولا','طريق'],['من','فقدوا الطريق',['بلا طريق']]]
];
SURAHS.forEach(s=>s.v.forEach((v,i)=>v.w.forEach((w,j)=>{
  if(s.id===1){const h=HEAD1[i][j];w.sc=w[3]||(strip(w[0]).startsWith('أنعم')?'anamta':'ghayr');w.hd=[h[0],h[1]];w.lb=h[2]||null;}
  else if(w[4]){w.sc=w[4];w.pt=!!w[5];const p=w[1].replace(/^[^:]{2,14}: /,m=>w[5]?'':m).split(' ');w.hd=p.length>1?[p.slice(0,-1).join(' '),p[p.length-1]]:['',p[0]];w.lb=null;}
  else{w.sc=(typeof NABA_SC!=='undefined'&&s.id===78&&NABA_SC[i]&&NABA_SC[i][j])||'focus';
    let c=w[1].split(/[:؛.،]/)[0].trim();if(c.length>24||/^(حرف|اسم|ضمير|أصلها|استفهام|السين|تكرار)/.test(c))c=w[0].replace(/[\u06D6-\u06ED\u0670]/g,m=>m==='\u0670'?m:'');const p=c.split(' ');w.hd=p.length>1?[p.slice(0,-1).join(' '),p[p.length-1]]:['',c];w.lb=null;}
})));

/* المعنى القصير تحت الكلمة */
const glossOf=w=>{const h=w.hd.join(' ').trim(),t=h.replace(/^[^:]{2,14}: /,'');return strip(t)===strip(w[0])?(w[1].length<30&&!w[1].includes(':')&&strip(w[1])!==strip(w[0])?w[1].replace(/[.،]$/,''):''):t;};
const RATES=[[.8,'بطيئة'],[.65,'أبطأ'],[1,'عاديّة']];
const LV=(()=>{
const {S,cl,rg}=SCN,el=$('live'),cv=$('lc'),g=cv.getContext('2d'),box=$('lrows');
let W,H,dpr,raf=0,last=0,on=false,paused=false,ph='',pt=0,s,vi,v,cur=-1,far=-1,cells=[],bars=[],R={},bg=[[4,4,9],[5,6,16]],hist=[],tl=[],tr=null,tok=0,mode='',vt=0,ready=false,slow=0,cap=3.2e6,userScroll=0;
let cont=store.get('cont',true),wake=null,off=0,solo=false,hold=false;
let ri=0;const loadRate=()=>{ri=store.get('rate_'+READERS[rdi][0],READERS[rdi][3]);if(!RATES[ri])ri=0;};loadRate();
const au=new Audio();au.preload='auto';au.preservesPitch=au.webkitPreservesPitch=true;const LT=new Track(au);
const rate=()=>RATES[ri][0];
function size(){dpr=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;if(W*H*dpr*dpr>cap)dpr=Math.sqrt(cap/(W*H));const a=Math.round(W*dpr),b=Math.round(H*dpr);if(cv.width!==a||cv.height!==b){cv.width=a;cv.height=b;}g.setTransform(dpr,0,0,dpr,0,0);}
/* الآية خلايا: الكلمة، مسطرتها، ومكان معناها محجوز من البداية فلا يتحرّك شيء */
function layout(){
  size();const wide=W>H;box.innerHTML=v.w.map((w,i)=>`<div class="c" data-i="${i}"><span class="cw">${w[0]}</span><i class="cr"><b></b></i><span class="cm">${glossOf(w)}</span></div>`).join('')+`<div class="ce"><span class="ln">${ar(vi+1)}</span></div>`;
  /* رقم الآية يبقى مع آخر كلمة ولا ينزل وحده */
  {const e=box.lastElementChild,q=e.previousElementSibling,k=document.createElement('div');k.className='ck';box.append(k);k.append(q,e);}
  const max=H*(wide?.42:.44),hi=Math.min(W*.115,H*.075,72),lo=Math.max(25,Math.min(W,H)*.048);let fs=hi;
  for(;;fs*=.93){box.style.setProperty('--f',fs+'px');if(box.scrollHeight<=max||fs*.93<lo)break;}
  box.style.maxHeight=max+'px';cells=[...box.querySelectorAll('.c')];bars=cells.map(c=>c.querySelector('b'));
  const inf=$('linfo'),t=box.offsetTop+box.offsetHeight+H*.012;inf.style.top=t+'px';
  const cap2=$('lcap');cap2.textContent=v.m;const y=t+Math.min(W,H)*.1+14,b=H-Math.max(78,H*.085)-cap2.offsetHeight-6;R={x:0,y,w:W,h:b-y,u:Math.min(W,(b-y)*1.5)/100,fs:Math.max(14,Math.min(21,Math.min(W,H)*.026))};
}
/* الصوت والتوقيت */
const KEY=()=>READERS[rdi][0];
/* الآية جزء من مجرى صوتي واحد؛ off موضع بدايتها فيه */
async function loadAudio(my){
  let ok=LT.has(KEY(),s.id,vi)||await LT.open(KEY(),s.id,vi);if(my!==tok)return;solo=!ok;
  if(!ok){au.src=verseURLs(s.id,vi)[0];ok=await meta();if(my!==tok)return;}
  bind();mode=ok?'audio':'timer';
}
function bind(){
  const T=SYNC[KEY()]&&SYNC[KEY()][s.id]&&SYNC[KEY()][s.id][vi],X=TRIM[KEY()],cut=solo?0:LT.d[vi].cut,L=[];
  if(T){const n=v.w.length;for(let k=0;k<n;k++)L.push([T[k]-cut,k]);for(let k=n;k<T.length;k+=2)L.push([T[k]-cut,T[k+1]]);L.sort((a,b)=>a[0]-b[0]);}else v.w.forEach((_,k)=>L.push([k*1500,k]));
  off=solo?0:LT.base[vi];tr=solo?X&&X[s.id]&&X[s.id][vi]||null:LT.d[vi].tr;tl=L;
}
const meta=()=>new Promise(r=>{const h=setTimeout(()=>r(false),6000);au.onloadedmetadata=()=>{clearTimeout(h);r(true)};au.onerror=()=>{clearTimeout(h);r(false)};});
const startT=()=>tr?Math.max(0,tr[0]-250):0,endT=()=>mode==='audio'?(tr?tr[1]+350:au.duration*1000-80):tl[tl.length-1][0]+2200;
const now=()=>mode==='audio'?au.currentTime*1000-off:vt;
function seek(t){vt=t;if(mode==='audio'){if(solo)try{au.currentTime=t/1000}catch(_){}else LT.seek(off+t);}}
function play(){if(mode!=='audio'||paused)return;au.playbackRate=rate();au.play().catch(e=>{if(e&&e.name==='NotAllowedError')setPaused(true);});}

function go(p){ph=p;pt=0;el.dataset.ph=p;}
async function open(sid,i,from){
  loadRate();spd();rdn();
  try{navigator.wakeLock&&navigator.wakeLock.request('screen').then(x=>{wake=x}).catch(()=>{});}catch(_){}
  s=SUR_BY_ID[sid];const first=!on;on=true;el.hidden=false;document.body.classList.add('live');if(!raf){last=performance.now();raf=requestAnimationFrame(frame);}await start(i,first?from:null);
}
/* تبديل الآية دون أن يظهر قطع: القديمة تذوب والجديدة تطلع في مكانها، والمشهد مستمرّ خلفهما */
function swap(){
  if(!hold)['lrows','linfo','lcap'].forEach(id=>{const o=$(id);if(ph==='sum'&&id!=='lrows'||getComputedStyle(o).opacity<.1)return;const c=o.cloneNode(true);c.style.cssText+=`;top:${o.offsetTop}px;bottom:auto;transition:none;animation:none;pointer-events:none;opacity:1`;o.parentNode.insertBefore(c,$('tafS'));c.scrollTop=o.scrollTop;c.animate([{opacity:1},{opacity:0}],{duration:id==='lcap'?420:300,easing:'ease-in',fill:'forwards'}).onfinish=()=>c.remove();setTimeout(()=>c.remove(),900);});
  $('lsum').classList.remove('on');$('linfo').classList.remove('on');$('lcount').textContent='سورة '+s.name+' · الآية '+ar(vi+1)+' من '+ar(s.v.length);go('flow');
  box.style.transition='none';box.style.transform='none';layout();box.scrollTop=0;
  box.animate([{opacity:0},{opacity:0,offset:.32},{opacity:1}],{duration:720,easing:'ease-out'});$('lcap').animate([{opacity:0},{opacity:0,offset:.3},{opacity:1}],{duration:800,easing:'ease-out'});
  scene(PICFIRST(s.id,vi)||'stars',null,1.7);
}
/* الصوت ماضٍ لا يُمسّ؛ الذي يتبدّل هو المكتوب والمرسوم فقط */
function advance(i){vi=i;v=s.v[vi];cur=far=-1;userScroll=0;swap();bind();ph='sync';el.dataset.ph='sync';}
async function start(i,from,flow){
  const my=++tok;try{au.pause()}catch(_){}vi=i;LT.tgt=1;v=s.v[vi];cur=far=-1;ready=false;mode='';userScroll=0;setPaused(false);
  if(flow){swap();await loadAudio(my);if(my===tok){ready=true;begin();}return;}
  hist=[];
  $('lsum').classList.remove('on');$('linfo').classList.remove('on');$('lhd').textContent=$('lrt').textContent='';$('lds').textContent='';
  $('lcount').textContent='سورة '+s.name+' · الآية '+ar(vi+1)+' من '+ar(s.v.length);
  layout();box.scrollTop=0;el.classList.remove('show');
  const y=box.offsetTop,h=box.offsetHeight,mid=Math.max(0,H*.42-h/2-y);box.style.transition='none';
  if(from){const c=from.getBoundingClientRect(),fs=parseFloat(getComputedStyle(from).fontSize)||20,sc=Math.max(.35,Math.min(1,fs/parseFloat(getComputedStyle(box).getPropertyValue('--f'))));box.style.transform=`translateY(${c.top+c.height/2-y-h*sc/2}px) scale(${sc})`;from.classList.add('lifted');setTimeout(()=>from.classList.remove('lifted'),2500);}
  else box.style.transform=`translateY(${mid}px)`;
  void el.offsetWidth;el.classList.add('show');go('lift');
  if(from)setTimeout(()=>{if(my===tok&&ph==='lift'){box.style.transition='transform 1s cubic-bezier(.5,.05,.15,1)';box.style.transform=`translateY(${mid}px)`;}},350);
  await loadAudio(my);if(my===tok)ready=true;
}
function begin(at){
  go('sync');box.style.transition='transform 1s cubic-bezier(.5,.05,.15,1)';box.style.transform='none';$('lsum').classList.remove('on');
  if(!hist.length)scene(PICFIRST(s.id,vi)||'stars',null,1.7);seek(at==null?startT():at);play();
}
function scene(k,w,f){const top=hist[hist.length-1];if(top&&top.k===k)return;hist.push({k,t:S[k].pic?.15:.6,f,L:w&&k===w.sc?w.lb:null,w:w?w[0]:'',R:{...R}});if(hist.length>3)hist.shift();}
/* إظهار كلمة لحظة نطقها */
function show(i,dur){
  if(i===cur)return;cur=i;if(i>far)far=i;const w=v.w[i];
  cells.forEach((c,k)=>{c.classList.toggle('act',k===i);c.classList.toggle('done',k<=far);if(k!==i)bars[k].style.transform='';});
  const c=cells[i];if(performance.now()-userScroll>3500){const t=c.offsetTop-box.clientHeight/2+c.offsetHeight/2;if(box.scrollHeight>box.clientHeight+4)box.scrollTo({top:t,behavior:'smooth'});}
  const inf=$('linfo'),h=w.hd,gl=glossOf(w);inf.classList.remove('on');void inf.offsetWidth;
  $('lhd').innerHTML=gl?(gl===h.join(' ').trim()?`${h[0]} <span class="g">${h[1]}</span>`:`<span class="g">${gl}</span>`):`<span class="g">${w[0]}</span>`;
  $('lrt').innerHTML=w[2]&&w[2]!=='—'?`<span>الجذر</span> <b>${w[2]}</b>`:'';
  const d=w[1].replace(/[.،]/g,'').trim();$('lds').textContent=d===h.join(' ').trim()||d===gl?'':w[1];inf.classList.add('on');
  /* الصورة: صورة الآية، وتتبدّل عند الكلمة المحسوسة؛ والأدوات القصيرة لا تقطعها */
  const k=PIC(s.id,vi,i,w),top=hist[hist.length-1];if(top&&dur<300)return;
  scene(k,w,S[k].pic?Math.max(1.4,Math.min(2.8,2400/Math.max(500,dur))):Math.max(1,Math.min(4,3.8/Math.max(.8,dur/1000))));
}
function spanOf(k){return[tl[k][0],k+1<tl.length?tl[k+1][0]:Math.max(tl[k][0]+500,tr?tr[1]:tl[k][0]+1800)];}
function finish(){
  const end=vi>=s.v.length-1,nx=SURAHS[SURAHS.indexOf(s)+1];$('lnext').textContent=end?(nx?'سورة '+nx.name:''):'الآية التالية';$('lnext').hidden=end&&!nx;$('lagain').textContent=end?'إعادة السورة':'إعادة الآية';
  go('sum');try{au.pause()}catch(_){}cells.forEach((c,k)=>{c.classList.add('done');c.classList.remove('act');bars[k].style.transform='';});cur=-1;far=v.w.length-1;$('linfo').classList.remove('on');
  $('lmean').innerHTML=v.m.split(' ').map((x,i)=>`<span class="${/^(لله|الله|باسم)/.test(strip(x))?'g':''}" style="animation-delay:${(.2+i*.05).toFixed(2)}s">${x}</span>`).join(' ');
  $('lsum').style.top=(box.offsetTop+box.offsetHeight+H*.035)+'px';$('lsum').classList.add('on');
}
function frame(n){
  raf=requestAnimationFrame(frame);if(hold){last=n;return;}const fd=n-last;slow=fd>42&&fd<900?slow+1:Math.max(0,slow-1);if(slow>16&&cap>1e6){cap*=.55;slow=0;size();}
  let dt=Math.min(.05,fd/1000);last=n;if(paused)dt=0;pt+=dt;
  if(ph==='lift'&&pt>1.25&&ready)begin();
  if(ph==='sync'){if(mode==='timer')vt+=dt*1000*rate();const t=now();
    const au1=mode==='audio'&&!solo;if(au1&&!paused)LT.tick();
    if(au1&&cont&&!paused&&vi+1<s.v.length){const n=LT.d[vi+1];if(n&&t>=LT.base[vi+1]-off+Math.max(0,n.tr[0]-650))advance(vi+1);}
    const t2=now();
    let k=-1;for(let q=0;q<tl.length;q++)if(t2>=tl[q][0]-70)k=q;
    if(k>=0){const[a,b]=spanOf(k);show(tl[k][1],(b-a)/rate());const c=bars[tl[k][1]];if(c)c.style.transform=`scaleX(${cl((t2-a)/(b-a))})`;}
    if(!paused){if(!au1){if(t2>=endT()||mode==='audio'&&au.ended){if(cont&&vi+1<s.v.length)start(vi+1,null,true);else finish();}}else if((!cont||vi+1>=s.v.length)&&LT.tail(vi))finish();}}
  const top=hist[hist.length-1],lit=(ph==='sync'||ph==='flow')&&top,tc=lit?S[top.k].c:ph==='sum'?[[8,8,20],[30,22,54]]:[[4,4,9],[5,6,16]];
  for(let i=0;i<2;i++)for(let j=0;j<3;j++)bg[i][j]+=(tc[i][j]-bg[i][j])*Math.min(1,dt*3);
  g.globalAlpha=1;const l=g.createLinearGradient(0,0,0,H);l.addColorStop(.12,rg(bg[0].map(Math.round),1));l.addColorStop(1,rg(bg[1].map(Math.round),1));g.fillStyle=l;g.fillRect(0,0,W,H);
  hist.forEach((h,i)=>{const o=i===hist.length-1&&(ph==='sync'||ph==='flow'),q=i===hist.length-1&&ph==='sum'?.22:0;h.t+=dt*(h.t<3.6?h.f:1);h.a=(h.a||0)+((o?1:q)-(h.a||0))*Math.min(1,(paused?.016:dt)*(o?5.5:4.6));for(const z in R)h.R[z]+=(R[z]-h.R[z])*Math.min(1,dt*4.5);if(h.a<.012)return;g.save();g.globalAlpha=h.a;S[h.k].f(g,h.R,h.t,ph==='sum'?null:h.L,h.w);g.restore();g.globalAlpha=1;});
  if(ph==='sync'||ph==='flow'){/* حجاب خفيف خلف الكتابة حتى لا تمرّ الأشعة فوقها */
    const vy=R.y+4,vl=g.createLinearGradient(0,0,0,vy+34),vc=bg[0].map(Math.round);vl.addColorStop(0,rg(vc,.94));vl.addColorStop(Math.max(.1,(vy-30)/(vy+34)),rg(vc,.9));vl.addColorStop(1,rg(vc,0));g.fillStyle=vl;g.fillRect(0,0,W,vy+34);
    const a=R.y+R.h-40,d=g.createLinearGradient(0,a,0,H);d.addColorStop(0,'rgba(5,3,10,0)');d.addColorStop(.45,'rgba(5,3,10,.42)');d.addColorStop(1,'rgba(5,3,10,.6)');g.fillStyle=d;g.fillRect(0,a,W,H-a);}
}
function setPaused(p){paused=p;$('lpp').textContent=p?'▶':'❚❚';$('lpp').setAttribute('aria-label',p?'تشغيل':'إيقاف مؤقت');el.classList.toggle('paused',p);if(p)try{au.pause()}catch(_){}else if(ph==='sync'){LT.v0(0);LT.tgt=1;play();}}
function close(){try{wake&&wake.release();wake=null}catch(_){}const q=PAGES.findIndex(p=>p.t==='s'&&p.s===s.id&&vi>=p.from&&vi<p.to);if(q>=0&&q!==idx&&!E.busy&&!E.on){idx=q;fill(front,idx);if(idx+1<PAGES.length)fill(under,idx+1);updateBar();}tok++;LT.id++;LT.ms=null;on=false;ph='';try{au.pause()}catch(_){}el.classList.remove('show');document.body.classList.remove('live');$('tafS').hidden=true;setTimeout(()=>{if(!on){el.hidden=true;cancelAnimationFrame(raf);raf=0;}},650);}
/* الانتقال إلى كلمة: تكمل التلاوة منها */
function jump(i){if(!ready)return;i=Math.max(0,Math.min(v.w.length-1,i));const e=tl.find(x=>x[1]===i);const t=Math.max(0,(e?e[0]:0)-60);if(ph!=='sync')begin(t);else seek(t+(mode==='audio'?0:60));if(paused&&ph==='sync'){}else play();}
$('lnx').onclick=()=>{if(vi+1<s.v.length)start(vi+1,null,true);else toast('هذه آخر آية في السورة');};$('lpv').onclick=()=>start(Math.max(0,vi-1),null,true);
const ct=()=>{$('lcont').textContent=cont?'السورة كاملة':'آية واحدة';$('lcont').classList.toggle('g',cont);};ct();$('lcont').onclick=()=>{cont=!cont;store.set('cont',cont);ct();toast(cont?'تتابع التلاوة إلى آخر السورة':'تتوقف التلاوة بعد كل آية');};$('lpp').onclick=()=>{if(ph==='sum'){setPaused(false);begin();}else setPaused(!paused);};$('lclose').onclick=close;
box.onclick=e=>{const c=e.target.closest('.c');if(c){if(ph==='sum')setPaused(false);jump(+c.dataset.i);}};box.addEventListener('touchmove',()=>{userScroll=performance.now();},{passive:true});
$('lnext').onclick=()=>{if(vi+1<s.v.length)start(vi+1,null,true);else{const n=SURAHS[SURAHS.indexOf(s)+1];if(n){s=n;hist=[];start(0,null,true);}}};$('lagain').onclick=()=>{hist=[];start(vi>=s.v.length-1?0:vi,null,true);};$('lback').onclick=close;
const taf=()=>{if(ph!=='sum')setPaused(true);const t=v.t;$('tafBody').innerHTML=(t.length?t.map(n=>`<div class="note ${n[0]}"><div class="s">${n[1]}</div><p>${n[2]}</p></div>`).join(''):'<p class="tafnote">لا توجد ملاحظة موثّقة لهذه الآية من الميزان أو الأمثل فيما جُمع حتى الآن.</p>')+'<p class="tafnote">الملاحظات مختصرة بتصرّف من تفسير الميزان للعلّامة الطباطبائي والأمثل للشيخ مكارم الشيرازي، وليست نصًّا حرفيًّا.</p>';$('tafS').hidden=false;};
$('ltaf').onclick=taf;$('ltaf2').onclick=taf;
const spd=()=>$('lspd').textContent='السرعة: '+RATES[ri][1];spd();$('lspd').onclick=()=>{ri=(ri+1)%RATES.length;store.set('rate_'+KEY(),ri);spd();au.playbackRate=rate();};
const rdn=()=>$('lrd').textContent='القارئ: '+READERS[rdi][1].split(' · ')[0]+' ▾';rdn();
$('lrd').onclick=()=>{if(ph!=='sum')setPaused(true);$('rdL').innerHTML=rdList();$('rdS').hidden=false;};
$('rdL').onclick=e=>{const b=e.target.closest('[data-r]');if(!b)return;$('rdS').hidden=true;setReader(+b.dataset.r);start(vi,null,true);};
function setReader(i){rdi=i;store.set('reader2',i);loadRate();spd();rdn();buildMenu();}
addEventListener('resize',()=>{if(!on)return;layout();hist.forEach(h=>h.R={...R});cells.forEach((c,k)=>{c.classList.toggle('act',k===cur);c.classList.toggle('done',k<=far);});if(ph==='sum')$('lsum').style.top=(box.offsetTop+box.offsetHeight+H*.035)+'px';});
addEventListener('keydown',e=>{if(!on)return;if(e.key==='ArrowLeft')$('lnx').click();else if(e.key==='ArrowRight')$('lpv').click();else if(e.key==='Escape')close();else if(e.key===' ')$('lpp').click();});
return{setReader,open,close,jump,finish,get ctx(){return{s,vi,rate:rate(),key:KEY(),hist}},hold(x){hold=x;if(x)setPaused(true);},pause(){if(ph!=='sum')setPaused(true);},get on(){return on},get st(){return{vi,k:hist.length?hist[hist.length-1].k:'',ph,cur,far,mode,ready,t:Math.round(now()),cp:!au.paused,T:LT.t(),r:au.playbackRate}}};
})();
function openScene(sid,vi){if(E.busy)return;pauseRecite();SFX.soft();LV.open(sid,vi,document.querySelector(`#front .v[data-s="${sid}"][data-v="${vi}"]`));}
