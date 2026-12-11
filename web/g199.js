/* ===== ضربة البيسبول ===== */
add('baseball','ضربة البيسبول','⚾','ألعاب أركيد','اضرب الكورة في الوقت الصح وطلّعها بره الملعب',el=>{
  const ok=alive();
  const W=640,H=800,TAU=6.283185;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const HOR=372,MOUND=474,PLATE=700;
  let score=0,strikes=0,pitchN=0,phase='wait',waitT=70,over=false,tk=0,loopOn=true;
  let ball=null,swingT=0,flight=null,msg='',msgT=0,crowd=0,fx=[],best=store.get('bsbest',0)||0;
  el.innerHTML=`<div class="panel row" style="justify-content:space-between;gap:4px"><span style="white-space:nowrap">نقط <b class="gold" id="bs" style="font-size:19px">0</b></span><span style="white-space:nowrap">ضربات <b id="bl" style="font-size:17px">0/3</b></span><span style="white-space:nowrap">أحسن <b class="gold" id="bb" style="font-size:17px">${best||0}</b></span></div><canvas id="bc" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas><div class="panel" id="bm" style="text-align:center;font-size:14px;margin-top:8px">دوس على الشاشة بالظبط لما الكورة توصل للطاسة</div><div id="bend" style="display:none"></div>`;
  const cv=$('#bc'),g=cv.getContext('2d');
  const hud=()=>{const a=$('#bs');if(a)a.textContent=score;const b=$('#bl');if(b)b.textContent=strikes+'/3';const c=$('#bb');if(c)c.textContent=best||0};
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;
  (()=>{
    const b=bg.getContext('2d');
    const sky=b.createLinearGradient(0,0,0,HOR);
    sky.addColorStop(0,'#081326');sky.addColorStop(.55,'#123055');sky.addColorStop(1,'#2a4a72');
    b.fillStyle=sky;b.fillRect(0,0,W,HOR);
    // stadium lights
    for(const lx of [70,570]){
      b.fillStyle='#1a2b46';b.fillRect(lx-4,86,8,120);
      b.fillStyle='#f4f7d8';b.fillRect(lx-30,58,60,26);
      b.fillStyle='rgba(240,245,200,.16)';b.beginPath();b.ellipse(lx,84,74,40,0,0,TAU);b.fill();
    }
    // stands
    b.fillStyle='#16233c';b.fillRect(0,196,W,HOR-196);
    for(let row=0;row<7;row++){
      for(let i=0;i<34;i++){
        const cx=10+i*19+((row%2)*9),cy=206+row*21;
        b.fillStyle=['#3b4d6e','#4a5f85','#2e3f5c','#5b6f96'][(i+row)%4];
        b.fillRect(cx,cy,8,11);
      }
    }
    // fence wall
    b.fillStyle='#0e1a2e';b.fillRect(0,HOR-16,W,20);
    b.fillStyle='#1d3b63';b.fillRect(0,HOR-12,W,12);
    for(let i=0;i<8;i++){b.fillStyle=i%2?'#254b7a':'#1b3a5f';b.fillRect(i*80+4,HOR-11,72,10)}
    // field
    const gr=b.createLinearGradient(0,HOR,0,H);
    gr.addColorStop(0,'#2f7a3a');gr.addColorStop(1,'#1d5c2b');
    b.fillStyle=gr;b.fillRect(0,HOR,W,H-HOR);
    for(let i=0;i<9;i++){
      b.fillStyle=i%2?'rgba(255,255,255,.05)':'rgba(0,0,0,.05)';
      b.beginPath();b.moveTo(-60+i*90,HOR);b.lineTo(-10+i*90,HOR);b.lineTo(60+i*130,H);b.lineTo(-120+i*130,H);b.closePath();b.fill();
    }
    // infield dirt
    b.fillStyle='#8d6136';b.beginPath();b.ellipse(320,600,300,150,0,0,TAU);b.fill();
    b.fillStyle='#2f7a3a';b.beginPath();b.ellipse(320,566,150,86,0,0,TAU);b.fill();
    // bases
    b.fillStyle='#f2f4f7';
    b.save();b.translate(320,650);b.rotate(Math.PI/4);b.fillRect(-15,-15,30,30);b.restore();
    b.save();b.translate(320,520);b.rotate(Math.PI/4);b.fillRect(-11,-11,22,22);b.restore();
    b.save();b.translate(180,590);b.rotate(Math.PI/4);b.fillRect(-11,-11,22,22);b.restore();
    b.save();b.translate(460,590);b.rotate(Math.PI/4);b.fillRect(-11,-11,22,22);b.restore();
    // home plate
    b.fillStyle='#f2f4f7';b.beginPath();b.moveTo(306,PLATE-8);b.lineTo(334,PLATE-8);b.lineTo(334,PLATE+6);b.lineTo(320,PLATE+16);b.lineTo(306,PLATE+6);b.closePath();b.fill();
    // mound
    b.fillStyle='#9a6b3c';b.beginPath();b.ellipse(320,MOUND+16,74,26,0,0,TAU);b.fill();
  })();
  const pitch=()=>{
    pitchN++;
    const T=Math.round(rr(80,96)-Math.min(28,pitchN*2.4));
    ball={t:0,T:T,x0:320+rr(-30,30),curve:rr(-46,46),drop:rr(0,16),spin:0};
    phase='pitch';
  };
  const bpos=()=>{
    const p=Math.min(1.12,ball.t/ball.T);
    return {x:ball.x0+(320-ball.x0)*p+ball.curve*Math.sin(p*Math.PI),y:MOUND+(PLATE-MOUND)*p+ball.drop*p*p,r:4+15*p,p:p};
  };
  const finish=()=>{
    if(over)return;
    over=true;
    if(score>best){best=score;store.set('bsbest',best)}
    hud();
    const m=$('#bm');if(m)m.style.display='none';
    const p=$('#bend');
    if(p){
      p.style.display='block';p.className='panel';
      p.innerHTML='<div style="text-align:center;font-size:19px;font-weight:800">خلصت الماتش</div><div style="text-align:center;font-size:15px;opacity:.85;margin:4px 0 10px">جمعت '+score+' نقطة في '+pitchN+' كورة'+(score>=best&&score>0?' 🏆 رقم قياسي':'')+'</div><button class="btn" id="br">العب تاني</button>';
      const b=$('#br');if(b)b.onclick=()=>openGame('baseball');
    }
  };
  const strike=(t)=>{
    strikes++;msg=t;msgT=54;beep(190,.2);buzz(70);
    hud();
    if(strikes>=3){finish();return}
    phase='wait';waitT=54;ball=null;
  };
  const hit=(q)=>{
    const hr=q>0.88;
    flight={t:0,T:hr?54:46,x0:320,y0:PLATE,tx:320+rr(-1,1)*(150+250*q),ty:hr?-120:HOR+50+rr(0,90)*(1-q),hr:hr,q:q,tr:[]};
    phase='flight';
    msg=hr?'هوم رن!':q>0.62?'ضربة قوية':'ضربة';msgT=70;
    beep(hr?1250:820,.09);if(hr)beep(1600,.12);
    swingT=13;
  };
  const swing=()=>{
    if(over||phase!=='pitch')return;
    swingT=13;
    const p=ball.t/ball.T;
    const q=1-Math.abs(p-0.93)/0.15;
    if(q>0.18)hit(Math.min(1,q));
    else strike('خارج!');
  };
  const step=()=>{
    tk++;
    if(swingT>0)swingT--;
    if(msgT>0)msgT--;
    if(crowd>0)crowd--;
    for(const f of fx){f.x+=f.vx;f.y+=f.vy;f.vy+=0.16;f.t--}
    fx=fx.filter(f=>f.t>0);
    if(over)return;
    if(phase==='wait'){
      waitT--;
      if(waitT<=0){
        if(pitchN>=12){finish();return}
        pitch();
      }
    }else if(phase==='pitch'){
      ball.t++;ball.spin+=0.45;
      if(ball.t/ball.T>=1.06)strike('ضربة!');
    }else if(phase==='flight'){
      flight.t++;
      const p=Math.min(1,flight.t/flight.T);
      const e=1-Math.pow(1-p,2.2);
      const bx=flight.x0+(flight.tx-flight.x0)*e;
      const by=flight.y0+(flight.ty-flight.y0)*e-140*Math.sin(p*Math.PI)*flight.q;
      flight.tr.push({x:bx,y:by,r:12*(1-0.7*p)});
      if(flight.tr.length>16)flight.tr.shift();
      if(flight.t>=flight.T){
        const pts=flight.hr?50:flight.q>0.62?20:10;
        score+=pts;
        msg=(flight.hr?'هوم رن! +':'+')+pts;msgT=70;
        if(flight.hr){crowd=110;for(let i=0;i<18;i++)fx.push({x:320+rr(-90,90),y:HOR-rr(0,40),vx:rr(-3,3),vy:rr(-6,-2),t:40,c:['#ffd23a','#ff5c8a','#7ee787','#4fc3f7'][Math.floor(rr(4))]})}
        hud();
        flight=null;ball=null;phase='wait';waitT=50;
        if(pitchN>=12)finish();
      }
    }
  };
  const drawBall=(x,y,r,spin)=>{
    g.save();g.translate(x,y);
    g.fillStyle='#f4f6f8';g.beginPath();g.arc(0,0,r,0,TAU);g.fill();
    g.strokeStyle='#c62828';g.lineWidth=Math.max(1.5,r*0.18);
    g.beginPath();g.arc(-r*0.25,0,r*0.85,0.5+spin*0.2,1.5+spin*0.2);g.stroke();
    g.beginPath();g.arc(r*0.35,0,r*0.8,-1.4+spin*0.2,-0.4+spin*0.2);g.stroke();
    g.restore();
  };
  const drawPitcher=()=>{
    const px=320,py=MOUND+4;
    g.fillStyle='#20304d';g.fillRect(px-13,py-30,10,26);g.fillRect(px+3,py-30,10,26);
    g.fillStyle='#e8eef7';g.fillRect(px-16,py-62,32,34);
    g.fillStyle='#c62828';g.fillRect(px-16,py-62,32,7);
    g.fillStyle='#f0c9a0';g.beginPath();g.arc(px,py-72,11,0,TAU);g.fill();
    g.fillStyle='#1b2a44';g.beginPath();g.arc(px,py-74,12,Math.PI*1.02,Math.PI*1.98);g.fill();
    // arm
    const sw=phase==='pitch'?Math.min(1,ball.t/ball.T*2.4):0;
    g.strokeStyle='#f0c9a0';g.lineWidth=7;g.lineCap='round';
    g.beginPath();g.moveTo(px+12,py-56);g.lineTo(px+12+18*Math.cos(-1.2+sw*2.4),py-56+18*Math.sin(-1.2+sw*2.4));g.stroke();
  };
  const drawBatter=()=>{
    const bx=412,by=724;
    const sw=swingT>0?1-swingT/13:0;
    g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(bx,by+6,34,9,0,0,TAU);g.fill();
    g.fillStyle='#22304a';g.fillRect(bx-16,by-54,13,54);g.fillRect(bx+3,by-54,13,54);
    g.fillStyle='#2f4f86';g.beginPath();g.moveTo(bx-20,by-98);g.lineTo(bx+20,by-98);g.lineTo(bx+16,by-50);g.lineTo(bx-16,by-50);g.closePath();g.fill();
    g.fillStyle='#f0c9a0';g.beginPath();g.arc(bx,by-112,14,0,TAU);g.fill();
    g.fillStyle='#c62828';g.beginPath();g.arc(bx,by-114,15,Math.PI*1.02,Math.PI*1.98);g.fill();
    g.fillStyle='#c62828';g.fillRect(bx-16,by-116,6,10);
    // bat
    const ang=-2.5+sw*3.4;
    g.save();g.translate(bx+4,by-92);g.rotate(ang);
    g.fillStyle='#b5793a';g.fillRect(0,-5,92,10);
    g.fillStyle='#8a5a2b';g.fillRect(0,-5,18,10);
    g.restore();
    g.strokeStyle='#f0c9a0';g.lineWidth=8;g.lineCap='round';
    g.beginPath();g.moveTo(bx+2,by-92);g.lineTo(bx+2+16*Math.cos(ang),by-92+16*Math.sin(ang));g.stroke();
  };
  const paint=()=>{
    g.drawImage(bg,0,0);
    // crowd cheer
    if(crowd>0){
      for(let i=0;i<26;i++){
        const cx=14+i*24,cy=250-((i*7+crowd*3)%26);
        g.fillStyle=['#ffd23a','#ff5c8a','#7ee787','#4fc3f7'][i%4];
        g.fillRect(cx,cy,9,12);
      }
    }
    drawPitcher();
    drawBatter();
    if(phase==='pitch'&&ball){const b=bpos();drawBall(b.x,b.y,b.r,ball.spin)}
    if(phase==='flight'&&flight){
      for(let i=0;i<flight.tr.length;i++){
        const t=flight.tr[i];
        g.fillStyle='rgba(255,255,255,'+(0.06+i/flight.tr.length*0.22).toFixed(3)+')';
        g.beginPath();g.arc(t.x,t.y,t.r,0,TAU);g.fill();
      }
      const p=Math.min(1,flight.t/flight.T),e=1-Math.pow(1-p,2.2);
      const bx=flight.x0+(flight.tx-flight.x0)*e;
      const by=flight.y0+(flight.ty-flight.y0)*e-140*Math.sin(p*Math.PI)*flight.q;
      drawBall(bx,by,Math.max(3,12*(1-0.7*p)),p*8);
    }
    for(const f of fx){g.globalAlpha=Math.min(1,f.t/20);g.fillStyle=f.c;g.fillRect(f.x,f.y,6,6)}
    g.globalAlpha=1;
    // HUD
    g.fillStyle='rgba(8,18,32,.66)';
    g.beginPath();g.moveTo(28,16);g.lineTo(188,16);g.quadraticCurveTo(200,16,200,28);g.lineTo(200,50);g.quadraticCurveTo(200,62,188,62);g.lineTo(28,62);g.quadraticCurveTo(16,62,16,50);g.lineTo(16,28);g.quadraticCurveTo(16,16,28,16);g.closePath();g.fill();
    g.textAlign='left';g.fillStyle='#fff';g.font='bold 27px system-ui';
    g.fillText(String(score),32,52);
    const swd=g.measureText(String(score)).width;
    g.font='bold 13px system-ui';g.fillStyle='rgba(255,255,255,.7)';g.fillText('نقطة',32+swd+7,50);
    for(let i=0;i<3;i++){
      g.fillStyle=i<strikes?'#ff5c5c':'rgba(255,255,255,.22)';
      g.beginPath();g.arc(136+i*22,39,7.5,0,TAU);g.fill();
    }
    for(let i=0;i<12;i++){
      g.fillStyle=i<pitchN?'#7ee787':'rgba(255,255,255,.18)';
      g.fillRect(W-18-12*9+i*9,20,6,18);
    }
    if(msgT>0){
      g.textAlign='center';g.font='bold 40px system-ui';
      const tw=g.measureText(msg).width,bx=W/2-tw/2-22,by=132,bw=tw+44,bh=60,rd=18;
      g.fillStyle='rgba(8,14,26,.72)';g.beginPath();
      g.moveTo(bx+rd,by);g.lineTo(bx+bw-rd,by);g.quadraticCurveTo(bx+bw,by,bx+bw,by+rd);
      g.lineTo(bx+bw,by+bh-rd);g.quadraticCurveTo(bx+bw,by+bh,bx+bw-rd,by+bh);
      g.lineTo(bx+rd,by+bh);g.quadraticCurveTo(bx,by+bh,bx,by+bh-rd);
      g.lineTo(bx,by+rd);g.quadraticCurveTo(bx,by,bx+rd,by);g.closePath();g.fill();
      g.fillStyle=msg.indexOf('هوم')===0?'#ffd23a':'#ffffff';g.fillText(msg,W/2,by+44);
    }
  };
  cv.addEventListener('pointerdown',e=>{if(e&&e.preventDefault)e.preventDefault();swing()});
  window.__bs=()=>({score:()=>score,strikes:()=>strikes,pitchN:()=>pitchN,phase:()=>phase,over:()=>over,
    ball:()=>ball?{t:ball.t,T:ball.T,p:ball.t/ball.T}:null,
    setP:p=>{if(ball)ball.t=Math.round(p*ball.T)},
    swing:()=>swing(),
    force:n=>{strikes=n},
    step:n=>{for(let i=0;i<n;i++)step();paint()},
    pilot:n=>{let k=0;while(k<n&&!over){step();k++}paint()},
    render:()=>paint(),
    off:()=>{loopOn=false}});
  paint();
  every(16,()=>{if(!loopOn)return;step();paint()});
});
