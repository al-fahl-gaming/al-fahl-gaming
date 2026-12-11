/* ===== حط الرقم مكانه ===== */
add('numberline','حط الرقم مكانه','📏','ألعاب ذكاء','اسحب على الخط وحط الرقم في مكانه، وكل ما تقرّب أكتر تاخد نقط (8 جولات)',el=>{
  const R=n=>Math.floor(Math.random()*n);
  const RANGES=[[0,10],[0,100],[0,100],[0,1000],[0,1000],[-100,100],[0,50],[0,200]];
  const start=()=>{
    let q=0,total=0,over=false,cur=null,shareLine='';
    const plPt=n=>n===0?'ولا نقطة':n===1?'نقطة واحدة':n===2?'نقطتين':(n<=10?n+' نقاط':n+' نقطة');
    const TOT=8,best=store.get('nlbest',0);
    el.innerHTML=`<div class="panel row" style="justify-content:space-around"><span>جولة <b class="gold big" id="nq">1</b>/8</span><span>نقاط <b class="gold big" id="ns">0</b></span><span>أفضل <b class="gold big" id="nbst">${best}</b></span></div>
      <div id="tp" class="panel" style="text-align:center"><div class="muted" style="font-size:14px">حط الرقم ده على الخط</div><div class="big gold" id="nt" style="font-size:42px;line-height:1.3"></div></div>
      <div id="lw" style="margin:6px 2px 0">
        <div id="nl" style="position:relative;height:66px;touch-action:none;cursor:pointer">
          <div style="position:absolute;left:0;right:0;top:36px;height:4px;background:#5b3fa0;border-radius:2px"></div>
          <div id="ticks" style="position:absolute;left:0;right:0;top:26px;height:20px"></div>
          <div id="band" style="position:absolute;top:33px;height:8px;background:#ffd54a55;border-radius:4px;display:none"></div>
          <div id="gm" style="position:absolute;top:20px;width:6px;height:36px;background:#ffd54a;border-radius:3px;transform:translateX(-50%);display:none;z-index:1"></div>
          <div id="tm" style="position:absolute;top:16px;width:3px;height:46px;background:#5dff9a;border-radius:2px;transform:translateX(-50%);display:none;z-index:2"></div>
        </div>
        <div dir="ltr" style="display:flex;justify-content:space-between;font-size:13px;padding:0 2px"><b id="na"></b><b id="nb"></b></div>
      </div>
      <div id="nmsg" style="text-align:center;min-height:24px;font-size:15px;padding:6px 2px"></div>
      <div id="end"></div>`;
    const nl=$('#nl'),gm=$('#gm'),tm=$('#tm'),band=$('#band');
    const paintHud=()=>{$('#ns').textContent=total;$('#nq').textContent=Math.min(TOT,q+1);const b=$('#nbst');if(b)b.textContent=Math.max(best,total)};
    const showAim=f=>{if(!gm)return;gm.style.display='block';gm.style.left=(f*100)+'%'};
    const next=()=>{if(over)return;
      const rg=RANGES[q%RANGES.length],lo=rg[0],hi=rg[1],v=lo+R(hi-lo+1);
      cur={lo:lo,hi:hi,v:v,done:false};
      $('#nt').textContent=v;$('#na').textContent=lo;$('#nb').textContent=hi;$('#nmsg').textContent='';
      gm.style.display='none';tm.style.display='none';if(band)band.style.display='none';
      const t=$('#ticks');if(t)t.innerHTML=Array.from({length:11},(_,i)=>`<i style="position:absolute;left:${i*10}%;top:0;width:2px;height:${i%5===0?14:8}px;background:#ffffff55;transform:translateX(-50%)"></i>`).join('');
      paintHud()};
    const commit=f=>{if(over||!cur||cur.done)return;cur.done=true;
      f=Math.max(0,Math.min(1,f));
      const range=cur.hi-cur.lo,guess=cur.lo+f*range,err=Math.abs(guess-cur.v)/range;
      const pts=Math.max(0,Math.round(100-err*400));total+=pts;
      showAim(f);const tf=((cur.v-cur.lo)/range);tm.style.display='block';tm.style.left=(tf*100)+'%';
      if(band){band.style.display='block';band.style.left=(Math.min(f,tf)*100)+'%';band.style.width=(Math.abs(f-tf)*100)+'%'}
      beep(pts>=60?800:300,.06);
      const label=pts>=85?'دقيق جدًا':pts>=60?'قريب':pts>=30?'مش بعيد':'بعيد خالص';
      $('#nmsg').innerHTML=`<div><b class="${pts>=60?'good':'bad'}">+${pts}</b> <span class="muted">· ${label} · الأصفر اختيارك والأخضر المكان الصح</span></div>`;
      paintHud();q++;
      if(q>=TOT)later(1900,end);else later(2200,next)};
    const fracFrom=e=>{const r=nl.getBoundingClientRect();return Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))};
    let aiming=false;
    nl.addEventListener('pointerdown',e=>{if(over||!cur||cur.done)return;aiming=true;try{nl.setPointerCapture(e.pointerId)}catch(_){}showAim(fracFrom(e))});
    nl.addEventListener('pointermove',e=>{if(!aiming||over||!cur||cur.done)return;showAim(fracFrom(e))});
    nl.addEventListener('pointerup',e=>{if(!aiming)return;aiming=false;const f=fracFrom(e);showAim(f);commit(f)});
    nl.addEventListener('pointercancel',()=>{aiming=false});
    const end=()=>{if(over)return;over=true;
      const rec=total>best;if(rec){store.set('nlbest',total);const b=$('#nbst');if(b)b.textContent=total}
      const bestNow=Math.max(best,total);
      const lw=$('#lw'),tp=$('#tp');if(lw)lw.style.display='none';if(tp)tp.style.display='none';$('#nmsg').innerHTML='';
      const title=rec?'رقم قياسي جديد!':'خلصت الجولات';
      const l1='جمعت '+plPt(total)+' من '+(TOT*100);
      const avg=Math.round(total/TOT);
      const l2='متوسط الجولة: '+(total>0&&avg===0?'أقل من نقطة':plPt(avg));
      const l3='أحسن نتيجة عندك: '+plPt(bestNow);
      shareLine='حط الرقم مكانه · '+title+' · '+l1+' · '+l2+' · '+l3;
      el.insertAdjacentHTML('afterbegin',`<div class="panel" id="nlCard" style="text-align:center;margin:0 0 8px;padding:12px 10px">
        <div class="big good" id="nlT" style="font-size:17px">${title}</div>
        <div class="muted" id="nlL" style="font-size:12.5px;margin-top:4px;line-height:1.75">${l1}<br>${l2}<br>${l3}</div>
        <div style="display:flex;gap:8px;margin-top:10px">
          <button class="btn" id="nlA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>
          <button class="btn alt" id="nlSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button>
        </div>
      </div>`);
      const ra=$('#nlA');if(ra)ra.onclick=()=>start();
      const sh=$('#nlSh');if(sh)sh.onclick=()=>{try{shareResult('numberline',shareLine)}catch(_){}};
    };
    window.__nl=()=>({place:commit,aim:showAim,cur:()=>cur,total:()=>total,over:()=>over,q:()=>q,TOT:TOT,best:()=>store.get('nlbest',0),
      card:()=>{const e=$('#nlCard');return e?e.innerText:''},
      cardFirst:()=>{const e=$('#nlCard');return !!(e&&e.parentElement&&e.parentElement.firstElementChild===e)},
      share:()=>shareLine,
      answerAt:(f)=>{if(over||!cur||cur.done)return false;commit(f);return true},
      perfect:()=>{if(over||!cur||cur.done)return false;const c=cur;commit((c.v-c.lo)/(c.hi-c.lo));return true}});
    next()};
  start();
});
