/* ===== سباق السرعة ===== */
add('dragrace','سباق السرعة','🏁','ألعاب سرعة','دوس تنقل الغيار في الوقت الصح — أول ما المؤشر يدخل المنطقة الخضرا اضغط عشان تجيب الغيار وأنت أسرع',el=>{
  const W=640,H=700,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const DIST=400,GEARS=[0,22,38,52,66,80];
  let best=store.get('drbest',0)||0;
  let d=0,v=0,gear=1,rpm=900,rival=0,rivalV=0,over=false,win=false,started=false,
      t=0,rivalT=0,msg='دوس عشان تبدأ',pops=[],smoke=[],shake=0,flash=0,
      clock=Date.now(),loopOn=true,newBest=false,launch=0,perfect=0,cardShown=false,cardInfo=null;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>الغيار <b class="gold" id="drs" style="font-size:19px">1</b></span>
    <span>السرعة <b id="drv" style="font-size:19px">0</b></span>
    <span>أحسن <b class="gold" id="drb" style="font-size:19px">0</b></span></div>
  <div class="row"><canvas id="drcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0a0f1c;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="drh">دوس عشان تبدأ</div>`;
  const cv=$('#drcv',el),g=cv.getContext('2d');
  const upd=()=>{const a=$('#drs',el);if(a)a.textContent=gear;
    const b=$('#drv',el);if(b)b.textContent=Math.round(v*3.6);
    const c=$('#drb',el);if(c)c.textContent=best?best.toFixed(2):'0';
    const h=$('#drh',el);if(h)h.textContent=msg};

  const reset=()=>{d=0;v=0;gear=1;rpm=900;rival=0;rivalV=0;over=false;win=false;started=false;
    t=0;rivalT=0;pops=[];smoke=[];shake=0;flash=0;newBest=false;launch=0;perfect=0;
    cardShown=false;const oc=$('#drCard',el);if(oc)oc.remove();
    msg='دوس عشان تبدأ';upd()};

  const showCard=(won)=>{
    if(cardShown)return;
    cardShown=true;
    const old=$('#drCard',el);if(old)old.remove();
    const time=t.toFixed(2)+' ثانية';
    const l='وقتك '+time;
    const r=newBest?'أحسن وقت ليك!':(best?'أحسن وقت: '+best.toFixed(2)+' ثانية':'أول مرة تسوق');
    cardInfo={t:won?'كسبت السباق!':'خسرت السباق',l:l,r:r,s:(won?'كسبت':'خسرت')+' في '+time};
    const d2=document.createElement('div');
    d2.id='drCard';d2.className='panel';
    d2.style.cssText='margin:0 0 8px;text-align:center;padding:10px 8px';
    d2.innerHTML='<div class="gold" style="font-size:17px;font-weight:700">'+cardInfo.t+'</div>'
      +'<div style="font-size:14px;margin-top:4px">'+cardInfo.l+'</div>'
      +'<div style="font-size:12.5px;color:#bda9ff;margin-top:2px">'+cardInfo.r+'</div>'
      +'<div style="display:flex;gap:8px;margin-top:9px">'
      +'<button class="btn" id="drNw" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">العب تاني</button>'
      +'<button class="btn alt" id="drSh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">شارك نتيجتك</button>'
      +'</div>';
    el.insertBefore(d2,el.firstChild);
    const nw=$('#drNw',el);if(nw)nw.onclick=()=>{reset();draw()};
    const sh=$('#drSh',el);if(sh)sh.onclick=()=>shareResult('dragrace','سباق السرعة · '+cardInfo.s);
  };

  /* ---------- رسم ---------- */
  const drawScene=()=>{
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#0a0f1c');bg.addColorStop(.5,'#141a2e');bg.addColorStop(1,'#0b0d16');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    for(let i=0;i<26;i++){
      const x=(i*53)%W,y=70+((i*37)%120);
      g.fillStyle=i%3?'rgba(255,214,140,.16)':'rgba(120,200,255,.14)';
      g.fillRect(x,y,6,26);
    }
    g.fillStyle='#131a2b';g.fillRect(0,300,W,92);
    for(let i=0;i<40;i++){
      g.fillStyle=i%2?'rgba(255,255,255,.05)':'rgba(255,255,255,.02)';
      g.fillRect(i*16,300,14,92);
    }
    g.fillStyle='#1a1526';g.fillRect(0,420,W,H-420);
    g.fillStyle='#241d33';g.fillRect(0,420,W,8);
    const off=(d*3)%80;
    for(let i=-1;i<10;i++){
      const x=i*80-off;
      g.fillStyle='rgba(255,255,255,.10)';g.fillRect(x,552,46,6);
    }
    for(let i=0;i<12;i++){
      g.fillStyle=i%2?'#ffffff':'#111';
      g.fillRect(596,420+i*20,26,20);
    }
  };

  const drawCar=(x,y,col,dark,sc)=>{
    g.save();g.translate(x,y);g.scale(sc,sc);
    g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(0,26,58,9,0,0,TAU);g.fill();
    // جسم
    const cg=g.createLinearGradient(0,-26,0,26);
    cg.addColorStop(0,col);cg.addColorStop(.55,col);cg.addColorStop(1,dark);
    g.fillStyle=cg;
    g.beginPath();
    g.moveTo(-58,6);g.quadraticCurveTo(-54,-14,-26,-16);
    g.lineTo(-6,-30);g.quadraticCurveTo(10,-34,22,-24);
    g.lineTo(44,-14);g.quadraticCurveTo(58,-10,58,4);
    g.lineTo(58,16);g.lineTo(-58,16);g.closePath();g.fill();
    // كابينة
    g.fillStyle='rgba(180,225,255,.75)';
    g.beginPath();g.moveTo(-12,-22);g.lineTo(-2,-29);g.lineTo(14,-27);g.lineTo(20,-20);g.closePath();g.fill();
    // عجلات
    g.fillStyle='#101014';
    [-34,36].forEach(wx=>{g.beginPath();g.arc(wx,18,14,0,TAU);g.fill();
      g.fillStyle='#3a3f4a';g.beginPath();g.arc(wx,18,6,0,TAU);g.fill();g.fillStyle='#101014'});
    // كشاف
    g.fillStyle='#fff6c8';g.fillRect(52,0,7,7);
    g.restore();
  };

  const drawGauge=()=>{
    const gcx=486,gy=168,R=78;
    g.fillStyle='rgba(8,10,18,.85)';g.beginPath();g.arc(gcx,gy,R+10,0,TAU);g.fill();
    g.strokeStyle='rgba(255,255,255,.15)';g.lineWidth=3;g.beginPath();g.arc(gcx,gy,R+10,0,TAU);g.stroke();
    // القوس
    const a0=Math.PI*0.82,a1=Math.PI*2.18;
    g.strokeStyle='rgba(255,255,255,.16)';g.lineWidth=10;
    g.beginPath();g.arc(gcx,gy,R,a0,a1);g.stroke();
    // المنطقة الخضرا
    g.strokeStyle='rgba(105,240,174,.85)';g.lineWidth=10;
    g.beginPath();g.arc(gcx,gy,R,a0+(a1-a0)*0.78,a1);g.stroke();
    // المؤشر
    const p=Math.max(0,Math.min(1,rpm/7000));
    const a=a0+(a1-a0)*p;
    g.strokeStyle=p>0.78?'#69f0ae':'#ffd166';g.lineWidth=4;g.lineCap='round';
    g.beginPath();g.moveTo(gcx,gy);g.lineTo(gcx+Math.cos(a)*(R-6),gy+Math.sin(a)*(R-6));g.stroke();
    g.fillStyle='#ffffff';g.beginPath();g.arc(gcx,gy,6,0,TAU);g.fill();
    g.direction='ltr';g.textAlign='center';
    g.fillStyle='#ffffff';g.font='bold 20px system-ui';g.fillText(Math.round(v*3.6),gcx,gy+38);
    g.fillStyle='rgba(255,255,255,.5)';g.font='bold 11px system-ui';g.fillText('KM/H',gcx,gy+54);
  };

  const draw=()=>{
    g.clearRect(0,0,W,H);
    g.save();
    if(shake>0)g.translate(rr(-2,2)*shake,rr(-2,2)*shake);
    drawScene();
    // عربيتنا
    drawCar(180,502,'#ff5252','#8a1f1f',1);
    // المنافس
    drawCar(180+(rival-d)*2.2,592,'#40c4ff','#124a63',1);
    for(const s of smoke){
      g.globalAlpha=Math.max(0,s.life)*0.5;g.fillStyle='#cfd8e3';
      g.beginPath();g.arc(s.x,s.y,s.r,0,TAU);g.fill();g.globalAlpha=1;
    }
    for(const p of pops){
      g.globalAlpha=Math.min(1,p.life);g.fillStyle=p.col;g.direction='ltr';
      g.font='bold '+p.sz+'px system-ui';g.textAlign='center';
      g.fillText(p.txt,p.x,p.y);g.globalAlpha=1;
    }
    // شريط التقدم
    g.fillStyle='rgba(0,0,0,.45)';
    if(g.roundRect)g.roundRect(60,398,520,14,7);else g.rect(60,398,520,14);
    g.fill();
    g.fillStyle='rgba(255,82,82,.9)';g.fillRect(62,400,516*Math.min(1,d/DIST),10);
    g.fillStyle='rgba(64,196,255,.75)';g.fillRect(62,400,516*Math.min(1,rival/DIST),4);
    drawGauge();
    g.restore();
    if(over&&!cardShown){
      g.fillStyle='rgba(0,0,0,.68)';g.fillRect(0,0,W,H);
      g.textAlign='center';
      g.fillStyle=win?'#8ef0a0':'#ff8a80';g.font='bold 34px system-ui';
      g.fillText(win?'كسبت':'خسرت',320,270);
      g.fillStyle='#ffffff';g.font='bold 40px system-ui';g.fillText(t.toFixed(2)+'s',320,330);
      g.fillStyle='rgba(255,255,255,.75)';g.font='bold 16px system-ui';
      g.fillText('أحسن وقت: '+(best?best.toFixed(2)+'s':'—'),320,368);
      g.fillStyle='#ffffff';g.font='bold 22px system-ui';g.fillText('دوس تاني',320,430);
    }
  };

  /* ---------- منطق ---------- */
  const gearMax=()=>GEARS[gear];

  const shift=()=>{
    if(over)return;
    if(!started){
      started=true;launch=0.35;msg='جيب الغيار في المنطقة الخضرا';v=6;return;
    }
    if(gear>=5){pops.push({x:320,y:470,txt:'آخر غيار',life:1,col:'#ffd166',sz:18});return}
    if(rpm>=5450){
      gear++;perfect++;
      v=Math.min(gearMax(),v*1.04);
      pops.push({x:320,y:470,txt:'تمام',life:1,col:'#8ef0a0',sz:22});
      beep(940,.05);flash=.4;
    }else{
      v*=0.86;
      pops.push({x:320,y:470,txt:'بدري',life:1,col:'#ff8a80',sz:20});
      beep(200,.08,'square');shake=.6;
    }
    upd();
  };

  const step=(dt)=>{
    if(!loopOn)return;
    for(const p of pops){p.y-=52*dt;p.life-=dt*1.15}
    pops=pops.filter(p=>p.life>0);
    for(const s of smoke){s.x-=90*dt;s.y-=24*dt;s.r+=22*dt;s.life-=dt*1.2}
    smoke=smoke.filter(s=>s.life>0);
    if(shake>0)shake=Math.max(0,shake-dt*3);
    if(flash>0)flash=Math.max(0,flash-dt*2);
    if(!started||over)return;

    t+=dt;rivalT+=dt;
    if(Math.floor(t*8)!==Math.floor((t-dt)*8))upd();
    // تعجيل
    const acc=gear===1?9:gear===2?6.5:gear===3?4.8:gear===4?3.4:2.4;
    if(v<gearMax())v=Math.min(gearMax(),v+acc*dt);
    else v=Math.max(gearMax()*0.985,v-2*dt);
    rpm=Math.max(900,Math.min(7000,900+6100*(v/gearMax())));
    d+=v*dt;
    if(Math.random()<dt*22)smoke.push({x:140,y:534,r:rr(4,9),life:1});

    // المنافس (سرعة شبه ثابتة مع شوية عشوائية)
    rivalV=Math.min(72,rivalV+(rivalT<0.4?0:3.4)*dt);
    rival+=rivalV*dt;

    if(d>=DIST&&!over){
      over=true;win=true;
      if(!best||t<best){best=t;store.set('drbest',best);newBest=true}
      beep(1040,.12);upd();showCard(true);
    }else if(rival>=DIST&&!over){
      over=true;win=false;beep(180,.16,'sawtooth');upd();showCard(false);
    }
  };

  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(over){reset();return}
    shift();
  });

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__dr={card:()=>cardShown?((document.getElementById('drCard')||{}).textContent||''):'',gear:()=>gear,v:()=>v,rpm:()=>rpm,d:()=>d,over:()=>over,win:()=>win,
    t:()=>t,rival:()=>rival,best:()=>best,started:()=>started,shift,reset,render:draw,
    setRpm:x=>{rpm=x},setV:x=>{v=x},setD:x=>{d=x},setRival:x=>{rival=x},
    step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    off:()=>{loopOn=false},run:()=>{loopOn=true;clock=Date.now()}};
});
