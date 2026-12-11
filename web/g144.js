/* ===== قدّر الناتج ===== */
add('estimate','قدّر الناتج','🔭','ألعاب ذكاء','قرّب الأرقام في دماغك واختار أقرب رقم للناتج. مرة ضرب ومرة جمع، ١٠ أسئلة و٣ أرواح',el=>{
  const R=n=>Math.floor(Math.random()*n);
  const gen=q=>{
    const mul=q%2===0;let a,b,ra,rb,p,est,g=0;
    do{if(mul){a=11+R(89);b=11+R(89);ra=Math.round(a/10)*10;rb=Math.round(b/10)*10;p=a*b;est=ra*rb}
      else{a=101+R(899);b=101+R(899);ra=Math.round(a/100)*100;rb=Math.round(b/100)*100;p=a+b;est=ra+rb}
      g++}while((est===p||est<=0)&&g<60);
    const dEst=Math.abs(est-p);
    const gap=mul?(q<4?.30:q<7?.20:.12):(q<4?.25:q<7?.15:.10);
    const set=new Set([est]);let k=1;
    while(set.size<4&&k<60){const sgn=k%2?1:-1,step=Math.ceil(k/2);
      let v=Math.round(p*(1+sgn*gap*step)/10)*10;
      if(v<=0)v=10;
      if(v!==p&&!set.has(v)&&Math.abs(v-p)>=dEst)set.add(v);
      k++}
    if(set.size<4)set.add(est+Math.max(dEst*2,100));
    const o=[...set].sort(()=>Math.random()-.5);
    return {a,b,ra,rb,p,est,o,ans:est,mul,op:mul?'×':'+',dEst};
  };
  const ladderHTML=c=>{const rows=[[c.a,c.ra],[c.b,c.rb]].map(x=>`<div dir="ltr" style="text-align:center;font-size:15px">${x[0]}</div><div style="text-align:center;color:#8f86b8;font-size:13px">←</div><div dir="ltr" style="text-align:center;font-size:15px;font-weight:bold;color:#69f0ae">${x[1]}</div>`).join('');
    return `<div style="display:grid;grid-template-columns:1fr 20px 1fr;gap:3px 4px;direction:rtl">${rows}</div>
      <div dir="ltr" style="text-align:center;font-size:16px;margin-top:5px;color:#ffd54f">${c.ra} ${c.op} ${c.rb} = ${c.est}</div>
      <div style="text-align:center;font-size:12px;color:#cfc7ea;margin-top:4px">الناتج الحقيقي <span dir="ltr">${c.p}</span> · الفرق <span dir="ltr">${c.dEst}</span></div>`};
  const start=()=>{let q=0,sc=0,lives=3,streak=0,bestStreak=0,over=false,cur,frz=false;const TOT=10;let best=store.get('estbest2',0)||0,bestAtStart=best,card=false;
    const hearts=()=>{let h='';for(let i=0;i<3;i++)h+=`<span style="display:inline-block;width:9px;height:9px;border-radius:50%;margin:0 2px;background:${i<lives?'#ff5252':'#3a2a5a'}"></span>`;return h};
    const hud=()=>{$('#es').textContent=sc;$('#eh').innerHTML=hearts();const b=$('#eb');if(b)b.textContent=best};
    el.innerHTML=`<div class="panel row" style="justify-content:space-between;gap:6px;flex-wrap:wrap"><span>سؤال <b class="gold big" id="eq">1</b>/${TOT}</span><span>نقاط <b class="good big" id="es">0</b></span><span id="eh"></span><span>الأفضل <b class="gold big" id="eb">${best}</b></span></div>
      <div class="panel" id="eqc" style="text-align:center"><div class="muted" style="font-size:12px" id="ehint"></div><div class="big gold" id="et" dir="ltr" style="font-size:30px"></div></div>
      <div id="eo" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px"></div>
      <div class="panel" id="el" style="min-height:0;padding:0;border:0;background:none"></div>
      <div class="panel" id="em" style="text-align:center;min-height:22px"></div>`;
    const go=(ms,fn)=>{if(!frz)later(ms,fn)};
    const draw=()=>{$('#eo').innerHTML=cur.o.map(v=>`<button class="eo" data-v="${v}" style="font-size:22px;padding:11px 0;border-radius:10px;cursor:pointer;color:#fff;background:#2a1b4d;border:2px solid #5b3fa0;font-weight:bold" dir="ltr">${v}</button>`).join('');
      $$('#eo .eo').forEach(b=>b.onclick=()=>pick(+b.dataset.v))};
    const next=()=>{cur=gen(q);cur.lock=false;$('#eq').textContent=Math.min(q+1,TOT);$('#ehint').textContent=cur.mul?'قرّب كل رقم لأقرب عشرة وبعدين اضرب':'قرّب كل رقم لأقرب مية وبعدين اجمع';
      $('#et').textContent=cur.a+' '+cur.op+' '+cur.b;$('#em').textContent='';$('#el').innerHTML='';draw();hud()};
    const pick=v=>{if(over||cur.lock)return;cur.lock=true;const ok=v===cur.ans;
      if(ok){sc+=10;streak++;if(streak>bestStreak)bestStreak=streak}else{lives--;streak=0}
      hud();$('#el').innerHTML=ladderHTML(cur);
      $('#em').innerHTML=ok?`<b class="good">صح ✔</b> · ${streak>=3?'متتالية '+streak:'ده التقدير الصح'}`:`<b class="bad">غلط</b> · التقدير الصح <span dir="ltr">${cur.ans}</span>`;
      beep(ok?800:200,.08);
      $$('#eo .eo').forEach(b=>{const bv=+b.dataset.v;b.disabled=true;if(bv===cur.ans){b.style.background='#2e7d32';b.style.borderColor='#66bb6a'}else if(bv===v){b.style.background='#7b1f1f';b.style.borderColor='#b34a4a'}});
      q++;if(lives<=0||q>=TOT)go(1700,()=>end());else go(1700,next)};
    const end=()=>{over=true;const rec=sc>bestAtStart;if(sc>best){best=sc;store.set('estbest2',sc)}hud();
      const mx=TOT*10,pc=Math.round(sc/mx*100);
      const old=$('#estEnd');if(old)old.remove();
      const recLine=rec?'🏆 رقم جديد':(bestAtStart>0?('لسه مش أحسن من '+bestAtStart):'لسه مفيش رقم');
      el.insertAdjacentHTML('afterbegin','<div class="panel" id="estEnd" style="text-align:center;margin-bottom:8px">'+
        '<div class="big good">نتيجتك '+sc+' من '+mx+'</div>'+
        '<div style="color:#cfc7ea;margin-top:6px;font-size:13.5px">'+pc+'% صح · أطول متتالية '+bestStreak+'</div>'+
        '<div class="muted" style="margin-top:4px;font-size:12.5px">'+(lives<=0?'خلصت الأرواح':'كمّلت الأسئلة العشرة')+'</div>'+
        '<div style="margin-top:6px;font-weight:800">'+recLine+'</div>'+
        '<button class="btn" id="ew" style="margin-top:10px;width:100%">العب تاني</button>'+
        '<button class="btn alt" id="esh" style="margin-top:8px;width:100%">شارك نتيجتك</button></div>');
      card=true;
      const nb=$('#ew');if(nb)nb.onclick=start;
      const sh=$('#esh');if(sh)sh.onclick=()=>{try{shareResult('estimate','جبت '+sc+' من '+mx+' في «قدّر الناتج» 🔭 · '+pc+'% صح')}catch(e){}};};
    window.__estim=()=>({cur:()=>cur,pick,sc:()=>sc,lives:()=>lives,streak:()=>streak,bestStreak:()=>bestStreak,gen,restart:start,freeze:v=>{frz=v},ladderHTML:()=>$('#el').innerHTML,hud:()=>$('#eh').innerHTML,over:()=>over});
    window.__estx={
      st:()=>({sc,lives,streak,bestStreak,over,card,best,bestAtStart,q:cur?q:-1,ans:cur?cur.ans:-1,lock:cur?!!cur.lock:false,
        opts:cur?cur.o.slice():[],ladder:($('#el')?$('#el').innerHTML.length:0),
        stored:(()=>{try{return store.get('estbest2',0)}catch(e){return -1}})()}),
      pick:v=>{pick(v);return true},
      nextQ:()=>{next();return true},
      endRun:()=>{end();return true},
      freeze:v=>{frz=v;return frz},
      restart:()=>{start();return true},
      dismiss:()=>{const c=$('#estEnd');if(c)c.remove();card=false;return true},
      cardText:()=>{const c=$('#estEnd');return c?c.textContent:''},
      share:()=>{const b=$('#esh');if(b){b.click();return true}return false}};
    card=false;bestAtStart=best;const oc=$('#estEnd');if(oc)oc.remove();
    next()};
  start();
});
