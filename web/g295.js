/* ===== لعبة ركن السيارة ===== */
add('parking','ركن السيارة','🚗','ألعاب مهارة','دوس ▲ والعربية تمشي، و◀ ▶ تلف الدركسيون، و▼ ترجع لورا — دخّل العربية في المكان المعلّم من غير ما تخبط في عربية ولا حيطة',el=>{
  const W=640,H=420,WALL=12,CARL=64,CARW=34,V=92,TURN=2.1;
  const LV=[
    {slot:[450,150,120,90],cars:[],start:[80,195,0]},
    {slot:[440,50,110,90],cars:[[430,190,130,70]],start:[70,330,0]},
    {slot:[470,175,100,80],cars:[[370,55,110,70],[370,270,110,70],[240,150,50,120]],start:[70,205,0]},
    {slot:[290,35,90,80],cars:[[160,170,110,70],[420,170,110,70],[160,290,110,70],[420,290,110,70]],start:[80,205,0]},
    {slot:[520,55,90,80],cars:[[370,150,110,70],[370,240,110,70],[370,330,110,70]],start:[70,300,0]}
  ];
  const BTN='flex:1 1 0;min-width:0;border:0;border-radius:14px;padding:12px 6px;font-size:15px;font-weight:800;cursor:pointer;white-space:nowrap';
  let li=0,x=0,y=0,ang=0,steer=0,thr=0,started=false,over=false,cleared=false,msg='',crashes=0,tok=0,allCleared=false;
  let best=store.get('prkbest',0)||0,prevBest=best;

  const verdict=()=>allCleared?(crashes===0?'سواق محترف':'ركنت كل المراحل'):((li+1)>=3?'مش وحش':'محتاج تدريب');
  const recLine=()=>{const s=li+1;if(s>prevBest&&s>0)return 'أحسن نتيجة ليك: مرحلة '+s;if(prevBest>0)return 'أحسن نتيجة قبل كده: مرحلة '+prevBest;return 'لسه مفيش نتيجة مسجلة'};
  const shareLine=()=>'وصلت مرحلة '+(li+1)+' من '+LV.length+' في ركن السيارة؟';
  const bestTxt=()=>best>0?String(best):'—';

  el.innerHTML=`<div id="pkEnd" class="panel" style="display:none;text-align:center;padding:14px 10px;margin-bottom:10px">
      <div id="pkT" style="font-size:18px;font-weight:800;color:#ffd54a">خلصت المحاولة</div>
      <div id="pkV" style="font-size:16px;font-weight:800;margin-top:6px"></div>
      <div id="pkL" style="font-size:15px;margin-top:6px"></div>
      <div id="pkRec" style="font-size:13px;opacity:.85;margin-top:6px"></div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button id="pkAg" style="background:linear-gradient(#ffd86b,#f0a72c);color:#10202e;${BTN}">جولة جديدة</button>
        <button id="pkSh" style="background:#2a3d5c;color:#fff;${BTN}">شارك نتيجتك</button>
      </div>
      <button id="pkRt" style="margin-top:8px;background:#2a2350;color:#fff;border:0;border-radius:12px;padding:10px 12px;font-size:14px;font-weight:800;cursor:pointer;font-family:inherit;width:100%">حاول المرحلة تاني</button>
    </div>
    <div id="pkPlay">
      <div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
        <span style="white-space:nowrap">مرحلة <b class="gold" id="pkl" style="font-size:18px">1</b></span>
        <span style="white-space:nowrap">أحسن <b id="pkb" style="font-size:18px">—</b></span>
        <span style="white-space:nowrap">خبطات <b id="pkc" style="font-size:18px">0</b></span></div>
      <div class="row"><canvas id="pkc2" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#20202a;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
      <div id="pkCtl" dir="ltr" style="max-width:400px;margin:8px auto 0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px">
        <button class="btn alt" id="pkAL" style="font-size:22px;padding:15px 0;touch-action:none" aria-label="شمال">◀</button>
        <button class="btn alt" id="pkAG" style="font-size:22px;padding:15px 0;touch-action:none" aria-label="قدّم">▲</button>
        <button class="btn alt" id="pkAB" style="font-size:22px;padding:15px 0;touch-action:none" aria-label="رجوع">▼</button>
        <button class="btn alt" id="pkAR" style="font-size:22px;padding:15px 0;touch-action:none" aria-label="يمين">▶</button>
      </div>
      <div class="row" style="max-width:400px;margin:8px auto 0"><button class="btn alt" id="pkr" style="width:100%;font-size:18px;padding:13px">من جديد</button></div>
      <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="pkm"></div>
    </div>`;
  const card=$('#pkEnd',el),pT=$('#pkT',el),pV=$('#pkV',el),pL=$('#pkL',el),pR=$('#pkRec',el);
  const agB=$('#pkAg',el),shB=$('#pkSh',el),rtB=$('#pkRt',el);
  const playEl=$('#pkPlay',el),cv=$('#pkc2',el),g=cv.getContext('2d');
  if(typeof shareResult!=='function')shB.style.display='none';
  agB.onclick=()=>{start()};
  shB.onclick=()=>{try{shareResult('parking',shareLine())}catch(e){}};
  rtB.onclick=()=>{retry()};

  const upd=()=>{
    const a=$('#pkl',el);if(a)a.textContent=li+1;
    const b=$('#pkb',el);if(b)b.textContent=bestTxt();
    const c=$('#pkc',el);if(c)c.textContent=crashes;
    const d=$('#pkm',el);if(d)d.textContent=msg;
  };

  const walls=()=>[[0,0,W,WALL],[0,H-WALL,W,WALL],[0,0,WALL,H],[W-WALL,0,WALL,H]];
  const obstacles=()=>walls().concat(LV[li].cars);
  const corners=()=>{
    const c=Math.cos(ang),s=Math.sin(ang),hl=CARL/2,hw=CARW/2;
    const pts=[[-hl,-hw],[hl,-hw],[hl,hw],[-hl,hw],[0,-hw],[0,hw],[-hl,0],[hl,0]];
    return pts.map(p=>({x:x+p[0]*c-p[1]*s,y:y+p[0]*s+p[1]*c}));
  };
  const inR=(p,r)=>p.x>r[0]&&p.x<r[0]+r[2]&&p.y>r[1]&&p.y<r[1]+r[3];

  const showCard=()=>{
    pT.textContent=allCleared?'خلصت المراحل كلها':'خلصت المحاولة';
    pV.textContent=verdict();
    pL.textContent='وصلت مرحلة '+(li+1)+' من '+LV.length+' · خبطات: '+crashes;
    pR.textContent=recLine();
    bElSync();
    card.style.display='block';
    playEl.style.display='none';
  };
  const bElSync=()=>{const b=$('#pkb',el);if(b)b.textContent=bestTxt()};

  const load=()=>{
    tok++;
    const L=LV[li];
    x=L.start[0];y=L.start[1];ang=L.start[2];
    steer=0;thr=0;started=false;over=false;cleared=false;
    msg='دوس ▲ يمشي لقدّام، و◀ ▶ تلف، و▼ ترجع لورا';
    upd();draw();
  };

  const crash=()=>{
    if(over)return false;
    over=true;started=false;steer=0;crashes++;allCleared=false;
    msg='خبطة في مرحلة '+(li+1);
    upd();draw();showCard();
    return true;
  };

  const win=()=>{
    if(over)return false;
    cleared=true;started=false;over=true;steer=0;
    if(li+1>best){best=li+1;store.set('prkbest',best)}
    if(li+1>=LV.length){
      allCleared=true;
      msg='ركنت كل المراحل';
      upd();draw();showCard();
      if(crashes===0)confetti();
      return true;
    }
    msg='ركنت صح! المرحلة اللي بعدها…';
    upd();draw();
    const my=++tok;
    later(800,()=>{
      if(my!==tok||!over)return;
      li++;load();
    });
    return true;
  };

  const start=()=>{
    li=0;crashes=0;allCleared=false;cleared=false;
    prevBest=store.get('prkbest',0)||0;best=prevBest;
    card.style.display='none';playEl.style.display='block';
    load();
    return true;
  };

  const retry=()=>{
    card.style.display='none';playEl.style.display='block';
    load();
    return true;
  };

  const step=(ms)=>{
    if(!started||over)return;
    const dt=Math.min(ms,60)/1000;
    const sp=thr*V;
    if(sp!==0){
      ang+=steer*TURN*dt*(sp>0?1:-1);
      x+=Math.cos(ang)*sp*dt;
      y+=Math.sin(ang)*sp*dt;
    }
    const pts=corners(),obs=obstacles();
    for(let i=0;i<pts.length;i++)for(let j=0;j<obs.length;j++){
      if(inR(pts[i],obs[j])){crash();return}
    }
    const sl=LV[li].slot;
    let all=true;
    for(let i=0;i<4;i++)if(!inR(pts[i],sl)){all=false;break}
    if(all)win();
  };

  const carShape=(cx,cy,a,len,wid,body,roof,light)=>{
    g.save();g.translate(cx,cy);g.rotate(a);
    g.fillStyle='rgba(0,0,0,.35)';
    g.beginPath();if(g.roundRect)g.roundRect(-len/2+2,-wid/2+3,len,wid,8);else g.rect(-len/2+2,-wid/2+3,len,wid);g.fill();
    g.fillStyle='#16161e';
    g.beginPath();if(g.roundRect)g.roundRect(-len/2-2,-wid/2-2,len+4,wid+4,9);else g.rect(-len/2-2,-wid/2-2,len+4,wid+4);g.fill();
    const gr=g.createLinearGradient(0,-wid/2,0,wid/2);
    gr.addColorStop(0,body[0]);gr.addColorStop(.55,body[1]);gr.addColorStop(1,body[2]);
    g.fillStyle=gr;
    g.beginPath();if(g.roundRect)g.roundRect(-len/2,-wid/2,len,wid,8);else g.rect(-len/2,-wid/2,len,wid);g.fill();
    g.fillStyle=roof;
    g.beginPath();if(g.roundRect)g.roundRect(-len*0.16,-wid/2+4,len*0.34,wid-8,5);else g.rect(-len*0.16,-wid/2+4,len*0.34,wid-8);g.fill();
    g.beginPath();if(g.roundRect)g.roundRect(len*0.22,-wid/2+5,len*0.14,wid-10,4);else g.rect(len*0.22,-wid/2+5,len*0.14,wid-10);g.fill();
    g.fillStyle=light;
    g.beginPath();g.arc(len/2-6,-wid/2+6,3.4,0,7);g.fill();
    g.beginPath();g.arc(len/2-6,wid/2-6,3.4,0,7);g.fill();
    g.fillStyle='rgba(255,80,80,.9)';
    g.beginPath();g.arc(-len/2+4,-wid/2+6,2.6,0,7);g.fill();
    g.beginPath();g.arc(-len/2+4,wid/2-6,2.6,0,7);g.fill();
    g.restore();
  };

  const draw=()=>{
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#25242f');bg.addColorStop(1,'#1a1922');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    g.fillStyle='rgba(255,255,255,.035)';
    for(let i=0;i<90;i++){g.fillRect((i*97)%W,(i*151)%H,2,2)}
    g.strokeStyle='rgba(255,255,255,.17)';g.lineWidth=3;
    for(let bx=70;bx<W-50;bx+=92){
      g.beginPath();g.moveTo(bx,20);g.lineTo(bx,72);g.stroke();
      g.beginPath();g.moveTo(bx,H-20);g.lineTo(bx,H-72);g.stroke();
    }
    g.beginPath();g.moveTo(70,72);g.lineTo(W-50,72);g.stroke();
    g.beginPath();g.moveTo(70,H-72);g.lineTo(W-50,H-72);g.stroke();
    const L=LV[li],sl=L.slot;
    g.save();
    g.fillStyle='rgba(255,213,74,.12)';
    g.beginPath();if(g.roundRect)g.roundRect(sl[0],sl[1],sl[2],sl[3],10);else g.rect(sl[0],sl[1],sl[2],sl[3]);g.fill();
    g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=5;
    g.beginPath();g.moveTo(sl[0],sl[1]+4);g.lineTo(sl[0],sl[1]+sl[3]-4);g.stroke();
    g.beginPath();g.moveTo(sl[0]+sl[2],sl[1]+4);g.lineTo(sl[0]+sl[2],sl[1]+sl[3]-4);g.stroke();
    g.beginPath();g.moveTo(sl[0]+4,sl[1]+sl[3]);g.lineTo(sl[0]+sl[2]-4,sl[1]+sl[3]);g.stroke();
    if(g.setLineDash)g.setLineDash([12,9]);
    g.strokeStyle='#ffd54a';g.lineWidth=3;
    g.beginPath();if(g.roundRect)g.roundRect(sl[0],sl[1],sl[2],sl[3],10);else g.rect(sl[0],sl[1],sl[2],sl[3]);g.stroke();
    g.beginPath();g.moveTo(sl[0]-46,sl[1]+sl[3]/2);g.lineTo(sl[0]-12,sl[1]+sl[3]/2);g.stroke();
    if(g.setLineDash)g.setLineDash([]);
    g.strokeStyle='#ffd54a';g.lineWidth=4;
    g.beginPath();g.moveTo(sl[0]-20,sl[1]+sl[3]/2-8);g.lineTo(sl[0]-8,sl[1]+sl[3]/2);g.lineTo(sl[0]-20,sl[1]+sl[3]/2+8);g.stroke();
    g.fillStyle='rgba(255,213,74,.55)';g.font='bold 38px sans-serif';g.textAlign='center';g.textBaseline='middle';
    g.fillText('P',sl[0]+sl[2]/2,sl[1]+sl[3]/2);
    g.restore();
    g.textBaseline='alphabetic';
    L.cars.forEach(c=>carShape(c[0]+c[2]/2,c[1]+c[3]/2,0,c[2]-8,c[3]-8,['#5c6f96','#46557a','#33405e'],'rgba(20,26,44,.85)','#ffe9a8'));
    g.fillStyle='#2b2a36';
    g.fillRect(0,0,W,WALL);g.fillRect(0,H-WALL,W,WALL);g.fillRect(0,0,WALL,H);g.fillRect(W-WALL,0,WALL,H);
    g.fillStyle='#3a3947';
    g.fillRect(0,0,W,4);g.fillRect(0,H-4,W,4);
    carShape(x,y,ang,CARL,CARW,['#ffe08a','#f0b52a','#c98f12'],'rgba(30,20,50,.85)','#fff6d8');

  };

  const ptOf=e=>{const r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
  const setSteer=e=>{const p=ptOf(e);steer=Math.max(-1,Math.min(1,(p.x-W/2)/(W*0.34)))};
  cv.addEventListener('pointerdown',e=>{e.preventDefault();if(over)return;started=true;setSteer(e);upd();draw()});
  cv.addEventListener('pointermove',e=>{if(!started)return;e.preventDefault();setSteer(e)});
  cv.addEventListener('pointerup',e=>{steer=0});
  cv.addEventListener('pointercancel',e=>{steer=0});
  const hold=(btn,on,off)=>{if(!btn)return;
    const dn=e=>{if(e&&e.preventDefault)e.preventDefault();if(over)return;started=true;on();upd();draw()};
    const up=e=>{if(e&&e.preventDefault)e.preventDefault();off()};
    btn.addEventListener('pointerdown',dn);
    btn.addEventListener('pointerup',up);
    btn.addEventListener('pointerleave',up);
    btn.addEventListener('pointercancel',up);
    btn.addEventListener('pointerout',up);
  };
  hold($('#pkAL',el),()=>{steer=-1},()=>{if(steer<0)steer=0});
  hold($('#pkAR',el),()=>{steer=1},()=>{if(steer>0)steer=0});
  hold($('#pkAG',el),()=>{thr=1},()=>{if(thr>0)thr=0});
  hold($('#pkAB',el),()=>{thr=-1},()=>{if(thr<0)thr=0});
  $('#pkr',el).onclick=()=>{retry()};

  every(30,()=>{step(30);draw()});

  window.__parking=()=>({
    li:li,stage:li+1,levels:LV.length,x:x,y:y,ang:ang,steer:steer,thr:thr,started:started,over:over,cleared:cleared,allCleared:allCleared,
    msg:msg,crashes:crashes,best:best,prevBest:prevBest,
    verdict:verdict(),recLine:recLine(),shareLine:shareLine(),bestTxt:bestTxt(),
    cardText:card.textContent.replace(/\s+/g,' ').trim(),
    cardFirst:!!(el.firstElementChild&&el.firstElementChild.id==='pkEnd'),
    card:card.style.display!=='none',
    playShown:playEl.style.display!=='none',
    hasShare:typeof shareResult==='function',
    hud:()=>({l:$('#pkl',el).textContent,b:$('#pkb',el).textContent,c:$('#pkc',el).textContent}),
    canvas:()=>cv,
    crash:()=>crash(),
    win:()=>win(),
    setLevel:n=>{li=n;load();return true},
    setCar:(px,py,pa)=>{x=px;y=py;ang=pa||0;return true},
    setCrashes:n=>{crashes=n;upd();return true},
    setSteer:v=>{steer=v;return true},
    setThr:v=>{thr=v;started=true;return true},
    ctl:()=>({l:$('#pkAL',el),g:$('#pkAG',el),b:$('#pkAB',el),r:$('#pkAR',el)}),
    step:ms=>{started=true;step(ms);draw();upd();return true},
    go:()=>{started=true;return true},
    again:()=>start(),
    retry:()=>retry(),
    share:()=>{try{shareResult('parking',shareLine())}catch(e){return false}return true},
    againBtn:agB,shareBtn:shB,retryBtn:rtB,cardEl:card
  });

  start();
});
