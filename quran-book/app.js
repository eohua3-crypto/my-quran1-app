/* كتاب القرآن التفاعلي — نسخة 2 (منطق التطبيق) */
'use strict';
const $=id=>document.getElementById(id);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const AR='٠١٢٣٤٥٦٧٨٩';
const ar=n=>String(n).replace(/\d/g,d=>AR[d]);
const IC={play:'<svg viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z"/></svg>',pause:'<svg viewBox="0 0 24 24"><path d="M6 4.5h4v15H6zM14 4.5h4v15h-4z"/></svg>'};
const pad=n=>String(n).padStart(3,'0');
const strip=s=>s.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,'');
const store={get(k,d){try{const v=localStorage.getItem('qb2_'+k);return v===null?d:JSON.parse(v)}catch(_){return d}},set(k,v){try{localStorage.setItem('qb2_'+k,JSON.stringify(v))}catch(_){}}};
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),3400);}

/* ================= الأصوات (ورق يُقلَّب، فتح الغلاف) ================= */
const SFX=(()=>{let ac=null,on=store.get('sfx',true);
  const ctx=()=>{if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)()}catch(_){}}if(ac&&ac.state==='suspended')ac.resume();return ac};
  function noise(dur,f1,f2,vol,q=0.9){const c=ctx();if(!c||!on)return;const n=Math.floor(c.sampleRate*dur),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);
    for(let i=0;i<n;i++){const t=i/n;d[i]=(Math.random()*2-1)*Math.pow(Math.sin(Math.PI*Math.min(1,t*1.4)),1.6)*(0.6+0.4*Math.random())}
    const s=c.createBufferSource();s.buffer=b;const f=c.createBiquadFilter();f.type='bandpass';f.Q.value=q;
    f.frequency.setValueAtTime(f1,c.currentTime);f.frequency.exponentialRampToValueAtTime(f2,c.currentTime+dur);
    const g=c.createGain();g.gain.value=vol;s.connect(f).connect(g).connect(c.destination);s.start();}
  return{page(){noise(.42,900,3200,.55,.7);setTimeout(()=>noise(.12,2400,1400,.25,1.2),300)},
    cover(){noise(.6,300,900,.6,.6)},soft(){noise(.5,500,1400,.25,.5)},
    get on(){return on},set on(v){on=v;store.set('sfx',v)},unlock:ctx};})();

/* ================= بناء صفحات الكتاب ================= */
const book=$('book'),leaf=$('leaf'),front=$('front'),under=$('under'),flapW=$('flapW'),flap=$('flap'),shadeU=$('shadeU'),sg=shadeU.firstElementChild;
let W=300,H=400,PAGES=[],idx=0;
const SUR_BY_ID={};SURAHS.forEach(s=>SUR_BY_ID[s.id]=s);
const verseHTML=(s,i)=>`<span class="v" data-s="${s.id}" data-v="${i}">${s.v[i].w.map(w=>w[0]).join(' ')}&nbsp;<span class="an">${ar(i+1)}</span></span>`;
const ORN=`<svg class="orn" viewBox="0 0 200 40" aria-hidden="true"><g fill="none" stroke="#b98d2c" stroke-width="1.4"><path d="M10 20h60M130 20h60"/><path d="M100 4l10 16-10 16-10-16z"/><circle cx="100" cy="20" r="4" fill="#b98d2c"/><path d="M74 20c8-10 14-10 18 0-4 10-10 10-18 0zM126 20c-8-10-14-10-18 0 4 10 10 10 18 0z"/></g></svg>`;

function pageHTML(p){
  if(p.t==='idx'){
    return{cls:'p-paper',html:`<div class="inner idx">${ORN}<h2>فهرس الكتاب</h2><div class="sub">اختر سورة، أو قلّب الصفحات بإصبعك</div>
    <div class="toc">${SURAHS.map(s=>`<button type="button" data-go="${s.id}"><span class="n">${ar(s.id)}</span><span class="nm">${s.name}</span><span class="mt">${s.info.split('· ')[1]||''}</span></button>`).join('')}</div>
    <div class="how">المس أي آية في الصفحة لتعيش معاني كلماتها<br>واسحب طرف الصفحة الأيسر لتقليبها</div></div>`};}
  if(p.t==='end'){
    return{cls:'p-paper',html:`<div class="inner endp">${ORN}<div class="big">صدق الله العليّ العظيم</div><p>تُضاف السور إلى الكتاب تباعًا بإذن الله،<br>سورةً سورةً مع مشاهد معانيها.</p>${ORN}</div>`};}
  const s=SUR_BY_ID[p.s];let h='';
  if(p.first){h+=`<div class="cart">سورة ${s.name}</div>`;}
  h+=`<div class="inner">`;
  if(!p.first)h+=`<div class="phead"><span>سورة ${s.name}</span><span>${s.id>=78?'الجزء الثلاثون':''}</span></div>`;
  if(p.first&&s.bism)h+=`<div class="bsm">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>`;
  let v='';for(let i=p.from;i<p.to;i++)v+=verseHTML(s,i)+' ';
  h+=`<div class="vt${s.v.length>7?' long':''}${p.sm?' sm':''}">${v}</div><div class="pfoot">${ar(p.no)}</div></div>`;
  return{cls:p.first?'p-first':'p-paper',html:h};
}

