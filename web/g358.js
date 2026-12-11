/* ===== الحقيبة ===== */
add('knapsack','الحقيبة','🎒','ألعاب ذكاء','عندك حقيبة ليها وزن معيّن. اختار الحاجات اللي تاخدها بحيث القيمة تبقى أعلى حاجة ممكنة والوزن ميعديش السعة',el=>{
  const POOL=[
    ['كتاب',2,6],['لابتوب',3,12],['هدوم',4,8],['جزمة',2,4],['كاميرا',1,9],
    ['شنطة صغيرة',3,7],['زجاجة مياه',1,2],['منبّه',1,3],['دراجة',8,15],['مظلة',1,5],
    ['ساندوتش',1,4],['بطانية',3,5],['سماعة',1,8],['شاحن',1,6],['كتاب كبير',2,10],['كوباية',1,3]
  ];
  const NLEV=5;
  const rnd=n=>(Math.random()*n)|0;
  const shuf=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=rnd(i+1);const t=b[i];b[i]=b[j];b[j]=t}return b};

  const solve=(items,cap)=>{
    const n=items.length;
    const dp=[];
    for(let i=0;i<=n;i++)dp.push(new Array(cap+1).fill(0));
    for(let i=1;i<=n;i++)for(let w=0;w<=cap;w++){
      dp[i][w]=dp[i-1][w];
      const wi=items[i-1].w;
      if(wi<=w){const cand=dp[i-1][w-wi]+items[i-1].v;if(cand>dp[i][w])dp[i][w]=cand}
    }
    let w=cap;const pick=[];
    for(let i=n;i>0;i--){if(dp[i][w]!==dp[i-1][w]){pick.push(i-1);w-=items[i-1].w}}
    return {best:dp[n][cap],pick:pick.reverse()};
  };

  const makeLevel=()=>{
    for(let t=0;t<30;t++){
      const n=6+rnd(3);
      const items=shuf(POOL).slice(0,n).map(x=>({name:x[0],w:x[1],v:x[2]}));
      const tot=items.reduce((s,x)=>s+x.w,0);
      const cap=Math.max(6,Math.round(tot*(0.5+rnd(3)*0.06)));
      const r=solve(items,cap);
      if(r.pick.length===0||r.pick.length===items.length)continue;
      return {items,cap,best:r.best,pick:r.pick};
    }
    const items=shuf(POOL).slice(0,6).map(x=>({name:x[0],w:x[1],v:x[2]}));
    const tot=items.reduce((s,x)=>s+x.w,0);
    const cap=Math.max(6,Math.round(tot*0.55));
    const r=solve(items,cap);
    return {items,cap,best:r.best,pick:r.pick};
  };

  const prevBest0=+(store.get('bagbest',0)||0);
  let levels=[],li=0,solved=0,cur=null,sel=[],msg='',done=false,tries=0,tok=0,myTok=0;
  let prevBest=prevBest0,best=prevBest0,rec=false;

  const totals=()=>{
    let w=0,v=0;
    if(cur)cur.items.forEach((it,i)=>{if(sel[i]){w+=it.w;v+=it.v}});
    return {w,v};
  };
  const verdict=()=>solved>=5?'خبير حقيبة':(solved>=3?'مش وحش':'محتاج تدريب');
  const msgLbl=()=>'اختار اللي ياخده معاك';
  const recLine=()=>rec?'أحسن نتيجة ليك':(prevBest>0?'أحسن نتيجة قبل كده: '+prevBest+' من '+NLEV:'لسه مفيش نتيجة مسجلة');
  const shareLine=()=>'الحقيبة: ظبّطت '+solved+' شنطة من أول مرة من '+NLEV+' في الفحل جيمنج';
  const hudB=()=>{const b=$('#kpB',el);if(b)b.textContent=(best>0)?best:'—'};

  const paint=()=>{
    const box=$('#kpI',el);
    if(!box||!cur)return;
    const T=totals();
    const over=T.w>cur.cap;
    box.innerHTML=cur.items.map((it,i)=>{
      const on=!!sel[i];
      return '<div data-i="'+i+'" style="display:flex;align-items:center;gap:8px;padding:9px 11px;border-radius:11px;cursor:pointer;'+
        (on?'background:linear-gradient(180deg,#ffd97a,#e0a53a);border:1px solid #ffe9a8;color:#2a1f0a;':'background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.16);color:#fff;')+'">'+
        '<span style="flex:1;font-size:13px;font-weight:700;text-align:right">'+it.name+'</span>'+
        '<span style="font-size:11.5px;opacity:.9">'+it.w+' كجم</span>'+
        '<span style="font-size:11.5px;font-weight:800">'+it.v+' قيمة</span></div>';
    }).join('');
    $$('[data-i]',el).forEach(b=>{b.onclick=()=>toggle(+b.dataset.i)});
    const wEl=$('#kpW',el);if(wEl){wEl.textContent=T.w+' من '+cur.cap;wEl.style.color=over?'#ff8a80':''}
    const vEl=$('#kpV',el);if(vEl)vEl.textContent=T.v;
    const lEl=$('#kpL',el);if(lEl)lEl.textContent=li+1;
    const sEl=$('#kpS',el);if(sEl)sEl.textContent=solved;
    const mEl=$('#kpM',el);if(mEl)mEl.textContent=msg||'اختار اللي ياخده معاك';
    hudB();
  };

  const hideCard=()=>{const c=$('#kpEnd',el);if(c){c.style.display='none';c.innerHTML=''}};
  const showCard=()=>{
    const c=$('#kpEnd',el);
    if(!c)return;
    c.innerHTML='<div class="panel" style="padding:14px;text-align:center;margin-bottom:10px">'+
      '<div class="big gold">خلصت الـ'+NLEV+' شنط</div>'+
      '<div class="big" style="margin-top:2px">'+verdict()+'</div>'+
      '<div class="big gold" style="margin-top:2px">'+solved+' من '+NLEV+'</div>'+
      '<div style="margin-top:2px;font-size:13px">ظبّطت من أول مرة</div>'+
      '<div style="margin-top:4px;font-size:13px">'+recLine()+'</div>'+
      '<div class="row" style="gap:8px;margin-top:10px">'+
        '<button class="btn" id="kpAg" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'+
        '<button class="btn alt" id="kpSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
      '</div></div>';
    c.style.display='';
    const a=$('#kpAg',el);if(a)a.onclick=()=>start();
    const s=$('#kpSh',el);if(s)s.onclick=()=>shareResult('knapsack',shareLine());
    const mEl=$('#kpM',el);if(mEl)mEl.style.display='none';
    const wv=$('#kpWV',el);if(wv)wv.style.display='none';
    try{window.scrollTo(0,0)}catch(x){}
  };

  const toggle=(i)=>{
    if(done||!cur)return false;
    sel[i]=!sel[i];
    msg='';try{beep(520,.03,'sine',.02)}catch(e){}
    paint();
    return true;
  };

  const finish=()=>{
    done=true;
    if(solved>prevBest&&solved>0){rec=true;best=solved;try{store.set('bagbest',solved)}catch(e){}}
    hudB();
    if(solved>0){try{beep(880,.16,'sine',.1)}catch(e){}try{confetti()}catch(e){}}
    const box=$('#kpI',el);if(box)box.innerHTML='';
    showCard();
  };

  const nextLevel=()=>{
    if(tok!==myTok)return;
    li++;
    if(li>=NLEV){finish();return}
    if(!levels[li])levels[li]=makeLevel();
    load();
  };

  const submit=()=>{
    if(done||!cur)return false;
    const T=totals();
    if(T.w>cur.cap){
      msg='الوزن عدّى السعة — شيل حاجة';try{buzz(60)}catch(e){}paint();return false;
    }
    tries++;
    if(T.v===cur.best){
      if(tries===1)solved++;
      msg='أحلى حاجة ممكنة! قيمة '+T.v;try{beep(880,.12,'sine',.08)}catch(e){}paint();
      const my=myTok;
      setTimeout(()=>{if(my!==myTok||done)return;nextLevel()},950);
      return true;
    }
    msg=tries>=3?('ينفع أحسن — أعلى قيمة ممكنة '+cur.best):'ينفع أحسن من كده — جرّب تبدّل حاجة';
    try{buzz(60);beep(200,.14,'square',.05)}catch(e){}
    paint();
    return false;
  };

  const load=()=>{
    cur=levels[li];
    sel=cur.items.map(()=>false);
    msg='';tries=0;paint();
  };

  const start=()=>{
    myTok=++tok;
    levels=[];li=0;solved=0;done=false;msg='';rec=false;
    prevBest=+(store.get('bagbest',0)||0);best=prevBest;
    hideCard();
    levels.push(makeLevel());
    el.innerHTML='<div id="kpEnd" style="display:none"></div>'+
      '<div class="panel" style="display:flex;gap:10px;font-size:13px;padding:7px 10px;white-space:nowrap;justify-content:space-between;margin-bottom:8px">'+
      '<span>حقيبة <b class="gold" style="font-size:16px" id="kpL">1</b> من '+NLEV+'</span>'+
      '<span>من أول مرة <b style="font-size:16px" id="kpS">0</b></span>'+
      '<span style="font-size:12px">أحسن نتيجة <b class="gold" style="font-size:16px" id="kpB">'+(prevBest>0?prevBest:'—')+'</b></span></div>'+
      '<div id="kpI" style="display:flex;flex-direction:column;gap:6px;width:100%;box-sizing:border-box"></div>'+
      '<div class="panel" id="kpWV" style="display:flex;gap:14px;font-size:13px;padding:7px 12px;white-space:nowrap;justify-content:center;margin-top:8px">'+
      '<span>وزن <b style="font-size:15px" id="kpW">0</b></span>'+
      '<span>قيمة <b class="gold" style="font-size:15px" id="kpV">0</b></span></div>'+
      '<div style="display:flex;gap:8px;justify-content:center;margin-top:8px">'+
      '<div class="btn" id="kpGo" style="font-size:14px;padding:9px 20px">خلاص</div>'+
      '<div class="btn" id="kpR" style="font-size:14px;padding:9px 16px;white-space:nowrap;background:linear-gradient(180deg,#3b3163,#272043);border:1px solid rgba(255,255,255,.2);color:#fff">من الأول</div></div>'+
      '<div class="panel" id="kpM" style="font-size:12.5px;padding:8px;min-height:34px;display:flex;align-items:center;justify-content:center;margin-top:8px;text-align:center">اختار اللي ياخده معاك</div>';
    const go=$('#kpGo',el);if(go)go.onclick=()=>submit();
    const rs=$('#kpR',el);if(rs)rs.onclick=()=>{if(done||!cur)return;sel=cur.items.map(()=>false);msg='';tries=0;paint()};
    load();
    return true;
  };

  window.__kp=()=>({
    st:()=>({li,solved,done,sel:sel.slice(),w:totals().w,v:totals().v,cap:cur?cur.cap:0,best:cur?cur.best:0,pick:cur?cur.pick.slice():[],items:cur?cur.items.map(x=>({name:x.name,w:x.w,v:x.v})):[]}),
    toggle:i=>toggle(i),
    submit:()=>submit(),
    auto:()=>{if(!cur)return false;const p=cur.pick;sel=cur.items.map((_,i)=>p.indexOf(i)>=0);paint();return submit()},
    autoWrong:()=>{if(!cur)return false;const p=cur.pick;sel=cur.items.map((_,i)=>p.indexOf(i)<0);paint();return submit()},
    reset:()=>start(),
    solved:()=>solved,li:()=>li,nlev:()=>NLEV,over:()=>done,
    best:()=>best,prevBest:()=>prevBest,rec:()=>rec,verdict,recLine,shareLine,
    card:()=>{const c=$('#kpEnd',el);return !!c&&c.style.display!=='none'},
    cardText:()=>{const c=$('#kpEnd',el);return c?c.textContent:''},
    cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='kpEnd',
    hasShare:()=>!!$('#kpSh',el),
    share:()=>{const b=$('#kpSh',el);if(b){b.click();return true}return false},
    again:()=>{const b=$('#kpAg',el);if(b){b.click();return true}return false},
    hud:()=>({l:$('#kpL',el)?$('#kpL',el).textContent:'',s:$('#kpS',el)?$('#kpS',el).textContent:'',b:$('#kpB',el)?$('#kpB',el).textContent:'',w:$('#kpW',el)?$('#kpW',el).textContent:'',v:$('#kpV',el)?$('#kpV',el).textContent:''}),
    msg:()=>$('#kpM',el)?$('#kpM',el).textContent:'',
    msgShown:()=>{const m=$('#kpM',el);return !!m&&m.style.display!=='none'},
    itemEls:()=>$$('[data-i]',el).map(b=>b.dataset.i),
    submitBtn:()=>$('#kpGo',el),resetBtn:()=>$('#kpR',el)
  });

  start();
});
