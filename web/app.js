/* Al-Fahl Gaming - core */
const CREDITS='OG و MAT';
const VERSION='8.325';
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const rand=n=>Math.floor(Math.random()*n);
const pick=a=>a[rand(a.length)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
/* أيقونات SVG بدل الإيموجي في واجهة التطبيق — أجهزة أندرويد اللي ماعندهاش خط إيموجي كانت بتطلع مربعات فاضية */
const SV=(n,sz=18)=>{const P={
 back:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 share:'<path d="M12 16V4M8 8l4-4 4 4"/><path d="M5 14v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.4 9.4a2.7 2.7 0 1 1 3.7 2.5c-.7.3-1.1 1-1.1 1.8v.4"/><circle cx="12" cy="17.4" r="1.1" fill="currentColor" stroke="none"/>',
 restart:'<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v5h-5"/>',
 full:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
 shrink:'<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',
 players:'<circle cx="9" cy="8" r="3.2"/><path d="M3.6 19c0-3 2.4-5.2 5.4-5.2S14.4 16 14.4 19"/><path d="M16.2 5.4A3.1 3.1 0 0 1 16.2 11"/><path d="M17.2 14.4c2.1.6 3.4 2.3 3.4 4.6"/>',
 close:'<path d="M6 6l12 12M18 6L6 18"/>',
 star:'<path d="M12 3.6l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.9-5.2 2.9 1-5.9L3.5 9.8l5.9-.8z"/>',
 search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
 lock:'<rect x="4.5" y="10" width="15" height="10" rx="2"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10"/>',
 install:'<path d="M12 4v11M8 11l4 4 4-4"/><path d="M4 19h16"/>',
 trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5H5v2a3 3 0 0 0 3 3M16 5h3v2a3 3 0 0 1-3 3"/><path d="M12 13v4M9 20h6"/>',
 cats:'<rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="13" y="4" width="7" height="7" rx="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.6"/><rect x="13" y="13" width="7" height="7" rx="1.6"/>',
 stats:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.2"/>',
 bolt:'<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
 book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M8 7h8"/>',
 brain:'<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-1 5.8V16a3 3 0 0 0 4 2.8V20h2V4z"/><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 1 5.8V16a3 3 0 0 1-4 2.8V20h-2V4z"/>',
 cards:'<rect x="4" y="6" width="10" height="14" rx="2"/><path d="M8 3h8a2 2 0 0 1 2 2v11"/>',
 gamepad:'<rect x="3" y="8" width="18" height="10" rx="4"/><path d="M8 11v4M6 13h4"/><circle cx="16" cy="12" r="1.1" fill="currentColor" stroke="none"/><circle cx="18.4" cy="14.4" r="1.1" fill="currentColor" stroke="none"/>'
};
const on=n==='starOn', path=P[on?'star':n]||'';
return '<svg viewBox="0 0 24 24" width="'+sz+'" height="'+sz+'" fill="'+(on?'currentColor':'none')+'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px;flex:none">'+path+'</svg>'};
/* هل الجهاز بيرسم الإيموجي؟ لو لأ بنستبدلها بأيقونات SVG عشان ماتطلعش مربعات فاضية */
const EMOJI_OK=(()=>{try{const c=document.createElement('canvas').getContext('2d');c.font='20px sans-serif';const a=c.measureText('\u{1F697}').width,b=c.measureText('\uFFFF').width;return Math.abs(a-b)>1}catch(e){return true}})();
const CAT_SV={'ألعاب ذكاء':'brain','ألعاب سرعة':'bolt','ألعاب أركيد':'gamepad','ألعاب مهارة':'target','ألعاب معلومات':'book','ألعاب ورق':'cards','ألعاب جماعية':'players','ألعاب أطفال':'star','ألعاب رياضة':'bolt','ألعاب حظ':'cards'};
const catSV=cat=>SV(CAT_SV[cat]||'gamepad');
const catWord=cat=>String(cat||'').replace('ألعاب','').trim();
const catLetter=cat=>{const w=catWord(cat);return w?w.charAt(0):'ل'};
const catAvatar=(cat,sz=34)=>'<span style="display:inline-flex;width:'+sz+'px;height:'+sz+'px;align-items:center;justify-content:center;border-radius:'+Math.round(sz*0.28)+'px;background:linear-gradient(#ffd86b,#f0a72c);color:#241640;font-weight:900;font-size:'+Math.round(sz*0.55)+'px;line-height:1;flex:none">'+esc(catLetter(cat))+'</span>';
const gameIc=g=>(window.giconSvg?window.giconSvg(g,34):catAvatar(g.name||g.cat,34));
/* لو الجهاز مش بيرسم إيموجي: نشيل أي إيموجي من النصوص اللي بتترسم جوه الألعاب والنوافذ
   عشان ماتطلعش مربعات فاضية مكان الرموز. الأجهزة العادية مابتدخلش هنا خالص. */
const EMO_RE=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/gu;
const EMO_T=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/u;
const scrubEmoji=root=>{
  if(EMOJI_OK||!root||!root.nodeType)return;
  let w,n,ns=[];
  try{w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null)}catch(e){return}
  while(n=w.nextNode()){if(n.nodeValue&&EMO_T.test(n.nodeValue))ns.push(n)}
  ns.forEach(t=>{t.nodeValue=t.nodeValue.replace(EMO_RE,'').replace(/[ \t]{2,}/g,' ')});
};
const scrubAll=()=>{scrubEmoji(document.getElementById('stage'));scrubEmoji(document.getElementById('modal'));scrubEmoji(document.getElementById('top'))};
if(!EMOJI_OK){
  let t=null;
  const kick=()=>{if(t)return;t=setTimeout(()=>{t=null;scrubAll()},120)};
  try{new MutationObserver(kick).observe(document.body,{childList:true,subtree:true,characterData:true})}catch(e){}
  document.addEventListener('DOMContentLoaded',()=>setTimeout(scrubAll,50));
  setTimeout(scrubAll,120);
}
const store={get:(k,d)=>{try{const v=localStorage.getItem('fg_'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem('fg_'+k,JSON.stringify(v))}catch(e){}}};
/* تثبيت التطبيق على الشاشة الرئيسية */
let bipEvt=null,instDismissed=false;
const isStandalone=()=>{try{return (window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true}catch(e){return false}};
const isIOS=()=>{const u=navigator.userAgent||'';return /iPad|iPhone|iPod/.test(u)&&!window.MSStream};
const canInstall=()=>!isStandalone()&&!instDismissed&&!store.get('installed',false)&&(!!bipEvt||isIOS());
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();bipEvt=e;const b=document.getElementById('inst');if(b&&!instDismissed)b.classList.remove('hide')});
window.addEventListener('appinstalled',()=>{bipEvt=null;store.set('installed',1)});
function openInstallHelp(){const m=$('#modal');m.classList.remove('hide');const ios=isIOS();
  m.innerHTML=`<div class="box"><div class="huge" style="text-align:center">${SV('install',46)}</div><div class="big" style="text-align:center">ثبّت التطبيق</div>
  <p style="line-height:1.9">${ios?'على الآيفون: افتح الموقع في <b>Safari</b>، دوس زر المشاركة اللي تحت، وبعدين اختار <b>«إضافة إلى الشاشة الرئيسية»</b>.':'من قائمة المتصفح <b>⋮</b> اختار <b>«تثبيت التطبيق»</b> أو <b>«إضافة إلى الشاشة الرئيسية»</b>.'}</p>
  <p class="muted" style="font-size:12.5px">بعد التثبيت هتلاقيها على شاشتك وتفتح زي أي تطبيق، وبدون نت بعد أول فتح.</p>
  <button class="btn" id="ik">تمام</button></div>`;
  $('#ik').onclick=()=>{m.classList.add('hide');m.innerHTML=''}}
function installApp(){
  if(bipEvt){const e=bipEvt;bipEvt=null;
    try{e.prompt()}catch(_){}
    try{e.userChoice.then(r=>{if(r&&r.outcome==='dismissed')instDismissed=true;if($('#back').classList.contains('hide'))home()}).catch(()=>{})}catch(_){}
    setTimeout(()=>{try{if($('#back').classList.contains('hide'))home()}catch(_){}},500);
  } else openInstallHelp()}
window.__instDbg={canInstall,isStandalone,isIOS,hasEvt:()=>!!bipEvt};
let cleanups=[],TOK=0;
const alive=()=>{const t=TOK;return()=>t===TOK};
const onLeave=f=>cleanups.push(f);
const every=(ms,f)=>{const id=setInterval(f,ms);onLeave(()=>clearInterval(id));return ()=>clearInterval(id)};
const later=(ms,f)=>{const id=setTimeout(f,ms);onLeave(()=>clearTimeout(id));return ()=>clearTimeout(id)};
let siTrack=null;
const trackIntervals=()=>{if(siTrack)return;const ids=[],real=window.setInterval;
  window.setInterval=function(fn,ms){const id=real.call(window,fn,ms);ids.push(id);return id};
  siTrack={ids,real};
  return ()=>{const keep=(typeof SFX!=='undefined'&&SFX)?SFX.mus:null;
    ids.forEach(id=>{if(id!==keep){try{clearInterval(id)}catch(e){}}});siTrack.ids=[];window.setInterval=real;siTrack=null}};