/* تقسيم السور على الصفحات بقياس حقيقي للنص */
function paginate(){
  const m=document.createElement('div');m.className='pg';m.style.cssText=`position:fixed;left:-9999px;top:0;width:${W}px;height:${H}px;visibility:hidden`;document.body.append(m);
  const fits=p=>{const r=pageHTML(p);m.className='pg '+r.cls;m.innerHTML=r.html;const vt=m.querySelector('.vt'),inn=m.querySelector('.inner');
    return inn.scrollHeight<=inn.clientHeight+1&&vt.getBoundingClientRect().bottom<=m.querySelector('.pfoot').getBoundingClientRect().top+2;};
  const pages=[{t:'idx'}];let no=1;
  for(const s of SURAHS){
    s.page=pages.length;let from=0,first=true;
    while(from<s.v.length){
      let to=from+1;const base={t:'s',s:s.id,from,first,no};
      while(to<s.v.length&&fits({...base,to:to+1}))to++;
      let p={...base,to};
      if(!fits(p))p.sm=true;
      /* السورة القصيرة تبقى في صفحة واحدة كما في المصحف، بخط أصغر قليلًا إن لزم */
      if(first&&to<s.v.length&&s.v.length<=7&&fits({...base,to:s.v.length,sm:true})){p={...base,to:s.v.length,sm:true};to=s.v.length;}
      pages.push(p);from=to;first=false;no++;
    }
  }
  pages.push({t:'end'});m.remove();return pages;
}

function fill(el,i,cls=''){const r=pageHTML(PAGES[i]);el.className='pg '+r.cls+(cls?' '+cls:'');el.innerHTML=r.html;el.dataset.i=i;}
function fillFlap(i){const r=pageHTML(PAGES[i]);flap.innerHTML=`<div class="fs"><div class="pg ${r.cls}">${r.html}</div></div><div class="sg fsh"></div>`;}

function sizeBook(){
  const vw=innerWidth,vh=innerHeight,top=78,bot=130;
  const w=Math.floor(Math.min(vw*0.9,(vh-top-bot)*0.75,760));
  W=w;H=Math.round(w/0.75);
  document.documentElement.style.setProperty('--bw',W+'px');document.documentElement.style.setProperty('--bh',H+'px');
}
function updateBar(){const p=PAGES[idx];let t='كتاب القرآن الكريم';
  if(p&&p.t==='s')t='سورة '+SUR_BY_ID[p.s].name;else if(p&&p.t==='idx')t='الفهرس';
  $('ttl').textContent=t;ui();$('pgno').textContent=ar(idx+1)+' / '+ar(PAGES.length);store.set('page',idx);markVerse();}

/* ================= تقليب الورق: طيّة حقيقية تتبع الإصبع =================
   الكعب في اليمين (ككتاب عربي). تُسحب الصفحة من طرفها الأيسر نحو اليمين.
   C زاوية الورقة، P موضع الزاوية بعد السحب؛ خط الطيّة هو العمود المنصّف بينهما. */
const E={on:false,dir:0,C:{x:0,y:0},P:{x:0,y:0},busy:false};
function clipPoly(poly,f){const out=[];for(let i=0;i<poly.length;i++){const A=poly[i],B=poly[(i+1)%poly.length],fa=f(A),fb=f(B);
  if(fa>=0)out.push(A);if((fa>=0)!==(fb>=0)){const t=fa/(fa-fb);out.push([A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t]);}}return out;}
const cssPoly=pts=>pts.length<3?'polygon(0 0,0 0,0 0)':'polygon('+pts.map(p=>p[0].toFixed(1)+'px '+p[1].toFixed(1)+'px').join(',')+')';
function constrain(P){const C=E.C,Sn={x:W,y:C.y},Sf={x:W,y:H-C.y},R=Math.hypot(W,H);
  let dx=P.x-Sn.x,dy=P.y-Sn.y,d=Math.hypot(dx,dy);if(d>W){P.x=Sn.x+dx/d*W;P.y=Sn.y+dy/d*W;}
  dx=P.x-Sf.x;dy=P.y-Sf.y;d=Math.hypot(dx,dy);if(d>R){P.x=Sf.x+dx/d*R;P.y=Sf.y+dy/d*R;}return P;}
