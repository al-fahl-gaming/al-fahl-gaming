/* ===== تاجر السوق ===== */
add('market','تاجر السوق','📈','ألعاب ذكاء','معاك ١٠٠ جنيه و١٥ يوم في السوق. اشترى وبيع في الذهب والقمح والبترول، والسعر بيتحرك كل يوم. في الآخر فلوسك + قيمة اللي معاك هو اللي بيتحسب',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const GOODS=[{n:'ذهب',e:'🥇',p:55},{n:'قمح',e:'🌾',p:22},{n:'بترول',e:'🛢️',p:38}];
  const DAYS=15,START=100;
  let money=START,own=[0,0,0],price=[],prev=[],day=1,phase='play',msg='',best=store.get('mkBest',0)||0;
  let best0=best,hist=[[],[],[]];

  const value=()=>money+own.reduce((a,n,i)=>a+n*price[i],0);

  const spark=i=>{
    const h=hist[i]||[];
    if(h.length<2)return '<svg width="54" height="22" style="flex:0 0 auto"></svg>';
    const mn=Math.min.apply(null,h),mx=Math.max.apply(null,h),rg=Math.max(1,mx-mn);
    const pts=h.map((p,k)=>((k/(h.length-1))*50+2).toFixed(1)+','+(20-((p-mn)/rg)*16).toFixed(1)).join(' ');
    const up=h[h.length-1]>=h[h.length-2];
    const col=up?'#5dff9a':'#ff7b7b';
    const ly=(20-((h[h.length-1]-mn)/rg)*16).toFixed(1);
    return '<svg width="54" height="22" style="flex:0 0 auto"><polyline points="'+pts+'" fill="none" stroke="'+col+'" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><circle cx="52" cy="'+ly+'" r="2.4" fill="'+col+'"/></svg>';
  };

  const paint=()=>{
    $('#mkD').textContent=ar(day)+'/'+ar(DAYS);
    $('#mkM').textContent=ar(money);
    $('#mkV').textContent=ar(value());
    $('#mkB').textContent=best?ar(best):'—';
    const pf=value()-START;
    const pEl=$('#mkP');
    if(pEl){pEl.textContent=(pf>0?'+':(pf<0?'-':''))+ar(Math.abs(pf));
      pEl.style.color=(pf>0)?'#5dff9a':(pf<0?'#ff7b7b':'')}
    if(phase==='end')return;
    $('#mkL').innerHTML=GOODS.map((g,i)=>{
      const ch=prev[i]?price[i]-prev[i]:0;
      const arrow=ch>0?'▲':ch<0?'▼':'=';
      const col=ch>0?'#5dff9a':ch<0?'#ff7b7b':'#cdbff5';
      return `<div class="panel" style="display:flex;align-items:center;gap:7px;padding:8px 9px;margin-bottom:7px">
        <div style="font-size:22px">${g.e}</div>
        <div style="flex:1;min-width:0"><b style="font-size:15px">${g.n}</b>
          <div class="muted" style="font-size:12.5px">السعر <b style="color:#fff">${ar(price[i])}</b> <span style="color:${col};font-size:14px;font-weight:800">${arrow}</span> · عندك <b style="color:#fff">${ar(own[i])}</b></div></div>
        ${spark(i)}
        <button class="btn sm alt mkS" data-i="${i}" style="margin:0;padding:8px 10px;font-size:13px;${own[i]?'':'opacity:.4'}">بيع</button>
        <button class="btn sm mkB2" data-i="${i}" style="margin:0;padding:8px 10px;font-size:13px;${money>=price[i]?'':'opacity:.4'}">شرا</button>
      </div>`;
    }).join('');
    $$('#mkL .mkS').forEach(b=>b.onclick=()=>sell(+b.dataset.i));
    $$('#mkL .mkB2').forEach(b=>b.onclick=()=>buy(+b.dataset.i));
    $('#mkMsg').textContent=msg||'اشترى رخيص وبيع غالي';
  };

  const buy=i=>{
    if(phase!=='play')return false;
    if(money<price[i]){msg='مفيش فلوس كفاية';paint();return false}
    money-=price[i];own[i]++;msg='اشتريت '+GOODS[i].n+' بـ'+ar(price[i]);
    beep(520,.05,'square',.04);paint();return true;
  };
  const sell=i=>{
    if(phase!=='play')return false;
    if(!own[i]){msg='معاكش '+GOODS[i].n;paint();return false}
    own[i]--;money+=price[i];msg='بعت '+GOODS[i].n+' بـ'+ar(price[i]);
    beep(660,.05,'square',.04);paint();return true;
  };

  const move=()=>{
    prev=price.slice();
    price=price.map(p=>{
      const d=(Math.random()*0.26)-0.13;
      return Math.max(4,Math.min(180,Math.round(p*(1+d))));
    });
    price.forEach((p,i)=>{hist[i].push(p);if(hist[i].length>10)hist[i].shift()});
  };

  const nextDay=()=>{
    if(phase!=='play')return false;
    day++;
    if(day>DAYS){finish();return true}
    move();msg='يوم جديد';paint();return true;
  };

  const finish=()=>{
    phase='end';day=DAYS;
    const v=value(),profit=v-START;
    if(profit>best){best=profit;store.set('mkBest',best)}
    if(profit>0)confetti();else buzz(30);
    $('#mkL').innerHTML=`<div class="panel" id="mkEnd" style="padding:14px;text-align:center">
      <div style="font-size:19px;font-weight:800">${profit>0?'كسبت '+ar(profit)+' جنيه':(profit===0?'خرجت زي ما دخلت':'خسرت '+ar(-profit)+' جنيه')}</div>
      <div class="muted" style="font-size:13px;margin-top:4px">فلوسك ${ar(money)} + بضاعتك ${ar(v-money)} = ${ar(v)} جنيه</div>
      <div class="muted" style="font-size:12.5px;margin-top:2px">أحسن مكسب: ${best?ar(best):'—'} جنيه</div>
      <div class="muted" style="font-size:12.5px;margin-top:2px">${(profit>best0)?'🏆 رقم جديد':('لسه مش أحسن من '+(best0?ar(best0):'—'))}</div>
      <button class="btn" id="mkA" style="margin-top:10px;font-size:16px;padding:11px;max-width:220px">العب تاني</button>
      <button class="btn alt" id="mkSh" style="margin-top:8px;font-size:15px;padding:10px;max-width:220px">شارك نتيجتك</button></div>`;
    $('#mkA').onclick=()=>start();
    const sb=$('#mkSh');
    if(sb)sb.onclick=()=>{try{
      const line=(profit>0)?('كسبت '+ar(profit)+' جنيه في «تاجر السوق» 📈'):
        (profit===0?'خرجت زي ما دخلت في «تاجر السوق» 📈':'خسرت '+ar(-profit)+' جنيه في «تاجر السوق» 📈');
      shareResult('market',line)}catch(e){}};
    $('#mkN').style.display='none';$('#mkMsg').style.display='none';$('#mkF').style.display='none';
    paint();
  };

  const start=()=>{
    money=START;own=[0,0,0];day=1;phase='play';msg='';
    $('#mkN').style.display='';$('#mkMsg').style.display='';$('#mkF').style.display='';
    price=GOODS.map(g=>g.p+rand(9)-4);prev=price.slice();
    hist=[[price[0]],[price[1]],[price[2]]];best0=best;
    paint();return true;
  };

  el.innerHTML=`<div style="display:flex;flex-direction:column;justify-content:center;min-height:56vh">
    <div class="panel" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0 4px;font-size:12.5px;padding:8px 4px">
      <span style="white-space:nowrap">اليوم <b class="gold" style="font-size:16px" id="mkD">١/١٥</b></span>
      <span style="white-space:nowrap">فلوسك <b style="font-size:16px" id="mkM">١٠٠</b></span>
      <span style="white-space:nowrap">المجموع <b style="font-size:16px" id="mkV">١٠٠</b></span>
      <span style="white-space:nowrap">مكسبك <b style="font-size:16px" id="mkP">٠</b></span></div>
    <div id="mkL" style="margin:9px 0 0"></div>
    <button class="btn" id="mkN" style="font-size:16px;padding:12px;margin-top:4px">اليوم اللي بعده ▶</button>
    <div class="panel" style="font-size:13px;padding:8px;margin-top:8px;text-align:center" id="mkMsg">—</div>
    <div class="muted" id="mkF" style="font-size:11.5px;text-align:center;margin-top:6px">أحسن مكسب: <b id="mkB">—</b> جنيه</div></div>`;

  $('#mkN').onclick=()=>nextDay();

  const endEl=()=>document.getElementById('mkEnd');
  window.__mkt={
    st:()=>({phase,day,days:DAYS,money,own:own.slice(),price:price.slice(),prev:prev.slice(),value:value(),
      profit:value()-START,best,best0,hist:hist.map(a=>a.slice()),msg,
      sparks:document.querySelectorAll('#mkL svg').length,lines:document.querySelectorAll('#mkL polyline').length,
      hudProfit:($('#mkP')?$('#mkP').textContent:''),hudProfitColor:($('#mkP')?$('#mkP').style.color:''),
      hudTotal:($('#mkV')?$('#mkV').textContent:''),endText:(endEl()?endEl().textContent:''),hasShare:!!document.getElementById('mkSh')}),
    buy:i=>buy(i),sell:i=>sell(i),nextDay:()=>nextDay(),newGame:()=>start(),
    setPrices:p=>{prev=price.slice();price=p.slice();paint();return true},
    setMoney:m=>{money=m;paint();return true},
    forceEnd:()=>{finish();return true},
    share:()=>{const b=document.getElementById('mkSh');if(!b)return false;b.click();return true},
    endText:()=>{const c=endEl();return c?c.textContent:''}
  };

  el.__mk={
    st:()=>({phase,day,days:DAYS,money,own:own.slice(),price:price.slice(),prev:prev.slice(),value:value(),best,msg}),
    buy:i=>buy(i),
    sell:i=>sell(i),
    nextDay:()=>nextDay(),
    newGame:()=>start(),
    setPrices:p=>{prev=price.slice();price=p.slice();paint();return true},
    setMoney:m=>{money=m;paint();return true},
    forceEnd:()=>{finish();return true}
  };

  start();
});
