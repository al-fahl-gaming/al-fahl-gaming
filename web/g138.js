/* ===== سلسلة الطرح ===== */
add('chain','سلسلة الطرح','➖','ألعاب ذكاء','ابدأ من رقم كبير واطرح نفس الرقم ورا بعض (مثلا ١٠٠ ناقص ٧ ناقص ٧...). اختار الناتج الصح من ٤ اختيارات قبل ما الوقت يخلص. كل إجابة أسرع بتاخد نقاط أكتر، وكل ٤ إجابات صح بيزيد الرقم اللي بتطرحه',el=>{
  const R=n=>Math.floor(Math.random()*n);
  const STEPS=[3,4,6,7,8,9,12,13,14];
  const SH=a=>{a=a.slice();for(var i=a.length-1;i>0;i--){var j=R(i+1);var t=a[i];a[i]=a[j];a[j]=t}return a};
  let gen=0;
  const start=()=>{
    gen++;const G=gen;
    let q=0,sc=0,right=0,wrong=0,streak=0,bestStreak=0,si=0,step=STEPS[0];
    let cur=100+R(100),trail=[],ms=8000,over=false,locked=true,frozen=false,t0=Date.now(),opts=[],lives=3;
    const rec=+(store.get('chbest',0)||0),oldC=+(store.get('chcombo',0)||0);
    const Q=s=>el.querySelector(s);
    el.innerHTML=`<div class="panel" id="chh" style="display:flex;gap:6px 10px;align-items:center;justify-content:space-between;flex-wrap:wrap;font-size:13px">
        <span id="chq">جولة 1</span><span id="chsc">نقاط 0</span><span id="chcb" style="display:none;color:#f0c040"></span><span id="chbs">أفضل 0</span></div>
      <div style="display:flex;gap:8px;align-items:center;justify-content:space-between;font-size:13px;margin:0 0 6px;padding:0 2px">
        <span id="chl" class="muted"></span><span id="cht" class="muted">الوقت 8</span></div>
      <div style="height:6px;background:rgba(255,255,255,.13);border-radius:99px;overflow:hidden;margin:0 0 10px"><div id="chb" style="height:100%;width:100%;background:#66bb6a;border-radius:99px;transition:width .1s"></div></div>
      <div class="panel" style="text-align:center">
        <div class="muted" style="font-size:13px">اطرح <b class="gold" id="chstep">3</b> كل مرة</div>
        <div class="big" id="chbig" style="font-size:44px"></div>
        <div class="muted" id="cheq" dir="ltr" style="font-size:17px;unicode-bidi:isolate"></div>
        <div class="muted" id="chtr" style="font-size:13px;min-height:18px"></div>
      </div>
      <div id="cho" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:8px"></div>
      <div id="chm" style="min-height:0"></div>`;
    const hud=()=>{
      const a=Q('#chq'),b=Q('#chsc'),c=Q('#chcb'),d=Q('#chbs'),l=Q('#chl');
      if(!a)return;
      a.textContent=over?'خلصت':('جولة '+q);
      b.textContent='نقاط '+sc;
      d.textContent='أفضل '+Math.max(rec,sc);
      if(streak>=2&&!over){c.style.display='';c.innerHTML='متتالي <span dir="ltr" style="unicode-bidi:isolate">×'+streak+'</span>'}
      else{c.style.display='none';c.textContent=''}
      if(l)l.innerHTML='أرواح <b class="bad">'+lives+'</b> '+[0,1,2].map(k=>'<b style="color:'+(k<lives?'#ef5350':'rgba(255,255,255,.2)')+'">●</b>').join('');
    };
    const nextQ=()=>{
      if(G!==gen||over)return;
      const ans=cur-step;
      let o=[ans];
      [step,1,-1,10,-10,2,-2,3,-3,5].sort(()=>Math.random()-.5).forEach(d=>{const v=ans+d;if(o.length<4&&o.indexOf(v)<0&&v>=0)o.push(v)});
      let k=1;while(o.length<4){const v=ans+k;if(o.indexOf(v)<0)o.push(v);k++}
      o=SH(o);opts=o;q++;ms=8000;locked=false;
      const bg=Q('#chbig'),eq=Q('#cheq'),tr=Q('#chtr'),st=Q('#chstep'),bar=Q('#chb'),tt=Q('#cht');
      if(bg)bg.textContent=cur;
      if(eq)eq.textContent=cur+' − '+step+' = ؟';
      if(tr)tr.textContent=trail.length?'آخر النتايج: '+trail.join('، '):'';
      if(st)st.textContent=step;
      if(bar){bar.style.width='100%';bar.style.background='#66bb6a'}
      if(tt)tt.textContent='الوقت 8';
      const ob=Q('#cho');
      if(ob){ob.innerHTML=o.map(v=>'<button class="btn chx" data-v="'+v+'" style="font-size:26px;padding:16px 0;background:#2a1b4d;color:#fff;border:2px solid #5b3fa0">'+v+'</button>').join('');
        Array.prototype.forEach.call(ob.querySelectorAll('.chx'),b=>listen(b,'click',()=>pick(+b.dataset.v)));}
      hud();
    };
    const advance=()=>{cur=cur-step;trail.push(cur);if(trail.length>3)trail.shift();if(cur-step<0){cur=100+R(100)+sc*3;trail=[]}};
    const pick=v=>{
      if(over||locked||G!==gen)return;
      locked=true;
      const ans=cur-step,ok=v===ans,secs=Math.max(0,Math.ceil(ms/1000));
      let gain=0;
      if(ok){
        gain=10+secs*2;sc+=gain;right++;streak++;if(streak>bestStreak)bestStreak=streak;beep(800,.05);
        let extra='';
        if(right%4===0&&si<STEPS.length-1){si++;step=STEPS[si];const stq=Q('#chstep');if(stq)stq.textContent=step;extra='<div class="muted" style="font-size:13px;margin-top:4px">صعّبناها: بقيت تطرح '+step+'</div>'}
        Q('#chm').innerHTML='<div class="panel" style="text-align:center"><b class="good">صح</b> <span dir="ltr" style="unicode-bidi:isolate">+'+gain+'</span>'+(secs>0?' <span class="muted" style="font-size:13px">ومكافأة سرعة</span>':'')+extra+'</div>';
      }else{
        wrong++;streak=0;lives--;beep(200,.1);
        Q('#chm').innerHTML='<div class="panel" style="text-align:center;border:2px solid #b03a3a"><div class="big bad">الصح '+ans+'</div><div class="muted" dir="ltr" style="font-size:16px;unicode-bidi:isolate">'+cur+' − '+step+' = '+ans+'</div></div>';
      }
      advance();hud();
      const wait=(ok&&right%4===0)?1300:900;
      later(wait,()=>{if(G!==gen)return;if(lives<=0){end()}else{Q('#chm').innerHTML='';nextQ()}});
    };
    const iv=setInterval(()=>{
      if(G!==gen||over||!el.isConnected){clearInterval(iv);return}
      if(locked||frozen)return;
      ms-=100;if(ms<0)ms=0;
      const bar=Q('#chb'),tt=Q('#cht');
      if(bar){bar.style.width=Math.round(ms/8000*100)+'%';bar.style.background=ms>4000?'#66bb6a':(ms>2000?'#f0c040':'#ef5350')}
      if(tt)tt.textContent='الوقت '+Math.ceil(ms/1000);
      if(ms<=0){
        locked=true;lives--;wrong++;streak=0;beep(200,.1);
        const ans=cur-step;
        Q('#chm').innerHTML='<div class="panel" style="text-align:center;border:2px solid #b03a3a"><div class="big bad">خلص الوقت</div><div class="muted" dir="ltr" style="font-size:16px;unicode-bidi:isolate">'+cur+' − '+step+' = '+ans+'</div></div>';
        advance();hud();
        later(900,()=>{if(G!==gen)return;if(lives<=0){end()}else{Q('#chm').innerHTML='';nextQ()}});
      }
    },100);
    onLeave(()=>clearInterval(iv));
    const end=()=>{
      if(over)return;over=true;
      if(sc>rec)store.set('chbest',sc);
      if(bestStreak>oldC)store.set('chcombo',bestStreak);
      const nr=sc>rec,secs=Math.max(1,Math.round((Date.now()-t0)/1000));
      const card=document.createElement('div');
      card.className='panel pop';card.id='chc';card.style.textAlign='center';
      card.innerHTML='<div class="big gold">خلصت</div>'+
        '<div class="big">نتيجتك '+sc+'</div>'+
        '<div class="muted" style="margin:5px 0">صح '+right+' · غلط '+wrong+'</div>'+
        '<div class="muted">أحسن متتالية '+bestStreak+'</div>'+
        '<div style="margin:7px 0">'+(nr?'<b class="good">رقم قياسي جديد</b>':'<span class="muted">أفضل نتيجة '+Math.max(rec,sc)+'</span>')+'</div>'+
        '<div class="muted" style="font-size:13px">الوقت '+secs+' ثانية</div>'+
        '<button class="btn" id="chnw" style="margin-top:11px">العب تاني</button>'+
        '<button class="btn alt" id="chsh" style="margin-top:8px">شارك نتيجتك</button>';
      el.insertBefore(card,el.firstChild);
      listen(Q('#chnw'),'click',start);
      listen(Q('#chsh'),'click',()=>shareResult('chain','جبت '+sc+' نقطة في «سلسلة الطرح»'));
      hud();
    };
    window.__chc={cur:()=>cur,step:()=>step,idx:()=>q,sc:()=>sc,right:()=>right,wrong:()=>wrong,streak:()=>streak,bestStreak:()=>bestStreak,best:()=>Math.max(rec,sc),lives:()=>lives,over:()=>over,ready:()=>!locked&&!over,opts:()=>opts.slice(),winAns:()=>cur-step,ms:()=>ms,left:()=>Math.ceil(ms/1000),bar:()=>{const b=Q('#chb');return b?b.style.width:''},barColor:()=>ms>4000?'green':(ms>2000?'gold':'red'),pick:pick,card:()=>!!Q('#chc'),cardText:()=>{const c=Q('#chc');return c?c.textContent:''},hudText:()=>{const h=Q('#chh');return h?h.textContent:''},trail:()=>trail.slice(),freeze:v=>{if(v!==undefined)frozen=!!v;return frozen}};
    nextQ();
  };
  start();
});
