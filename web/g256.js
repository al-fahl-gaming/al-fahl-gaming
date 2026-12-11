/* ===== قلاية الفلافل ===== */
add('falafel','قلاية الفلافل','🧆','ألعاب سرعة','طلّع الفلافل من الزيت في الوقت الدهبي بالظبط — قرص بيكبر قدامك ومتتالي وقرص مظبوط',el=>{
  let best=store.get('flfbest',0)||0;
  let bestcombo=store.get('flfcombo',0)||0;
  let score=0,lives=3,over=false,combo=0,msg='دوس على القرص وهو دهبي',frozen=false,spawnT=0,lastLine='';
  const N=6;
  const pans=[];for(let i=0;i<N;i++)pans.push({on:false,age:0,dur:0});
  el.innerHTML='<div class="panel" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:2px 4px;font-size:11.5px;line-height:1.5;text-align:center;padding:8px 4px">'
    +'<span style="display:block;white-space:nowrap">اتقدّم<br><b class="gold" id="fls" style="font-size:17px">0</b></span>'
    +'<span style="display:block;white-space:nowrap">متتالي<br><b class="gold" id="flc" style="font-size:17px">0</b></span>'
    +'<span style="display:block;white-space:nowrap">فرص<br><b class="gold" id="fll" style="font-size:17px">3</b></span>'
    +'<span style="display:block;white-space:nowrap">أحسن<br><b id="flb" style="font-size:17px">'+best+'</b></span></div>'
    +'<div id="flend"></div>'
    +'<div id="flg" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;max-width:420px;margin:8px auto"></div>'
    +'<div class="panel" style="text-align:center;font-size:13px" id="flh">'+msg+'</div>';
  const grid=$('#flg',el);
  const cells=[];
  for(let i=0;i<N;i++){
    const b=document.createElement('button');
    b.id='flp'+i;
    b.style.cssText='position:relative;height:112px;border:0;border-radius:18px;background:radial-gradient(circle at 50% 42%,#4a3a2a,#1d1610);box-shadow:inset 0 0 0 6px #7b5a35,0 6px 14px #0006;cursor:pointer;touch-action:manipulation;overflow:hidden';
    b.innerHTML='<span class="fr" style="position:absolute;left:50%;top:44%;width:70px;height:70px;margin:-35px 0 0 -35px;border-radius:50%;background:conic-gradient(#3a2b1c 0deg,#3a2b1c 360deg)"></span>'
      +'<span class="fb" style="position:absolute;left:50%;top:44%;width:50px;height:50px;margin:-25px 0 0 -25px;border-radius:50%;background:transparent"></span>'
      +'<span class="fs" style="position:absolute;left:0;right:0;bottom:5px;font-size:12px;color:#fff;text-shadow:0 1px 3px #000"></span>';
    b.onclick=()=>tap(i);
    grid.appendChild(b);cells.push(b);
  }
  const zone=r=>{
    if(r<.45)return['#e9d9a6','نيّة','#6b5a2a'];
    if(r<.60)return['#d9952b','دهبية','#ffd54a'];
    if(r<.72)return['#f0b429','مظبوطة!','#fff59d'];
    if(r<.85)return['#b06a1e','دهبية','#ffd54a'];
    return['#2b1a0f','محروقة','#4a2a12'];};
  const draw=()=>{
    $('#fls',el).textContent=score;$('#flc',el).textContent=combo;$('#fll',el).textContent=lives;$('#flb',el).textContent=best;
    $('#flh',el).textContent=over?'خلصت الفرص':msg;
    pans.forEach((p,i)=>{const c=cells[i],r=$('.fr',c),f=$('.fb',c),s=$('.fs',c);
      if(!p.on){r.style.background='conic-gradient(#3a2b1c 0deg,#3a2b1c 360deg)';f.style.background='transparent';f.style.boxShadow='none';s.textContent='';return}
      const q=p.age/p.dur,z=zone(q),deg=Math.round(Math.min(1,q)*360);
      r.style.background='conic-gradient('+z[2]+' 0deg,'+z[2]+' '+deg+'deg,#3a2b1c '+deg+'deg,#3a2b1c 360deg)';
      f.style.background='radial-gradient(circle at 35% 30%,'+z[0]+','+z[0]+'cc 70%,#0006)';
      f.style.boxShadow=q>=.60&&q<.72?'0 0 12px #ffe082,0 3px 8px #000a':'0 3px 8px #000a';
      s.textContent=z[1];});
  };
  const lose=m=>{
    if(combo>bestcombo){bestcombo=combo;store.set('flfcombo',bestcombo)}
    lives--;combo=0;msg=m;beep(190,.12);
    if(lives<=0){over=true;msg='خلصت الفرص';endCard();}};
  const plPt=n=>n===0?'ولا نقطة':n===1?'نقطة واحدة':n===2?'نقطتين':(n<=10?n+' نقاط':n+' نقطة');
  const plHit=n=>n===0?'ولا ضربة':n===1?'ضربة واحدة':n===2?'ضربتين':(n<=10?n+' ضربات':n+' ضربة');
  const endCard=()=>{
    const best0=best;
    if(score>best){best=score;store.set('flfbest',best)}
    const rec=score>best0;
    const title=rec?'رقم قياسي جديد!':'خلصت الجولة';
    const l1='جمعت '+plPt(score);
    const l2='أطول سلسلة: '+plHit(bestcombo);
    const l3='أحسن نتيجة عندك: '+plPt(best);
    lastLine='قلاية الفلافل · '+title+' · '+l1+' · '+l2;
    const oldc=$('#flCard');if(oldc)oldc.remove();
    el.insertAdjacentHTML('afterbegin',`<div class="panel" id="flCard" style="text-align:center;margin:0 0 8px;padding:12px 10px">
      <div class="big good" id="flT" style="font-size:17px">${title}</div>
      <div class="muted" id="flL" style="font-size:12.5px;margin-top:5px;line-height:1.75">${l1}<br>${l2}<br>${l3}</div>
      <div style="display:flex;gap:8px;margin-top:10px">
        <button class="btn" id="flA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>
        <button class="btn alt" id="flSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button>
      </div></div>`);
    const g=$('#flg',el);if(g)g.style.display='none';
    const h=$('#flh',el);if(h)h.style.display='none';
    const a=$('#flA');if(a)listen(a,'click',()=>reset());
    const sh=$('#flSh');if(sh)listen(sh,'click',()=>shareResult('falafel',lastLine));
  };
  const tap=i=>{
    if(over)return;
    const p=pans[i];if(!p.on)return;
    const r=p.age/p.dur;
    p.on=false;
    if(r>=.45&&r<.85){
      combo++;
      let pts=1;
      if(r>=.60&&r<.72)pts=2;
      if(combo>=5)pts++;
      score+=pts;
      msg=(pts>=3?'مظبوطة ومتتالي ×'+combo+'! +'+pts:pts===2?'مظبوطة! +2':'تمام! +1');
      beep(pts>=2?900:760,.07);
      if(combo>bestcombo){bestcombo=combo;store.set('flfcombo',bestcombo)}
    }else{
      lose(r<.45?'لسه نيّة!':'محروقة!');
    }
    draw();
  };
  const reset=()=>{score=0;lives=3;combo=0;over=false;spawnT=0;msg='دوس على القرص وهو دهبي';lastLine='';
    pans.forEach(p=>p.on=false);
    const c=$('#flCard');if(c)c.remove();
    const g=$('#flg',el);if(g)g.style.display='';
    const h=$('#flh',el);if(h)h.style.display='';
    const e=$('#flend');if(e)e.innerHTML='';
    draw()};
  const spawn=()=>{const free=pans.map((p,i)=>p.on?-1:i).filter(i=>i>=0);
    if(!free.length)return -1;
    const i=free[Math.floor(Math.random()*free.length)];
    pans[i].on=true;pans[i].age=0;pans[i].dur=Math.max(2.0,4.2-score*.05);
    return i};
  const stop=every(100,()=>{
    if(over||frozen)return;
    spawnT+=.1;
    const gap=Math.max(.55,1.6-score*.04);
    if(spawnT>=gap){spawnT=0;spawn();}
    pans.forEach(p=>{if(!p.on)return;p.age+=.1;if(p.age>=p.dur){p.on=false;lose('الفلافلة اتحرقت!');}});
    draw();
  });
  window.__flf=()=>({pans,tap,spawn,reset,score:()=>score,lives:()=>lives,combo:()=>combo,over:()=>over,
    best:()=>best,bestcombo:()=>bestcombo,msg:()=>msg,
    card:()=>{const c=$('#flCard');return c?c.innerText:''},
    cardFirst:()=>{const c=$('#flCard');return !!(c&&c.parentElement&&c.parentElement.firstElementChild===c)},
    line:()=>lastLine,
    share:()=>{const b=$('#flSh');if(b){b.click();return true}return false},
    finishNow:(s,c)=>{if(typeof s==='number')score=s;if(typeof c==='number')combo=c;lives=1;lose('محروقة!');return true},
    setAge:(i,r)=>{const p=pans[i];if(!p.on)return false;p.age=p.dur*r;draw();return true},
    force:(i,r)=>{const p=pans[i];if(!p.dur)p.dur=3;p.on=true;p.age=p.dur*r;draw();return true},
    freeze:()=>{frozen=true},resume:()=>{frozen=false},
    endNow:()=>{lives=1;lose('محروقة!')},hud:()=>{const e=$('#flh',el);return e?e.textContent:''},
    onCount:()=>pans.filter(p=>p.on).length});
  draw();
});
