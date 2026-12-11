/* ===== الإيقاع ===== */
add('rhythm','الإيقاع','🎵','ألعاب سرعة','علامة بتتحرك على الشريط، دوس في الوقت اللي تكون فيه جوه المنطقة الدهبية. في النص بالظبط = نقطتين، جوه المنطقة = نقطة، بره = محاولة من ٣',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const KEY='fg_rhythm_best';
  const LIVES=3;
  let W=320,cx=160,zw=70,dir=1,spd=3,score=0,combo=0,bestCombo=0,miss=0,over=false,timer=0,msg='',best=0,hits=0,perfects=0,bestAtStart=0;
  try{best=+(localStorage.getItem(KEY)||0)||0}catch(e){best=0}

  const paint=()=>{
    const m=$('#rhM');if(m)m.style.left=Math.round(cx-4)+'px';
    const z=$('#rhZ');if(z){z.style.width=Math.round(zw)+'px';z.style.left=Math.round(W/2-zw/2)+'px'}
    const sc=$('#rhS');if(sc)sc.textContent=ar(score);
    const cb=$('#rhC');if(cb)cb.textContent=ar(combo);
    const lv=$('#rhL');if(lv)lv.textContent=ar(LIVES-miss);
    const bs=$('#rhB');if(bs)bs.textContent=ar(best);
    const mg=$('#rhG');if(mg)mg.textContent=over?'شوف نتيجتك فوق 👆':(msg||'دوس جوه المنطقة الدهبية');
  };

  const dropCard=()=>{const c=$('#rhEnd',el);if(c)c.remove()};

  const end=()=>{
    over=true;clearInterval(timer);
    const isNew=score>bestAtStart&&score>0;
    if(score>best){best=score;try{localStorage.setItem(KEY,String(best))}catch(e){}}
    buzz(90);beep(180,.2,'square',.07);
    msg='';paint();
    const verdict=score>=20?'إيقاع محترف':(score>=10?'ماشي حالك':'محتاج تمرين');
    el.insertAdjacentHTML('afterbegin',`<div class="panel pop" id="rhEnd" style="text-align:center;padding:12px;margin:0 0 8px">
      <div class="big gold">${verdict}</div>
      <div class="muted" style="font-size:14px;margin-top:4px">جبت <b class="gold">${ar(score)}</b> نقطة في <b class="gold">${ar(hits)}</b> دوسة</div>
      <div class="muted" style="font-size:12.5px;margin-top:2px">أطول سلسلة <b class="gold">${ar(bestCombo)}</b> · مظبوط في النص <b class="gold">${ar(perfects)}</b></div>
      <div class="muted" style="font-size:12.5px;margin-top:2px">أحسن نتيجة عندك <b class="gold">${ar(best)}</b></div>
      <p class="muted" style="margin:6px 0 8px">${isNew?'🏆 رقم جديد':(best>0?'لسه مش أحسن من '+ar(best):'لسه مفيش رقم — حاول تكمّل')}</p>
      <div class="row" style="gap:8px;justify-content:center"><button class="btn" id="rhR">العب تاني</button><button class="btn" id="rhSh">شارك نتيجتك</button></div></div>`);
    const r=$('#rhR',el);if(r)r.onclick=()=>start();
    const sh=$('#rhSh',el);if(sh)sh.onclick=()=>shareResult('rhythm','جبت '+ar(score)+' نقطة في «الإيقاع» على الفحل جيمنج');
  };

  const tap=()=>{
    if(over)return '';
    const d=Math.abs(cx-W/2);
    hits++;
    if(d<=zw*0.25){
      score+=2;combo++;perfects++;if(combo>bestCombo)bestCombo=combo;
      beep(760+Math.min(combo,12)*30,.05,'sine',.05);
      msg='تمام! نقطتين';
      zw=Math.max(34,zw-2);spd=Math.min(9.5,spd+0.22);
      paint();return 'perfect';
    }
    if(d<=zw/2){
      score+=1;combo++;if(combo>bestCombo)bestCombo=combo;
      beep(560,.05,'sine',.05);
      msg='كويس، نقطة';
      zw=Math.max(34,zw-1);spd=Math.min(9.5,spd+0.12);
      paint();return 'good';
    }
    combo=0;miss++;
    buzz(50);beep(170,.13,'square',.05);
    msg='بره المنطقة';
    if(miss>=LIVES){paint();end();return 'over'}
    paint();return 'miss';
  };

  const tick=()=>{
    if(over)return;
    cx+=dir*spd;
    if(cx>W-6){cx=W-6;dir=-1}
    if(cx<6){cx=6;dir=1}
    paint();
  };

  const start=()=>{
    clearInterval(timer);
    W=Math.min(Math.round(window.innerWidth*0.9),340);
    cx=Math.round(W*0.18);dir=1;zw=70;spd=3;score=0;combo=0;bestCombo=0;miss=0;over=false;msg='';hits=0;perfects=0;bestAtStart=best;
    dropCard();
    el.innerHTML='<div style="display:flex;flex-direction:column;align-items:center;gap:12px;padding:6px 0">'+
      '<div class="panel" style="display:flex;gap:11px;font-size:13px;padding:7px 12px;white-space:nowrap">'+
      '<span>نقط <b class="gold" style="font-size:15px" id="rhS">٠</b></span>'+
      '<span>سلسلة <b style="font-size:15px" id="rhC">٠</b></span>'+
      '<span>محاولات <b style="font-size:15px" id="rhL">٣</b></span>'+
      '<span>أحسن <b style="font-size:15px" id="rhB">٠</b></span></div>'+
      '<div id="rhF" style="width:'+W+'px;height:200px;border-radius:22px;background:radial-gradient(circle at 50% 45%,#2a2350,#141029);border:1px solid rgba(255,255,255,.13);position:relative;overflow:hidden;touch-action:none;user-select:none">'+
      '<div style="position:absolute;left:6px;right:6px;top:96px;height:10px;border-radius:6px;background:rgba(255,255,255,.14)"></div>'+
      '<div id="rhZ" style="position:absolute;top:90px;height:22px;border-radius:8px;background:rgba(255,213,74,.28);border:1px solid #ffd54a"></div>'+
      '<div id="rhM" style="position:absolute;top:84px;width:8px;height:34px;border-radius:4px;background:#ffd54a;box-shadow:0 0 12px rgba(255,213,74,.6)"></div>'+
      '<div style="position:absolute;left:0;right:0;top:24px;text-align:center;font-size:12px;color:rgba(255,255,255,.45)">دوس جوه الدهبي</div>'+
      '</div>'+
      '<button class="btn" id="rhT" style="width:'+W+'px;font-size:17px;padding:13px">دوس</button>'+
      '<div class="panel" id="rhG" style="font-size:12.5px;padding:8px;min-height:34px;display:flex;align-items:center;justify-content:center;width:'+W+'px;box-sizing:border-box;text-align:center">دوس جوه المنطقة الدهبية</div></div>';
    const f=$('#rhF');
    f.addEventListener('pointerdown',e=>{e.preventDefault();tap()});
    $('#rhT').addEventListener('pointerdown',e=>{e.preventDefault();tap()});
    paint();
    timer=setInterval(tick,16);
    return true;
  };

  el.__rh={
    st:()=>({score,combo,bestCombo,miss,over,cx:Math.round(cx),W,zw:Math.round(zw),spd:Math.round(spd*10)/10,msg,hits,best,perfects}),
    tap:()=>tap(),
    setPos:x=>{cx=Math.max(6,Math.min(W-6,x));paint();return cx},
    tick:n=>{for(let i=0;i<(n||1)&&!over;i++)tick();return Math.round(cx)},
    reset:()=>start()
  };

  window.__rhx={
    st:()=>({score,combo,bestCombo,miss,over,cx:Math.round(cx),W,zw:Math.round(zw),spd:Math.round(spd*10)/10,msg,hits,best,perfects,
      card:!!$('#rhEnd',el),share:!!$('#rhSh',el),field:!!$('#rhF',el),hintTxt:($('#rhG',el)||{textContent:''}).textContent}),
    tap:()=>tap(),
    setPos:x=>{cx=Math.max(6,Math.min(W-6,x));paint();return cx},
    tick:n=>{for(let i=0;i<(n||1)&&!over;i++)tick();return Math.round(cx)},
    reset:()=>start(),
    dismiss:dropCard,
    cardText:()=>{const c=$('#rhEnd',el);return c?c.textContent:''}
  };

  start();
});
