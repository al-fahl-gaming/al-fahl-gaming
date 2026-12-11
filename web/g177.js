/* ===== لعبة السلك ===== */
add('wire','لعبة السلك','🔌','ألعاب مهارة','اسحب الخاتم على السلك من غير ما تلمسه — ٣ مستويات وأرواح، وكل لمسة بتكهرب',el=>{
  const ok=alive();
  const W=640,H=780,RING=36,WIRE=10,TOL=RING-WIRE-4;
  const LV=[
    [[110,90],[190,220],[110,360],[220,470],[140,600],[300,700]],
    [[110,90],[300,150],[150,260],[330,340],[160,440],[350,520],[200,620],[330,700]],
    [[110,90],[380,130],[120,220],[400,290],[140,380],[420,450],[150,540],[400,610],[250,700]]
  ];
  let li=0,pts=[],prog=0,lives=3,t0=0,elapsed=0,over=false,won=false,touch=0,shake=0,spark=[],dragging=false,ringx=0,ringy=0,started=false;
  let best=store.get('wirebest',0)||0;
  let prevB=0,justBest=false,gen=0;
  const secTxt=n=>n<=1?'ثانية واحدة':(n===2?'ثانيتين':(n<=10?n+' ثواني':n+' ثانية'));
  const lifeTxt=n=>n<=0?'ولا روح':(n===1?'روح واحدة':(n===2?'روحين':n+' أرواح'));
  el.innerHTML=`<div class="panel row" style="justify-content:space-between;gap:4px"><span style="white-space:nowrap">مستوى <b id="wl" style="font-size:17px">1</b>/3</span><span style="white-space:nowrap">أرواح <b id="wh" style="font-size:17px">3</b></span><span style="white-space:nowrap">وقت <b class="gold" id="wt" style="font-size:17px">0</b></span><span style="white-space:nowrap">أحسن <b class="gold" id="wb" style="font-size:17px">${best?best:'—'}</b></span></div><canvas id="wc" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas><div class="panel" id="wm" style="text-align:center;font-size:14px;margin-top:8px">اسحب الخاتم من النقطة الخضرا لآخر السلك</div><div id="wend" style="display:none"></div>`;
  const cv=$('#wc'),g=cv.getContext('2d');
  const hud=()=>{
    const a=$('#wl');if(a)a.textContent=li+1;
    const b=$('#wh');if(b)b.textContent=lives;
    const c=$('#wt');if(c)c.textContent=elapsed;
    const d=$('#wb');if(d)d.textContent=best?best:'—';
  };
  /* smooth path through waypoints */
  const build=k=>{
    const wp=LV[k],out=[];
    for(let i=0;i<wp.length-1;i++){
      const p0=wp[i-1]||wp[i],p1=wp[i],p2=wp[i+1],p3=wp[i+2]||wp[i+1];
      for(let s=0;s<18;s++){
        const t=s/18,t2=t*t,t3=t2*t;
        const x=0.5*((2*p1[0])+(-p0[0]+p2[0])*t+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3);
        const y=0.5*((2*p1[1])+(-p0[1]+p2[1])*t+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3);
        out.push([x,y]);
      }
    }
    out.push(wp[wp.length-1]);
    return out;
  };
  const near=(x,y)=>{
    let bd=1e9,bi=0;
    for(let i=0;i<pts.length-1;i++){
      const a=pts[i],b=pts[i+1];
      const dx=b[0]-a[0],dy=b[1]-a[1];
      const t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)));
      const cx=a[0]+dx*t,cy=a[1]+dy*t,d=Math.hypot(x-cx,y-cy);
      if(d<bd){bd=d;bi=(i+t)/(pts.length-1)}
    }
    return {d:bd,t:bi};
  };
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;
  (()=>{
    const b=bg.getContext('2d');
    const gr=b.createLinearGradient(0,0,0,H);
    gr.addColorStop(0,'#1b2230');gr.addColorStop(.5,'#131924');gr.addColorStop(1,'#0b0f18');
    b.fillStyle=gr;b.fillRect(0,0,W,H);
    b.strokeStyle='rgba(120,160,220,.06)';b.lineWidth=1;
    for(let x=0;x<W;x+=40){b.beginPath();b.moveTo(x,0);b.lineTo(x,H);b.stroke()}
    for(let y=0;y<H;y+=40){b.beginPath();b.moveTo(0,y);b.lineTo(W,y);b.stroke()}
    const vg=b.createRadialGradient(W/2,H/2,80,W/2,H/2,W*0.8);
    vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.5)');
    b.fillStyle=vg;b.fillRect(0,0,W,H);
  })();
  const startLevel=k=>{
    pts=build(k);prog=0;dragging=false;touch=0;shake=0;spark=[];
    ringx=pts[0][0];ringy=pts[0][1];
    const m=$('#wm');if(m)m.textContent='اسحب الخاتم من النقطة الخضرا لآخر السلك';
    hud();
  };
  const paint=()=>{
    g.clearRect(0,0,W,H);
    g.save();
    if(shake>0){g.translate((Math.random()-0.5)*shake,(Math.random()-0.5)*shake)}
    g.drawImage(bg,0,0);
    /* wire */
    g.lineCap='round';g.lineJoin='round';
    g.strokeStyle='rgba(255,180,80,.16)';g.lineWidth=WIRE+16;
    g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();
    g.strokeStyle='#b06a2c';g.lineWidth=WIRE;
    g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();
    g.strokeStyle='#e8a94e';g.lineWidth=WIRE*0.45;
    g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();
    /* progress tint on the wire already passed */
    const cut=Math.max(1,Math.floor(prog*(pts.length-1)));
    g.strokeStyle='rgba(90,240,150,.75)';g.lineWidth=WIRE*0.5;
    g.beginPath();for(let i=0;i<=cut;i++){const p=pts[i];i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}g.stroke();
    /* start / end */
    g.fillStyle='#4dff9a';g.beginPath();g.arc(pts[0][0],pts[0][1],9,0,7);g.fill();
    const e2=pts[pts.length-1];
    g.fillStyle='#ffd54a';g.beginPath();g.arc(e2[0],e2[1],11,0,7);g.fill();
    g.strokeStyle='rgba(255,213,74,.5)';g.lineWidth=3;g.beginPath();g.arc(e2[0],e2[1],20,0,7);g.stroke();
    /* sparks */
    spark.forEach(s=>{
      g.globalAlpha=Math.max(0,s.t/14);
      g.fillStyle='#ffd54a';g.beginPath();g.arc(s.x,s.y,s.r,0,7);g.fill();
      g.globalAlpha=1;
    });
    /* ring */
    const rc=touch>0?'#ff5252':'#d8e2f0';
    g.save();g.translate(ringx,ringy);
    g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=13;
    g.beginPath();g.arc(0,0,RING,0,7);g.stroke();
    g.strokeStyle=rc;g.lineWidth=9;
    g.beginPath();g.arc(0,0,RING,0,7);g.stroke();
    g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=3;
    g.beginPath();g.arc(0,0,RING,-2.4,-0.6);g.stroke();
    g.restore();
    g.restore();
    if(over){g.fillStyle='rgba(4,8,16,.55)';g.fillRect(0,0,W,H)}
  };
  const buzzAt=()=>{
    touch=16;shake=10;lives--;hud();
    beep(120,.2);buzz(80);
    for(let i=0;i<12;i++)spark.push({x:ringx+(Math.random()-0.5)*40,y:ringy+(Math.random()-0.5)*40,r:1.5+Math.random()*2.5,t:14});
    const cp=Math.floor(prog*3)/3;
    prog=Math.max(0,cp);
    const idx=Math.min(pts.length-1,Math.round(prog*(pts.length-1)));
    ringx=pts[idx][0];ringy=pts[idx][1];
    dragging=false;
    if(lives<=0)later(400,finish);
  };
  const finish=()=>{
    over=true;
    const tip=$('#wm');if(tip)tip.textContent=won?'مبروك! العب تاني وحاول تكسر وقتك':'المستوى '+(li+1)+' — جرّب تاني';
    if(won){SFX.play('win');confetti()}
    beep(420,.2);
    const t=secTxt(won&&!elapsed?1:elapsed);
    const recLine=won?(justBest?(prevB?('أسرع وقت جديد! كان '+secTxt(prevB)):'أول مرة تخلص السلك كله'):('أسرع وقت: '+secTxt(best))):(best?('أسرع وقت: '+secTxt(best)):'لسه مخلصتهوش ولا مرة');
    const body=won?('وقتك: '+t+' · فضلتلك '+lifeTxt(lives)):('وصلت للمستوى '+(li+1)+' من 3');
    el.insertAdjacentHTML('afterbegin',`<div class="panel pop" style="text-align:center">
      <div class="big gold">${won?'خلصت السلك كله!':'السلك كهربك'}</div>
      <div class="muted" style="margin-top:6px">${body}</div>
      <div class="muted" style="font-size:12.5px;margin-top:4px">${recLine}</div>
      <div class="row" style="gap:8px;margin-top:9px">
        <button class="btn" id="wnew" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>
        <button class="btn alt" id="wsh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>
      </div></div>`);
    const nb=$('#wnew');if(nb)nb.onclick=()=>restart();
    const sb=$('#wsh');if(sb)sb.onclick=()=>shareResult('wire',won?('لعبة السلك · خلصت الـ 3 مستويات في '+t):('لعبة السلك · وصلت للمستوى '+(li+1)+' من 3'));
    try{el.querySelector('.panel.pop').scrollIntoView({block:'center'})}catch(e){}
  };
  const restart=()=>{
    const p=el.querySelector('.panel.pop');if(p)p.remove();
    const w=$('#wend');if(w){w.style.display='none';w.innerHTML=''}
    init();
  };
  const winLevel=()=>{
    beep(900,.1);later(90,()=>beep(1150,.12));
    if(li>=2){won=true;prevB=best;const e=elapsed||1;if(best===0||e<best){best=e;store.set('wirebest',best);justBest=true}else{justBest=false}hud();later(400,finish);return}
    li++;startLevel(li);
    const m=$('#wm');if(m)m.textContent='مستوى '+(li+1)+' — كمّل!';
  };
  const move=(x,y)=>{
    if(over||touch>0)return;
    started=true;
    ringx=x;ringy=y;
    const n=near(x,y);
    if(n.d>TOL){buzzAt();return}
    if(n.t>prog+0.001){
      prog=n.t;
      if(prog>0.98)winLevel();
    }
  };
  const pt=e=>{
    const r=cv.getBoundingClientRect();
    return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height};
  };
  cv.addEventListener('pointerdown',e=>{
    const p=pt(e);
    if(Math.hypot(p.x-ringx,p.y-ringy)<90){dragging=true;move(p.x,p.y)}
    if(e&&e.preventDefault)e.preventDefault();
  });
  cv.addEventListener('pointermove',e=>{
    if(!dragging)return;
    const p=pt(e);move(p.x,p.y);
    if(e&&e.preventDefault)e.preventDefault();
  });
  cv.addEventListener('pointerup',()=>{dragging=false});
  cv.addEventListener('pointercancel',()=>{dragging=false});
  cv.addEventListener('click',()=>{if(over)openGame('wire')});
  window.__wire=()=>({prog:()=>prog,lives:()=>lives,level:()=>li,tol:()=>TOL,ring:()=>({x:ringx,y:ringy}),over:()=>over,won:()=>won,pts:()=>pts.length,
    move:(x,y)=>{dragging=true;move(x,y)},release:()=>{dragging=false},
    follow:t=>{const i=Math.min(pts.length-1,Math.max(0,Math.round(t*(pts.length-1))));move(pts[i][0],pts[i][1])},
    offset:(dx,dy)=>{move(ringx+dx,ringy+dy)},frame:()=>{elapsed=Math.floor((Date.now()-t0)/1000);hud()}});
  const init=()=>{
    const my=++gen;
    li=0;lives=3;elapsed=0;over=false;won=false;justBest=false;t0=Date.now();
    startLevel(0);
    every(16,()=>{
      if(my!==gen)return;
      if(touch>0)touch--;
      if(shake>0)shake--;
      spark=spark.filter(s=>{s.t--;return s.t>0});
      if(!over&&started){elapsed=Math.floor((Date.now()-t0)/1000);const c=$('#wt');if(c)c.textContent=elapsed}
      paint();
    });
  };
  init();
});
