add('speedcmp','مين أسرع؟','🐆','ألعاب معلومات','اختار الأسرع من اتنين — حيوانات أو مركبات أو مختلط، والأرقام التقريبية بتظهر بعد كل إجابة',el=>{
  const AN=[['الفهد',110],['الغزال',88],['الأسد',80],['الحصان',70],['النعامة',70],['الكنغر',65],['الجمل',65],['الحمار الوحشي',65],['النمر',60],['الذئب',60],['الأرنب',55],['الزرافة',55],['الدب',48],['القطة',48],['الكلب',45],['الفيل',40],['فرس النهر',30],['الإنسان',28],['النحلة',25],['الخنزير',17],['الدجاجة',15],['الفأر',13],['البطريق (سباحة)',10],['السلحفاة',0.3],['الحلزون',0.05],['الصقر (غوص)',320],['السمكة الشراعية',110],['الحمامة',80],['الدلفين',55],['القرش الأبيض',40],['الحوت الأزرق',30]];
  const VE=[['سكوتر كهربائي',25],['الدراجة الهوائية',25],['عربة الحنطور',15],['الموتوسيكل',80],['العربية',120],['الأوتوبيس',100],['الترام',50],['المترو',80],['القطار العادي',120],['القطار السريع',300],['الدرون',60],['الهليكوبتر',250],['الطيارة الشراعية',200],['الطيارة المدنية',900],['الطيارة العسكرية',2400],['القارب السريع',80],['اليخت',60],['السفينة',40],['الغواصة',60],['اللانش',45]];
  const CATS={an:'حيوانات',ve:'مركبات',mix:'مختلط'};
  let cat=store.get('spcat','an');if(!CATS[cat])cat='an';
  const N=10;
  let idx=0,score=0,streak=0,longest=0,over=false,A=null,B=null,answered=false,hold=false;
  const pool=()=>cat==='an'?AN:cat==='ve'?VE:AN.concat(VE);
  const best0=+(store.get('spbest_'+cat,0)||0);
  const plAns=n=>n===0?'ولا إجابة':n===1?'إجابة واحدة':n===2?'إجابتين':(n<=10?n+' إجابات':n+' إجابة');
  const fmt=v=>v<1?v.toFixed(2):(Math.round(v*10)/10);
  const draw=()=>{
    const names=[A,B];
    const rec=over&&score>best0;
    const bestNow=Math.max(best0,score);
    const card=over?`<div class="panel" id="spCard" style="text-align:center;border:1px solid ${rec?'#4dff8766':'#ffffff22'}"><div class="big ${rec?'good':''}">${rec?'رقم قياسي جديد!':'خلصت الجولة'}</div><div>جبت ${plAns(score)} صح من ${N}</div><div class="muted">أطول سلسلة: ${plAns(longest)}</div><div class="muted">أحسن نتيجة عندك: ${bestNow?bestNow+' من '+N:'—'}</div><div class="row" style="margin-top:9px"><button class="btn sm" id="spA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button><button class="btn sm" id="spSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button></div></div>`:'';
    el.innerHTML=card+`<div id="spBody"${over?' style="display:none"':''}>
    <div class="row">${['an','ve','mix'].map(k=>`<button class="tab ${cat===k?'on':''}" data-c="${k}">${CATS[k]}</button>`).join('')}</div>
    <div class="panel row" style="justify-content:space-around;font-size:13.5px"><span>سؤال <b>${Math.min(idx+1,N)}</b> من ${N}</span><span class="good">صح <b id="hsc">${score}</b></span><span class="gold">سلسلة <b id="hst">${streak}</b></span><span>الأفضل <b id="spBest">${bestNow||'—'}</b></span></div>
    <div class="panel" style="text-align:center">مين فيهم أسرع؟</div>
    <div id="op" style="display:grid;gap:10px">${names.map((c,i)=>`<button class="btn" data-i="${i}" ${over?'disabled':''} style="font-size:21px;padding:16px 8px;${over?'opacity:.45':''}">${c[0]}</button>`).join('')}</div>
    <div id="cmp"></div>
    <div class="panel" id="mg" style="text-align:center;display:none"></div>
    <p class="muted" style="text-align:center;font-size:12px;margin:0">الأرقام تقريبية بالكيلومتر في الساعة</p></div>`;
    $$('[data-c]',el).forEach(b=>b.onclick=()=>{cat=b.dataset.c;store.set('spcat',cat);openGame('speedcmp')});
    $$('#op button',el).forEach(b=>b.onclick=()=>pick(+b.dataset.i));
    if(over){
      const a=$('#spA');if(a)a.onclick=()=>openGame('speedcmp');
      const sh=$('#spSh');if(sh)sh.onclick=()=>shareResult('speedcmp','جبت '+plAns(score)+' صح من '+N+' في «مين أسرع؟» على الفحل جيمنج');
    }
  };
  const pair=()=>{
    const P=pool();let a,b,g=0;
    do{a=P[Math.floor(Math.random()*P.length)];b=P[Math.floor(Math.random()*P.length)];g++}
    while((a===b||Math.max(a[1],b[1])/Math.min(a[1],b[1])<1.3)&&g<300);
    if(Math.random()<0.5){const t=a;a=b;b=t}
    A=a;B=b;
  };
  const nextQ=()=>{
    if(over||hold)return;
    idx++;
    if(idx>=N){finish();return}
    answered=false;pair();draw();
  };
  const finish=()=>{
    over=true;
    const cur=+(store.get('spbest_'+cat,0)||0);
    if(score>cur)store.set('spbest_'+cat,score);
    draw();
  };
  const pick=i=>{
    if(over||answered)return false;
    answered=true;
    const c=[A,B][i],o=[A,B][1-i];
    const ok=c[1]>o[1];
    if(ok){score++;streak++;if(streak>longest)longest=streak;beep(700,.05)}
    else{streak=0;beep(150,.15)}
    const mx=Math.max(A[1],B[1]);
    const bar=(x)=>`<div style="display:flex;align-items:center;gap:8px;margin:6px 0"><span style="font-size:13px;min-width:118px;text-align:start">${x[0]}</span><div style="flex:1;height:12px;border-radius:6px;background:#ffffff1a;overflow:hidden"><div style="height:100%;width:${Math.max(3,Math.round(x[1]/mx*100))}%;background:${x===c?(ok?'#4dff87':'#ff8a8a'):'#8fb6ff'}"></div></div><span dir="ltr" style="font-size:12px;min-width:64px;text-align:end">${fmt(x[1])} كم/س</span></div>`;
    const cmp=$('#cmp');
    if(cmp)cmp.innerHTML='<div class="panel">'+bar(A)+bar(B)+'</div>';
    const mg=$('#mg');
    const fa=ok?c:o,sl=ok?o:c;
    if(mg){mg.style.display='';mg.innerHTML=(ok?'<b class="good">صح</b>':'<b class="bad">غلط</b>')+' — '+fa[0]+' أسرع<br><span style="font-size:14px;opacity:.85">'+fmt(fa[1])+' كم/س مقابل '+fmt(sl[1])+' كم/س</span>';}
    draw2();
    later(1300,()=>{if(alive())nextQ()});
    return true;
  };
  const draw2=()=>{
    const op=$('#op');
    if(op)$$('#op button',el).forEach((b,i)=>{b.disabled=true;b.style.opacity='.62';const c=[A,B][i];b.innerHTML=c[0]+' <span style="font-size:14px;opacity:.85">'+fmt(c[1])+' كم/س</span>'});
    const hs=$('#hsc');if(hs)hs.textContent=score;
    const ht=$('#hst');if(ht)ht.textContent=streak;
    const hb=$('#spBest');if(hb)hb.textContent=String(Math.max(best0,score));
  };
  pair();
  draw();
  window.__sp=()=>({cat:()=>cat,idx:()=>idx,score:()=>score,streak:()=>streak,longest:()=>longest,over:()=>over,answered:()=>answered,
    pair:()=>[A?{n:A[0],v:A[1]}:null,B?{n:B[0],v:B[1]}:null],pick,next:nextQ,finish,
    setPair:(a,b)=>{A=[a.n,a.v];B=[b.n,b.v];answered=false;draw()},
    setState:(o)=>{if(o&&typeof o.idx==='number')idx=o.idx;if(o&&typeof o.score==='number')score=o.score;if(o&&typeof o.longest==='number')longest=o.longest;draw()},
    setHold:(v)=>{hold=!!v},res:()=>{const r=$('#spCard');return r?r.innerText.trim():''},
    best:()=>+(store.get('spbest_'+cat,0)||0),msg:()=>{const m=$('#mg');return m?m.textContent.trim():''},
    finishNow:(n,l)=>{if(typeof n==='number')score=n;if(typeof l==='number')longest=l;if(!over)finish();else draw();return true},
    cardFirst:()=>{const c=$('#spCard');return !!c&&el.firstElementChild===c},
    counts:()=>({an:AN.length,ve:VE.length,mix:AN.length+VE.length})});
});
