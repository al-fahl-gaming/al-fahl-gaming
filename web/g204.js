/* ===== ارسم الشكل ===== */
add('trace','ارسم الشكل','✏️','ألعاب مهارة','ارسم الشكل اللي قدامك بصباعك وخد أعلى دقة',el=>{
  const W=640,H=620,TAU=6.2831853;
  const CX=320,CY=316,R=186,TOL=24,SHAPE_T=15,NSH=6;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('trbest',0)||0;
  let state='idle',si=0,total=0,lastScore=0,timeLeft=SHAPE_T,scoredT=0,gt=0,loopOn=true,last=Date.now();
  let drawn=[],drawing=false,flash=0;

  const circ=(n,r)=>{const a=[];for(let i=0;i<n;i++){const t=i/n*TAU-TAU/4;a.push([CX+r*Math.cos(t),CY+r*Math.sin(t)])}return a};
  const poly=(pts,n)=>{const out=[];const per=Math.max(2,Math.round(n/pts.length));
    for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];
      for(let k=0;k<per;k++){const t=k/per;out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}
    return out};
  const reg=(k,r,off)=>{const a=[];for(let i=0;i<k;i++){const t=i/k*TAU-TAU/2+(off||0);a.push([CX+r*Math.cos(t),CY+r*Math.sin(t)])}return a};
  const starPts=(r1,r2)=>{const a=[];for(let i=0;i<10;i++){const t=i/10*TAU-TAU/2;const r=i%2?r2:r1;a.push([CX+r*Math.cos(t),CY+r*Math.sin(t)])}return a};
  const heartPts=()=>{const a=[];for(let i=0;i<110;i++){const t=i/110*TAU;
    const x=16*Math.pow(Math.sin(t),3);const y=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);
    a.push([CX+x*11.5,CY-y*11.5-6])}return a};

  const SH=[
    {id:'circle',name:'دايرة',pts:circ(120,R)},
    {id:'tri',name:'مثلث',pts:poly(reg(3,R*1.06),120)},
    {id:'square',name:'مربع',pts:poly(reg(4,R*0.94,TAU/8),120)},
    {id:'star',name:'نجمة',pts:poly(starPts(R,R*0.44),130)},
    {id:'heart',name:'قلب',pts:heartPts()},
    {id:'hex',name:'سُدس',pts:poly(reg(6,R*0.98),120)}
  ];
  const target=()=>SH[si].pts;

  el.innerHTML=`<div class="panel row" style="justify-content:space-around;gap:4px"><span>الشكل <b class="big" id="ti">1</b>/6</span><span>المجموع <b class="gold big" id="tt">0</b></span><span class="gold">الأفضل <b class="big" id="tb">${best}</b></span></div>
  <div class="row"><canvas id="trc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#fbfaf5;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000055"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px">ارسم بصباعك فوق الخط الباهت من النقطة الخضرا · ١٥ ثانية للشكل</div>`;
  const cv=$('#trc'),g=cv.getContext('2d');

  const upd=()=>{const a=$('#ti',el);if(a)a.textContent=Math.min(si+1,NSH);const b=$('#tt',el);if(b)b.textContent=total;const c=$('#tb',el);if(c)c.textContent=best};

  const pathOf=(pts)=>{g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)g.lineTo(pts[i][0],pts[i][1]);g.closePath()};

  const pill=(x,y,txt,col,bg,size)=>{
    g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
    g.font='bold '+(size||30)+'px system-ui,-apple-system,sans-serif';
    const tw=g.measureText(txt).width,pw=tw+44,ph=(size||30)*1.7;
    g.fillStyle=bg;g.beginPath();
    if(g.roundRect)g.roundRect(x-pw/2,y-ph/2,pw,ph,ph/2);else g.rect(x-pw/2,y-ph/2,pw,ph);
    g.fill();g.fillStyle=col;g.fillText(txt,x,y+2);
  };
  const star=(x,y,r,on)=>{
    g.beginPath();
    for(let i=0;i<10;i++){const t=i/10*TAU-TAU/2;const rr2=i%2?r*0.45:r;
      const px=x+rr2*Math.cos(t),py=y+rr2*Math.sin(t);i?g.lineTo(px,py):g.moveTo(px,py)}
    g.closePath();
    g.fillStyle=on?'#f4b731':'rgba(120,130,150,.22)';g.fill();
    if(on){g.strokeStyle='#c98f10';g.lineWidth=2;g.stroke()}
  };

  const draw=()=>{
    const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#fdfcf7');bg.addColorStop(1,'#edf1f5');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    g.fillStyle='rgba(120,140,170,.14)';
    for(let x=24;x<W;x+=32)for(let y=24;y<H;y+=32){g.beginPath();g.arc(x,y,1.7,0,TAU);g.fill()}
    const pts=(SH[si]||SH[0]).pts;
    g.lineJoin='round';g.lineCap='round';
    if(state==='over'){ /* الشكل خلص */ }
    else if(state==='scored'){
      g.strokeStyle=lastScore>=75?'rgba(30,165,95,.85)':(lastScore>=50?'rgba(230,160,40,.85)':'rgba(215,90,70,.85)');
      g.lineWidth=16;pathOf(pts);g.stroke();
    }else{
      g.strokeStyle='rgba(95,125,170,.18)';g.lineWidth=18;pathOf(pts);g.stroke();
      g.setLineDash([12,13]);g.strokeStyle='rgba(65,100,155,.6)';g.lineWidth=3.5;pathOf(pts);g.stroke();g.setLineDash([]);
      const s0=pts[0];
      g.fillStyle='rgba(30,165,95,.18)';g.beginPath();g.arc(s0[0],s0[1],17,0,TAU);g.fill();
      g.fillStyle='#1ea55f';g.beginPath();g.arc(s0[0],s0[1],8,0,TAU);g.fill();
    }
    if(drawn.length>1){
      g.strokeStyle='#2f6df6';g.lineWidth=7;
      g.beginPath();g.moveTo(drawn[0][0],drawn[0][1]);
      for(let i=1;i<drawn.length;i++)g.lineTo(drawn[i][0],drawn[i][1]);
      g.stroke();
      const lp=drawn[drawn.length-1];
      g.fillStyle='rgba(47,109,246,.35)';g.beginPath();g.arc(lp[0],lp[1],13,0,TAU);g.fill();
    }
    if(state==='scored'){
      const good=lastScore>=90?3:lastScore>=75?2:lastScore>=55?1:0;
      g.fillStyle='rgba(10,17,28,.82)';g.beginPath();
      const pw=300,ph=170,px=W/2-pw/2,py=H/2-ph/2;
      if(g.roundRect)g.roundRect(px,py,pw,ph,24);else g.rect(px,py,pw,ph);
      g.fill();
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.fillStyle='#ffffff';g.font='bold 60px system-ui,-apple-system,sans-serif';
      g.fillText(lastScore+'%',W/2,H/2-26);
      for(let i=0;i<3;i++)star(W/2+(i-1)*54,H/2+28,21,i<good);
      g.fillStyle='#e8f0fb';g.font='bold 24px system-ui,-apple-system,sans-serif';
      g.fillText(SH[si].name,W/2,H/2+66);
    }else if(state==='idle'){
      pill(W/2,H-70,'دوس وابدأ الرسم','#12314a','rgba(255,255,255,.92)',28);
    }else if(state==='over'){
      pill(W/2,H/2-46,'خلّصت الأشكال الستة','#ffffff','rgba(12,20,32,.72)',26);
      pill(W/2,H/2+16,'مجموعك '+total,'#ffe08a','rgba(12,20,32,.72)',34);
      pill(W/2,H/2+80,'الأفضل '+best,'#cfd8e6','rgba(12,20,32,.55)',24);
      pill(W/2,H-58,'دوس تلعب تاني','#12314a','rgba(255,255,255,.92)',26);
    }
    if(state==='draw'||state==='scored'){
      const bw=W-80,bx=40,by=H-30;
      g.fillStyle='rgba(90,110,140,.18)';g.beginPath();
      if(g.roundRect)g.roundRect(bx,by-7,bw,14,7);else g.rect(bx,by-7,bw,14);
      g.fill();
      const fr=Math.max(0,timeLeft/SHAPE_T);
      g.fillStyle=fr>.5?'#2fae6a':fr>.25?'#e5a52c':'#e05a46';
      g.beginPath();
      if(g.roundRect)g.roundRect(bx,by-7,bw*fr,14,7);else g.rect(bx,by-7,bw*fr,14);
      g.fill();
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.fillStyle='rgba(70,90,120,.85)';g.font='bold 20px system-ui,-apple-system,sans-serif';
      g.fillText('الشكل '+(si+1)+' من '+NSH+' · '+SH[si].name,W/2,by-26);
    }
  };

  const scoreIt=()=>{
    const pts=target();
    if(drawn.length<8){lastScore=0;return}
    let hit=0;
    for(const t of pts){let m=1e9;for(const d of drawn){const dx=d[0]-t[0],dy=d[1]-t[1];const dd=dx*dx+dy*dy;if(dd<m)m=dd}if(m<=TOL*TOL)hit++}
    const cov=hit/pts.length;
    const lim=TOL*1.7,lim2=lim*lim;let stray=0;
    for(const d of drawn){let m=1e9;for(const t of pts){const dx=d[0]-t[0],dy=d[1]-t[1];const dd=dx*dx+dy*dy;if(dd<m)m=dd}if(m>lim2)stray++}
    const st=stray/drawn.length;
    lastScore=Math.max(0,Math.min(100,Math.round((cov-0.6*st)*100)));
  };
  const endStroke=()=>{
    if(state!=='draw')return;
    drawing=false;scoreIt();state='scored';scoredT=0;flash=1;
    total+=lastScore;upd();
    beep(lastScore>=75?660:lastScore>=50?440:250,.12);
    draw();
  };
  const nextShape=()=>{
    si++;
    if(si>=NSH){
      state='over';
      if(total>best){best=total;store.set('trbest',best)}
      upd();beep(720,.14);draw();return;
    }
    state='draw';drawn=[];timeLeft=SHAPE_T;lastScore=0;upd();draw();
  };
  const startRun=()=>{
    si=0;total=0;lastScore=0;drawn=[];timeLeft=SHAPE_T;scoredT=0;state='draw';upd();beep(520,.09);draw();
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(state==='idle'||state==='over')startRun();
    if(state!=='draw')return;
    drawing=true;
    try{cv.setPointerCapture(e.pointerId)}catch(_){}
    drawn=[pos(e)];draw();
  });
  cv.addEventListener('pointermove',e=>{
    if(!drawing||state!=='draw')return;
    if(e.cancelable)e.preventDefault();
    const p=pos(e),l=drawn[drawn.length-1];
    if(!l||Math.hypot(p[0]-l[0],p[1]-l[1])>3){drawn.push(p);draw()}
  });
  const up=()=>{if(drawing)endStroke()};
  cv.addEventListener('pointerup',up);
  cv.addEventListener('pointercancel',up);
  cv.addEventListener('pointerleave',up);

  const step=(dt)=>{
    if(!loopOn)return;
    gt+=dt;
    if(flash>0)flash=Math.max(0,flash-dt*2);
    if(state==='draw'){
      timeLeft-=dt;
      if(timeLeft<=0){timeLeft=0;endStroke()}
    }else if(state==='scored'){
      scoredT+=dt;
      if(scoredT>1.5)nextShape();
    }
  };
  draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.06,(nn-last)/1000);last=nn;step(dt);draw()});

  window.__tr={state:()=>state,idx:()=>si,name:()=>SH[si]?SH[si].name:'',pts:()=>{const q=SH[si];return q?q.pts.map(p=>p.slice()):[]},
    score:()=>lastScore,total:()=>total,time:()=>timeLeft,start:startRun,finish:endStroke,
    mark:(x,y)=>{drawn.push([x,y])},clear:()=>{drawn=[]},render:draw,
    step:(k)=>{for(let i=0;i<(k||1);i++)step(1/60)},off:()=>{loopOn=false},run:()=>{loopOn=true;last=Date.now()}};
});
