/* كتاب القرآن التفاعلي — نسخة 2 (منطق التطبيق) */
'use strict';
const $=id=>document.getElementById(id);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const AR='٠١٢٣٤٥٦٧٨٩';
const ar=n=>String(n).replace(/\d/g,d=>AR[d]);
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
    <div class="toc">${SURAHS.map(s=>`<button type="button" data-go="${s.id}"><span class="n">${ar(s.id)}</span><span class="nm">سورة ${s.name}</span><span class="mt">${s.info}${s.imgs?'':'<br>صور المشاهد قيد الإعداد'}</span></button>`).join('')}</div>
    <div class="how">المس أي آية في الصفحة لتعيش معاني كلماتها<br>واسحب طرف الصفحة الأيسر لتقليبها</div></div>`};}
  if(p.t==='end'){
    return{cls:'p-paper',html:`<div class="inner endp">${ORN}<div class="big">صدق الله العليّ العظيم</div><p>تُضاف السور إلى الكتاب تباعًا بإذن الله،<br>سورةً سورةً مع مشاهد معانيها.</p>${ORN}</div>`};}
  const s=SUR_BY_ID[p.s];let h='';
  if(p.first){h+=`<div class="cart">سورة ${s.name}</div>`;}
  h+=`<div class="inner">`;
  if(!p.first)h+=`<div class="phead"><span>سورة ${s.name}</span><span>${s.id===78?'الجزء الثلاثون':''}</span></div>`;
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
  const vw=innerWidth,vh=innerHeight,top=60,bot=46;
  const w=Math.floor(Math.min(vw*0.9,(vh-top-bot)*0.75,760));
  W=w;H=Math.round(w/0.75);
  document.documentElement.style.setProperty('--bw',W+'px');document.documentElement.style.setProperty('--bh',H+'px');
}
function updateBar(){const p=PAGES[idx];let t='كتاب القرآن الكريم';
  if(p&&p.t==='s')t='سورة '+SUR_BY_ID[p.s].name;else if(p&&p.t==='idx')t='الفهرس';
  $('ttl').textContent=t;$('pgno').textContent=ar(idx+1)+' / '+ar(PAGES.length);store.set('page',idx);markVerse();}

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
async function goToPage(t){if(E.busy||t===idx)return;const dir=t>idx?1:-1;let n=Math.abs(t-idx);while(n-->0){await turn(dir,{fast:true});}}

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
  if(v&&g.x0>W*.12&&g.x0<W*.9){openScene(+v.dataset.s,+v.dataset.v);return;}
  if(g.x0<W*.24){turn(1,{top:g.y0<H/2});hideTip();}else if(g.x0>W*.8)turn(-1,{top:g.y0<H/2});
}
leaf.addEventListener('pointerup',pointerEnd);leaf.addEventListener('pointercancel',e=>{if(G&&G.drag){G=null;release(0)}else G=null;});
addEventListener('keydown',e=>{if(!$('scene').hidden)return;if(e.key==='ArrowLeft')turn(1);else if(e.key==='ArrowRight')turn(-1);});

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

/* ================= المقدمة: الكتاب يهبط ثم يُفتح ================= */
const cover3d=$('cover3d');let introDone=false,opening=false;
const POSE_START='translateY(-115vh) rotateX(28deg) rotateZ(-9deg) scale(.58)';
const POSE_REST='translateY(-1vh) rotateX(14deg) rotateZ(-3deg) scale(.56)';
async function playIntro(){
  introDone=false;opening=false;document.body.classList.remove('reading');$('bar').style.removeProperty('opacity');
  $('intro').hidden=false;cover3d.className='';idx=0;fill(front,0);fill(under,1);
  book.style.transition='none';book.style.transform=POSE_START;book.getBoundingClientRect();book.style.transition='';
  await sleep(400);if(opening)return;$('icap').classList.add('on');
  await sleep(500);if(opening)return;book.style.transform=POSE_REST;
  await sleep(1700);if(opening)return;book.classList.add('float');$('ihint').classList.add('on');$('skip').classList.add('on');
  await sleep(store.get('seen',0)?1400:2600);if(!opening&&!introDone)fingerDemo();
}
async function fingerDemo(){
  const f=$('finger'),r=book.getBoundingClientRect(),tx=r.left+r.width*.5,ty=r.top+r.height*.52;
  const fw=f.getBoundingClientRect().width||120,fh=fw*391/360;
  const at=(x,y,s=1)=>`translate(${x-fw*.71}px,${y-fh*.98}px) scale(${s})`;
  f.style.transition='none';f.style.transform=at(innerWidth+fw,ty-innerHeight*.35);f.style.opacity='1';f.getBoundingClientRect();
  f.style.transition='transform 1.5s cubic-bezier(.3,.7,.2,1)';f.style.transform=at(tx,ty-26);
  await sleep(1550);if(opening){f.style.opacity='0';return}
  f.style.transition='transform .22s ease-in';f.style.transform=at(tx,ty,.94);await sleep(220);
  ripple(tx,ty);openBook();
  f.style.transition='transform 1.1s ease, opacity .9s';f.style.transform=at(innerWidth+fw,innerHeight+fh);f.style.opacity='0';
}
function ripple(x,y){const d=document.createElement('div');d.className='ripple';d.style.left=x+'px';d.style.top=y+'px';document.body.append(d);setTimeout(()=>d.remove(),900);}
async function openBook(){
  if(opening||introDone)return;opening=true;SFX.unlock();
  $('ihint').classList.remove('on');$('skip').classList.remove('on');$('icap').classList.remove('on');
  book.classList.remove('float');book.style.transform='none';
  await sleep(650);document.body.classList.add('reading');
  await sleep(500);SFX.cover();cover3d.classList.add('open');
  await sleep(1500);cover3d.classList.add('gone');
  await sleep(500);finishIntro();
}
function finishIntro(){
  introDone=true;opening=true;$('intro').hidden=true;cover3d.className='gone';book.classList.remove('float');book.style.transform='none';
  document.body.classList.add('reading');store.set('seen',1);updateBar();
  if(!store.get('turned',0)){$('tip').classList.add('on');setTimeout(hideTip,9000);}
}
function hideTip(){$('tip').classList.remove('on');store.set('turned',1);}
book.addEventListener('click',e=>{if(!introDone&&!opening){const r=book.getBoundingClientRect();ripple(e.clientX,e.clientY);$('finger').style.opacity='0';openBook();}});
$('skip').onclick=e=>{e.stopPropagation();opening=true;cover3d.className='open gone';finishIntro();};

/* ================= التلاوة ================= */
const READERS=[['Minshawy_Mujawwad_192kbps','المنشاوي · مجوَّد'],['Husary_Mujawwad_64kbps','الحصري · مجوَّد'],['Abdul_Basit_Murattal_192kbps','عبد الباسط · مرتَّل']];
let rdi=store.get('reader',0);if(!(rdi>=0&&rdi<READERS.length))rdi=0;
const verseURLs=(s,v)=>{const f=READERS[rdi][0]+'/'+pad(s)+pad(v+1)+'.mp3';return['https://everyayah.com/data/'+f,'https://raw.githubusercontent.com/iptvchecker/content-everyayah/main/data/'+f];};
const wordURL=(s,v,w)=>`https://audio.qurancdn.com/wbw/${pad(s)}_${pad(v+1)}_${pad(w+1)}.mp3`;
const A=new Audio();A.preload='auto';
/* يشغّل أول رابط يعمل من القائمة؛ يرجع false إن لم يعمل أيّ منها */
function playSrc(list,onEnd){return new Promise(res=>{let k=0;const tok={};A._tok=tok;
  const tryNext=()=>{if(A._tok!==tok)return res(false);if(k>=list.length)return res(false);A.onended=()=>{if(A._tok===tok&&onEnd)onEnd()};A.onerror=()=>{k++;tryNext()};A.src=list[k];
    A.play().then(()=>{if(A._tok===tok)res(true)}).catch(()=>{if(A._tok!==tok)return res(false);k++;tryNext()});};tryNext();});}
