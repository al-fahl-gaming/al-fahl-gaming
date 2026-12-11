/* ===== ماكينة القهوة ===== */
add('coffee','ماكينة القهوة','☕','ألعاب مهارة','امسك زرار «اسكب» وسيبه لما القهوة توصل للشريط الأخضر — كل فنجان الشريط بيضيق (3 فرص)',el=>{
  const best=()=>{const v=store.get('cofbest',0);return typeof v==='number'?v:0};
  const TICK=40;
  let score=0,lives=3,level=0,fill=0,target=.5,tol=.14,pour=false,phase='play',streak=0,perfect=0,over=false,msg='',tickStop=null,nextStop=null;
  const rate=()=>.008+Math.min(level,20)*.00065;
  const tolFor=()=>Math.max(.055,.14-level*.006);
  const p2=v=>(Math.max(0,Math.min(1,v))*100).toFixed(2)+'%';
  const HINT='امسك الزرار وسيبه على الشريط الأخضر';
  const STYLE=`<style>
#cfroot{max-width:340px;margin:0 auto}
#cfroot *{box-sizing:border-box}
#cfroot .cfw{position:relative;width:180px;height:180px;margin:2px auto 0}
#cfroot .cup{position:absolute;left:26px;top:14px;width:116px;height:132px;border:4px solid #e9e2d4;border-radius:8px 8px 46px 46px;background:#101720;overflow:hidden;box-shadow:inset 0 0 16px #000b,0 8px 16px #0006}
#cfroot .rim{position:absolute;left:22px;top:6px;width:124px;height:12px;border:4px solid #e9e2d4;border-radius:50%;background:#0b1016;z-index:3}
#cfroot .hand{position:absolute;right:6px;top:44px;width:36px;height:54px;border:5px solid #e9e2d4;border-left:0;border-radius:0 26px 26px 0;z-index:1}
#cfroot .saucer{position:absolute;left:8px;bottom:2px;width:164px;height:12px;border-radius:50%;background:#e9e2d4;opacity:.9;box-shadow:0 6px 10px #0006}
#cfroot .liq{position:absolute;left:0;right:0;bottom:0;background:linear-gradient(#b8783f,#6b3d1d 55%,#3a1f10);box-shadow:inset 0 4px 0 #d9a468;z-index:2}
#cfroot .band{position:absolute;left:0;right:0;background:rgba(76,175,80,.28);border-top:1px solid #66bb6a;border-bottom:1px solid #66bb6a;z-index:2}
#cfroot .ideal{position:absolute;left:0;right:0;border-top:2px dashed #ffd54a;z-index:2}
#cfroot .str{position:absolute;left:82px;width:4px;top:-4px;background:linear-gradient(#9a5f28,#d19a5c);border-radius:2px;opacity:.85;z-index:5;display:none;filter:blur(.5px)}
#cfroot .steam{position:absolute;left:26px;top:0;width:120px;height:30px;pointer-events:none;z-index:4;transition:opacity .4s}
#cfroot .steam i{position:absolute;bottom:0;width:8px;height:26px;border-radius:8px;background:linear-gradient(#ffffff00,#ffffff66,#ffffff00);filter:blur(2px);animation:cfsm 2.6s ease-in-out infinite}
#cfroot .steam i:nth-child(1){left:22px;animation-delay:0s}
#cfroot .steam i:nth-child(2){left:52px;animation-delay:.5s}
#cfroot .steam i:nth-child(3){left:82px;animation-delay:1s}
@keyframes cfsm{0%,100%{transform:translateY(4px) scaleY(.6);opacity:.2}50%{transform:translateY(-10px) scaleY(1.15);opacity:.65}}
</style>`;
  const draw=()=>{
    const s=$('#cfs',el);if(s)s.textContent=score;
    const b=$('#cfb',el);if(b)b.textContent=best();
    const l=$('#cfl',el);if(l)l.textContent=lives;
    const liq=$('#cfliq',el);if(liq)liq.style.height=p2(fill);
    const band=$('#cfband',el);if(band){band.style.bottom=p2(target-tol/2);band.style.height=p2(tol)}
    const ideal=$('#cfideal',el);if(ideal)ideal.style.bottom=p2(target);
    const st=$('#cfstr',el);if(st){st.style.height=(22+124*(1-fill)).toFixed(1)+'px';st.style.display=pour?'block':'none'}
    const sm=$('#cfsteam',el);if(sm)sm.style.opacity=fill>.05?'1':'0';
    const h=$('#cfh',el);if(h)h.innerHTML=msg;
    const btn=$('#cfbtn',el);if(btn){const off=(phase!=='play')||over;btn.disabled=off;btn.style.display=(phase==='judge')?'none':'';btn.style.opacity=off?.45:1;btn.textContent=pour?'سيب لما توصل':'اسكب'}
  };
  const render=()=>{
    el.innerHTML=STYLE+`<div id="cfroot">
      <div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:12.5px;text-align:center;padding:8px 6px;margin-bottom:4px">
        <span>نقط <b class="gold" id="cfs" style="font-size:19px">0</b></span>
        <span>أحسن <b id="cfb" style="font-size:19px">${best()}</b></span>
        <span>فرص <b class="gold" id="cfl" style="font-size:19px">3</b></span>
      </div>
      <div class="cfw">
        <div class="steam" id="cfsteam"><i></i><i></i><i></i></div>
        <div class="hand"></div>
        <div class="cup"><div class="liq" id="cfliq" style="height:0%"></div><div class="band" id="cfband"></div><div class="ideal" id="cfideal"></div></div>
        <div class="rim"></div>
        <div class="str" id="cfstr"></div>
        <div class="saucer"></div>
      </div>
      <div style="text-align:center;margin-top:6px"><button id="cfbtn" class="btn" style="touch-action:none;min-width:210px;padding:14px 22px;font-size:19px;user-select:none">اسكب</button></div>
      <div class="panel" id="cfh" style="text-align:center;font-size:15px;margin-top:8px;min-height:46px;display:flex;align-items:center;justify-content:center;padding:8px 10px"></div>
    </div>`;
    const btn=$('#cfbtn',el);
    btn.addEventListener('pointerdown',hold);
    btn.addEventListener('pointerup',release);
    btn.addEventListener('pointercancel',release);
    btn.addEventListener('pointerleave',release);
    draw();
  };
  const hold=e=>{
    if(e&&e.preventDefault)e.preventDefault();
    if(phase!=='play'||over||pour)return;
    pour=true;msg='سيب الزرار لما القهوة توصل للشريط';draw();
  };
  const release=()=>{if(!pour)return;pour=false;judge()};
  const newCup=()=>{
    tol=tolFor();
    const lo=tol/2+.06,hi=1-tol/2-.05;
    target=lo+Math.random()*(hi-lo);
    fill=0;pour=false;phase='play';msg=HINT;draw();
  };
  const judge=()=>{
    if(phase!=='play')return;
    phase='judge';
    const d=Math.abs(fill-target),half=tol/2,pct=Math.round(d*100);
    if(d<=tol*.3){
      score+=3;perfect++;streak++;
      let extra='';if(streak%3===0){score+=2;extra=' · مكافأة السلسلة 2 نقط'}
      msg=`<b class="good">مظبوط!</b> 3 نقط${extra}`;beep(880,.09);
    }else if(d<=half){
      score+=1;streak=0;msg=`<b class="gold">قريب!</b> نقطة واحدة`;beep(620,.08);
    }else{
      streak=0;lives--;
      const why=fill<target?'ناقص':'زيادة';
      msg=`<b class="bad">${why}</b> — غلطت <span dir="ltr">${pct}%</span> · فرصة راحت`;beep(240,.14);
    }
    level++;draw();
    if(lives<=0){end();return}
    if(nextStop){nextStop();nextStop=null}
    nextStop=later(950,()=>{if(phase==='judge'&&!over)newCup()});
  };
  const end=()=>{
    phase='over';over=true;pour=false;
    if(tickStop){tickStop();tickStop=null}
    if(nextStop){nextStop();nextStop=null}
    const prev=best(),rec=score>prev;
    if(rec)store.set('cofbest',score);
    el.innerHTML=`<div id="cfroot"><div class="panel pop" style="padding:18px"><div class="big gold">${score} نقطة</div><div class="muted" style="margin-top:8px">ظبطت <b style="color:#fff">${perfect}</b> فنجان مظبوط</div><div class="muted" style="font-size:13px;margin-top:4px">${rec?'رقم قياسي جديد':'أحسن نتيجة ليك '+prev}</div><div class="row" style="margin-top:14px;gap:8px"><button class="btn sm" id="cfa" style="margin:0">العب تاني</button><button class="btn sm alt" id="cfsh" style="margin:0">شارك نتيجتك</button></div></div></div>`;
    $('#cfa',el).onclick=()=>start();
    $('#cfsh',el).onclick=()=>shareResult('coffee',`جبت ${score} نقطة في «ماكينة القهوة» وظبطت ${perfect} فنجان — العب على الفحل جيمنج`);
  };
  const start=()=>{
    if(tickStop){tickStop();tickStop=null}
    if(nextStop){nextStop();nextStop=null}
    score=0;lives=3;level=0;streak=0;perfect=0;over=false;pour=false;phase='play';
    render();
    tickStop=every(TICK,()=>{
      if(!pour||phase!=='play'||over)return;
      fill+=rate();
      if(fill>=1){
        fill=1;pour=false;phase='judge';lives--;streak=0;
        msg='<b class="bad">اتكبّت!</b> — فرصة راحت';beep(200,.18);draw();
        if(lives<=0){end();return}
        if(nextStop){nextStop();nextStop=null}
        nextStop=later(950,()=>{if(phase==='judge'&&!over)newCup()});
        return;
      }
      draw();
    });
    newCup();
  };
  window.__coff=()=>({
    state:()=>({score,lives,level,fill,target,tol,pour,phase,over,perfect,streak}),
    setFill:v=>{fill=Math.max(0,Math.min(1,v));draw()},
    hold:()=>hold(),release:()=>release(),
    again:()=>{const b=$('#cfa',el);if(b)b.click()},
    btn:()=>$('#cfbtn',el),cup:()=>$('#cfroot .cup',el),
    band:()=>$('#cfband',el),liquid:()=>$('#cfliq',el),ideal:()=>$('#cfideal',el),
    msg:()=>msg,best:best,newCup:()=>newCup(),end:()=>end(),rate:rate,tolFor:tolFor,
    freeze:()=>{if(tickStop){tickStop();tickStop=null}if(nextStop){nextStop();nextStop=null}}
  });
  start();
});