function drawCurl(){
  const C=E.C,P=E.P,M={x:(C.x+P.x)/2,y:(C.y+P.y)/2};let nx=C.x-P.x,ny=C.y-P.y;const L=Math.hypot(nx,ny);
  if(L<0.6){front.style.clipPath='none';flapW.style.display='none';shadeU.style.display='none';return;}
  nx/=L;ny/=L;flapW.style.display='block';shadeU.style.display='block';
  flapW.style.opacity=Math.max(0,Math.min(1,(2*W-P.x)/(W*.35)));
  const rect=[[0,0],[W,0],[W,H],[0,H]],side=p=>(p[0]-M.x)*nx+(p[1]-M.y)*ny;
  const lifted=clipPoly(rect,side),keep=clipPoly(rect,p=>-side(p));
  front.style.clipPath=cssPoly(keep);flap.style.clipPath=cssPoly(lifted);shadeU.style.clipPath=cssPoly(lifted);
  const dx=-ny,dy=nx,a=2*dx*dx-1,b=2*dx*dy,c=b,d=2*dy*dy-1,e=M.x-(a*M.x+c*M.y),f=M.y-(b*M.x+d*M.y);
  flap.style.transform=`matrix(${a},${b},${c},${d},${e},${f})`;
  const th=Math.atan2(ny,nx)*180/Math.PI,D=Math.hypot(W,H)*2,tr=`translate(${M.x}px,${M.y}px) rotate(${th}deg) translate(0,${-D}px)`;
  const s=Math.min(1,L/(W*.7)),half=L/2;
  sg.style.width=D+'px';sg.style.height=2*D+'px';sg.style.transform=tr;
  sg.style.background=`linear-gradient(90deg,rgba(25,15,2,${.42*(.4+.6*s)}) 0px,rgba(25,15,2,${.16*s}) ${12+28*s}px,rgba(0,0,0,0) ${26+70*s}px)`;
  const fsh=flap.querySelector('.fsh');
  if(fsh){fsh.style.width=D+'px';fsh.style.height=2*D+'px';fsh.style.transform=tr;
    fsh.style.background=`linear-gradient(90deg,rgba(40,25,5,.22) 0px,rgba(255,250,232,.38) ${Math.max(6,half*.06)}px,rgba(255,255,255,.06) ${half*.35}px,rgba(40,25,5,.16) ${half}px,rgba(40,25,5,.16) ${D}px)`;}
}
function beginTurn(dir,top){
  if(E.on)return false;
  if(dir>0&&idx>=PAGES.length-1){nudge(1);return false}
  if(dir<0&&idx<=0){nudge(-1);return false}
  E.on=true;E.dir=dir;E.C={x:0,y:top?0:H};
  if(dir>0){fill(front,idx);fill(under,idx+1);fillFlap(idx);E.P={x:0,y:E.C.y};}
  else{fill(front,idx-1);fill(under,idx);fillFlap(idx-1);E.P={x:2*W,y:E.C.y};}
  drawCurl();return true;
}
function endTurn(done){
  if(done)idx+=E.dir;
  fill(front,idx);front.style.clipPath='none';flapW.style.display='none';shadeU.style.display='none';
  E.on=false;E.busy=false;updateBar();
  if(idx+1<PAGES.length)fill(under,idx+1);
}
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function animateP(T,dur,arc){return new Promise(res=>{const S={...E.P},t0=performance.now(),lift=(E.C.y===0?1:-1)*H*.09*arc;
  (function step(now){const k=Math.min(1,(now-t0)/dur),q=ease(k);
    E.P={x:S.x+(T.x-S.x)*q,y:S.y+(T.y-S.y)*q+lift*Math.sin(Math.PI*q)};constrain(E.P);drawCurl();
    if(k<1)requestAnimationFrame(step);else res();})(t0);});}
async function turn(dir,opts={}){
  if(E.busy)return false;if(!beginTurn(dir,opts.top))return false;E.busy=true;
  const tgt=dir>0?{x:2*W,y:E.C.y}:{x:0,y:E.C.y};
  if(dir>0){E.P={x:W*.04,y:E.C.y+(E.C.y?-1:1)*H*.02};drawCurl();}
  SFX.page();await animateP(tgt,opts.fast?430:820,1);endTurn(true);return true;
}
async function release(vx){
  E.busy=true;const P=E.P;let done;
  if(E.dir>0)done=P.x>W*.9||vx>.35;else done=P.x<W*1.1||vx<-.35;
  if(done&&!(E.dir>0&&P.x>W*1.85))SFX.page();
  const tgt=(E.dir>0)===done?{x:2*W,y:E.C.y}:{x:0,y:E.C.y};
  const dist=Math.abs(tgt.x-P.x)/(2*W);
  await animateP(tgt,260+520*dist,dist>.4?.6:0);
  if(E.dir>0)endTurn(done);else{ if(done){endTurn(true);} else {E.dir=0;endTurn(false);} }
}
function nudge(dir){book.animate([{transform:'none'},{transform:`translateX(${dir>0?-10:10}px)`},{transform:'none'}],{duration:320,easing:'ease-out'});}
async function goToPage(t){if(E.busy||t===idx)return;if(Math.abs(t-idx)>2){const d=t>idx?1:-1;E.busy=true;fill(under,t);E.on=true;E.dir=d;E.C={x:0,y:H};if(d>0){fill(front,idx);fillFlap(idx);E.P={x:0,y:H};}else{fill(under,idx);fill(front,t);fillFlap(t);E.P={x:2*W,y:H};}drawCurl();SFX.page();await animateP(d>0?{x:2*W,y:H}:{x:0,y:H},760,1);idx=t-d;endTurn(true);return;}const dir=t>idx?1:-1;let n=Math.abs(t-idx);while(n-->0){await turn(dir,{fast:true});}}