function stopAudio(){A._tok={};A.onended=null;A.onerror=null;try{A.pause()}catch(_){}}

/* تلاوة السورة كاملة في الكتاب مع تتبّع الآية */
let RC=null;
function markVerse(){document.querySelectorAll('#front .v').forEach(el=>el.classList.toggle('cur',!!RC&&+el.dataset.s===RC.s&&+el.dataset.v===RC.v));}
async function reciteFrom(s,v){
  RC={s,v};$('reciteB').classList.add('on');
  const pIdx=PAGES.findIndex(p=>p.t==='s'&&p.s===s&&v>=p.from&&v<p.to);if(pIdx>=0&&pIdx!==idx)await goToPage(pIdx);markVerse();
  const ok=await playSrc(verseURLs(s,v),()=>{const S=SUR_BY_ID[s];if(RC&&v+1<S.v.length)reciteFrom(s,v+1);else stopRecite();});
  if(!ok){stopRecite();toast('تعذّر تشغيل التلاوة الآن، تحقّق من الاتصال بالإنترنت');}
}
function stopRecite(){RC=null;stopAudio();$('reciteB').classList.remove('on');markVerse();}
$('reciteB').onclick=()=>{if(RC){stopRecite();return}const p=PAGES[idx];if(p.t==='s')reciteFrom(p.s,p.from);else reciteFrom(1,0);};

