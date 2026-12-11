/* ===== الغوّاصة ===== */
add('sub','الغوّاصة','🤿','ألعاب أركيد','انزل تحت المية واجمع اللآلي، وارجع للسطح تاخد نفس قبل ما الأكسجين يخلص',el=>{
  const ok=alive();
  const W=640,H=820,TAU=6.283185,SURF=120;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let sx=320,sy=320,vx=0,vy=0,tx=320,ty=320,drag=0;
  let oxy=100,score=0,t=0,over=false,loopOn=true,shake=0,flash=0,flashC='255,80,80',msg='',msgT=0;
  let pearls=[],jellies=[],mines=[],bubbles=[],fx=[],fish=[];
  let best=store.get('subbest',0)||0;
  el.innerHTML=`<div class="panel row" style="justify-content:space-between;gap:4px"><span style="white-space:nowrap">لآلي <b class="gold" id="ss" style="font-size:19px">0</b></span><span style="white-space:nowrap">أكسجين <b id="so" style="font-size:17px">100%</b></span><span style="white-space:nowrap">أحسن <b class="gold" id="sb" style="font-size:17px">${best||0}</b></span></div><canvas id="sc" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas><div class="panel" id="sm" style="text-align:center;font-size:14px;margin-top:8px">اسحب صباعك عشان تتحرك، واطلع فوق خالص عشان تاخد نفس</div><div id="send" style="display:none"></div>`;
  const cv=$('#sc'),g=cv.getContext('2d');
  const hud=()=>{const a=$('#ss');if(a)a.textContent=score;const b=$('#so');if(b)b.textContent=Math.max(0,Math.round(oxy))+'%';const c=$('#sb');if(c)c.textContent=best||0};
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;
  (()=>{
    const b=bg.getContext('2d');
    // night sky
    const sk=b.createLinearGradient(0,0,0,SURF);
    sk.addColorStop(0,'#08121f');sk.addColorStop(1,'#123048');
    b.fillStyle=sk;b.fillRect(0,0,W,SURF);
    b.fillStyle='#eef4ff';b.beginPath();b.arc(540,44,20,0,TAU);b.fill();
    b.fillStyle='rgba(230,240,255,.12)';b.beginPath();b.arc(540,44,40,0,TAU);b.fill();
    for(let i=0;i<40;i++){b.fillStyle='rgba(255,255,255,'+(0.2+Math.random()*0.6).toFixed(2)+')';b.beginPath();b.arc(Math.random()*W,Math.random()*90,1,0,TAU);b.fill()}
    // boat
    b.fillStyle='#0d1b28';b.beginPath();b.moveTo(90,SURF-16);b.lineTo(210,SURF-16);b.lineTo(196,SURF-2);b.lineTo(104,SURF-2);b.closePath();b.fill();
    b.fillRect(140,SURF-40,8,24);b.fillStyle='#d8e6f2';b.beginPath();b.moveTo(148,SURF-40);b.lineTo(148,SURF-22);b.lineTo(176,SURF-30);b.closePath();b.fill();
    // water
    const wa=b.createLinearGradient(0,SURF,0,H);
    wa.addColorStop(0,'#2fa8c8');wa.addColorStop(.35,'#1b6f9c');wa.addColorStop(.7,'#0e3f6b');wa.addColorStop(1,'#061f3c');
    b.fillStyle=wa;b.fillRect(0,SURF,W,H-SURF);
    // surface line
    b.fillStyle='rgba(255,255,255,.35)';b.fillRect(0,SURF-3,W,4);
    // light rays
    for(let i=0;i<9;i++){
      const x=i*74-30;
      const rg=b.createLinearGradient(x,SURF,x+90,SURF+420);
      rg.addColorStop(0,'rgba(200,245,255,.16)');rg.addColorStop(1,'rgba(200,245,255,0)');
      b.fillStyle=rg;b.beginPath();b.moveTo(x,SURF);b.lineTo(x+46,SURF);b.lineTo(x+150,SURF+430);b.lineTo(x+40,SURF+430);b.closePath();b.fill();
    }
    // sandy bottom
    b.fillStyle='#2a3f5e';b.beginPath();b.moveTo(0,H);b.lineTo(0,H-70);
    for(let i=0;i<=8;i++)b.lineTo(i*80,H-70-Math.sin(i*1.7)*26);
    b.lineTo(W,H);b.closePath();b.fill();
    // seaweed
    for(const w2 of [[60,1],[130,.8],[500,1.1],[560,.9],[300,.7]]){
      const x=w2[0],sc2=w2[1];
      b.strokeStyle='rgba(40,120,90,.75)';b.lineWidth=7;b.beginPath();b.moveTo(x,H-40);
      for(let i=1;i<=5;i++)b.quadraticCurveTo(x+Math.sin(i*1.6)*18*sc2,H-40-i*26*sc2,x+Math.sin(i*1.6+1)*10*sc2,H-40-(i+1)*26*sc2);
      b.stroke();
    }
    // rocks
    b.fillStyle='#1b2c44';
    for(const r2 of [[200,H-52,44],[420,H-46,34],[600,H-58,50]]){
      b.beginPath();b.arc(r2[0],r2[1],r2[2],Math.PI,0);b.fill();
    }
  })();
  const spawnPearl=()=>pearls.push({x:rr(50,W-50),y:rr(SURF+110,H-90),r:13,ph:rr(TAU)});
  const spawnJelly=()=>jellies.push({x:rr(60,W-60),y:rr(SURF+150,H-120),vx:rr(-0.7,0.7),ph:rr(TAU),r:22});
  const spawnMine=()=>mines.push({x:rr(60,W-60),y:rr(SURF+180,H-100),ph:rr(TAU),r:18});
  const finish=()=>{
    if(over)return;
    over=true;
    if(score>best){best=score;store.set('subbest',best)}
    hud();
    beep(170,.3);buzz(80);
    const m=$('#sm');if(m)m.style.display='none';
    const p=$('#send');
    if(p){
      p.style.display='block';p.className='panel';
      p.innerHTML='<div style="text-align:center;font-size:19px;font-weight:800">خلص الأكسجين</div><div style="text-align:center;font-size:15px;opacity:.85;margin:4px 0 10px">جمعت '+score+' لؤلؤة'+(score>=best&&score>0?' 🏆 رقم قياسي':'')+'</div><button class="btn" id="sr">الغطسة التانية</button>';
      const b=$('#sr');if(b)b.onclick=()=>openGame('sub');
    }
  };
  const step=()=>{
    t++;
    if(shake>0)shake--;
    if(flash>0)flash--;
    if(msgT>0)msgT--;
    if(over)return;
    if(drag){vx+=(tx-sx)*0.05;vy+=(ty-sy)*0.05}else{vy+=0.06;vx*=0.985}
    vx*=0.9;vy*=0.9;sx+=vx;sy+=vy;
    if(sx<40){sx=40;vx=-vx*0.4}
    if(sx>W-40){sx=W-40;vx=-vx*0.4}
    if(sy<SURF+40){sy=SURF+40;vy=-vy*0.3}
    if(sy>H-50){sy=H-50;vy=-vy*0.4}
    // oxygen
    const depth=(sy-SURF)/10;
    if(sy<SURF+70)oxy=Math.min(100,oxy+1.1);
    else oxy-=0.05+depth*0.0035;
    if(oxy<=0){oxy=0;finish();return}
    // spawns
    if(t%70===0&&pearls.length<7)spawnPearl();
    if(t%210===0&&jellies.length<3)spawnJelly();
    if(t%260===0&&mines.length<3)spawnMine();
    if(t%26===0)bubbles.push({x:sx+rr(-10,10),y:sy+rr(0,10),r:rr(2,5),v:rr(0.6,1.4)});
    // move
    for(const j of jellies){j.ph+=0.05;j.x+=j.vx;if(j.x<50||j.x>W-50)j.vx*=-1}
    for(const m2 of mines)m2.ph+=0.03;
    for(const b2 of bubbles)b2.y-=b2.v;
    bubbles=bubbles.filter(b2=>b2.y>SURF);
    for(const f of fx){f.x+=f.vx;f.y+=f.vy;f.vy+=0.1;f.t--}
    fx=fx.filter(f=>f.t>0);
    // collect pearls
    pearls=pearls.filter(p=>{
      p.ph+=0.06;
      if(Math.hypot(p.x-sx,p.y-sy)<p.r+28){
        score+=5;beep(1050,.07);hud();
        for(let i=0;i<8;i++)fx.push({x:p.x,y:p.y,vx:rr(-2.5,2.5),vy:rr(-2.5,2.5),t:20,c:'#eaf7ff'});
        return false;
      }
      return true;
    });
    for(const j of jellies){
      if(Math.hypot(j.x-sx,j.y-sy)<j.r+26){
        oxy=Math.max(0,oxy-14);flash=14;flashC='255,90,180';shake=10;buzz(70);beep(220,.16);
        msg='قرصة قنديل!';msgT=48;hud();
        j.x=-200;
        if(oxy<=0){finish();return}
      }
    }
    for(const m2 of mines){
      if(Math.hypot(m2.x-sx,m2.y-sy)<m2.r+26){
        oxy=Math.max(0,oxy-26);flash=16;flashC='255,140,60';shake=14;buzz(90);beep(150,.22);
        msg='لغم!';msgT=48;hud();
        for(let i=0;i<16;i++)fx.push({x:m2.x,y:m2.y,vx:rr(-4,4),vy:rr(-4,4),t:24,c:'#ffb347'});
        m2.x=-300;
        if(oxy<=0){finish();return}
      }
    }
    jellies=jellies.filter(j=>j.x>-100);
    mines=mines.filter(m2=>m2.x>-200);
    if(t%40===0)hud();
  };
  const drawSub=()=>{
    const bob=Math.sin(t*0.08)*2;
    g.save();g.translate(sx,sy+bob);
    // headlight
    const hl=g.createLinearGradient(26,0,190,0);
    hl.addColorStop(0,'rgba(255,245,180,.22)');hl.addColorStop(1,'rgba(255,245,180,0)');
    g.fillStyle=hl;g.beginPath();g.moveTo(26,-10);g.lineTo(190,-52);g.lineTo(190,52);g.lineTo(26,10);g.closePath();g.fill();
    // propeller
    g.save();g.translate(-34,0);g.rotate(t*0.35);
    g.fillStyle='#9fb3c8';g.fillRect(-4,-16,8,32);g.fillRect(-16,-4,32,8);g.restore();
    // hull
    g.beginPath();g.ellipse(0,0,34,22,0,0,TAU);
    const hg=g.createLinearGradient(0,-22,0,22);
    hg.addColorStop(0,'#ffd45e');hg.addColorStop(1,'#e08b1f');
    g.fillStyle=hg;g.fill();g.strokeStyle='rgba(60,40,10,.6)';g.lineWidth=2.5;g.stroke();
    // tower
    g.fillStyle='#ffd45e';g.beginPath();g.moveTo(-8,-18);g.lineTo(-4,-34);g.lineTo(10,-34);g.lineTo(14,-18);g.closePath();g.fill();g.stroke();
    g.fillStyle='#c98a1c';g.fillRect(0,-48,4,16);
    // porthole
    g.fillStyle='#7fe3ff';g.beginPath();g.arc(6,-2,9,0,TAU);g.fill();
    g.strokeStyle='#3d2a06';g.lineWidth=3;g.stroke();
    g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.arc(3,-5,3,0,TAU);g.fill();
    g.restore();
  };
  const paint=()=>{
    g.save();
    if(shake>0)g.translate(rr(-shake,shake)*0.5,rr(-shake,shake)*0.5);
    g.drawImage(bg,0,0);
    // bubbles
    for(const b2 of bubbles){g.fillStyle='rgba(200,240,255,.35)';g.beginPath();g.arc(b2.x,b2.y,b2.r,0,TAU);g.fill()}
    // pearls
    for(const p of pearls){
      const pu=1+Math.sin(p.ph)*0.08;
      g.fillStyle='rgba(230,250,255,.18)';g.beginPath();g.arc(p.x,p.y,p.r*2*pu,0,TAU);g.fill();
      g.fillStyle='#f4fbff';g.beginPath();g.arc(p.x,p.y,p.r*pu,0,TAU);g.fill();
      g.fillStyle='rgba(180,220,255,.9)';g.beginPath();g.arc(p.x-3,p.y-3,p.r*0.35,0,TAU);g.fill();
    }
    // jellies
    for(const j of jellies){
      const w2=Math.sin(j.ph)*6;
      g.fillStyle='rgba(255,120,200,.85)';g.beginPath();g.arc(j.x,j.y,j.r,Math.PI,0);g.fill();
      g.fillStyle='rgba(255,160,220,.55)';g.beginPath();g.arc(j.x,j.y,j.r*0.8,Math.PI,0);g.fill();
      g.strokeStyle='rgba(255,120,200,.8)';g.lineWidth=3;
      for(let i=-2;i<=2;i++){
        g.beginPath();g.moveTo(j.x+i*7,j.y);
        g.quadraticCurveTo(j.x+i*7+w2,j.y+14,j.x+i*7+w2*1.6,j.y+26);g.stroke();
      }
      g.fillStyle='#fff';g.beginPath();g.arc(j.x-7,j.y-8,2.5,0,TAU);g.fill();g.beginPath();g.arc(j.x+7,j.y-8,2.5,0,TAU);g.fill();
    }
    // mines
    for(const m2 of mines){
      g.save();g.translate(m2.x,m2.y+Math.sin(m2.ph)*3);g.rotate(m2.ph*0.3);
      g.strokeStyle='#2b2b33';g.lineWidth=5;
      for(let i=0;i<8;i++){const a=i/8*TAU;g.beginPath();g.moveTo(Math.cos(a)*m2.r*0.7,Math.sin(a)*m2.r*0.7);g.lineTo(Math.cos(a)*m2.r*1.5,Math.sin(a)*m2.r*1.5);g.stroke()}
      const mg=g.createRadialGradient(-6,-6,3,0,0,m2.r);
      mg.addColorStop(0,'#5a5a68');mg.addColorStop(1,'#14141c');
      g.fillStyle=mg;g.beginPath();g.arc(0,0,m2.r,0,TAU);g.fill();
      g.fillStyle='#ff5252';g.beginPath();g.arc(0,0,5,0,TAU);g.fill();
      g.restore();
    }
    drawSub();
    for(const f of fx){g.globalAlpha=Math.min(1,f.t/14);g.fillStyle=f.c;g.beginPath();g.arc(f.x,f.y,3,0,TAU);g.fill()}
    g.globalAlpha=1;
    // oxygen bar
    const bw=W-48,by=SURF+18;
    g.fillStyle='rgba(4,12,24,.6)';g.fillRect(24,by,bw,22);
    const fr=Math.max(0,Math.min(1,oxy/100));
    g.fillStyle=fr>0.45?'#4ade80':fr>0.2?'#fbbf24':'#ef4444';
    g.fillRect(24,by,bw*fr,22);
    g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=2;g.strokeRect(24,by,bw,22);
    g.fillStyle='#0b1a2a';g.font='bold 14px system-ui';g.textAlign='center';g.fillText('أكسجين',W/2,by+16);
    if(sy<SURF+70){
      g.fillStyle='rgba(120,255,180,.95)';g.font='bold 20px system-ui';g.textAlign='center';
      g.fillText('بتاخد نفس',W/2,SURF+72);
    }
    if(msgT>0){
      g.textAlign='center';g.font='bold 34px system-ui';
      const tw=g.measureText(msg).width,bx=W/2-tw/2-20,by=170,bh=54,rd=16,bw2=tw+40;
      g.fillStyle='rgba(8,14,26,.72)';g.beginPath();
      g.moveTo(bx+rd,by);g.lineTo(bx+bw2-rd,by);g.quadraticCurveTo(bx+bw2,by,bx+bw2,by+rd);
      g.lineTo(bx+bw2,by+bh-rd);g.quadraticCurveTo(bx+bw2,by+bh,bx+bw2-rd,by+bh);
      g.lineTo(bx+rd,by+bh);g.quadraticCurveTo(bx,by+bh,bx,by+bh-rd);
      g.lineTo(bx,by+rd);g.quadraticCurveTo(bx,by,bx+rd,by);g.closePath();g.fill();
      g.fillStyle='#ffd23a';g.fillText(msg,W/2,by+40);
    }
    if(flash>0){g.fillStyle='rgba('+flashC+','+(flash/16*0.3).toFixed(3)+')';g.fillRect(0,0,W,H)}
    g.restore();
  };
  const mv=e=>{
    const r=cv.getBoundingClientRect();
    tx=(e.clientX-r.left)*W/r.width;ty=(e.clientY-r.top)*H/r.height;
    if(e.preventDefault)e.preventDefault();
  };
  cv.addEventListener('pointerdown',e=>{drag=1;mv(e)});
  cv.addEventListener('pointermove',e=>{if(drag)mv(e)});
  const up=()=>{drag=0};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  window.__sb=()=>({score:()=>score,oxy:()=>oxy,over:()=>over,
    pos:()=>({x:sx,y:sy}),setPos:(x,y)=>{sx=x;sy=y;vx=0;vy=0},
    hold:(x,y)=>{drag=1;tx=x;ty=y},release:()=>{drag=0},
    pearls:()=>pearls.map(p=>({x:p.x,y:p.y})),jellies:()=>jellies.map(j=>({x:j.x,y:j.y})),mines:()=>mines.map(m=>({x:m.x,y:m.y})),
    addPearl:p=>pearls.push(Object.assign({x:320,y:400,r:13,ph:0},p)),
    addJelly:j=>jellies.push(Object.assign({x:320,y:400,vx:0,ph:0,r:22},j)),
    addMine:m=>mines.push(Object.assign({x:320,y:400,ph:0,r:18},m)),
    clear:()=>{pearls=[];jellies=[];mines=[]},
    setOxy:v=>{oxy=v},
    step:n=>{for(let i=0;i<n;i++){if(over)break;step()}paint()},
    pilot:n=>{let k=0;while(k<n&&!over){step();k++}paint()},
    render:()=>paint(),off:()=>{loopOn=false}});
  for(let i=0;i<4;i++)spawnPearl();
  paint();
  every(16,()=>{if(!loopOn||over)return;step();paint()});
});
