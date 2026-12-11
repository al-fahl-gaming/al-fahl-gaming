/* ===== المشي على الحبل ===== */
add('tightrope','المشي على الحبل','🪢','ألعاب مهارة','دوس شمال أو يمين عشان تحافظ على توازنك وانت ماشي على حبل فوق الوادي',el=>{
  const W=640,H=620,ROPE_Y=306,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('twbest',0)||0;
  let wx=60,ang=0,av=0,wind=0,windT=0,windGoal=0,stars=0,held=0,
      state='walk',fallT=0,fallY=0,fallA=0,fallVY=0,cam=0,pops=[],parts=[],clouds=[],birds=[],
      newBest=false,clock=Date.now(),loopOn=true,shake=0,taken=[];

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>المسافة <b class="gold" id="twd" style="font-size:19px">0</b> م</span>
    <span>النجوم <b id="tws" style="font-size:19px">0</b></span>
    <span>الأفضل <b class="gold" id="twb" style="font-size:19px">${best}</b> م</span></div>
  <div class="row"><canvas id="twc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#101a2e;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px">دوس على الناحية اللي عايز تتوازن ناحيتها — لما تميل يمين دوس شمال. خد بالك من الريح</div>`;
  const cv=$('#twc',el),g=cv.getContext('2d');
  const dist=()=>Math.max(0,(wx-60)/10);
  const upd=()=>{const a=$('#twd',el);if(a)a.textContent=Math.round(dist());
    const b=$('#tws',el);if(b)b.textContent=stars;
    const c=$('#twb',el);if(c)c.textContent=Math.max(best,Math.round(dist()))};

  for(let i=0;i<6;i++)clouds.push({x:rr(-300,1200),y:rr(40,175),s:rr(.55,1.0),a:rr(.45,.7)});
  for(let i=0;i<5;i++)birds.push({x:rr(-200,1000),y:rr(120,240),s:rr(.7,1.2),p:rr(0,TAU)});
  const ropeY=x=>ROPE_Y+Math.sin(x/130)*4;

  const draw=()=>{
    // سما الغروب
    const sky=g.createLinearGradient(0,0,0,H);
    sky.addColorStop(0,'#141d38');sky.addColorStop(.34,'#3c4a80');sky.addColorStop(.55,'#a06a86');sky.addColorStop(.68,'#f2a25c');sky.addColorStop(1,'#5a2f45');
    g.fillStyle=sky;g.fillRect(0,0,W,H);
    // شمس
    g.shadowColor='#ffd08a';g.shadowBlur=64;g.fillStyle='#ffe2a6';g.beginPath();g.arc(474,262,40,0,TAU);g.fill();g.shadowBlur=0;
    // سحاب
    for(const c of clouds){
      let x=c.x-cam*0.12;x=((x+300)%1500+1500)%1500-300;
      g.globalAlpha=c.a;g.fillStyle='#ffe0c4';
      g.beginPath();g.ellipse(x,c.y,60*c.s,18*c.s,0,0,TAU);g.ellipse(x-38*c.s,c.y+6*c.s,32*c.s,12*c.s,0,0,TAU);g.ellipse(x+38*c.s,c.y+5*c.s,30*c.s,11*c.s,0,0,TAU);g.fill();g.globalAlpha=1;
    }
    // طيور
    g.strokeStyle='rgba(30,20,40,.55)';g.lineWidth=2;
    for(const b of birds){
      let x=b.x-cam*0.2;x=((x+300)%1400+1400)%1400-300;
      const w=6*b.s,fl=Math.sin(b.p+Date.now()/420)*3*b.s;
      g.beginPath();g.moveTo(x-w,b.y);g.quadraticCurveTo(x,b.y-fl,x+w,b.y);g.stroke();
    }
    // جبال بعيدة (طبقتين)
    for(let layer=0;layer<2;layer++){
      const px=0.14+layer*0.2, col=layer?'#3d2d49':'#6a5570';
      const base=layer?ROPE_Y+44:392;
      g.fillStyle=col;g.beginPath();g.moveTo(-50,base+70);
      for(let x=-50;x<=W+50;x+=10){
        const wxx=x+cam*px;
        const h=(layer?54:66)+Math.sin(wxx/(230-layer*60)+layer)*32+Math.sin(wxx/(101+layer*24)+layer*2)*13;
        g.lineTo(x,base-h);
      }
      g.lineTo(W+50,base+70);g.closePath();g.fill();
    }
    // الوادي
    const gor=g.createLinearGradient(0,ROPE_Y+40,0,H);
    gor.addColorStop(0,'#1a1224');gor.addColorStop(.5,'#120c1a');gor.addColorStop(1,'#07040c');
    g.fillStyle=gor;g.fillRect(0,ROPE_Y+40,W,H-(ROPE_Y+40));
    // ضباب
    g.globalAlpha=.12;g.fillStyle='#c99bb0';g.beginPath();g.ellipse(W*.55,ROPE_Y+58,340,20,0,0,TAU);g.fill();
    g.globalAlpha=.07;g.beginPath();g.ellipse(W*.3,ROPE_Y+112,300,18,0,0,TAU);g.fill();g.globalAlpha=1;
    // نهر بعيد
    g.globalAlpha=.16;g.fillStyle='#ffb877';g.fillRect(0,ROPE_Y+150,W,2);g.globalAlpha=1;
    // حيطة الوادي (طبقتين قريبين)
    for(let layer=0;layer<2;layer++){
      const px=0.5+layer*0.35, col=layer?'#150e1d':'#1e1528';
      const top=layer?H-96:H-150;
      g.fillStyle=col;g.beginPath();g.moveTo(-20,H+10);
      for(let x=-20;x<=W+20;x+=12){
        const wxx=x+cam*px;
        const h=Math.abs(Math.sin(wxx/150+layer*1.7))*46+Math.abs(Math.sin(wxx/53+layer))*16;
        g.lineTo(x,top+h);
      }
      g.lineTo(W+20,H+10);g.closePath();g.fill();
    }
    g.globalAlpha=.07;g.fillStyle='#c99bb0';g.beginPath();g.ellipse(W*.5,H-120,320,14,0,0,TAU);g.fill();g.globalAlpha=1;

    // الحبل
    g.strokeStyle='#e8cf9a';g.lineWidth=5;g.lineCap='round';
    g.beginPath();
    for(let x=-40;x<=W+40;x+=8){const yy=ropeY(x+cam);x===-40?g.moveTo(x,yy):g.lineTo(x,yy)}
    g.stroke();
    g.strokeStyle='rgba(120,90,50,.7)';g.lineWidth=1.4;
    g.beginPath();
    for(let x=-40;x<=W+40;x+=8){const yy=ropeY(x+cam);x===-40?g.moveTo(x,yy+3):g.lineTo(x,yy+3)}
    g.stroke();
    // أعمدة كل 50 متر
    for(let m=0;m<=4000;m+=50){
      const x=m*10+60-cam;
      if(x<-30||x>W+30)continue;
      const yy=ropeY(m*10+60);
      g.strokeStyle='#8a6a3c';g.lineWidth=5;g.beginPath();g.moveTo(x,yy);g.lineTo(x,yy-46);g.stroke();
      g.fillStyle='#ff7043';g.beginPath();g.moveTo(x,yy-46);g.lineTo(x+26,yy-38);g.lineTo(x,yy-30);g.closePath();g.fill();
      g.direction='ltr';g.textAlign='center';g.textBaseline='middle';
      g.fillStyle='rgba(255,235,200,.85)';g.font='bold 13px system-ui,-apple-system,sans-serif';
      g.fillText(m+'م',x,yy-58);
    }

    // نجوم
    for(let i=0;i<40;i++){
      const sx0=320+i*260;
      if(taken.indexOf(i)>=0)continue;
      const x=sx0-cam;
      if(x<-40||x>W+40)continue;
      const yy=ropeY(sx0)-74+Math.sin(Date.now()/500+i)*4;
      g.save();g.translate(x,yy);g.rotate(Date.now()/900+i);
      g.fillStyle='#ffd166';g.shadowColor='#ffd166';g.shadowBlur=14;
      g.beginPath();
      for(let k=0;k<10;k++){const r=k%2?5.5:12,a=k*TAU/10-Math.PI/2;const px2=Math.cos(a)*r,py2=Math.sin(a)*r;k?g.lineTo(px2,py2):g.moveTo(px2,py2)}
      g.closePath();g.fill();g.shadowBlur=0;g.restore();
    }

    // مؤشر الريح
    g.fillStyle='rgba(10,14,26,.45)';g.beginPath();if(g.roundRect)g.roundRect(16,16,140,36,12);else g.rect(16,16,140,36);g.fill();
    g.direction='rtl';g.textAlign='right';g.textBaseline='middle';
    g.fillStyle='rgba(255,255,255,.88)';g.font='bold 14px system-ui,-apple-system,sans-serif';g.fillText('الريح',148,34);
    const wl=16+Math.abs(wind)*26, wd=wind>=0?1:-1, ax0=70-wd*wl/2;
    g.strokeStyle=Math.abs(wind)>.5?'#ffb74d':'#8ef0a8';g.lineWidth=3;g.lineCap='round';
    g.beginPath();g.moveTo(ax0,34);g.lineTo(ax0+wd*wl,34);g.stroke();
    g.beginPath();g.moveTo(ax0+wd*wl,34);g.lineTo(ax0+wd*(wl-7),29);g.moveTo(ax0+wd*wl,34);g.lineTo(ax0+wd*(wl-7),39);g.stroke();

    // المشّاية
    const sx=wx-cam, sy=ropeY(wx);
    g.save();
    if(state==='fall'){g.translate(sx,fallY);g.rotate(fallA)}
    else{g.translate(sx,sy);g.rotate(ang)}
    g.scale(1.12,1.12);
    // ظل
    g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(0,2,26,6,0,0,TAU);g.fill();
    // رجلين
    g.strokeStyle='#2c3e70';g.lineWidth=7;g.lineCap='round';
    g.beginPath();g.moveTo(0,-4);g.lineTo(-9,4);g.moveTo(0,-4);g.lineTo(9,4);g.stroke();
    // جسم
    g.strokeStyle='#ff7043';g.lineWidth=15;
    g.beginPath();g.moveTo(0,-6);g.lineTo(0,-46);g.stroke();
    // عصاية التوازن
    g.strokeStyle='#d9c48a';g.lineWidth=5;
    g.beginPath();g.moveTo(-86,-38);g.lineTo(86,-38);g.stroke();
    g.fillStyle='#ffd166';
    g.beginPath();g.arc(-86,-38,6,0,TAU);g.arc(86,-38,6,0,TAU);g.fill();
    // دراعات
    g.strokeStyle='#f3c39a';g.lineWidth=7;
    g.beginPath();g.moveTo(-38,-38);g.lineTo(0,-40);g.lineTo(38,-38);g.stroke();
    // راس
    g.fillStyle='#f3c39a';g.beginPath();g.arc(0,-62,12,0,TAU);g.fill();
    g.fillStyle='#2b2b3a';g.beginPath();g.arc(0,-66,12,Math.PI*1.05,Math.PI*1.95);g.fill();
    g.fillStyle='#2b2b3a';g.beginPath();g.arc(4,-61,1.8,0,TAU);g.fill();
    g.restore();

    // مؤشر التوازن
    const bw=230,bx=W/2-bw/2,by=H-46;
    g.fillStyle='rgba(0,0,0,.4)';g.beginPath();if(g.roundRect)g.roundRect(bx,by,bw,16,8);else g.rect(bx,by,bw,16);g.fill();
    const t=Math.max(-1,Math.min(1,ang/0.62));
    g.fillStyle='rgba(255,255,255,.5)';g.fillRect(bx+bw/2-1,by,2,16);
    g.fillStyle=Math.abs(t)>.75?'#ff5252':Math.abs(t)>.45?'#ffb74d':'#8ef0a8';
    g.beginPath();g.arc(bx+bw/2+t*(bw/2-9),by+8,7,0,TAU);g.fill();
    g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
    g.fillStyle='rgba(255,255,255,.75)';g.font='bold 12px system-ui,-apple-system,sans-serif';
    g.fillText('التوازن',W/2,by-12);

    // أرقام طايرة
    for(const p of pops){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;g.font='bold 26px system-ui,-apple-system,sans-serif';g.fillText(p.txt,p.x-cam,p.y);g.globalAlpha=1}
    // شرارات
    for(const p of parts){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;g.beginPath();g.arc(p.x-cam,p.y,p.r,0,TAU);g.fill()}
    g.globalAlpha=1;

    if(state==='over'){
      g.fillStyle='rgba(8,14,24,.74)';g.fillRect(0,0,W,H);
      g.fillStyle='rgba(26,32,54,.97)';g.beginPath();if(g.roundRect)g.roundRect(W/2-186,H/2-158,372,316,26);else g.rect(W/2-186,H/2-158,372,316);g.fill();
      g.strokeStyle='rgba(255,255,255,.14)';g.lineWidth=2;g.stroke();
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.fillStyle='#fff';g.font='bold 34px system-ui,-apple-system,sans-serif';g.fillText('وقعت من الحبل',W/2,H/2-100);
      g.fillStyle='#ffd166';g.font='bold 48px system-ui,-apple-system,sans-serif';g.fillText(Math.round(dist())+' م',W/2,H/2-38);
      g.fillStyle='#cfd8e6';g.font='bold 20px system-ui,-apple-system,sans-serif';
      g.fillText('النجوم '+stars,W/2,H/2+4);
      g.fillStyle=newBest?'#8ef0a8':'#cfd8e6';
      g.fillText(newBest?'رقم قياسي جديد':'الأفضل '+Math.max(best,Math.round(dist()))+' م',W/2,H/2+38);
      const tw=g.measureText('تاني').width+56;
      g.fillStyle='rgba(255,255,255,.93)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-tw/2,H/2+72,tw,52,26);else g.rect(W/2-tw/2,H/2+72,tw,52);
      g.fill();
      g.fillStyle='#0d2b20';g.font='bold 28px system-ui,-apple-system,sans-serif';g.fillText('تاني',W/2,H/2+99);
    }
  };

  /* ---------- المنطق ---------- */
  const reset=()=>{wx=60;ang=0;av=0;wind=0;windT=0;windGoal=rr(-.6,.6);stars=0;held=0;state='walk';fallT=0;fallY=0;fallA=0;cam=0;
    pops=[];parts=[];taken=[];newBest=false;shake=0;clock=Date.now();upd()};

  const tilt=dir=>{
    if(state!=='walk')return;
    av+=dir*0.62;
    beep(dir>0?420:380,.03);
  };

  const collect=()=>{
    for(let i=0;i<40;i++){
      if(taken.indexOf(i)>=0)continue;
      const sx0=320+i*260;
      if(Math.abs(wx-sx0)<26){
        taken.push(i);stars++;
        pops.push({x:sx0,y:ropeY(sx0)-74,txt:'+1',life:1,col:'#ffd166'});
        for(let k=0;k<8;k++)parts.push({x:sx0+rr(-10,10),y:ropeY(sx0)-74+rr(-10,10),vx:rr(-1.6,1.6),vy:rr(-2,-.4),r:rr(1.6,3),life:1,col:k%2?'#ffd166':'#fff2c9'});
        beep(760,.05);
      }
    }
  };

  const fall=()=>{
    state='fall';fallT=0;fallY=ropeY(wx);fallA=ang;fallVY=60;av=ang>0?2.6:-2.6;
    beep(240,.16);
    if(Math.round(dist())>best){best=Math.round(dist());store.set('twbest',best);newBest=true}
    upd();
  };

  const step=(dt)=>{
    if(!loopOn)return;
    for(const p of parts){p.x+=p.vx*dt*60;p.y+=p.vy*dt*60;p.vy+=0.14*dt*60;p.life-=dt*1.5}
    parts=parts.filter(p=>p.life>0);
    for(const p of pops){p.y-=34*dt;p.life-=dt*1.1}
    pops=pops.filter(p=>p.life>0);
    if(shake>0)shake=Math.max(0,shake-dt*3);
    if(state==='fall'){
      fallT+=dt;fallA+=av*dt;fallVY+=1500*dt;fallY+=fallVY*dt;
      if(fallT>0.85){state='over';upd()}
      return;
    }
    if(state!=='walk')return;
    // ريح
    windT+=dt;
    if(windT>2.2){windT=0;windGoal=rr(-1,1)}
    wind+=(windGoal-wind)*Math.min(1,dt*1.2);
    // بندول مقلوب
    av+=(Math.sin(ang)*2.15+wind*0.85)*dt;
    if(held)av+=held*1.25*dt;
    av*=Math.pow(0.997,dt*60);
    ang+=av*dt;
    if(Math.abs(ang)>0.62){fall();return}
    // المشي
    const sp=42+Math.min(34,dist()*0.14);
    wx+=sp*dt;
    cam=Math.max(0,wx-250);
    collect();
    upd();
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(state==='over'){reset();draw();return}
    if(state!=='walk')return;
    const q=pos(e);
    held=q[0]<W/2?-1:1;
    tilt(held);
    try{cv.setPointerCapture(e.pointerId)}catch(err){}
  });
  const rel=()=>{held=0};
  cv.addEventListener('pointerup',rel);
  cv.addEventListener('pointercancel',rel);
  cv.addEventListener('pointerleave',rel);
  cv.addEventListener('pointermove',e=>{
    if(!held)return;
    if(e.cancelable)e.preventDefault();
    const q=pos(e);held=q[0]<W/2?-1:1;
  });

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__tw={state:()=>state,dist:()=>dist(),stars:()=>stars,best:()=>best,
    tilt:(d)=>tilt(d),ang:()=>ang,av:()=>av,wind:()=>wind,setWind:(w)=>{wind=w;windGoal=w},
    hold:(d)=>{held=d},release:()=>{held=0},
    step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},reset,render:draw,
    off:()=>{loopOn=false},run:()=>{loopOn=true;clock=Date.now()},
    setAng:(a)=>{ang=a},walker:()=>({wx,sx:wx-cam,ang})};
});
