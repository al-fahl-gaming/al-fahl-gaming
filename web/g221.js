/* ===== سباق التجديف ===== */
add('rowboat','سباق التجديف','🛶','ألعاب سرعة','دوس شمال ويمين بالتبادل عشان تجدف وتجري، واستخدم ناحية واحدة عشان تلف وتتفادى الصخور',el=>{
  const W=640,H=620,TAU=6.2831853,RIVER_L=74,RIVER_R=566;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('rbbest',0)||0;
  let bx=320,vx=0,sp=0,dist=0,last='',stroke=0,taps=0,t0=0,left=60,inv=0,
      state='row',rocks=[],trees=[],foam=[],parts=[],pops=[],ripples=[],newBest=false,
      clock=Date.now(),loopOn=true,shake=0,rowAnim=0,rowSide=0,drag=null;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>المسافة <b class="gold" id="rbd" style="font-size:19px">0</b> م</span>
    <span>السرعة <b id="rbs" style="font-size:19px">0</b></span>
    <span>الوقت <b class="gold" id="rbt" style="font-size:19px">60</b></span></div>
  <div class="row"><canvas id="rbc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0b2233;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px">دوس على الشمال واليمين بالتبادل — كل ما تبدّل الناحية القارب يمشي أسرع. لو دوست ناحية واحدة بس القارب يلف ناحيتها التانية</div>`;
  const cv=$('#rbc',el),g=cv.getContext('2d');
  const upd=()=>{const a=$('#rbd',el);if(a)a.textContent=Math.round(dist);
    const b=$('#rbs',el);if(b)b.textContent=Math.round(sp*7);
    const c=$('#rbt',el);if(c)c.textContent=Math.max(0,Math.ceil(left))};

  const reset=()=>{
    bx=320;vx=0;sp=1.2;dist=0;last='';stroke=0;taps=0;t0=0;left=60;state='row';
    rocks=[];trees=[];foam=[];inv=0;parts=[];pops=[];ripples=[];newBest=false;shake=0;drag=null;rowAnim=0;
    for(let i=0;i<26;i++)trees.push({x:rr(6,RIVER_L-14),y:rr(-200,H),s:rr(.7,1.3),k:0});
    for(let i=0;i<26;i++)trees.push({x:rr(RIVER_R+14,W-6),y:rr(-200,H),s:rr(.7,1.3),k:0});
    for(let i=0;i<5;i++)rocks.push({x:rr(RIVER_L+40,RIVER_R-40),y:rr(-120,300),r:rr(16,26),a:rr(0,TAU)});
    upd();
  };

  const draw=()=>{
    // ميه
    const wg=g.createLinearGradient(0,0,0,H);
    wg.addColorStop(0,'#0e3a52');wg.addColorStop(.5,'#12546f');wg.addColorStop(1,'#0a2b3f');
    g.fillStyle=wg;g.fillRect(0,0,W,H);
    // موج
    g.strokeStyle='rgba(160,220,255,.10)';g.lineWidth=2;
    for(let i=0;i<16;i++){
      const y=((i*46+ (Date.now()/26)%46)+H)%H;
      g.beginPath();g.moveTo(RIVER_L,y);
      for(let x=RIVER_L;x<=RIVER_R;x+=26)g.lineTo(x,y+Math.sin((x+i*30)/40)*4);
      g.stroke();
    }
    // شطوط
    for(const side of [0,1]){
      const x0=side?RIVER_R:0, x1=side?W:RIVER_L;
      const bg=g.createLinearGradient(x0,0,x1,0);
      bg.addColorStop(0,side?'#2f5d34':'#264d2b');bg.addColorStop(1,side?'#264d2b':'#2f5d34');
      g.fillStyle=bg;g.fillRect(Math.min(x0,x1),0,Math.abs(x1-x0),H);
      g.fillStyle='#d8c48a';g.fillRect(side?RIVER_R-6:RIVER_L,0,6,H);
    }
    // شجر
    for(const t of trees){
      g.fillStyle='#3f7a41';g.beginPath();g.arc(t.x,t.y,13*t.s,0,TAU);g.fill();
      g.fillStyle='#4f9550';g.beginPath();g.arc(t.x-4*t.s,t.y-5*t.s,9*t.s,0,TAU);g.fill();
      g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.arc(t.x+4*t.s,t.y+4*t.s,7*t.s,0,TAU);g.fill();
    }
    // صخور
    for(const r of rocks){
      g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(r.x+3,r.y+5,r.r*1.05,r.r*.85,0,0,TAU);g.fill();
      g.fillStyle='#6b7480';g.beginPath();
      for(let k=0;k<8;k++){const a=k*TAU/8+r.a;const rad=r.r*(k%2?0.82:1.05);const xx=r.x+Math.cos(a)*rad,yy=r.y+Math.sin(a)*rad;k?g.lineTo(xx,yy):g.moveTo(xx,yy)}
      g.closePath();g.fill();
      g.fillStyle='#8b95a3';g.beginPath();g.arc(r.x-r.r*.25,r.y-r.r*.3,r.r*.42,0,TAU);g.fill();
      g.strokeStyle='rgba(220,245,255,.5)';g.lineWidth=3;
      g.beginPath();g.arc(r.x,r.y,r.r+4,0.2,1.5);g.stroke();
    }
    // أثر القارب
    for(const f of foam){g.globalAlpha=Math.max(0,f.l)*.8;g.fillStyle='#dff4ff';g.beginPath();g.arc(f.x,f.y,f.r,0,TAU);g.fill()}
    g.globalAlpha=1;
    // القارب
    g.save();
    g.translate(bx+(shake?rr(-2,2):0),470);
    g.rotate(Math.max(-0.24,Math.min(0.24,vx*0.07)));
    // مجدافين
    for(const s of [-1,1]){
      const pull=(rowSide===s&&rowAnim>0)?rowAnim:0;
      g.strokeStyle='#c79a5b';g.lineWidth=6;g.lineCap='round';
      g.beginPath();g.moveTo(s*10,-4);g.lineTo(s*(40+pull*10),10+pull*8);g.stroke();
      g.fillStyle='#e6c58f';g.beginPath();g.ellipse(s*(44+pull*10),12+pull*8,9,5,s*0.5,0,TAU);g.fill();
    }
    // بدن القارب
    const hull=g.createLinearGradient(0,-30,0,40);
    hull.addColorStop(0,'#f0a24a');hull.addColorStop(1,'#b9662a');
    g.fillStyle=hull;g.beginPath();
    g.moveTo(0,-40);g.quadraticCurveTo(30,-14,26,28);g.quadraticCurveTo(0,42,-26,28);g.quadraticCurveTo(-30,-14,0,-40);
    g.closePath();g.fill();
    g.fillStyle='#7a3f18';g.beginPath();g.ellipse(0,4,18,20,0,0,TAU);g.fill();
    // مجدف
    g.fillStyle='#f3c39a';g.beginPath();g.arc(0,-2,9,0,TAU);g.fill();
    g.fillStyle='#2b2b3a';g.beginPath();g.arc(0,-6,9,Math.PI*1.05,Math.PI*1.95);g.fill();
    g.strokeStyle='#3a6ea5';g.lineWidth=9;g.beginPath();g.moveTo(0,6);g.lineTo(0,20);g.stroke();
    g.restore();

    // رشاش ونقط
    for(const p of parts){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill()}
    g.globalAlpha=1;
    for(const p of pops){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;g.font='bold 26px system-ui,-apple-system,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(p.txt,p.x,p.y);g.globalAlpha=1}
    g.globalAlpha=1;

    // مؤشر الناحية الجاية
    g.fillStyle='rgba(10,14,26,.45)';g.beginPath();if(g.roundRect)g.roundRect(16,16,160,38,12);else g.rect(16,16,160,38);g.fill();
    g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
    g.fillStyle='#ffd166';g.font='bold 19px system-ui,-apple-system,sans-serif';
    g.fillText(last==='L'?'دوس يمين':'دوس شمال',96,35);

    if(state==='over'){
      g.fillStyle='rgba(8,14,24,.72)';g.fillRect(0,0,W,H);
      g.fillStyle='rgba(26,32,54,.97)';g.beginPath();if(g.roundRect)g.roundRect(W/2-186,H/2-150,372,300,26);else g.rect(W/2-186,H/2-150,372,300);g.fill();
      g.strokeStyle='rgba(255,255,255,.14)';g.lineWidth=2;g.stroke();
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.fillStyle='#fff';g.font='bold 34px system-ui,-apple-system,sans-serif';g.fillText('خلص الوقت',W/2,H/2-92);
      g.fillStyle='#ffd166';g.font='bold 46px system-ui,-apple-system,sans-serif';g.fillText(Math.round(dist)+' م',W/2,H/2-30);
      g.fillStyle=newBest?'#8ef0a8':'#cfd8e6';g.font='bold 20px system-ui,-apple-system,sans-serif';
      g.fillText(newBest?'أبعد مسافة ليك':'الأفضل '+Math.max(best,Math.round(dist))+' م',W/2,H/2+12);
      const tw=g.measureText('تاني').width+56;
      g.fillStyle='rgba(255,255,255,.93)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-tw/2,H/2+52,tw,52,26);else g.rect(W/2-tw/2,H/2+52,tw,52);
      g.fill();
      g.fillStyle='#0d2b20';g.font='bold 28px system-ui,-apple-system,sans-serif';g.fillText('تاني',W/2,H/2+79);
    }
  };

  /* ---------- المنطق ---------- */
  const paddle=side=>{
    if(state!=='row')return;
    if(!t0)t0=Date.now();
    taps++;
    const good=(side!==last);
    stroke=good?Math.min(4,stroke+1):1;
    const boost=(good?0.42:0.16)*(1+stroke*0.10);
    sp+=boost;
    vx+=(side==='L'?0.55:-0.55)*(good?1:0.55);
    last=side;rowSide=(side==='L')?-1:1;rowAnim=1;
    for(let i=0;i<4;i++)parts.push({x:bx+rr(-18,18),y:470+rr(4,20),vx:rr(-1.6,1.6),vy:rr(.4,2.2),r:rr(1.6,3.4),life:1,col:i%2?'#dff4ff':'#9fd8ef'});
    foam.push({x:bx+rr(-14,14),y:508+rr(-4,4),r:rr(3,7),l:1});
    beep(good?520:360,.03);
    upd();
  };

  const endRun=()=>{
    state='over';
    if(Math.round(dist)>best){best=Math.round(dist);store.set('rbbest',best);newBest=true}
    beep(300,.12);upd();
  };

  const step=(dt)=>{
    if(!loopOn)return;
    for(const p of parts){p.x+=p.vx*dt*60;p.y+=p.vy*dt*60;p.life-=dt*1.8}
    parts=parts.filter(p=>p.life>0);
    for(const f of foam){f.y+=sp*1.2*dt*60;f.l-=dt*0.9}
    foam=foam.filter(f=>f.l>0);
    for(const p of pops){p.y-=26*dt;p.life-=dt*1.1}
    pops=pops.filter(p=>p.life>0);
    if(rowAnim>0)rowAnim=Math.max(0,rowAnim-dt*3.4);
    if(shake>0)shake=Math.max(0,shake-dt*3);
    if(inv>0)inv=Math.max(0,inv-dt);
    if(state!=='row')return;
    // وقت
    if(t0)left=60-(Date.now()-t0)/1000;
    if(left<=0.06){left=0;endRun();return}
    // سرعة
    sp+=0.22*dt;                       // تيار
    sp*=Math.pow(0.988,dt*60);
    if(sp>9)sp=9; if(sp<0.6)sp=0.6;
    // اتجاه
    vx*=Math.pow(0.94,dt*60);
    bx+=vx*dt*60;
    if(bx<RIVER_L+26){bx=RIVER_L+26;vx=Math.abs(vx)*0.4;sp*=0.9}
    if(bx>RIVER_R-26){bx=RIVER_R-26;vx=-Math.abs(vx)*0.4;sp*=0.9}
    dist+=sp*dt*60*0.1;
    // عالم بيتحرك
    const dy=sp*dt*60;
    for(const t of trees){t.y+=dy*1.15;if(t.y>H+30){t.y=-30;t.x=t.x<RIVER_L?rr(6,RIVER_L-14):rr(RIVER_R+14,W-6)}}
    for(const r of rocks){
      r.y+=dy;
      if(r.y>H+40){r.y=-rr(60,260);r.x=rr(RIVER_L+40,RIVER_R-40);r.r=rr(15,26)}
      if(inv<=0&&Math.abs(r.x-bx)<r.r+22&&Math.abs(r.y-470)<r.r+30){
        sp*=0.45;shake=1;inv=0.7;vx+=(bx<r.x?-1:1)*1.6;
        pops.push({x:r.x,y:r.y-20,txt:'خبطة',life:1,col:'#ff8a65'});
        for(let i=0;i<10;i++)parts.push({x:r.x,y:r.y,vx:rr(-2.2,2.2),vy:rr(-2.4,.6),r:rr(1.8,3.6),life:1,col:'#dff4ff'});
        beep(180,.08);
      }
    }
    if(taps%3===0)ripples.push({x:bx,y:470,r:12,l:1});
    for(const rp of ripples){rp.r+=70*dt;rp.l-=dt*1.4}
    ripples=ripples.filter(rp=>rp.l>0);
    if(ripples.length>14)ripples.shift();
    upd();
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(state==='over'){reset();draw();return}
    const q=pos(e);
    paddle(q[0]<W/2?'L':'R');
    try{cv.setPointerCapture(e.pointerId)}catch(err){}
  });

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__rb={state:()=>state,dist:()=>dist,speed:()=>sp,time:()=>left,taps:()=>taps,
    best:()=>best,x:()=>bx,paddle:(s)=>paddle(s==='L'||s==='l'?'L':'R'),
    rocks:()=>rocks.map(r=>({x:Math.round(r.x),y:Math.round(r.y),r:Math.round(r.r)})),
    setRock:(i,x,y)=>{if(rocks[i]){rocks[i].x=x;rocks[i].y=y}},
    step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    setTime:(v)=>{left=v;if(t0)t0=Date.now()-(60-v)*1000},reset,render:draw,off:()=>{loopOn=false},run:()=>{loopOn=true;clock=Date.now()}};
});
