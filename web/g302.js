/* ===== لعبة كوب الميّة ===== */
add('watercup','كوب الميّة','🥛','ألعاب مهارة','شايل كوب ميّة وعايز توصل لآخر الطريق من غير ما تسكّب. حرّك صباعك يمين وشمال عشان توازن الكوب، وكل حجر أو حفرة في الطريق بترجّ الميّة — لو سكّبت الكوب كله الجولة تخلص. كل ما تمشي أبعد الطريق يبقى أوعر، وأطول مسافة وصلتها بتتحفظ',el=>{
  const W=640,H=380,GY=280,SPD=150;
  let cx=W/2,tx=W/2,px=cx,ang=0,level=1,dist=0,over=false,msg='',bumps=[],spl=[],spawn=0,shake=0;
  let best=store.get('cupbest',0)||0,prevBest=best,rec=false;
  let paused=false;

  el.innerHTML=`<div id="cwEnd" style="display:none"></div>
  <div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
    <span style="white-space:nowrap">الميّة <b class="gold" id="cwL" style="font-size:18px">100</b></span>
    <span style="white-space:nowrap">مسافة <b id="cwD" style="font-size:18px">0</b></span>
    <span style="white-space:nowrap">أطول مسافة <b id="cwB" style="font-size:18px">—</b></span></div>
  <div class="row"><canvas id="cwc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#101a2e;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div class="row" style="max-width:400px;margin:8px auto 0"><button class="btn alt" id="cwr" style="width:100%;font-size:18px;padding:13px">من جديد</button></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="cwm">حرّك صباعك عشان توازن الكوب</div>`;
  const cv=$('#cwc',el),g=cv.getContext('2d');

  const upd=()=>{
    const a=$('#cwL',el);if(a)a.textContent=Math.max(0,Math.round(level*100));
    const b=$('#cwD',el);if(b)b.textContent=Math.floor(dist);
    const c=$('#cwB',el);if(c)c.textContent=(best>0)?best:'—';
    const d=$('#cwm',el);if(d)d.textContent=msg||'حرّك صباعك عشان توازن الكوب';
  };

  const draw=()=>{
    const sky=g.createLinearGradient(0,0,0,GY);
    sky.addColorStop(0,'#0f1b33');sky.addColorStop(.55,'#27405f');sky.addColorStop(1,'#5a4468');
    g.fillStyle=sky;g.fillRect(0,0,W,GY);
    g.fillStyle='rgba(255,214,120,.85)';g.beginPath();g.arc(520,62,30,0,7);g.fill();
    g.fillStyle='rgba(255,255,255,.10)';
    [[120,64,32],[196,52,24],[430,92,28]].forEach(c=>{
      g.beginPath();g.arc(c[0],c[1],c[2],0,7);g.fill();
      g.beginPath();g.arc(c[0]+c[2]*0.95,c[1]+7,c[2]*0.68,0,7);g.fill();
    });
    g.fillStyle='#1b2740';
    g.beginPath();g.moveTo(0,GY);
    for(let x=0;x<=W;x+=40)g.lineTo(x,GY-38-Math.sin((x+dist*6)/90)*16);
    g.lineTo(W,GY);g.closePath();g.fill();
    g.fillStyle='#2b2f45';g.fillRect(0,GY,W,H-GY);
    g.fillStyle='#3a3f5c';g.fillRect(0,GY,W,8);
    g.fillStyle='rgba(255,255,255,.22)';
    const off=(dist*10)%64;
    for(let x=-64;x<W+64;x+=64){g.beginPath();if(g.roundRect)g.roundRect(x-off,GY+56,32,7,3);else g.rect(x-off,GY+56,32,7);g.fill()}
    bumps.forEach(b=>{
      g.fillStyle=b.big?'#161a29':'#20263a';
      g.beginPath();g.ellipse(b.x,GY+4,b.r,b.r*0.5,0,0,7);g.fill();
      g.fillStyle='#4a5378';g.beginPath();g.ellipse(b.x,GY,b.r*0.62,b.r*0.26,0,0,7);g.fill();
    });
    spl.forEach(s2=>{g.fillStyle='rgba(120,200,255,'+Math.max(0,Math.min(1,s2.life))+')';g.beginPath();g.arc(s2.x,s2.y,s2.r,0,7);g.fill()});
    const baseY=GY-6,CH=106,TW=78,BW=54;
    const surfY=baseY-CH*Math.max(0,Math.min(1,level))*0.92;
    g.save();
    g.translate(cx,baseY);g.rotate(ang);
    g.beginPath();g.moveTo(-BW/2,0);g.lineTo(BW/2,0);g.lineTo(TW/2,-CH);g.lineTo(-TW/2,-CH);g.closePath();
    g.clip();
    g.fillStyle='rgba(255,255,255,.13)';g.fillRect(-TW/2,-CH,TW,CH);
    g.setTransform(1,0,0,1,0,0);
    g.fillStyle='rgba(86,178,255,.92)';g.fillRect(0,surfY,W,baseY-surfY+8);
    g.fillStyle='rgba(190,235,255,.95)';g.fillRect(0,surfY-3,W,3);
    g.restore();
    g.save();
    g.translate(cx,baseY);g.rotate(ang);
    g.strokeStyle='rgba(255,255,255,.62)';g.lineWidth=3;
    g.beginPath();g.moveTo(-BW/2,0);g.lineTo(BW/2,0);g.lineTo(TW/2,-CH);g.lineTo(-TW/2,-CH);g.closePath();g.stroke();
    g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=6;
    g.beginPath();g.moveTo(-BW/2+6,-8);g.lineTo(BW/2-6,-8);g.stroke();
    g.restore();
    g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(cx,GY+3,44,7,0,0,7);g.fill();
    g.fillStyle='#c98f12';g.beginPath();if(g.roundRect)g.roundRect(cx-38,GY-4,76,11,5);else g.rect(cx-38,GY-4,76,11);g.fill();
    if(Math.abs(ang)>0.28){
      g.fillStyle='rgba(255,90,90,'+Math.min(.45,(Math.abs(ang)-0.28)*1.5)+')';g.fillRect(0,0,W,H);
    }
    if(over){
      g.fillStyle='rgba(8,10,20,.64)';g.fillRect(0,0,W,H);
    }
  };

  const recLine=()=>rec?'أحسن مسافة ليك':(prevBest>0?'أحسن مسافة قبل كده: '+prevBest+' متر':'لسه مفيش مسافة مسجلة');
  const verdict=()=>dist>=200?'مشّاء ثابت':(dist>=80?'مش وحش':'محتاج تدريب');
  const shareLine=()=>'كوب الميّة: وصلت '+Math.floor(dist)+' متر من غير ما أسكّب في الفحل جيمنج';
  const hideCard=()=>{const c=$('#cwEnd',el);if(c){c.style.display='none';c.innerHTML=''}};
  const showCard=()=>{
    const c=$('#cwEnd',el);
    if(!c)return;
    c.innerHTML='<div class="panel" style="padding:14px;text-align:center;margin-bottom:10px">'+
      '<div class="big gold">سكّبت الميّة</div>'+
      '<div class="big" style="margin-top:2px">'+verdict()+'</div>'+
      '<div class="big gold" style="margin-top:2px">وصلت '+Math.floor(dist)+' متر</div>'+
      '<div style="margin-top:4px;font-size:13px">'+recLine()+'</div>'+
      '<div class="row" style="gap:8px;margin-top:10px">'+
        '<button class="btn" id="cwAg" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'+
        '<button class="btn alt" id="cwSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
      '</div></div>';
    c.style.display='';
    const a=$('#cwAg',el);if(a)a.onclick=()=>reset();
    const s=$('#cwSh',el);if(s)s.onclick=()=>shareResult('watercup',shareLine());
    try{window.scrollTo(0,0)}catch(x){}
  };

  const saveBest=()=>{
    if(dist>prevBest&&dist>1){
      rec=true;best=Math.floor(dist);
      try{store.set('cupbest',best)}catch(e){}
    }
  };

  const reset=()=>{
    saveBest();
    cx=W/2;tx=W/2;px=cx;ang=0;level=1;dist=0;over=false;msg='';bumps=[];spl=[];spawn=0.6;rec=false;
    prevBest=store.get('cupbest',0)||0;best=prevBest;
    hideCard();
    const d=$('#cwm',el);if(d)d.style.display='';
    upd();draw();
  };

  const step=dt=>{
    if(over)return;
    dist+=SPD*dt/10;
    const prev=cx;
    cx+=(tx-cx)*Math.min(1,dt*8);
    cx=Math.max(52,Math.min(W-52,cx));
    const vx=(cx-prev)/Math.max(dt,0.001);
    const target=Math.max(-0.5,Math.min(0.5,-vx*0.0016));
    ang+=(target-ang)*Math.min(1,dt*7);
    const spill=Math.max(0,Math.abs(ang)-0.26);
    if(spill>0){
      level-=spill*dt*1.7;
      if(Math.random()<0.5)spl.push({x:cx+(Math.random()*30-15),y:GY-30,life:0.8,r:2+Math.random()*3});
    }
    spl=spl.map(s=>({x:s.x,y:s.y+s.life*40,life:s.life-dt*1.6,r:s.r})).filter(s=>s.life>0);
    spawn-=dt;
    if(spawn<=0){
      spawn=Math.max(0.34,0.95-dist*0.0022);
      bumps.push({x:W+40,r:16+Math.random()*14,big:Math.random()<0.3,hit:false});
    }
    bumps.forEach(b=>{
      b.x-=SPD*dt;
      if(!b.hit&&Math.abs(b.x-cx)<b.r*0.7){
        b.hit=true;
        ang+= (Math.random()<0.5?-1:1)*(b.big?0.26:0.15);
        level-=b.big?0.045:0.02;
        spl.push({x:cx,y:GY-34,life:0.9,r:4});
      }
    });
    bumps=bumps.filter(b=>b.x>-60);
    if(level<=0){
      level=0;over=true;rec=false;
      saveBest();
      msg='سكّبت الميّة';
      const d=$('#cwm',el);if(d)d.style.display='none';
      upd();draw();showCard();
      return;
    }
    upd();draw();
  };

  const ptOf=e=>{const r=cv.getBoundingClientRect();return (e.clientX-r.left)*W/r.width};
  cv.addEventListener('pointerdown',e=>{e.preventDefault();if(over)return;tx=ptOf(e)});
  cv.addEventListener('pointermove',e=>{e.preventDefault();if(over)return;if(e.buttons||e.pointerType!=='mouse')tx=ptOf(e)});
  cv.addEventListener('pointerup',e=>{if(over)return;tx=ptOf(e)});
  $('#cwr',el).onclick=()=>reset();

  every(24,()=>{if(paused)return;step(0.024)});

  window.__cup=()=>({st:()=>({level,dist,cx,tx,ang,over,msg,best,prevBest,rec,bumps:bumps.length}),
    level:()=>level,dist:()=>dist,over:()=>over,best:()=>best,prevBest:()=>prevBest,rec:()=>rec,ang:()=>ang,
    verdict,recLine,shareLine,
    step:dt=>{step(dt||0.024)},steps:n=>{for(let i=0;i<(n||1)&&!over;i++)step(0.024)},
    setTarget:x=>{tx=x},setLevel:v=>{level=v;upd();draw()},
    reset:()=>{reset()},
    pause:()=>{paused=true},resume:()=>{paused=false},
    bumpsAt:()=>bumps.map(b=>({x:b.x,r:b.r,big:b.big,hit:b.hit})),
    card:()=>{const c=$('#cwEnd',el);return !!c&&c.style.display!=='none'},
    cardText:()=>{const c=$('#cwEnd',el);return c?c.textContent:''},
    cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='cwEnd',
    hasShare:()=>!!$('#cwSh',el),
    share:()=>{const b=$('#cwSh',el);if(b){b.click();return true}return false},
    again:()=>{const b=$('#cwAg',el);if(b){b.click();return true}return false},
    restartBtn:()=>$('#cwr',el),
    hud:()=>({l:$('#cwL',el)?$('#cwL',el).textContent:'',d:$('#cwD',el)?$('#cwD',el).textContent:'',b:$('#cwB',el)?$('#cwB',el).textContent:''}),
    msgShown:()=>{const d=$('#cwm',el);return !!d&&d.style.display!=='none'},
    canvas:()=>cv,clientOf:x=>{const r=cv.getBoundingClientRect();return{x:r.left+x*(r.width/W),y:r.top+0.5*r.height}},
    draw:()=>draw()});

  reset();
});
