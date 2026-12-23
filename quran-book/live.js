/* مشغّل الآية الحيّ: الآية تخرج من الصفحة ← التلاوة على المساطر ← مشهد كل كلمة ← الخلاصة */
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

const LV=(()=>{
const {S,cl,eo,eio,P,rg,mix,ln,orb,WH,GO,EM}=SCN,el=$('live'),cv=$('lc'),g=cv.getContext('2d'),rowsEl=$('lrows');
let W,H,dpr,raf=0,last=0,on=false,paused=false,ph='',pt=0,clk=0,s,vi,v,wi=-1,WR=[],rows=[],R={},bg=[[0,0,0],[0,0,0]],hist=[],seg=null,blob=null,hold=8000,recA=0,sumA=0,strips=[],tok=0,rate=store.get('rate',1),lit=-1,F=null,slow=0,cap=3.2e6;
const au=new Audio();au.preload='auto';
const pad3=pad;
function size(){dpr=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;if(W*H*dpr*dpr>cap)dpr=Math.sqrt(cap/(W*H));cv.width=W*dpr;cv.height=H*dpr;g.setTransform(dpr,0,0,dpr,0,0);}
/* توزيع الآية على سطر أو أكثر */
function layout(){
  size();const wide=W>H,avail=W*(wide?.8:.9),min=Math.max(25,Math.min(W,H)*.052);
  rowsEl.innerHTML='';const mk=(ws,last)=>{const d=document.createElement('div');d.className='lr';ws.forEach(k=>{const e=document.createElement('span');e.className='lw';e.dataset.i=k;e.textContent=v.w[k][0];d.append(e);});if(last){const n=document.createElement('span');n.className='ln';n.textContent=ar(vi+1);d.append(n);}rowsEl.append(d);return d;};
  const all=v.w.map((_,i)=>i);let fs=Math.min(W*.11,H*.085,82);rowsEl.style.fontSize=fs+'px';let d=mk(all,true),n=1;
  if(d.offsetWidth>avail){const f2=fs*avail/d.offsetWidth;if(f2>=min){fs=f2;rowsEl.style.fontSize=fs+'px';}
    else{for(n=2;n<=4;n++){rowsEl.innerHTML='';const len=v.w.map(w=>strip(w[0]).length+1.5),tot=len.reduce((a,b)=>a+b),out=[[]];let c=0;all.forEach(k=>{if(out[out.length-1].length&&c+len[k]/2>tot/n*out.length&&out.length<n)out.push([]);out[out.length-1].push(k);c+=len[k];});
      fs=Math.min(W*.095,H*.07,62);rowsEl.style.fontSize=fs+'px';const ds=out.map((o,i)=>mk(o,i===out.length-1)),mw=Math.max(...ds.map(x=>x.offsetWidth));if(mw>avail){fs*=avail/mw;rowsEl.style.fontSize=fs+'px';}if(fs>=min)break;}}}
  rows=[...rowsEl.children];n=rows.length;F={fs,n,wide,lh:fs*1.75};
  rows.forEach(r=>{r.style.left=(W-r.offsetWidth)/2+'px';});
  WR=[];rows.forEach((r,ri)=>r.querySelectorAll('.lw').forEach(e=>{WR[+e.dataset.i]={x:r.offsetLeft+e.offsetLeft,w:e.offsetWidth,r:ri,e};}));
  const top=Math.max(54,H*.06);
  F.y={rec:i=>n===1?H*(wide?.2:.27):H*(wide?.12:.13)+i*H*(n===2?.4:.76/n),word:i=>top+i*(F.lh*.98),sum:i=>n===1?H*(wide?.09:.16):H*.08+i*H*(n===2?.27:.6/n)};
  F.colH=n===1?H*(wide?.86:.89)-(F.y.rec(0)+F.lh+8):H*(n===2?.4:.76/n)-F.lh-26;
  F.stH=n===1?H*(wide?.26:.3):H*(n===2?.27:.6/n)-F.lh-46;
  const infoY=F.y.word(n-1)+F.lh+Math.min(46,H*.045);const info=$('linfo');info.style.top=infoY+'px';
  F.infoY=infoY;
}
function region(){const info=$('linfo'),y=Math.min(H*.6,F.infoY+info.offsetHeight+H*.035),b=H-Math.max(78,H*.085);const h=b-y;R={x:0,y,w:W,h,u:Math.min(W,h*1.5)/100,fs:Math.max(14,Math.min(21,Math.min(W,H)*.026))};}
const pose=(k,anim=true)=>rows.forEach((r,i)=>{r.style.transition=anim?'transform 1.1s cubic-bezier(.5,.05,.15,1)':'none';r.style.transform=`translateY(${F.y[k](i)}px)`;});

/* الصوت: ملف الآية كاملًا، ثم مقطع كل كلمة منه */
const rdKey=()=>TIMING[READERS[rdi][0]]?READERS[rdi][0]:null;
async function loadAudio(my){
  const f=READERS[rdi][0]+'/'+pad(s.id)+pad(vi+1)+'.mp3';seg=null;{const st=rdKey()&&TIMING[rdKey()][s.id]&&TIMING[rdKey()][s.id][vi],tr=trim();if(st)seg=st.map((a,k)=>[a,k+1<st.length?st[k+1]:Math.max(a+400,tr?tr[1]:a+1500)]);}blob=null;
  const urls=['https://raw.githubusercontent.com/iptvchecker/content-everyayah/main/data/'+f];
  for(const u of urls){try{const r=await fetch(u);if(!r.ok)continue;const b=await r.blob();if(my!==tok)return;if(blob)URL.revokeObjectURL(blob);blob=URL.createObjectURL(b);au.src=blob;await new Promise((ok,no)=>{au.onloadedmetadata=ok;au.onerror=no;setTimeout(ok,4000);});return;}catch(_){}}
  if(my!==tok)return;au.src='https://everyayah.com/data/'+f;await new Promise(ok=>{au.onloadedmetadata=()=>{blob='x';ok()};au.onerror=ok;setTimeout(ok,5000);});
}
function segs(){if(seg)return seg;const tr=trim(),d0=(isFinite(au.duration)&&au.duration>0?au.duration*1000:v.w.length*1100+600),L=v.w.map(w=>strip(w[0]).length+1),t=L.reduce((a,b)=>a+b),a0=tr?tr[0]:250,d=(tr?tr[1]:d0-600)-a0;let c=a0;return v.w.map((_,i)=>{const e=c+d*L[i]/t,o=[c,e];c=e;return o;});}
const trim=()=>{const r=TRIM[READERS[rdi][0]];return r&&r[s.id]&&r[s.id][vi]||null;};
let clip=null;
/* صوت الكلمة في الشرح: تسجيل مستقل لكل كلمة؛ فإن تعذّر فمقطعها من تلاوة الآية */
const aw=new Audio();aw.preload='auto';const pre=new Audio();pre.preload='auto';let wt=0,wtm=0;
function playWord(i){
  const my=++wt;clip=null;clearTimeout(wtm);try{au.pause();aw.pause();}catch(_){}
  const fb=()=>{if(my!==wt||ph!=='word')return;clearTimeout(wtm);aw.onerror=null;try{aw.pause()}catch(_){}cut(i);};
  aw.onerror=fb;aw.onplaying=()=>clearTimeout(wtm);aw.src=wordURL(s.id,vi,i);wtm=setTimeout(fb,4500);
  if(!paused)aw.play().catch(e=>{if(e&&e.name==='NotAllowedError')clearTimeout(wtm);});
  if(i+1<v.w.length)pre.src=wordURL(s.id,vi,i+1);
}
function cut(i){if(!blob)return;const q=segs()[i];try{au.currentTime=Math.max(0,q[0]/1000-.03);clip=q[1]/1000+.06;au.volume=1;au.play().catch(()=>{});}catch(_){}}
const hush=()=>{wt++;clearTimeout(wtm);clip=null;aw.onerror=null;try{aw.pause();au.pause();}catch(_){}};

/* الأطوار */
function go(p){ph=p;pt=0;el.dataset.ph=p;}
async function open(sid,i,from){
  s=SUR_BY_ID[sid];const first=!on;on=true;el.hidden=false;document.body.classList.add('live');await start(i,from,first);if(!raf){last=performance.now();raf=requestAnimationFrame(frame);}
}
async function start(i,from,first){
  const my=++tok;vi=i;v=s.v[vi];wi=-1;lit=-1;hist=[];recA=0;sumA=0;strips=[];hush();
  setPaused(false);$('lsum').classList.remove('on');$('linfo').classList.remove('on');$('lcount').textContent='';
  layout();el.classList.remove('show');const ref=$('lref');ref.textContent='سورة '+s.name+' · الآية '+ar(vi+1);
  /* تنطلق من موضعها على الورقة */
  if(from&&first){const c=from.getBoundingClientRect(),cy=c.top+c.height/2,sc=Math.max(.35,Math.min(1,(parseFloat(getComputedStyle(from).fontSize)||20)/F.fs));
    rows.forEach((r,k)=>{r.style.transition='none';r.style.transform=`translate(0,${cy-F.lh/2+(k-(F.n-1)/2)*F.lh*sc}px) scale(${sc})`;});from.classList.add('lifted');setTimeout(()=>from.classList.remove('lifted'),2500);}
  else{pose('rec',false);rowsEl.animate([{opacity:0},{opacity:1}],{duration:700});}
  void el.offsetWidth;el.classList.add('show');bg=[[3,3,8],[3,3,8]];go('lift');
  ref.style.top=(F.y.rec(0)-F.fs*.25-24)+'px';
  setTimeout(()=>{if(my===tok&&(ph==='lift'||ph==='rec'))pose('rec');},first?650:20);
  F.ready=false;await loadAudio(my);if(my===tok)F.ready=true;
}
function toRec(){go('rec');clip=null;if(blob){const tr=trim();F.tr=tr;au.currentTime=tr?Math.max(0,tr[0]/1000-.25):0;au.play().then(()=>{F.play=true}).catch(()=>{F.play=false});F.play=true;}else F.play=false;}
function word(i){
  if(i>=v.w.length)return toSum();if(i<0)i=0;const w=v.w[i],my=tok;
  if(ph!=='word')pose('word');$('lsum').classList.remove('on');wi=i;go('word');
  $('lcount').textContent='الكلمة '+ar(i+1)+' من '+ar(v.w.length);
  WR.forEach((q,k)=>{q.e.classList.toggle('act',k===i);q.e.classList.toggle('done',k<i);q.e.classList.remove('lit');});
  const inf=$('linfo');inf.classList.remove('on');void inf.offsetWidth;
  let d=.15;const sp=(t,c)=>t.split(' ').filter(Boolean).map(x=>`<span class="${c||''}" style="animation-delay:${(d+=.09).toFixed(2)}s">${x}</span>`).join(' ');
  $('lhd').innerHTML=sp(w.hd[0])+' '+sp(w.hd[1],'g');d=.75;
  $('lrt').innerHTML=w[2]&&w[2]!=='—'?`<span style="animation-delay:.7s">الجذر</span> <b style="animation-delay:.8s">${w[2]}</b>`:'';const same=w[1].replace(/[.،]/g,'').trim()===w.hd.join(' ').trim();$('lds').innerHTML=same?'':sp(w[1]);
  inf.classList.add('on');region();
  hist.push({k:w.sc,t:0,L:w.lb,w:w[0],R:{...R}});if(hist.length>2)hist.shift();
  hold=holdOf(w);playWord(i);
}
function toSum(){
  wi=-1;go('sum');pose('sum');hush();$('linfo').classList.remove('on');$('lcount').textContent='كلمةً كلمة';WR.forEach(q=>{q.e.classList.remove('act','lit');q.e.classList.add('done');});
  /* مقطع من مشهد كل كلمة تحت لفظها */
  strips=v.w.map((w,i)=>{const q=WR[i],sc=S[w.sc],h=F.stH,rw=Math.max(q.w*1.7,h*1.7),c=document.createElement('canvas');c.width=q.w*dpr;c.height=h*dpr;const x=c.getContext('2d');x.scale(dpr,dpr);
    const fx=w.sc==='lillah'?.66:w.sc==='hamd'?.5:w.sc==='rabb'?.72:w.sc==='wala'?.62:w.sc==='anamta'?.42:sc.fx;x.translate(-(rw*fx-q.w/2),0);sc.f(x,{x:0,y:h*.1,w:rw,h:h*.94,u:Math.min(rw,h*1.5)/100,fs:10},6.4,null,w[0]);
    x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='destination-in';const l=x.createLinearGradient(0,0,0,c.height);l.addColorStop(0,'#000');l.addColorStop(.72,'#000');l.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=l;x.fillRect(0,0,c.width,c.height);return c;});
  const m=$('lmean');let d=1;m.innerHTML=v.m.split(' ').map(x=>`<span class="${/^(لله|الله|باسم)/.test(strip(x))?'g':''}" style="animation-delay:${(d+=.07).toFixed(2)}s">${x}</span>`).join(' ');
  const y=F.y.sum(F.n-1)+F.lh+F.stH+62;$('lsum').style.top=Math.min(y,H*.72)+'px';$('lnext').hidden=vi>=s.v.length-1;setTimeout(()=>{if(ph==='sum')$('lsum').classList.add('on')},500);
}

/* المسطرة تحت كل كلمة */
function bracket(x,y,w,c,a,big,prog){if(a<=0)return;const k=big?5:4;ln(g,x,y,x+w,y,c,a,big?2:1.2);ln(g,x,y-k,x,y+k,c,a,big?2:1.2);ln(g,x+w,y-k,x+w,y+k,c,a,big?2:1.2);if(prog!=null)ln(g,x+w,y,x+w-w*prog,y,[255,240,205],a,3);}
const poseY=new Map();
function rowY(i){const m=new DOMMatrixReadOnly(getComputedStyle(rows[i]).transform);return m.m42;}
function frame(now){
  raf=requestAnimationFrame(frame);const fd=now-last;slow=fd>42&&fd<900?slow+1:Math.max(0,slow-1);if(slow>16&&cap>1e6){cap*=.55;slow=0;size();}let dt=Math.min(.05,fd/1000);last=now;if(paused)dt=0;pt+=dt;clk+=dt;
  if(ph==='lift'&&pt>1.9&&(F.ready||pt>6))toRec();
  let ta=0;
  if(ph==='rec'){const Q=segs();
    if(F.play===true){ta=au.currentTime*1000;const tr=F.tr;if(tr)for(let k=2;k<tr.length;k+=2)if(ta>tr[k]+280&&ta<tr[k+1]-420){au.currentTime=(tr[k+1]-250)/1000;break;}if(au.ended||(tr&&ta>tr[1]+350)){au.pause();F.play='done';F.end=pt;}if(pt>4&&au.currentTime===0&&!paused){F.play=false;pt=0;}}
    else if(F.play===false)ta=pt*1000;
    if(F.play==='done')ta=1e9;
    let k=-1;Q.forEach((q,i)=>{if(ta>=q[0]-60)k=i;});if(k!==lit){lit=k;WR.forEach((q,i)=>q.e.classList.toggle('lit',i<=k));}
    if((F.play==='done'&&pt-F.end>.9)||(F.play===false&&ta>Q[Q.length-1][1]+900))word(0);
  }
  if(clip&&au.currentTime>=clip){au.pause();clip=null;}
  if(ph==='word'&&pt*1000>=hold)word(wi+1);
  recA+=((ph==='rec'?1:0)-recA)*Math.min(1,dt*(ph==='rec'?2.2:3.4));sumA+=((ph==='sum'?1:0)-sumA)*Math.min(1,dt*2.6);
  /* الخلفية */
  const tc=ph==='word'?S[v.w[wi].sc].c:ph==='sum'?[[8,8,20],[26,20,48]]:[[4,4,9],[5,6,16]];for(let i=0;i<2;i++)for(let j=0;j<3;j++)bg[i][j]+=(tc[i][j]-bg[i][j])*Math.min(1,dt*2.6);
  g.globalAlpha=1;g.clearRect(0,0,W,H);const l=g.createLinearGradient(0,0,0,H);l.addColorStop(.12,rg(bg[0].map(Math.round),1));l.addColorStop(1,rg(bg[1].map(Math.round),1));g.fillStyle=l;g.fillRect(0,0,W,H);
  const Y=rows.map((_,i)=>rowY(i)+F.lh+4);
  /* أعمدة التلاوة */
  if(recA>.01){const hb=g.createLinearGradient(0,Y[0],0,H);hb.addColorStop(0,'rgba(24,34,150,0)');hb.addColorStop(1,`rgba(28,40,180,${.5*recA})`);g.fillStyle=hb;g.fillRect(0,Y[0],W,H);
    const p=ph==='rec'?eo(pt/1.4):1;WR.forEach((q,i)=>{const y=Y[q.r],h=F.colH*cl(p*1.25-i*.05),x=q.x,w=q.w,Lt=ph==='rec'?i<=lit:true;q.g=(q.g||0)+((Lt?1:0)-(q.g||0))*Math.min(1,dt*5);const a=recA;
      if(q.g>.01){const c=g.createLinearGradient(0,y,0,y+h);c.addColorStop(0,rg([255,170,80],.95*q.g*a));c.addColorStop(.22,rg([236,84,34],.8*q.g*a));c.addColorStop(.7,rg([140,32,18],.55*q.g*a));c.addColorStop(1,rg([80,14,12],.12*q.g*a));g.fillStyle=c;g.fillRect(x,y,w,h);
        const n=Math.max(4,Math.round(w/8));for(let r=1;r<=8;r++){const yy=y+h*r/9;for(let t=0;t<=n;t++)ln(g,x+w*t/n,yy-(t%4?2:4),x+w*t/n,yy+(t%4?2:4),[255,190,130],.5*q.g*a*(1-r/11),1);}
        orb(g,x+w/2,y,w*.8,[255,140,60],.55*q.g*a);}
      const c=mix(WH,[255,205,130],q.g);ln(g,x,y,x,y+h,c,(.4+.55*q.g)*a,1.3);ln(g,x+w,y,x+w,y+h,c,(.4+.55*q.g)*a,1.3);bracket(x,y,w,c,a,q.g>.5);
      const n=Math.max(4,Math.round(w/9));for(let t=1;t<n;t++)ln(g,x+w*t/n,y,x+w*t/n,y+(t%5===0?13:6),c,.75*a*p,1);
      SCN.tx(g,ar(i+1),x+w-6,y+h-9,Math.max(12,R0()),c,.85*a*cl(p*2-1),'right','"Readex Pro",sans-serif');});}
  /* مشهد الكلمة */
  hist.forEach((h,i)=>{const cur=i===hist.length-1&&ph==='word';h.t+=dt;h.a=(h.a||0)+((cur?1:0)-(h.a||0))*Math.min(1,dt*(cur?3:4.5));if(h.a<.012&&!cur)return;g.save();g.globalAlpha=h.a;S[h.k].f(g,h.R,h.t,h.L,h.w);g.restore();g.globalAlpha=1;});
  /* المساطر في طور الكلمات */
  if(ph==='word'||ph==='sum')WR.forEach((q,i)=>{const act=i===wi;q.g=(q.g||0)*(1-Math.min(1,dt*4));if(ph==='word'){bracket(q.x,Y[q.r],q.w,act?GO:WH,(act?1:i<wi?.75:.4)*(1-recA),act,act?cl(pt*1000/hold):null);SCN.tx(g,ar(i+1),q.x+q.w/2,Y[q.r]+15,Math.max(11,R0()*.85),act?GO:WH,act?1:.5,'center','"Readex Pro",sans-serif');}});
  if(sumA>.01)WR.forEach((q,i)=>{const y=Y[q.r],p=eo((pt-.7-(i*.14))/1.2),c=strips[i];if(ph!=='sum')return;bracket(q.x,y,q.w,WH,sumA,true);const n=Math.max(4,Math.round(q.w/9));for(let t=1;t<n;t++)ln(g,q.x+q.w*t/n,y,q.x+q.w*t/n,y+(t%5===0?12:6),WH,.8*sumA,1);
    if(c&&p>0){g.save();g.globalAlpha=sumA*p;g.beginPath();g.rect(q.x,y+3,q.w,F.stH*p);g.clip();g.drawImage(c,q.x,y+3,q.w,F.stH);g.restore();ln(g,q.x,y,q.x,y+F.stH*p,WH,.4*sumA,1);ln(g,q.x+q.w,y,q.x+q.w,y+F.stH*p,WH,.4*sumA,1);}
    const t=v.w[i].hd.join(' ').trim();let f=Math.max(11,R0()*.95);g.font=f+'px "Readex Pro",sans-serif';const tw=g.measureText(t).width,mx=q.w+F.fs*.2;if(tw>mx)f*=mx/tw;if(f>=6.5)SCN.tx(g,t,q.x+q.w/2,y+F.stH+18,f,WH,p*.9,'center','"Readex Pro",sans-serif');});
}
const R0=()=>Math.min(17,Math.min(W,H)*.021);
function setPaused(p){paused=p;$('lpp').textContent=p?'▶':'❚❚';$('lpp').setAttribute('aria-label',p?'تشغيل':'إيقاف مؤقت');el.classList.toggle('paused',p);if(p){au.pause();aw.pause();}else if((ph==='rec'&&F.play===true)||clip)au.play().catch(()=>{});else if(ph==='word'&&aw.src&&!aw.ended&&aw.currentTime>0)aw.play().catch(()=>{});}
function close(){tok++;on=false;ph='';hush();el.classList.remove('show');document.body.classList.remove('live');$('tafS').hidden=true;setTimeout(()=>{if(!on){el.hidden=true;cancelAnimationFrame(raf);raf=0;}},650);}
const next=()=>{hush();setPaused(false);if(ph==='lift'||ph==='rec')word(0);else if(ph==='word')word(wi+1);},prev=()=>{hush();setPaused(false);if(ph==='word')wi>0?word(wi-1):word(0);else if(ph==='sum')word(v.w.length-1);};
$('lnx').onclick=next;$('lpv').onclick=prev;$('lpp').onclick=()=>setPaused(!paused);$('lclose').onclick=close;
rowsEl.onclick=e=>{const w=e.target.closest('.lw');if(w){hush();setPaused(false);word(+w.dataset.i);}};
$('lnext').onclick=()=>start(vi+1);$('lagain').onclick=()=>start(vi);$('lback').onclick=close;
const taf=()=>{setPaused(true);const t=v.t;$('tafBody').innerHTML=(t.length?t.map(n=>`<div class="note ${n[0]}"><div class="s">${n[1]}</div><p>${n[2]}</p></div>`).join(''):'<p class="tafnote">لا توجد ملاحظة موثّقة لهذه الآية من الميزان أو الأمثل فيما جُمع حتى الآن.</p>')+'<p class="tafnote">الملاحظات مختصرة بتصرّف من تفسير الميزان للعلّامة الطباطبائي والأمثل للشيخ مكارم الشيرازي، وليست نصًّا حرفيًّا.</p>';$('tafS').hidden=false;};
$('ltaf').onclick=taf;$('ltaf2').onclick=taf;
$('lspd').onclick=()=>{rate=rate===1?.65:rate===.65?1.5:1;store.set('rate',rate);spd();if(ph==='word')hold=holdOf(v.w[wi]);};
function holdOf(w){return(w.pt?5200:Math.max(w[4]?7000:8200,4600+w[1].length*62))/rate;}
const spd=()=>$('lspd').textContent=rate===1?'السرعة: عاديّة':rate<1?'السرعة: بطيئة':'السرعة: سريعة';spd();
addEventListener('resize',()=>{if(!on)return;layout();const k=ph==='lift'?'rec':ph;pose(k,false);if(ph==='word'){WR.forEach((q,i)=>{q.e.classList.toggle('act',i===wi);q.e.classList.toggle('done',i<wi)});region();hist.forEach(h=>h.R={...R});}if(ph==='sum')toSum();});
addEventListener('keydown',e=>{if(!on)return;if(e.key==='ArrowLeft')next();else if(e.key==='ArrowRight')prev();else if(e.key==='Escape')close();else if(e.key===' ')setPaused(!paused);});
return{open,close,get on(){return on},get st(){return{ph,wi,pt,lit,play:F&&F.play,ct:au.currentTime,aw:aw.src.slice(-15),clip,cp:!au.paused}},word,toSum};
})();
function openScene(sid,vi){if(E.busy)return;pauseRecite();SFX.soft();LV.open(sid,vi,document.querySelector(`#front .v[data-s="${sid}"][data-v="${vi}"]`));}
