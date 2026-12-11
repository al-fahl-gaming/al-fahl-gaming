/* ===== معلومات الأشكال ===== */
add('shapes','معلومات الأشكال','🔺','ألعاب معلومات','أسئلة سريعة عن الأشكال الهندسية: عدد الأضلاع والزوايا وغيرها، وكل إجابة بتشرح لك ليه. ١٠ أسئلة عشوائية من ٣٠',el=>{
  const R=n=>Math.floor(Math.random()*n);
  const Q=[
    ['كام ضلع في المثلث؟',3,[4,5,6],'المثلث 3 أضلاع و3 زوايا.'],
    ['كام ضلع في المربع؟',4,[3,5,6],'المربع 4 أضلاع متساوية و4 زوايا قائمة.'],
    ['كام ضلع في الخماسي؟',5,[4,6,7],'الخماسي 5 أضلاع.'],
    ['كام ضلع في السداسي؟',6,[5,7,8],'السداسي 6 أضلاع، زي خلية النحل.'],
    ['كام ضلع في المثمن؟',8,[6,7,10],'المثمن 8 أضلاع، زي علامة الوقوف.'],
    ['كام ضلع في الشكل العشاري؟',10,[8,9,12],'العشاري 10 أضلاع.'],
    ['كام ضلع في الشكل السباعي؟',7,[6,8,9],'السباعي 7 أضلاع.'],
    ['كام ضلع في الشكل التساعي؟',9,[8,10,7],'التساعي 9 أضلاع.'],
    ['مجموع زوايا المثلث بالدرجات؟',180,[90,270,360],'مجموع زوايا أي مثلث 180 درجة.'],
    ['مجموع زوايا المربع بالدرجات؟',360,[180,270,720],'المربع شكل رباعي، ومجموع زواياه 360 درجة.'],
    ['مجموع زوايا الشكل الخماسي بالدرجات؟',540,[360,720,450],'الخماسي = 3 مثلثات × 180 = 540 درجة.'],
    ['مجموع زوايا الشكل السداسي بالدرجات؟',720,[540,360,900],'السداسي = 4 مثلثات × 180 = 720 درجة.'],
    ['قياس الزاوية القائمة بالدرجات؟',90,[45,180,60],'القائمة 90 درجة، زي ركن الكتاب.'],
    ['قياس الزاوية المستقيمة بالدرجات؟',180,[90,360,120],'المستقيمة 180 درجة، يعني نص دايرة.'],
    ['كام درجة في الدايرة الكاملة؟',360,[180,90,270],'الدايرة الكاملة 360 درجة.'],
    ['كام رأس في المكعب؟',8,[6,12,4],'المكعب 8 رؤوس.'],
    ['كام وجه في المكعب؟',6,[8,12,4],'المكعب 6 أوجه مربعة.'],
    ['كام حرف في المكعب؟',12,[6,8,16],'المكعب 12 حرف.'],
    ['كام وجه في الهرم الرباعي؟',5,[4,6,8],'الهرم الرباعي 5 أوجه: 4 مثلثات وقاعدة مربعة.'],
    ['كام رأس في الهرم الرباعي؟',5,[4,6,8],'الهرم الرباعي 5 رؤوس: 4 في القاعدة والقمة.'],
    ['كام محور تماثل في المربع؟',4,[2,1,8],'المربع 4 محاور: 2 في النص و2 على الأقطار.'],
    ['كام محور تماثل في المستطيل (غير المربع)؟',2,[1,4,0],'المستطيل 2 محاور بس، مش زي المربع.'],
    ['كام محور تماثل في المثلث متساوي الأضلاع؟',3,[1,2,6],'المثلث المتساوي الأضلاع 3 محاور.'],
    ['كام ضلع متساوي في المعين؟',4,[2,3,0],'المعين 4 أضلاع متساوية.'],
    ['كام زاوية قائمة في المستطيل؟',4,[2,0,1],'المستطيل فيه 4 زوايا قائمة.'],
    ['كام زاوية قائمة في المثلث القائم؟',1,[2,3,0],'المثلث القائم فيه زاوية قائمة واحدة.'],
    ['كام وجه في متوازي المستطيلات؟',6,[4,8,12],'متوازي المستطيلات 6 أوجه مستطيلة.'],
    ['كام سطح في الأسطوانة؟',3,[2,4,1],'الأسطوانة سطحين دايرين وسطح جانبي ملتف.'],
    ['كام بُعد في الشكل المسطح زي المربع؟',2,[1,3,4],'المربع مسطح، عنده بُعدين: طول وعرض.'],
    ['كام بُعد في المكعب؟',3,[2,4,1],'المكعب مجسم، عنده 3 أبعاد: طول وعرض وارتفاع.']
  ];
  const TOT=10;
  let gen=0;
  const start=()=>{
    gen++;const G=gen;
    let q=0,sc=0,right=0,wrong=0,streak=0,bestStreak=0,lives=3,over=false,cur=null,t0=Date.now(),held=false;
    const rec=+(store.get('shbest',0)||0),oldC=+(store.get('shcombo',0)||0);
    const order=Q.map((_,i)=>i).sort(()=>Math.random()-.5).slice(0,TOT);
    const Qs=s=>el.querySelector(s);
    el.innerHTML=`<div class="panel" id="shh" style="display:flex;gap:6px 10px;align-items:center;justify-content:space-between;flex-wrap:wrap;font-size:13px">
        <span id="shq">سؤال 1/10</span><span id="shsc">صح 0</span><span id="shcb" style="display:none;color:#f0c040"></span><span id="shbs">أفضل 0</span></div>
      <div style="display:flex;gap:8px;align-items:center;justify-content:space-between;font-size:13px;margin:0 0 6px;padding:0 2px">
        <span id="shl" class="muted"></span><span id="shw" class="muted">غلط 0</span></div>
      <div style="height:6px;background:rgba(255,255,255,.13);border-radius:99px;overflow:hidden;margin:0 0 10px"><div id="shb" style="height:100%;width:0%;background:#f0c040;border-radius:99px;transition:width .25s"></div></div>
      <div class="panel" style="text-align:center"><div class="big gold" id="sht" style="font-size:22px"></div></div>
      <div id="sho" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px"></div>
      <div class="panel" id="shm" style="text-align:center;min-height:22px;display:none"></div>`;
    const hud=()=>{
      const a=Qs('#shq'),b=Qs('#shsc'),c=Qs('#shcb'),d=Qs('#shbs'),l=Qs('#shl'),w=Qs('#shw'),bar=Qs('#shb');
      if(!a)return;
      a.textContent=over?'خلصت':('سؤال '+Math.min(q+1,TOT)+'/'+TOT);
      b.textContent='صح '+sc;
      d.textContent='أفضل '+Math.max(rec,sc);
      if(w)w.textContent='غلط '+wrong;
      if(streak>=2&&!over){c.style.display='';c.innerHTML='متتالي <span dir="ltr" style="unicode-bidi:isolate">×'+streak+'</span>'}
      else{c.style.display='none';c.textContent=''}
      if(l)l.innerHTML='أرواح <b class="bad">'+lives+'</b> '+[0,1,2].map(k=>'<b style="color:'+(k<lives?'#ef5350':'rgba(255,255,255,.2)')+'">●</b>').join('');
      if(bar)bar.style.width=Math.round(100*Math.min(q,TOT)/TOT)+'%';
    };
    const next=()=>{
      if(G!==gen||over)return;
      const d=Q[order[q]];
      cur={ans:d[1],o:[d[1],...d[2]].sort(()=>Math.random()-.5),note:d[3],lock:false};
      const t=Qs('#sht'),o=Qs('#sho'),m=Qs('#shm');
      if(t)t.textContent=d[0];
      if(m){m.innerHTML='';m.style.display='none'}
      if(o){o.innerHTML=cur.o.map(v=>'<button class="btn shx" data-v="'+v+'" style="font-size:24px;padding:14px 0;background:#2a1b4d;color:#fff;border:2px solid #5b3fa0">'+v+'</button>').join('');
        Array.prototype.forEach.call(o.querySelectorAll('.shx'),b=>listen(b,'click',()=>pick(+b.dataset.v)));}
      hud();
    };
    const pick=v=>{
      if(over||!cur||cur.lock)return;cur.lock=true;
      const ok=v===cur.ans;
      if(ok){sc++;right++;streak++;if(streak>bestStreak)bestStreak=streak}else{wrong++;lives--;streak=0}
      beep(ok?800:200,.08);
      q++;hud();
      const m=Qs('#shm');
      if(m){m.style.display='';m.innerHTML='<div>'+(ok?'<b class="good">صح</b>':'<b class="bad">غلط</b> · الصح '+cur.ans)+'</div><div class="muted" style="font-size:13px;line-height:1.7">'+cur.note+'</div>'}
      if(held)return;
      if(lives<=0||q>=TOT)later(1600,()=>{if(G===gen)end()});
      else later(1600,()=>{if(G===gen)next()});
    };
    const end=()=>{
      if(over)return;over=true;
      if(sc>rec)store.set('shbest',sc);
      if(bestStreak>oldC)store.set('shcombo',bestStreak);
      const nr=sc>rec,secs=Math.max(1,Math.round((Date.now()-t0)/1000));
      const card=document.createElement('div');
      card.className='panel pop';card.id='shcard';card.style.textAlign='center';
      card.innerHTML='<div class="big gold">خلصت</div>'+
        '<div class="big">نتيجتك '+sc+'/'+TOT+'</div>'+
        '<div class="muted" style="margin:5px 0">صح '+right+' · غلط '+wrong+'</div>'+
        '<div class="muted">أحسن متتالية '+bestStreak+'</div>'+
        '<div style="margin:7px 0">'+(nr?'<b class="good">رقم قياسي جديد</b>':'<span class="muted">أفضل نتيجة '+Math.max(rec,sc)+'/'+TOT+'</span>')+'</div>'+
        '<div class="muted" style="font-size:13px">الوقت '+secs+' ثانية</div>'+
        '<button class="btn" id="shnw" style="margin-top:11px">العب تاني</button>'+
        '<button class="btn alt" id="shsh" style="margin-top:8px">شارك نتيجتك</button>';
      el.insertBefore(card,el.firstChild);
      listen(Qs('#shnw'),'click',start);
      listen(Qs('#shsh'),'click',()=>shareResult('shapes','جبت '+sc+'/'+TOT+' في «معلومات الأشكال»'));
      hud();
    };
    window.__shx={q:()=>q,sc:()=>sc,right:()=>right,wrong:()=>wrong,streak:()=>streak,bestStreak:()=>bestStreak,best:()=>Math.max(rec,sc),lives:()=>lives,over:()=>over,
      ready:()=>!!cur&&!cur.lock&&!over,opts:()=>cur?cur.o.slice():[],winAns:()=>cur?cur.ans:null,note:()=>cur?cur.note:'',
      pick:v=>{const bs=el.querySelectorAll('.shx');for(let i=0;i<bs.length;i++){if(+bs[i].dataset.v===v){bs[i].click();return true}}return false},
      msg:()=>{const m=Qs('#shm');return m?m.textContent:''},hudText:()=>{const h=Qs('#shh');return h?h.textContent:''},bar:()=>{const b=Qs('#shb');return b?b.style.width:''},
      hold:v=>{if(v!==undefined)held=!!v;return held},
      card:()=>!!Qs('#shcard'),cardText:()=>{const c=Qs('#shcard');return c?c.textContent:''}};
    next();
  };
  start();
});
