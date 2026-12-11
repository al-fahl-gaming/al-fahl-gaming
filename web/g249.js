/* ===== صيد الأشباح ===== */
add('ghosts','صيد الأشباح','👻','ألعاب مهارة','حرّك الكشاف على الأشباح ودوس عليها وهي في النور، في الضلمة مش بتتشاف',el=>{
  const W=640,H=700,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const pl=(n,one,two,many)=>{if(n===0)return many;const m=n%100;if(n===1)return one;if(n===2)return two;if(m>=3&&m<=10)return many;return one};
  const LX=320,LY=672,CONE=0.42,RANGE=620;
  let best=store.get('ghbest',0)||0;
  let score=0,left=60,started=false,over=false,level=1,
      ghosts=[],puffs=[],pops=[],flash=0,flashCol='#8ef0a0',msg='حرّك الكشاف على شبح ودوس عليه',
      fx=320,fy=380,clock=Date.now(),loopOn=true,newBest=false;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>صيد <b class="gold" id="ghs" style="font-size:19px">0</b></span>
    <span>الوقت <b id="ght" style="font-size:19px">60</b></span>
    <span>المرحلة <b class="gold" id="ghl" style="font-size:19px">1</b></span></div>
  <div class="row"><canvas id="ghcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#080b14;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="ghh">حرّك الكشاف على شبح ودوس عليه</div>
  <div style="max-width:400px;margin:8px auto 0;background:rgba(255,255,255,.09);border-radius:8px;padding:4px;box-sizing:border-box"><div id="ghbf" style="height:9px;border-radius:6px;background:linear-gradient(90deg,#7fe0a8,#ffd166);width:100%"></div></div>
  <div id="ghend" class="panel pop" hidden style="max-width:400px;margin:10px auto 0;text-align:center">
    <div id="ghsc" class="big good"></div>
    <div id="ghrec" class="muted" style="margin-top:4px"></div>
    <div class="row" style="gap:8px;margin-top:10px">
      <button class="btn" id="ghagain" style="flex:1 1 0;white-space:nowrap">العب تاني</button>
      <button class="btn alt" id="ghshare" style="flex:1 1 0;white-space:nowrap">شارك نتيجتك</button></div>
  </div>`;
  const cv=$('#ghcv',el),g=cv.getContext('2d');
  let lastSec=-1;
  const barUpd=()=>{const f=$('#ghbf');if(!f)return;
    const p2=Math.max(0,Math.min(100,left/60*100));f.style.width=p2+'%';
    f.style.background=left<=10?'linear-gradient(90deg,#ff8a8a,#ff5252)':'linear-gradient(90deg,#7fe0a8,#ffd166)';
    const s2=Math.max(0,Math.ceil(left));
    if(s2!==lastSec){lastSec=s2;const b=$('#ght');if(b)b.textContent=s2}};
  const scoreLine=()=>`صطت ${score} ${pl(score,'شبح','شبحين','أشباح')} ووصلت مرحلة ${level}`;
  const upd=()=>{const a=$('#ghs',el);if(a)a.textContent=score;
    const b=$('#ght',el);if(b)b.textContent=Math.max(0,Math.ceil(left));
    const c=$('#ghl',el);if(c)c.textContent=level;
    const d=$('#ghh',el);if(d)d.textContent=over?'خلص الوقت':msg;
    barUpd();
    const card=$('#ghend');
    if(card){
      if(over){card.hidden=false;
        const sc=$('#ghsc');if(sc)sc.textContent=scoreLine();
        const rc=$('#ghrec');if(rc)rc.textContent=(newBest?'رقم جديد: '+best+' '+pl(best,'شبح','شبحين','أشباح'):'أحسن نتيجة: '+best+' '+pl(best,'شبح','شبحين','أشباح'));
      } else card.hidden=true;
    }
  };

  const dir=()=>Math.atan2(fy-LY,fx-LX);
  const inCone=(x,y)=>{
    const d=Math.hypot(x-LX,y-LY);
    if(d>RANGE)return false;
    let a=Math.atan2(y-LY,x-LX)-dir();
    while(a>Math.PI)a-=TAU;
    while(a<-Math.PI)a+=TAU;
    return Math.abs(a)<CONE;
  };
  const newGhost=()=>{
    const sp=42+level*9;
    return {x:rr(70,W-70),y:rr(110,600),vx:rr(-sp,sp),vy:rr(-sp,sp),r:26,ph:rr(0,TAU)};
  };
  const reset=()=>{score=0;left=60;started=false;over=false;level=1;ghosts=[];puffs=[];pops=[];
    flash=0;newBest=false;fx=320;fy=380;
    const card=$('#ghend');if(card)card.hidden=true;
    for(let i=0;i<4;i++)ghosts.push(newGhost());
    msg='حرّك الكشاف على شبح ودوس عليه';upd()};

  const catchAt=(x,y)=>{
    if(over)return false;
    if(!started){started=true;msg='كمّل، الشبح لازم يكون في النور'}
    for(let i=0;i<ghosts.length;i++){
      const gh=ghosts[i];
      if(Math.hypot(gh.x-x,gh.y-y)<44){
        if(!inCone(gh.x,gh.y)){msg='مش في النور، حرّك الكشاف عليه';upd();return false}
        score++;flash=1;flashCol='#8ef0a0';
        pops.push({x:gh.x,y:gh.y-30,txt:'+1',life:1,col:'#8ef0a0',sz:28});
        for(let k=0;k<14;k++)puffs.push({x:gh.x,y:gh.y,vx:rr(-150,150),vy:rr(-170,40),life:1,r:rr(2,6)});
        ghosts.splice(i,1);
        ghosts.push(newGhost());
        if(score%5===0){level++;ghosts.push(newGhost())}
        msg='مسكت واحد!';
        upd();return true;
      }
    }
    return false;
  };

  const step=dt=>{
    if(!loopOn)return;
    if(started&&!over){
      left-=dt;
      if(left<=0){left=0;over=true;
        if(score>best){best=score;store.set('ghbest',best);newBest=true}
        upd()}
    }
    for(const gh of ghosts){
      gh.x+=gh.vx*dt;gh.y+=gh.vy*dt;gh.ph+=dt*2;
      if(gh.x<70){gh.x=70;gh.vx=Math.abs(gh.vx)}
      if(gh.x>W-70){gh.x=W-70;gh.vx=-Math.abs(gh.vx)}
      if(gh.y<110){gh.y=110;gh.vy=Math.abs(gh.vy)}
      if(gh.y>610){gh.y=610;gh.vy=-Math.abs(gh.vy)}
    }
    for(const p of puffs){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=220*dt;p.life-=dt*1.4}
    puffs=puffs.filter(p=>p.life>0);
    for(const p of pops){p.y-=44*dt;p.life-=dt*1.15}
    pops=pops.filter(p=>p.life>0);
    if(flash>0)flash=Math.max(0,flash-dt*2.2);
  };

  const drawGhost=(gh,lit)=>{
    g.save();g.globalAlpha=lit?1:0.12;g.translate(gh.x,gh.y+Math.sin(gh.ph)*4);
    const r=gh.r;
    g.fillStyle=lit?'#e8eeff':'#8f9ac0';
    g.beginPath();
    g.arc(0,-4,r,Math.PI,0);
    g.lineTo(r,r*0.75);
    for(let k=0;k<4;k++){
      const x1=r-(k*2+1)*(r/4),x2=r-(k*2+2)*(r/4);
      g.quadraticCurveTo((x1+x2)/2,r*(k%2?0.35:1.05),x2,r*0.75);
    }
    g.closePath();g.fill();
    if(lit){
      g.fillStyle='#1a2038';
      g.beginPath();g.arc(-9,-8,4.4,0,TAU);g.fill();
      g.beginPath();g.arc(9,-8,4.4,0,TAU);g.fill();
      g.beginPath();g.arc(0,3,4,0,Math.PI);g.fill();
      g.fillStyle='rgba(255,255,255,.55)';
      g.beginPath();g.ellipse(-10,-18,6,4,-0.5,0,TAU);g.fill();
    }
    g.restore();
  };

  const draw=()=>{
    g.clearRect(0,0,W,H);
    g.fillStyle='#080b14';g.fillRect(0,0,W,H);
    const fl=g.createLinearGradient(0,H-140,0,H);
    fl.addColorStop(0,'rgba(60,80,130,0)');fl.addColorStop(1,'rgba(60,80,130,.22)');
    g.fillStyle=fl;g.fillRect(0,H-140,W,140);

    for(const gh of ghosts)drawGhost(gh,inCone(gh.x,gh.y));

    const a0=dir()-CONE,a1=dir()+CONE;
    const lg=g.createRadialGradient(LX,LY,20,LX,LY,RANGE);
    lg.addColorStop(0,'rgba(255,245,200,.42)');
    lg.addColorStop(.55,'rgba(255,235,160,.20)');
    lg.addColorStop(1,'rgba(255,230,150,0)');
    g.fillStyle=lg;
    g.beginPath();g.moveTo(LX,LY);
    g.arc(LX,LY,RANGE,a0,a1);g.closePath();g.fill();
    g.fillStyle='#2b3550';
    g.beginPath();g.roundRect(LX-26,LY-6,52,20,8);g.fill();
    g.fillStyle='rgba(255,240,180,.85)';
    g.beginPath();g.arc(LX,LY-4,10,0,TAU);g.fill();

    for(const p of puffs){
      g.globalAlpha=Math.max(0,p.life);g.fillStyle='#dfe7ff';
      g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill();g.globalAlpha=1;
    }
    for(const p of pops){
      g.globalAlpha=Math.min(1,p.life);g.fillStyle=p.col;
      g.direction='rtl';g.textAlign='center';g.font='bold '+p.sz+'px system-ui';
      g.fillText(p.txt,p.x,p.y);g.globalAlpha=1;
    }
    if(flash>0){g.fillStyle=flashCol;g.globalAlpha=flash*.1;g.fillRect(0,0,W,H);g.globalAlpha=1}

    if(!started&&!over){
      g.fillStyle='rgba(4,6,12,.72)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 34px system-ui';g.fillText('صيد الأشباح',W/2,300);
      g.fillStyle='rgba(255,255,255,.86)';g.font='bold 17px system-ui';
      g.fillText('حرّك الكشاف بصباعك',W/2,344);
      g.fillText('ودوس على الشبح وهو في النور',W/2,374);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('دوس عشان تبدأ',W/2,440);
    }
    if(over){
      g.fillStyle='rgba(4,6,12,.55)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';
      g.fillStyle='#ffd166';g.font='bold 26px system-ui';g.fillText('خلص الوقت',W/2,H/2);
    }
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(over){reset();return}
    const [x,y]=pos(e);
    const onGhost=ghosts.some(gh=>Math.hypot(gh.x-x,gh.y-y)<44);
    if(onGhost){catchAt(x,y)}
    else{fx=x;fy=y}
    if(!started){started=true;upd()}
  });
  cv.addEventListener('pointermove',e=>{
    if(e.cancelable)e.preventDefault();
    const [x,y]=pos(e);
    fx=x;fy=y;
  });

  const againBtn=$('#ghagain');if(againBtn)againBtn.onclick=()=>reset();
  const shareBtn=$('#ghshare');if(shareBtn)shareBtn.onclick=()=>shareResult('ghosts','صيد الأشباح · '+scoreLine());
  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);barUpd();draw()});

  window.__gh={score:()=>score,left:()=>left,over:()=>over,level:()=>level,best:()=>best,
    started:()=>started,ghosts:()=>ghosts.map(x=>({x:x.x,y:x.y})),light:()=>({fx,fy}),
    inCone,catchAt,setLight:(x,y)=>{fx=x;fy=y},
    addGhost:(x,y)=>{const gh=newGhost();gh.x=x;gh.y=y;gh.vx=0;gh.vy=0;ghosts.push(gh);return gh},
    clearGhosts:()=>{ghosts=[]},
    reset,render:draw,
    setTime:v=>{left=v;started=true},
    step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    off:()=>{loopOn=false},on:()=>{loopOn=true;clock=Date.now()}};
});
