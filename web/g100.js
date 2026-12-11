/* ===== اللون المختلف ===== */
add('oddcolor','اللون المختلف (وقت)','🎨','ألعاب ذكاء','لاقي المربع اللي لونه مختلف شوية قبل ما الوقت يخلص. كل مرحلة الشبكة بتكبر والفرق في اللون بيصغر، والصح بيزود الوقت. شريط الوقت فوق بيوريك فاضل كام',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]||c).join('');
  const KEY='ocbest',KEY2='ocstreak';
  const FULL=30;
  let score=0,left=FULL,over=false,streak=0,sessBest=0,bestStreak=0,best=0,cur=0,timer=0,msg='',wrongAt=-1,prevBest=0,lastLine='';
  try{best=+(localStorage.getItem(KEY)||0)||0;bestStreak=+(localStorage.getItem(KEY2)||0)||0}catch(e){}

  const nNow=()=>Math.min(9,3+Math.floor(score/2));

  const paint=()=>{
    const t=$('#ocT',el);if(t)t.textContent=ar(Math.max(0,left));
    const s=$('#ocS',el);if(s)s.textContent=ar(score);
    const k=$('#ocK',el);if(k)k.textContent=ar(streak);
    const b=$('#ocB',el);if(b)b.textContent=ar(best);
    const g=$('#ocN2',el);if(g)g.textContent=ar(nNow())+'×'+ar(nNow());
    const bar=$('#ocBar',el);
    if(bar){
      const pct=Math.max(0,Math.min(100,left/FULL*100));
      bar.style.width=pct+'%';
      bar.style.background=pct>33?'linear-gradient(90deg,#4caf50,#8bc34a)':(pct>16?'linear-gradient(90deg,#ffd54a,#ffb300)':'linear-gradient(90deg,#ef5350,#c62828)');
    }
    const m=$('#ocM',el);if(m)m.textContent=msg||'دوس على المربع اللي لونه مختلف';
  };

  const plStage=k=>k===0?'ولا مرحلة':k===1?'مرحلة واحدة':k===2?'مرحلتين':(k<=10?k+' مراحل':k+' مرحلة');
  const plChain=k=>k===0?'ولا سلسلة':k===1?'سلسلة واحدة':k===2?'سلسلتين':(k<=10?k+' سلاسل':k+' سلسلة');
  const end=()=>{
    if(over)return;
    over=true;clearInterval(timer);
    const rec=score>prevBest;
    if(rec){best=score;try{localStorage.setItem(KEY,String(best))}catch(e){}}
    const bestNow=rec?score:prevBest;
    if(sessBest>bestStreak){bestStreak=sessBest;try{localStorage.setItem(KEY2,String(bestStreak))}catch(e){}}
    const bestChain=Math.max(bestStreak,sessBest);
    buzz(90);beep(170,.2,'square',.07);
    const old=$('#ocCard',el);if(old)old.remove();
    const title=rec?'رقم قياسي جديد!':'خلص الوقت';
    const l1='وصلت '+plStage(score);
    const l2='أطول سلسلة في الجولة: '+plChain(sessBest);
    const l3='أحسن نتيجة عندك: '+plStage(bestNow);
    const l4='أحسن سلسلة عندك: '+plChain(bestChain);
    lastLine='اللون المختلف · '+title+' · '+l1;
    const card=document.createElement('div');
    card.id='ocCard';card.className='panel';
    card.style.cssText='padding:12px 10px;text-align:center;width:min(94vw,352px);box-sizing:border-box;margin:0 auto';
    card.innerHTML='<div class="big good" id="ocTi" style="font-size:17px">'+title+'</div>'+
      '<div class="muted" id="ocL" style="font-size:12.5px;margin-top:5px;line-height:1.75">'+l1+'<br>'+l2+'<br>'+l3+'<br>'+l4+'</div>'+
      '<div style="display:flex;gap:8px;margin-top:10px">'+
      '<button class="btn" id="ocNw" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>'+
      '<button class="btn alt" id="ocSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button></div>';
    el.insertBefore(card,el.firstElementChild);
    $('#ocNw',el).onclick=()=>start();
    $('#ocSh',el).onclick=()=>shareResult('oddcolor',lastLine);
    ['#ocG','#ocM','#ocW'].forEach(q=>{const n2=$(q,el);if(n2)n2.style.display='none'});
    el.querySelectorAll('.panel').forEach(x=>{if(x.id!=='ocCard')x.style.display='none'});
    prevBest=best;
    paint();
  };

  const round=()=>{
    const n=nNow();
    const gr=$('#ocG',el);if(!gr)return;
    gr.style.gridTemplateColumns='repeat('+n+',minmax(0,1fr))';
    const h=Math.floor(Math.random()*360),s=45+Math.random()*30,l=40+Math.random()*20;
    const d=Math.max(2,14-score*0.5);
    const odd=Math.floor(Math.random()*n*n);
    let html='';
    for(let i=0;i<n*n;i++){
      const ll=i===odd?l+(Math.random()<0.5?d:-d):l;
      html+='<button data-i="'+i+'" style="aspect-ratio:1;border:0;border-radius:8px;background:hsl('+h+','+s+'%,'+ll+'%)"></button>';
    }
    gr.innerHTML=html;
    gr.querySelectorAll('button').forEach(b=>b.onclick=()=>pick(+b.dataset.i));
    cur=odd;wrongAt=-1;
  };

  const pick=i=>{
    if(over)return false;
    if(i===cur){
      score++;streak++;
      if(streak>sessBest)sessBest=streak;
      if(streak%4===0){left+=2;msg='متتالي '+ar(streak)+' · الوقت زاد ثانيتين'}
      else msg='';
      beep(660+Math.min(streak,10)*25,.05,'sine',.05);
      paint();round();
      return true;
    }
    streak=0;left=Math.max(0,left-3);wrongAt=cur;
    msg='غلط — الوقت نقص ٣ ثواني · الصح كان المربع اللي حواليه دهبي';
    buzz(50);beep(150,.1,'square',.05);
    const b=$('#ocG button[data-i="'+cur+'"]',el);
    if(b){b.style.boxShadow='0 0 0 3px #ffd54a inset';b.style.transform='scale(1.06)'}
    paint();
    if(left<=0)end();
    return false;
  };

  const start=()=>{
    clearInterval(timer);
    score=0;left=FULL;over=false;streak=0;sessBest=0;msg='';wrongAt=-1;prevBest=best;
    const old=$('#ocCard',el);if(old)old.remove();
    el.innerHTML='<div style="display:flex;flex-direction:column;gap:9px;padding:2px 0">'+
      '<div class="panel" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 8px;font-size:12.5px;padding:8px 10px;text-align:center;width:min(94vw,352px);box-sizing:border-box;margin:0 auto">'+
      '<span>وقت <b class="gold" id="ocT">٣٠</b></span>'+
      '<span>مرحلة <b id="ocS">٠</b></span>'+
      '<span>سلسلة <b id="ocK">٠</b></span>'+
      '<span>الأفضل <b class="gold" id="ocB">٠</b></span></div>'+
      '<div id="ocW" style="width:min(94vw,352px);margin:0 auto"><div style="height:9px;border-radius:6px;background:rgba(255,255,255,.10);overflow:hidden"><div id="ocBar" style="height:100%;width:100%;background:linear-gradient(90deg,#4caf50,#8bc34a);transition:width .3s"></div></div>'+
      '<div class="muted" style="font-size:11px;text-align:center;margin-top:2px">الشبكة <b id="ocN2">٣×٣</b></div></div>'+
      '<div id="ocG" dir="ltr" style="display:grid;gap:6px;max-width:320px;margin:0 auto;width:min(88vw,320px)"></div>'+
      '<div class="panel" id="ocM" style="font-size:12.5px;padding:8px;min-height:32px;display:flex;align-items:center;justify-content:center;width:min(94vw,352px);box-sizing:border-box;text-align:center;margin:0 auto">دوس على المربع اللي لونه مختلف</div></div>';
    round();paint();
    timer=setInterval(()=>{
      if(over)return;
      left--;paint();
      if(left<=0)end();
    },1000);
    return true;
  };

  window.__ocx={
    st:()=>({score,left,streak,sessBest,best,bestStreak,over,n:nNow(),cells:el.querySelectorAll('#ocG button').length,wrongAt}),
    cur:()=>cur,
    pick:i=>pick(i),
    tick1:()=>{if(over)return left;left--;paint();if(left<=0)end();return left},
    setLeft:v=>{left=v;paint();return left},
    stop:()=>{clearInterval(timer);return true},
    msg:()=>{const m=$('#ocM',el);return m?m.textContent:''},
    barW:()=>{const b=$('#ocBar',el);return b?b.style.width:''},
    ring:()=>{const b=$('#ocG button[data-i="'+wrongAt+'"]',el);return b?(b.style.boxShadow||''):''},
    card:()=>!!$('#ocCard',el),
    cardText:()=>{const c=$('#ocCard',el);return c?c.innerText:''},
    cardFirst:()=>{const c=$('#ocCard',el);return !!(c&&c.parentElement&&c.parentElement.firstElementChild===c)},
    line:()=>lastLine,
    finishNow:n=>{if(typeof n==='number')score=n;left=0;over=false;end();return true},
    best:()=>best,
    reset:()=>start()
  };

  start();
});