const listen=(t,e,f,o)=>{t.addEventListener(e,f,o);onLeave(()=>t.removeEventListener(e,f,o))};
let actx;
function volNow(){const v=store.get('vol',0.7);return Math.max(0,Math.min(1,(typeof v==='number')?v:0.7))}
function masterNode(){
  actx=actx||new (window.AudioContext||window.webkitAudioContext)();
  if(actx.state==='suspended'){try{actx.resume()}catch(e){}}
  if(!actx.__mg){const g=actx.createGain();g.connect(actx.destination);actx.__mg=g}
  actx.__mg.gain.value=store.get('mute',false)?0:volNow();
  return actx.__mg;
}
function beep(f=600,d=.12,type='sine',v=.15){
  if(store.get('mute',false))return;
  if(f>=700&&d<=.16){SFX.play('good');return}
  if(f<=250&&d<=.32){SFX.play('bad');return}
  try{const o=actx.createOscillator(),g=actx.createGain();o.type=type;o.frequency.value=f;g.gain.value=v;o.connect(g);g.connect(masterNode());o.start();o.stop(actx.currentTime+d)}catch(e){}}
/* ===== Sound layer: procedural WebAudio, no audio files ===== */
const SFX={
  note(f,t0,d,type='sine',v=.12){try{const out=masterNode();const o=actx.createOscillator(),g=actx.createGain();o.type=type;o.frequency.value=f;const t=actx.currentTime+t0;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.02)}catch(e){}},
  play(n){if(store.get('mute',false))return;const s=SFX;
    if(n==='click'||n==='tap'){s.note(760,0,.045,'triangle',.05);s.note(1180,.03,.05,'sine',.03)}
    else if(n==='good'){s.note(784,0,.10,'triangle',.11);s.note(1047,.09,.16,'triangle',.10)}
    else if(n==='bad'){s.note(196,0,.14,'sawtooth',.08);s.note(147,.10,.20,'sawtooth',.07)}
    else if(n==='tick'){s.note(1200,0,.035,'square',.05)}
    else if(n==='win'){[523,659,784,1047].forEach((f,i)=>s.note(f,i*.11,.22,'triangle',.13))}
    else if(n==='lose'){[392,330,262,196].forEach((f,i)=>s.note(f,i*.16,.28,'sawtooth',.07))}
    else if(n==='coin'){s.note(988,0,.07,'square',.06);s.note(1319,.07,.16,'square',.06)}},
  mus:null,
  startMusic(){const s=SFX;if(s.mus)return;if(!store.get('music',false)||store.get('mute',false))return;const P=[262,294,330,392,440,392,330,294];let i=0;s.mus=setInterval(()=>{if(store.get('mute',false)||!store.get('music',false))return;const inGame=window.__curGame&&!document.getElementById('back').classList.contains('hide');if(inGame)return;s.note(P[i%8]*(i%16<8?1:1.5),0,.5,'sine',.045);if(i%4===0)s.note(P[0]/2,0,.9,'triangle',.05);i++},420)},
  stopMusic(){if(SFX.mus){clearInterval(SFX.mus);SFX.mus=null}}
};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button,.card,.btn,a.btn');if(b&&b.id!=='snd')SFX.play('click')},true);
(function(){let last=0;const mo=new MutationObserver(()=>{const st=document.getElementById('stage');if(!st)return;const t=Date.now();if(t-last<2500)return;const x=st.innerText||'';if(!/برافو|مبروك|كسبت|فزت|ممتاز|خلّصت/.test(x))st.__w=0;if(!/خسرت|انتهت اللعبة|Game Over|حظ أوفر/.test(x))st.__l=0;if(/برافو|مبروك|كسبت|فزت|ممتاز|خلّصت/.test(x)&&!st.__w){st.__w=1;last=t;SFX.play('win');confetti();bumpWin()}else if(/خسرت|انتهت اللعبة|Game Over|حظ أوفر/.test(x)&&!st.__l){st.__l=1;last=t;SFX.play('lose')}if(!st.__t&&/خلص الوقت|خلصت المحاولات|انتهى الوقت|انتهت المحاولات|الوقت خلص/.test(x)){st.__t=1;const rs=[...st.querySelectorAll('button')].some(b=>/تاني|من الأول|إعادة|جديد|كمل|يلا|ابدأ/.test(b.textContent||''));if(!rs&&window.__curGame&&!document.getElementById('back').classList.contains('hide')){const rb=document.createElement('button');rb.className='btn alt';rb.style.cssText='margin-top:10px';rb.textContent='🔄 العب تاني';rb.onclick=()=>{try{openGame(window.__curGame)}catch(e){}};st.appendChild(rb)}}});
  window.addEventListener('DOMContentLoaded',()=>{const st=document.getElementById('stage');if(st)mo.observe(st,{childList:true,subtree:true,characterData:true})});
  window.__sfxReset=()=>{const st=document.getElementById('stage');if(st){st.__w=0;st.__l=0;st.__t=0}}})();
if(store.get('music',false))document.addEventListener('pointerdown',()=>SFX.startMusic(),{once:true});
function confetti(){if(store.get('mute',false)&&false)return;try{const cv=document.createElement('canvas');cv.className='cfx';cv.width=innerWidth;cv.height=innerHeight;cv.style.borderRadius='0';cv.style.boxShadow='none';document.body.appendChild(cv);onLeave(()=>{try{cv.remove()}catch(e){}});const x=cv.getContext('2d'),C=['#ffd54a','#ff5252','#69f0ae','#40c4ff','#b388ff','#ff80ab'];const P=Array.from({length:90},()=>({x:cv.width/2+(Math.random()-.5)*120,y:cv.height*.35,vx:(Math.random()-.5)*11,vy:-Math.random()*11-3,s:5+Math.random()*6,c:C[Math.random()*6|0],r:Math.random()*6,vr:(Math.random()-.5)*.4}));let f=0;const id=setInterval(()=>{x.clearRect(0,0,cv.width,cv.height);P.forEach(p=>{p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/3,p.s,p.s*.6);x.restore()});if(++f>80){clearInterval(id);cv.remove()}},20)}catch(e){}}
function buzz(ms=40){try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}}
/* عداد تنازلي بسيط */
function countdown(sec,onTick,onEnd){let t=sec;onTick(t);const id=setInterval(()=>{t--;if(t>0&&t<=5){try{SFX.play('tick')}catch(e){}}onTick(t);if(t<=0){clearInterval(id);onEnd&&onEnd()}},1000);onLeave(()=>clearInterval(id));return ()=>clearInterval(id)}

/* اللاعبين (أسماء الأصحاب) */
let PL=store.get('players',[]);
const players=()=>PL;
function savePl(){store.set('players',PL)}
function openSound(){
  const m=$('#modal');m.classList.remove('hide');
  const draw=()=>{
    const vol=Math.round(volNow()*100);
    const muted=store.get('mute',false),mus=store.get('music',false);
    m.innerHTML=`<div class="box"><div class="big">الصوت</div>
      <p class="muted">الموسيقى بتشتغل في الصفحة الرئيسية، والمؤثرات جوّه الألعاب. الإعداد بيتحفظ.</p>
      <div style="display:flex;align-items:center;gap:10px;margin:10px 0">
        <span class="muted" style="font-size:13px;min-width:56px">مستوى الصوت</span>
        <input id="svol" type="range" min="0" max="100" step="5" value="${vol}" style="flex:1;accent-color:#ffd54a">
        <b class="gold" id="svolv" style="min-width:34px;text-align:center">${vol}</b>
      </div>
      <div class="row"><button class="btn ${muted?'':'alt'}" id="smute" style="flex:1">${muted?'الصوت مقفول':'الصوت شغال'}</button><button class="btn ${mus?'':'alt'}" id="smus" style="flex:1">${mus?'الموسيقى شغالة':'الموسيقى مقفولة'}</button></div>
      <button class="btn" id="sclose" style="margin-top:10px">تمام</button></div>`;
    const r=$('#svol');
    r.oninput=()=>{store.set('vol',(+r.value)/100);const l=$('#svolv');if(l)l.textContent=r.value;if(!store.get('mute',false))SFX.play('click')};
    $('#smute').onclick=()=>{store.set('mute',!store.get('mute',false));if(!store.get('mute',false))SFX.play('good');draw()};
    $('#smus').onclick=()=>{const on=!store.get('music',false);store.set('music',on);if(on){SFX.startMusic()}else{SFX.stopMusic()}draw()};
    $('#sclose').onclick=()=>{m.classList.add('hide');m.innerHTML='';home()};
  };
  draw();
}
function openPlayers(after){
  const m=$('#modal');m.classList.remove('hide');
  const draw=()=>{m.innerHTML=`<div class="box"><div class="big">${SV('players')} اللاعبين</div><p class="muted">اكتب أسماء أصحابك. الأسماء بتتحفظ وتشتغل في كل الألعاب (عجلة الحظ، الجاسوس، المافيا...).</p>
  <div class="row"><input class="t" id="pn" placeholder="اسم صاحبك" maxlength="20" style="flex:1"><button class="btn sm" id="pa">إضافة</button></div>
  <div id="pl" style="margin:10px 0">${PL.map((p,i)=>`<span class="chip">${esc(p)}<button data-i="${i}">${SV('close')}</button></span>`).join('')||'<span class="muted">لسه مفيش لاعبين</span>'}</div>
  <button class="btn" id="pd">تمام</button></div>`;
    const add=()=>{const v=$('#pn').value.trim();if(v&&PL.length<20){PL.push(v);savePl();draw();$('#pn').focus()}};
    $('#pa').onclick=add;$('#pn').onkeydown=e=>{if(e.key==='Enter')add()};
    $$('#pl button').forEach(b=>b.onclick=()=>{PL.splice(+b.dataset.i,1);savePl();draw()});
    $('#pd').onclick=()=>{m.classList.add('hide');m.innerHTML='';after&&after()};
  };draw();
}
function needPlayers(min,cb){
  if(PL.length>=min)return cb();
  $('#stage').innerHTML=`<div class="panel"><div class="huge">${SV('players',44)}</div><div class="big">محتاج ${min} لاعبين على الأقل</div><p class="muted">ضيف أسماء أصحابك الأول</p><button class="btn" id="np">إضافة لاعبين</button></div>`;
  $('#np').onclick=()=>openPlayers(()=>needPlayers(min,cb));
}