/* اللمس: سحب أفقي يقلّب، ونقرة على الحافة تقلّب، ونقرة على آية تفتح مشاهدها */
let G=null;
leaf.addEventListener('pointerdown',e=>{
  if(!document.body.classList.contains('reading')||E.busy)return;
  const r=leaf.getBoundingClientRect();G={id:e.pointerId,x0:e.clientX-r.left,y0:e.clientY-r.top,t0:performance.now(),r,drag:false,hist:[],tgt:e.target};
});
leaf.addEventListener('pointermove',e=>{
  if(!G||e.pointerId!==G.id)return;const lx=e.clientX-G.r.left,ly=e.clientY-G.r.top,dx=lx-G.x0,dy=ly-G.y0;
  if(!G.drag){if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)*1.1){
      const dir=dx>0?1:-1;if(!beginTurn(dir,G.y0<H/2)){G=null;return}
      G.drag=true;try{leaf.setPointerCapture(e.pointerId)}catch(_){}hideTip();}else return;}
  G.hist.push([performance.now(),lx]);if(G.hist.length>6)G.hist.shift();
  E.P=E.dir>0?{x:Math.max(0,2*(lx-G.x0)),y:E.C.y+dy*.55}:{x:Math.min(2*W,2*W-2*(G.x0-lx)),y:E.C.y+dy*.55};
  constrain(E.P);drawCurl();e.preventDefault();
});
function pointerEnd(e){
  if(!G||e.pointerId!==G.id)return;const g=G;G=null;
  if(g.drag){let vx=0;const h=g.hist;if(h.length>1){const a=h[0],b=h[h.length-1];vx=(b[1]-a[1])/Math.max(1,b[0]-a[0]);}release(vx);return;}
  if(performance.now()-g.t0>600)return;
  const go=g.tgt.closest&&g.tgt.closest('[data-go]');if(go){const s=SUR_BY_ID[+go.dataset.go];goToPage(s.page);return;}
  const v=g.tgt.closest&&g.tgt.closest('.v');
  if(v&&g.x0>W*.12&&g.x0<W*.9){if(playing())reciteFrom(+v.dataset.s,+v.dataset.v,{noBism:true});else openScene(+v.dataset.s,+v.dataset.v);return;}
  if(g.x0<W*.24){turn(1,{top:g.y0<H/2});hideTip();}else if(g.x0>W*.8)turn(-1,{top:g.y0<H/2});
}
leaf.addEventListener('pointerup',pointerEnd);leaf.addEventListener('pointercancel',e=>{if(G&&G.drag){G=null;release(0)}else G=null;});
addEventListener('keydown',e=>{if(LV.on)return;if(e.key==='ArrowLeft')turn(1);else if(e.key==='ArrowRight')turn(-1);});

/* ================= ذرّات الضوء في المشهد الخلفي ================= */
function dustLoop(cv,count,opts){const c=cv.getContext('2d');let w,h,dpr,P=[];
  function rs(){dpr=Math.min(2,devicePixelRatio||1);w=cv.clientWidth;h=cv.clientHeight;cv.width=w*dpr;cv.height=h*dpr;c.setTransform(dpr,0,0,dpr,0,0);
    P=Array.from({length:count},()=>({x:Math.random()*w,y:Math.random()*h,r:opts.r[0]+Math.random()*(opts.r[1]-opts.r[0]),vx:(Math.random()-.5)*opts.v,vy:-Math.random()*opts.v-opts.rise,a:Math.random()*6.28,s:.4+Math.random()*.6}));}
  rs();addEventListener('resize',rs);let run=true,last=performance.now();
  (function f(now){if(!run)return requestAnimationFrame(f);const dt=Math.min(50,now-last)/16.7;last=now;c.clearRect(0,0,w,h);
    for(const p of P){p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=.02*dt;if(p.y<-10){p.y=h+10;p.x=Math.random()*w}if(p.x<-10)p.x=w+10;if(p.x>w+10)p.x=-10;
      const al=opts.alpha*(.45+.55*Math.sin(p.a))*p.s;const g=c.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*3);g.addColorStop(0,`rgba(${opts.col},${al})`);g.addColorStop(1,`rgba(${opts.col},0)`);
      c.fillStyle=g;c.beginPath();c.arc(p.x,p.y,p.r*3,0,6.283);c.fill();}
    requestAnimationFrame(f);})(last);
  return{set run(v){run=v},resize:rs};}

/* ================= المقدمة: كتاب ثلاثي الأبعاد يُفتح باللمس ================= */
let introDone=false,opening=false,has3D=false;const C3=$('c3');
async function playIntro(){
  introDone=false;opening=false;idx=1;fill(front,1);fill(under,2);
  if(!has3D){finishIntro();return}
  document.body.classList.remove('reading');document.body.classList.add('intro3');C3.hidden=false;C3.style.opacity=1;$('intro').hidden=false;
  B3D.start({sound:{cover:()=>SFX.cover(),page:()=>SFX.page()}});
  await sleep(500);if(opening)return;$('icap').classList.add('on');
  await sleep(1300);if(opening)return;$('ihint').classList.add('on');$('skip').classList.add('on');
}
function ripple(x,y){const d=document.createElement('div');d.className='ripple';d.style.left=x+'px';d.style.top=y+'px';document.body.append(d);setTimeout(()=>d.remove(),900);}
if(window.B3D)B3D.onTap=(x,y)=>{if(introDone||opening)return;opening=true;SFX.unlock();ripple(x,y);
  ['ihint','skip','icap'].forEach(k=>$(k).classList.remove('on'));
  B3D.open(front.getBoundingClientRect(),finishIntro);};
