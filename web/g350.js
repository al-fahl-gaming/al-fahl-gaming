/* ===== الكريكيت ===== */
add('cricket','الكريكيت','🏏','ألعاب رياضة','الكورة جاية عليك. دوس في الوقت الصح تضربها: الضربة المظبوطة ٦، والقريبة ٤، والبعيدة ١ أو ٢. عندك ١٢ كورة و٣ فرص بس',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const BALLS=12,MAXW=3,BATY=88;
  let runs=0,balls=0,wickets=0,phase='play',y=0,speed=1.6,timer=0,swung=false,msg='',best=store.get('ckBest',0)||0;
  let sixes=0,fours=0,missed=0;

  const outcome=d=>{
    const a=Math.abs(d);
    if(a<=3)return {r:6,t:'ستة!'};
    if(a<=7)return {r:4,t:'أربعة'};
    if(a<=12)return {r:2,t:'اتنين'};
    if(a<=18)return {r:1,t:'واحد'};
    return {r:0,t:'فاتتك'};
  };

  const hud=()=>{
    const R=$('#ckR'),B=$('#ckB'),W=$('#ckW'),M=$('#ckM'),BS=$('#ckBest');
    if(R)R.textContent=ar(runs);
    if(B)B.textContent=ar(balls)+'/'+ar(BALLS);
    if(W)W.textContent=ar(wickets);
    if(M)M.textContent=msg||'استنى الكورة ودوس في الوقت الصح';
    if(BS)BS.textContent=best?ar(best):'—';
  };

  const dropCard=()=>{const c=$('#ckEnd',el);if(c)c.remove()};

  const over=()=>{
    phase='end';clearInterval(timer);
    const isNew=runs>best;
    if(isNew){best=runs;store.set('ckBest',best)}
    const verdict=runs>=40?'ضربة معلم':(runs>=20?'مش وحش':'محتاج تدريب');
    msg='شوف نتيجتك فوق 👆';hud();
    el.insertAdjacentHTML('afterbegin',`<div class="panel pop" id="ckEnd" style="text-align:center;padding:12px;margin:0 0 8px">
      <div class="big gold">${verdict}</div>
      <div class="muted" style="font-size:14px;margin-top:4px">جمعت <b class="gold">${ar(runs)}</b> رن في <b class="gold">${ar(balls)}</b> كورة</div>
      <div class="muted" style="font-size:12.5px;margin-top:2px">ستات <b class="gold">${ar(sixes)}</b> · أربعات <b class="gold">${ar(fours)}</b> · فرص ضاعت <b class="gold">${ar(wickets)}</b></div>
      <div class="muted" style="font-size:12.5px;margin-top:2px">أحسن نتيجة عندك <b class="gold">${ar(best)}</b></div>
      <p class="muted" style="margin:6px 0 8px">${isNew?'🏆 أحسن نتيجة جديدة':'لسه مش أحسن من '+ar(best)}</p>
      <div class="row" style="gap:8px;justify-content:center"><button class="btn" id="ckA">العب تاني</button><button class="btn" id="ckSh">شارك نتيجتك</button></div></div>`);
    if(runs>=40)confetti();
    const a=$('#ckA',el);if(a)a.onclick=()=>start();
    const sh=$('#ckSh',el);if(sh)sh.onclick=()=>shareResult('cricket','جمعت '+ar(runs)+' رن في «الكريكيت» على الفحل جيمنج');
  };

  const nextBall=()=>{
    if(phase!=='play')return;
    if(balls>=BALLS||wickets>=MAXW){over();return}
    swung=false;y=6;speed=1.35+Math.random()*0.85;
    msg='';
    hud();
    clearInterval(timer);
    timer=setInterval(()=>{
      if(phase!=='play'){clearInterval(timer);return}
      y+=speed;
      const b=$('#ckBall');
      if(b)b.style.top=y+'%';
      if(y>=100){
        clearInterval(timer);
        if(!swung){wickets++;missed++;msg='مضربتش!';beep(200,.12,'square',.05);buzz(25)}
        balls++;
        hud();
        setTimeout(()=>{if(phase==='play')nextBall()},620);
      }
    },20);
  };

  const swing=(atY)=>{
    if(phase!=='play'||swung)return false;
    swung=true;
    const yy=(atY===undefined)?y:atY;
    const d=yy-BATY;
    const o=outcome(d);
    runs+=o.r;
    if(o.r===6)sixes++;
    else if(o.r===4)fours++;
    if(o.r===0){wickets++;missed++;msg=o.t;beep(200,.12,'square',.05);buzz(25)}
    else {msg=o.t+' +'+ar(o.r);beep(o.r>=4?820:560,.09,'sine',.08)}
    clearInterval(timer);
    const b=$('#ckBall');
    if(b){b.style.transition='top .18s,left .18s';b.style.top='70%';b.style.left=(o.r>=4?'78%':'24%')}
    balls++;
    hud();
    if(balls>=BALLS||wickets>=MAXW){over();return true}
    setTimeout(()=>{if(phase==='play')nextBall()},640);
    return true;
  };

  const start=()=>{
    runs=0;balls=0;wickets=0;phase='play';msg='';y=0;sixes=0;fours=0;missed=0;
    clearInterval(timer);dropCard();
    el.innerHTML=`<div style="display:flex;flex-direction:column;align-items:center;gap:8px;padding-top:2px">
      <div class="panel" style="display:flex;gap:13px;font-size:13px;padding:7px 12px;white-space:nowrap">
        <span>رن <b class="gold" style="font-size:16px" id="ckR">٠</b></span>
        <span>كورة <b style="font-size:16px" id="ckB">٠/١٢</b></span>
        <span>فرص <b style="font-size:16px" id="ckW">٠</b></span></div>
      <div id="ckF" style="position:relative;width:min(86vw,320px);height:min(58vh,380px);background:linear-gradient(180deg,#0d2a1a,#123a24 60%,#1b5133);border-radius:16px;overflow:hidden;border:2px solid rgba(255,255,255,.12);cursor:pointer">
        <div style="position:absolute;left:50%;top:6%;width:2px;height:84%;background:rgba(255,255,255,.10);transform:translateX(-1px)"></div>
        <div style="position:absolute;left:8%;right:8%;top:${BATY}%;height:3px;background:rgba(255,255,255,.22)"></div>
        <div id="ckBall" style="position:absolute;left:50%;top:0%;width:22px;height:22px;margin-left:-11px;margin-top:-11px;border-radius:50%;background:#ff5d5d;box-shadow:inset -2px -3px 0 rgba(0,0,0,.25)"></div>
        <div style="position:absolute;left:50%;top:${BATY}%;transform:translate(-50%,-50%);width:76px;height:12px;border-radius:6px;background:#ffd54a;box-shadow:0 2px 6px rgba(0,0,0,.35)"></div>
      </div>
      <div class="panel" id="ckM" style="font-size:13px;padding:8px;min-height:38px;display:flex;align-items:center;justify-content:center;width:min(86vw,320px);box-sizing:border-box">دوس في الوقت اللي الكورة توصلك فيه</div>
      <div class="muted" style="font-size:12px">أحسن نتيجة: <b id="ckBest">—</b></div></div>`;
    const f=$('#ckF');
    if(f)f.onclick=()=>swing();
    hud();
    nextBall();
    return true;
  };

  el.__ck={
    st:()=>({runs,balls,wickets,phase,y,speed,best,msg,swung,sixes,fours,missed}),
    swing:(atY)=>swing(atY),
    setY:v=>{y=v;const b=$('#ckBall');if(b)b.style.top=v+'%';return true},
    stop:()=>{clearInterval(timer);return true},
    next:()=>{nextBall();return true},
    reset:()=>{clearInterval(timer);return start()}
  };

  window.__ckx={
    st:()=>({runs,balls,wickets,phase,y,best,msg,swung,sixes,fours,missed,
      card:!!$('#ckEnd',el),share:!!$('#ckSh',el),field:!!$('#ckF',el),
      runsTxt:($('#ckR',el)||{textContent:''}).textContent,bestTxt:($('#ckBest',el)||{textContent:''}).textContent,
      msgTxt:($('#ckM',el)||{textContent:''}).textContent}),
    swing:(atY)=>swing(atY),
    setY:v=>{y=v;const b=$('#ckBall');if(b)b.style.top=v+'%';return true},
    stop:()=>{clearInterval(timer);return true},
    next:()=>{nextBall();return true},
    reset:()=>{clearInterval(timer);return start()},
    dismiss:dropCard,
    cardText:()=>{const c=$('#ckEnd',el);return c?c.textContent:''}
  };

  start();
});