const favs=()=>store.get('favs',[])||[];
const isFav=id=>favs().indexOf(id)>=0;
function toggleFav(id){const a=favs();const i=a.indexOf(id);if(i>=0)a.splice(i,1);else a.push(id);store.set('favs',a)}
/* لعبة النهاردة + عداد الأيام */
const dkey=()=>{const d=new Date();const p=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())};
const dnum=s=>{const a=String(s).split('-').map(Number);return Math.floor(Date.UTC(a[0],a[1]-1,a[2])/86400000)};
function dailyPick(G){let h=7;const k=dkey();for(let i=0;i<k.length;i++)h=(h*31+k.charCodeAt(i))>>>0;return G[h%G.length]}
function dailyStreak(){const s=store.get('daily',null)||{last:'',n:0};const t=dkey();if(s.last===t)return s.n;if(s.last&&dnum(s.last)===dnum(t)-1)return s.n;return 0}
function markDaily(){const t=dkey();const s=store.get('daily',null)||{last:'',n:0};if(s.last===t)return s.n;const n=(s.last&&dnum(s.last)===dnum(t)-1)?s.n+1:1;store.set('daily',{last:t,n});return n}

/* عدّاد التحميل: بيبعت نوع الجهاز والعيلة واللغة وحجم الشاشة ولو التطبيق متثبت */
function apkPing(){
  try{
    var B='https://abacus.jasoncameron.dev/hit/fahl-gaming/';
    var ua=(navigator.userAgent||'').toLowerCase();
    var cls='other';
    if(/android/.test(ua))cls='android';
    else if(/iphone|ipod|ipad/.test(ua))cls='ios';
    else if(/windows/.test(ua))cls='windows';
    else if(/mac os|macintosh/.test(ua))cls='macos';
    else if(/linux|x11|cros/.test(ua))cls='linux';
    var fam='other';
    var F=[['samsung','samsung'],['sm-','samsung'],['xiaomi','xiaomi'],['redmi','xiaomi'],['poco','xiaomi'],['mi ','xiaomi'],['huawei','huawei'],['honor','huawei'],['oppo','oppo'],['cph','oppo'],['vivo','vivo'],['oneplus','oneplus'],['realme','realme'],['moto','motorola'],['pixel','pixel'],['infinix','infinix'],['tecno','tecno'],['iphone','iphone'],['ipad','ipad']];
    for(var i=0;i<F.length;i++){if(ua.indexOf(F[i][0])>=0){fam=F[i][1];break}}
    if(fam==='other'){ if(cls==='windows')fam='windows'; else if(cls==='macos')fam='macos'; else if(cls==='linux')fam='linux'; else if(cls==='android')fam='android-other'; }
    var w=Math.max((window.screen&&screen.width)||0, window.innerWidth||0);
    var sc = w>=900?'xl' : w>=600?'l' : w>=400?'m' : 's';
    var lg=(navigator.language||'en').toLowerCase().slice(0,2);
    lg = lg==='ar'?'ar' : lg==='en'?'en' : 'other';
    var pwa=false;
    try{ pwa = (window.matchMedia&&matchMedia('(display-mode: standalone)').matches) || navigator.standalone===true; }catch(e){}
    var keys=['apk-downloads-1','apk-dl-'+cls,'apk-dl-ua-'+fam,'apk-dl-sc-'+sc,'apk-dl-lang-'+lg,(pwa?'apk-dl-pwa':'apk-dl-web')];
    for(var k=0;k<keys.length;k++){
      try{fetch(B+keys[k],{keepalive:true,mode:'cors'}).catch(function(){})}catch(e){}
    }
  }catch(e){}
}

const arNum=n=>String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[+d]);
function dailyHtml(G){const g=dailyPick(G);if(!g)return'';const st=dailyStreak();
  const done=((store.get('daily',null)||{}).last||'')===dkey();
  return `<div class="panel" id="daycard" data-id="${g.id}" style="display:flex;align-items:center;gap:10px;padding:10px 12px;margin:8px 0 2px;cursor:pointer${done?';border:1px solid #69f0ae':''}">
  <div style="line-height:1;display:flex;justify-content:center">${window.giconSvg?window.giconSvg(g,40):catAvatar(g.name||g.cat,40)}</div>
  <div style="flex:1;min-width:0"><div style="font-size:12px;color:${done?'#69f0ae':'#cdbff5'}">لعبة النهاردة${done?' · خلصتها':''}${st>1?' · '+arNum(st)+' أيام ورا بعض':''}</div><b style="font-size:16px">${g.name}</b></div>
  <button class="btn sm" id="daygo" style="flex:0 0 auto">${done?'العبها تاني':'العبها'}</button></div>`}

/* الشاشة الرئيسية */
function recentHtml(){if(q||cat!=='الكل')return'';const rc=store.get('recent',[]).map(id=>window.GAMES.find(g=>g.id===id)).filter(Boolean);return rc.length?`<div class="muted" style="margin:8px 0 4px">لعبت قريب</div><div class="rcnt">${rc.map(g=>`<button class="chip rcb" data-id="${g.id}">${esc(g.name)}</button>`).join('')}</div>`:''}
function starterHtml(){
  if(q||cat!=='الكل')return '';
  if(achPlayed().length>=3)return '';
  const ids=['memory','opposites','order'];
  const gs=ids.map(id=>window.GAMES.find(g=>g.id===id)).filter(Boolean);
  if(!gs.length)return '';
  return '<div class="panel" style="margin:8px 0 2px;padding:10px 12px"><div style="font-size:13px;color:#cdbff5;margin-bottom:4px">مش عارف تبدأ منين؟ جرّب دول</div><div style="display:flex;flex-wrap:wrap;gap:6px;padding:2px 0 2px">'+gs.map(g=>'<button class="chip rcb" data-id="'+g.id+'">'+esc(g.name)+'</button>').join('')+'</div></div>';
}
const NEW_IDS=['wordchain','plural','order','timestable','hamza','tennis','punct','steps','twentyq','jewels','classify','wordsearch','sudoku','dominoes','rhythm','bridge','tower','opposite','diner','rates','weightlift','rowing','numwords','prices','directions','setclock','climb','airport','compass','knapsack'];
const isNew=id=>NEW_IDS.indexOf(id)>=0;
const IMP_IDS=['opsign','simon','evenodd','weekdays','jugs','unblock','stroop','count','rounding','fractions','equation','primes','bomber','breakout','invaders'];
const isImp=id=>IMP_IDS.indexOf(id)>=0;
const plays=()=>store.get('plays',{})||{};
function bumpPlay(id){const p=plays();p[id]=(p[id]||0)+1;store.set('plays',p);
  try{const d=store.get('days',{})||{};const k=dkey();d[k]=(d[k]||0)+1;const ks=Object.keys(d).sort();while(ks.length>40)delete d[ks.shift()];store.set('days',d)}catch(e){}
}
function weekBars(){const d=store.get('days',{})||{};const nm=['أحد','اتنين','تلات','أربع','خميس','جمعة','سبت'];const out=[];
  for(let i=6;i>=0;i--){const t=new Date();t.setDate(t.getDate()-i);const p2=n=>String(n).padStart(2,'0');
    const k=t.getFullYear()+'-'+p2(t.getMonth()+1)+'-'+p2(t.getDate());out.push({k,n:d[k]||0,label:nm[t.getDay()]})}
  return out}
