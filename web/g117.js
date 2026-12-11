/* ===== قدّر الزاوية ===== */
add('angleest','قدّر الزاوية','📐','ألعاب ذكاء','بص على الزاوية وقدّر قياسها بالدرجات — ظبّط رقمك بالسلايدر وأزرار + و - وشوف غلطتك (8 جولات)',el=>{
  const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const TOT=8, CX=120, CY=120, L=96;
  const best=()=>+(store.get('aebest',0)||0);
  const plP=n=>n===0?'ولا نقطة':n===1?'نقطة واحدة':n===2?'نقطتين':(n<=10?n+' نقاط':n+' نقطة');
  let preBest=0;
  let q=0,total=0,guess=45,cur=null,ph='guess',errors=[];
  const rad=a=>a*Math.PI/180;
  const pt=(a,r)=>[CX+r*Math.cos(-rad(a)),CY+r*Math.sin(-rad(a))];
  const fx=v=>v.toFixed(1);
  const svgHtml=()=>{
    const big=a=>a>180?1:0;
    const [bx,by]=pt(0,L),[ax,ay]=pt(cur.a,L);
    let s=`<line x1="${CX}" y1="${CY}" x2="${fx(bx)}" y2="${fx(by)}" stroke="#eceff1" stroke-width="4" stroke-linecap="round"/>`;
    s+=`<path d="M ${fx(pt(cur.a,40)[0])} ${fx(pt(cur.a,40)[1])} A 40 40 0 ${big(cur.a)} 0 ${CX+40} ${CY}" fill="none" stroke="#ffd54a" stroke-width="3" opacity=".8"/>`;
    s+=`<line x1="${CX}" y1="${CY}" x2="${fx(ax)}" y2="${fx(ay)}" stroke="#ffd54a" stroke-width="5" stroke-linecap="round"/>`;
    if(ph==='revealed'){
      const [gx,gy]=pt(guess,L), [mx,my]=pt(guess,40);
      s+=`<line x1="${CX}" y1="${CY}" x2="${fx(gx)}" y2="${fx(gy)}" stroke="#4fc3f7" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 5"/>`;
      s+=`<circle cx="${fx(gx)}" cy="${fx(gy)}" r="5" fill="#4fc3f7"/>`;
      s+=`<line x1="${CX}" y1="${CY}" x2="${fx(mx)}" y2="${fx(my)}" stroke="#4fc3f7" stroke-width="2" opacity=".45"/>`;
      s+=`<circle cx="${CX}" cy="${CY}" r="4.5" fill="#cfd8dc"/>`;
    }else{
      s+=`<circle cx="${CX}" cy="${CY}" r="4.5" fill="#cfd8dc"/>`;
    }
    return s;
  };
  const hud=()=>`<div class="panel row" style="justify-content:space-around;padding:10px;font-size:14px"><span>جولة <b class="gold">${Math.min(q+1,TOT)}</b>/${TOT}</span><span>نقاطك <b class="good" id="apt">${total}</b></span><span>أفضل نتيجة <b class="gold" id="aeb">${Math.max(best(),total)}</b></span></div>`;
  const paint=()=>{
    const s=el.querySelector('#asv');if(s)s.innerHTML=svgHtml();
    const g=el.querySelector('#agv');if(g)g.textContent=guess+'°';
    const sl=el.querySelector('#asl');if(sl&&+sl.value!==guess)sl.value=guess;
  };
  const verdict=e=>e<=2?'دقيقة جدًا':e<=6?'قريبة':e<=15?'مقبولة':e<=30?'بعيدة':'بعيدة خالص';
  const clamp=v=>Math.max(1,Math.min(180,Math.round(v)));
  const setGuess=v=>{guess=clamp(v);paint()};
  const newAngle=()=>{
    let a;
    if(q<2)a=R(1,11)*15; else if(q<5)a=R(2,34)*5; else a=R(8,172);
    if(cur&&a===cur.a)a=a>90?a-7:a+7;
    cur={a};guess=45;ph='guess';
  };
  const round=()=>{
    el.innerHTML=`<div class="panel" id="aeCard" style="display:none;text-align:center;padding:12px;margin:0 0 8px"></div><div id="aeBody">`+hud()+`<div class="panel" style="padding:8px 8px 4px"><svg id="asv" viewBox="0 0 240 240" style="width:100%;max-width:212px;display:block;margin:0 auto"></svg></div><div class="panel" id="act" style="padding:10px 10px 12px"><div style="text-align:center;margin-bottom:4px"><span class="muted" style="font-size:11.5px">تقديرك</span> <b class="gold" id="agv" dir="ltr" style="font-size:26px">${guess}°</b></div><div class="row" style="gap:6px;flex-wrap:nowrap;justify-content:center"><button class="btn sm alt" data-d="-5" dir="ltr" style="margin:0;flex:1 1 0;min-width:0;padding:9px 0;font-size:15px">-5</button><button class="btn sm alt" data-d="-1" dir="ltr" style="margin:0;flex:1 1 0;min-width:0;padding:9px 0;font-size:15px">-1</button><button class="btn sm alt" data-d="1" dir="ltr" style="margin:0;flex:1 1 0;min-width:0;padding:9px 0;font-size:15px">+1</button><button class="btn sm alt" data-d="5" dir="ltr" style="margin:0;flex:1 1 0;min-width:0;padding:9px 0;font-size:15px">+5</button></div><input id="asl" type="range" min="1" max="180" step="1" value="${guess}" dir="ltr" style="width:100%;margin:12px 0 0"></div><div class="panel" id="aok" style="padding:8px 8px 4px"><button class="btn" id="ok" style="margin:0">تأكيد التقدير</button></div><div id="am"></div></div>`;
    const sl=el.querySelector('#asl');
    sl.oninput=()=>setGuess(+sl.value);
    el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>setGuess(guess+ +b.dataset.d));
    el.querySelector('#ok').onclick=()=>confirm();
    paint();
  };
  const confirm=()=>{
    if(ph!=='guess'||!cur)return;
    const e=Math.abs(guess-cur.a), p=Math.max(0,100-e*3);
    total+=p;errors.push(e);ph='revealed';
    if(total>best())store.set('aebest',total);
    const ptEl=el.querySelector('#apt');if(ptEl)ptEl.textContent=total;
    const abEl=el.querySelector('#aeb');if(abEl)abEl.textContent=Math.max(best(),total);
    beep(p>70?820:260,.09);
    paint();
    el.querySelector('#ok').disabled=true;
    el.querySelectorAll('[data-d]').forEach(b=>b.disabled=true);
    el.querySelector('#asl').disabled=true;
    const act=el.querySelector('#act');if(act)act.style.display='none';
    const okp=el.querySelector('#aok');if(okp)okp.style.display='none';
    const last=q>=TOT-1;
    el.querySelector('#am').innerHTML=`<div class="panel" style="padding:14px"><div style="font-size:15px">الزاوية كانت <b class="gold" dir="ltr" style="font-size:20px">${cur.a}°</b></div><div class="muted" style="margin-top:6px">غلطتك <b style="color:#fff" dir="ltr">${e}°</b> · <b class="${p>70?'good':p>40?'gold':'bad'}">${verdict(e)}</b> · خدت ${plP(p)}</div><div class="row" style="margin-top:10px"><button class="btn sm" id="nx" style="margin:0">${last?'شوف نتيجتك':'الجولة اللي بعدها'}</button></div></div>`;
    el.querySelector('#nx').onclick=()=>{q++;if(q>=TOT)end();else{newAngle();round()}};
  };
  const end=()=>{
    ph='over';
    const avg=Math.round(errors.reduce((a,b)=>a+b,0)/errors.length);
    const prev=preBest, rec=total>prev;
    if(rec)store.set('aebest',total);
    const card=el.querySelector('#aeCard'),body=el.querySelector('#aeBody');
    if(card){
      card.innerHTML=`<div class="big ${rec?'good':'gold'}">${rec?'رقم قياسي جديد!':'خلصت الجولة'}</div>
        <div style="font-size:14.5px;margin-top:6px">جمعت ${plP(total)} من ${plP(TOT*100)}</div>
        <div style="font-size:13px;margin-top:4px;color:#cfc6ff">متوسط غلطتك <b class="gold" dir="ltr">${avg}°</b> في الجولة</div>
        <div style="font-size:13px;margin-top:2px;color:#cfc6ff">أحسن نتيجة عندك: <b class="gold">${plP(Math.max(prev,total))}</b></div>
        <div class="row" style="justify-content:center;gap:5px;margin-top:10px;flex-wrap:wrap">${errors.map((e,i)=>`<span dir="ltr" style="font-size:11.5px;padding:4px 7px;border-radius:9px;background:${e<=6?'#1b5e20':e<=15?'#4e3b00':'#4a1414'};color:#fff">${i+1}: ${e}°</span>`).join('')}</div>
        <div class="row" style="margin-top:12px;gap:8px"><button class="btn" id="aeA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button><button class="btn alt" id="aeSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button></div>`;
      card.style.display='block';
    }
    if(body)body.style.display='none';
    if(rec&&total>0){SFX.play('win');confetti()}
    const ag=el.querySelector('#aeA');if(ag)ag.onclick=()=>start();
    const sh=el.querySelector('#aeSh');if(sh)sh.onclick=()=>shareResult('angleest',`جبت ${total} من ${TOT*100} في «قدّر الزاوية» بمتوسط غلطة ${avg}°`);
  };
  const start=()=>{q=0;total=0;errors=[];cur=null;preBest=best();newAngle();round()};
  window.__ae=()=>({a:()=>cur?cur.a:null,guess:()=>guess,ph:()=>ph,round:()=>q,total:()=>total,errors:()=>errors.slice(),best:best,
    set:v=>setGuess(v),confirm:()=>confirm(),next:()=>{const b=el.querySelector('#nx');if(b)b.click()},
    again:()=>{const b=el.querySelector('#aeA');if(b)b.click()},
    sliderEl:()=>el.querySelector('#asl'),btn:d=>el.querySelector('[data-d="'+d+'"]'),
    svg:()=>el.querySelector('#asv'),
    card:()=>{const c=el.querySelector('#aeCard');return !!c&&c.style.display!=='none'},
    cardFirst:()=>{const c=el.querySelector('#aeCard');return !!c&&el.firstElementChild===c},
    bodyDisp:()=>{const b=el.querySelector('#aeBody');return b?b.style.display:''},
    cardText:()=>{const c=el.querySelector('#aeCard');return c&&c.style.display!=='none'?c.innerText:''},
    endNow:o=>{o=o||{};if(Array.isArray(o.errors))errors=o.errors.slice();if(typeof o.total==='number')total=o.total;q=TOT;end()}});
  start();
});