/* ================= مشهد الآية ================= */
const SC={s:null,vi:0,i:0,phase:'',paused:false,timer:0,left:0,tEnd:0};
const card=$('card'),frames=$('frames');
const motes=dustLoop($('motes'),26,{col:'255,225,150',alpha:.55,r:[.8,2.4],v:.25,rise:.18});motes.run=false;
let ambK=0;
function setAmb(src){const im=$('amb').children;ambK^=1;const a=im[ambK],b=im[ambK^1];if(src){a.src=src;a.classList.add('on');}else a.classList.remove('on');b.classList.remove('on');}
function addFrame(w,dur){
  const fr=document.createElement('div');const k=1+Math.floor(Math.random()*4);
  if(w[3]){fr.className='fr k'+k;fr.innerHTML=`<img src="img/${w[3]}.jpg" alt="">`;setAmb('img/'+w[3]+'.jpg');}
  else{fr.className='fr ty';fr.innerHTML=`<div class="tw">${w[0]}</div>`;setAmb('');}
  card.classList.toggle('tyw',!w[3]);fr.style.setProperty('--d',(dur/1000+2)+'s');frames.append(fr);fr.getBoundingClientRect();fr.classList.add('on');
  const old=[...frames.children].slice(0,-1);setTimeout(()=>old.forEach(o=>o.remove()),1300);
}
function openScene(sid,vi){
  if(E.busy)return;stopRecite();SFX.soft();
  const s=SUR_BY_ID[sid];Object.assign(SC,{s,vi,i:0,phase:'',paused:false});
  const sc=$('scene');sc.hidden=false;requestAnimationFrame(()=>sc.classList.add('vis'));motes.resize();motes.run=true;
  $('scNote').textContent=s.imgs?'':'صور مشاهد هذه السورة قيد الإعداد، فتظهر كل كلمة بخطّها المذهّب إلى أن تصل الصور.';
  startVerse(vi);
}
function startVerse(vi){
  clearTimeout(SC.timer);stopAudio();const s=SC.s;SC.vi=vi;const v=s.v[vi];
  $('scTitle').textContent=`سورة ${s.name} · الآية ${ar(vi+1)}`;
  $('vline').innerHTML=v.w.map((w,i)=>`<span class="w" data-i="${i}">${w[0]}</span>`).join(' ')+` <span class="an">${ar(vi+1)}</span>`;
  $('segs').innerHTML=v.w.map(()=>'<i><b></b></i>').join('');
  card.className='';frames.innerHTML='';$('scene').classList.remove('ended');
  v.w.forEach(w=>{if(w[3]){const im=new Image();im.src='img/'+w[3]+'.jpg';}});
  $('nextV').disabled=vi>=s.v.length-1;
  setPaused(false);showWord(0);
}
async function showWord(i){
  clearTimeout(SC.timer);stopAudio();const s=SC.s,v=s.v[SC.vi],w=v.w[i];SC.i=i;SC.phase='words';card.className='';
  document.querySelectorAll('#vline .w').forEach((el,k)=>{el.classList.toggle('act',k===i);el.classList.toggle('done',k<i);});
  const segs=[...$('segs').children];segs.forEach((el,k)=>{el.classList.toggle('done',k<i);const b=el.firstElementChild;b.style.transition='none';b.style.width=k<i?'100%':'0';});
  const cap=$('cap');cap.classList.remove('in');$('cw').textContent=w[0];$('cm').textContent=w[1];$('cr').textContent=w[2]&&w[2]!=='—'?'الجذر: '+w[2]:'';
  void cap.offsetWidth;cap.classList.add('in');
  let hold=4200;addFrame(w,hold+1500);
  const tok=SC.tok={};
  const ok=await Promise.race([playSrc([wordURL(s.id,SC.vi,i)]),sleep(2500).then(()=>false)]);
  if(SC.tok!==tok||SC.phase!=='words')return;
  if(ok&&isFinite(A.duration))hold=Math.max(3800,A.duration*1000+2600);
  const b=segs[i]&&segs[i].firstElementChild;if(b){b.getBoundingClientRect();b.style.transition=`width ${hold}ms linear`;b.style.width='100%';}
  schedule(hold,()=>{if(i+1<v.w.length)showWord(i+1);else versePhase();});
}
function schedule(ms,fn){clearTimeout(SC.timer);SC.fn=fn;SC.tEnd=performance.now()+ms;SC.timer=setTimeout(fn,ms);}
async function versePhase(){
  clearTimeout(SC.timer);SC.fn=null;stopAudio();const s=SC.s,v=s.v[SC.vi];SC.phase='verse';card.className='verse';
  $('verseCap').innerHTML=`<div class="lab">الآية كاملة · المعنى</div><p>${v.m}</p>`;
  const withImg=v.w.find(w=>w[3]);addFrame(withImg||v.w[0],16000);
  document.querySelectorAll('#vline .w').forEach(el=>{el.classList.remove('act','done');});
  const weights=v.w.map(w=>strip(w[0]).length+1),tot=weights.reduce((a,b)=>a+b,0);
  const tok=SC.tok={};
  const ok=await playSrc(verseURLs(s.id,SC.vi),()=>{if(SC.tok===tok)endCard();});
  if(SC.tok!==tok)return;
  if(!ok){schedule(5200,endCard);return;}
  A.ontimeupdate=()=>{if(SC.tok!==tok||!isFinite(A.duration))return;const p=A.currentTime/A.duration*tot;let acc=0;
    document.querySelectorAll('#vline .w').forEach((el,k)=>{const a=acc;acc+=weights[k];el.classList.toggle('act',p>=a&&p<acc);el.classList.toggle('done',p>=acc);});};
}
function endCard(){
  clearTimeout(SC.timer);stopAudio();A.ontimeupdate=null;SC.phase='end';card.className='end';$('scene').classList.add('ended');
  document.querySelectorAll('#vline .w').forEach(el=>{el.classList.remove('act');el.classList.add('done');});
  $('endM').textContent=SC.s.v[SC.vi].m;
}
function setPaused(p){SC.paused=p;$('pp').textContent=p?'▶':'❚❚';$('pp').setAttribute('aria-label',p?'تشغيل':'إيقاف مؤقت');
  frames.querySelectorAll('img,.tw').forEach(el=>el.style.animationPlayState=p?'paused':'running');}
