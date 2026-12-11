/* ===== الشاورما ===== */
add('shawarma','الشاورما','🌯','ألعاب سرعة','رتّب مكونات الشاورما زي الطلب بالظبط — لو غلط الطلب بيخرب والوقت بينقص',el=>{
  const W=640,H=700,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const ING=[
    {n:'لحمة',c:'#8b4a2b',d:'#6d3720'},
    {n:'طحينة',c:'#e8dcc0',d:'#cdbc9a'},
    {n:'مخلل',c:'#7fa650',d:'#62813c'},
    {n:'بصل',c:'#b58fd0',d:'#9873b4'},
    {n:'طماطم',c:'#d94f3d',d:'#b03a2b'},
    {n:'شطة',c:'#e8a33d',d:'#c4852a'}
  ];
  const BW=188,BH=82;
  const BTN=[{x:24,y:512},{x:226,y:512},{x:428,y:512},
             {x:24,y:604},{x:226,y:604},{x:428,y:604}];
  const CX=320,TOP=190,BOT=496,HW=102;
  let best=store.get('shwbest',0)||0;
  let score=0,left=60,started=false,over=false,level=1,ordersDone=0,
      order=[],progress=0,resT=0,msg='رتّب المكونات زي الطلب',
      pops=[],flash=0,flashCol='#8ef0a0',t=0,lastUpd=0,newBest=false,
      clock=Date.now(),loopOn=true;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>طلبات جاهزة <b class="gold" id="shs" style="font-size:19px">0</b></span>
    <span>الوقت <b id="sht" style="font-size:19px">60</b></span>
    <span>المرحلة <b class="gold" id="shl" style="font-size:19px">1</b></span></div>
  <div class="row"><canvas id="shcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#241a14;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="shh">رتّب المكونات زي الطلب</div>`;
  const cv=$('#shcv',el),g=cv.getContext('2d');

  const upd=()=>{const a=$('#shs',el);if(a)a.textContent=score;
    const b=$('#sht',el);if(b)b.textContent=Math.max(0,Math.ceil(left));
    const c=$('#shl',el);if(c)c.textContent=level;
    const d=$('#shh',el);if(d)d.textContent=over?'خلص الوقت — دوس تاني':msg};

  const newOrder=()=>{
    const len=Math.min(6,3+Math.floor((level-1)/2));
    order=[];
    for(let i=0;i<len;i++){
      let k=Math.floor(rr(0,ING.length));
      if(i>=2&&order[i-1]===k&&order[i-2]===k)k=(k+2+Math.floor(rr(0,4)))%ING.length;
      order.push(k);
    }
    progress=0;resT=0;
    msg='رتّب '+len+' مكونات بالترتيب';
    upd();
  };

  const reset=()=>{score=0;left=60;started=false;over=false;level=1;ordersDone=0;
    progress=0;resT=0;pops=[];flash=0;t=0;newBest=false;
    newOrder();msg='رتّب المكونات زي الطلب';upd()};

  const tapIng=i=>{
    if(over)return false;
    if(!started)started=true;
    if(resT>0)return false;
    if(i===order[progress]){
      progress++;
      pops.push({x:CX,y:462,txt:'تمام',life:.65,col:'#8ef0a0',sz:26});
      if(progress>=order.length){
        score++;ordersDone++;
        if(ordersDone%3===0)level++;
        flash=1;flashCol='#8ef0a0';
        newOrder();
        return true;
      }
      msg='باقي '+(order.length-progress);
      upd();return true;
    }
    left=Math.max(0,left-2);
    progress=0;resT=.9;flash=1;flashCol='#ff7a5c';
    pops.push({x:CX,y:404,txt:'غلط',life:1.1,col:'#ff9d7a',sz:36});
    msg='غلط! الطلب خرب (-٢ ثانية)';
    upd();return false;
  };

  const step=dt=>{
    if(!loopOn)return;
    t+=dt;
    if(started&&!over){
      left-=dt;
      if(left<=0){left=0;over=true;
        if(score>best){best=score;store.set('shwbest',best);newBest=true}
        upd()}
    }
    if(resT>0)resT=Math.max(0,resT-dt);
    for(const p of pops){p.y-=40*dt;p.life-=dt*1.2}
    pops=pops.filter(p=>p.life>0);
    if(flash>0)flash=Math.max(0,flash-dt*2);
    if(t-lastUpd>.12){lastUpd=t;upd()}
  };

  const drawWrap=()=>{
    g.fillStyle='rgba(0,0,0,.30)';
    g.beginPath();g.ellipse(CX,BOT+18,98,17,0,0,TAU);g.fill();
    // board
    g.fillStyle='#6b4a2c';
    g.beginPath();g.roundRect(CX-170,BOT+2,340,34,14);g.fill();
    g.fillStyle='rgba(255,255,255,.10)';
    g.beginPath();g.roundRect(CX-170,BOT+2,340,8,6);g.fill();
    // pita body
    g.beginPath();
    g.moveTo(CX-HW,TOP);
    g.lineTo(CX+HW,TOP);
    g.lineTo(CX+74,BOT-26);
    g.quadraticCurveTo(CX,BOT+18,CX-74,BOT-26);
    g.closePath();
    const pg=g.createLinearGradient(CX-HW,TOP,CX+HW,BOT);
    pg.addColorStop(0,'#f2ddb6');pg.addColorStop(.5,'#e7cb9c');pg.addColorStop(1,'#d5b482');
    g.fillStyle=pg;g.fill();
    g.strokeStyle='#b18f5e';g.lineWidth=3;g.stroke();
    // inner opening
    g.fillStyle='rgba(96,68,38,.55)';
    g.beginPath();g.ellipse(CX,TOP+4,HW-6,11,0,0,TAU);g.fill();
    g.fillStyle='rgba(255,255,255,.22)';
    g.beginPath();g.ellipse(CX,TOP+2,HW-14,6,0,0,TAU);g.fill();
    // layers
    if(progress>0&&order.length){
      g.save();
      g.beginPath();
      g.moveTo(CX-HW+5,TOP+8);
      g.lineTo(CX+HW-5,TOP+8);
      g.lineTo(CX+70,BOT-28);
      g.quadraticCurveTo(CX,BOT+10,CX-70,BOT-28);
      g.closePath();
      g.clip();
      const band=(BOT-TOP-56)/order.length;
      for(let j=0;j<progress;j++){
        const c=ING[order[j]];
        const y1=BOT-52-band*(j+1);
        g.fillStyle=c.c;g.fillRect(CX-110,y1,220,band+2);
        g.fillStyle='rgba(255,255,255,.16)';g.fillRect(CX-110,y1,220,3);
        g.fillStyle='rgba(0,0,0,.10)';g.fillRect(CX-110,y1+band-1,220,2);
      }
      g.restore();
    }
    // folded tip
    g.fillStyle='rgba(150,116,74,.55)';
    g.beginPath();
    g.moveTo(CX-74,BOT-26);
    g.quadraticCurveTo(CX,BOT+18,CX+74,BOT-26);
    g.quadraticCurveTo(CX,BOT-2,CX-74,BOT-26);
    g.closePath();g.fill();
    // shine
    g.fillStyle='rgba(255,255,255,.18)';
    g.beginPath();
    g.moveTo(CX-HW+12,TOP+6);g.lineTo(CX-HW+40,TOP+6);
    g.lineTo(CX-24,BOT-34);g.lineTo(CX-48,BOT-40);g.closePath();g.fill();
    // side highlight ring
    g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2;
    g.beginPath();g.moveTo(CX-HW,TOP);g.lineTo(CX-HW+4,TOP+6);g.stroke();
  };

  const drawTicket=()=>{
    g.fillStyle='rgba(252,250,244,.96)';
    g.beginPath();g.roundRect(20,16,W-40,116,16);g.fill();
    g.fillStyle='rgba(0,0,0,.07)';
    g.beginPath();g.roundRect(20,16,W-40,34,16);g.fill();
    g.direction='rtl';g.textAlign='center';g.font='bold 19px system-ui';
    g.fillStyle='#243044';g.fillText('الطلب',66,42);
    g.font='bold 17px system-ui';
    g.fillStyle='#7a6a55';g.fillText(progress+'/'+order.length,566,42);
    const n=Math.max(1,order.length);
    const sp=Math.min(78,440/n);
    for(let j=0;j<n;j++){
      const cxp=588-j*sp,cyp=100,r=25;
      const done=j<progress;
      const c=ING[order[j]];
      g.fillStyle=c.c;
      g.beginPath();g.arc(cxp,cyp,r,0,TAU);g.fill();
      g.strokeStyle=done?'#3fae61':'rgba(36,48,68,.35)';
      g.lineWidth=done?4:2;
      g.beginPath();g.arc(cxp,cyp,r,0,TAU);g.stroke();
      if(done){
        g.strokeStyle='#ffffff';g.lineWidth=5;g.lineCap='round';
        g.beginPath();g.moveTo(cxp-8,cyp+1);g.lineTo(cxp-2,cyp+8);g.lineTo(cxp+9,cyp-7);g.stroke();
      }else{
        g.direction='ltr';g.textAlign='center';g.fillStyle='rgba(255,255,255,.92)';
        g.font='bold 20px system-ui';
        g.fillText(String(j+1),cxp,cyp+7);
      }
    }
  };

  const drawBtn=(i)=>{
    const b=BTN[i],c=ING[i];
    const bg=g.createLinearGradient(0,b.y,0,b.y+BH);
    bg.addColorStop(0,'#3a4a66');bg.addColorStop(1,'#26334a');
    g.fillStyle=bg;
    g.beginPath();g.roundRect(b.x,b.y,BW,BH,16);g.fill();
    g.strokeStyle='rgba(255,255,255,.16)';g.lineWidth=2;g.stroke();
    g.fillStyle=c.c;
    g.beginPath();g.arc(b.x+42,b.y+BH/2,25,0,TAU);g.fill();
    g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=2;
    g.beginPath();g.arc(b.x+42,b.y+BH/2,25,0,TAU);g.stroke();
    g.direction='rtl';g.textAlign='center';g.font='bold 23px system-ui';
    g.fillStyle='#ffffff';
    g.fillText(c.n,b.x+BW/2+22,b.y+BH/2+9);
  };

  const draw=()=>{
    g.clearRect(0,0,W,H);
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#33241a');bg.addColorStop(1,'#1d130d');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    for(let i=0;i<8;i++){
      g.fillStyle=i%2?'rgba(255,255,255,.02)':'rgba(0,0,0,.08)';
      g.fillRect(0,i*90,W,44);
    }
    drawTicket();
    drawWrap();
    for(let i=0;i<6;i++)drawBtn(i);
    for(const p of pops){
      g.globalAlpha=Math.min(1,p.life);g.fillStyle=p.col;
      g.direction='rtl';g.textAlign='center';g.font='bold '+p.sz+'px system-ui';
      g.fillText(p.txt,p.x,p.y);g.globalAlpha=1;
    }
    if(flash>0){g.fillStyle=flashCol;g.globalAlpha=flash*.10;g.fillRect(0,0,W,H);g.globalAlpha=1}
    if(!started&&!over){
      g.fillStyle='rgba(12,8,5,.78)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 38px system-ui';g.fillText('الشاورما',W/2,286);
      g.fillStyle='rgba(255,255,255,.9)';g.font='bold 19px system-ui';
      g.fillText('الطلب فوق بيوريك المكونات بالترتيب',W/2,338);
      g.fillText('دوس على المكونات بنفس الترتيب',W/2,370);
      g.fillText('لو غلط الطلب بيخرب والوقت بينقص ثانيتين',W/2,402);
      g.fillStyle='#ffd166';g.font='bold 23px system-ui';g.fillText('دوس عشان تبدأ',W/2,462);
    }
    if(over){
      g.fillStyle='rgba(12,8,5,.86)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 56px system-ui';g.fillText(score,W/2,296);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('طلب جاهز',W/2,338);
      g.fillStyle='#ffffff';g.font='bold 20px system-ui';g.fillText('وصلت مرحلة '+level,W/2,382);
      g.fillStyle=newBest?'#8ef0a0':'rgba(255,255,255,.7)';g.font='bold 18px system-ui';
      g.fillText(newBest?'أحسن نتيجة ليك':'أحسن: '+best,W/2,420);
      g.fillStyle='#ffffff';g.font='bold 22px system-ui';g.fillText('دوس تاني',W/2,478);
    }
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(over){reset();return}
    const [x,y]=pos(e);
    for(let i=0;i<6;i++){
      const b=BTN[i];
      if(x>=b.x&&x<=b.x+BW&&y>=b.y&&y<=b.y+BH){tapIng(i);return}
    }
    if(!started){started=true;upd()}
  });

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__sh={score:()=>score,left:()=>left,over:()=>over,best:()=>best,level:()=>level,
    started:()=>started,order:()=>order.slice(),progress:()=>progress,msg:()=>msg,
    tapIng,reset,render:draw,newOrder,
    setOrder:a=>{order=a.slice();progress=0;resT=0;upd()},
    setTime:v=>{left=v;started=true;upd()},
    btn:i=>BTN[i],
    step:k=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    off:()=>{loopOn=false},on:()=>{loopOn=true;clock=Date.now()}};
});
