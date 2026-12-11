/* ===== الحطّاب ===== */
add('timber','الحطّاب','🪓','ألعاب أركيد','اضغط يمين وشمال وقطّع الشجرة بسرعة — خد بالك من الفروع والوقت بيخلص',el=>{
  const ok=alive();
  const W=640,H=800,GY=706,SH=82,TW=116,CX=320,NSEG=9;
  let over=false,started=false,score=0,energy=1,side=-1,swing=0,shake=0,segs=[],fx=[],last='',tipT=0;
  let best=store.get('timberbest',0)||0;
  el.innerHTML=`<div class="panel row" style="justify-content:space-between;gap:4px"><span style="white-space:nowrap">نتيجة <b class="gold" id="ts" style="font-size:19px">0</b></span><span style="white-space:nowrap">أحسن <b class="gold" id="tb" style="font-size:17px">${best||0}</b></span></div><canvas id="tc" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas><div class="panel" id="tm" style="text-align:center;font-size:14px;margin-top:8px">اضغط على يمين أو شمال الشاشة عشان تقطّع</div><div id="tend" style="display:none"></div>`;
  const cv=$('#tc'),g=cv.getContext('2d');
  const hud=()=>{const a=$('#ts');if(a)a.textContent=score;const b=$('#tb');if(b)b.textContent=best||0};
  const nextBranch=()=>{
    // never two branches on opposite sides back to back in an unpassable way: keep it fair
    let b=Math.random()<0.5?0:(Math.random()<0.5?-1:1);
    if(last&&b!==0&&b===-last&&Math.random()<0.7)b=0;
    return b;
  };
  const addSeg=()=>{const b=segs.length<2?0:nextBranch();segs.push({b:b});if(b!==0)last=b};
  /* ---- cached background ---- */
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;
  (()=>{
    const b=bg.getContext('2d');
    const gr=b.createLinearGradient(0,0,0,H);
    gr.addColorStop(0,'#8fd0f5');gr.addColorStop(.55,'#cdeefb');gr.addColorStop(1,'#eaf8e0');
    b.fillStyle=gr;b.fillRect(0,0,W,H);
    // sun
    const sg=b.createRadialGradient(500,130,10,500,130,120);
    sg.addColorStop(0,'rgba(255,244,190,.95)');sg.addColorStop(1,'rgba(255,244,190,0)');
    b.fillStyle=sg;b.fillRect(300,0,340,300);
    b.fillStyle='#fff6c9';b.beginPath();b.arc(500,130,34,0,7);b.fill();
    // clouds
    b.fillStyle='rgba(255,255,255,.85)';
    for(const c of [[120,150,1],[380,240,.8],[560,330,.6]]){
      b.beginPath();b.arc(c[0],c[1],34*c[2],0,7);b.arc(c[0]+34*c[2],c[1]+6,28*c[2],0,7);b.arc(c[0]-34*c[2],c[1]+8,26*c[2],0,7);b.fill();
    }
    // far hills + pines
    b.fillStyle='#9cc9a0';b.beginPath();b.moveTo(0,560);
    for(let x=0;x<=W;x+=20)b.lineTo(x,540+Math.sin(x/90)*26);
    b.lineTo(W,H);b.lineTo(0,H);b.fill();
    for(let i=0;i<14;i++){
      const x=20+i*46+(i%3)*8,y=600+(i%4)*12,h=70+(i%5)*12;
      b.fillStyle=i%2?'#3f8f5a':'#2f7a4a';
      b.beginPath();b.moveTo(x,y-h);b.lineTo(x+h*0.32,y);b.lineTo(x-h*0.32,y);b.closePath();b.fill();
    }
    // ground
    const gg=b.createLinearGradient(0,GY,0,H);
    gg.addColorStop(0,'#5bb55e');gg.addColorStop(1,'#2f7d3b');
    b.fillStyle=gg;b.fillRect(0,GY,W,H-GY);
    b.fillStyle='#74c875';b.fillRect(0,GY,W,8);
    b.fillStyle='rgba(255,255,255,.12)';
    for(let i=0;i<40;i++){b.fillRect((i*83)%W,GY+14+(i*37)%70,14,3)}
    // stump base
    b.fillStyle='rgba(0,0,0,.18)';b.beginPath();b.ellipse(CX,GY+6,90,14,0,0,7);b.fill();
  })();
  /* ---- drawing ---- */
  const drawSeg=(y,sg)=>{
    // trunk
    const x=CX-TW/2;
    const tg=g.createLinearGradient(x,0,x+TW,0);
    tg.addColorStop(0,'#8a5a32');tg.addColorStop(.35,'#b9834d');tg.addColorStop(.7,'#a2703f');tg.addColorStop(1,'#6e4524');
    g.fillStyle=tg;g.fillRect(x,y,TW,SH+1);
    g.fillStyle='rgba(60,35,15,.28)';
    for(let i=0;i<4;i++)g.fillRect(x+14+i*26,y+6+(i%2)*14,3,SH-22-(i%3)*8);
    g.fillStyle='rgba(255,255,255,.1)';g.fillRect(x+6,y,6,SH);
    g.fillStyle='rgba(40,22,8,.35)';g.fillRect(x,y+SH-3,TW,3);
    if(sg.b!==0){
      const dir=sg.b,bx=dir<0?x-130:x+TW;
      g.fillStyle='#7a4d28';g.fillRect(bx,y+SH*0.38,130,16);
      g.fillStyle='#5f3a1c';g.fillRect(bx,y+SH*0.38+12,130,4);
      // leaves
      const lx=dir<0?x-118:x+TW+34;
      const cols=['#2f9e55','#3fb866','#26874a'];
      for(let i=0;i<4;i++){
        g.fillStyle=cols[i%3];
        g.beginPath();g.ellipse(lx+i*22*(dir<0?1:1)+(i%2)*6,y+SH*0.38+(i%2?-10:2),30,18,0,0,7);g.fill();
      }
    }
  };
  const drawMan=()=>{
    const dir=side,bx=CX+dir*(TW/2+54),by=GY+2;
    g.save();g.translate(bx,by);g.scale(-dir,1);
    // shadow
    g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(0,4,34,9,0,0,7);g.fill();
    // legs
    g.fillStyle='#2b3a67';g.fillRect(-16,-34,13,34);g.fillRect(3,-34,13,34);
    g.fillStyle='#3a2a1a';g.fillRect(-19,-6,17,8);g.fillRect(2,-6,17,8);
    // torso plaid
    g.fillStyle='#d6342c';g.beginPath();g.roundRect(-20,-84,40,52,8);g.fill();
    g.strokeStyle='rgba(40,0,0,.35)';g.lineWidth=3;
    for(let i=0;i<4;i++){g.beginPath();g.moveTo(-18+i*11,-82);g.lineTo(-18+i*11,-34);g.stroke()}
    for(let i=0;i<4;i++){g.beginPath();g.moveTo(-20,-76+i*12);g.lineTo(20,-76+i*12);g.stroke()}
    // head
    g.fillStyle='#f1c9a0';g.beginPath();g.arc(0,-98,15,0,7);g.fill();
    g.fillStyle='#5a3a22';g.beginPath();g.arc(0,-92,13,0.1,Math.PI-0.1);g.fill();
    g.fillStyle='#222';g.fillRect(5,-101,3,4);
    // cap
    g.fillStyle='#2d6cdf';g.beginPath();g.arc(0,-103,15,Math.PI,Math.PI*2);g.fill();
    g.fillRect(2,-104,22,5);
    // arm + axe (swing)
    const a=swing>0?(-0.9+swing*0.12):0.5;
    g.save();g.translate(14,-70);g.rotate(a);
    g.fillStyle='#d6342c';g.fillRect(-4,-4,34,10);
    g.fillStyle='#f1c9a0';g.beginPath();g.arc(32,1,6,0,7);g.fill();
    g.fillStyle='#7a4d28';g.fillRect(26,-30,7,64);
    g.fillStyle='#c9d3de';g.beginPath();g.moveTo(33,-28);g.lineTo(58,-36);g.lineTo(58,-6);g.lineTo(33,-12);g.closePath();g.fill();
    g.fillStyle='#fff';g.fillRect(52,-34,3,26);
    g.restore();
    g.restore();
  };
  const paint=()=>{
    g.save();
    if(shake>0)g.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);
    g.drawImage(bg,0,0);
    for(let i=0;i<segs.length;i++){
      const y=GY-(i+1)*SH;
      if(y<-SH)break;
      drawSeg(y,segs[i]);
    }
    // crown on top of visible trunk
    const topY=GY-Math.min(segs.length,NSEG)*SH;
    g.fillStyle='#2f9e55';g.beginPath();g.ellipse(CX,topY-6,92,50,0,0,7);g.fill();
    g.fillStyle='#3fb866';g.beginPath();g.ellipse(CX-20,topY-22,58,34,0,0,7);g.fill();
    for(const p of fx){
      g.save();g.globalAlpha=Math.min(1,p.t/14);g.translate(p.x,p.y);g.rotate(p.r);
      g.fillStyle=p.c;g.fillRect(-p.w/2,-p.h/2,p.w,p.h);g.restore();
    }
    drawMan();
    // energy bar
    g.fillStyle='rgba(20,30,40,.55)';g.beginPath();g.roundRect(70,28,W-140,26,13);g.fill();
    const ew=Math.max(0,(W-148)*energy);
    if(ew>2){
      const eg=g.createLinearGradient(74,0,W-74,0);
      eg.addColorStop(0,energy<0.28?'#ff5a4a':'#ffd23a');eg.addColorStop(1,energy<0.28?'#ff9a4a':'#7bd34a');
      g.fillStyle=eg;g.beginPath();g.roundRect(74,32,ew,18,9);g.fill();
    }
    g.fillStyle='rgba(255,255,255,.9)';g.font='bold 78px system-ui';g.textAlign='center';
    g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=6;g.strokeText(String(score),W/2,140);g.fillText(String(score),W/2,140);
    if(!started&&!over){
      g.fillStyle='rgba(10,30,20,.38)';g.fillRect(0,170,W,70);
      g.fillStyle='#fff';g.font='bold 28px system-ui';g.fillText('اضغط يمين أو شمال',W/2,215);
    }
    g.restore();
  };
  /* ---- logic ---- */
  const finish=why=>{
    over=true;
    const m=$('#tm');if(m)m.style.display='none';
    if(score>best){best=score;store.set('timberbest',best)}
    hud();
    const p=$('#tend');
    if(p){
      p.style.display='block';p.className='panel';
      p.innerHTML='<div style="text-align:center;font-size:19px;font-weight:800">'+(why==='hit'?'الفرع ضربك':'الوقت خلص')+'</div><div style="text-align:center;font-size:15px;opacity:.85;margin:4px 0 10px">قطّعت '+score+' جزء'+(score>=best&&score>0?' (أحسن نتيجة!)':'')+'</div><button class="btn" id="trep">العب تاني</button>';
      const b=$('#trep');if(b)b.onclick=()=>openGame('timber');
    }
    beep(300,.25);buzz(60);
  };
  const chop=s=>{
    if(over)return;
    started=true;
    side=s;swing=6;
    const gone=segs.shift();
    addSeg();
    score++;
    energy=Math.min(1,energy+0.055);
    // flying chunk
    fx.push({x:CX,y:GY-SH/2,vx:-s*(9+Math.random()*4),vy:-7,r:0,vr:-s*0.25,w:TW,h:SH-8,c:'#b9834d',t:22});
    if(gone&&gone.b!==0)fx.push({x:CX+gone.b*(TW/2+60),y:GY-SH/2,vx:-s*7,vy:-5,r:0,vr:-s*0.2,w:120,h:16,c:'#2f9e55',t:22});
    for(let i=0;i<5;i++)fx.push({x:CX+s*30,y:GY-SH/2,vx:s*(2+Math.random()*4),vy:-3-Math.random()*4,r:0,vr:0.3,w:8,h:5,c:'#e4b97e',t:20});
    hud();beep(520+Math.min(400,score*6),.04);
    if(segs[0]&&segs[0].b===s){shake=14;finish('hit')}
  };
  const step=()=>{
    if(swing>0)swing--;
    if(shake>0)shake--;
    fx=fx.filter(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=0.9;p.r+=p.vr||0;p.t--;return p.t>0});
    if(started&&!over){
      energy-=0.0032+Math.min(0.006,score*0.00005);
      if(energy<=0){energy=0;finish('time')}
    }
  };
  const tapAt=e=>{
    const r=cv.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width;
    if(over)return;
    chop(x<0.5?-1:1);
  };
  cv.addEventListener('pointerdown',e=>{tapAt(e);if(e&&e.preventDefault)e.preventDefault()});
  cv.addEventListener('click',()=>{if(over)openGame('timber')});
  window.__timber=()=>({score:()=>score,over:()=>over,best:()=>best,energy:()=>+energy.toFixed(3),side:()=>side,started:()=>started,
    segs:()=>segs.map(s=>s.b),chop:s=>chop(s),tick:n=>{for(let i=0;i<n;i++)step();paint()},
    safe:()=>{const b=segs[1]?segs[1].b:0;return b===-1?1:-1},
    force:b=>{if(segs[1])segs[1].b=b},render:()=>paint(),off:()=>{loopOn=false}});
  let loopOn=true;
  const init=()=>{
    over=false;started=false;score=0;energy=1;side=-1;swing=0;shake=0;segs=[];fx=[];last='';
    for(let i=0;i<NSEG+3;i++)addSeg();
    hud();paint();
    every(16,()=>{if(!loopOn)return;step();paint()});
  };
  init();
});
