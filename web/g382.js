/* ===== التنس ===== */
add('tennis','التنس','🎾','ألعاب رياضة','حرّك المضرب بإيدك والكورة بترتد لوحدها — أول واحد يوصل 7 نقاط يكسب',el=>{
  const W=332,H=430,PW=66,PH=13,BR=7;
  const PY=H-30,AY=30;
  const BTN='flex:1 1 0;min-width:0;border:0;border-radius:14px;padding:12px 6px;font-size:15px;font-weight:800;cursor:pointer;white-space:nowrap';
  let cv,g,tick=null;
  let px=W/2,ax=W/2,ay=AY,bx=W/2,by=H/2,bvx=0,bvy=0,spd=2.6;
  let pScore=0,aScore=0,wins=0,streak=0,best=null,prevBest=0;
  let run=true,over=false,msg='',serveT=18,flash=0,trail=[],hitFx=0,justBest=false;

  const readBest=()=>{const v=store.get('tennisbest',null);return (typeof v==='number'&&v>0)?v:null};
  const wn=n=>n===1?'مباراة واحدة':n+' مباريات';
  const bestTxt=()=>{const b=readBest();return b?wn(b):'—'};
  const verdict=()=>wonLast?(streak>=3?'بطل التنس':'مش وحش'):'محتاج تدريب';
  let wonLast=false;
  const recLine=()=>{
    if(justBest)return 'أحسن سلسلة ليك: '+wn(streak);
    if(prevBest>0)return 'أحسن سلسلة قبل كده: '+wn(prevBest);
    return 'لسه مفيش سلسلة مسجلة';
  };
  const shareLine=()=>(wonLast?'كسبت':'خسرت')+' مباراة تنس '+pScore+' مقابل '+aScore;

  el.innerHTML=`<div id="tnEnd" class="panel" style="display:none;text-align:center;padding:14px 10px;margin-bottom:10px">
      <div id="tnT" style="font-size:18px;font-weight:800;color:#ffd54a">خلصت المباراة</div>
      <div id="tnV" style="font-size:16px;font-weight:800;margin-top:6px"></div>
      <div id="tnSc" style="font-size:15px;margin-top:6px"></div>
      <div id="tnRec" style="font-size:13px;opacity:.85;margin-top:6px"></div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button id="tnAg" style="background:linear-gradient(#ffd86b,#f0a72c);color:#10202e;${BTN}">مباراة جديدة</button>
        <button id="tnSh" style="background:#2a3d5c;color:#fff;${BTN}">شارك نتيجتك</button>
      </div></div>
    <div id="tnPlay">
      <div class="panel row" style="justify-content:space-around;gap:8px;padding:8px 10px;font-size:13px">
        <span>أنت <b class="gold" style="font-size:18px" id="tnP">0</b></span>
        <span>الخصم <b style="font-size:18px;color:#ff8a80" id="tnA">0</b></span>
        <span>أحسن سلسلة <b class="gold" style="font-size:16px" id="tnB">—</b></span></div>
      <div style="display:flex;justify-content:center"><canvas id="tnC" width="${W}" height="${H}" style="width:100%;max-width:${W}px;height:auto;display:block;border-radius:16px;box-shadow:0 12px 30px #00000066;touch-action:none"></canvas></div>
      <div class="panel" id="tnM" style="text-align:center;font-size:12.5px;padding:7px;margin-top:8px">حرّك المضرب بإيدك</div>
      <p class="muted" style="text-align:center;font-size:11.5px;margin:8px 0 0;line-height:1.7">اسحب على الملعب تحرّك المضرب · أول واحد يوصل 7 نقاط بفرق نقطتين يكسب · كل ما الكورة تطول الجولة بتسرع</p>
    </div>`;
  const card=$('#tnEnd',el),cT=$('#tnT',el),cV=$('#tnV',el),cS=$('#tnSc',el),cR=$('#tnRec',el),agB=$('#tnAg',el),shB=$('#tnSh',el);
  const playEl=$('#tnPlay',el);
  const q=id=>el.querySelector('#'+id);
  if(typeof shareResult!=='function')shB.style.display='none';
  agB.onclick=()=>{newMatch()};
  shB.onclick=()=>{try{shareResult('tennis',shareLine())}catch(e){}};
  cv=$('#tnC',el);g=cv.getContext('2d');

  const clamp=(v,a,b)=>v<a?a:(v>b?b:v);

  const hud=()=>{
    const p=q('tnP');if(p)p.textContent=pScore;
    const a=q('tnA');if(a)a.textContent=aScore;
    const b=q('tnB');if(b)b.textContent=bestTxt();
    const m=q('tnM');if(m)m.textContent=msg||'حرّك المضرب بإيدك';
  };

  const serve=()=>{
    bx=W/2;by=H/2;spd=2.6;
    bvx=(Math.random()<.5?-1:1)*(1.1+Math.random()*0.6);
    bvy=(Math.random()<.5?-1:1)*2.2;
    serveT=18;trail=[];
  };

  const showCard=()=>{
    cT.textContent=wonLast?'كسبت المباراة':'خسرت المباراة';
    cV.textContent=verdict();
    cS.textContent='النتيجة '+pScore+' مقابل '+aScore;
    cR.textContent=recLine();
    hud();
    card.style.display='block';
    playEl.style.display='none';
  };

  const endMatch=(won)=>{
    if(over)return false;
    over=true;run=false;wonLast=!!won;
    if(won){wins++;streak++;if(prevBest===0||streak>prevBest){best=streak;justBest=true;store.set('tennisbest',best)}}
    else{streak=0}
    msg=won?'كسبت الماتش':'خسرت الماتش — جرّب تاني';
    try{beep(won?880:220,.18);later(140,()=>beep(won?1100:180,.2))}catch(e){}
    draw();
    showCard();
    return true;
  };

  const point=(me)=>{
    if(over)return;
    flash=8;
    if(me){pScore++;try{beep(760,.1)}catch(e){}}
    else{aScore++;try{beep(240,.12)}catch(e){}}
    msg=me?'نقطة ليك':'نقطة للخصم';
    hud();
    if((pScore>=7||aScore>=7)&&Math.abs(pScore-aScore)>=2){endMatch(pScore>aScore);return}
    serve();
  };

  const step=()=>{
    if(!run||over)return;
    if(serveT>0){serveT--;if(serveT===0)msg='';hud()}
    else{
      bx+=bvx;by+=bvy;
      if(bx<BR+4){bx=BR+4;bvx=Math.abs(bvx)}
      if(bx>W-BR-4){bx=W-BR-4;bvx=-Math.abs(bvx)}
      trail.push([bx,by]);if(trail.length>7)trail.shift();
      if(bvy>0&&by>PY-PH/2-BR-2&&by<PY+PH/2+BR+2&&Math.abs(bx-px)<PW/2+BR){
        by=PY-PH/2-BR-2;bvy=-Math.abs(bvy)*1.02;bvx+=(bx-px)*0.055;bvx=clamp(bvx,-5.4,5.4);hitFx=6;try{beep(560,.05)}catch(e){}
      }
      if(bvy<0&&by<AY+PH/2+BR+2&&by>AY-PH/2-BR-2&&Math.abs(bx-ax)<PW/2+BR){
        by=AY+PH/2+BR+2;bvy=Math.abs(bvy)*1.01;bvx+=(bx-ax)*0.055;bvx=clamp(bvx,-5.4,5.4);try{beep(440,.05)}catch(e){}
      }
      if(by>H+10){point(false);}
      else if(by<-10){point(true)}
      const d=bx-ax;ax+=clamp(d*0.14,-3.1,3.1);ax=clamp(ax,PW/2,W-PW/2);
      if(Math.abs(bvx)<0.9)bvx+=bvx>=0?0.03:-0.03;
    }
    if(flash>0)flash--;
    if(hitFx>0)hitFx--;
    draw();
  };

  const rr2=(c2,x,y,w,h,r)=>{c2.beginPath();if(c2.roundRect)c2.roundRect(x,y,w,h,r);else c2.rect(x,y,w,h)};

  const draw=()=>{
    if(!cv||!cv.isConnected)return;
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#123a2a');bg.addColorStop(.5,'#0f2f24');bg.addColorStop(1,'#123a2a');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    g.strokeStyle='rgba(255,255,255,.30)';g.lineWidth=2;
    g.strokeRect(10,10,W-20,H-20);
    g.strokeStyle='rgba(255,255,255,.16)';g.lineWidth=1.5;
    g.beginPath();g.moveTo(10,H/2);g.lineTo(W-10,H/2);g.stroke();
    g.beginPath();g.moveTo(W/2-46,10);g.lineTo(W/2-46,H/2-6);g.lineTo(W/2+46,H/2-6);g.lineTo(W/2+46,10);g.stroke();
    g.beginPath();g.moveTo(W/2-46,H-10);g.lineTo(W/2-46,H/2+6);g.lineTo(W/2+46,H/2+6);g.lineTo(W/2+46,H-10);g.stroke();
    g.strokeStyle='rgba(255,255,255,.55)';g.setLineDash([6,6]);g.lineWidth=2;
    g.beginPath();g.moveTo(10,H/2);g.lineTo(W-10,H/2);g.stroke();g.setLineDash([]);
    trail.forEach((p,i)=>{g.globalAlpha=(i+1)/trail.length*0.35;g.fillStyle='#d7ff5a';g.beginPath();g.arc(p[0],p[1],BR*0.7,0,7);g.fill()});
    g.globalAlpha=1;
    const pg=g.createLinearGradient(px-PW/2,PY-PH/2,px+PW/2,PY+PH/2);
    pg.addColorStop(0,'#ffe082');pg.addColorStop(1,'#ff9800');
    g.fillStyle=pg;rr2(g,px-PW/2,PY-PH/2,PW,PH,PH/2);g.fill();
    g.fillStyle='rgba(255,255,255,.35)';rr2(g,px-PW/2+6,PY-PH/2+3,PW-12,3,2);g.fill();
    const ag=g.createLinearGradient(ax-PW/2,AY-PH/2,ax+PW/2,AY+PH/2);
    ag.addColorStop(0,'#ff8a80');ag.addColorStop(1,'#c62828');
    g.fillStyle=ag;rr2(g,ax-PW/2,AY-PH/2,PW,PH,PH/2);g.fill();
    g.save();
    g.shadowColor='#d7ff5a';g.shadowBlur=hitFx>0?22:12;
    const bg2=g.createRadialGradient(bx-2,by-2,1,bx,by,BR);
    bg2.addColorStop(0,'#f4ff9a');bg2.addColorStop(1,'#b8e02a');
    g.fillStyle=bg2;g.beginPath();g.arc(bx,by,BR,0,7);g.fill();
    g.restore();
    if(flash>0){g.fillStyle='rgba(255,255,255,'+(flash*0.02)+')';g.fillRect(0,0,W,H)}
    if(serveT>0){
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.fillStyle='rgba(255,255,255,.75)';g.font='bold 15px system-ui,-apple-system,sans-serif';
      g.fillText('استعد…',W/2,H/2+34);g.direction='ltr';
    }
  };

  const moveTo=x=>{px=clamp(x,PW/2,W-PW/2);draw()};

  const newMatch=()=>{
    px=W/2;ax=W/2;pScore=0;aScore=0;over=false;run=true;msg='';trail=[];flash=0;wonLast=false;justBest=false;
    prevBest=readBest()||0;
    best=prevBest||null;
    card.style.display='none';playEl.style.display='block';
    serve();hud();draw();
    return true;
  };

  cv.addEventListener('pointerdown',e=>{if(e.cancelable)e.preventDefault();const r=cv.getBoundingClientRect();moveTo((e.clientX-r.left)*W/r.width)});
  cv.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='touch'){const r=cv.getBoundingClientRect();moveTo((e.clientX-r.left)*W/r.width)}});
  listen(document,'keydown',e=>{if(e.key==='ArrowLeft')moveTo(px-22);else if(e.key==='ArrowRight')moveTo(px+22)});
  tick=every(16,step);

  window.__tn=()=>({
    pScore:pScore,aScore:aScore,bx:bx,by:by,bvx:bvx,bvy:bvy,px:px,ax:ax,run:run,over:over,
    msg:msg,streak:streak,best:best,prevBest:prevBest,wins:wins,serveT:serveT,spd:spd,wonLast:wonLast,
    verdict:verdict(),recLine:recLine(),shareLine:shareLine(),bestTxt:bestTxt(),justBest:justBest,
    cardText:card.textContent.replace(/\s+/g,' ').trim(),
    cardFirst:!!(el.firstElementChild&&el.firstElementChild.id==='tnEnd'),
    card:card.style.display!=='none',
    playShown:playEl.style.display!=='none',
    hasShare:typeof shareResult==='function',
    hud:()=>({p:q('tnP').textContent,a:q('tnA').textContent,b:q('tnB').textContent,m:q('tnM').textContent}),
    step:n=>{for(let i=0;i<(n||1);i++)step();return true},
    setPaddle:x=>{moveTo(x);return true},
    force:o=>{if(o.bx!=null)bx=o.bx;if(o.by!=null)by=o.by;if(o.bvx!=null)bvx=o.bvx;if(o.bvy!=null)bvy=o.bvy;if(o.pScore!=null)pScore=o.pScore;if(o.aScore!=null)aScore=o.aScore;if(o.serveT!=null)serveT=o.serveT;hud();return true},
    endMatch:won=>endMatch(won),
    restart:()=>newMatch(),again:()=>newMatch(),
    share:()=>{try{shareResult('tennis',shareLine())}catch(e){return false}return true},
    draw:()=>draw(),canvas:()=>cv,againBtn:agB,shareBtn:shB,cardEl:card
  });

  newMatch();
});
