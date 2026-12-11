add('clockread','اقرا الساعة','🕐','ألعاب ذكاء','دقيقة واحدة: بص على عقارب الساعة واختار الوقت الصح بأسرع ما تقدر',el=>{
  const TIERS=[
    {k:'easy',t:'سهل',step:15,note:'الوقت على الربع أو النص أو التلت أو الساعة بالظبط'},
    {k:'mid',t:'عادي',step:5,note:'أي وقت بخمس دقايق'},
    {k:'hard',t:'صعب',step:1,note:'أي دقيقة بالظبط'}
  ];
  let tier=store.get('clktier','mid');if(!TIERS.some(x=>x.k===tier))tier='mid';
  const bestOf=k=>store.get('clkbest_'+k,0)||0;
  let best=bestOf(tier),bestInit=best;
  const TOTAL=60;
  let left=TOTAL,phase='run',score=0,streak=0,correct=0,wrong=0,flash='',h=3,m=0,opts=[],pickI=-1,lastLine='';
  const fmt=(hh,mm)=>hh+':'+(mm<10?'0'+mm:''+mm);
  const plPts=n=>n===0?'ولا نقطة':n===1?'نقطة واحدة':n===2?'نقطتين':(n<=10?n+' نقاط':n+' نقطة');
  const rnd=n=>1+Math.floor(Math.random()*n);
  const mk=()=>{
    const T=TIERS.find(x=>x.k===tier);
    h=rnd(12);
    m=Math.floor(Math.random()*(60/T.step))*T.step;
    const right=fmt(h,m);
    const set=[right];
    let guard=0;
    while(set.length<4&&guard++<200){
      let hh=h,mm=m;
      const mode=Math.floor(Math.random()*3);
      if(mode===0)hh=((h-1+rnd(3))%12)+1;
      else if(mode===1)mm=(m+(Math.random()<0.5?1:-1)*(T.step===1?(5+rnd(20)):(T.step===5?5:15))+60)%60;
      else{hh=((h-1+rnd(3))%12)+1;mm=(m+(Math.random()<0.5?1:-1)*T.step+60)%60}
      const s=fmt(hh,mm);
      if(set.indexOf(s)<0)set.push(s);
    }
    for(let i=set.length;i<4;i++)set.push(fmt(((h+i)%12)+1,(m+i*5)%60));
    opts=shuffle(set.slice(0,4));
    pickI=-1;flash='';
  };
  el.innerHTML=`<div id="ctop"></div><div id="ctabs" class="row" dir="ltr" style="justify-content:center;gap:6px;margin-bottom:6px">${TIERS.map(t=>`<button class="tab ${t.k===tier?'on':''}" data-t="${t.k}">${t.t}</button>`).join('')}</div>
  <div class="panel row" id="chud" style="justify-content:space-around;gap:4px;font-size:13.5px;padding:8px 6px"></div>
  <div id="cwrap">
    <div style="display:flex;justify-content:center"><canvas id="clk" width="320" height="320" style="width:100%;max-width:300px;height:auto;display:block"></canvas></div>
    <div id="copts" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px"></div>
    <div class="muted" id="cnote" style="text-align:center;font-size:12px;margin-top:8px"></div>
  </div>`;
  const cv=$('#clk'),g=cv.getContext('2d');
  const CX=160,CY=160,R=136;
  const paint=()=>{
    g.clearRect(0,0,320,320);
    const bg=g.createRadialGradient(CX,CY-40,20,CX,CY,R+10);
    bg.addColorStop(0,'#243059');bg.addColorStop(1,'#0e1428');
    g.fillStyle=bg;g.beginPath();g.arc(CX,CY,R+8,0,7);g.fill();
    g.strokeStyle=flash==='ok'?'#7ee787':(flash==='bad'?'#ff8a8a':'rgba(255,255,255,.28)');
    g.lineWidth=6;g.beginPath();g.arc(CX,CY,R,0,7);g.stroke();
    for(let i=0;i<60;i++){
      const a=i/60*Math.PI*2-Math.PI/2;
      const big=i%5===0;
      const r1=R-(big?16:8),r2=R-4;
      g.strokeStyle=big?'rgba(255,255,255,.75)':'rgba(255,255,255,.25)';
      g.lineWidth=big?3:1.4;
      g.beginPath();g.moveTo(CX+Math.cos(a)*r1,CY+Math.sin(a)*r1);g.lineTo(CX+Math.cos(a)*r2,CY+Math.sin(a)*r2);g.stroke();
    }
    g.textAlign='center';g.textBaseline='middle';
    for(let i=1;i<=12;i++){
      const a=i/12*Math.PI*2-Math.PI/2;
      g.fillStyle='#eaf0ff';g.font='bold 22px system-ui,Arial';
      g.fillText(String(i),CX+Math.cos(a)*(R-38),CY+Math.sin(a)*(R-38));
    }
    const ha=((h%12)+m/60)/12*Math.PI*2-Math.PI/2;
    const ma=m/60*Math.PI*2-Math.PI/2;
    g.lineCap='round';
    g.strokeStyle='#ffd93d';g.lineWidth=9;
    g.beginPath();g.moveTo(CX-Math.cos(ha)*14,CY-Math.sin(ha)*14);g.lineTo(CX+Math.cos(ha)*(R-72),CY+Math.sin(ha)*(R-72));g.stroke();
    g.strokeStyle='#7ec8ff';g.lineWidth=6;
    g.beginPath();g.moveTo(CX-Math.cos(ma)*18,CY-Math.sin(ma)*18);g.lineTo(CX+Math.cos(ma)*(R-26),CY+Math.sin(ma)*(R-26));g.stroke();
    g.fillStyle='#0e1428';g.beginPath();g.arc(CX,CY,9,0,7);g.fill();
    g.strokeStyle='#ffd93d';g.lineWidth=3;g.beginPath();g.arc(CX,CY,9,0,7);g.stroke();
  };
  const syncHud=()=>{
    const h2=$('#chud');if(!h2)return;
    h2.innerHTML='<span>نقطك <b class="big">'+score+'</b></span><span class="gold">سلسلة <b class="big">'+streak+'</b></span><span>الوقت <b class="big">'+Math.max(0,Math.ceil(left))+'</b></span><span class="gold">أحسن <b class="big">'+(best||'—')+'</b></span>';
  };
  const syncOpts=()=>{
    const box=$('#copts');if(!box)return;
    const right=fmt(h,m);
    box.innerHTML=opts.map((s,i)=>{
      const on=phase==='run';
      let bg='',bd='';
      if(flash==='bad'){
        if(s===right){bg='#1c5c3a';bd='2px solid #2ecc71'}
        else if(i===pickI){bg='#6b1f2c';bd='2px solid #e74c3c'}
      }
      return '<button class="btn" data-i="'+i+'" '+(on?'':'disabled')+' style="font-size:22px;font-weight:900;padding:14px 0;direction:ltr;'+(on?'':'opacity:.45')+(bg?';background:'+bg+';border:'+bd:'')+'">'+s+'</button>';
    }).join('');
    $$('[data-i]',el).forEach(b=>b.onclick=()=>answer(+b.dataset.i));
    const nt=$('#cnote');if(nt)nt.textContent=flash==='ok'?'صح':(flash==='bad'?('غلط — الصح '+right+' · خسرت 3 ثواني'):TIERS.find(x=>x.k===tier).note);
  };
  const endCard=()=>{
    const tw=$('#ctabs');if(tw)tw.style.display='none';
    const hd=$('#chud');if(hd)hd.style.display='none';
    const w2=$('#cwrap');if(w2)w2.style.display='none';
    const tot=correct+wrong,acc=tot?Math.round(correct*100/tot):0;
    const rec=score>bestInit;
    const tn=(TIERS.find(x=>x.k===tier)||{}).t||'';
    const top=$('#ctop');
    const title=rec?'رقم قياسي جديد!':'خلصت الجولة';
    lastLine='اقرا الساعة · '+title+' · جبت '+plPts(score);
    if(top)top.innerHTML='<div class="panel" id="clkCard" style="text-align:center;padding:14px 12px;margin-bottom:8px">'+
      '<div class="big '+(rec?'good':'gold')+'" id="clkT" style="font-size:18px">'+title+'</div>'+
      '<div class="big gold" id="clkS" style="font-size:30px;line-height:1.35;margin-top:4px">جبت '+plPts(score)+'</div>'+
      '<div class="muted" id="clkB" style="font-size:13px;margin-top:4px">أحسن نتيجة عندك: '+plPts(best)+'</div>'+
      '<div class="muted" id="clkD" style="font-size:13px;margin-top:2px">صح '+correct+' · غلط '+wrong+' · مستوى '+tn+' · دقة '+acc+'٪</div>'+
      '<div style="display:flex;gap:8px;margin-top:10px">'+
      '<button class="btn" id="clkA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>'+
      '<button class="btn alt" id="clkSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button>'+
      '</div></div>';
    const ag=$('#clkA');if(ag)ag.onclick=()=>openGame('clockread');
    const sh=$('#clkSh');if(sh)sh.onclick=()=>shareResult('clockread',lastLine+' · مستوى '+tn+' · دقة '+acc+'٪');
  };
  const finish=()=>{
    phase='end';left=0;
    if(score>bestInit){best=score;store.set('clkbest_'+tier,score)}
    syncHud();endCard();
  };
  const answer=(i)=>{
    if(phase!=='run'||i<0||i>=opts.length)return;
    pickI=i;
    if(opts[i]===fmt(h,m)){
      correct++;streak++;score+=1+Math.min(streak-1,2);if(score>best)best=score;beep(700,.06);
      mk();flash='ok';
    }else{
      wrong++;streak=0;left=Math.max(0,left-3);flash='bad';beep(200,.12);buzz(30);
      if(left<=0){syncHud();syncOpts();paint();finish();return}
    }
    syncHud();syncOpts();paint();
  };
  const setTier=(k)=>{
    if(phase!=='run')return;
    tier=k;store.set('clktier',k);best=bestOf(k);bestInit=best;
    score=0;streak=0;correct=0;wrong=0;left=TOTAL;flash='';
    $$('[data-t]',el).forEach(b=>b.classList.toggle('on',b.dataset.t===k));
    mk();syncHud();syncOpts();paint();
  };
  $$('[data-t]',el).forEach(b=>b.onclick=()=>setTier(b.dataset.t));
  mk();syncHud();syncOpts();paint();
  every(250,()=>{
    if(phase!=='run')return;
    left-=0.25;
    if(left<=0){left=0;syncHud();finish();return}
    syncHud();
  });
  window.__clk={
    tier:()=>tier,setTier:setTier,time:()=>({h:h,m:m}),right:()=>fmt(h,m),options:()=>opts.slice(),
    answer:answer,newTime:()=>{mk();syncOpts();paint()},
    score:()=>score,streak:()=>streak,correct:()=>correct,wrong:()=>wrong,
    left:()=>left,phase:()=>phase,best:()=>best,bestInit:()=>bestInit,
    tick:(sec)=>{left-=sec;if(left<=0){left=0;finish()}syncHud()},
    box:()=>el,
    st:()=>({tier,phase,score,streak,correct,wrong,left:Math.round(left*10)/10,h,m,right:fmt(h,m),opts:opts.slice(),pickI,flash,best,bestInit,card:!!$('#clkCard'),note:(function(){const n=$('#cnote');return n?n.textContent:''})(),share:!!$('#cshare')}),
    msg:()=>{const n=$('#cnote');return n?n.textContent:''},
    cardText:()=>{const c=$('#clkCard');return c?c.innerText:''},
    cardFirst:()=>{const c=$('#ctop');return !!(c&&c.firstElementChild&&c.firstElementChild.id==='clkCard')},
    line:()=>lastLine,
    finishNow:(p)=>{if(typeof p==='number')score=p;if(score>best)best=score;finish();return true}
  };
});
