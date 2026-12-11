/* ===== بتقبل القسمة؟ ===== */
add('divisible','بتقبل القسمة؟','➗','ألعاب سرعة','اختار كل الأرقام اللي بتقبل القسمة على الرقم المطلوب (من غير باقي) وبعدين دوس تأكيد. ٨ جولات',el=>{
  const R=n=>Math.floor(Math.random()*n);
  const DS=[2,3,4,5,6,9,3,6];
  const gen=q=>{const d=DS[q%DS.length];const mx=q<3?60:q<6?150:400;const a=[];const k=2+R(3);while(a.length<k){const v=d*(1+R(Math.floor(mx/d)))
      if(!a.includes(v))a.push(v)}while(a.length<8){const v=10+R(mx);if(v%d!==0&&!a.includes(v))a.push(v)}a.sort(()=>Math.random()-.5);return {d,a,ok:a.filter(v=>v%d===0)}};
  const RULE={2:'الرقم بيقبل القسمة على 2 لو آخر رقم فيه زوجي (0 أو 2 أو 4 أو 6 أو 8)',3:'الرقم بيقبل القسمة على 3 لو مجموع أرقامه بيقبل القسمة على 3',4:'الرقم بيقبل القسمة على 4 لو آخر رقمين فيه بيكوّنوا رقم بيقبل القسمة على 4',5:'الرقم بيقبل القسمة على 5 لو آخر رقم فيه 0 أو 5',6:'الرقم بيقبل القسمة على 6 لو بيقبل القسمة على 2 و3 مع بعض',9:'الرقم بيقبل القسمة على 9 لو مجموع أرقامه بيقبل القسمة على 9'};
  const EQ=(v,d)=>'<span dir="ltr" style="unicode-bidi:bidi-override;direction:ltr">'+v+' = '+d+' × '+Math.floor(v/d)+' + '+(v%d)+'</span>';
  const start=()=>{let q=0,sc=0,over=false,cur,sel=new Set();let perfect=0,pstreak=0,beststreak=0,misses=0,bonusPts=0,picks=0,hits=0,pend=0;
    const TOT=8,best=store.get('dvbest',0),sbest=store.get('dvstreak',0),abest=store.get('dvacc',0);
    el.innerHTML=`<div class="panel row" style="justify-content:space-around"><span>جولة <b class="gold big" id="dq">1</b>/${TOT}</span><span>نقاط <b class="good big" id="ds">0</b></span><span>الأفضل <b class="gold big" id="dvb">${best}</b></span></div><div class="panel" style="text-align:center">اختار كل الأرقام اللي بتقبل القسمة على <b class="gold big" id="dd" style="font-size:36px"></b></div><div class="muted" id="dr" style="text-align:center;font-size:12.5px;line-height:1.7;min-height:34px;padding:0 6px"></div><div class="muted" style="text-align:center;font-size:12.5px;margin-top:2px">اخترت <b class="gold" id="dsel">0</b> · متتالي كامل <b id="dps">0</b> · أحسن ${sbest}</div><div id="db" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px"></div><div class="panel" id="dm" style="text-align:center;min-height:22px"></div><button class="btn" id="dc">تأكيد</button>`;
    const tileAttrs=v=>{let bg='#2a1b4d',bd='2px solid #5b3fa0';const on=sel.has(v);
      if(cur&&cur.done){const good=v%cur.d===0;
        if(on&&good){bg='#1c5c3a';bd='2px solid #2ecc71'}
        else if(on&&!good){bg='#6b1f2c';bd='2px solid #e74c3c'}
        else if(!on&&good){bg='#3a2f12';bd='2px dashed #ffd54a'}}
      else if(on){bg='#6a4fc4';bd='2px solid #ffd54a'}
      return `style="font-size:22px;font-weight:bold;padding:14px 0;border-radius:10px;cursor:pointer;color:#fff;background:${bg};border:${bd}"`};
    const tileSfx=v=>{if(!(cur&&cur.done))return '';const good=v%cur.d===0,on=sel.has(v);
      if(on&&good)return '<span style="font-size:11px;display:block;margin-top:2px;opacity:.95">✔</span>';
      if(on&&!good)return '<span style="font-size:11px;display:block;margin-top:2px;opacity:.95">✘</span>';
      if(good)return '<span style="font-size:11px;display:block;margin-top:2px;opacity:.95">فاتك</span>';
      return ''};
    const draw=()=>{$('#db').innerHTML=cur.a.map(v=>`<button class="dn" data-v="${v}" ${tileAttrs(v)}>${v}${tileSfx(v)}</button>`).join('');$$('.dn').forEach(b=>b.onclick=()=>tog(+b.dataset.v));
      const cs=$('#dsel');if(cs)cs.textContent=sel.size};
    const next=()=>{pend=0;cur=gen(q);cur.done=false;sel=new Set();$('#dd').textContent=cur.d;$('#dq').textContent=q+1;$('#dm').textContent='';
      const dr=$('#dr');if(dr)dr.textContent='القاعدة: '+(RULE[cur.d]||'');
      const ps=$('#dps');if(ps)ps.textContent=pstreak;
      draw()};
    const tog=v=>{if(over||cur.done)return;sel.has(v)?sel.delete(v):sel.add(v);draw()};
    const advance=()=>{pend=0;if(q>=TOT)end();else next()};
    const conf=()=>{if(over||cur.done)return;cur.done=true;const wrong=[...sel].filter(v=>v%cur.d!==0),miss=cur.ok.filter(v=>!sel.has(v));
      picks+=sel.size;hits+=sel.size-wrong.length;
      const pts=Math.max(0,100-(wrong.length+miss.length)*35);sc+=pts;misses+=wrong.length+miss.length;
      let bAdd=0;
      if(pts===100){perfect++;pstreak++;if(pstreak>beststreak)beststreak=pstreak;
        if(pstreak%2===0){bAdd=25;bonusPts+=25;sc+=25}}
      else pstreak=0;
      $('#ds').textContent=sc;beep(pts?800:200,.1);
      const sk=$('#dps');if(sk)sk.textContent=pstreak;
      const probs=wrong.map(v=>({v,tag:'غلط'})).concat(miss.map(v=>({v,tag:'فاتك'}))).slice(0,2);
      const why=probs.length?('<div class="muted" style="font-size:12px;margin-top:5px;line-height:1.9">'+probs.map(p=>'<div>'+p.tag+' '+p.v+' · '+EQ(p.v,cur.d)+'</div>').join('')+'</div>'):'';
      $('#dm').innerHTML=pts===100?('<b class="good">كله صح ✔ <span dir="ltr">+100</span></b>'+(bAdd?' · <b class="gold">متتالي <span dir="ltr">+'+bAdd+'</span></b>':'')):(`<b class="bad"><span dir="ltr">+${pts}</span></b> · غلط ${wrong.length} وفاتك ${miss.length}`+why);
      draw();
      q++;pend=1;later(2000,()=>{if(pend)advance()})};
    $('#dc').onclick=conf;
    const end=()=>{over=true;const rec=sc>best;if(rec)store.set('dvbest',sc);
      const be=$('#dvb');if(be)be.textContent=sc;
      if(beststreak>sbest)store.set('dvstreak',beststreak);
      const acc=picks?Math.round(hits*100/picks):0;
      if(acc>abest)store.set('dvacc',acc);
      el.insertAdjacentHTML('afterbegin',`<div class="panel pop" id="dcard"><div class="big good">نقاطك ${sc}</div>${rec?'<div class="gold" style="font-size:15px;margin-top:2px">🏆 رقم قياسي جديد</div>':''}<div style="margin-top:6px;font-size:14px;opacity:.9">جولات كاملة ${perfect} من ${TOT} · أطول متتالي كامل ${beststreak}${bonusPts?' · مكافآت المتتالي <span dir="ltr">+'+bonusPts+'</span>':''} · غلطاتك ${misses}</div><div style="margin-top:4px;font-size:14px">دقة اختيارك <b class="gold">${acc}٪</b> · أحسن دقة عندك <b class="gold">${Math.max(abest,acc)}٪</b></div><div class="row" style="gap:8px;margin-top:10px;justify-content:center"><button class="btn" id="dw">العب تاني</button><button class="btn" id="dsh" style="font-size:15px">شارك نتيجتك</button></div></div>`);$('#dw').onclick=start;
      $('#dsh').onclick=()=>shareResult('divisible','جبت '+sc+' نقطة ودقة '+acc+'٪ في «بتقبل القسمة؟» على الفحل جيمنج')};
    window.__dvg={st:()=>({q,sc,over,done:!!(cur&&cur.done),sel:[...sel],d:cur?cur.d:0,ok:cur?cur.ok.slice():[],a:cur?cur.a.slice():[],perfect,pstreak,beststreak,misses,bonusPts,picks,hits,acc:picks?Math.round(hits*100/picks):0}),
      tog,conf,adv:()=>{if(pend)advance()},hold:()=>{pend=0},msg:()=>{const m=$('#dm');return m?m.textContent:''},card:()=>!!$('#dcard'),cardText:()=>{const c=$('#dcard');return c?c.textContent:''},rule:d=>RULE[d]||'',reset:start};
    next()};
  start();
});