function finishIntro(){
  if(introDone)return;introDone=true;opening=true;document.body.classList.add('reading');document.body.classList.remove('intro3');
  C3.style.opacity=0;setTimeout(()=>{if(introDone){B3D&&B3D.stop();C3.hidden=true;$('intro').hidden=true;}},900);
  store.set('seen',1);updateBar();
  if(!store.get('turned',0)){$('tip').classList.add('on');setTimeout(hideTip,9000);}
}
function hideTip(){$('tip').classList.remove('on');store.set('turned',1);}
$('skip').onclick=e=>{e.stopPropagation();opening=true;finishIntro();};

/* ================= التلاوة ================= */
/* القارئ: المجلد، الاسم، الوصف، السرعة الابتدائية (0 بطيئة، 2 عاديّة)، وهل يعيد الآيات */
const READERS=[['Husary_128kbps','الحصري · مرتَّل','بطيء واضح، لا يعيد',2],['Karim_Mansoori_40kbps','كريم منصوري · إيران','الأبطأ، خاشع، لا يعيد إلا في آيتين',2],['Parhizgar_48kbps','شهريار پرهيزگار · إيران','واضح للتعليم والحفظ، لا يعيد',0],
  ['Abdul_Basit_Murattal_192kbps','عبد الباسط · مرتَّل','قد يعيد في بعض الآيات',0],['Minshawy_Mujawwad_192kbps','المنشاوي · مجوَّد','يعيد الآيات كثيرًا',0],['Husary_Mujawwad_64kbps','الحصري · مجوَّد','يعيد في بعض الآيات',0]];
const LOCAL=new Set(READERS.slice(0,3).map(r=>r[0]));
let rdi=store.get('reader2',0);if(!(rdi>=0&&rdi<READERS.length))rdi=0;
const verseURL=(key,s,v)=>(LOCAL.has(key)?'audio/':'https://raw.githubusercontent.com/iptvchecker/content-everyayah/main/data/')+key+'/'+pad(s)+pad(v+1)+'.mp3';
const verseURLs=(s,v)=>{const k=READERS[rdi][0],u=verseURL(k,s,v);return LOCAL.has(k)?[u]:['https://everyayah.com/data/'+k+'/'+pad(s)+pad(v+1)+'.mp3',u];};
const rdList=()=>READERS.map((r,i)=>`<button type="button" data-r="${i}" class="rdb ${i===rdi?'on':''}"><b>${r[1]}</b><small>${r[2]}</small></button>`).join('');
const wordURL=(s,v,w)=>`https://audio.qurancdn.com/wbw/${pad(s)}_${pad(v+1)}_${pad(w+1)}.mp3`;
const A=new Audio();A.preload='auto';
/* ================= مشغّل التلاوة =================
   RC: الآية الحالية؛ paused: متوقّفة مؤقتًا. كل تشغيل جديد يلغي ما قبله. */
let RC=null,rTok=0,rCancel=null,repeat=store.get('rep',false);
const verseOn=(p,s,v)=>p&&p.t==='s'&&p.s===s&&v>=p.from&&v<p.to;
const playing=()=>!!RC&&!RC.paused;
function markVerse(){document.querySelectorAll('#front .v').forEach(el=>el.classList.toggle('cur',!!RC&&+el.dataset.s===RC.s&&+el.dataset.v===RC.v));}
/* الصفحة تتبع الآية */
async function follow(){
  if(!RC)return;const t=PAGES.findIndex(p=>verseOn(p,RC.s,RC.v));if(t<0)return;
  if(document.hidden){if(!E.on&&!E.busy){idx=t;fill(front,idx);if(idx+1<PAGES.length)fill(under,idx+1);updateBar();}return;}
  for(let n=0;n<30&&(E.busy||E.on);n++)await sleep(100);
  if(RC&&!verseOn(PAGES[idx],RC.s,RC.v)){const q=PAGES.findIndex(p=>verseOn(p,RC.s,RC.v));if(q>=0)await goToPage(q);}markVerse();
}
/* يشغّل ملف آية واحدة: end | fail | cancel */
function playFile(s,v){return new Promise(res=>{
  if(rCancel)rCancel();const urls=verseURLs(s,v),T=TRIM[READERS[rdi][0]],tr=T&&T[s]&&T[s][v];let k=0,done=false,tm=0;
  const fin=x=>{if(done)return;done=true;clearTimeout(tm);A.onended=A.onerror=A.ontimeupdate=A.onloadedmetadata=A.onplaying=null;rCancel=null;res(x);};
  rCancel=()=>{fin('cancel');try{A.pause()}catch(_){}};
  const bad=()=>{if(done)return;k++;if(k>=urls.length)fin('fail');else load();};
  const load=()=>{clearTimeout(tm);A.src=urls[k];tm=setTimeout(()=>{if(!RC||RC.paused)return;bad();},9000);
    if(!RC||!RC.paused)A.play().catch(e=>{if(!done&&e&&e.name==='NotAllowedError')pauseRecite();});};
  A.onplaying=()=>{clearTimeout(tm);if(RC&&RC.loading){RC.loading=false;ui();}};
  A.onloadedmetadata=()=>{clearTimeout(tm);if(tr&&tr[0]>500)try{A.currentTime=(tr[0]-250)/1000}catch(_){}};
  A.onended=()=>fin('end');A.onerror=bad;
  A.ontimeupdate=()=>{const t=A.currentTime*1000;if(tr){for(let q=2;q<tr.length;q+=2)if(t>tr[q]+250&&t<tr[q+1]-600){A.currentTime=(tr[q+1]-250)/1000;return;}if(t>tr[1]+450){A.pause();fin('end');return;}}
    const a=tr?tr[0]:0,b=tr?tr[1]:(A.duration||1)*1000;$('plb').style.width=Math.max(0,Math.min(100,(t-a)/(b-a)*100))+'%';};
  load();});}
