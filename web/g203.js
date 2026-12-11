/* ===== القط والفأر ===== */
add('catmouse','القط والفأر','🐭','ألعاب أركيد','حرّك الفأر بصباعك واجمع الجبنة، وابعد عن القطط اللي بتجري وراك',el=>{
  const W=640,H=800,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('cmbest',0)||0;
  let p,tgt,cats,cheese,parts,score,lives,level,over,inv,shake,flash,gt,banner,bT,loopOn=true,last=Date.now();
  el.innerHTML=`<div class="panel row" style="justify-content:space-around;gap:4px"><span>جبنة <b class="gold big" id="cg">0</b></span><span>القلوب <b class="bad big" id="cl">3</b></span><span>المستوى <b class="big" id="cv2">1</b></span><span class="gold">الأفضل <b class="big" id="cb">${best}</b></span></div>
  <div class="row"><canvas id="cmc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#efe6d2;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000055"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px">حرّك صباعك والفأر بيجري وراه · القطط بتزيد كل مستوى</div>`;
  const cv=$('#cmc'),g=cv.getContext('2d');
  const bgl=document.createElement('canvas');bgl.width=W;bgl.height=H;
  (()=>{const b=bgl.getContext('2d');
    b.fillStyle='#f4ecdb';b.fillRect(0,0,W,H);
    const wall=b.createLinearGradient(0,0,0,150);wall.addColorStop(0,'#f7f1e3');wall.addColorStop(1,'#e9dfc9');
    b.fillStyle=wall;b.fillRect(0,0,W,150);
    b.strokeStyle='rgba(180,165,135,.35)';b.lineWidth=2;
    for(let x=0;x<=W;x+=80){b.beginPath();b.moveTo(x,0);b.lineTo(x,150);b.stroke()}
    for(let y=0;y<=150;y+=50){b.beginPath();b.moveTo(0,y);b.lineTo(W,y);b.stroke()}
    b.fillStyle='#d9cbb0';b.fillRect(0,150,W,12);
    b.fillStyle='#cbbca0';b.fillRect(0,162,W,6);
    const fl=b.createLinearGradient(0,168,0,H);fl.addColorStop(0,'#efe7d5');fl.addColorStop(1,'#e3d8c0');
    b.fillStyle=fl;b.fillRect(0,168,W,H-168);
    const T=74;
    for(let r=0;r*T<H-168;r++)for(let c=0;c*T<W;c++){
      if((r+c)%2===0){b.fillStyle='rgba(198,182,152,.35)';b.fillRect(c*T,168+r*T,T,T)}
      b.strokeStyle='rgba(190,175,145,.28)';b.lineWidth=1.5;b.strokeRect(c*T,168+r*T,T,T);
    }
    b.fillStyle='rgba(0,0,0,.05)';b.beginPath();b.ellipse(W*0.5,H*0.62,180,110,0,0,TAU);b.fill();
  })();
  const cheeseW=(x,y,s,rot)=>{
    g.save();g.translate(x,y);g.rotate(rot);
    const cg=g.createLinearGradient(-s,-s,s,s);cg.addColorStop(0,'#ffe066');cg.addColorStop(1,'#f2b705');
    g.fillStyle=cg;g.strokeStyle='#c98a00';g.lineWidth=2.5;
    g.beginPath();g.moveTo(-s,s*0.72);g.lineTo(s,s*0.72);g.lineTo(s,-s*0.72);g.closePath();g.fill();g.stroke();
    g.fillStyle='#c98a00';g.beginPath();g.moveTo(-s,s*0.72);g.lineTo(s,s*0.72);g.lineTo(s,s*0.72+7);g.lineTo(-s,s*0.72+7);g.closePath();g.fill();
    g.fillStyle='#e0a800';
    for(const h of [[-s*0.16,s*0.3,s*0.22],[s*0.44,s*0.2,s*0.16],[s*0.14,s*0.56,s*0.12]]){g.beginPath();g.arc(h[0],h[1],h[2],0,TAU);g.fill()}
    g.restore();
  };
  const mouse=(x,y,dir,ph)=>{
    g.save();g.translate(x,y);g.scale(dir,1);
    g.fillStyle='rgba(90,80,60,.18)';g.beginPath();g.ellipse(0,16,22,7,0,0,TAU);g.fill();
    g.scale(1.15,1.15);
    g.strokeStyle='#c9a3b8';g.lineWidth=4;g.lineCap='round';
    g.beginPath();g.moveTo(-15,3);g.quadraticCurveTo(-34,8+Math.sin(ph)*7,-43,-3);g.stroke();
    const bg2=g.createLinearGradient(0,-18,0,18);bg2.addColorStop(0,'#d3d3e0');bg2.addColorStop(1,'#8f8fa6');
    g.fillStyle=bg2;g.beginPath();g.ellipse(0,0,20,15,0,0,TAU);g.fill();
    g.fillStyle='#c9c9d8';g.beginPath();g.arc(-3,-15,9,0,TAU);g.fill();
    g.fillStyle='#f0b8c8';g.beginPath();g.arc(-3,-15,5,0,TAU);g.fill();
    g.fillStyle='#d2d2e0';g.beginPath();g.ellipse(14,-2,11,9,0,0,TAU);g.fill();
    g.fillStyle='#1c1c24';g.beginPath();g.arc(17,-5,3.1,0,TAU);g.fill();
    g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(18,-6,1.1,0,TAU);g.fill();
    g.fillStyle='#f08aa8';g.beginPath();g.arc(25,0,3.2,0,TAU);g.fill();
    g.strokeStyle='rgba(70,70,85,.45)';g.lineWidth=1.4;
    g.beginPath();g.moveTo(24,2);g.lineTo(37,0);g.moveTo(24,4);g.lineTo(37,8);g.stroke();
    g.restore();
  };
  const catD=(c,ph)=>{
    g.save();g.translate(c.x,c.y);g.scale(c.dir,1);
    g.fillStyle='rgba(90,80,60,.20)';g.beginPath();g.ellipse(0,20,28,9,0,0,TAU);g.fill();
    g.strokeStyle='#e08b3a';g.lineWidth=6;g.lineCap='round';
    g.beginPath();g.moveTo(-20,2);g.quadraticCurveTo(-40,-8+Math.sin(ph)*9,-47,5);g.stroke();
    const cg=g.createLinearGradient(0,-22,0,22);cg.addColorStop(0,'#f0a24a');cg.addColorStop(1,'#d1791f');
    g.fillStyle=cg;g.beginPath();g.ellipse(0,0,26,19,0,0,TAU);g.fill();
    g.strokeStyle='rgba(150,80,20,.5)';g.lineWidth=3;
    g.beginPath();g.moveTo(-9,-16);g.lineTo(-9,-4);g.moveTo(1,-18);g.lineTo(1,-6);g.stroke();
    g.fillStyle='#f0a24a';g.beginPath();g.arc(20,-8,14,0,TAU);g.fill();
    g.beginPath();g.moveTo(10,-18);g.lineTo(12,-31);g.lineTo(21,-21);g.closePath();g.fill();
    g.beginPath();g.moveTo(24,-20);g.lineTo(33,-30);g.lineTo(33,-15);g.closePath();g.fill();
    g.fillStyle='#fff3e0';g.beginPath();g.ellipse(26,-3,9,7,0,0,TAU);g.fill();
    g.fillStyle='#2f7d32';g.beginPath();g.ellipse(18,-11,3.6,4.4,0,0,TAU);g.fill();g.beginPath();g.ellipse(27,-12,3.6,4.4,0,0,TAU);g.fill();
    g.fillStyle='#111';g.beginPath();g.ellipse(18,-11,1.4,3.6,0,0,TAU);g.fill();g.beginPath();g.ellipse(27,-12,1.4,3.6,0,0,TAU);g.fill();
    g.fillStyle='#e06b8b';g.beginPath();g.arc(30,-4,2.8,0,TAU);g.fill();
    g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=1.4;
    g.beginPath();g.moveTo(33,-2);g.lineTo(46,-6);g.moveTo(33,0);g.lineTo(46,4);g.stroke();
    g.restore();
  };
  const newCheese=()=>{
    let x,y,ok=false,n=0;
    while(!ok&&n++<60){x=rr(60,W-60);y=rr(230,H-70);ok=cheese.every(c=>Math.hypot(c.x-x,c.y-y)>110)&&Math.hypot(x-p.x,y-p.y)>120}
    return {x:x||rr(60,W-60),y:y||rr(230,H-70),r:20,ph:rr(TAU)};
  };
  const newCat=(first)=>{
    let x,y;
    if(first){x=rr(80,W-80);y=rr(240,300)}
    else{const a=rr(TAU);x=p.x+Math.cos(a)*420;y=p.y+Math.sin(a)*420}
    x=Math.max(50,Math.min(W-50,x));y=Math.max(220,Math.min(H-60,y));
    return {x,y,dir:1,ph:rr(TAU),sp:0};
  };
  const reset=()=>{
    p={x:W/2,y:H*0.62,vx:0,vy:0,ph:0};
    tgt={x:p.x,y:p.y};
    cats=[newCat(true)];cheese=[];
    for(let i=0;i<5;i++)cheese.push({x:rr(60,W-60),y:rr(240,H-70),r:20,ph:rr(TAU)});
    parts=[];score=0;lives=3;level=1;over=false;inv=0;shake=0;flash=0;gt=0;banner='';bT=0;last=Date.now();
    $('#cg').textContent='0';$('#cl').textContent='3';$('#cv2').textContent='1';$('#cb').textContent=best;
    const e2=el.querySelector('#cmend');if(e2)e2.remove();
  };
  const pt=e=>{const r=cv.getBoundingClientRect(),q=(e.touches&&e.touches[0])?e.touches[0]:e;tgt={x:(q.clientX-r.left)*W/r.width,y:(q.clientY-r.top)*H/r.height};if(e.cancelable)e.preventDefault()};
  cv.addEventListener('pointerdown',pt,{passive:false});
  cv.addEventListener('pointermove',pt,{passive:false});
  cv.addEventListener('touchmove',pt,{passive:false});
  const end=()=>{
    over=true;beep(140,.32);flash=12;shake=12;
    for(let i=0;i<24;i++){const a=rr(TAU),v=rr(60,280);parts.push({x:p.x,y:p.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:rr(18,34),c:'#c9c9d8',s:rr(2,4)})}
    const rec=score>best;if(rec){best=score;store.set('cmbest',best);$('#cb').textContent=best}
    el.insertAdjacentHTML('beforeend',`<div class="panel pop" id="cmend" style="text-align:center"><div class="big bad">القط مسك الفأر! جمعت ${score} جبنة${rec?' 🏆 رقم قياسي جديد':''}</div><button class="btn" id="cmw" style="margin-top:8px">العب تاني</button></div>`);
    $('#cmw').onclick=()=>reset();
  };
  const draw=()=>{
    g.drawImage(bgl,0,0);
    g.save();
    if(shake>.3)g.translate(rr(-shake,shake),rr(-shake,shake));
    for(const c of cheese){const s=1+Math.sin(gt*3+c.ph)*0.06;cheeseW(c.x,c.y,c.r*s,Math.sin(c.ph)*0.5)}
    for(const c of cats)catD(c,gt*8+c.ph);
    const al=(inv>0&&Math.floor(gt*12)%2===0)?0.35:1;
    g.globalAlpha=al;mouse(p.x,p.y,p.vx>=0?1:-1,gt*10);g.globalAlpha=1;
    for(const q of parts){g.globalAlpha=Math.max(0,Math.min(1,q.l/30));g.fillStyle=q.c;g.beginPath();g.arc(q.x,q.y,q.s,0,TAU);g.fill()}
    g.globalAlpha=1;
    g.restore();
    if(bT>0){
      g.save();g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.font='bold 34px system-ui,-apple-system,sans-serif';
      const txt='المستوى '+level;
      const tw=g.measureText(txt).width;
      g.fillStyle='rgba(20,26,45,.82)';
      g.beginPath();if(g.roundRect)g.roundRect(W/2-tw/2-24,H/2-34,tw+48,68,34);else g.rect(W/2-tw/2-24,H/2-34,tw+48,68);
      g.fill();
      g.fillStyle='#ffd54a';g.fillText(txt,W/2,H/2+2);
      g.restore();
    }
    if(flash>0){g.fillStyle='rgba(255,80,80,'+Math.min(.34,flash/36).toFixed(3)+')';g.fillRect(0,0,W,H)}
  };
  const step=(dt)=>{
    if(!loopOn)return;
    gt+=dt;
    if(!over){
      inv=Math.max(0,inv-dt);
      bT=Math.max(0,bT-dt);
      const k=Math.min(1,dt*9);
      const nx=p.x+(tgt.x-p.x)*k, ny=p.y+(tgt.y-p.y)*k;
      p.vx=nx-p.x;p.vy=ny-p.y;
      p.x=Math.max(34,Math.min(W-34,nx));p.y=Math.max(200,Math.min(H-40,ny));
      p.ph+=dt*10;
      if(Math.hypot(p.vx,p.vy)>2&&Math.random()<0.5)parts.push({x:p.x-14,y:p.y+10,vx:rr(-20,20),vy:rr(-10,10),l:rr(8,16),c:'rgba(170,160,140,.9)',s:rr(1.5,3)});
      for(const c of cats){
        const dx=p.x-c.x,dy=p.y-c.y,d=Math.hypot(dx,dy)||1;
        const sp=Math.min(300,120+level*22);
        c.x+=dx/d*sp*dt;c.y+=dy/d*sp*dt;
        c.dir=dx>=0?1:-1;
        if(inv<=0&&d<34){
          lives--;inv=2.2;flash=12;shake=14;beep(170,.25);
          $('#cl').textContent=Math.max(0,lives);
          const a=Math.atan2(-dy,-dx);
          p.x=Math.max(34,Math.min(W-34,p.x+Math.cos(a)*80));
          p.y=Math.max(200,Math.min(H-40,p.y+Math.sin(a)*80));
          tgt={x:p.x,y:p.y};
          if(lives<=0){end();break}
        }
      }
      for(const c of cheese.slice()){
        if(Math.hypot(c.x-p.x,c.y-p.y)<30){
          const i=cheese.indexOf(c);if(i<0)continue;
          cheese.splice(i,1);score++;beep(880,.05);shake=Math.max(shake,3);
          for(let j=0;j<8;j++){const a=rr(TAU),v=rr(50,180);parts.push({x:c.x,y:c.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:rr(14,26),c:'#ffd54a',s:rr(2,4)})}
          $('#cg').textContent=score;
          cheese.push(newCheese());
          const nl=1+Math.floor(score/6);
          if(nl>level){
            level=nl;bT=1.6;beep(1040,.1);
            $('#cv2').textContent=level;
            if(cats.length<5)cats.push(newCat(false));
          }
        }
      }
    }
    for(const q of parts){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=.96;q.vy*=.96;q.l-=dt*46}
    parts=parts.filter(q=>q.l>0);
    shake=Math.max(0,shake-dt*40);flash=Math.max(0,flash-dt*45);
    draw();
  };
  reset();
  every(16,()=>{const n=Date.now();const dt=Math.min(.05,(n-last)/1000);last=n;step(dt)});
  window.__cm={p:()=>p,cats:()=>cats,cheese:()=>cheese,score:()=>score,lives:()=>lives,level:()=>level,over:()=>over,setT:(x,y)=>{tgt={x,y}},putCheese:(x,y)=>{cheese.push({x,y,r:20,ph:0})},putCat:(x,y)=>{cats.push({x,y,dir:1,ph:0,sp:0})},render:draw,step:(n)=>{for(let i=0;i<(n||1);i++)step(1/60)},off:()=>{loopOn=false},run:()=>{loopOn=true;last=Date.now()},reset};
});