$('pp').onclick=()=>{
  if(SC.phase==='end'){startVerse(SC.vi);return}
  if(!SC.paused){setPaused(true);SC.left=Math.max(0,SC.tEnd-performance.now());clearTimeout(SC.timer);try{A.pause()}catch(_){}
    const b=$('segs').children[SC.i];if(b&&SC.phase==='words'){const bb=b.firstElementChild,wv=getComputedStyle(bb).width;bb.style.transition='none';bb.style.width=wv;}}
  else{setPaused(false);if(A.src&&A.paused&&!A.ended&&A.currentTime>0)A.play().catch(()=>{});
    if(SC.phase==='words'){const bb=$('segs').children[SC.i].firstElementChild;bb.getBoundingClientRect();bb.style.transition=`width ${SC.left}ms linear`;bb.style.width='100%';}
    if(SC.fn)schedule(SC.left,SC.fn);}
};
$('nx').onclick=()=>{const n=SC.s.v[SC.vi].w.length;if(SC.phase==='words'){setPaused(false);SC.i+1<n?showWord(SC.i+1):versePhase();}else if(SC.phase==='verse')endCard();};
$('pv').onclick=()=>{setPaused(false);if(SC.phase==='words')showWord(Math.max(0,SC.i-1));else showWord(SC.s.v[SC.vi].w.length-1);};
$('vline').onclick=e=>{const w=e.target.closest('.w');if(w){setPaused(false);showWord(+w.dataset.i);}};
$('segs').onclick=e=>{const k=[...$('segs').children].indexOf(e.target.closest('i'));if(k>=0){setPaused(false);showWord(k);}};
$('again').onclick=()=>startVerse(SC.vi);
$('nextV').onclick=()=>{if(SC.vi+1<SC.s.v.length)startVerse(SC.vi+1);};
function closeScene(){clearTimeout(SC.timer);SC.tok={};stopAudio();A.ontimeupdate=null;SC.phase='';motes.run=false;const sc=$('scene');sc.classList.remove('vis');$('tafS').hidden=true;
  setTimeout(()=>{sc.hidden=true;frames.innerHTML='';},700);}
