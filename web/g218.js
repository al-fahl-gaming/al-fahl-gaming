/* ===== طيّارة ورق ===== */
add('paperplane','طيّارة ورق','✈️','ألعاب مهارة','اسحب عشان تحدد قوة وزاوية الرمية وسيبها تطير أبعد مسافة',el=>{
  const W=640,H=620,GY=520,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('plbest',0)||0;
  let px=90,py=430,vx=0,vy=0,flying=false,landed=false,dist=0,gt=0,cam=0,camY=0,
      drag=null,trail=[],parts=[],pops=[],clouds=[],hills=[],loopOn=true,clock=Date.now(),newBest=false,wind=0;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>المسافة <b class="gold" id="pld" style="font-size:19px">0</b> م</span>
    <span>الريح <b id="plw" style="font-size:19px">0</b></span>
    <span>الأفضل <b class="gold" id="plb" style="font-size:19px">${best}</b> م</span></div>
  <div class="row"><canvas id="plc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0b1220;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px">اسحب من الطيّارة في الاتجاه اللي عايز ترمي فيه — كل ما تسحب أكتر كل ما تطير أقوى وأبعد</div>`;
  const cv=$('#plc',el),g=cv.getContext('2d');
  const upd=()=>{const a=$('#pld',el);if(a)a.textContent=Math.round(dist);
    const b=$('#plw',el);if(b)b.textContent=(wind>0?'→ ':'← ')+Math.abs(wind*10).toFixed(0);
    const c=$('#plb',el);if(c)c.textContent=Math.max(best,Math.round(dist))};

  for(let i=0;i<7;i++)clouds.push({x:rr(-200,900),y:rr(60,300),s:rr(.7,1.5),a:rr(.35,.7)});
  for(let i=0;i<14;i++)hills.push({x:i*260+rr(-40,40),h:rr(50,130),w:rr(220,340)});

  const draw=()=>{
    const oy=-camY;
    // سما
    const sky=g.createLinearGradient(0,0,0,H);
    sky.addColorStop(0,'#5fb8f0');sky.addColorStop(.55,'#a9dcf7');sky.addColorStop(1,'#e8f6ff');
    g.fillStyle=sky;g.fillRect(0,0,W,H);
    // شمس
    g.shadowColor='#ffe9a8';g.shadowBlur=44;g.fillStyle='#fff6cf';g.beginPath();g.arc(520,90,38,0,TAU);g.fill();g.shadowBlur=0;
    // سحاب (بارالاكس)
    for(const c of clouds){
      let x=c.x-cam*0.25;x=((x+200)%1200+1200)%1200-200;
      g.globalAlpha=c.a;g.fillStyle='#fff';
      g.beginPath();g.ellipse(x,c.y+oy*0.35,56*c.s,22*c.s,0,0,TAU);
      g.ellipse(x-34*c.s,c.y+7*c.s+oy*0.35,30*c.s,15*c.s,0,0,TAU);
      g.ellipse(x+34*c.s,c.y+6*c.s+oy*0.35,28*c.s,14*c.s,0,0,TAU);g.fill();g.globalAlpha=1;
    }
    // تلال
    for(const h of hills){
      const x=h.x-cam*0.55;
      if(x<-400||x>W+400)continue;
      g.fillStyle='rgba(120,190,150,.85)';
      g.beginPath();g.moveTo(x-h.w/2,GY+6+oy);
      g.quadraticCurveTo(x,GY-h.h+oy,x+h.w/2,GY+6+oy);g.closePath();g.fill();
    }
    // أرض
    const gr=g.createLinearGradient(0,GY+oy,0,H);
    gr.addColorStop(0,'#7ed957');gr.addColorStop(1,'#3f9b4f');
    g.fillStyle=gr;g.fillRect(0,GY+oy,W,H-(GY+oy));
    g.fillStyle='rgba(255,255,255,.25)';g.fillRect(0,GY+oy,W,3);
    // علامات المسافة
    g.direction='ltr';g.textAlign='center';g.textBaseline='middle';
    for(let m=0;m<=400;m+=10){
      const x=90+m*10-cam;
      if(x<-20||x>W+20)continue;
      const big=m%50===0;
      g.fillStyle=big?'rgba(255,255,255,.85)':'rgba(255,255,255,.45)';
      g.fillRect(x,GY+6+oy,2,big?16:9);
      if(big){g.fillStyle='rgba(255,255,255,.92)';g.font='bold 15px system-ui,-apple-system,sans-serif';g.fillText(m+'م',x,GY+34+oy)}
    }
    // منصة
    const sx=90-cam;
    if(sx>-80){
      g.fillStyle='#8a5a2b';g.fillRect(sx-46,GY-14+oy,86,14);
      g.fillStyle='#a9704c';g.fillRect(sx-46,GY-14+oy,86,5);
      g.fillStyle='#6b4420';g.fillRect(sx-10,GY-6+oy,10,6);g.fillRect(sx+22,GY-6+oy,10,6);
    }
    // مسار الطيران
    for(const t of trail){
      g.globalAlpha=Math.max(0,t.l)*0.5;g.fillStyle='#ffffff';
      g.beginPath();g.arc(t.x-cam,t.y+oy,t.r,0,TAU);g.fill();
    }
    g.globalAlpha=1;
    // الطيّارة
    const ang=flying?Math.atan2(vy,Math.max(1,vx)):0;
    g.save();g.translate(px-cam,py+oy);g.rotate(ang);g.scale(1.45,1.45);
    // جسم المثلث الورقي
    g.fillStyle='#ffffff';
    g.beginPath();g.moveTo(26,0);g.lineTo(-18,-13);g.lineTo(-8,0);g.lineTo(-18,13);g.closePath();g.fill();
    g.fillStyle='#dfe8f5';
    g.beginPath();g.moveTo(26,0);g.lineTo(-8,0);g.lineTo(-18,13);g.closePath();g.fill();
    g.strokeStyle='#9fb3cc';g.lineWidth=2;
    g.beginPath();g.moveTo(26,0);g.lineTo(-18,-13);g.lineTo(-8,0);g.lineTo(-18,13);g.closePath();g.stroke();
    g.beginPath();g.moveTo(26,0);g.lineTo(-8,0);g.stroke();
    g.restore();
    // سحب للرمي
    if(drag){
      const dx=drag.x-drag.sx,dy=drag.y-drag.sy;
      g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=3;g.setLineDash([8,6]);
      g.beginPath();g.moveTo(px-cam,py+oy);g.lineTo(px-cam-dx,py+oy-dy);g.stroke();g.setLineDash([]);
      const pw=Math.min(1,Math.hypot(dx,dy)/150);
      g.fillStyle='rgba(0,0,0,.25)';g.beginPath();if(g.roundRect)g.roundRect(24,H-58,180,18,9);else g.rect(24,H-58,180,18);g.fill();
      g.fillStyle=pw>.8?'#ff7043':'#8ef0a8';g.beginPath();if(g.roundRect)g.roundRect(26,H-56,176*pw,14,7);else g.rect(26,H-56,176*pw,14);g.fill();
    }
    // شرارات وأرقام
    for(const p of parts){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;g.beginPath();g.arc(p.x-cam,p.y+oy,p.r,0,TAU);g.fill()}
    g.globalAlpha=1;
    g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
    for(const p of pops){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;g.font='bold 30px system-ui,-apple-system,sans-serif';g.fillText(p.txt,p.x-cam,p.y+oy);g.globalAlpha=1}
    g.globalAlpha=1;
    if(landed){
      g.fillStyle='rgba(8,14,24,.72)';g.fillRect(0,0,W,H);
      g.fillStyle='rgba(26,32,54,.97)';g.beginPath();if(g.roundRect)g.roundRect(W/2-186,H/2-152,372,304,26);else g.rect(W/2-186,H/2-152,372,304);g.fill();
      g.strokeStyle='rgba(255,255,255,.14)';g.lineWidth=2;g.stroke();
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.fillStyle='#fff';g.font='bold 36px system-ui,-apple-system,sans-serif';g.fillText('هبطت',W/2,H/2-94);
      g.fillStyle='#ffd166';g.font='bold 50px system-ui,-apple-system,sans-serif';g.fillText(Math.round(dist)+' م',W/2,H/2-28);
      g.fillStyle='#cfd8e6';g.font='bold 22px system-ui,-apple-system,sans-serif';
      g.fillText(newBest?'رقم قياسي جديد':'الأفضل '+Math.max(best,Math.round(dist))+' م',W/2,H/2+22);
      const tw=g.measureText('تاني').width+56;
      g.fillStyle='rgba(255,255,255,.93)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-tw/2,H/2+62,tw,52,26);else g.rect(W/2-tw/2,H/2+62,tw,52);
      g.fill();
      g.fillStyle='#0d2b20';g.font='bold 28px system-ui,-apple-system,sans-serif';g.fillText('تاني',W/2,H/2+89);
    }
  };

  /* ---------- المنطق ---------- */
  const reset=()=>{px=90;py=430;vx=0;vy=0;flying=false;landed=false;dist=0;cam=0;camY=0;drag=null;trail=[];parts=[];pops=[];
    newBest=false;wind=rr(-0.5,0.5);upd()};
  const launch=(ax,ay)=>{
    if(flying||landed)return;
    const sp=Math.min(17,Math.hypot(ax,ay));
    if(sp<3)return;
    vx=ax/Math.hypot(ax,ay)*sp;vy=ay/Math.hypot(ax,ay)*sp;
    flying=true;beep(560,.06);
  };
  const land=()=>{
    flying=false;landed=true;
    dist=Math.max(0,(px-90)/10);
    pops.push({x:px,y:py-40,txt:Math.round(dist)+' م',life:1,col:'#ffd166'});
    for(let i=0;i<16;i++)parts.push({x:px+rr(-14,14),y:GY+rr(-6,6),vx:rr(-2.4,2.4),vy:rr(-3,-0.6),r:rr(2,4),life:1,col:i%2?'#cdeccd':'#ffffff'});
    if(Math.round(dist)>best){best=Math.round(dist);store.set('plbest',best);newBest=true}
    beep(300,.12);upd();
  };
  const step=(dt)=>{
    if(!loopOn)return;
    gt+=dt;
    for(const p of parts){p.x+=p.vx*dt*60;p.y+=p.vy*dt*60;p.vy+=0.2*dt*60;p.life-=dt*1.4}
    parts=parts.filter(p=>p.life>0);
    for(const p of pops){p.y-=30*dt;p.life-=dt*1.05}
    pops=pops.filter(p=>p.life>0);
    for(const t of trail)t.l-=dt*0.7;
    trail=trail.filter(t=>t.l>0);
    if(!flying)return;
    // فيزيا الطيران الورقي
    const sp=Math.hypot(vx,vy);
    vx+=wind*0.06*dt*60;
    vx*=Math.pow(0.995,dt*60);
    vy+=0.185*dt*60;
    vy-=0.00075*vx*vx*dt*60;
    if(vy<-5.2)vy=-5.2;if(vy>6)vy=6;
    px+=vx*dt*60;py+=vy*dt*60;
    if(trail.length===0||Math.hypot(px-trail[0].x,py-trail[0].y)>9)trail.unshift({x:px,y:py,r:rr(2,3.6),l:1});
    if(trail.length>26)trail.length=26;
    dist=Math.max(0,(px-90)/10);
    cam+=((px-W*0.38)-cam)*Math.min(1,dt*4);
    if(cam<0)cam=0;
    const ty=Math.min(0,py-300);
    camY+=(ty-camY)*Math.min(1,dt*5);
    if(camY>0)camY=0;if(camY<-70)camY=-70;
    upd();
    if(py>=GY-6||px>90+4000){py=GY-6;land()}
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(landed){reset();draw();return}
    if(flying)return;
    const q=pos(e);drag={sx:q[0],sy:q[1],x:q[0],y:q[1]};
    try{cv.setPointerCapture(e.pointerId)}catch(err){}
  });
  cv.addEventListener('pointermove',e=>{
    if(!drag)return;
    if(e.cancelable)e.preventDefault();
    const q=pos(e);drag.x=q[0];drag.y=q[1];
  });
  const up=()=>{
    if(!drag)return;
    const dx=drag.x-drag.sx,dy=drag.y-drag.sy;drag=null;
    if(Math.hypot(dx,dy)<20)return;
    launch(-dx*0.11,-dy*0.11);
  };
  cv.addEventListener('pointerup',up);
  cv.addEventListener('pointercancel',()=>{drag=null});

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__pl={state:()=>(landed?'landed':flying?'flying':'ready'),dist:()=>dist,best:()=>best,
    plane:()=>({x:px,y:py,vx,vy}),wind:()=>wind,setWind:(w)=>{wind=w},
    launch,aim:(a,p)=>{launch(Math.cos(a)*p,Math.sin(a)*p)},
    step:(k)=>{for(let i=0;i<(k||1);i++)step(1/60)},
    reset,render:draw,off:()=>{loopOn=false},run:()=>{loopOn=true;clock=Date.now()}};
});
