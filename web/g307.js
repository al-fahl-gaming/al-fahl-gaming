/* ===== لعبة الميزانية ===== */
add('budget','الميزانية','🛍','ألعاب ذكاء','عندك ميزانية وعليك تختار حاجات مجموعها أقرب ما يمكن للميزانية من غير ما تعديها — ٣ جولات، وكل ما الفرق يقل نتيجتك أحسن. لو عديت الميزانية الفرق بيتحسب الضعف',el=>{
  const NR=3,NT=6,LIMIT=40;
  const NAMES=['عيش','لبن','جبنة','شيبسي','عصير','شاي','سكر','أرز','زيت','مكرونة','بسكويت','شوكولاتة','مياه','صابون','منديل'];
  const R=n=>Math.floor(Math.random()*n);
  let round=0,items=[],budget=0,picked=[],phase='play',msg='',totalGap=0,left=LIMIT,lastGap=0;
  let best=store.get('budgBest',null);
  let best0=best,fbIdx=-1,fbColor='';

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
    <span style="white-space:nowrap">الميزانية <b class="gold" id="bdB" style="font-size:18px">0</b></span>
    <span style="white-space:nowrap">مجموعك <b id="bdT" style="font-size:18px">0</b></span>
    <span style="white-space:nowrap">جولة <b id="bdR" style="font-size:18px">1/3</b></span></div>
  <div class="panel" style="text-align:center;font-size:13px;padding:6px" id="bdW">الوقت: 40</div>
  <div style="max-width:420px;margin:6px auto 0;padding:0 2px">
    <div id="bdBar" style="height:12px;border-radius:7px;background:#241a3d;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);overflow:hidden">
      <div id="bdFill" style="height:100%;width:0%;border-radius:7px;background:#1f8a52"></div></div>
    <div id="bdRem" style="font-size:12px;text-align:center;margin-top:4px;opacity:.9">فاضل 0 ج</div>
  </div>
  <div class="row" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;max-width:420px;margin:0 auto" id="bdG"></div>
  <div class="panel" style="text-align:center;font-size:15px;margin-top:8px;min-height:22px" id="bdM"></div>
  <div class="row" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;max-width:420px;margin:8px auto 0">
    <button class="btn" id="bdDone" style="font-size:16px;padding:13px">خلصت ✔</button>
    <button class="btn alt" id="bdNext" style="font-size:16px;padding:13px;display:none">الجولة اللي بعدها ➡️</button></div>
  <div class="panel" style="text-align:center;font-size:12px;margin-top:6px;opacity:.8">أقل فرق: <b id="bdBest">—</b></div>`;
  const q=id=>document.getElementById(id);

  const newRound=()=>{
    const oldC=document.getElementById('bdC');if(oldC)oldC.remove();
    const pool=NAMES.slice();
    items=[];picked=[];
    let sum=0;
    for(let i=0;i<4;i++){
      const p=(3+R(19))*5;
      sum+=p;
      items.push({n:pool.splice(R(pool.length),1)[0],p:p});
    }
    for(let i=0;i<NT-4;i++){
      const p=(2+R(28))*5;
      items.push({n:pool.splice(R(pool.length),1)[0],p:p});
    }
    for(let i=items.length-1;i>0;i--){const j=R(i+1);const t=items[i];items[i]=items[j];items[j]=t}
    budget=sum;phase='play';msg='';left=LIMIT;lastGap=0;
    render();
  };

  const total=()=>items.reduce((a,it,k)=>a+(picked[k]?it.p:0),0);

  const render=()=>{
    const t=total();
    q('bdB').textContent=budget;
    q('bdT').textContent=t;
    q('bdT').style.color=(t>budget)?'#ff6b6b':'';
    q('bdR').textContent=Math.min(round+1,NR)+'/'+NR;
    q('bdW').textContent=(phase==='play')?('الوقت: '+left):('فرق الجولة: '+(lastGap===0?'بالظبط':lastGap));
    q('bdW').style.color=(phase==='play'&&left<=10)?'#ff8a80':'';
    const pct=(budget>0)?Math.min(100,(t/budget)*100):0;
    const f=q('bdFill');
    if(f){f.style.width=pct+'%';f.style.background=(t>budget)?'#ff6b6b':((t===budget&&t>0)?'#ffd54a':'#1f8a52')}
    const rm=q('bdRem');
    if(rm){rm.textContent=(t>budget)?('عديت بـ '+(t-budget)+' ج'):((t===budget&&t>0)?'مظبوط بالظبط':'فاضل '+(budget-t)+' ج');
      rm.style.color=(t>budget)?'#ff6b6b':((t===budget&&t>0)?'#ffd54a':'')}
    q('bdG').innerHTML=items.map((it,k)=>{
      const on=picked[k];
      const dis=(phase!=='play')?'disabled':'';
      return '<button class="btn" data-k="'+k+'" '+dis+' style="font-size:15px;padding:11px 4px;line-height:1.5;background:'+(on?'#1f8a52':'')+'">'+it.n+'<br><b>'+it.p+'</b> ج</button>';
    }).join('');
    q('bdG').querySelectorAll('button').forEach(b=>{b.onclick=()=>pick(+b.dataset.k)});
    q('bdDone').style.display=(phase==='play')?'block':'none';
    q('bdDone').style.gridColumn=(phase==='play')?'1 / -1':'';
    q('bdDone').disabled=(t<=0);
    q('bdDone').style.opacity=(t>0)?'1':'.5';
    q('bdNext').style.display=(phase==='over')?'block':'none';
    q('bdNext').textContent=(round>=NR-1)?'شوف النتيجة ➡️':'الجولة اللي بعدها ➡️';
    q('bdM').textContent=msg;
    q('bdBest').textContent=(best===null)?'—':best;
  };

  const flashBtn=(k,col)=>{
    const g=q('bdG');if(!g)return;
    const b=g.querySelectorAll('button')[k];if(!b)return;
    b.style.boxShadow='0 0 0 3px '+col;
    setTimeout(()=>{try{b.style.boxShadow=''}catch(e){}},420);
  };

  const pick=k=>{
    if(phase!=='play'||k<0||k>=items.length)return false;
    picked[k]=!picked[k];
    const t=total();
    msg=(t>budget)?('عديت الميزانية بـ '+(t-budget)):(t===budget?'مظبوط بالظبط! اضغط خلصت':'فاضل '+(budget-t)+' من الميزانية');
    render();
    fbIdx=-1;fbColor='';
    if(picked[k]&&t>budget){fbIdx=k;fbColor='#ff6b6b';flashBtn(k,'#ff6b6b')}
    else if(picked[k]&&t===budget&&t>0){fbIdx=k;fbColor='#ffd54a';flashBtn(k,'#ffd54a')}
    return picked[k];
  };

  const finish=force=>{
    if(phase!=='play')return false;
    const t=total();
    if(!force&&t<=0)return false;
    const gap=(t<=budget)?(budget-t):((t-budget)*2);
    totalGap+=gap;lastGap=gap;phase='over';
    if(force&&t<=0)msg='الوقت خلص وانت لسه مشترتش حاجة';
    else if(gap===0)msg='مظبوط بالظبط!';
    else if(t>budget)msg='عديت بـ '+(t-budget)+' — الفرق اتحسب الضعف';
    else msg='فاضل '+gap+' من الميزانية'+(gap<=25?' — قريب':'');
    render();return true;
  };

  const showCard=()=>{
    const rec=(best0===null||totalGap<best0)?'🏆 رقم جديد':('لسه مش أحسن من '+best0);
    el.insertAdjacentHTML('afterbegin','<div class="panel" id="bdC" style="text-align:center;margin:0 auto 8px;max-width:420px">'+
      '<div style="font-size:17px;font-weight:700;margin-bottom:4px">خلصت ✔</div>'+
      '<div style="font-size:13px;opacity:.9;margin-bottom:2px">مجموع الفروق: '+totalGap+(totalGap===0?' (كامل!)':'')+'</div>'+
      '<div style="font-size:13px;margin-bottom:8px">'+rec+'</div>'+
      '<button class="btn" id="bdSh" style="font-size:15px;padding:11px">شارك نتيجتك</button></div>');
    const sb=q('bdSh');if(sb)sb.onclick=()=>{try{shareResult('budget','جبت فروق '+totalGap+' في «الميزانية» 🛍️')}catch(e){}};
  };

  const next=()=>{
    if(phase==='end'){reset();return true}
    if(phase!=='over')return false;
    round++;
    if(round>=NR){
      phase='end';
      msg='خلصت — مجموع الفروق '+totalGap+(totalGap===0?' (كامل!)':'');
      if(best===null||totalGap<best){best=totalGap;store.set('budgBest',best)}
      render();showCard();return true;
    }
    newRound();return true;
  };
  function reset(){round=0;totalGap=0;lastGap=0;best0=best;newRound()}

  const stopT=every(1000,()=>{
    if(phase!=='play')return;
    left--;
    if(left<=0){left=0;finish(true);return}
    q('bdW').textContent='الوقت: '+left;
    q('bdW').style.color=(left<=10)?'#ff8a80':'';
  });

  q('bdDone').onclick=()=>finish(false);
  q('bdNext').onclick=()=>next();

  el.__bd={st:()=>({round,budget,picked:picked.slice(),items:items.map(i=>({n:i.n,p:i.p})),phase,msg,totalGap,lastGap,left,best}),pick:k=>pick(k),done:()=>finish(false),next:()=>next(),reset:()=>reset(),draw:()=>render()};

  const cardEl=()=>document.getElementById('bdC');
  window.__bdg={
    st:()=>({round,budget,picked:picked.slice(),items:items.map(i=>({n:i.n,p:i.p})),phase,msg,totalGap,lastGap,left,best,best0,
      spent:total(),fillWidth:(q('bdFill')?q('bdFill').style.width:''),fillColor:(q('bdFill')?q('bdFill').style.background:''),
      remText:(q('bdRem')?q('bdRem').textContent:''),clockColor:(q('bdW')?q('bdW').style.color:''),fbIdx,fbColor,
      cardText:(cardEl()?cardEl().textContent:''),cardFirst:(cardEl()?el.firstElementChild===cardEl():false)}),
    pick:k=>pick(k),done:()=>finish(false),next:()=>next(),reset:()=>reset(),draw:()=>render(),
    tick:n=>{left=Math.max(0,n);if(left<=0){finish(true);return true}render();return left},
    share:()=>{const b=document.getElementById('bdSh');if(!b)return false;b.click();return true},
    cardText:()=>{const c=cardEl();return c?c.textContent:''},
    freeze:()=>{try{stopT()}catch(e){}},
    cardFirst:()=>{const c=cardEl();return !!c&&el.firstElementChild===c}
  };

  reset();
});