const unplayedIn=a=>{const P=plays();return a.filter(g=>!(P[g.id]>0))}
/* ===== الأوسمة (إنجازات) ===== */
const achStats=()=>{const s=store.get('stats',{})||{};s.wins=s.wins||0;s.rnd=s.rnd||0;s.night=s.night||0;return s};
const achSet=s=>store.set('stats',s);
function bumpWin(){const s=achStats();s.wins++;if(new Date().getHours()<5)s.night=1;achSet(s);checkAch()}
function bumpSug(){const s=achStats();s.sug=(s.sug||0)+1;achSet(s);checkAch()}
function bumpRnd(){const s=achStats();s.rnd++;achSet(s);checkAch()}
const achPlayed=()=>{const p=plays();return Object.keys(p).filter(k=>p[k]>0)};
const achTotalPlays=()=>{const p=plays();return Object.keys(p).reduce((n,k)=>n+(p[k]||0),0)};
const achCatCount=()=>{const st=new Set();achPlayed().forEach(id=>{const g=window.GAMES.find(x=>x.id===id);if(g&&g.cat)st.add(g.cat)});return st.size};
const ACH=[
  {id:'first',ic:'🎬',n:'أول خطوة',d:'العب لعبة واحدة',need:1,cur:()=>achPlayed().length},
  {id:'ten',ic:'🔟',n:'عشر ألعاب',d:'جرّب ١٠ ألعاب مختلفة',need:10,cur:()=>achPlayed().length},
  {id:'fifty',ic:'🗺️',n:'خمسين لعبة',d:'جرّب ٥٠ لعبة مختلفة',need:50,cur:()=>achPlayed().length},
  {id:'plays50',ic:'🎯',n:'خمسين جولة',d:'العب ٥٠ جولة',need:50,cur:()=>achTotalPlays()},
  {id:'plays200',ic:'🚀',n:'مية جولة',d:'العب ٢٠٠ جولة',need:200,cur:()=>achTotalPlays()},
  {id:'win10',ic:'🥇',n:'عشر فوزات',d:'اكسب ١٠ جولات',need:10,cur:()=>achStats().wins},
  {id:'win50',ic:'🏆',n:'خمسين فوز',d:'اكسب ٥٠ جولة',need:50,cur:()=>achStats().wins},
  {id:'streak3',ic:'🔥',n:'تلاتة ورا بعض',d:'العب تحدي اليوم ٣ أيام متتابعة',need:3,cur:()=>Math.max(dailyStreak(),(store.get('daily',null)||{}).n||0)},
  {id:'streak7',ic:'⚡',n:'أسبوع كامل',d:'العب تحدي اليوم ٧ أيام متتالية',need:7,cur:()=>Math.max(dailyStreak(),(store.get('daily',null)||{}).n||0)},
  {id:'cats8',ic:'🧭',n:'لف على الأقسام',d:'العب في ٨ أقسام مختلفة',need:8,cur:()=>achCatCount()},
  {id:'fav5',ic:'⭐',n:'عندك ذوق',d:'حط ٥ ألعاب في المفضلة',need:5,cur:()=>favs().length},
  {id:'rnd10',ic:'🎲',n:'روحك حلوة',d:'افتح ١٠ ألعاب عشوائية',need:10,cur:()=>achStats().rnd},
  {id:'night',ic:'🌙',n:'سهرة',d:'اكسب جولة بعد ٢ بالليل',need:1,cur:()=>achStats().night},
  {id:'g100',ic:'💯',n:'مية لعبة',d:'جرّب ١٠٠ لعبة مختلفة',need:100,cur:()=>achPlayed().length},
  {id:'plays500',ic:'🏃',n:'خمسمية جولة',d:'العب ٥٠٠ جولة',need:500,cur:()=>achTotalPlays()},
  {id:'win100',ic:'👑',n:'مية فوز',d:'اكسب ١٠٠ جولة',need:100,cur:()=>achStats().wins},
  {id:'cats10',ic:'🗂️',n:'لفيت المكتبة',d:'العب في كل الأقسام (١٠ أقسام)',need:10,cur:()=>achCatCount()},
  {id:'fav10',ic:'💖',n:'مفضلة مليانة',d:'حط ١٠ ألعاب في المفضلة',need:10,cur:()=>favs().length},
  {id:'sug5',ic:'🎯',n:'على مزاجك',d:'العب ٥ ألعاب من اقتراحات «رشّحلي»',need:5,cur:()=>achStats().sug||0},
  {id:'games200',ic:'🧭',n:'ميتين لعبة',d:'جرّب ٢٠٠ لعبة مختلفة',need:200,cur:()=>achPlayed().length},
  {id:'plays1000',ic:'🌟',n:'ألف جولة',d:'العب ١٠٠٠ جولة',need:1000,cur:()=>achTotalPlays()},
  {id:'fav25',ic:'💫',n:'مفضلة ضخمة',d:'حط ٢٥ لعبة في المفضلة',need:25,cur:()=>favs().length},
  {id:'daily14',ic:'📅',n:'أسبوعين تحدي',d:'العب تحدي اليوم ١٤ يوم متتالي',need:14,cur:()=>Math.max(dailyStreak(),(store.get('daily',null)||{}).n||0)},
  {id:'rnd50',ic:'🎰',n:'من غير تفكير',d:'افتح ٥٠ لعبة عشوائية',need:50,cur:()=>achStats().rnd}
];
const achUnlocked=()=>ACH.filter(b=>b.cur()>=b.need).map(b=>b.id);
function nearAch(){
  let best=null,bp=-1;
  ACH.forEach(a=>{const c=Math.min(a.cur(),a.need);if(c<a.need){const p=c/a.need;if(p>bp){bp=p;best=a}}});
  return best&&bp>=0.5?best:null;
}
function achNudgeHtml(){
  const a=nearAch();if(!a)return '';
  const c=Math.min(a.cur(),a.need),left=a.need-c;
  return '<button id="achNudge" style="display:block;width:100%;text-align:center;background:#ffffff0f;border:1px solid #ffffff1a;color:#cdbff5;border-radius:12px;padding:8px 10px;font-size:12px;margin:6px 0 0;line-height:1.7">أقرب وسام: '+a.ic+' <b style="color:#ffd54a">'+a.n+'</b> — فاضل '+arNum(left)+' من '+arNum(a.need)+'</button>';
}
function achToast(txt){try{const d=document.createElement('div');
  d.className='achtoast';d.style.cssText='position:fixed;left:12px;right:12px;bottom:16px;z-index:60;background:#2a1b4d;border:1px solid #ffd54a;color:#ffd54a;padding:12px 14px;border-radius:14px;text-align:center;font-weight:700;box-shadow:0 8px 24px #0007;transition:opacity .45s';
  d.textContent=txt;document.body.appendChild(d);
  setTimeout(()=>{d.style.opacity='0';setTimeout(()=>{try{d.remove()}catch(e){}},480)},2600)}catch(e){}}
function checkAch(){try{const un=achUnlocked();const prev=store.get('seenAch',null);
  if(prev===null){store.set('seenAch',un);return}
  const fresh=un.filter(id=>prev.indexOf(id)<0);
  if(!fresh.length)return;
  store.set('seenAch',un);
  const b=ACH.find(x=>x.id===fresh[0]);
  achToast('فتحت وسام: '+b.n+(fresh.length>1?' (+'+(fresh.length-1)+')':''));
  SFX.play('coin');buzz(60)}catch(e){}}
