/* ===== لعبة مصنع الفلوس ===== */
add('factory','مصنع الفلوس','💰','ألعاب سرعة','٦٠ ثانية تجمع فيهم فلوس: دوس على الزر لجمع فلوس بإيدك، واشتري ترقيات بتجيب فلوس لوحدها — وفي الآخر كارت نتيجة فيه مكسبك ودوساتك وأعلى رقم',el=>{
  const RUN=60000;
  const UP=[
    {n:'عصّارة أوتوماتيك',d:'+١ في الثانية',base:15},
    {n:'سكينة أسرع',d:'+١ في الضغطة',base:25},
    {n:'عمال جداد',d:'+٥ في الثانية',base:70}
  ];
  let coins=0,rate=0,tapv=1,left=RUN,phase='play',msg='',lvl=[0,0,0],taps=0;
  let best=store.get('facBest',null);

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
    <span style="white-space:nowrap">فلوسك <b class="gold" id="fcC" style="font-size:18px">0</b></span>
    <span style="white-space:nowrap">في الثانية <b id="fcR" style="font-size:18px">0</b></span>
    <span style="white-space:nowrap">الوقت <b id="fcT" style="font-size:18px">60</b></span></div>
  <div class="panel" style="padding:8px 10px">
    <div style="height:14px;border-radius:8px;background:#ffffff22;overflow:hidden">
      <div id="fcBar" style="height:100%;width:100%;background:linear-gradient(90deg,#ffb347,#ff7b00)"></div></div>
    <div class="muted" style="text-align:center;font-size:12px;margin-top:5px">دوسات <b class="gold" id="fcTaps">0</b> · ترقيات <b class="gold" id="fcUps">0</b></div></div>
  <button class="btn" id="fcTap" style="display:block;width:100%;max-width:420px;margin:10px auto 0;font-size:22px;padding:26px 10px">دوس واجمع فلوس</button>
  <div class="panel" style="text-align:center;font-size:14px;margin-top:8px;min-height:22px" id="fcM">اشتري ترقية عشان الفلوس تزيد لوحدها</div>
  <div class="row" style="display:grid;grid-template-columns:1fr;gap:8px;max-width:420px;margin:8px auto 0" id="fcU"></div>
  <div class="panel" style="text-align:center;font-size:12px;margin-top:6px;opacity:.8">أعلى مكسب: <b id="fcBest">—</b></div>`;
  const q=id=>document.getElementById(id);
  const cost=i=>Math.round(UP[i].base*Math.pow(1.7,lvl[i]));
  const fmt=n=>Math.floor(n).toLocaleString('en-US');

  q('fcU').innerHTML=UP.map((u,i)=>'<button class="btn alt" data-u="'+i+'" style="font-size:14px;padding:11px 8px;display:grid;grid-template-columns:1fr auto;gap:6px;align-items:center"><span class="nm" style="text-align:right"></span><span class="cst" style="font-weight:bold;white-space:nowrap"></span></button>').join('');

  const dropCard=()=>{const c=$('#fcEnd',el);if(c)c.remove()};

  const showCard=()=>{
    dropCard();
    const fin=Math.floor(coins),avg=(fin/RUN*1000);
    const upTotal=lvl[0]+lvl[1]+lvl[2];
    const isNew=(best===null)||fin>=best;
    const tail=isNew?'🏆 رقم جديد':'لسه مش أحسن من '+fmt(best);
    el.insertAdjacentHTML('afterbegin',`<div class="panel pop" id="fcEnd" style="text-align:center;padding:12px;margin:0 0 8px">
      <div class="muted" style="font-size:12px">خلصت الـ٦٠ ثانية</div>
      <div class="gold" style="font-size:30px;font-weight:800;line-height:1.25">${fmt(fin)} ج</div>
      <div class="muted" style="font-size:12.5px;margin-top:4px">دوسات <b class="gold">${taps}</b> · ترقيات <b class="gold">${upTotal}</b> · متوسط <b class="gold">${avg.toFixed(1)}</b> في الثانية</div>
      <div class="muted" style="font-size:12.5px;margin-top:2px">أعلى مكسب عندك <b class="gold">${fmt(best)}</b></div>
      <p class="muted" style="margin:6px 0 8px">${tail}</p>
      <div class="row" style="gap:8px;justify-content:center"><button class="btn" id="fcW">العب تاني</button><button class="btn" id="fcSh">شارك نتيجتك</button></div></div>`);
    const w2=$('#fcW',el);if(w2)w2.onclick=()=>reset();
    const sh=$('#fcSh',el);if(sh)sh.onclick=()=>shareResult('factory','جمعت '+fmt(fin)+' في «مصنع الفلوس» في ٦٠ ثانية على الفحل جيمنج');
  };

  const render=()=>{
    q('fcC').textContent=fmt(coins);
    q('fcR').textContent=fmt(rate);
    q('fcT').textContent=Math.max(0,Math.ceil(left/1000));
    q('fcM').textContent=msg;
    q('fcBest').textContent=(best===null)?'—':fmt(best);
    q('fcTaps').textContent=taps;
    q('fcUps').textContent=lvl[0]+lvl[1]+lvl[2];
    q('fcBar').style.width=(Math.max(left,0)/RUN*100).toFixed(1)+'%';
    q('fcTap').style.display=(phase==='play')?'block':'none';
    const btns=q('fcU').querySelectorAll('[data-u]');
    UP.forEach((u,i)=>{
      const b=btns[i];if(!b)return;
      const c=cost(i);
      const can=(coins>=c&&phase==='play');
      b.disabled=!can;b.style.opacity=can?'1':'.45';
      const nm=b.querySelector('.nm'),cs=b.querySelector('.cst');
      if(nm)nm.textContent=u.n+' ('+u.d+')'+(lvl[i]?' · مستوى '+lvl[i]:'');
      if(cs)cs.textContent=fmt(c)+' ج';
    });
  };

  const tap=()=>{
    if(phase!=='play')return false;
    coins+=tapv;taps++;
    msg='+'+fmt(tapv)+' — كمل أو اشتري ترقية';
    render();return true;
  };

  const buy=i=>{
    if(phase!=='play'||i<0||i>=UP.length)return false;
    const c=cost(i);
    if(coins<c)return false;
    coins-=c;lvl[i]++;
    if(i===0)rate+=1;
    else if(i===1)tapv+=1;
    else rate+=5;
    msg='اشتريت '+UP[i].n+' — مستوى '+lvl[i];
    render();return true;
  };

  const tick=ms=>{
    if(phase!=='play')return false;
    left-=ms;
    coins+=rate*ms/1000;
    if(left<=0){
      left=0;phase='end';
      const fin=Math.floor(coins);
      msg='شوف نتيجتك فوق 👆';
      if(best===null||fin>best){best=fin;store.set('facBest',best)}
      render();showCard();return true;
    }
    render();return false;
  };

  function reset(){
    coins=0;rate=0;tapv=1;left=RUN;phase='play';lvl=[0,0,0];taps=0;msg='اشتري ترقية عشان الفلوس تزيد لوحدها';
    dropCard();q('fcM').textContent=msg;render();
  }

  q('fcTap').onclick=()=>tap();
  q('fcU').onclick=e=>{
    const b=e.target.closest?e.target.closest('[data-u]'):null;
    if(b&&!b.disabled)buy(+b.getAttribute('data-u'));
  };
  every(200,()=>tick(200));

  el.__fc={st:()=>({coins,rate,tapv,left,phase,msg,lvl:lvl.slice(),taps,best,costs:[cost(0),cost(1),cost(2)]}),tap:()=>tap(),buy:i=>buy(i),tick:ms=>tick(ms),reset:()=>reset(),draw:()=>render()};
  window.__fcx={
    st:()=>({coins,rate,tapv,left,phase,msg,lvl:lvl.slice(),taps,best,costs:[cost(0),cost(1),cost(2)],
      card:!!$('#fcEnd',el),share:!!$('#fcSh',el),avg:+(Math.floor(coins)/RUN*1000).toFixed(1),
      tapsTxt:($('#fcTaps',el)||{textContent:''}).textContent,upsTxt:($('#fcUps',el)||{textContent:''}).textContent,
      bestTxt:($('#fcBest',el)||{textContent:''}).textContent,timeTxt:($('#fcT',el)||{textContent:''}).textContent}),
    tap:()=>tap(),
    buy:i=>buy(i),
    tick:ms=>tick(ms),
    reset:()=>reset(),
    dismiss:dropCard,
    cardText:()=>{const c=$('#fcEnd',el);return c?c.textContent:''}
  };
  reset();
});