const PT=new Track(A);
/* تلاوة متصلة من آية إلى آخر السورة؛ وتتبعها الصفحة والعنوان */
async function playSpan(s,v,only){
  if(rCancel)rCancel();let go=null,done=false,iv=0;const fin=x=>{if(done)return;done=true;clearInterval(iv);A.ontimeupdate=A.onplaying=A.onended=null;rCancel=null;go(x);};
  const pr=new Promise(r=>go=r);rCancel=()=>{fin('cancel');PT.id++;try{A.pause()}catch(_){}};
  A.onended=A.onerror=A.onloadedmetadata=null;
  const ok=PT.has(READERS[rdi][0],s,v)&&!only||await PT.open(READERS[rdi][0],s,v,only);if(done)return pr;if(!ok){done=true;rCancel=null;return playFile(s,v);}
  const lead=x=>PT.base[x]+Math.max(0,PT.d[x].tr[0]-250);PT.seek(lead(v));A.playbackRate=1;
  const loop=()=>{if(done||!RC)return;PT.tick();const last=only||PT.done&&RC.v+1>=PT.next;
    if(!only){if(repeat){if(PT.tail(RC.v)){PT.seek(lead(RC.v));if(A.ended||A.paused&&!RC.paused)A.play().catch(()=>{});}}else{const n=PT.at();if(n!==RC.v){RC.v=n;ui();follow();}}}
    if((only||last&&!repeat)&&PT.tail(only?v:RC.v)){A.pause();fin('end');return;}
    const q=only?v:RC.v,d=PT.d[q];if(d)$('plb').style.width=Math.max(0,Math.min(100,(PT.t()-PT.base[q]-d.tr[0])/(d.tr[1]-d.tr[0])*100))+'%';};
  A.ontimeupdate=loop;A.onended=loop;iv=setInterval(loop,60);A.onplaying=()=>{if(RC&&RC.loading){RC.loading=false;ui();}};
  if(!RC||!RC.paused)A.play().catch(e=>{if(!done&&e&&e.name==='NotAllowedError')pauseRecite();});
  return pr;
}
async function reciteFrom(s,v,o={}){
  const my=++rTok,S=SUR_BY_ID[s];RC={s,v,paused:false,loading:true};ui();follow();
  if(v===0&&s!==1&&!o.noBism){RC.bism=true;ui();const r=await playSpan(1,0,true);if(my!==rTok)return;RC.bism=false;RC.loading=true;ui();if(r==='cancel')return;}
  const r=await playSpan(s,v);if(my!==rTok||r==='cancel')return;
  if(r==='fail'){RC.paused=true;RC.loading=false;RC.dead=true;ui();toast('تعذّر تشغيل التلاوة، تحقّق من الإنترنت ثم اضغط تشغيل');return;}
  if(repeat){reciteFrom(s,RC.v,{noBism:true});return;}
  if(RC.v+1<S.v.length)reciteFrom(s,RC.v+1,{noBism:true});else{const q=SURAHS[SURAHS.indexOf(S)+1];if(q)reciteFrom(q.id,0);else stopRecite();}
}
function pauseRecite(){if(!RC||RC.paused)return;RC.paused=true;RC.loading=false;try{A.pause()}catch(_){}ui();}
function stopRecite(){rTok++;if(rCancel)rCancel();RC=null;ui();}
function playBtn(){
  if(playing()){pauseRecite();return}
  const p=PAGES[idx];
  if(RC&&!RC.dead&&rCancel&&(p.t!=='s'||verseOn(p,RC.s,RC.v))){RC.paused=false;ui();A.play().catch(()=>reciteFrom(RC.s,RC.v,{noBism:true}));follow();return;}
  if(RC&&RC.dead&&verseOn(p,RC.s,RC.v)){reciteFrom(RC.s,RC.v,{noBism:true});return;}
  if(p.t==='s')reciteFrom(p.s,p.from);else if(RC)reciteFrom(RC.s,RC.v);else reciteFrom(1,0);
}
/* الآية التالية / السابقة: تعمل أثناء التلاوة وأثناء التوقف */
function step(d){
  const p=PAGES[idx];if(!RC){if(p.t!=='s'){reciteFrom(1,0);return}reciteFrom(p.s,p.from,{noBism:true});return;}
  let S=SUR_BY_ID[RC.s],v=RC.v+d,i=SURAHS.indexOf(S);
  if(v<0){if(!i){v=0}else{S=SURAHS[i-1];v=S.v.length-1;}}else if(v>=S.v.length){if(i+1>=SURAHS.length){toast('هذه آخر آية في الكتاب');return}S=SURAHS[i+1];v=0;}
  reciteFrom(S.id,v,{noBism:d<0});
}
function ui(){
  const pl=playing(),p=PAGES[idx],S=RC?SUR_BY_ID[RC.s]:p&&p.t==='s'?SUR_BY_ID[p.s]:null;
  $('plp').innerHTML=pl?IC.pause:IC.play;$('plp').setAttribute('aria-label',pl?'إيقاف مؤقت':'تشغيل التلاوة');$('plp').classList.toggle('ld',!!(RC&&RC.loading&&pl));
  document.body.classList.toggle('reciting',pl);if(!RC)$('plb').style.width='0';
  $('plt').innerHTML=RC?(RC.bism?'البسملة · سورة '+S.name:`سورة ${S.name} · الآية <b>${ar(RC.v+1)}</b> من ${ar(S.v.length)}`)+(RC.paused?' <i>متوقّفة</i>':'')+' ▾':S?`سورة ${S.name} · اختر آية ▾`:'اضغط للتلاوة من أول الكتاب';
  $('pls').disabled=!RC&&!S;markVerse();
  if('mediaSession' in navigator&&RC){try{navigator.mediaSession.metadata=new MediaMetadata({title:'سورة '+S.name+' · الآية '+ar(RC.v+1),artist:READERS[rdi][1],artwork:[{src:'icon-512.png',sizes:'512x512',type:'image/png'}]});navigator.mediaSession.playbackState=pl?'playing':'paused';}catch(_){}}
}
if('mediaSession' in navigator)[['play',()=>{if(!playing())playBtn()}],['pause',pauseRecite],['nexttrack',()=>step(1)],['previoustrack',()=>step(-1)]].forEach(([a,f])=>{try{navigator.mediaSession.setActionHandler(a,f)}catch(_){}});
$('plp').onclick=playBtn;$('pln').onclick=()=>step(1);$('plv').onclick=()=>step(-1);
$('pls').onclick=()=>{const p=PAGES[idx];let s,v;if(RC){s=RC.s;v=RC.v}else{s=p.s;v=p.from}openScene(s,v);};

