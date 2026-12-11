/* ===== الغرفة المغلقة ===== */
add('room','الغرفة المغلقة','🚪','ألعاب ذكاء','إنت قافل في أوضة مقفولة: دوّر على الحاجات، افتح الدرج، ولاقي كود الباب اللي يخرّجك',el=>{
  const W=640,H=520,TAU=6.2831853;
  const BTN='flex:1 1 0;min-width:0;border:0;border-radius:14px;padding:12px 6px;font-size:15px;font-weight:800;cursor:pointer;white-space:nowrap';
  let lamp=false,key=false,drawer=false,note1=false,note2=false,doorOpen=false,won=false,padOpen=false,typed='',tries=0,secs=0,started=false,paused=false;
  let prevBest=store.get('rmbest',0)||0,best=prevBest;
  let msg='دوّر في الأوضة — دوس على الحاجات اللي تشك فيها';

  el.innerHTML=`<div id="rmEnd" class="panel" style="display:none;text-align:center;padding:14px 10px;margin-bottom:10px">
      <div style="font-size:18px;font-weight:800;color:#ffd54a">خرجت من الأوضة</div>
      <div id="rmV" style="font-size:16px;font-weight:800;margin-top:6px"></div>
      <div id="rmL" style="font-size:15px;margin-top:6px"></div>
      <div id="rmR" style="font-size:13px;opacity:.85;margin-top:6px"></div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button id="rmAg" style="background:linear-gradient(#ffd86b,#f0a72c);color:#10202e;${BTN}">أوضة جديدة</button>
        <button id="rmSh" style="background:#2a3d5c;color:#fff;${BTN}">شارك نتيجتك</button>
      </div></div>
    <div class="panel" style="display:flex;gap:10px;justify-content:center;padding:6px 8px;font-size:12.5px">
      <span>الوقت <b class="gold" id="rmT" style="font-size:15px">0</b></span>
      <span>أسرع خروج <b id="rmB" style="font-size:15px">—</b></span></div>
  <div class="panel" style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;padding:8px 6px;font-size:12px;margin-top:8px">
    <span class="chip" id="rmi1" style="opacity:.3">🔑 مفتاح</span>
    <span class="chip" id="rmi2" style="opacity:.3">📄 ورقة الدرج</span>
    <span class="chip" id="rmi3" style="opacity:.3">📄 ورقة الصورة</span></div>
  <div class="row"><canvas id="rmc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#12141f;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="rmh">${msg}</div>
  <div id="rmpad" style="display:none;margin-top:8px">
    <div class="panel" style="text-align:center;padding:10px 8px">
      <div class="muted" style="font-size:12px">كود الباب (4 أرقام)</div>
      <div class="gold" id="rmtyped" style="font-size:30px;font-weight:800;letter-spacing:8px;min-height:38px">----</div>
      <div id="rmkeys" dir="ltr" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px"></div>
    </div></div>
  <div class="row" id="rmrrow" style="margin-top:8px"><button class="btn sm alt" id="rmreset">أوضة جديدة</button></div>`;
  const cv=$('#rmc',el),g=cv.getContext('2d'),hint=$('#rmh',el),pad=$('#rmpad',el),typedEl=$('#rmtyped',el),keys=$('#rmkeys',el);
  const card=$('#rmEnd',el),cV=$('#rmV',el),cL=$('#rmL',el),cR=$('#rmR',el),agB=$('#rmAg',el),shB=$('#rmSh',el),rsB=$('#rmreset',el);
  const tEl=$('#rmT',el),bEl=$('#rmB',el),rowEl=$('#rmrrow',el);
  const bestTxt=()=>best>0?String(best):'—';
  const isBestNow=()=>won&&secs>0&&(prevBest===0||secs<prevBest);
  const verdict=()=>secs<=45?'خروج سريع':secs<=90?'مش وحش':'خد وقتك';
  const recLine=()=>isBestNow()?'أسرع خروج ليك':(prevBest>0?'أسرع خروج قبل كده: '+prevBest+' ثانية':'لسه مفيش وقت مسجل');
  const shareLine=()=>'خرجت من الغرفة المغلقة في '+secs+' ثانية بـ'+tries+' محاولة كود';

  const draw=()=>{
    g.fillStyle=lamp?'#2a2f45':'#101219';g.fillRect(0,0,W,H);
    g.fillStyle=lamp?'#3b3450':'#15151f';g.fillRect(0,H-150,W,150);
    g.fillStyle=lamp?'#4a4262':'#1b1b28';g.fillRect(0,H-150,W,8);
    if(lamp){g.fillStyle='rgba(255,233,163,0.06)';g.beginPath();g.arc(420,290,240,0,TAU);g.fill()}
    g.fillStyle='#6b4a2f';g.fillRect(480,100,110,230);
    g.fillStyle=doorOpen?'#0a0a10':'#4a3220';g.fillRect(492,112,86,206);
    if(doorOpen){g.fillStyle='rgba(255,232,150,0.25)';g.fillRect(492,112,86,206)}
    g.fillStyle='#d9b45b';g.fillRect(500,300,12,10);
    g.fillStyle='#1a2233';g.fillRect(524,146,46,56);
    g.fillStyle=won?'#6ee7a8':'#3f5877';g.fillRect(530,152,34,16);
    g.fillStyle='#c9a227';g.fillRect(250,90,140,100);
    g.fillStyle='#1f6f5c';g.fillRect(258,98,124,84);
    g.fillStyle='#2b8f76';g.beginPath();g.moveTo(258,182);g.lineTo(320,130);g.lineTo(382,182);g.closePath();g.fill();
    if(note2){g.fillStyle='#f3f1e6';g.fillRect(206,112,46,58);g.fillStyle='#c9b98f';g.fillRect(212,124,34,4);g.fillRect(212,136,34,4);g.fillRect(212,148,24,4)}
    g.fillStyle='#5b4636';g.fillRect(60,290,170,22);
    g.fillStyle='#4a3a2c';g.fillRect(70,312,150,108);
    g.fillStyle='#6b5340';g.fillRect(85,340,120,58);
    if(drawer){g.fillStyle='#2a2118';g.fillRect(85,340,120,20)}
    g.fillStyle='#d9b45b';g.fillRect(136,362,18,6);
    g.beginPath();g.ellipse(315,438,84,34,0,0,TAU);g.fillStyle='#7a2b3a';g.fill();
    g.beginPath();g.ellipse(315,438,58,22,0,0,TAU);g.fillStyle='#8f3346';g.fill();
    if(!key){g.fillStyle='#e0c060';g.fillRect(288,432,14,6)}
    g.fillStyle='#3a3f55';g.fillRect(414,300,12,86);
    g.beginPath();g.arc(420,288,26,0,TAU);g.fillStyle=lamp?'#ffe9a3':'#585d73';g.fill();
    g.fillStyle='#2a2e40';g.fillRect(398,384,46,10);
    if(won){g.fillStyle='rgba(8,10,16,0.55)';g.fillRect(0,0,W,H)}
  };

  const upd=()=>{
    hint.textContent=msg;
    const a=$('#rmi1',el);if(a)a.style.opacity=key?1:.3;
    const b=$('#rmi2',el);if(b)b.style.opacity=note1?1:.3;
    const c=$('#rmi3',el);if(c)c.style.opacity=note2?1:.3;
    pad.style.display=padOpen&&!won?'block':'none';
    if(typedEl)typedEl.textContent=typed.padEnd(4,'-').split('').join(' ');
    if(tEl)tEl.textContent=secs;
    if(bEl)bEl.textContent=bestTxt();
  };

  const keysList=['1','2','3','4','5','6','7','8','9','مسح','0','فتح'];
  keys.innerHTML=keysList.map(k=>`<button class="btn sm ${k==='فتح'?'':'alt'}" data-k="${k}" style="font-size:17px;padding:10px 4px">${k}</button>`).join('');
  const press=()=>{started=true};
  Array.prototype.forEach.call(keys.querySelectorAll('button'),b=>{
    b.onclick=()=>{
      if(won)return;
      press();
      const k=b.dataset.k;
      if(k==='مسح'){typed='';upd();return}
      if(k==='فتح'){
        tries++;
        if(typed==='4729'){endGame()}
        else{msg='الكود غلط — بص على الورق تاني';typed=''}
        draw();upd();return;
      }
      if(typed.length<4){typed+=k;upd()}
    };
  });

  const spots=[
    {n:'lamp',x:392,y:258,w:56,h:140},
    {n:'rug',x:231,y:404,w:168,h:68},
    {n:'desk',x:60,y:288,w:170,h:132},
    {n:'paint',x:250,y:90,w:140,h:100},
    {n:'door',x:480,y:100,w:110,h:230}
  ];
  const act=n=>{
    if(won)return;
    started=true;
    if(n==='lamp'){if(!lamp){lamp=true;msg='نوّرت الأوضة — بقى فيه حاجات باينة'}else msg='النور شغال خلاص'}
    else if(n==='rug'){if(!key){key=true;msg='لقيت مفتاح صغير تحت السجادة'}else msg='مفيش حاجة تانية تحت السجادة'}
    else if(n==='paint'){if(!lamp){msg='الصورة مش باينة في الضلمة — نوّر الأول'}else if(!note2){note2=true;msg='ورا الصورة ورقة: «آخر رقمين 2 9»'}else msg='ورقة الصورة: «آخر رقمين 2 9»'}
    else if(n==='desk'){if(!key){msg='الدرج مقفول — محتاج مفتاح'}else if(!drawer){drawer=true;note1=true;msg='فتحت الدرج: ورقة «أول رقمين 4 7»'}else msg='الدرج فاضي'}
    else if(n==='door'){
      if(won){msg='الباب مفتوح'}
      else{padOpen=true;msg=(note1&&note2)?'عندك الأرقام كلها — اكتب الكود':'الباب عليه كود 4 أرقام — لسه محتاج تلاقي الأرقام'}
    }
    draw();upd();
  };

  const toXY=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
  cv.addEventListener('pointerdown',e=>{
    if(won)return;
    const p=toXY(e);
    const s=spots.find(s=>p.x>=s.x&&p.x<=s.x+s.w&&p.y>=s.y&&p.y<=s.y+s.h);
    if(s)act(s.n); else {started=true;msg='مفيش حاجة هنا';upd()}
  });

  const endGame=()=>{
    if(won)return false;
    won=true;doorOpen=true;padOpen=false;
    const line=recLine();
    if(isBestNow()){best=secs;store.set('rmbest',best)}
    card.style.display='block';
    if(rowEl)rowEl.style.display='none';
    cV.textContent=verdict();
    cL.textContent='خرجت في '+secs+' ثانية — '+tries+' محاولة كود';
    cR.textContent=line;
    msg='الباب اتفتح';
    draw();upd();
    if(typeof beep==='function')beep(880,.16,'sine',.1);
    if(typeof confetti==='function')confetti();
    return true;
  };

  const reset=()=>{
    lamp=false;key=false;drawer=false;note1=false;note2=false;doorOpen=false;won=false;padOpen=false;typed='';tries=0;secs=0;started=false;paused=false;
    prevBest=store.get('rmbest',0)||0;best=prevBest;
    msg='أوضة جديدة — ابدأ من الأول';
    card.style.display='none';
    if(rowEl)rowEl.style.display='';
    draw();upd();
    return true;
  };

  rsB.onclick=()=>reset();
  agB.onclick=()=>reset();
  shB.onclick=()=>{if(typeof shareResult==='function')shareResult('room',shareLine())};

  every(1000,()=>{if(paused||won||!started)return;secs++;if(tEl)tEl.textContent=secs});

  window.__rm=()=>({st:{lamp,key,drawer,note1,note2,doorOpen,won,padOpen,typed,tries,secs,best,prevBest,msg},
    lamp:()=>lamp,key:()=>key,drawer:()=>drawer,note1:()=>note1,note2:()=>note2,doorOpen:()=>doorOpen,won:()=>won,padOpen:()=>padOpen,
    typed:()=>typed,tries:()=>tries,secs:()=>secs,best:()=>best,prevBest:()=>prevBest,msg:()=>msg,
    verdict:()=>verdict(),recLine:()=>recLine(),shareLine:()=>shareLine(),
    card:()=>card.style.display!=='none',cardText:()=>card.textContent,cardFirst:()=>el.firstElementChild===card,
    hasShare:()=>typeof shareResult==='function',share:()=>{shB.click();return true},again:()=>{agB.click();return true},
    restartBtn:()=>rsB,msgShown:()=>hint.style.display!=='none',padShown:()=>pad.style.display!=='none',
    hud:()=>({t:tEl.textContent,b:bEl.textContent}),
    act:n=>{act(n);return true},type:s=>{for(const c of String(s)){if(c==='C'){typed=''}else if(typed.length<4){typed+=c}}upd();return typed},
    press:k=>{const b=keys.querySelector('[data-k="'+k+'"]');if(b)b.click();return true},
    setSecs:v=>{secs=v;if(tEl)tEl.textContent=v;return secs},
    tick:n=>{let k=0;for(let i=0;i<n;i++){if(won||!started)break;secs++;k++}if(tEl)tEl.textContent=secs;return k},
    pause:b=>{paused=!!b;return paused},reset:()=>reset(),
    canvas:()=>cv,clientOf:(x,y)=>{const r=cv.getBoundingClientRect();return {x:r.left+x*r.width/W,y:r.top+y*r.height/H}},
    spots:()=>spots.map(s=>({n:s.n,x:s.x,y:s.y,w:s.w,h:s.h}))});
  draw();upd();
});
