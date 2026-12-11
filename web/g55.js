/* ===== مين الأكبر؟ ===== */
add('bigger','مين الأكبر؟','📏','ألعاب معلومات','قارن بين دولتين أو جبلين أو نهرين واختار الأكبر',el=>{
  const C=[
    {q:'مساحة',u:'ألف كم²',qs:'مين {} أكبر؟',kw:'مساحته',d:[['روسيا',17098],['كندا',9985],['أمريكا',9834],['الصين',9597],['البرازيل',8516],['أستراليا',7692],['الهند',3287],['الأرجنتين',2780],['السعودية',2150],['مصر',1002],['تركيا',784],['فرنسا',644],['اليابان',378],['ألمانيا',358],['إيطاليا',301],['بريطانيا',244],['الأردن',89],['الكويت',18],['لبنان',10]]},
    {q:'ارتفاع',u:'متر',qs:'مين {} أعلى؟',kw:'ارتفاعه',d:[['إيفرست',8849],['كي تو',8611],['كانغشينجونغا',8586],['أكونكاغوا',6961],['دينالي',6190],['كليمنجارو',5895],['إلبروس',5642],['مون بلان',4808],['فوجي',3776],['كاترين',2629],['بن نيفيس',1345]]},
    {q:'طول',u:'كم',qs:'مين {} أطول؟',kw:'طوله',d:[['نهر النيل',6650],['نهر الأمازون',6400],['نهر اليانغتسي',6300],['نهر المسيسيبي',6275],['نهر الكونغو',4700],['نهر النيجر',4200],['نهر الدانوب',2850],['نهر الفرات',2800],['نهر الراين',1230],['نهر السين',777],['نهر التايمز',346]]},
    {q:'عدد سكان',u:'مليون',qs:'مين {} أكتر؟',kw:'عدد سكانه',d:[['الهند',1440],['الصين',1410],['أمريكا',340],['إندونيسيا',280],['باكستان',245],['نيجيريا',225],['البرازيل',215],['مصر',107],['تركيا',86],['ألمانيا',84],['فرنسا',68],['بريطانيا',67],['إيطاليا',59],['السعودية',36],['الإمارات',10]]},
    {q:'مساحة بحيرة',u:'كم²',qs:'مين {} أكبر؟',kw:'مساحته',d:[['بحر قزوين',371000],['بحيرة سوبيريور',82100],['بحيرة فيكتوريا',68870],['بحيرة ميشيغان',58000],['بحيرة تنجانيقا',32900],['بحيرة بايكال',31722],['بحيرة الدب العظيم',31000]]}];
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  const N=15;
  let gen=0;
  const start=()=>{
    gen++;const G=gen;
    let i=0,score=0,combo=0,bestCombo=0,right=0,wrong=0,locked=false,holdAdv=false,t0=Date.now();
    const Q=[],miss=[],seen={};
    const rec=+(store.get('bgrec',0)||0), oldCombo=+(store.get('bgcombo',0)||0);
    for(let k=0;k<N;k++){
      const c=pick(C);let a,b,t=0,key='';
      do{a=pick(c.d);b=pick(c.d);t++;key=[c.q,a[0],b[0]].sort().join('|')}
      while(a===b||a[1]===b[1]||seen[key]||(t<25&&Math.abs(a[1]-b[1])/Math.max(a[1],b[1])<.08));
      seen[key]=1;
      Q.push({c,a,b,ans:a[1]>b[1]?a[0]:b[0]});
    }
    const over=()=>i>=N;
    const q1=s=>el.querySelector(s);
    el.innerHTML=`<div class="panel" id="bgxh" style="display:flex;gap:6px 10px;align-items:center;justify-content:space-between;flex-wrap:wrap;font-size:13px">
        <span id="bgxq">سؤال 1/15</span><span id="bgxsc">نقاط 0</span><span id="bgxcb" style="display:none;color:#f0c040"></span><span id="bgxbs">أفضل 0</span></div>
      <div style="height:6px;background:rgba(255,255,255,.13);border-radius:99px;overflow:hidden;margin:0 0 10px"><div id="bgxb" style="height:100%;width:0%;background:#f0c040;border-radius:99px;transition:width .25s"></div></div>
      <div id="bgxs"></div>`;
    const hud=()=>{
      const a=q1('#bgxq'),b=q1('#bgxsc'),c=q1('#bgxcb'),d=q1('#bgxbs'),bar=q1('#bgxb');
      if(!a)return;
      a.textContent=over()?'خلصت':('سؤال '+(i+1)+'/'+N);
      b.textContent='نقاط '+score;
      d.textContent='أفضل '+Math.max(rec,score);
      if(combo>=2&&!over()){c.style.display='';c.innerHTML='متتالي <span dir="ltr" style="unicode-bidi:isolate">×'+combo+'</span>'}else{c.style.display='none';c.textContent=''}
      if(bar)bar.style.width=Math.round(100*i/N)+'%';
    };
    const fmt=(o,u)=>`<span dir="ltr" style="unicode-bidi:isolate">${o[1].toLocaleString('en')} ${u}</span>`;
    const show=()=>{
      if(G!==gen)return;
      const st=q1('#bgxs');if(!st)return;
      if(over()){
        if(score>rec)store.set('bgrec',score);
        if(bestCombo>oldCombo)store.set('bgcombo',bestCombo);
        const nr=score>rec;
        const secs=Math.max(1,Math.round((Date.now()-t0)/1000));
        const list=miss.length?`<div class="panel" style="text-align:right"><div class="muted" style="margin-bottom:6px">راجع غلطاتك (${miss.length}):</div>${miss.map(m=>`<div style="font-size:13.5px;line-height:1.65;border-top:1px solid rgba(255,255,255,.12);padding:6px 0">${m.q}<br><b class="good">${m.ans}</b> ${fmt([0,m.av],m.u)} · اخترت <b class="bad">${m.wrong}</b></div>`).join('')}</div>`:'';
        st.innerHTML=`<div class="panel pop" id="bgxc" style="text-align:center">
            <div class="big gold">خلصت</div>
            <div class="big">نتيجتك ${score}/${N}</div>
            <div class="muted" style="margin:5px 0">صح ${right} · غلط ${wrong}</div>
            <div class="muted">أحسن متتالية ${bestCombo}</div>
            <div style="margin:7px 0">${nr?'<b class="good">رقم قياسي جديد</b>':`<span class="muted">أفضل نتيجة ${Math.max(rec,score)}/${N}</span>`}</div>
            <div class="muted" style="font-size:13px">الوقت ${secs} ثانية</div>
            <button class="btn" id="bgxnw" style="margin-top:11px">العب تاني</button>
            <button class="btn alt" id="bgxsh" style="margin-top:8px">شارك نتيجتك</button>
          </div>${list}`;
        hud();
        listen(q1('#bgxnw'),'click',start);
        listen(q1('#bgxsh'),'click',()=>shareResult('bigger','جبت '+score+'/'+N+' في «مين الأكبر؟»'));
        return;
      }
      const q=Q[i];locked=false;
      st.innerHTML=`<div class="panel" style="text-align:center;font-size:19px">${q.c.qs.replace('{}','<b class="gold">'+q.c.kw+'</b>')}</div>
        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">${[q.a,q.b].map(o=>`<button class="btn alt" data-a="${o[0]}">${o[0]}</button>`).join('')}</div>
        <div id="bgxi" class="panel" style="text-align:center;min-height:24px;font-size:13px"></div>`;
      $$('button[data-a]',st).forEach(b=>listen(b,'click',()=>{
        if(locked||over())return;locked=true;
        const ok=b.dataset.a===q.ans;
        if(ok){score++;right++;combo++;if(combo>bestCombo)bestCombo=combo;beep(820,.08);b.style.background='#2e7d32'}
        else{beep(200,.15);wrong++;combo=0;b.style.background='#c62828';
          $$('button[data-a]',st).forEach(x=>{if(x.dataset.a===q.ans)x.style.background='#2e7d32'});
          miss.push({q:q.c.qs.replace('{}',q.c.kw),ans:q.ans,av:Math.max(q.a[1],q.b[1]),u:q.c.u,wrong:b.dataset.a})}
        hud();
        const A=q.a[1]>q.b[1]?q.a:q.b,B=q.a[1]>q.b[1]?q.b:q.a;
        const inf=q1('#bgxi');
        if(inf)inf.innerHTML=`<span class="muted">الأكبر</span> <b class="good">${A[0]}</b> ${fmt(A,q.c.u)} · <span class="muted">${B[0]}</span> ${fmt(B,q.c.u)}`;
        later(1500,()=>{if(G!==gen||holdAdv)return;i++;show()});
      }));
      hud();
    };
    window.__bgx={idx:()=>i,sc:()=>score,combo:()=>combo,bestCombo:()=>bestCombo,right:()=>right,wrong:()=>wrong,over,card:()=>!!q1('#bgxc'),
      cardText:()=>{const c=q1('#bgxc');return c?c.textContent:''},bar:()=>{const b=q1('#bgxb');return b?b.style.width:''},
      hudText:()=>{const h=q1('#bgxh');return h?h.textContent:''},
      q:()=>{const q=Q[i];return q?{qt:q.c.qs.replace('{}',q.c.kw),u:q.c.u,a:q.a[0],b:q.b[0],av:q.a[1],bv:q.b[1],ans:q.ans}:null},
      best:()=>Math.max(rec,score),miss:()=>miss.slice(),locked:()=>locked,hold:v=>{holdAdv=!!v}};
    show();
  };
  start();
});