/* ================= الفهرس واختيار الآية والإعدادات ================= */
/* داخل تطبيق الهاتف أو الحاسبة؛ وإلا فالمتصفّح، وفيه نعرض التنزيل */
const NATIVE=!!window.NativeApp||location.protocol==='app:',REL='https://github.com/eohua3-crypto/my-quran1-app/releases/latest/download/';
window.appBack=()=>{const o=[...document.querySelectorAll('.sheet')].filter(x=>!x.hidden).pop();if(o){if(o.id==='filmS')$('fC').click();else{o.hidden=true;$('veil').hidden=true;}return true;}if(LV.on){LV.close();return true;}return false;};
window.appPause=()=>{if(LV.on)LV.pause();};
let inst=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();inst=e;$('dlP').hidden=false;});addEventListener('appinstalled',()=>{inst=null;$('dlP').hidden=true;toast('ثُبّت التطبيق على جهازك');});
$('dlS').hidden=NATIVE;$('dlA').href=REL+'QuranBook.apk';$('dlW').href=REL+'QuranBook-Setup.exe';$('dlP').onclick=async()=>{if(!inst)return;const e=inst;inst=null;$('dlP').hidden=true;await e.prompt();};
const showSheet=id=>{document.querySelectorAll('.sheet').forEach(x=>x.hidden=true);$('veil').hidden=!id;if(id)$(id).hidden=false;};
function buildIndex(q=''){
  const n=strip(q).replace(/[أإآٱ]/g,'ا').trim(),d=n.replace(/[٠-٩]/g,c=>AR.indexOf(c));const cur=RC?RC.s:PAGES[idx]&&PAGES[idx].s;
  const L=SURAHS.filter(s=>!n||s.name.replace(/[أإآٱ]/g,'ا').includes(n)||String(s.id)===d);
  $('xList').innerHTML=L.length?L.map(s=>`<div class="xr${s.id===cur?' on':''}"><button type="button" class="xo" data-s="${s.id}"><span class="xn">${ar(s.id)}</span><span class="xm"><b>${s.name}</b><small>${s.info.replace('سبع آيات','٧ آيات').replace('أربعون آية','٤٠ آية')}</small></span></button><button type="button" class="xp" data-p="${s.id}" aria-label="تلاوة سورة ${s.name}">${IC.play}</button></div>`).join(''):'<p class="tafnote">لا توجد سورة بهذا الاسم في الكتاب حاليًّا (الفاتحة وجزء عمّ).</p>';
}
function openIndex(){$('xq').value='';buildIndex();showSheet('index');const c=$('xList').querySelector('.on');if(c)c.scrollIntoView({block:'center'});}
$('ixB').onclick=openIndex;$('ttlB').onclick=openIndex;$('xq').oninput=e=>buildIndex(e.target.value);
$('xList').onclick=async e=>{const a=e.target.closest('[data-p]'),b=e.target.closest('[data-s]');if(a){showSheet();reciteFrom(+a.dataset.p,0);return}
  if(b){showSheet();const s=+b.dataset.s;if(RC&&RC.s!==s)stopRecite();for(let n=0;n<20&&(E.busy||E.on);n++)await sleep(100);goToPage(SUR_BY_ID[s].page);}};
