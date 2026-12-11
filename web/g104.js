add('opsign','العلامة الناقصة','➕','ألعاب ذكاء','دقيقة واحدة: اختار العلامة الصح بأسرع ما تقدر، والسلسلة بتزوّد نقطك',el=>{
  const TIERS=[
    {k:'easy',t:'سهل',ops:['+','-'],max:20,note:'جمع وطرح لأرقام صغيرة'},
    {k:'mid',t:'عادي',ops:['+','-','×'],max:12,note:'جمع وطرح وضرب'},
    {k:'hard',t:'صعب',ops:['+','-','×','÷'],max:20,note:'كل العلامات مع قسمة'}
  ];
  let tier=store.get('optier','mid');if(!TIERS.some(x=>x.k===tier))tier='mid';
  const bestOf=k=>store.get('opbest_'+k,0)||0;
  let best=bestOf(tier),bestInit=best;
  const TOTAL=60;
  let left=TOTAL,phase='run',score=0,streak=0,correct=0,wrong=0,flash='',reveal=false,pickS='',lock=false,lastLine='';
  let eq={a:0,b:0,c:0,op:'+'};
  const signs=['+','-','×','÷'];
  const rnd=(n)=>1+Math.floor(Math.random()*n);
  const plPts=n=>n===0?'ولا نقطة':n===1?'نقطة واحدة':n===2?'نقطتين':(n<=10?n+' نقاط':n+' نقطة');
  const mkEq=()=>{
    const T=TIERS.find(x=>x.k===tier);
    const op=T.ops[Math.floor(Math.random()*T.ops.length)];
    let a=0,b=0,c=0;
    if(op==='+'){a=rnd(T.max);b=rnd(T.max);c=a+b}
    else if(op==='-'){a=rnd(T.max);b=rnd(T.max);if(b>a){const t2=a;a=b;b=t2}c=a-b}
    else if(op==='×'){a=rnd(Math.min(12,T.max));b=rnd(Math.min(12,T.max));c=a*b}
    else{const r=rnd(Math.min(12,T.max)),d=rnd(Math.min(9,T.max));a=r*d;b=d;c=r}
    eq={a:a,b:b,c:c,op:op};
    reveal=false;pickS='';
  };
  el.innerHTML=`<div id="otop"></div><div id="otabs" class="row" dir="ltr" style="justify-content:center;gap:6px;margin-bottom:6px">${TIERS.map(t=>`<button class="tab ${t.k===tier?'on':''}" data-t="${t.k}">${t.t}</button>`).join('')}</div>
  <div class="panel row" id="ohud" style="justify-content:space-around;gap:4px;font-size:13.5px;padding:8px 6px"></div>
  <div class="panel" id="ocard" style="text-align:center;padding:16px 10px;background:linear-gradient(160deg,#241a45,#141029);border:1px solid #ffffff1a">
    <div id="oeq" style="font-size:40px;font-weight:900;direction:ltr;letter-spacing:2px;color:#f2f5ff"></div>
    <div id="onote" class="muted" style="font-size:12px;margin-top:6px"></div>
  </div>
  <div id="obtns" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-top:8px"></div>`;
  const syncHud=()=>{
    const h2=$('#ohud');if(!h2)return;
    h2.innerHTML='<span>نقطك <b class="big">'+score+'</b></span><span class="gold">سلسلة <b class="big">'+streak+'</b></span><span>الوقت <b class="big">'+Math.max(0,Math.ceil(left))+'</b></span><span class="gold">أحسن <b class="big">'+(best||'—')+'</b></span>';
  };
  const syncBtns=()=>{
    const box=$('#obtns');if(!box)return;
    box.innerHTML=signs.map(s=>{
      const on=phase==='run'&&!lock;
      let bg='',bd='';
      if(reveal){
        if(s===eq.op){bg='#1c5c3a';bd='2px solid #2ecc71'}
        else if(s===pickS){bg='#6b1f2c';bd='2px solid #e74c3c'}
      }
      return '<button class="btn" data-s="'+s+'" '+(on?'':'disabled')+' style="font-size:22px;font-weight:900;padding:12px 0;'+(on?'':'opacity:.45')+(bg?';background:'+bg+';border:'+bd:'')+'">'+s+'</button>';
    }).join('');
    $$('[data-s]',el).forEach(b=>b.onclick=()=>answer(b.dataset.s));
  };
  const paintEq=()=>{
    const e2=$('#oeq');if(!e2)return;
    const col=flash==='ok'?'#7ee787':(flash==='bad'?'#ff8a8a':'#f2f5ff');
    const mid=reveal?('<span style="color:#2ecc71">'+eq.op+'</span>'):('<span style="color:'+col+'">?</span>');
    e2.innerHTML='<span style="color:'+col+'">'+eq.a+'</span> '+mid+' <span style="color:'+col+'">'+eq.b+'</span> <span class="muted" style="font-size:26px">=</span> <span style="color:'+col+'">'+eq.c+'</span>';
    const nt=$('#onote');if(nt)nt.textContent=flash==='ok'?'صح':(flash==='bad'?('غلط — الصح '+eq.op+' · خسرت 3 ثواني'):TIERS.find(x=>x.k===tier).note);
  };
  const endCard=()=>{
    const tw=$('#otabs');if(tw)tw.style.display='none';
    const hd=$('#ohud');if(hd)hd.style.display='none';
    const card=$('#ocard');if(card)card.style.display='none';
    const bt=$('#obtns');if(bt)bt.style.display='none';
    const tot=correct+wrong,acc=tot?Math.round(correct*100/tot):0;
    const rec=score>bestInit;
    const tn=(TIERS.find(x=>x.k===tier)||{}).t||'';
    const top=$('#otop');
    const title=rec?'رقم قياسي جديد!':'خلصت الجولة';
    lastLine='العلامة الناقصة · '+title+' · جبت '+plPts(score);
    if(top)top.innerHTML='<div class="panel" id="opCard" style="text-align:center;padding:14px 12px;margin-bottom:8px">'+
      '<div class="big '+(rec?'good':'gold')+'" id="opT" style="font-size:18px">'+title+'</div>'+
      '<div class="big gold" id="opS" style="font-size:30px;line-height:1.35;margin-top:4px">جبت '+plPts(score)+'</div>'+
      '<div class="muted" id="opB" style="font-size:13px;margin-top:4px">أحسن نتيجة عندك: '+plPts(best)+'</div>'+
      '<div class="muted" id="opD" style="font-size:13px;margin-top:2px">صح '+correct+' · غلط '+wrong+' · مستوى '+tn+' · دقة '+acc+'٪</div>'+
      '<div style="display:flex;gap:8px;margin-top:10px">'+
      '<button class="btn" id="opA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>'+
      '<button class="btn alt" id="opSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button>'+
      '</div></div>';
    const ag=$('#opA');if(ag)ag.onclick=()=>openGame('opsign');
    const sh=$('#opSh');if(sh)sh.onclick=()=>shareResult('opsign',lastLine+' · مستوى '+tn+' · دقة '+acc+'٪');
  };
  const finish=()=>{
    phase='end';left=0;
    if(score>bestInit){best=score;store.set('opbest_'+tier,score)}
    syncHud();endCard();
  };
  const answer=(s)=>{
    if(phase!=='run'||lock)return;
    pickS=s;
    if(s===eq.op){
      correct++;streak++;score+=1+Math.min(streak-1,2);
      flash='ok';beep(700,.06);
      if(score>best){best=score}
      mkEq();
    }else{
      wrong++;streak=0;left=Math.max(0,left-3);
      flash='bad';reveal=true;beep(200,.12);buzz(30);
      if(left<=0){syncHud();syncBtns();paintEq();finish();return}
      lock=true;
      setTimeout(()=>{lock=false;if(phase!=='run')return;mkEq();syncHud();syncBtns();paintEq()},900);
    }
    syncHud();syncBtns();paintEq();
  };
  const setTier=(k)=>{
    if(phase!=='run')return;
    tier=k;store.set('optier',k);best=bestOf(k);bestInit=best;
    score=0;streak=0;correct=0;wrong=0;left=TOTAL;flash='';reveal=false;pickS='';lock=false;
    $$('[data-t]',el).forEach(b=>b.classList.toggle('on',b.dataset.t===k));
    mkEq();syncHud();syncBtns();paintEq();
  };
  $$('[data-t]',el).forEach(b=>b.onclick=()=>setTier(b.dataset.t));
  mkEq();syncHud();syncBtns();paintEq();
  every(250,()=>{
    if(phase!=='run')return;
    left-=0.25;
    if(left<=0){left=0;syncHud();finish();return}
    syncHud();
  });
  window.__ops={
    tier:()=>tier,setTier:setTier,eq:()=>eq,op:()=>eq.op,answer:answer,
    score:()=>score,streak:()=>streak,correct:()=>correct,wrong:()=>wrong,
    left:()=>left,phase:()=>phase,best:()=>best,bestInit:()=>bestInit,
    tick:(sec)=>{left-=sec;if(left<=0){left=0;finish()}syncHud()},
    newEq:()=>{mkEq();paintEq()},
    box:()=>el,
    st:()=>({tier,phase,score,streak,correct,wrong,left:Math.round(left*10)/10,eq:{a:eq.a,b:eq.b,c:eq.c,op:eq.op},flash,reveal,pickS,card:!!$('#opCard'),share:!!$('#oshare'),
      note:(function(){const n=$('#onote');return n?n.textContent:''})(),
      eqText:(function(){const e2=$('#oeq');return e2?e2.textContent:''})()}),
    msg:()=>{const n=$('#onote');return n?n.textContent:''},
    cardText:()=>{const c=$('#opCard');return c?c.innerText:''},
    cardFirst:()=>{const c=$('#otop');return !!(c&&c.firstElementChild&&c.firstElementChild.id==='opCard')},
    line:()=>lastLine,
    finishNow:(p)=>{if(typeof p==='number')score=p;if(score>best)best=score;finish();return true}
  };
});
