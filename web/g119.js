/* ===== تحويل الوحدات ===== */
add('units','تحويل الوحدات','📏','ألعاب معلومات','حوّل بين الوحدات (متر وسم، كيلو وجرام، ساعة ودقيقة...). ١٢ سؤال، وكل غلطة بتاخد روح من ٣، وبعد كل إجابة بتشوف الخطوة',el=>{
  const U=[['متر','سم',100],['كيلومتر','متر',1000],['كيلوجرام','جرام',1000],['لتر','مللي',1000],['ساعة','دقيقة',60],['دقيقة','ثانية',60],['يوم','ساعة',24],['أسبوع','يوم',7],['سنة','شهر',12],['جنيه','قرش',100],['طن','كيلوجرام',1000],['سنتيمتر','ملي متر',10]];
  const R=n=>Math.floor(Math.random()*n);
  const plA=n=>n===0?'ولا إجابة':n===1?'إجابة واحدة':n===2?'إجابتين':(n<=10?n+' إجابات':n+' إجابة');
  const plQ=n=>n===0?'ولا سؤال':n===1?'سؤال واحد':n===2?'سؤالين':(n<=10?n+' أسئلة':n+' سؤال');
  const gen=q=>{
    const u=U[R(U.length)];
    const big=u[0],small=u[1],f=u[2];
    const xs=q<4?[1,2,3,4,5]:[1,2,3,4,5,6,8,10,12];
    const x=xs[R(xs.length)];
    if(q%2===0)return {from:x,fromU:big,to:x*f,toU:small,op:'×',f};
    return {from:x*f,fromU:small,to:x,toU:big,op:'÷',f};
  };
  const opts=c=>{const a=c.to,o=[a];
    [a*10,a/10,a*2,a/2,a+1,a-1,a+c.f,a-c.f,a+10].forEach(v=>{
      if(v>0&&Number.isFinite(v)&&Math.round(v*10)/10===v&&o.indexOf(v)<0&&o.length<4)o.push(v)});
    let k=1;while(o.length<4){if(o.indexOf(a+k)<0)o.push(a+k);k++}
    for(let i=o.length-1;i>0;i--){const j=R(i+1);const t=o[i];o[i]=o[j];o[j]=t}return o};
  const ladder=c=>`<div dir="rtl" style="display:flex;flex-direction:column;align-items:center;gap:1px;margin-top:4px">
    <div style="font-size:15px;color:#fff"><b class="gold">${c.from}</b> ${c.fromU}</div>
    <div style="display:flex;flex-direction:column;align-items:center;gap:1px;margin:2px 0">
      <div style="width:2px;height:7px;background:#69f0ae88"></div>
      <div dir="ltr" style="font-size:12px;font-weight:bold;color:#69f0ae">${c.op} ${c.f}</div>
      <div style="width:2px;height:7px;background:#69f0ae88"></div>
    </div>
    <div style="font-size:15px;color:#fff"><b class="gold">${c.to}</b> ${c.toU}</div>
  </div>`;
  let gen2=0;
  const start=()=>{
    const my=++gen2;
    const TOT=12,best0=+(store.get('unbest',0)||0);
    let q=0,sc=0,lives=3,over=false,cur=null,streak=0,bestStreak=0,frz=false;let liveBest=best0;
    let bestAcc=+(store.get('unacc',0)||0),bestStreakAll=+(store.get('unstreak',0)||0);
    el.innerHTML=`<div class="panel" id="ucCard" style="display:none;text-align:center;padding:12px;margin:0 0 8px"></div>
      <div id="ucBody"><div class="panel row" style="justify-content:space-around;padding:8px 6px"><span style="font-size:13px;color:#cfc6ff">صح <b class="good big" id="us">0</b></span><span style="font-size:13px;color:#cfc6ff">أرواح <b id="ul" style="display:inline-flex;gap:4px;vertical-align:middle"></b></span><span style="font-size:13px;color:#cfc6ff">الأفضل <b class="gold big" id="ub">${best0}</b></span></div>
      <p id="uq" style="text-align:center;margin:0 0 6px;font-size:13px;color:#cfc6ff">سؤال <b class="gold">1</b>/${TOT} · حوّل الوحدة</p>
      <div class="panel" id="ucard" style="text-align:center;padding:8px 6px"><div id="ut" style="font-size:20px;line-height:1.5;color:#fff"></div><div id="ux"></div></div>
      <div id="uo" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:8px"></div>
      <div class="panel" id="um" style="text-align:center;min-height:22px;padding:8px;margin-top:8px;font-size:14px">كبير لصغير × · صغير لكبير ÷</div>
      </div>`;
    const hearts=()=>{$('#ul',el).innerHTML=[0,1,2].map(i=>`<span style="width:12px;height:12px;border-radius:50%;display:inline-block;background:${i<lives?'#ef5350':'#ffffff22'};box-shadow:${i<lives?'0 0 8px #ef535088':'none'}"></span>`).join('')};
    const next=()=>{if(my!==gen2)return;
      cur=gen(q);cur.lock=false;cur.o=opts(cur);
      $('#uq').innerHTML=`سؤال <b class="gold">${q+1}</b>/${TOT} · حوّل الوحدة`;
      $('#ut').innerHTML=`${cur.from} ${cur.fromU} = كام ${cur.toU}؟`;
      $('#ux').innerHTML='';
      $('#um').textContent='كبير لصغير × · صغير لكبير ÷';
      $('#uo').innerHTML=cur.o.map((v,i)=>`<button class="uo" data-i="${i}" style="font-size:22px;font-weight:bold;padding:11px 4px;border-radius:12px;cursor:pointer;color:#fff;background:#2a1b4d;border:2px solid #5b3fa0">${v}</button>`).join('');
      $$('.uo',el).forEach(b=>b.onclick=()=>pick(+b.dataset.i))};
    const pick=i=>{if(over||!cur||cur.lock)return;cur.lock=true;
      const ok=cur.o[i]===cur.to;
      if(ok){sc++;streak++;if(streak>bestStreak)bestStreak=streak;beep(800,.08)}else{lives--;streak=0;beep(200,.12)}
      $('#us').textContent=sc;hearts();
      if(sc>liveBest){liveBest=sc;store.set('unbest',liveBest);const ubL=$('#ub',el);if(ubL)ubL.textContent=liveBest}
      $$('.uo',el).forEach(b=>{const v=cur.o[+b.dataset.i];
        if(v===cur.to){b.style.borderColor='#69f0ae';b.style.background='#1b3a2a';b.style.boxShadow='0 0 0 3px #69f0ae66'}
        else if(+b.dataset.i===i){b.style.borderColor='#ef5350';b.style.background='#3a1b1b';b.style.boxShadow='0 0 0 3px #ef535066'}
        else b.style.opacity='.5';
        b.disabled=true});
      $('#ux').innerHTML=ladder(cur);
      $('#um').innerHTML=ok?`<b class="good">صح</b>${streak>=3?` · متتالية ${streak}`:''}`:`<b class="bad">غلط</b> · الصح ${cur.to}`;
      q++;
      if(frz)return;
      if(lives<=0||q>=TOT)later(1500,end);else later(1500,next)};
    const end=()=>{if(my!==gen2)return;
      over=true;const rec=sc>best0,best=rec?sc:best0;
      if(rec){store.set('unbest',best);liveBest=best}
      const ubEl=$('#ub',el);if(ubEl)ubEl.textContent=best;
      if(rec&&sc>0){SFX.play('win');confetti()}
      const played=Math.max(1,q),pct=Math.round(sc*100/played);
      const accBest=Math.max(bestAcc,pct);
      if(pct>bestAcc){bestAcc=pct;store.set('unacc',pct)}
      if(bestStreak>bestStreakAll){bestStreakAll=bestStreak;store.set('unstreak',bestStreak)}
      const cardEl=$('#ucCard',el),bodyEl=$('#ucBody',el);
      if(cardEl){
        cardEl.innerHTML=`<div class="big ${rec?'good':'gold'}">${rec?'رقم قياسي جديد!':'خلصت الجولة'}</div>
          <div style="font-size:14.5px;margin-top:6px">جبت ${plA(sc)} صح من ${plQ(played)}</div>
          <div style="font-size:13.5px;margin-top:4px;color:#cfc6ff">دقة <b class="gold">${pct}٪</b></div>
          <div style="font-size:13px;margin-top:4px;color:#cfc6ff">أطول سلسلة في الجولة: <b class="gold">${plA(bestStreak)}</b></div>
          <div style="font-size:13px;margin-top:2px;color:#cfc6ff">أحسن نتيجة عندك: <b class="gold">${plA(best)} صح</b></div>
          <p class="muted" style="margin:6px 0 8px;font-size:12.5px">أحسن دقة عندك: <b class="gold">${accBest}٪</b> · ${lives<=0?'خلصت الأرواح':'كمّلت الأسئلة'}</p>
          <div class="row" style="gap:8px"><button class="btn" id="ucA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button><button class="btn alt" id="ucSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button></div>`;
        cardEl.style.display='block';
      }
      if(bodyEl)bodyEl.style.display='none';
      const n=$('#ucA',el);if(n)n.onclick=start;
      const sh=$('#ucSh',el);if(sh)sh.onclick=()=>shareResult('units','جاوبت '+sc+' من '+played+' في «تحويل الوحدات» على الفحل جيمنج')};
    hearts();
    window.__uc=()=>({cur:()=>cur,pick,sc:()=>sc,lives:()=>lives,gen,opts,U,
      streak:()=>streak,bestStreak:()=>bestStreak,over:()=>over,best:()=>+(store.get('unbest',0)||0),restart:start,freeze:v=>{frz=v!==false},
      hud:()=>({s:$('#us',el).textContent,b:$('#ub',el).textContent,hearts:$('#ul',el).children.length}),
      msg:()=>$('#um',el).textContent,ladder:()=>$('#ux',el).textContent,
      gridRect:()=>{const g=$('#uo',el);const r=g.getBoundingClientRect();return{top:Math.round(r.top),bottom:Math.round(r.bottom)}},
      msgRect:()=>{const m=$('#um',el);const r=m.getBoundingClientRect();return{top:Math.round(r.top),bottom:Math.round(r.bottom)}}});
    window.__ucn={st:()=>({q,sc,lives,over,streak,bestStreak,best:+(store.get('unbest',0)||0),bestAcc,card:!!$('#ucCard',el)&&$('#ucCard',el).style.display!=='none',share:!!$('#ucSh',el),fromU:cur?cur.fromU:'',toU:cur?cur.toU:'',from:cur?cur.from:null,to:cur?cur.to:null,opts:cur?cur.o.slice():[],locked:cur?!!cur.lock:false,msg:$('#um',el).textContent,ladder:$('#ux',el).textContent}),
      pick:i=>pick(i),
      adv:()=>{if(over)return;if(lives<=0||q>=TOT){end();return}next()},
      hold:()=>{frz=true},
      go:()=>{frz=false},
      rightIdx:()=>{if(!cur)return -1;return cur.o.indexOf(cur.to)},
      wrongIdx:()=>{if(!cur)return -1;for(let i=0;i<cur.o.length;i++)if(cur.o[i]!==cur.to)return i;return -1},
      card:()=>{const c=$('#ucCard',el);return !!c&&c.style.display!=='none'},
      cardFirst:()=>{const c=$('#ucCard',el);return !!c&&el.firstElementChild===c},
      bodyDisp:()=>{const b=$('#ucBody',el);return b?b.style.display:''},
      cardText:()=>{const c=$('#ucCard',el);return c&&c.style.display!=='none'?c.innerText:''},
      endNow:o=>{o=o||{};if(typeof o.score==='number')sc=o.score;if(typeof o.played==='number')q=Math.max(q,o.played);if(typeof o.streak==='number'&&o.streak>bestStreak)bestStreak=o.streak;if(o.lives===0)lives=0;end()}};
    next();
  };
  start();
});
