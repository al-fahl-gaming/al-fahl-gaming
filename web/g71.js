/* ===== مبارزة الكاوبوي ===== */
add('duel','مبارزة الكاوبوي','🤠','ألعاب سرعة','استنى كلمة «اضرب» واسحب أسرع من خصمك — مبارزة أول واحد يكسب 3 جولات (خصم سهل أو عادي أو سريع، أو لاعبين على نفس الموبايل)',el=>{
  const BOT={1:620,2:430,3:295};
  const NEED=3;
  const best=()=>{const v=store.get('duelbest',0);return typeof v==='number'?v:0};
  let mode=1,w1=0,w2=0,phase='menu',streak=0,myMs=0,botMs=0,tGo=0,t1=null,t2=null,msg='',gen=0;
  const STYLE=`<style>
#duelroot{max-width:360px;margin:0 auto}
#duelroot *{box-sizing:border-box}
#duelroot .scene{position:relative;height:158px;border-radius:18px;overflow:hidden;background:linear-gradient(180deg,#2a1a52 0%,#6b3b6b 45%,#c86a4a 72%,#e9a15e 100%);box-shadow:inset 0 0 30px #0008}
#duelroot .sun{position:absolute;left:50%;top:52px;width:46px;height:46px;margin-left:-23px;border-radius:50%;background:radial-gradient(#ffe9a8,#ffb74d 65%,#ff8f3a00 70%);opacity:.95}
#duelroot .hill{position:absolute;left:-10%;right:-10%;bottom:34px;height:40px;background:#3a2350;border-radius:50% 50% 0 0/70% 70% 0 0;opacity:.85}
#duelroot .ground{position:absolute;left:0;right:0;bottom:0;height:44px;background:linear-gradient(#8a5a3c,#5b3524)}
#duelroot .cw{position:absolute;bottom:6px;transition:transform .18s ease}
#duelroot .cw.a{left:16px}
#duelroot .cw.b{right:16px;transform:scaleX(-1)}
#duelroot .cw.dead{transform:rotate(-70deg) translateY(6px)}
#duelroot .cw.b.dead{transform:scaleX(-1) rotate(-70deg) translateY(6px)}
#duelroot .burst{position:absolute;width:56px;height:56px;opacity:0;transition:opacity .12s;background:radial-gradient(#fff,#ffd54a 45%,#ff8f00 60%,transparent 70%);clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%);pointer-events:none}
#duelroot .burst.on{opacity:1}
#duelroot .hud{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));text-align:center;font-size:12.5px;padding:8px 6px;border-radius:16px;background:#ffffff0d;border:1px solid #ffffff14;margin:8px 0}
#duelroot .dots{display:flex;gap:5px;justify-content:center;margin-top:5px}
#duelroot .dots i{width:9px;height:9px;border-radius:50%;background:#ffffff26;display:block}
#duelroot .dots i.on{background:#ffd54a;box-shadow:0 0 8px #ffd54a99}
#duelroot .dots.l i.on{background:#4fc3f7;box-shadow:0 0 8px #4fc3f799}
#duelroot .msg{text-align:center;min-height:62px;display:flex;align-items:center;justify-content:center;font-size:19px;padding:8px 10px;border-radius:16px;background:#ffffff0d;border:1px solid #ffffff14;margin-top:8px;line-height:1.5}
#duelroot .msg.go{background:#1b5e20;border-color:#2e7d32;font-size:26px}
#duelroot .msg.win{background:#1b5e20;border-color:#2e7d32}
#duelroot .msg.lose{background:#5a1414;border-color:#b71c1c}
#duelroot .btns{display:flex;gap:8px;margin-top:8px}
#duelroot .btns button{flex:1 1 0;min-width:0;white-space:nowrap;font-size:18px;padding:22px 4px;border-radius:16px;border:0;font-family:inherit;font-weight:700;cursor:pointer;touch-action:none;user-select:none}
#duelroot .b1{background:#1565c0;color:#fff}
#duelroot .b2{background:#c62828;color:#fff}
@keyframes duelflash{0%{opacity:.42}100%{opacity:0}}
#duelroot .flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
#duelroot .flash.on{animation:duelflash .3s ease-out}
@keyframes duelflash2{0%{opacity:.42}100%{opacity:0}}
</style>`;
  const CW=`<svg viewBox="0 0 70 122" width="62" height="108" style="display:block">
    <g fill="#20143a">
      <ellipse cx="35" cy="20" rx="21" ry="4.6"/>
      <path d="M26 20 q1 -14 9 -14 q8 0 9 14 z"/>
      <circle cx="35" cy="31" r="7.6"/>
      <path d="M26 41 h18 q5 0 5 6 v25 q0 4 -4 4 h-20 q-4 0 -4 -4 v-25 q0 -6 5 -6 z"/>
      <rect x="27.5" y="74" width="6" height="40" rx="3"/>
      <rect x="36.5" y="74" width="6" height="40" rx="3"/>
      <path d="M25 47 l-6 19 q-1 4 2 5" stroke="#20143a" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M47 47 l7 17 q1 4 -2 5" stroke="#20143a" stroke-width="5" fill="none" stroke-linecap="round"/>
      <rect x="23" y="112" width="15" height="7" rx="3.5"/>
      <rect x="34" y="112" width="15" height="7" rx="3.5"/>
    </g>
  </svg>`;
  const dots=n=>Array.from({length:NEED},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('');
  const menu=()=>{
    phase='menu';gen++;stopTimers();
    el.innerHTML=STYLE+`<div id="duelroot">
      <div class="panel" style="text-align:center;padding:14px"><div class="big">مبارزة الكاوبوي</div><div class="muted" style="margin-top:6px;line-height:1.8">استنى كلمة «اضرب» وبعدين دوس. أول واحد يكسب 3 جولات ياخد المبارزة.<br>لو دست قبل الكلمة بتخسر الجولة. أحسن سلسلة انتصارات: <b class="gold">${best()}</b></div></div>
      <div style="display:grid;gap:8px;margin-top:8px">
        <button class="btn" data-m="1">خصم هاوي</button>
        <button class="btn" data-m="2">خصم محترف</button>
        <button class="btn" data-m="3">خصم سريع جدا</button>
        <button class="btn alt" data-m="0">لاعبين على نفس الموبايل</button>
      </div></div>`;
    $$('[data-m]',el).forEach(b=>b.onclick=()=>start(+b.dataset.m));
  };
  const paint=()=>{
    const l=$('#dl',el);if(l)l.innerHTML=dots(w1);
    const r=$('#dr',el);if(r)r.innerHTML=dots(w2);
    const s=$('#ds',el);if(s)s.textContent=streak;
    const b=$('#db',el);if(b)b.textContent=best();
    const a=$('#cwa',el),c=$('#cwb',el);
    if(a)a.className='cw a'+(w2>=NEED?' dead':'');
    if(c)c.className='cw b'+(w1>=NEED?' dead':'');
  };
  const setMsg=(h,cls)=>{msg=h;const m=$('#dm',el);if(m){m.innerHTML=h;m.className='msg '+(cls||'')}};
  const burst=(side)=>{
    const b=$('#dburst',el);if(!b)return;
    b.style.left=side===1?'calc(16px + 34px)':'auto';
    b.style.right=side===2?'calc(16px + 34px)':'auto';
    b.style.bottom='58px';
    b.classList.add('on');later(180,()=>b.classList.remove('on'));
  };
  const stopTimers=()=>{if(t1){t1();t1=null}if(t2){t2();t2=null}};
  const start=m=>{
    gen++;stopTimers();
    mode=m;w1=0;w2=0;streak=0;myMs=0;botMs=0;phase='ready';
    el.innerHTML=STYLE+`<div id="duelroot">
      <div class="scene">
        <div class="sun"></div><div class="hill"></div><div class="ground"></div>
        <div class="cw a" id="cwa">${CW}</div>
        <div class="cw b" id="cwb">${CW}</div>
        <div class="burst" id="dburst"></div>
        <div class="flash" id="dflash"></div>
      </div>
      <div class="hud">
        <span>${mode?'انتصاراتك':'اللاعب 1'}<div class="dots" id="dl"></div></span>
        <span>سلسلة <b class="gold" id="ds" style="font-size:17px">0</b><div style="font-size:11px;opacity:.7">أحسن <b id="db">0</b></div></span>
        <span>${mode?'الخصم':'اللاعب 2'}<div class="dots l" id="dr"></div></span>
      </div>
      <div class="msg" id="dm"></div>
      <div class="btns">
        <button class="b1" id="b1">${mode?'دوس':'لاعب 1'}</button>
        ${mode?'':'<button class="b2" id="b2">لاعب 2</button>'}
      </div>
      <div class="row" style="justify-content:center;margin-top:8px"><button class="btn sm alt" id="bk">غيّر الخصم</button></div>
    </div>`;
    $('#b1',el).addEventListener('pointerdown',e=>{e.preventDefault();press(1)});
    const b2=$('#b2',el);if(b2)b2.addEventListener('pointerdown',e=>{e.preventDefault();press(2)});
    $('#bk',el).onclick=()=>{stopTimers();menu()};
    round();
  };
  const round=()=>{
    if(phase==='end')return;
    stopTimers();
    phase='ready';myMs=0;botMs=0;
    setMsg('استعد...','');
    paint();
    t1=later(1100+Math.random()*2600,go);
  };
  const go=()=>{
    if(phase!=='ready')return;
    if(t1){t1();t1=null}
    phase='go';tGo=performance.now();
    setMsg('<b class="gold">اضرب!</b>','go');
    const fl=$('#dflash',el);
    if(fl){fl.classList.remove('on');void fl.offsetWidth;fl.classList.add('on');later(320,()=>fl.classList.remove('on'))}
    beep(900,.1);
    if(mode){
      botMs=Math.round(BOT[mode]+Math.random()*140);
      t2=later(botMs,()=>{if(phase==='go')finish(2)});
    }
  };
  const press=who=>{
    if(phase==='ready'){finish(who===1?'e1':'e2');return}
    if(phase==='go'){if(who===1)myMs=Math.round(performance.now()-tGo);finish(who)}
  };
  const finish=w=>{
    if(phase!=='go'&&phase!=='ready')return;
    phase='over';stopTimers();
    let cls='';
    if(w===1){w1++;if(mode){streak++;store.set('duelbest',Math.max(streak,best()))}
      cls='win';burst(1);
      msg=mode?`كسبت الجولة · ردك <b style="padding:0 4px">${myMs}</b> ملي والخصم <b style="padding:0 4px">${botMs}</b>`
              :'اللاعب 1 كسب الجولة';
      beep(900,.18);
    }else if(w===2){w2++;streak=0;cls='lose';burst(2);
      msg=mode?`الخصم أسرع · رده <b style="padding:0 4px">${botMs}</b> ملي`:'اللاعب 2 كسب الجولة';
      beep(200,.18);
    }else if(w==='e1'){w2++;streak=0;cls='lose';
      msg=mode?'دست قبل الكلمة! الجولة للخصم':'لاعب 1 دست بدري، الجولة لـ2';
      beep(200,.2);
    }else{w1++;cls='win';burst(1);
      msg=mode?'دست قبل الكلمة! الجولة ليك':'لاعب 2 دست بدري، الجولة لـ1';
      beep(500,.14);
    }
    setMsg(msg,cls);paint();
    const loser=(w===1||w==='e2')?$('#cwb',el):$('#cwa',el);
    if(loser)loser.classList.add('dead');
    const g=gen;
    if(w1>=NEED||w2>=NEED){t1=later(900,()=>{if(g===gen)end()});return}
    t1=later(1500,()=>{if(g===gen)round()});
  };
  const end=()=>{
    phase='end';stopTimers();
    const win=w1>=NEED,prev=best();
    if(win)store.set('duelbest',Math.max(streak,prev));
    const line=mode?`${w1} - ${w2}`:'';
    el.innerHTML=STYLE+`<div id="duelroot"><div class="panel pop" style="padding:18px">
      <div class="big ${win?'good':'bad'}">${win?'كسبت المبارزة!':'خسرت المبارزة'}</div>
      <div class="muted" style="margin-top:8px">${mode?'النتيجة '+line:'اللاعب 1 '+w1+' · اللاعب 2 '+w2}</div>
      ${mode&&win?`<div class="muted" style="font-size:13px;margin-top:4px">أسرع رد ليك في المبارزة <b style="color:#fff" dir="ltr">${myMs}</b> ملي</div>`:''}
      <div class="muted" style="font-size:13px;margin-top:4px">أحسن سلسلة انتصارات <b style="color:#fff">${best()}</b></div>
      <div class="row" style="margin-top:14px;gap:8px"><button class="btn sm" id="da" style="margin:0">العب تاني</button><button class="btn sm alt" id="dsh" style="margin:0">شارك نتيجتك</button></div>
      <div class="row" style="margin-top:8px"><button class="btn sm alt" id="dm2" style="margin:0">غيّر الخصم</button></div>
    </div></div>`;
    $('#da',el).onclick=()=>start(mode);
    $('#dm2',el).onclick=()=>menu();
    $('#dsh',el).onclick=()=>shareResult('duel',mode?`كسبت مبارزة الكاوبوي ${w1}-${w2} في «مبارزة الكاوبوي» على الفحل جيمنج`:'مبارزة الكاوبوي انتهت '+w1+'-'+w2+' على الفحل جيمنج');
  };
  window.__duel=()=>({phase:()=>phase,mode:()=>mode,w1:()=>w1,w2:()=>w2,streak:()=>streak,myMs:()=>myMs,botMs:()=>botMs,
    best:best,msg:()=>msg,go:()=>go(),press:w=>press(w),round:()=>round(),end:()=>end(),start:m=>start(m),menu:()=>menu(),
    again:()=>{const b=$('#da',el);if(b)b.click()},
    b1:()=>$('#b1',el),b2:()=>$('#b2',el),msgEl:()=>$('#dm',el),cowboyA:()=>$('#cwa',el),burstEl:()=>$('#dburst',el),
    freeze:()=>stopTimers(),
    dotsL:()=>$('#dl',el),dotsR:()=>$('#dr',el)});
  menu();
});
