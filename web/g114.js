add('sortnum','رتّب الأعداد','🔢','ألعاب ذكاء','دوس على الأعداد من الأصغر للأكبر (كسور وعشرية ونسب وجذور) — 3 أرواح. كل اختيار صح بيوريك قيمة الرقم بالعشري، ولو غلطت بيظهرلك ترتيب القيم الصح بالتفصيل',el=>{
  const FR=[[1,2],[1,3],[2,3],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,8],[3,8],[5,8],[7,8],[1,10],[7,10],[9,10],[1,6],[5,6],[2,7],[3,7]];
  const RT=[['√4',2],['√9',3],['√16',4],['√25',5],['√36',6],['√49',7],['2³',8],['3³',27],['2⁴',16],['5²',25],['√64',8],['4²',16]];
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]||c).join('');
  const R=n=>Math.floor(Math.random()*n);
  const dec=v=>{const s=(Math.round(v*1000)/1000).toFixed(3).replace(/0+$/,'').replace(/\.$/,'');return s===''?'0':s};
  let best0=+(store.get('snbest',0)||0);
  const plS=n=>n===0?'ولا مرحلة':n===1?'مرحلة واحدة':n===2?'مرحلتين':(n<=10?n+' مراحل':n+' مرحلة');
  const plA=n=>n===0?'ولا إجابة':n===1?'إجابة واحدة':n===2?'إجابتين':(n<=10?n+' إجابات':n+' إجابة');
  let score=0,lives=3,over=false,items=[],next0=0,trail=[],note='',reveal=[],streak=0,bestStreak=0,best=best0;

  const mk=k=>{
    if(k===0){const f=FR[R(FR.length)];return {l:f[0]+'/'+f[1],v:f[0]/f[1]}}
    if(k===1){const v=(1+R(19))/20;return {l:v.toFixed(2),v}}
    if(k===2){const p=(1+R(19))*5;return {l:p+'%',v:p/100}}
    const r=RT[R(RT.length)];return {l:r[0],v:r[1]};
  };

  const build=()=>{
    const n=score<3?3:score<6?4:5;
    const kinds=score<3?[0,1,2]:[0,1,2,3];
    let arr;
    for(let tries=0;tries<60;tries++){
      arr=Array.from({length:n},()=>mk(kinds[R(kinds.length)]));
      let ok=true,seen={};
      for(let i=0;i<n;i++){
        if(seen[arr[i].l])ok=false;seen[arr[i].l]=1;
        for(let j=i+1;j<n;j++)if(Math.abs(arr[i].v-arr[j].v)<0.02)ok=false;
      }
      if(ok)break;
    }
    items=arr.map((x,i)=>({...x,id:i,done:false}));
    next0=0;trail=[];note='';reveal=[];
    draw();
    return items.length;
  };

  const draw=()=>{
    const hearts='❤️'.repeat(Math.max(0,lives));
    let rows='';
    if(reveal.length){
      rows='<div class="panel" style="padding:8px 10px;width:min(94vw,352px);box-sizing:border-box">'+
        '<div class="muted" style="font-size:11.5px;margin-bottom:3px">الترتيب الصح من الأصغر:</div>'+
        reveal.map((t,i)=>'<div style="font-size:12.5px;padding:1px 0"><span class="muted">'+ar(i+1)+')</span> <b>'+t+'</b></div>').join('')+'</div>';
    }
    el.innerHTML='<div id="snBody">'+'<div class="panel" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px 8px;font-size:12.5px;text-align:center;padding:8px 10px;width:min(94vw,352px);box-sizing:border-box">'+
      '<span>مراحل <b class="gold" id="sc">'+ar(score)+'</b></span>'+
      '<span>أرواح <b id="lv">'+(hearts||'—')+'</b></span>'+
      '<span>متتالي <b id="stk">'+ar(streak)+'</b></span>'+
      '<span>الأفضل <b class="gold" id="bs">'+(best?ar(best):'—')+'</b></span></div>'+
      '<div class="panel" style="text-align:center">دوس على الأعداد من <b class="gold">الأصغر</b> للأكبر</div>'+
      '<div id="op" dir="ltr" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">'+
      items.map(x=>'<button class="btn" data-i="'+x.id+'" '+((x.done||over)?'disabled':'')+' style="font-size:24px;padding:18px 4px;'+((x.done||over)?'opacity:.32':'')+'">'+x.l+'</button>').join('')+'</div>'+
      '<div class="panel" id="nt" style="text-align:center;min-height:44px;display:flex;align-items:center;justify-content:center;width:min(94vw,352px);box-sizing:border-box;font-size:12.5px">'+(note||'اختار الأصغر الأول')+'</div>'+
      '<div id="tr" dir="ltr" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center">'+
      trail.map((t,i)=>'<span style="font-size:12px;font-weight:700;padding:3px 9px;border-radius:9px;background:#ffffff14;border:1px solid #4dff8766;color:#4dff87">'+(i+1)+'. '+t+'</span>').join('')+'</div>'+
      rows+'</div>';
    $$('#op button',el).forEach(b=>b.onclick=()=>pick(+b.dataset.i));
    if(over){
      const rec=score>best0;
      const bd=$('#snBody',el);if(bd)bd.style.display='none';
      const old=$('#snCard',el);if(old)old.remove();
      const card=document.createElement('div');
      card.id='snCard';card.className='panel';
      card.style.cssText='padding:14px;text-align:center;border:1px solid '+(rec?'#4dff8766':'#ffffff22')+';width:min(94vw,352px);box-sizing:border-box';
      card.innerHTML='<div class="big '+(rec?'good':'')+'">'+(rec?'رقم قياسي جديد!':'خلصت الجولة')+'</div>'+
        '<div style="margin-top:5px">وصلت '+plS(score)+'</div>'+
        '<div class="muted" style="font-size:12.5px;line-height:1.85;margin-top:3px">أطول سلسلة صح: '+plA(bestStreak)+'<br>أحسن نتيجة عندك: '+plS(Math.max(best0,score))+'</div>'+
        '<div style="display:flex;gap:8px;margin-top:12px">'+
        '<button class="btn sm" id="snA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>'+
        '<button class="btn sm alt" id="snSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button></div>';
      el.insertBefore(card,el.firstElementChild);
      $('#snA',el).onclick=()=>start();
      $('#snSh',el).onclick=()=>shareResult('sortnum','وصلت '+plS(score)+' في «رتّب الأعداد» على الفحل جيمنج');
    }
  };

  const endRun=()=>{
    over=true;
    if(score>best){best=score;store.set('snbest',score)}
    beep(200,.3);draw();
  };

  const pick=i=>{
    if(over)return false;
    const it=items[i];if(!it||it.done)return false;
    const sorted=[...items].sort((a,b)=>a.v-b.v);
    if(sorted[next0].id===i){
      it.done=true;next0++;streak++;if(streak>bestStreak)bestStreak=streak;
      trail.push(it.l);
      note='<b class="good">صح</b> · '+it.l+' = '+dec(it.v);
      reveal=[];
      beep(600+next0*80,.04);
      if(next0===items.length){
        score++;beep(900,.12);
        note='<b class="good">الترتيب صح كله</b> · كل القيم اتظبطت';
        reveal=sorted.map(x=>x.l+' = '+dec(x.v));
        draw();
        later(700,()=>{if(!over)build()});
        return true;
      }
      draw();
      return true;
    }
    lives--;streak=0;
    note='<b class="bad">لأ</b> · '+it.l+' = '+dec(it.v)+' · أصغر قيمة كانت '+sorted[next0].l+' = '+dec(sorted[next0].v);
    reveal=sorted.filter(x=>!x.done).map(x=>x.l+' = '+dec(x.v));
    beep(150,.15);
    if(lives<=0){endRun();return false}
    draw();
    return false;
  };

  const start=()=>{
    best0=+(store.get('snbest',0)||0);
    score=0;lives=3;over=false;streak=0;bestStreak=0;trail=[];note='';reveal=[];
    const old=$('#snCard',el);if(old)old.remove();
    build();
    return true;
  };

  window.__sx={
    st:()=>({score,lives,over,next0,streak,bestStreak,best,round:items.length,done:items.filter(x=>x.done).length}),
    items:()=>items.map(x=>({id:x.id,l:x.l,v:x.v,done:x.done})),
    sorted:()=>[...items].sort((a,b)=>a.v-b.v).map(x=>({id:x.id,l:x.l,v:x.v})),
    trail:()=>trail.slice(),
    note:()=>{const n=$('#nt',el);return n?n.textContent:''},
    noteHtml:()=>note,
    reveal:()=>reveal.slice(),
    pick:i=>pick(i),
    build:()=>build(),
    start:()=>start(),
    card:()=>!!$('#snCard',el),
    cardFirst:()=>!!$('#snCard',el)&&el.firstElementChild.id==='snCard',
    bodyDisp:()=>{const b=$('#snBody',el);return b?b.style.display:''},
    endNow:(o)=>{if(o){if(typeof o.score==='number')score=o.score;if(typeof o.streak==='number')bestStreak=o.streak}if(!over){lives=0;endRun()}return true},
    cardText:()=>{const c=$('#snCard',el);return c?c.textContent:''},
    best:()=>best,
    dec:v=>dec(v)
  };

  build();
});
