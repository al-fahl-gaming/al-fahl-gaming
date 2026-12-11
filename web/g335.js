/* ===== وازن المعادلة ===== */
add('balanceeq','وازن المعادلة','⚗️','ألعاب ذكاء','معادلات كيمياء ناقصة الأرقام — دوس على الرقم اللي قبل كل مادة وزوّده لحد ما عدد الذرات يبقى زي بعضه في الناحيتين. ٨ معادلات في الجولة، واللعبة بتوريك عدّاد الذرات لحظة بلحظة',el=>{
  const SUBS={'0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉'};
  const sub=s=>s.replace(/[0-9]/g,d=>SUBS[d]);
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const parse=f=>{const m={};let i=0;while(i<f.length){let e=f[i];i++;while(i<f.length&&f[i]>='a'&&f[i]<='z'){e+=f[i];i++}let n='';while(i<f.length&&f[i]>='0'&&f[i]<='9'){n+=f[i];i++}m[e]=(m[e]||0)+(n?+n:1)}return m};

  const POOL=[
    {l:['H2','O2'],r:['H2O'],n:'الميّة'},
    {l:['N2','H2'],r:['NH3'],n:'النشادر'},
    {l:['CH4','O2'],r:['CO2','H2O'],n:'احتراق الميثان'},
    {l:['Fe','O2'],r:['Fe2O3'],n:'صدأ الحديد'},
    {l:['Na','Cl2'],r:['NaCl'],n:'ملح الطعام'},
    {l:['Mg','O2'],r:['MgO'],n:'أكسيد الماغنسيوم'},
    {l:['H2','Cl2'],r:['HCl'],n:'حمض الهيدروكلوريك'},
    {l:['Zn','HCl'],r:['ZnCl2','H2'],n:'الزنك في الحمض'},
    {l:['Al','O2'],r:['Al2O3'],n:'أكسيد الألومنيوم'},
    {l:['C3H8','O2'],r:['CO2','H2O'],n:'احتراق البروبان'},
    {l:['P4','O2'],r:['P4O10'],n:'أكسيد الفسفور'},
    {l:['K','Cl2'],r:['KCl'],n:'كلوريد البوتاسيوم'},
    {l:['H2','Br2'],r:['HBr'],n:'حمض الهيدروبروميك'},
    {l:['Fe','Cl2'],r:['FeCl3'],n:'كلوريد الحديد'},
    {l:['N2','O2'],r:['NO'],n:'أكسيد النيتريك'},
    {l:['SO2','O2'],r:['SO3'],n:'أكسيد الكبريت'},
    {l:['Ca','O2'],r:['CaO'],n:'أكسيد الكالسيوم'},
    {l:['Li','O2'],r:['Li2O'],n:'أكسيد الليثيوم'},
    {l:['Cu','O2'],r:['CuO'],n:'أكسيد النحاس'},
    {l:['C2H6','O2'],r:['CO2','H2O'],n:'احتراق الإيثان'},
    {l:['Fe2O3','C'],r:['Fe','CO2'],n:'اختزال الحديد'},
    {l:['NH3','O2'],r:['NO','H2O'],n:'أكسدة النشادر'},
    {l:['Al','HCl'],r:['AlCl3','H2'],n:'الألومنيوم في الحمض'},
    {l:['Zn','O2'],r:['ZnO'],n:'أكسيد الزنك'}
  ];

  const elemsOf=eq=>{const s=[];eq.l.concat(eq.r).forEach(f=>Object.keys(parse(f)).forEach(e=>{if(s.indexOf(e)<0)s.push(e)}));return s};
  const counts=(eq,co)=>{const L={},R={};eq.l.forEach((f,i)=>{const p=parse(f);for(const e in p)L[e]=(L[e]||0)+p[e]*co[i]});eq.r.forEach((f,i)=>{const p=parse(f);for(const e in p)R[e]=(R[e]||0)+p[e]*co[i+eq.l.length]});return {L,R}};
  const isBal=(eq,co)=>{const {L,R}=counts(eq,co);return elemsOf(eq).every(e=>L[e]===R[e])};
  const solve=eq=>{
    const n=eq.l.length+eq.r.length,co=new Array(n).fill(1);
    let best=null,bs=1e9;
    const rec=i=>{
      if(i===n){
        if(co.some(c=>c!==1)&&isBal(eq,co)){const s=co.reduce((a,b)=>a+b,0);if(s<bs){bs=s;best=co.slice()}}
        return;
      }
      for(let c=1;c<=9;c++){co[i]=c;rec(i+1)}
    };
    rec(0);
    return best;
  };

  const ROUND=8;
  const plEq=n=>n===0?'ولا معادلة':n===1?'معادلة واحدة':n===2?'معادلتين':n<=10?n+' معادلات':n+' معادلة';
  let PUZ=[],SOL=[],idx=0,co=[],phase='play',score=0,msg='',best=0,tries=0,skips=0,cardInfo=null;
  best=store.get('beqBest',0)||0;

  const build=()=>{
    const ok=POOL.map(eq=>{const s=solve(eq);return s?{eq,s}:null}).filter(Boolean);
    const picked=shuffle(ok).slice(0,ROUND);
    PUZ=picked.map(o=>o.eq);SOL=picked.map(o=>o.s);
    idx=0;score=0;tries=0;skips=0;cardInfo=null;phase='play';
    co=new Array(PUZ[0].l.length+PUZ[0].r.length).fill(1);
    msg='دوس على الرقم وزوّده لحد ما الذرات تتساوى';
    return true;
  };

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;padding:8px 6px">
      <span style="white-space:nowrap">معادلة <b class="gold" style="font-size:17px"><span id="bqI">١</span>/٨</b></span>
      <span style="white-space:nowrap">حلّيت <b style="font-size:17px" id="bqS">٠</b></span>
      <span style="white-space:nowrap">أحسن <b style="font-size:17px" id="bqB">—</b></span></div>
    <div class="panel" id="bqEq" dir="ltr" style="font-size:20px;font-weight:800;padding:14px 8px;display:flex;flex-wrap:wrap;gap:4px 6px;justify-content:center;align-items:center;line-height:1.9"></div>
    <div class="panel" id="bqAt" dir="ltr" style="padding:10px 12px;font-size:14px"></div>
    <div class="panel" id="bqM" style="font-size:14.5px;padding:10px;min-height:20px">—</div>
    <div class="row" style="gap:8px;margin-top:2px">
      <button class="btn alt" id="bqK" style="flex:1;width:auto;margin:0;font-size:16px;padding:12px">تحقق</button>
      <button class="btn alt" id="bqX" style="flex:1;width:auto;margin:0;font-size:16px;padding:12px">تخطي</button></div>`;

  const eqHTML=()=>{
    const eq=PUZ[idx];
    const sp=(f,i)=>`<span style="display:inline-flex;align-items:center;gap:3px"><button class="bqC" data-i="${i}" style="border:2px solid #ffd54a66;background:#ffffff12;color:#ffd54a;border-radius:9px;min-width:34px;height:34px;font-size:17px;font-weight:800;padding:0 4px">${ar(co[i])}</button><span>${sub(f)}</span></span>`;
    let h='';
    eq.l.forEach((f,i)=>{h+=sp(f,i);if(i<eq.l.length-1)h+='<span style="color:#9aa6d8">+</span>'});
    h+='<span style="color:#69f0ae;font-size:22px">→</span>';
    eq.r.forEach((f,i)=>{h+=sp(f,i+eq.l.length);if(i<eq.r.length-1)h+='<span style="color:#9aa6d8">+</span>'});
    return h;
  };

  const atHTML=()=>{
    const eq=PUZ[idx],{L,R}=counts(eq,co);
    const head=`<div style="font-size:12px;color:#9aa6d8;text-align:center;padding-bottom:4px">الذرات: قبل السهم = بعده</div>`;
    return head+elemsOf(eq).map(e=>{
      const a=L[e]||0,b=R[e]||0,ok=a===b;
      return `<div dir="ltr" style="display:flex;justify-content:space-between;align-items:center;padding:5px 4px;border-bottom:1px solid #ffffff12">
        <span style="font-weight:800;color:#cfd8ff;min-width:40px">${e}</span>
        <span style="display:inline-flex;align-items:center;gap:8px;font-variant-numeric:tabular-nums;font-size:16px">
          <b style="color:#b9c6ff">${ar(a)}</b><span style="color:#6b78a8">=</span><b style="color:#b9c6ff">${ar(b)}</b>
          <span style="color:${ok?'#69f0ae':'#ff8a80'};font-weight:800">${ok?'✓':'✗'}</span></span></div>`;
    }).join('');
  };

  const paint=()=>{
    $('#bqI').textContent=ar(idx+1);
    $('#bqS').textContent=ar(score);
    $('#bqB').textContent=best?ar(best):'—';
    $('#bqEq').innerHTML=eqHTML();
    $('#bqAt').innerHTML=atHTML();
    $('#bqM').textContent=msg||'—';
    $$('#bqEq .bqC').forEach(b=>b.onclick=()=>bump(+b.dataset.i));
  };

  const bump=i=>{
    if(phase!=='play')return false;
    co[i]=co[i]>=9?1:co[i]+1;
    beep(500+co[i]*40,.04,'triangle',.04);
    msg='';paint();return true;
  };

  const check=()=>{
    if(phase!=='play')return false;
    const eq=PUZ[idx];
    if(isBal(eq,co)){
      score++;phase='solved';
      msg='صح! المعادلة متوازنة';
      beep(880,.1);buzz(25);confetti();
      paint();
      later(650,()=>{if(phase==='solved')next()});
      return true;
    }
    tries++;
    const {L,R}=counts(eq,co);
    const bad=elemsOf(eq).filter(e=>L[e]!==R[e]);
    msg='لسه مش متوازنة — راجع ' + bad.slice(0,3).join(' و');
    beep(200,.12,'sawtooth',.07);
    paint();return false;
  };

  const next=()=>{
    if(phase!=='solved'&&phase!=='skip')return false;
    if(idx+1>=PUZ.length){
      phase='end';
      const prev=best;
      if(score>best){best=score;store.set('beqBest',best)}
      $('#bqEq').innerHTML='';$('#bqEq').style.display='none';
      $('#bqAt').innerHTML='';$('#bqAt').style.display='none';
      $('#bqK').style.display='none';$('#bqX').style.display='none';
      $('#bqI').textContent=ar(PUZ.length);
      $('#bqS').textContent=ar(score);
      $('#bqB').textContent=best?ar(best):'—';
      $('#bqM').textContent='النتيجة فوق — «العب تاني» تبدأ جولة جديدة';
      showCard(score>=PUZ.length,score>prev);
      return true;
    }
    idx++;phase='play';tries=0;
    co=new Array(PUZ[idx].l.length+PUZ[idx].r.length).fill(1);
    msg='';
    paint();
    return true;
  };

  const showCard=(all,rec)=>{
    const o=$('#bqCard',el);if(o)o.remove();
    const t=all?'كلهم صح!':(rec?'رقم قياسي جديد!':'خلصت الجولة');
    const tcol=all?'#ffd54a':(rec?'#69f0ae':'#ffd54a');
    const l1='وازنت '+plEq(score)+' من '+PUZ.length;
    const l2=skips===0?'مفيش ولا معادلة اتخطت':'تخطيت '+plEq(skips);
    const l3='أحسن نتيجة عندك: '+plEq(best)+' من '+PUZ.length;
    cardInfo={t:t,l1:l1,l2:l2,l3:l3,s:l1+' · '+l2+' · '+l3};
    const d=document.createElement('div');
    d.id='bqCard';d.className='panel';
    d.style.cssText='margin:0 0 8px;text-align:center;padding:12px 8px';
    d.innerHTML='<div style="font-size:20px;font-weight:800;color:'+tcol+'">'+t+'</div>'
      +'<div style="font-size:15px;margin-top:6px">'+l1+'</div>'
      +'<div style="font-size:13.5px;margin-top:3px">'+l2+'</div>'
      +'<div style="font-size:12.5px;color:#bda9ff;margin-top:3px">'+l3+'</div>'
      +'<div style="display:flex;gap:8px;margin-top:12px">'
      +'<button class="btn" id="bqA2" style="flex:1 1 0;white-space:nowrap;font-size:15px;padding:11px">العب تاني</button>'
      +'<button class="btn alt" id="bqSh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:11px">شارك نتيجتك</button>'
      +'</div>';
    el.insertBefore(d,el.firstChild);
    const a=$('#bqA2',el);if(a)a.onclick=()=>start();
    const sh=$('#bqSh',el);if(sh)sh.onclick=()=>shareResult('balanceeq','وازن المعادلة · '+cardInfo.s);
  };

  const start=()=>{const oc=$('#bqCard',el);if(oc)oc.remove();$('#bqEq').style.display='';$('#bqAt').style.display='';build();paint();$('#bqK').style.display='';$('#bqX').style.display='';return true};

  $('#bqK').onclick=()=>check();
  $('#bqX').onclick=()=>{if(phase==='play'){skips++;msg='تخطيناها';phase='skip';paint();later(650,()=>{if(phase==='skip')next()})}};

  el.__bq={
    st:()=>({idx,score,phase,co:co.slice(),msg,tries,best,eq:{l:PUZ[idx]?PUZ[idx].l.slice():[],r:PUZ[idx]?PUZ[idx].r.slice():[]},bal:PUZ[idx]?isBal(PUZ[idx],co):false,counts:PUZ[idx]?counts(PUZ[idx],co):null}),
    bump:i=>bump(i),
    set:(i,v)=>{co[i]=v;paint();return true},
    check:()=>check(),
    next:()=>next(),
    newG:()=>start(),
    sol:()=>SOL[idx]?SOL[idx].slice():null,
    sols:()=>SOL.map(s=>s.slice()),
    pool:()=>POOL.length,
    solvable:()=>POOL.every(eq=>!!solve(eq)),
    card:()=>{const c=$('#bqCard',el);return c?c.textContent:''},
    info:()=>cardInfo,
    skips:()=>skips,
    best:()=>best
  };
  window.__be=el.__bq;

  start();
});