function shareAch(){const un=achUnlocked();
  const url=APP_URL;
  const text='🏅 جبت '+un.length+' من '+ACH.length+' وسام في الفحل جيمنج 🎮\n'+ACH.filter(b=>un.indexOf(b.id)>=0).map(b=>b.ic).join(' ')+'\nالعب انت كمان: '+url;
  if(navigator.share){try{navigator.share({title:'أوسمتي',text:text}).catch(()=>{})}catch(e){}}
  else window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank')}
function openAch(){const m=$('#modal');m.classList.remove('hide');
  const un=achUnlocked();
  const card=b=>{const c=Math.min(b.cur(),b.need),ok=c>=b.need,pct=Math.round(c/b.need*100);
    return '<div class="panel" style="margin:0;padding:10px 12px;text-align:right;display:flex;gap:10px;align-items:center;'+(ok?'':'opacity:.5')+'">'+
      '<div style="font-size:26px;line-height:1;'+(ok?'':'filter:grayscale(1)')+'">'+(ok?(EMOJI_OK?b.ic:SV('trophy')):SV('lock'))+'</div>'+
      '<div style="flex:1;min-width:0"><div style="font-weight:700;font-size:15px">'+esc(b.n)+'</div>'+
      '<div class="muted" style="font-size:12px">'+esc(b.d)+'</div>'+
      '<div class="bar" style="margin:6px 0 0"><div style="height:100%;width:'+pct+'%;background:'+(ok?'#69f0ae':'#ffd54a')+';border-radius:6px"></div></div></div>'+
      '<div class="muted" style="font-size:12px;white-space:nowrap">'+c+'/'+b.need+'</div></div>'};
  m.innerHTML='<div class="box"><div class="big" style="text-align:center">'+SV('trophy')+' أوسمتي</div>'+
    '<p class="muted" style="text-align:center;margin:4px 0 10px">'+un.length+' من '+ACH.length+' وسام</p>'+
    '<div style="display:grid;gap:8px">'+ACH.map(card).join('')+'</div>'+
    '<div class="row" style="margin-top:12px;position:sticky;bottom:-18px;background:#1d1040;padding:10px 0 4px"><button class="btn sm" id="ash">'+SV('share')+' شارك أوسمتك</button><button class="btn sm alt" id="acl">تمام</button></div></div>';
  $('#ash').onclick=shareAch;
  $('#acl').onclick=()=>{m.classList.add('hide');m.innerHTML=''}}

const topCats=()=>{const P=plays(),c={};Object.keys(P).forEach(k=>{const g=window.GAMES.find(x=>x.id===k);if(g&&P[k]>0)c[g.cat]=(c[g.cat]||0)+P[k]});return Object.entries(c).sort((a,b)=>b[1]-a[1]).map(x=>x[0])};
function suggestGame(exclude){const P=plays(),G=window.GAMES,tc=topCats();
  const pickFrom=a=>{let l=a.filter(g=>g.id!==exclude);if(!l.length)l=a;return l[Math.floor(Math.random()*l.length)]};
  let pool=G.filter(g=>!P[g.id]),why='حاجة لسه مالعبتشها';
  if(tc.length){const loved=pool.filter(g=>g.cat===tc[0]);if(loved.length){pool=loved;why='من قسم بتحبه: '+tc[0]}}
  if(!pool.length){pool=G;why='لعبة من المكتبة'}
  return {g:pickFrom(pool),why}}

const CAT_IC={'ألعاب ذكاء':'','ألعاب سرعة':'','ألعاب أركيد':'','ألعاب مهارة':'','ألعاب معلومات':'','ألعاب ورق':'','ألعاب جماعية':'','ألعاب أطفال':'','ألعاب رياضة':'','ألعاب حظ':''};
function openCats(){const m=$('#modal');m.classList.remove('hide');
  const G=window.GAMES,P=plays();const c={};G.forEach(g=>{(c[g.cat]=c[g.cat]||[]).push(g)});
  const rows=Object.keys(c).map(k=>{const a=c[k],pl=a.filter(g=>P[g.id]>0).length,pct=Math.round(pl/a.length*100);
    return '<button class="btn alt" data-cat="'+esc(k)+'" style="display:block;width:100%;text-align:right;padding:10px 12px;margin:0 0 8px;background:#241a4d;border:1px solid #5c4a99">'+
      '<div class="row" style="justify-content:space-between"><b style="font-size:15px">'+(CAT_IC[k]||'')+' '+esc(k)+'</b><span class="muted" style="font-size:12px">'+a.length+' لعبة</span></div>'+
      '<div class="bar" style="margin:7px 0 0"><div style="height:100%;width:'+pct+'%;background:#ffd54a;border-radius:6px"></div></div>'+
      '<div class="muted" style="font-size:11.5px;margin-top:4px">لعبت '+pl+' من '+a.length+'</div></button>'}).join('');
  m.innerHTML='<div class="box"><div class="big" style="text-align:center">'+SV('cats')+' الأقسام</div>'+
    '<p class="muted" style="text-align:center;margin:4px 0 10px">'+G.length+' لعبة في '+Object.keys(c).length+' أقسام — دوس على أي قسم يفلتره</p>'+
    '<div>'+rows+'</div>'+
    '<div class="row" style="margin-top:6px;position:sticky;bottom:-18px;background:#1d1040;padding:10px 0 4px"><button class="btn sm alt" id="ccl">تمام</button></div></div>';
  m.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{cat=b.dataset.cat;shown=BATCH;m.classList.add('hide');m.innerHTML='';home()});
  $('#ccl').onclick=()=>{m.classList.add('hide');m.innerHTML=''}}

const APP_URL='https://al-fahl-gaming.surge.sh';
function appShareText(){return 'العب '+window.GAMES.length+' لعبة عربية مجانية على الفحل جيمنج 🎮\n'+APP_URL+'\nمجاني · من غير تحميل · يشتغل من غير نت بعد أول فتح'}
function fbCopy(t){try{const ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();document.execCommand('copy');document.body.removeChild(ta)}catch(e){}}
function openShareApp(){const m=$('#modal');m.classList.remove('hide');
  const url=APP_URL,text=appShareText();
  m.innerHTML='<div class="box" style="text-align:center"><div class="big">'+SV('share')+' شارك التطبيق</div>'+
    '<p class="muted" style="font-size:13px;margin:6px 0 10px">'+window.GAMES.length+' لعبة مجانية — ابعت اللينك لأصحابك</p>'+
    '<div style="background:#ffffff12;border:1px solid #ffffff2a;border-radius:12px;padding:10px 12px;text-align:right;font-size:12.5px;line-height:1.85;word-break:break-all">'+esc(text).split('\n').join('<br>')+'</div>'+
    '<div class="row" style="margin-top:14px"><button class="btn sm" id="swa">واتساب</button>'+(navigator.share?'<button class="btn sm alt" id="sns">مشاركة</button>':'')+'<button class="btn sm alt" id="scp">انسخ اللينك</button></div>'+
    '<div class="row" style="margin-top:8px"><button class="btn sm alt" id="scl3">تمام</button></div></div>';
  $('#swa').onclick=()=>{try{window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank')}catch(e){}};
  {const sn=$('#sns');if(sn)sn.onclick=()=>{try{navigator.share({title:'Al-Fahl Gaming',text:text,url:url}).catch(()=>{})}catch(e){}}}
  $('#scp').onclick=()=>{const b=$('#scp');const done=()=>{if(b)b.textContent='تم النسخ'};
    try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done).catch(()=>{fbCopy(text);done()})}else{fbCopy(text);done()}}catch(e){fbCopy(text);done()}};
  $('#scl3').onclick=()=>{m.classList.add('hide');m.innerHTML=''}}

function openSuggest(){const m=$('#modal');m.classList.remove('hide');
  const P=plays();const s=suggestGame(m.dataset.sug);const g=s.g;
  m.innerHTML='<div class="box" style="text-align:center"><div class="big">'+SV('target')+' رشّحلي لعبة</div>'+
    '<div style="line-height:1.25;margin:10px 0 4px;display:flex;justify-content:center">'+(window.giconSvg?window.giconSvg(g,52):catAvatar(g.name||g.cat,56))+'</div>'+
    '<div class="big" style="font-size:22px">'+esc(g.name)+'</div>'+
    '<div class="muted" style="font-size:13px;margin-top:2px">'+esc(g.cat)+' · '+(P[g.id]?('لعبتها '+P[g.id]+' مرة'):'لسه جديدة عليك')+'</div>'+
    '<p class="muted" style="font-size:13px;margin:10px 0 0">'+esc(s.why)+'</p>'+
    '<div class="row" style="margin-top:14px"><button class="btn sm" id="sgo">العبها</button><button class="btn sm alt" id="sre">'+SV('restart')+' غيّر</button></div>'+
    '<div class="row" style="margin-top:8px"><button class="btn sm alt" id="scl2">تمام</button></div></div>';
  m.dataset.sug=g.id;
  $('#sgo').onclick=()=>{m.classList.add('hide');m.innerHTML='';bumpSug();openGame(g.id)};
  $('#sre').onclick=openSuggest;
  $('#scl2').onclick=()=>{m.classList.add('hide');m.innerHTML=''}}