$('plt').onclick=()=>{const p=PAGES[idx],s=RC?RC.s:p.t==='s'?p.s:0;if(!s){reciteFrom(1,0);return}const S=SUR_BY_ID[s];$('ayT').textContent='سورة '+S.name+' · اختر الآية';
  $('ayG').innerHTML=S.v.map((_,i)=>`<button type="button" data-v="${i}" class="${RC&&RC.v===i?'on':''}">${ar(i+1)}</button>`).join('');$('ayG').dataset.s=s;showSheet('ayat');};
$('ayG').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;showSheet();reciteFrom(+$('ayG').dataset.s,+b.dataset.v,{noBism:true});};
function buildMenu(){
  $('mRec').innerHTML=rdList();
  $('sfxB').classList.toggle('on',SFX.on);$('repB').classList.toggle('on',repeat);
}
$('menuB').onclick=()=>{buildMenu();showSheet('menu');};
$('mRec').onclick=e=>{const b=e.target.closest('[data-r]');if(!b)return;rdi=+b.dataset.r;store.set('reader2',rdi);buildMenu();toast('القارئ: '+READERS[rdi][1]);
  if(RC){const {s,v,paused}=RC;if(paused)stopRecite();else reciteFrom(s,v,{noBism:true});}};
$('sfxB').onclick=()=>{SFX.on=!SFX.on;buildMenu();};
$('repB').onclick=()=>{repeat=!repeat;store.set('rep',repeat);buildMenu();toast(repeat?'ستتكرّر الآية نفسها حتى توقفها':'تتابع التلاوة إلى الآية التالية');};
$('replayIntro').onclick=()=>{showSheet();stopRecite();playIntro();};
$('fsM').onclick=()=>{showSheet();$('fsB').click();};
$('veil').onclick=()=>showSheet();
document.addEventListener('click',e=>{const c=e.target.closest('[data-close]');if(c){c.closest('.sheet').hidden=true;$('veil').hidden=true;}});
$('fsB').onclick=()=>{const d=document;if(!d.fullscreenElement){(d.documentElement.requestFullscreen||d.documentElement.webkitRequestFullscreen||(()=>{})).call(d.documentElement);}
  else (d.exitFullscreen||d.webkitExitFullscreen).call(d);};

/* ================= البدء ================= */
let rsT=0;
let lastW=innerWidth,lastH=innerHeight;
addEventListener('resize',()=>{clearTimeout(rsT);rsT=setTimeout(()=>{if(E.busy||E.on||document.activeElement===$('xq')||(innerWidth===lastW&&innerHeight===lastH))return;lastW=innerWidth;lastH=innerHeight;const keep=PAGES[idx];sizeBook();PAGES=paginate();
  let k=PAGES.findIndex(p=>keep&&p.t===keep.t&&p.s===keep.s&&(keep.t!=='s'||(keep.from>=p.from&&keep.from<p.to)));idx=k<0?0:k;
  SURAHS.forEach(s=>s.page=PAGES.findIndex(p=>p.t==='s'&&p.s===s.id&&p.first));fill(front,idx);if(idx+1<PAGES.length)fill(under,idx+1);updateBar();},200);});
async function boot(){
  sizeBook();
  const imgs=['page.jpg','page_plain.jpg'].map(n=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src='img/'+n;}));
  await Promise.race([Promise.all([document.fonts?document.fonts.ready:0,...imgs]),sleep(4000)]);
  try{await document.fonts.load('40px "Amiri Quran"');}catch(_){}
  PAGES=paginate();fill(front,1);fill(under,2);idx=1;
  try{await Promise.race([B3D.prepare(C3).then(()=>{has3D=true}),sleep(12000)]);}catch(_){has3D=false}
  dustLoop($('dust'),34,{col:'255,240,205',alpha:.5,r:[.6,1.8],v:.22,rise:.05});
  $('loader').classList.add('out');setTimeout(()=>$('loader').remove(),900);
  playIntro();
  if('serviceWorker' in navigator&&!NATIVE)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
const Q=new URLSearchParams(location.search);
if(Q.has('debug'))addEventListener('error',e=>toast('خطأ: '+e.message));
boot();
