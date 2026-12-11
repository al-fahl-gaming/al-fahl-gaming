/* ===== لعبة العداد الذهبي ===== */
add('stopwatch','العداد الذهبي','⏱','ألعاب سرعة','العداد بيجري من غير أرقام — دوس «أوقف» عند الرقم المطلوب. 5 جولات ونقاط على الدقة ومستويين',el=>{
  const SETS={easy:[2,3,4,5,6],hard:[1.5,2.5,3.5,4.5,2.0]};
  const fmt=v=>v.toFixed(2);
  let bestErr=null,bestScore=0;
  try{bestErr=store.get('swBest',null);bestScore=+store.get('swScore',0)||0}catch(e){}
  let diff='easy';try{const d=store.get('swDiff','');if(d==='easy'||d==='hard')diff=d}catch(e){}
  let round=0,phase='idle',total=0,score=0,elapsed=0,err=0,t0=0,msg='دوس ابدأ وعدّ في دماغك';
  const hist=[];

  el.innerHTML='<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">'
    +'<span style="white-space:nowrap">المطلوب <b class="gold" id="swT" style="font-size:18px">2.0</b></span>'
    +'<span style="white-space:nowrap">جولة <b id="swR" style="font-size:18px">1/5</b></span>'
    +'<span style="white-space:nowrap">نقاط <b class="good" id="swP" style="font-size:18px">0</b></span></div>'
    +'<div id="swend"></div>'
    +'<div class="row" style="margin:0 0 4px">'
    +'<button class="btn sm" data-d="easy" id="swde" style="margin:2px;color:#fff">هادي</button>'
    +'<button class="btn sm" data-d="hard" id="swdh" style="margin:2px;color:#fff">تحدي</button></div>'
    +'<div class="panel" style="text-align:center;padding:14px 10px">'
    +'<div style="font-size:34px;font-weight:bold;letter-spacing:1px" id="swD">2.0 ث</div>'
    +'<div style="height:14px;border-radius:8px;background:#ffffff22;overflow:hidden;margin-top:12px">'
    +'<div id="swBar" style="height:100%;width:0%;background:linear-gradient(90deg,#66bb6a,#ffd54a)"></div></div>'
    +'<div id="swV" style="font-size:13px;margin-top:8px;min-height:18px"></div>'
    +'<div id="swdots" style="display:flex;gap:6px;justify-content:center;margin-top:10px"></div></div>'
    +'<div class="panel" style="text-align:center;font-size:15px;min-height:22px" id="swM">دوس ابدأ وعدّ في دماغك</div>'
    +'<div class="row" style="display:grid;grid-template-columns:1fr;gap:8px;max-width:420px;margin:8px auto 0">'
    +'<button class="btn" id="swGo" style="font-size:17px;padding:14px">ابدأ</button></div>'
    +'<div class="panel" style="text-align:center;font-size:12px;margin-top:6px;opacity:.85">أقل مجموع خطأ: <b id="swBest">—</b> · أعلى نقاط: <b id="swBestS">0</b></div>';
  const q=id=>document.getElementById(id);
  const targets=()=>SETS[diff];
  const target=()=>targets()[Math.min(round,targets().length-1)];
  const dots=()=>{const d=q('swdots');if(!d)return;
    let h='';for(let i=0;i<5;i++){const r=hist[i];
      const c=!r?'#ffffff22':(r.pts===3?'#66bb6a':r.pts===2?'#ffd54a':'#ef5350');
      h+='<span style="width:14px;height:14px;border-radius:50%;background:'+c+';display:inline-block"></span>'}
    d.innerHTML=h;};

  const render=()=>{
    const t=q('swT'),r=q('swR'),p=q('swP');
    if(t)t.textContent=target().toFixed(1);
    if(r)r.textContent=Math.min(round+1,5)+'/5';
    if(p)p.textContent=score;
    const d=q('swD');
    if(d){if(phase==='run')d.textContent='؟';else if(phase==='done')d.textContent=fmt(elapsed)+' ث';
      else if(phase==='end')d.textContent=fmt(total)+' ث';else d.textContent=target().toFixed(1)+' ث'}
    const m=q('swM');if(m)m.textContent=msg;
    const be=q('swBest');if(be)be.textContent=(bestErr===null)?'—':fmt(bestErr);
    const bs=q('swBestS');if(bs)bs.textContent=bestScore;
    const bar=q('swBar');
    if(bar){
      if(phase==='done'){const near=Math.max(0,1-Math.min(err,.5)*2);
        bar.style.width=(near*100).toFixed(0)+'%';
        bar.style.background=err<=.1?'linear-gradient(90deg,#66bb6a,#a5d6a7)':err<=.25?'linear-gradient(90deg,#ffd54a,#ffb300)':'linear-gradient(90deg,#ef5350,#b71c1c)'}
      else{bar.style.width='0%';bar.style.background='linear-gradient(90deg,#66bb6a,#ffd54a)'}
    }
    const v=q('swV');
    if(v)v.innerHTML=(phase==='done')?('<b class="'+(err<=.1?'good':err<=.25?'gold':'bad')+'">'+verdict(err)+'</b> · فرق '+fmt(err)+' ث · +'+ptsOf(err)+' نقطة'):(phase==='run'?'<span class="muted">بيتحسب… مفيش أرقام بتساعدك</span>':'');
    const go=q('swGo');
    if(go){if(phase==='run'){go.textContent='أوقف!';go.className='btn'}
      else if(phase==='done'){go.textContent=(round>=4)?'شوف النتيجة':'الجولة اللي بعدها';go.className='btn alt'}
      else if(phase==='end'){go.textContent='العب تاني';go.className='btn'}
      else{go.textContent='ابدأ';go.className='btn'}}
    ['swde','swdh'].forEach(id=>{const b=q(id);if(!b)return;
      const on=b.dataset.d===diff;
      b.style.background=on?'#5e35b1':'#241640';
      b.style.boxShadow=on?'inset 0 0 0 2px #b39ddb':'0 3px 0 #12082a';});
    dots();
  };
  const verdict=e=>e<=.1?'مظبوط جدًا':e<=.25?'قريب':'بعيد';
  const ptsOf=e=>e<=.1?3:e<=.25?2:1;

  const start=()=>{
    if(phase!=='idle')return false;
    phase='run';t0=performance.now();elapsed=0;
    msg='عدّ في دماغك… وأوقف عند '+target().toFixed(1)+' ثانية';
    beep(600,.04);
    render();return true;
  };
  const finish=ms=>{
    if(phase!=='run')return false;
    elapsed=Math.round(ms/10)/100;
    err=Math.round(Math.abs(elapsed-target())*100)/100;
    total=Math.round((total+err)*100)/100;
    const pts=ptsOf(err);score+=pts;
    hist[round]={target:target(),err,pts,elapsed};
    phase='done';
    msg=(err<=.1)?('قريب أوي! فرق '+fmt(err)+' ث'):('فرق '+fmt(err)+' ث — المطلوب كان '+target().toFixed(1));
    beep(err<=.1?950:300,.08);
    render();return true;
  };
  const stop=()=>finish(performance.now()-t0);
  const next=()=>{
    if(phase==='end'){reset();return true}
    if(phase!=='done')return false;
    round++;
    if(round>=5){
      phase='end';
      msg='خلصت — مجموع الخطأ '+fmt(total)+' ث';
      if(bestErr===null||total<bestErr){bestErr=total;try{store.set('swBest',bestErr)}catch(e){}}
      if(score>bestScore){bestScore=score;try{store.set('swScore',bestScore)}catch(e){}}
      endCard();render();return true;
    }
    phase='idle';elapsed=0;msg='دوس ابدأ';render();return true;
  };
  const endCard=()=>{
    const e=q('swend');if(!e)return;
    e.innerHTML='<div class="panel pop" style="text-align:center"><div class="big good">'+score+' من 15 نقطة</div>'
      +'<div class="muted">مجموع الخطأ '+fmt(total)+' ث · أقل مجموع '+(bestErr===null?'—':fmt(bestErr))+' · أعلى نقاط '+bestScore+'</div>'
      +'<button class="btn" id="sww" style="margin-top:8px">العب تاني</button>'
      +'<button class="btn alt" id="swsh" style="margin-top:8px">شارك نتيجتك</button></div>';
    const w=q('sww');if(w)listen(w,'click',()=>reset());
    const sh=q('swsh');if(sh)listen(sh,'click',()=>shareResult('stopwatch','جبت '+score+' من 15 في «العداد الذهبي»'));
  };
  const reset=()=>{round=0;total=0;score=0;elapsed=0;err=0;phase='idle';hist.length=0;
    msg='دوس ابدأ وعدّ في دماغك';const e=q('swend');if(e)e.innerHTML='';render()};

  q('swGo').onclick=()=>{
    if(phase==='run')return stop();
    if(phase==='done'||phase==='end')return next();
    return start();
  };
  ['swde','swdh'].forEach(id=>{const b=q(id);if(b)b.onclick=()=>{
    const d=b.dataset.d;if(d===diff)return;diff=d;try{store.set('swDiff',d)}catch(e){}
    reset();};});

  el.__sw={st:()=>({round,target:target(),phase,msg,total,error:err,elapsed,score,best:bestErr,bestScore,diff}),
    start:()=>start(),stop:()=>stop(),stopSim:ms=>finish(ms),next:()=>next(),reset:()=>reset(),draw:()=>render()};
  window.__sws=()=>({phase:()=>phase,round:()=>round,score:()=>score,total:()=>total,err:()=>err,
    target:()=>target(),diff:()=>diff,elapsed:()=>elapsed,best:()=>bestErr,bestScore:()=>bestScore,
    hist:()=>hist,start,stop,stopSim:finish,next,reset,
    setPhase:p=>{phase=p},barW:()=>{const b=q('swBar');return b?b.style.width:''},
    dots:()=>{const d=q('swdots');return d?d.querySelectorAll('span').length:0},
    msg:()=>msg,label:()=>{const g=q('swGo');return g?g.textContent:''}});
  reset();
});