function openStats(){const m=$('#modal');m.classList.remove('hide');
  const G=window.GAMES,P=plays(),played=achPlayed().length,tot=achTotalPlays(),w=achStats().wins;
  const cats=new Set(G.map(g=>g.cat)).size,cc=achCatCount(),st=Math.max(dailyStreak(),(store.get('daily',null)||{}).n||0),fv=favs().length;
  const pct=G.length?Math.round(played/G.length*100):0;
  const top=Object.keys(P).filter(k=>P[k]>0).sort((a,b)=>P[b]-P[a]).slice(0,3).map(k=>{const g=G.find(x=>x.id===k);return g?'<div class="row" style="justify-content:space-between;padding:7px 0;border-bottom:1px solid #ffffff14"><span style="display:inline-flex;align-items:center;gap:6px">'+(EMOJI_OK?esc(g.icon||'')+' ':'')+esc(g.name)+'</span><b class="gold">'+P[g.id]+' جولة</b></div>':''}).join('');
  const line=(k,v)=>'<div class="row" style="justify-content:space-between;padding:7px 0;border-bottom:1px solid #ffffff14"><span class="muted">'+k+'</span><b>'+v+'</b></div>';
  m.innerHTML='<div class="box"><div class="big" style="text-align:center">'+SV('stats')+' إحصائياتي</div>'+
    '<div class="panel" style="margin:10px 0 0;padding:10px 12px"><div style="font-size:15px">لعبت <b class="gold">'+played+'</b> من <b>'+G.length+'</b> لعبة</div>'+
    '<div class="bar" style="margin:8px 0 0"><div style="height:100%;width:'+pct+'%;background:#ffd54a;border-radius:6px"></div></div>'+
    '<div class="muted" style="font-size:12px;margin-top:6px">'+pct+'٪ من المكتبة</div></div>'+
    (function(){const wk=weekBars(),sum=wk.reduce((a,b)=>a+b.n,0),mx=Math.max(1,...wk.map(x=>x.n));
      return '<div class="panel" style="margin:10px 0 0;padding:10px 12px"><div class="row" style="justify-content:space-between"><span style="font-size:13.5px">نشاطك آخر 7 أيام</span><b class="gold">'+sum+' جولة</b></div>'+
      '<div style="display:flex;align-items:flex-end;gap:6px;height:64px;margin-top:8px">'+wk.map(x=>'<div style="flex:1 1 0;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px;height:100%"><div style="width:100%;height:'+Math.round(x.n/mx*44)+'px;min-height:'+(x.n?'4':'2')+'px;background:'+(x.n?'linear-gradient(180deg,#ffd54a,#ff9800)':'#ffffff1a')+';border-radius:5px"></div><span class="muted" style="font-size:10px">'+x.label+'</span></div>').join('')+'</div></div>'})()+
    '<div class="panel" style="margin:10px 0 0;padding:6px 12px">'+line('إجمالي الجولات',tot)+line('جولات كسبتها',w)+line('أقسام جربتها',cc+' من '+cats)+line('تحدي اليوم',st>0?(''+st+' يوم ورا بعض'):'لسه مبدئتش')+line('ألعاب في المفضلة',fv)+'</div>'+
    (top?'<div class="muted" style="margin:12px 0 2px">أكتر ألعاب لعبتها</div><div class="panel" style="margin:0;padding:6px 12px">'+top+'</div>':'')+
    (played?'':'<p class="muted" style="text-align:center;margin:12px 0 0;font-size:13px">لسه مالعبتش حاجة — دوس وابدأ</p>')+
    '<div class="row" style="margin-top:12px;position:sticky;bottom:-18px;background:#1d1040;padding:10px 0 4px"><button class="btn sm" id="ssh">'+SV('share')+' شارك إحصائياتك</button><button class="btn sm alt" id="scl">تمام</button></div></div>';
  $('#ssh').onclick=()=>{const url=APP_URL;
    const text='📊 على الفحل جيمنج: لعبت '+played+' من '+G.length+' لعبة، و'+tot+' جولة 🎮\n'+url;
    if(navigator.share){try{navigator.share({title:'إحصائياتي',text:text}).catch(()=>{})}catch(e){}}
    else window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank')};
  $('#scl').onclick=()=>{m.classList.add('hide');m.innerHTML=''}}

function topHtml(G){if(q||cat!=='الكل')return'';const p=plays();const rec=store.get('recent',[]);const a=G.filter(g=>p[g.id]>0&&rec.indexOf(g.id)<0).sort((x,y)=>p[y.id]-p[x.id]).slice(0,6);return a.length>=3?`<div class="muted" style="margin:8px 0 4px">الأكثر لعباً</div><div class="rcnt">${a.map(g=>`<button class="chip rcb" data-id="${g.id}">${esc(g.name)}</button>`).join('')}</div>`:''}
let cat='الكل',q='',sort=store.get('sort','def')||'def';
let shown=60,backY=null,backShown=null;
const BATCH=60;
const norm=s=>String(s||'').replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').toLowerCase();
function buildIdx(){const G=window.GAMES;if(G.__idx)return;G.forEach(g=>{g._n={name:norm(g.name),desc:norm(g.desc||''),cat:norm(g.cat||''),id:String(g.id||'').toLowerCase()}});G.__idx=1}
function searchScore(g,qw){const n=g._n;if(!n)return 0;let s=0;
  for(let i=0;i<qw.length;i++){const w=qw[i];let b=0;
    if(n.name===w)b=100;else if(n.name.indexOf(w)===0)b=70;else if(n.name.indexOf(w)>=0)b=45;
    else if(n.id.indexOf(w)>=0)b=35;else if(n.cat.indexOf(w)>=0)b=18;else if(n.desc.indexOf(w)>=0)b=12;
    if(!b)return 0;s+=b}
  return s+(n.name.indexOf(qw[0])===0?10:0)}
const FEATURED=['chase3d'];
function featEntry(){
  if(q||cat!=='الكل')return '';
  return '<button id="featgo" style="width:100%;display:flex;align-items:center;gap:12px;padding:16px 14px;margin:8px 0 10px;text-align:right;background:linear-gradient(135deg,#4a1f6b,#8a2f6e 55%,#c0504d);border:2px solid #ffd54a;border-radius:18px;box-shadow:0 12px 28px #00000088;cursor:pointer">'
   +'<span style="flex:none;width:34px;height:34px;color:#ffd54a">'+SV('starOn')+'</span>'
   +'<span style="flex:1;min-width:0"><b style="display:block;font-size:19px;color:#fff">الألعاب المميزة</b><span style="display:block;font-size:12.5px;color:#ffd54a;margin-top:2px">ألعاب مختارة على حقها — ابدأ من هنا</span></span>'
   +'<span class="chip" style="background:#ffd54a;color:#241033;font-weight:700;flex:none">ادخل</span></button>';
}
function openFeatured(){
  const m=$('#modal');m.classList.remove('hide');
  const G=window.GAMES;
  const F=FEATURED.map(id=>G.find(g=>g.id===id)).filter(Boolean);
  const seen=store.get('promoSeen',false);
  const promo=seen?'':'<div class="panel" id="promo" style="margin:0 0 12px;background:linear-gradient(135deg,#3a1f5c,#6b2f6e);border:1px solid #ffd54a66;padding:14px">'
    +'<div style="font-size:15.5px;font-weight:700;margin-bottom:6px">الألعاب دي حاجة تانية خالص</div>'
    +'<div style="font-size:13px;line-height:1.65">دي ألعاب شغل خاص، معمولة مخصوص. لو عجبتك، قيّم التطبيق ٥ نجوم وشاركه مع أصحابك — التقييم بيفرق معانا جداً.</div>'
    +'<div class="row" style="gap:8px;margin-top:10px"><button class="btn sm" id="prshare">'+SV('share')+' شارك التطبيق</button><button class="btn sm alt" id="prok">تمام</button></div></div>';
  const cards=F.map(g=>'<button class="card featc" data-id="'+g.id+'" style="width:100%;display:flex;align-items:center;gap:12px;padding:14px;text-align:right;background:linear-gradient(135deg,#3a1f5c,#6b2f6e 55%,#a3455f);border:1px solid #ffd54a66;box-shadow:0 12px 26px #00000066;margin:0 0 10px">'
    +'<span class="ic" style="width:58px;height:58px;flex:none">'+gameIc(g)+'</span>'
    +'<span style="flex:1;min-width:0"><b style="display:block;font-size:17px;margin-bottom:2px">'+esc(g.name)+'</b>'
    +'<span class="muted" style="font-size:12px;display:block;line-height:1.35">'+esc(g.desc||'')+'</span></span>'
    +'<span class="chip" style="background:#ffd54a;color:#1a1030;font-weight:700;flex:none">العب</span></button>').join('');
  m.innerHTML='<div class="box"><div class="big" style="text-align:center">'+SV('starOn')+' الألعاب المميزة</div>'
    +'<p class="muted" style="text-align:center;margin:4px 0 12px">ألعاب مختارة، مش زي الـ'+G.length+' لعبة التانيين</p>'
    +promo+cards
    +'<div class="row" style="margin-top:6px;position:sticky;bottom:-18px;background:#1d1040;padding:10px 0 4px"><button class="btn sm alt" id="fcl">تمام</button></div></div>';
  $$('.featc').forEach(b=>b.onclick=()=>{m.classList.add('hide');m.innerHTML='';openGame(b.dataset.id)});
  $('#fcl').onclick=()=>{m.classList.add('hide');m.innerHTML=''};
  const sh=$('#prshare');
  if(sh)sh.onclick=()=>{store.set('promoSeen',true);const p=$('#promo');if(p)p.remove();try{openShareApp()}catch(e){}};
  const ok=$('#prok');
  if(ok)ok.onclick=()=>{store.set('promoSeen',true);const p=$('#promo');if(p)p.remove()};
}
function home(){
  TOK++;try{if(store.get('music',false)&&!store.get('mute',false))SFX.startMusic()}catch(e){}
  cleanups.forEach(f=>{try{f()}catch(e){}});cleanups=[];
  $('#title').textContent='الفحل جيمنج';{const t0=$('#top');if(t0)t0.classList.remove('ingame')}$('#back').classList.add('hide');$('#hlp').classList.add('hide');{const s=$('#shr');if(s)s.classList.add('hide')}{const rs=$('#rst');if(rs)rs.classList.add('hide')}{const f=$('#fsb');if(f)f.classList.add('hide')}
  const G=window.GAMES;const cats=['الكل','جديد','محسّنة','لسه مالعبتها','المفضلة',...new Set(G.map(g=>g.cat))];
  const nq=norm(q);const P=plays();const played=G.filter(g=>P[g.id]>0).length;
  const inCat=g=>(cat==='المفضلة')?isFav(g.id):(cat==='جديد')?isNew(g.id):(cat==='محسّنة')?isImp(g.id):(cat==='لسه مالعبتها')?!P[g.id]:(cat==='الكل'||g.cat===cat);
  const qw=nq?nq.split(/\s+/).filter(Boolean):[];
  let list;
  if(qw.length){buildIdx();const sc=[];G.forEach((g,i)=>{if(!inCat(g))return;const s=searchScore(g,qw);if(s>0)sc.push([s,i,g])});sc.sort((a,b)=>b[0]-a[0]||a[1]-b[1]);list=sc.map(x=>x[2])}
  else list=G.filter(inCat);
  if(sort==='az')list=list.slice().sort((a,b)=>String(a.name).localeCompare(String(b.name),'ar'));
  else if(sort==='played')list=list.slice().sort((a,b)=>((P[b.id]||0)-(P[a.id]||0))||String(a.name).localeCompare(String(b.name),'ar'));
  else if(sort==='new')list=list.slice().sort((a,b)=>((isNew(b.id)?1:0)-(isNew(a.id)?1:0))||String(a.name).localeCompare(String(b.name),'ar'));
  const emptyMsg=(cat==='المفضلة')?'لسه مفيش ألعاب في المفضلة — دوس على النجمة فوق أي لعبة':(cat==='جديد')?'مفيش جديد دلوقتي':(cat==='محسّنة')?'مفيش تحديثات دلوقتي':(cat==='لسه مالعبتها')?'مبروك! لعبت كل الألعاب':(nq?'مفيش لعبة بالاسم ده — جرّب كلمة واحدة بس أو دوس «الكل»':'مفيش نتيجة');
  const vis=list.slice(0,shown);
  const cardsHtml=vis.map(g=>`<button class="card" data-id="${g.id}"><span class="fav ${isFav(g.id)?'on':''}" data-fav="${g.id}">${isFav(g.id)?SV('starOn'):SV('star')}</span><span class="ic">${gameIc(g)}</span>${isNew(g.id)?'<span style="display:inline-block;background:#ff6d00;color:#fff;border-radius:8px;font-size:10px;padding:1px 7px;margin:1px 0 2px;font-weight:bold">جديد</span>':''}<b>${g.name}</b><small>${g.desc}</small></button>`).join('')||('<p class="muted">'+emptyMsg+'</p>');
  $('#stage').innerHTML=`<div class="hero"><div class="big"><img src="icon-192.png" width="76" height="76" alt="الفحل جيمنج" style="border-radius:18px;box-shadow:0 8px 22px #0007;display:inline-block"></div><p><span class="chip" style="background:#2e7d32">مجاني · بدون إعلانات</span></p><p>${G.length} لعبة · مجانية · بدون إنترنت بعد أول فتح</p><p style="font-size:12.5px;margin:6px 0 0">لعبت <b style="color:#ffd54a">${played}</b> من <b>${G.length}</b></p><div style="height:7px;background:rgba(255,255,255,.14);border-radius:5px;width:min(68vw,230px);margin:7px auto 0;overflow:hidden"><div style="height:100%;width:${G.length?Math.round(played/G.length*100):0}%;background:linear-gradient(90deg,#ffd54a,#ff6d00);border-radius:5px"></div></div></div>
  ${featEntry()}
  <div class="panel" id="mkgo" style="display:flex;align-items:center;gap:10px;padding:10px 12px;margin:10px 0 0;cursor:pointer"><span style="font-size:20px;line-height:1">${SV('players')}</span><div style="flex:1;min-width:0;text-align:right"><b style="font-size:15px">صناع التطبيق</b><div class="muted" style="font-size:12px">OG و MAT</div></div><span class="btn sm" style="padding:6px 12px;flex:0 0 auto">شوف</span></div>
  ${cat==='الكل'&&!q?dailyHtml(G):''}${starterHtml()}<div style="display:flex;gap:6px;align-items:center;margin:10px 0"><input class="search" id="q" placeholder="دوّر على لعبة (بالعربي أو الإنجليزي)" value="${esc(q)}" style="margin:0;flex:1;min-width:0">${q?`<button class="btn sm alt" id="qclr" aria-label="امسح البحث" style="margin:0;padding:10px 12px;font-size:16px">${SV('close')}</button>`:""}</div>
  ${recentHtml()}${topHtml(G)}<div class="tabs">${cats.map(c=>`<button class="tab ${c===cat?'on':''}" data-c="${c}">${c}</button>`).join('')}</div><div class="row" style="gap:6px;margin:8px 0 0;flex-wrap:wrap;justify-content:flex-start">${[['def','افتراضي'],['az','أبجدي'],['played','الأكثر لعباً'],['new','الجديد']].map(([k,l])=>`<button class="btn sm ${sort===k?'':'alt'}" data-sort="${k}" style="padding:6px 10px;font-size:12px${sort===k?';background:#ffd54a;color:#1a1030;font-weight:800':''}">${l}</button>`).join('')}</div>
  <div class="row"><button class="btn sm" id="rnd">${unplayedIn(G.filter(inCat)).length?`جديدة عليك (${unplayedIn(G.filter(inCat)).length})`:'لعبة عشوائية'}</button><button class="btn sm alt" id="sug">رشّحلي</button><a class="btn sm alt" href="guide.html" style="text-decoration:none">كيف تلعب</a><button class="btn sm alt" id="achb">${SV('trophy')} أوسمتي ${achUnlocked().length}/${ACH.length}</button></div>${(cat!=='الكل'||nq)?`<div class="muted" style="font-size:12px;margin:4px 0 2px">${list.length} لعبة · لعبت ${list.length-unplayedIn(list).length} منها</div>`:''}<div class="grid">${cardsHtml}</div>${list.length>shown?`<div class="row"><button class="btn sm alt" id="more">أظهر المزيد (${list.length-shown})</button></div>`:''}
  ${achNudgeHtml()}<div class="row">${canInstall()?'<button class="btn sm alt" id="inst">'+SV('install')+' ثبّت التطبيق</button>':''}<button class="btn sm alt" id="snd">${store.get('mute',false)?'الصوت مقفول':'الصوت شغال'}</button><button class="btn sm alt" id="mus">${store.get('music',false)?'الموسيقى شغالة':'الموسيقى مقفولة'}</button><button class="btn sm alt" id="shb">${SV('share')} شارك التطبيق</button><button class="btn sm alt" id="stb">${SV('stats')} إحصائياتي</button><button class="btn sm alt" id="catb">${SV('cats')} الأقسام</button><a class="btn sm alt" href="https://github.com/al-fahl-gaming/al-fahl-gaming/releases/latest/download/al-fahl-gaming.apk" rel="noopener" onclick="try{apkPing()}catch(e){}" style="text-decoration:none">${SV('install')} حمّل ملف التطبيق (APK)</a></div><div class="foot">تم الصنع بواسطة <b>${CREDITS}</b><br>الفحل جيمنج · الإصدار ${VERSION}</div>`;
  $('#q').oninput=e=>{q=e.target.value.trim();shown=BATCH;const pos=e.target.selectionStart;home();const i=$('#q');i.focus();i.setSelectionRange(pos,pos)};
  $('#q').onkeydown=e=>{if(e.key==='Enter'){const t=$('.card');if(t){e.preventDefault();openGame(t.dataset.id)}}
    else if(e.key==='Escape'){q='';shown=BATCH;home();const i=$('#q');if(i)i.focus()}};
  {const qc=$('#qclr');if(qc)qc.onclick=()=>{q='';shown=BATCH;home();const i=$('#q');if(i)i.focus()}}
  $('#mkgo').onclick=openMakers;
  $('#rnd').onclick=()=>{const pool=G.filter(inCat);const fresh=unplayedIn(pool);bumpRnd();openGame(pick(fresh.length?fresh:(pool.length?pool:G)).id)};
  {const dc=$('#daycard');if(dc){const go=()=>{markDaily();openGame(dc.dataset.id)};dc.onclick=go;const b=$('#daygo');if(b)b.onclick=e=>{e.stopPropagation();go()}}}
  $$('.tab').forEach(b=>b.onclick=()=>{cat=b.dataset.c;shown=BATCH;home()});$$('[data-sort]').forEach(b=>b.onclick=()=>{sort=b.dataset.sort;store.set('sort',sort);shown=BATCH;home()});
  {const mb=$('#more');if(mb)mb.onclick=()=>{const y=window.scrollY;shown+=BATCH*2;home();window.scrollTo(0,y)}}
  {const ab=$('#achb');if(ab)ab.onclick=openAch}{const sb=$('#stb');if(sb)sb.onclick=openStats}{const sg=$('#sug');if(sg)sg.onclick=openSuggest}{const cb=$('#catb');if(cb)cb.onclick=openCats}$$('.card').forEach(b=>b.onclick=()=>openGame(b.dataset.id));
  $$('.fav').forEach(f=>f.onclick=e=>{e.stopPropagation();e.preventDefault();const y=window.scrollY;toggleFav(f.dataset.fav);checkAch();home();window.scrollTo(0,y)});$$('.rcb').forEach(b=>b.onclick=()=>openGame(b.dataset.id));{const fg=$('#featgo');if(fg)fg.onclick=openFeatured}{const ib=$('#inst');if(ib)ib.onclick=installApp}{const nb=$('#achNudge');if(nb)nb.onclick=openAch}{const shb=$('#shb');if(shb)shb.onclick=openShareApp}$('#snd').onclick=openSound;$('#mus').onclick=()=>{const on=!store.get('music',false);store.set('music',on);if(on)SFX.startMusic();else SFX.stopMusic();home()};
  window.scrollTo(0,0);
}
function showGuide(id,after){const g=window.GAMES.find(x=>x.id===id),t=window.GUIDES&&GUIDES[id];if(!t)return after&&after();
  const m=$('#modal');m.classList.remove('hide');m.innerHTML=`<div class="box"><div class="huge" style="text-align:center">${window.giconSvg?window.giconSvg(g,54):catAvatar(g.name||g.cat,54)}</div><div class="big" style="text-align:center">${g.name}</div><h3 class="gold">كيف تلعب؟</h3><p style="line-height:1.9">${t}</p><button class="btn" id="gk">${after?'فهمت، يلا نلعب':'تمام'}</button></div>`;
  $('#gk').onclick=()=>{m.classList.add('hide');m.innerHTML='';after&&after()}}
function shareGame(id){
  const g=window.GAMES.find(x=>x.id===id);if(!g)return;
  const url=APP_URL+'/#g='+id;
  const text='العب «'+g.name+'» على الفحل جيمنج 🎮\n'+url;
  if(navigator.share){try{navigator.share({title:g.name,text:text,url:url}).catch(()=>{})}catch(e){}}
  else window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank');
}
function shareResult(id,line){
  const g=window.GAMES.find(x=>x.id===id);if(!g)return;
  const url=APP_URL+'/#g='+id;
  const text=line+'\nالعب على الفحل جيمنج 🎮\n'+url;
  if(navigator.share){try{navigator.share({title:g.name,text:text}).catch(()=>{})}catch(e){}}
  else window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank');
}
const isFull=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
function toggleFull(){
  const el=document.documentElement;
  try{
    if(isFull()){(document.exitFullscreen||document.webkitExitFullscreen).call(document)}
    else{(el.requestFullscreen||el.webkitRequestFullscreen).call(el)}
  }catch(e){}
  setTimeout(()=>{const b=$('#fsb');if(b){b.innerHTML=isFull()?SV('shrink'):SV('full');b.title=isFull()?'خروج من التوسيع':'توسيع'}},250);
}
document.addEventListener('fullscreenchange',()=>{const b=$('#fsb');if(b){b.innerHTML=isFull()?SV('shrink'):SV('full');b.title=isFull()?'خروج من التوسيع':'توسيع'}});

/* صفحة صناع التطبيق */
const MAKERS=[
 {ini:'OG',img:'makers-og.jpg',glow:'#5b7cff'},
 {ini:'MAT',img:'makers-mat.jpg',glow:'#ff5a3c'}
];
function makersHtml(){
  return `<div class="panel" style="text-align:center;margin:0 0 12px;padding:14px 10px"><div class="big gold">صناع التطبيق</div><div class="muted" style="margin-top:4px">اللي تعبوا في اللعبة دي</div></div>`+
  MAKERS.map(m=>`<div style="position:relative;border-radius:20px;overflow:hidden;margin:0 0 14px;box-shadow:0 10px 26px #0008;border:1px solid #ffffff1f;background-image:url('${m.img}');background-size:cover;background-position:center top;min-height:320px;display:flex;flex-direction:column;justify-content:flex-end">
    <div style="position:absolute;inset:0;background:linear-gradient(0deg,rgba(10,5,22,.96) 0%,rgba(10,5,22,.78) 34%,rgba(10,5,22,0) 62%)"></div>
    <div style="position:relative;padding:16px 14px 20px;text-align:right">
      <div style="font-size:64px;font-weight:900;letter-spacing:6px;line-height:1;color:#fff;text-shadow:0 4px 26px ${m.glow}">${m.ini}</div>
    </div></div>`).join('')+
  `<div class="foot" style="margin-top:6px">تم الصنع بواسطة <b>${CREDITS}</b><br>الفحل جيمنج · الإصدار ${VERSION}</div>`;
}
function openMakers(){
  TOK++;cleanups.forEach(f=>{try{f()}catch(e){}});cleanups=[];
  backY=window.scrollY;backShown=shown;
  if(!(history.state&&history.state.m))history.pushState({m:1},'');
  $('#title').textContent='صناع التطبيق';
  {const t1=$('#top');if(t1)t1.classList.add('ingame')}
  $('#back').classList.remove('hide');
  {const rs=$('#rst');if(rs)rs.classList.add('hide')}
  {const h=$('#hlp');if(h)h.classList.add('hide')}
  {const s=$('#shr');if(s)s.classList.add('hide')}
  {const f=$('#fsb');if(f)f.classList.add('hide')}
  $('#stage').innerHTML=makersHtml();
  window.scrollTo(0,0);
}

function openGame(id,force){
  try{SFX.stopMusic()}catch(e){}
  backY=window.scrollY;backShown=shown;
  TOK++;cleanups.forEach(f=>{try{f()}catch(e){}});cleanups=[];
  const stopTrack=trackIntervals();if(stopTrack)cleanups.push(stopTrack);
  if(!(history.state&&history.state.g))history.pushState({g:1},'');
  const g=window.GAMES.find(x=>x.id===id);
  window.__curGame=id;
  {const rc=store.get('recent',[]).filter(x=>x!==id);rc.unshift(id);store.set('recent',rc.slice(0,6));bumpPlay(id);checkAch()}
  $('#title').textContent=g.name;{const t1=$('#top');if(t1)t1.classList.add('ingame')}$('#back').classList.remove('hide');
  {const rs=$('#rst');if(rs){rs.classList.remove('hide');rs.onclick=()=>openGame(id)}}
  $('#stage').innerHTML='';window.__sfxReset&&window.__sfxReset();window.scrollTo(0,0);$('#hlp').classList.remove('hide');$('#hlp').onclick=()=>showGuide(id);
  const shr=$('#shr');if(shr){shr.classList.remove('hide');shr.onclick=()=>shareGame(id)}
  const fsb=$('#fsb');if(fsb){fsb.classList.remove('hide');fsb.innerHTML=isFull()?SV('shrink'):SV('full');fsb.title=isFull()?'خروج من التوسيع':'توسيع';fsb.onclick=()=>toggleFull()}
  const seen=store.get('seen',{});
  if(!seen['*']&&!seen[id]&&window.GUIDES&&GUIDES[id]){seen[id]=1;store.set('seen',seen);const tk=TOK;showGuide(id,()=>{if(tk===TOK)g.run($('#stage'))})}else g.run($('#stage'));
}
$('#back').onclick=()=>{if(history.state&&history.state.g)history.back();else home()};
$('#ppl').onclick=()=>openPlayers();
history.replaceState(null,'');
window.addEventListener('popstate',()=>{const y=backY,sh=backShown;backY=null;backShown=null;if(sh)shown=Math.max(shown,sh);home();if(y!=null)window.scrollTo(0,y)});
home();
try{const m=/^#g=([a-z0-9]+)$/.exec(location.hash);if(m&&window.GAMES.some(g=>g.id===m[1]))openGame(m[1])}catch(e){}
/* ===== تحديث داخلي تلقائي: يفحص نسخة السيرفر ويحدّث نفسه من غير أي لينك ===== */
function fgUpdating(){
  if(document.getElementById('fgupd'))return;
  const d=document.createElement('div');
  d.id='fgupd';
  d.style.cssText='position:fixed;inset:0;z-index:999999;background:rgba(8,6,20,.94);display:flex;align-items:center;justify-content:center;flex-direction:column;gap:14px;color:#fff;font:700 18px system-ui,-apple-system,sans-serif';
  d.innerHTML='<div style="width:46px;height:46px;border-radius:50%;border:4px solid rgba(255,255,255,.22);border-top-color:#ffd54a;animation:fgspin .8s linear infinite"></div><div>بيتحدث…</div><div style="font:600 13px system-ui;color:#b9b2d0">بنجيب آخر نسخة</div><style>@keyframes fgspin{to{transform:rotate(360deg)}}</style>';
  document.body.appendChild(d);
}
function fgSelfUpdate(){
  let done=false;
  const go=(v)=>{
    if(done)return;done=true;
    try{if(sessionStorage.getItem('fg_upd_'+v))return}catch(e){}
    try{sessionStorage.setItem('fg_upd_'+v,'1')}catch(e){}
    fgUpdating();
    const fin=()=>{try{location.reload()}catch(e){}};
    if(window.caches&&caches.keys){
      caches.keys().then(ks=>Promise.all(ks.map(k=>caches.delete(k)))).then(()=>{
        if(navigator.serviceWorker&&navigator.serviceWorker.getRegistration)
          navigator.serviceWorker.getRegistration().then(r=>r&&r.update()).catch(()=>{});
        setTimeout(fin,700);
      }).catch(fin);
    } else setTimeout(fin,400);
  };
  const check=()=>fetch('app-version.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(j=>{
    if(!j||!j.version)return;
    if(String(j.version)!==String(VERSION))go(String(j.version));
  }).catch(()=>{});
  check();
  setTimeout(check,4000);
  setInterval(check,120000);
}
if('serviceWorker' in navigator&&location.protocol!=='file:'){
  navigator.serviceWorker.register('sw.js').then(reg=>{
    reg.addEventListener('updatefound',()=>{
      const nw=reg.installing;
      if(!nw)return;
      nw.addEventListener('statechange',()=>{
        if(nw.state==='installed'&&navigator.serviceWorker.controller){
          try{if(!sessionStorage.getItem('fg_swreload')){sessionStorage.setItem('fg_swreload','1');location.reload()}}catch(e){}
        }
      });
    });
  }).catch(()=>{});
  try{fgSelfUpdate()}catch(e){}
}