$('scClose').onclick=closeScene;$('toBook').onclick=closeScene;
function openTaf(){const v=SC.s.v[SC.vi],t=v.t;
  $('tafBody').innerHTML=(t.length?t.map(n=>`<div class="note ${n[0]}"><div class="s">${n[1]}</div><p>${n[2]}</p></div>`).join(''):
    `<p class="tafnote">لا توجد ملاحظة موثّقة لهذه الآية من الميزان أو الأمثل فيما جُمع حتى الآن.</p>`)+
    `<p class="tafnote">الملاحظات مختصرة بتصرّف من تفسير الميزان للعلّامة الطباطبائي والأمثل للشيخ مكارم الشيرازي، وليست نصًّا حرفيًّا.</p>`;
  $('tafS').hidden=false;if(SC.phase==='words'&&!SC.paused)$('pp').click();}
$('tafB').onclick=openTaf;$('taf2').onclick=openTaf;

/* ================= القائمة ================= */
function buildMenu(){
  $('mSur').innerHTML=SURAHS.map(s=>`<button type="button" data-s="${s.id}"><b>سورة ${s.name}</b><span>${s.info}</span></button>`).join('');
  $('mRec').innerHTML=READERS.map((r,i)=>`<button type="button" data-r="${i}" class="${i===rdi?'on':''}">${r[1]}</button>`).join('');
  $('sfxB').classList.toggle('on',SFX.on);
}
$('menuB').onclick=()=>{buildMenu();$('menu').hidden=false;};
$('mSur').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;$('menu').hidden=true;goToPage(SUR_BY_ID[+b.dataset.s].page);};
$('mRec').onclick=e=>{const b=e.target.closest('[data-r]');if(!b)return;rdi=+b.dataset.r;store.set('reader',rdi);buildMenu();toast('القارئ: '+READERS[rdi][1]);};
$('sfxB').onclick=()=>{SFX.on=!SFX.on;buildMenu();};
$('replayIntro').onclick=()=>{$('menu').hidden=true;stopRecite();playIntro();};
document.addEventListener('click',e=>{const c=e.target.closest('[data-close]');if(c)c.closest('.sheet').hidden=true;});
$('fsB').onclick=()=>{const d=document;if(!d.fullscreenElement){(d.documentElement.requestFullscreen||d.documentElement.webkitRequestFullscreen||(()=>{})).call(d.documentElement);}
  else (d.exitFullscreen||d.webkitExitFullscreen).call(d);};

/* ================= البدء ================= */
let rsT=0;
addEventListener('resize',()=>{clearTimeout(rsT);rsT=setTimeout(()=>{if(E.busy||E.on)return;const keep=PAGES[idx];sizeBook();PAGES=paginate();
  let k=PAGES.findIndex(p=>keep&&p.t===keep.t&&p.s===keep.s&&(keep.t!=='s'||(keep.from>=p.from&&keep.from<p.to)));idx=k<0?0:k;
  SURAHS.forEach(s=>s.page=PAGES.findIndex(p=>p.t==='s'&&p.s===s.id&&p.first));fill(front,idx);if(idx+1<PAGES.length)fill(under,idx+1);updateBar();},200);});
async function boot(){
  if(new URLSearchParams(location.search).has('curl'))store.set('turned',1);
  sizeBook();
  const imgs=['scene.jpg','cover_tall.jpg','page.jpg','page_plain.jpg','finger.png'].map(n=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src='img/'+n;}));
  await Promise.race([Promise.all([document.fonts?document.fonts.ready:0,...imgs]),sleep(4000)]);
  try{await document.fonts.load('40px "Amiri Quran"');}catch(_){}
  PAGES=paginate();fill(front,0);fill(under,1);
  dustLoop($('dust'),34,{col:'255,240,205',alpha:.5,r:[.6,1.8],v:.22,rise:.05});
  $('loader').classList.add('out');setTimeout(()=>$('loader').remove(),900);
  playIntro();
  if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
  setTimeout(()=>SURAHS[0].v.forEach(v=>v.w.forEach(w=>{if(w[3]){const i=new Image();i.src='img/'+w[3]+'.jpg';}})),3000);
}
const Q=new URLSearchParams(location.search);
if(Q.has('debug'))addEventListener('error',e=>toast('خطأ: '+e.message));
boot().then(()=>{if(Q.has('curl')){$('skip').click();setTimeout(()=>{beginTurn(1,false);E.P={x:W*(+Q.get('curl')||.6),y:H*.8};constrain(E.P);drawCurl();},2500);}});
