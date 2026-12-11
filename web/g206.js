/* ===== كرة الثلج ===== */
add('snowball','كرة الثلج','❄️','ألعاب سرعة','دحرج كرة التلج وخلّيها تكبر وابعد عن الشجر والصخر',el=>{
  const W=640,H=620,TAU=6.2831853,GY=470;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('sbbest',0)||0;
  let bx=170,tx=170,rad=48,dist=0,spd=230,state='play',over=false,flash=0,shake=0,inv=0,
      objs=[],parts=[],tracks=[],flakes=[],spawnT=0,gt=0,loopOn=true,last=Date.now(),roll=0;

  el.innerHTML=`<div class="panel row" style="justify-content:space-around;gap:4px"><span>الحجم <b class="big" id="sbr">48</b></span><span>المسافة <b class="gold big" id="sbd">0</b> م</span><span class="gold">الأفضل <b class="big" id="sbb">${best}</b></span></div>
  <div class="row"><canvas id="sbc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0e1c2c;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px">حرّك صباعك يمين وشمال · اجمع التلج وابعد عن الشجر والصخر</div>`;
  const cv=$('#sbc'),g=cv.getContext('2d');

  const bgc=document.createElement('canvas');bgc.width=W;bgc.height=H;
  (()=>{const b=bgc.getContext('2d');
    const sky=b.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#123a5c');sky.addColorStop(.45,'#2c6a93');sky.addColorStop(.72,'#79aecb');sky.addColorStop(1,'#cfe6f2');
    b.fillStyle=sky;b.fillRect(0,0,W,H);
    let gl=b.createRadialGradient(W*.78,H*.2,10,W*.78,H*.2,260);gl.addColorStop(0,'rgba(255,250,220,.55)');gl.addColorStop(1,'rgba(255,250,220,0)');b.fillStyle=gl;b.fillRect(0,0,W,H);
    b.fillStyle='#fff6d8';b.beginPath();b.arc(W*.78,H*.2,44,0,TAU);b.fill();
    // جبال بعيدة
    const mts=[[-20,300],[90,210],[210,290],[330,190],[470,285],[560,230],[660,300]];
    b.fillStyle='#4a7ba0';b.beginPath();b.moveTo(-20,H);for(const m of mts)b.lineTo(m[0],m[1]);b.lineTo(W+20,H);b.closePath();b.fill();
    b.fillStyle='#5d8cae';b.beginPath();b.moveTo(-20,H);for(const m of mts)b.lineTo(m[0]+26,m[1]+18);b.lineTo(W+20,H);b.closePath();b.fill();
    b.fillStyle='rgba(255,255,255,.75)';
    for(const m of mts){b.beginPath();b.moveTo(m[0]-26,m[1]+30);b.lineTo(m[0],m[1]);b.lineTo(m[0]+26,m[1]+30);b.closePath();b.fill()}
    // أشجار بعيدة
    for(let i=0;i<26;i++){const x=rr(0,W),y=rr(330,410),s=rr(0.5,0.9);
      b.fillStyle='rgba(30,70,90,.55)';b.beginPath();b.moveTo(x,y-38*s);b.lineTo(x+14*s,y);b.lineTo(x-14*s,y);b.closePath();b.fill()}
    // أرضية التلج
    const gr=b.createLinearGradient(0,GY-30,0,H);gr.addColorStop(0,'#f4fbff');gr.addColorStop(.35,'#dceaf6');gr.addColorStop(1,'#b7d0e4');
    b.fillStyle=gr;b.beginPath();b.moveTo(0,GY+18);
    b.bezierCurveTo(W*.25,GY-14,W*.55,GY+26,W,GY-6);b.lineTo(W,H);b.lineTo(0,H);b.closePath();b.fill();
    b.fillStyle='rgba(255,255,255,.9)';b.beginPath();b.moveTo(0,GY+18);b.bezierCurveTo(W*.25,GY-14,W*.55,GY+26,W,GY-6);b.lineTo(W,GY+6);b.bezierCurveTo(W*.55,GY+34,W*.25,GY-6,0,GY+30);b.closePath();b.fill();
    for(let i=0;i<90;i++){const x=rr(0,W),y=rr(GY,H);b.fillStyle='rgba(160,190,215,'+rr(.1,.28).toFixed(2)+')';b.beginPath();b.arc(x,y,rr(1,2.6),0,TAU);b.fill()}
  })();

  const upd=()=>{const a=$('#sbr',el);if(a)a.textContent=Math.round(rad);const b=$('#sbd',el);if(b)b.textContent=Math.round(dist);const c=$('#sbb',el);if(c)c.textContent=best};

  for(let i=0;i<46;i++)flakes.push({x:rr(0,W),y:rr(0,H),r:rr(1.2,3.4),s:rr(16,54),p:rr(0.3,1)});

  const reset=()=>{bx=170;tx=170;rad=48;dist=0;spd=230;over=false;state='play';objs=[];parts=[];tracks=[];spawnT=0;flash=0;shake=0;inv=0;roll=0;upd()};
  const spawn=(kind,x)=>{
    const o={kind:kind,x:x===undefined?W+rr(40,160):x,y:GY,hit:false,seed:rr(0,10)};
    if(kind==='tree')o.s=rr(0.85,1.15);
    if(kind==='rock')o.s=rr(0.8,1.2);
    if(kind==='snow')o.s=rr(0.9,1.3);
    objs.push(o);return o;
  };
  const burst=(x,y,n,col)=>{for(let i=0;i<n;i++)parts.push({x,y,vx:rr(-120,120),vy:rr(-190,-40),r:rr(1.6,4.2),life:1,col})};

  const step=(dt)=>{
    if(!loopOn)return;
    gt+=dt;
    if(flash>0)flash=Math.max(0,flash-dt*2.2);
    if(shake>0)shake=Math.max(0,shake-dt*2.4);
    if(inv>0)inv=Math.max(0,inv-dt);
    for(const f of flakes){f.y+=f.s*dt*(0.6+f.p);f.x-=spd*0.06*f.p*dt;if(f.y>H){f.y=-6;f.x=rr(0,W)}if(f.x<-6)f.x=W+6}
    if(state!=='play')return;
    spd=Math.min(560,230+dist*0.55);
    dist+=spd*dt/40;
    roll+=spd*dt/rad;
    bx+=(tx-bx)*Math.min(1,dt*9);
    bx=Math.max(rad+6,Math.min(W-rad-6,bx));
    spawnT-=dt;
    if(spawnT<=0){
      spawnT=Math.max(0.36,0.95-dist*0.0016);
      const r=Math.random();
      const kind=r<0.52?'snow':r<0.84?'tree':'rock';
      const near=objs.some(o=>!o.hit&&o.x>W-40);
      if(!near)spawn(kind);
    }
    for(const o of objs){
      o.x-=spd*dt;
      if(o.hit)continue;
      if(inv>0&&o.kind!=='snow')continue;
      const reach=(o.kind==='snow'?rad+22:o.kind==='tree'?rad+18:rad+16);
      if(Math.abs(o.x-bx)<reach){
        if(o.kind==='snow'){
          o.hit=true;rad=Math.min(120,rad+4);burst(o.x,GY-6,7,'#ffffff');beep(660,.05);
        }else if(o.kind==='tree'){
          o.hit=true;rad=Math.max(0,rad-9);inv=0.85;burst(o.x,GY-30,10,'#7fd28a');flash=1;shake=1;beep(180,.12);buzz(30);
          if(rad<22){state='over';over=true;if(Math.round(dist)>best){best=Math.round(dist);store.set('sbbest',best)}upd()}
        }else{
          o.hit=true;rad=Math.max(0,rad-6);inv=0.7;burst(o.x,GY-10,8,'#b9c6d4');flash=.8;shake=.7;beep(240,.1);
          if(rad<14){state='over';over=true;if(Math.round(dist)>best){best=Math.round(dist);store.set('sbbest',best)}upd()}
        }
        upd();
      }
    }
    objs=objs.filter(o=>o.x>-120);
    for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=900*dt;p.life-=dt*1.3}
    parts=parts.filter(p=>p.life>0);
    if(Math.random()<dt*14){tracks.push({x:bx,y:GY+rr(-4,10),r:rad*rr(.16,.28),life:1});}
    for(const t of tracks){t.x-=spd*dt;t.life-=dt*0.42}
    tracks=tracks.filter(t=>t.life>0&&t.x>-40);
  };

  const drawTree=(o)=>{
    const s=o.s,x=o.x,y=GY+2;
    g.fillStyle='#6b4a2e';g.fillRect(x-5*s,y-26*s,10*s,26*s);
    for(let i=0;i<3;i++){
      const w=(56-i*12)*s,hh=(44-i*8)*s,yy=y-22*s-i*30*s;
      g.fillStyle=i%2?'#2f7a4a':'#256b40';
      g.beginPath();g.moveTo(x,yy-hh);g.lineTo(x+w/2,yy);g.lineTo(x-w/2,yy);g.closePath();g.fill();
      g.fillStyle='rgba(255,255,255,.85)';
      g.beginPath();g.moveTo(x,yy-hh);g.lineTo(x+w/2*0.55,yy-hh*0.28);g.lineTo(x-w/2*0.55,yy-hh*0.28);g.closePath();g.fill();
    }
  };
  const drawRock=(o)=>{
    const s=o.s,x=o.x,y=GY+2;
    g.fillStyle='#6f7f8f';g.beginPath();
    g.moveTo(x-20*s,y);g.lineTo(x-14*s,y-18*s);g.lineTo(x-2*s,y-24*s);g.lineTo(x+12*s,y-16*s);g.lineTo(x+19*s,y);g.closePath();g.fill();
    g.fillStyle='#8d9dab';g.beginPath();
    g.moveTo(x-14*s,y-18*s);g.lineTo(x-2*s,y-24*s);g.lineTo(x+6*s,y-10*s);g.lineTo(x-8*s,y-6*s);g.closePath();g.fill();
    g.fillStyle='#f4fbff';g.beginPath();
    g.moveTo(x-13*s,y-19*s);g.lineTo(x-2*s,y-25*s);g.lineTo(x+8*s,y-17*s);g.lineTo(x-2*s,y-19*s);g.closePath();g.fill();
  };
  const drawSnowPile=(o)=>{
    const s=o.s,x=o.x,y=GY+4;
    g.fillStyle='rgba(150,180,205,.45)';g.beginPath();g.ellipse(x,y+4,28*s,7*s,0,0,TAU);g.fill();
    g.fillStyle='#ffffff';g.beginPath();g.ellipse(x,y-3,26*s,15*s,0,0,TAU);g.fill();
    g.fillStyle='#eaf4fb';g.beginPath();g.ellipse(x+6*s,y+1,14*s,8*s,0,0,TAU);g.fill();
    g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.arc(x-6*s,y-6*s,3.4*s,0,TAU);g.fill();
  };

  const draw=()=>{
    g.save();
    if(shake>0)g.translate(rr(-1,1)*shake*6,rr(-1,1)*shake*6);
    g.drawImage(bgc,0,0);
    for(const f of flakes){g.fillStyle='rgba(255,255,255,'+(0.35+f.p*0.5).toFixed(2)+')';g.beginPath();g.arc(f.x,f.y,f.r,0,TAU);g.fill()}
    for(const t of tracks){g.fillStyle='rgba(170,200,225,'+(t.life*0.45).toFixed(2)+')';g.beginPath();g.arc(t.x,t.y,t.r,0,TAU);g.fill()}
    for(const o of objs){
      if(o.hit)continue;
      if(o.kind==='tree')drawTree(o);else if(o.kind==='rock')drawRock(o);else drawSnowPile(o);
    }
    for(const p of parts){g.fillStyle=p.col;g.globalAlpha=Math.max(0,p.life);g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill();g.globalAlpha=1}
    // كرة التلج
    const cy=GY-rad*0.86;
    g.fillStyle='rgba(120,150,175,.35)';g.beginPath();g.ellipse(bx,GY+8,rad*1.02,rad*0.24,0,0,TAU);g.fill();
    g.save();
    if(inv>0&&Math.floor(inv*12)%2===0)g.globalAlpha=0.5;
    const bg2=g.createRadialGradient(bx-rad*0.35,cy-rad*0.4,rad*0.15,bx,cy,rad*1.12);
    bg2.addColorStop(0,'#ffffff');bg2.addColorStop(.62,'#eef7fd');bg2.addColorStop(1,'#b9d4e6');
    g.fillStyle=bg2;g.beginPath();g.arc(bx,cy,rad,0,TAU);g.fill();
    g.save();g.beginPath();g.arc(bx,cy,rad,0,TAU);g.clip();g.translate(bx,cy);g.rotate(roll);
    g.fillStyle='rgba(160,195,220,.4)';
    for(let i=0;i<5;i++){const a2=i/5*TAU+0.4;g.beginPath();g.arc(Math.cos(a2)*rad*0.52,Math.sin(a2)*rad*0.52,rad*0.13,0,TAU);g.fill()}
    g.beginPath();g.arc(0,0,rad*0.26,0,TAU);g.fill();
    g.restore();
    g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(bx-rad*0.34,cy-rad*0.38,rad*0.24,0,TAU);g.fill();
    g.restore();
    if(flash>0){g.fillStyle='rgba(255,90,90,'+(flash*0.2).toFixed(3)+')';g.fillRect(0,0,W,H)}
    if(state==='over'){
      g.fillStyle='rgba(8,16,26,.62)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.fillStyle='#fff';g.font='bold 40px system-ui,-apple-system,sans-serif';
      g.fillText('دابت الكرة!',W/2,H/2-64);
      g.fillStyle='#ffe08a';g.font='bold 34px system-ui,-apple-system,sans-serif';
      g.fillText('قطعت '+Math.round(dist)+' متر',W/2,H/2-4);
      g.fillStyle='#cfd8e6';g.font='bold 24px system-ui,-apple-system,sans-serif';
      g.fillText('أكبر حجم '+Math.round(rad)+' · الأفضل '+best,W/2,H/2+46);
      g.fillStyle='#0d2b20';g.font='bold 26px system-ui,-apple-system,sans-serif';
      const tw=g.measureText('دوس تلعب تاني').width+44;
      g.fillStyle='rgba(255,255,255,.92)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-tw/2,H/2+96,tw,48,24);else g.rect(W/2-tw/2,H/2+96,tw,48);
      g.fill();
      g.fillStyle='#0d2b20';g.fillText('دوس تلعب تاني',W/2,H/2+122);
    }
    g.restore();
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return (e.clientX-r.left)*W/r.width};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(state==='over'){reset();return}
    tx=pos(e);
  });
  cv.addEventListener('pointermove',e=>{
    if(e.cancelable)e.preventDefault();
    if(state==='over')return;
    tx=pos(e);
  });

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-last)/1000);last=nn;step(dt);draw()});

  window.__sb={state:()=>state,radius:()=>rad,dist:()=>dist,x:()=>bx,spd:()=>spd,objs:()=>objs.map(o=>({k:o.kind,x:o.x,hit:o.hit})),
    setX:(v)=>{bx=v;tx=v},spawn:(k,x)=>spawn(k,x),step:(k)=>{for(let i=0;i<(k||1);i++)step(1/60)},
    reset,render:draw,off:()=>{loopOn=false},run:()=>{loopOn=true;last=Date.now()}};
});
