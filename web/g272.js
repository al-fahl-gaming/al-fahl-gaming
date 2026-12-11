/* ===== مشروعي ===== */
add('biz','مشروعي','🧃','ألعاب ذكاء','ابدأ بعربية عصير صغيرة وطوّرها: دوس عشان تكسب، واشتري ترقيات بتكسبلك لوحدها، وحقّق أهداف المشروع واحدة واحدة',el=>{
  const UPS=[
    {n:'عصّارة أحسن',c:20,g:1.20,click:1,sec:0,d:'+١ لكل دوسة'},
    {n:'عامل بيساعد',c:120,g:1.22,click:0,sec:2,d:'+٢ في الثانية'},
    {n:'عربية فول',c:1400,g:1.22,click:0,sec:14,d:'+١٤ في الثانية'},
    {n:'فرع تاني',c:16000,g:1.24,click:0,sec:95,d:'+٩٥ في الثانية'},
    {n:'مطبخ مركزي',c:220000,g:1.25,click:0,sec:700,d:'+٧٠٠ في الثانية'},
    {n:'سلسلة فروع',c:3500000,g:1.26,click:0,sec:5200,d:'+٥٢٠٠ في الثانية'}
  ];
  const GOALS=[
    {t:100,n:'أول ١٠٠ جنيه'},
    {t:1000,n:'أول ألف'},
    {t:10000,n:'١٠ آلاف'},
    {t:100000,n:'١٠٠ ألف'},
    {t:1000000,n:'أول مليون'},
    {t:10000000,n:'١٠ مليون'},
    {t:100000000,n:'١٠٠ مليون'}
  ];
  let cash=0,cnt=UPS.map(()=>0),goals=0,best=store.get('bizbest',0)||0;
  const sv=store.get('bizsave',null);
  if(sv&&typeof sv.c==='number'&&Array.isArray(sv.n)){cash=sv.c;cnt=UPS.map((_,i)=>Math.max(0,Math.floor(sv.n[i]||0)));goals=Math.max(0,Math.min(GOALS.length,Math.floor(sv.g||0)))}

  const money=v=>{
    if(v<1000)return String(Math.floor(v));
    if(v<1e6)return (v/1000).toFixed(v<1e4?2:1)+' ألف';
    if(v<1e9)return (v/1e6).toFixed(v<1e7?2:1)+' مليون';
    return (v/1e9).toFixed(2)+' مليار';
  };
  const perClick=()=>1+UPS.reduce((s,u,i)=>s+u.click*cnt[i],0);
  const perSec=()=>UPS.reduce((s,u,i)=>s+u.sec*cnt[i],0);
  const costOf=(u,i)=>Math.ceil(u.c*Math.pow(u.g,cnt[i]));
  const save=()=>{store.set('bizsave',{c:cash,n:cnt,g:goals});if(cash>best){best=cash;store.set('bizbest',best)}};

  el.innerHTML=`<div class="panel" style="text-align:center;padding:10px 8px">
    <div class="muted" style="font-size:12px">فلوسك</div>
    <div class="gold" id="bzcash" style="font-size:32px;font-weight:800;line-height:1.2">0</div>
    <div class="muted" id="bzps" style="font-size:13px">بتكسب 0 في الثانية</div>
    <div class="muted" style="font-size:12px;margin-top:2px">أفضل ثروة <b class="gold" id="bzbest">0</b></div></div>
  <div class="panel" id="bzg" style="padding:8px 10px;margin:0 0 8px">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:12.5px">
      <span id="bzgt">الهدف الجاي: <b class="gold">—</b></span>
      <span class="muted" id="bzgp"><span dir="ltr" style="unicode-bidi:isolate">0%</span></span></div>
    <div style="height:9px;background:rgba(255,255,255,.12);border-radius:6px;margin-top:6px;overflow:hidden">
      <div id="bzbar" style="height:100%;width:0%;background:linear-gradient(90deg,#c9a227,#ffe08a);border-radius:6px"></div></div>
  </div>
  <div class="row"><button class="btn" id="bzbtn" style="width:100%;font-size:21px;padding:16px 10px">🧃 اعصر كوباية (+١)</button></div>
  <div id="bzlist" style="margin-top:6px"></div>
  <div class="row" style="margin-top:10px"><button class="btn sm alt" id="bzreset">🔄 ابدأ من جديد</button></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="bzh">كل ما تطور، الفلوس بتيجي أسرع — والتقدم والأهداف بيتحفظوا لوحدهم</div>`;
  const cashEl=$('#bzcash',el),psEl=$('#bzps',el),bestEl=$('#bzbest',el),btn=$('#bzbtn',el),list=$('#bzlist',el),hint=$('#bzh',el);

  const goalBar=()=>{
    const g=GOALS[goals],bar=$('#bzbar',el),gt=$('#bzgt',el),gp=$('#bzgp',el);
    if(!g){
      if(gt)gt.innerHTML='كل الأهداف خلصت 🏆';
      if(bar)bar.style.width='100%';
      if(gp)gp.innerHTML='<span dir="ltr" style="unicode-bidi:isolate">100%</span>';
      return;
    }
    const prev=goals>0?GOALS[goals-1].t:0;
    const p=Math.max(0,Math.min(1,(cash-prev)/(g.t-prev)));
    const pc=Math.round(p*100);
    if(gt)gt.innerHTML='الهدف الجاي: <b class="gold">'+g.n+'</b>';
    if(bar)bar.style.width=pc+'%';
    if(gp)gp.innerHTML='<span dir="ltr" style="unicode-bidi:isolate">'+pc+'%</span>';
  };

  const dropCard=()=>{const c=$('#bzc',el);if(c)c.remove()};

  const showGoal=name=>{
    dropCard();
    el.insertAdjacentHTML('afterbegin',`<div class="panel pop" id="bzc" style="text-align:center;padding:12px;margin:0 0 8px">
      <div class="big gold">🎯 هدف جديد</div>
      <div style="font-size:15px;margin-top:4px">«${name}»</div>
      <div class="muted" style="font-size:12.5px;margin-top:4px">فلوسك <b class="gold">${money(cash)}</b> · أفضل ثروة <b class="gold">${money(best)}</b></div>
      <div class="muted" style="font-size:12px;margin-top:2px">خلصت <b class="gold">${goals}</b> من <b class="gold">${GOALS.length}</b> أهداف</div>
      <div class="row" style="gap:8px;justify-content:center;margin-top:8px"><button class="btn" id="bzgx">كمّل</button><button class="btn" id="bzgsh">شارك إنجازك</button></div></div>`);
    const x=$('#bzgx',el);if(x)x.onclick=dropCard;
    const sh=$('#bzgsh',el);if(sh)sh.onclick=()=>shareResult('biz','وصلت لهدف «'+name+'» في «مشروعي» على الفحل جيمنج');
  };

  const checkGoal=()=>{
    let reached='';
    while(goals<GOALS.length&&cash>=GOALS[goals].t){reached=GOALS[goals].n;goals++}
    if(reached){save();showGoal(reached)}
  };

  const renderList=()=>{
    list.innerHTML=UPS.map((u,i)=>{
      const c=costOf(u,i),ok=cash>=c;
      return `<button class="btn sm alt bzup" data-i="${i}" style="width:100%;display:flex;justify-content:space-between;align-items:center;gap:6px;margin:6px 0;opacity:${ok?1:.45};text-align:right;font-size:13px;padding:10px 12px">
        <span style="font-weight:800">${u.n}${cnt[i]?' ×'+cnt[i]:''}<br><span class="muted" style="font-weight:400;font-size:11px">${u.d}</span></span>
        <span class="gold" style="font-size:15px;white-space:nowrap">${money(c)}</span></button>`;
    }).join('');
    Array.prototype.forEach.call(list.querySelectorAll('.bzup'),b=>{
      b.onclick=()=>buy(+b.dataset.i);
    });
  };

  const render=()=>{
    cashEl.textContent=money(cash);
    psEl.textContent='بتكسب '+money(perSec())+' في الثانية';
    bestEl.textContent=money(best);
    btn.textContent='🧃 اعصر كوباية (+'+money(perClick())+')';
    goalBar();
    renderList();
  };

  const sync=()=>{checkGoal();save();render()};

  const buy=i=>{
    const c=costOf(UPS[i],i);
    if(cash<c){hint.textContent='مش معاك فلوس كفاية لـ«'+UPS[i].n+'»';return}
    cash-=c;cnt[i]++;
    hint.textContent='اشتريت «'+UPS[i].n+'»'+(cnt[i]>1?' ×'+cnt[i]:'');
    sync();
  };

  const doReset=()=>{
    cash=0;cnt=UPS.map(()=>0);goals=0;dropCard();
    hint.textContent='مشروع جديد من الأول';sync();
  };

  btn.onclick=()=>{cash+=perClick();sync()};
  $('#bzreset',el).onclick=()=>{
    if(!confirm('تبدأ المشروع من الأول؟'))return;
    doReset();
  };

  every(100,()=>{const ps=perSec();if(ps>0){cash+=ps/10;sync()}});

  window.__bizdbg=()=>({cash,perClick:perClick(),perSec:perSec(),cnt:cnt.slice(),best,goals});
  window.__bizadd=n=>{cash+=n;sync()};
  window.__biztick=s=>{cash+=perSec()*s;sync()};
  window.__bzx={
    st:()=>({cash,perClick:perClick(),perSec:perSec(),cnt:cnt.slice(),best,goals,goal:GOALS[goals]?GOALS[goals].n:'',card:!!$('#bzc',el),share:!!$('#bzgsh',el),
      bar:($('#bzbar',el)||{style:{}}).style.width,gtext:($('#bzgt',el)||{textContent:''}).textContent,
      gpct:($('#bzgp',el)||{textContent:''}).textContent,hint:$('#bzh',el).textContent,ups:UPS.map((u,i)=>({n:u.n,cost:costOf(u,i),cnt:cnt[i]}))}),
    click:()=>{cash+=perClick();sync()},
    add:n=>{cash+=n;sync()},
    tick:s=>{cash+=perSec()*s;sync()},
    buy:i=>{buy(i)},
    reset:()=>{doReset()},
    dismiss:dropCard,
    cardText:()=>{const c=$('#bzc',el);return c?c.textContent:''}
  };
  sync();
});
