/* ===== الكلمة المقلوبة ===== */
add('backword','الكلمة المقلوبة','🔁','ألعاب كلمات','اضغط حروف الكلمة بالعكس — من آخر حرف لأول حرف — لحد ما تكمّل الكلمة مقلوبة صح (١٠ كلمات، كل ما تتقدّم الكلمة تطول)',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ad=n=>String(n).replace(/[0-9]/g,d=>AR[d]);
  const ltr=v=>'<span dir="ltr" style="unicode-bidi:bidi-override;direction:ltr">'+v+'</span>';
  const W='مدرسة كتاب شمس قمر سيارة طيارة نجمة شجرة وردة بحر جبل نهر مطر ثلج قلم باب شباك كرسي طاولة تفاح موز برتقال عنب قطة كلب حصان جمل أسد فيل سمكة عصفور مصر قاهرة اسكندرية سفرة مفتاح ساعة هاتف شاشة بيت جامع'.split(' ');
  const TOT=10;
  const rev=w=>[...w].reverse().join('');
  const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=rand(i+1);const t=a[i];a[i]=a[j];a[j]=t}return a};

  let q=0,score=0,streak=0,bestStreak=0,over=false,locked=false,msg='',cur=null,tiles=[],built=[],mistakes=[],t0=Date.now(),pending=null,queue=[];
  const recStart=+(store.get('bwbest',0)||0),sbest0=+(store.get('bwstreak',0)||0);
  let liveBest=recStart,recBase=recStart,comboBest=sbest0,sbest=sbest0;
  const plA=n=>n===0?'ولا إجابة':n===1?'إجابة واحدة':n===2?'إجابتين':(n<=10?n+' إجابات':n+' إجابة');
  const plW=n=>n===0?'ولا كلمة':n===1?'كلمة واحدة':n===2?'كلمتين':(n<=10?n+' كلمات':n+' كلمة');
  const plSec=n=>n===0?'ولا ثانية':n===1?'ثانية واحدة':n===2?'ثانيتين':(n<=10?n+' ثواني':n+' ثانية');

  const hud=()=>{
    const a=$('#bwq',el);if(!a)return;
    a.textContent='سؤال '+ad(q+1)+' من '+ad(TOT);
    const s=$('#bws',el);if(s)s.textContent='صح '+ad(score);
    const t=$('#bwt',el);if(t)t.textContent='ثواني '+ad(Math.floor((Date.now()-t0)/1000));
    const k=$('#bwk',el);
    if(k){if(streak>=2&&!over){k.style.display='';k.innerHTML='متتالي '+ltr('×'+streak)}else{k.style.display='none';k.textContent=''}}
  };

  const paint=()=>{
    if(!cur)return;
    const w=$('#bww',el);if(w)w.textContent=cur.w;
    const n=$('#bwn',el);if(n)n.textContent=ad(cur.len)+' حروف';
    const box=$('#bwslots',el);
    if(box){
      let s='';
      for(let i=0;i<cur.len;i++){
        const ch=built[i]!==undefined?tiles[built[i]].ch:'';
        const next=(i===built.length&&!locked&&!over);
        s+='<div class="bwslot" style="width:38px;height:44px;display:flex;align-items:center;justify-content:center;border-radius:10px;font-size:22px;font-weight:800;background:'+(ch?'#2b3f58':'rgba(255,255,255,.05)')+';border:1px '+(ch?'solid':'dashed')+' '+(next?'#ffd54a':'rgba(255,255,255,.22)')+';color:'+(ch?'#eaf3ff':'transparent')+'">'+(ch||'·')+'</div>';
      }
      box.innerHTML=s;
    }
    const tb=$('#bwtiles',el);
    if(tb){
      let s='';
      tiles.forEach((t,i)=>{
        const on=t.used;
        s+='<button class="btn sm bwtt" data-i="'+i+'" style="font-size:24px;font-weight:800;padding:9px 15px;min-width:52px;margin:2px;'+(on?'opacity:.28;':'')+'">'+t.ch+'</button>';
      });
      tb.innerHTML=s;
      Array.prototype.forEach.call(tb.querySelectorAll('button'),b=>{listen(b,'click',()=>tap(+b.dataset.i))});
    }
    const u=$('#bwundo',el);if(u)u.style.display=built.length&&!locked?'':'none';
    const m=$('#bwm',el);
    if(m){if(msg){m.innerHTML=msg}else{m.textContent='اختار آخر حرف في «'+cur.w+'» الأول'}}
    hud();
  };

  const tap=i=>{
    if(over||locked||!cur)return null;
    const t=tiles[i];if(!t||t.used)return null;
    t.used=true;built.push(i);
    msg='';paint();
    if(built.length>=cur.len)evaluate();
    return built.length;
  };

  const undo=()=>{
    if(over||locked||!built.length)return null;
    const i=built.pop();tiles[i].used=false;msg='';paint();return built.length;
  };

  const evaluate=()=>{
    const made=built.map(i=>tiles[i].ch).join('');
    const target=cur.rev;
    if(made===target){
      score++;streak++;if(streak>bestStreak)bestStreak=streak;
      beep(720,.06);
      if(score>liveBest){liveBest=score;store.set('bwbest',liveBest)}
      if(bestStreak>comboBest){comboBest=bestStreak;store.set('bwstreak',bestStreak)}
      const last=[...cur.w].pop(),first=[...cur.w][0];
      msg='<div><b class="good">صح</b> · آخر حرف في «'+cur.w+'» هو «'+last+'» فبقى أول حرف في «'+target+'»</div>';
      locked=true;paint();
      if(q+1>=TOT){pending=later(900,()=>{pending=null;finish()})}
      else{pending=later(1500,()=>{pending=null;nextRound()})}
      return true;
    }
    streak=0;
    mistakes.push({w:cur.w,rev:target,made:made});if(mistakes.length>5)mistakes.shift();
    buzz(60);beep(180,.15,'square',.05);
    let firstBad=-1;
    for(let i=0;i<target.length;i++){if(made[i]!==target[i]){firstBad=i;break}}
    const seq=target.split('').map((c,i)=>'<span style="display:inline-block;min-width:24px;padding:2px 4px;margin:0 2px;border-radius:6px;font-size:20px;font-weight:800;'+(i===firstBad?'background:#a72c22;color:#fff;':'background:rgba(255,255,255,.08)')+'">'+c+'</span>').join('');
    msg='<div><b class="bad">لأ</b> · الترتيب الصح</div><div style="margin-top:5px;text-align:center">'+seq+'</div>'+
      (firstBad>-1?'<div class="muted" style="font-size:12.5px;margin-top:4px">أول غلطة في الحرف رقم '+ad(firstBad+1)+' — انت كتبت «'+made[firstBad]+'»</div>':'');
    locked=true;paint();
    if(q+1>=TOT){pending=later(1600,()=>{pending=null;finish()})}
    else{pending=later(1900,()=>{pending=null;nextRound()})}
    return false;
  };

  const nextRound=()=>{
    if(over)return false;
    locked=false;msg='';built=[];
    q=Math.min(q+1,TOT-1);
    loadWord();
    return true;
  };

  const loadWord=()=>{
    const w=queue[q%queue.length];
    cur={w,rev:rev(w),len:[...w].length};
    tiles=[...w].map((ch,i)=>({i,ch,used:false}));
    shuffle(tiles);
    built=[];locked=false;msg='';
    paint();
  };

  const finish=()=>{
    if(over)return;
    over=true;locked=true;
    const secs=Math.max(1,Math.round((Date.now()-t0)/1000));
    const rec=score>recBase&&score>0;
    if(rec){recBase=score;store.set('bwbest',score);liveBest=score}
    const best=Math.max(recBase,score);
    if(bestStreak>comboBest){comboBest=bestStreak;store.set('bwstreak',bestStreak)}
    sbest=Math.max(comboBest,bestStreak);
    const pct=Math.round(score*100/TOT);
    const title=rec?'رقم قياسي جديد!':'خلصت الجولة';
    let bad='';
    if(mistakes.length){
      const shown=mistakes.slice(-3);
      bad='<div class="muted" style="font-size:12.5px;margin-top:8px">غلطت في:</div>'+
        shown.map(x=>'<div style="font-size:15px;margin-top:3px">«'+x.w+'»</div>').join('')+
        (mistakes.length>3?'<div class="muted" style="font-size:12px;margin-top:3px">و '+plW(mistakes.length-3)+' كمان</div>':'');
    }
    const cardEl=$('#bwCard',el);
    if(cardEl){
      cardEl.innerHTML='<div class="big '+(rec?'good':'gold')+'">'+title+'</div>'+
        '<div style="font-size:14.5px;margin-top:6px">جبت '+plA(score)+' صح من '+plW(TOT)+'</div>'+
        '<div style="font-size:13.5px;margin-top:4px;color:#cfc6ff">دقة <b class="gold">'+pct+'٪</b></div>'+
        '<div style="font-size:13px;margin-top:2px;color:#cfc6ff">أطول سلسلة في الجولة: <b class="gold">'+plA(bestStreak)+'</b></div>'+
        '<div style="font-size:13px;margin-top:2px;color:#cfc6ff">أطول سلسلة عندك: <b class="gold">'+plA(sbest)+'</b></div>'+
        '<div style="font-size:13px;margin-top:2px;color:#cfc6ff">أحسن نتيجة عندك: <b class="gold">'+plA(best)+' صح</b></div>'+
        '<p class="muted" style="margin:6px 0 8px;font-size:12.5px">الوقت: <b class="gold">'+plSec(secs)+'</b></p>'+
        bad+
        '<div class="row" style="gap:8px;margin-top:10px"><button class="btn" id="bwA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button><button class="btn alt" id="bwSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button></div>';
      cardEl.style.display='block';
    }
    const bodyEl=$('#bwBody',el);if(bodyEl)bodyEl.style.display='none';
    const a=$('#bwA',el);if(a)listen(a,'click',start);
    const sh=$('#bwSh',el);if(sh)listen(sh,'click',()=>shareResult('backword','الكلمة المقلوبة · '+title+' · جبت '+score+' من '+TOT+' · دقة '+pct+'٪'));
    if(rec)confetti();
  };

  const start=()=>{
    q=0;score=0;streak=0;bestStreak=0;over=false;locked=false;msg='';mistakes=[];built=[];t0=Date.now();
    if(pending){pending();pending=null}
    const old=$('#bwCard',el);if(old)old.remove();
    queue=shuffle([...W]).slice(0,TOT).sort((a,b)=>[...a].length-[...b].length);
    el.innerHTML='<div class="panel" id="bwCard" style="display:none;text-align:center;padding:12px 10px;margin:0 0 8px"></div><div id="bwBody" style="display:flex;flex-direction:column;align-items:center;gap:8px;padding:2px 0 6px">'+
      '<div class="panel" id="bwH" style="display:flex;gap:6px 10px;align-items:center;justify-content:space-between;flex-wrap:wrap;font-size:13px;width:min(94vw,352px);box-sizing:border-box">'+
      '<span id="bwq">سؤال ١ من ١٠</span><span id="bws">صح ٠</span><span id="bwk" style="display:none;color:#f0c040"></span><span id="bwt" class="gold">ثواني ٠</span></div>'+
      '<div class="panel" style="text-align:center;padding:10px 8px;width:min(94vw,352px);box-sizing:border-box">'+
      '<div class="muted" style="font-size:12px">اكتب الكلمة دي بالعكس</div>'+
      '<div style="font-size:34px;font-weight:800;color:#ffd54a;margin-top:2px" id="bww">—</div>'+
      '<div class="muted" style="font-size:11.5px;margin-top:2px" id="bwn">—</div></div>'+
      '<div id="bwslots" dir="rtl" style="display:flex;flex-direction:row;direction:rtl;gap:6px;justify-content:center;flex-wrap:wrap;width:min(94vw,352px)"></div>'+
      '<div id="bwtiles" dir="rtl" style="display:flex;flex-direction:row;direction:rtl;gap:8px;justify-content:center;flex-wrap:wrap;width:min(94vw,352px)"></div>'+
      '<button class="btn sm alt" id="bwundo" style="font-size:14px;padding:7px 16px;display:none;margin:2px">رجّع حرف</button>'+
      '<div class="panel" id="bwm" style="font-size:13px;padding:9px;min-height:38px;display:flex;flex-direction:column;align-items:center;justify-content:center;width:min(94vw,352px);box-sizing:border-box;text-align:center">—</div></div>';
    const u=$('#bwundo',el);if(u)listen(u,'click',()=>undo());
    loadWord();
    return true;
  };

  every(500,()=>{if(!over)hud()});

  window.__bwx={
    st:()=>({q,score,streak,bestStreak,over,locked,built:built.length}),
    cur:()=>cur?{w:cur.w,rev:cur.rev,len:cur.len}:null,
    tiles:()=>tiles.map(t=>({ch:t.ch,used:t.used})),
    slots:()=>{const s=$('#bwslots',el);return s?s.querySelectorAll('.bwslot').length:0},
    slotText:()=>{const s=$('#bwslots',el);return s?s.textContent.replace(/·/g,''):''},
    tap:i=>{const b=el.querySelector('#bwtiles button[data-i="'+i+'"]');if(b){b.click();return true}return null},
    tapLetter:ch=>{for(let i=0;i<tiles.length;i++){if(tiles[i].ch===ch&&!tiles[i].used){const b=el.querySelector('#bwtiles button[data-i="'+i+'"]');if(b){b.click();return true}}}return null},
    undo:()=>{const u=$('#bwundo',el);if(u&&u.style.display!=='none'){u.click();return true}return undo()},
    ready:()=>!over&&!locked,
    answer:()=>cur?cur.rev:'',
    score:()=>score,streak:()=>streak,bestStreak:()=>bestStreak,over:()=>over,miss:()=>mistakes.length,
    best:()=>Math.max(liveBest,score),bestSaved:()=>sbest,
    msg:()=>{const m=$('#bwm',el);return m?m.textContent:''},
    hudText:()=>{const h=$('#bwH',el);return h?h.textContent:''},
    card:()=>{const c=$('#bwCard',el);return !!c&&c.style.display!=='none'},
    cardText:()=>{const c=$('#bwCard',el);return c?c.textContent:''},
    cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='bwCard',
    bodyDisp:()=>{const b=$('#bwBody',el);return b?b.style.display:''},
    setScore:n=>{score=n;return score},
    setQ:n=>{q=n;return q},
    setStreak:n=>{streak=n;if(n>bestStreak)bestStreak=n;return streak},
    next:()=>{if(pending){pending();pending=null}if(over)return false;nextRound();return true},
    finish:()=>{if(pending){pending();pending=null}finish();return true}
  };

  start();
});
