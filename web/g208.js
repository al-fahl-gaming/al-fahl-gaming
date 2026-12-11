/* ===== المزرعة ===== */
add('farm','المزرعة','🪴','ألعاب مهارة','ازرع واحصد قبل ما الوقت يخلص والغراب يسرق',el=>{
  const W=640,H=600,TAU=6.2831853,PL=60;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const CROPS=[
    {id:'tomato',name:'طماطم',col:'#e2453c',leaf:'#3f9e4d'},
    {id:'corn',name:'درة',col:'#f2c230',leaf:'#3f9e4d'},
    {id:'carrot',name:'جزر',col:'#ef7d2b',leaf:'#4aa855'},
    {id:'egg',name:'بتنجان',col:'#8a4bb8',leaf:'#3f9e4d'}
  ];
  let best=store.get('fmbest',0)||0;
  let plots=[],crops=0,coins=0,timeLeft=PL,state='play',gt=0,loopOn=true,last=Date.now(),
      crow=null,crowT=5,parts=[],pops=[],combo=0,comboT=0,flash=0;
  const COLS=3,ROWS=3,PW=176,PH=104,GX=44,GY=250,GAP=12;
  const plotX=c=>GX+c*(PW+GAP), plotY=r=>GY+r*(PH+GAP);

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 10px;font-size:13px;text-align:center;padding:8px 6px"><span>محاصيل <b class="gold" id="fmc" style="font-size:19px">0</b></span><span>عملات <b id="fmk" style="font-size:19px">0</b></span><span>الوقت <b id="fmt" style="font-size:19px">60</b></span><span class="gold">الأفضل <b id="fmb" style="font-size:19px">${best}</b></span></div>
  <div class="row"><canvas id="fmv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0e1c2c;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px">دوس على الطينة تزرع · دوس على المحصول لمّا يستوي تحصد · دوس على الغراب تطرده</div>`;
  const cv=$('#fmv'),g=cv.getContext('2d');

  const bgc=document.createElement('canvas');bgc.width=W;bgc.height=H;
  (()=>{const b=bgc.getContext('2d');
    const sky=b.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#8fd3f4');sky.addColorStop(.45,'#bfe6f7');sky.addColorStop(.6,'#dff0d8');sky.addColorStop(1,'#7ab55c');
    b.fillStyle=sky;b.fillRect(0,0,W,H);
    const sg=b.createRadialGradient(520,70,10,520,70,150);sg.addColorStop(0,'rgba(255,245,180,.95)');sg.addColorStop(.5,'rgba(255,245,180,.35)');sg.addColorStop(1,'rgba(255,245,180,0)');
    b.fillStyle=sg;b.fillRect(0,0,W,H);
    b.fillStyle='#fff6c4';b.beginPath();b.arc(520,70,38,0,TAU);b.fill();
    for(const c of [[130,90,40],[210,120,30],[420,60,26]]){
      b.fillStyle='rgba(255,255,255,.85)';
      b.beginPath();b.arc(c[0],c[1],c[2],0,TAU);b.arc(c[0]+c[2]*0.9,c[1]+6,c[2]*0.72,0,TAU);b.arc(c[0]-c[2]*0.9,c[1]+8,c[2]*0.62,0,TAU);b.fill();
    }
    b.fillStyle='#6fae52';b.beginPath();b.moveTo(0,186);b.bezierCurveTo(160,142,320,214,480,172);b.lineTo(W,196);b.lineTo(W,266);b.lineTo(0,266);b.closePath();b.fill();
    const gr=b.createLinearGradient(0,196,0,H);gr.addColorStop(0,'#8ecb63');gr.addColorStop(1,'#5f9c45');
    b.fillStyle=gr;b.fillRect(0,208,W,H-208);
    // سور
    for(let x=0;x<W;x+=34){b.fillStyle='#c89a5e';b.fillRect(x,196,16,52);b.fillStyle='#b1834a';b.beginPath();b.moveTo(x,196);b.lineTo(x+8,184);b.lineTo(x+16,196);b.closePath();b.fill()}
    b.fillStyle='#a97b45';b.fillRect(0,214,W,7);
    // الطين
    for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){
      const x=GX+c*(PW+GAP),y=GY+r*(PH+GAP);
      const dg=b.createLinearGradient(0,y,0,y+PH);dg.addColorStop(0,'#8a5a33');dg.addColorStop(1,'#6b4326');
      b.fillStyle=dg;b.beginPath();
      if(b.roundRect)b.roundRect(x,y,PW,PH,12);else b.rect(x,y,PW,PH);
      b.fill();
      b.fillStyle='rgba(0,0,0,.16)';b.fillRect(x+8,y+PH-16,PW-16,8);
      b.strokeStyle='rgba(255,255,255,.10)';b.lineWidth=2;
      for(let k=0;k<5;k++){b.beginPath();b.moveTo(x+16,y+16+k*15);b.lineTo(x+PW-16,y+16+k*15);b.stroke()}
    }
    // خيال مزارع
    b.fillStyle='#8a5a33';b.fillRect(556,150,8,52);
    b.fillStyle='#c9a227';b.fillRect(534,152,52,10);
    b.fillStyle='#f2d98a';b.beginPath();b.arc(560,140,16,0,TAU);b.fill();
    b.fillStyle='#b23b3b';b.beginPath();b.moveTo(538,134);b.lineTo(582,134);b.lineTo(560,116);b.closePath();b.fill();
    b.fillStyle='#2b2b2b';b.beginPath();b.arc(554,140,2.2,0,TAU);b.arc(566,140,2.2,0,TAU);b.fill();
  })();

  const upd=()=>{const a=$('#fmc',el);if(a)a.textContent=crops;const b=$('#fmk',el);if(b)b.textContent=coins;const c=$('#fmt',el);if(c)c.textContent=Math.ceil(Math.max(0,timeLeft));const d=$('#fmb',el);if(d)d.textContent=Math.max(best,crops)};

  const mkPlots=()=>{plots=[];for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)plots.push({r,c,st:'empty',t:0,grow:0,crop:null,bob:rr(0,6)})};
  const reset=()=>{mkPlots();crops=0;coins=0;timeLeft=PL;state='play';crow=null;crowT=5;parts=[];pops=[];combo=0;comboT=0;flash=0;upd()};

  const plant=(p)=>{p.st='grow';p.t=0;p.grow=rr(2.2,3.6);p.crop=CROPS[Math.floor(Math.random()*CROPS.length)];
    for(let i=0;i<6;i++)parts.push({x:plotX(p.c)+PW/2+rr(-30,30),y:plotY(p.r)+PH-14,vx:rr(-40,40),vy:rr(-120,-40),r:rr(1.5,3),life:1,col:'#c9e88a'});
    beep(420,.04)};
  const harvest=(p)=>{p.st='empty';p.crop=null;crops++;coins+=10;
    if(comboT>0){combo++;coins+=5*combo}else{combo=1}
    comboT=1.0;
    pops.push({x:plotX(p.c)+PW/2,y:plotY(p.r)+PH/2,txt:'+10',life:1});
    for(let i=0;i<12;i++)parts.push({x:plotX(p.c)+PW/2,y:plotY(p.r)+PH/2,vx:rr(-140,140),vy:rr(-200,-40),r:rr(2,4.5),life:1,col:'#ffe08a'});
    beep(760,.08);upd()};

  const step=(dt)=>{
    if(!loopOn)return;
    gt+=dt;
    if(comboT>0)comboT=Math.max(0,comboT-dt);
    if(flash>0)flash=Math.max(0,flash-dt*2);
    for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=700*dt;p.life-=dt*1.5}
    parts=parts.filter(p=>p.life>0);
    for(const p of pops){p.y-=28*dt;p.life-=dt*1.2}
    pops=pops.filter(p=>p.life>0);
    if(state!=='play')return;
    timeLeft-=dt;
    if(timeLeft<=0){timeLeft=0;state='over';if(crops>best){best=crops;store.set('fmbest',best)}upd()}
    for(const p of plots)if(p.st==='grow'){p.t+=dt/p.grow;if(p.t>=1){p.t=1;p.st='ripe';beep(640,.03)}}
    // الغراب
    crowT-=dt;
    if(!crow&&crowT<=0){
      const ripe=plots.filter(p=>p.st==='ripe');
      if(ripe.length){const p=ripe[Math.floor(Math.random()*ripe.length)];crow={p,life:2.4,x:-40,y:0,fly:1,st:'in',t:0};beep(300,.05)}
      crowT=rr(4,7);
    }
    if(crow){
      if(crow.st==='in'){crow.t+=dt;const k=Math.min(1,crow.t/0.7);crow.x=-40+(plotX(crow.p.c)+PW/2+40)*k;crow.y=plotY(crow.p.r)+18-30*Math.sin(k*Math.PI);
        if(k>=1){crow.st='sit';crow.t=0}}
      else if(crow.st==='sit'){crow.t+=dt;if(crow.t>crow.life){crow.p.st='empty';crow.p.crop=null;crow.st='out';crow.t=0;beep(240,.1);upd()}}
      else{crow.t+=dt;crow.x+=380*dt;crow.y-=120*dt;if(crow.t>0.8)crow=null}
    }
  };

  const drawCrop=(p)=>{
    const x=plotX(p.c)+PW/2,y=plotY(p.r)+PH-18;
    const k=p.st==='ripe'?1:Math.min(1,p.t);
    const sway=Math.sin(gt*2+p.bob)*3*k;
    g.save();g.translate(x,y);g.scale(1.35,1.35);
    g.strokeStyle='#4aa855';g.lineWidth=5;g.lineCap='round';
    g.beginPath();g.moveTo(0,0);g.lineTo(sway*0.4,-30*k);g.stroke();
    for(const sx of [-1,1]){
      g.fillStyle='#4aa855';g.beginPath();
      g.ellipse(sway*0.4+sx*13*k,-24*k,12*k,6*k,sx*0.5,0,TAU);g.fill();
    }
    if(p.st==='ripe'){
      const c=p.crop,col=c.col;
      g.translate(sway*0.4,-34);
      if(c.id==='tomato'){for(const d of [[-9,2],[9,0],[0,-8]]){g.fillStyle=col;g.beginPath();g.arc(d[0],d[1],9,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.arc(d[0]-3,d[1]-3,3,0,TAU);g.fill()}}
      else if(c.id==='corn'){g.fillStyle=col;g.beginPath();if(g.roundRect)g.roundRect(-9,-16,18,32,8);else g.rect(-9,-16,18,32);g.fill();
        g.fillStyle='rgba(0,0,0,.14)';for(let i=0;i<5;i++)g.fillRect(-7,-12+i*6,14,2);
        g.fillStyle='#4aa855';g.beginPath();g.ellipse(-13,0,7,17,0.4,0,TAU);g.fill();g.beginPath();g.ellipse(13,0,7,17,-0.4,0,TAU);g.fill()}
      else if(c.id==='carrot'){g.fillStyle=col;g.beginPath();g.moveTo(0,18);g.lineTo(-10,-12);g.lineTo(10,-12);g.closePath();g.fill();
        g.fillStyle='#4aa855';g.beginPath();g.ellipse(-6,-16,6,10,0.5,0,TAU);g.fill();g.beginPath();g.ellipse(6,-16,6,10,-0.5,0,TAU);g.fill()}
      else{g.fillStyle=col;g.beginPath();g.ellipse(0,0,11,15,0,0,TAU);g.fill();
        g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(-4,-5,3.5,6,0,0,TAU);g.fill();
        g.fillStyle='#3f9e4d';g.beginPath();g.moveTo(-8,-14);g.lineTo(0,-22);g.lineTo(8,-14);g.closePath();g.fill()}
      g.fillStyle='rgba(255,255,255,'+(0.5+0.4*Math.sin(gt*4+p.bob)).toFixed(2)+')';
      g.beginPath();g.arc(20,-14,2.4,0,TAU);g.fill();
    }
    g.restore();
  };

  const drawCrow=(c)=>{
    g.save();g.translate(c.x,c.y);g.scale(1.3,1.3);
    const flap=Math.sin(gt*14)*0.5;
    g.fillStyle='#1d2430';g.beginPath();g.ellipse(0,0,20,13,0,0,TAU);g.fill();
    g.beginPath();g.ellipse(-16,-6,9,9,0,0,TAU);g.fill();
    g.fillStyle='#f2b23c';g.beginPath();g.moveTo(-24,-6);g.lineTo(-34,-2);g.lineTo(-24,1);g.closePath();g.fill();
    g.fillStyle='#fff';g.beginPath();g.arc(-18,-9,3,0,TAU);g.fill();
    g.fillStyle='#0b1018';g.beginPath();g.arc(-18,-9,1.6,0,TAU);g.fill();
    g.fillStyle='#2b3444';
    g.beginPath();g.moveTo(0,-8);g.lineTo(14+flap*10,-26);g.lineTo(20,-6);g.closePath();g.fill();
    g.beginPath();g.moveTo(0,6);g.lineTo(-10-flap*8,22);g.lineTo(10,10);g.closePath();g.fill();
    g.restore();
  };

  const draw=()=>{
    g.drawImage(bgc,0,0);
    for(const p of plots){
      if(p.st==='grow'||p.st==='ripe')drawCrop(p);
      if(p.st==='empty'){
        g.fillStyle='rgba(0,0,0,.14)';
        for(let i=0;i<3;i++)g.beginPath(),g.arc(plotX(p.c)+40+i*50,plotY(p.r)+PH/2+((i%2)?12:-8),3.2,0,TAU),g.fill();
      }
    }
    if(crow)drawCrow(crow);
    for(const p of parts){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill();g.globalAlpha=1}
    g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
    for(const p of pops){g.globalAlpha=Math.max(0,p.life);g.fillStyle='#ffe08a';g.font='bold 26px system-ui,-apple-system,sans-serif';g.fillText(p.txt,p.x,p.y);g.globalAlpha=1}
    if(comboT>0&&combo>1){g.fillStyle='#fff';g.font='bold 26px system-ui,-apple-system,sans-serif';g.fillText('×'+combo+' متتالي',W/2,36)}
    if(state==='over'){
      g.fillStyle='rgba(8,20,14,.72)';g.fillRect(0,0,W,H);
      g.fillStyle='#fff';g.font='bold 40px system-ui,-apple-system,sans-serif';
      g.fillText('خلص الوقت!',W/2,H/2-70);
      g.fillStyle='#ffe08a';g.font='bold 34px system-ui,-apple-system,sans-serif';
      g.fillText('حصّدت '+crops+' محصول',W/2,H/2-8);
      g.fillStyle='#cfd8e6';g.font='bold 24px system-ui,-apple-system,sans-serif';
      g.fillText('عملاتك '+coins+' · الأفضل '+best,W/2,H/2+44);
      const tw=g.measureText('ازرع تاني').width+52;
      g.fillStyle='rgba(255,255,255,.93)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-tw/2,H/2+92,tw,52,26);else g.rect(W/2-tw/2,H/2+92,tw,52);
      g.fill();
      g.fillStyle='#0d2b20';g.font='bold 28px system-ui,-apple-system,sans-serif';
      g.fillText('ازرع تاني',W/2,H/2+119);
    }
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  const hit=(x,y)=>{
    if(crow&&crow.st!=='out'&&Math.hypot(x-crow.x,y-crow.y)<44){
      if(crow.st==='sit'){crow.st='out';crow.t=0;coins+=15;beep(700,.08);
        pops.push({x:crow.x,y:crow.y-20,txt:'+15',life:1});upd();return true}
    }
    for(const p of plots){
      const px=plotX(p.c),py=plotY(p.r);
      if(x>=px&&x<=px+PW&&y>=py&&y<=py+PH){
        if(p.st==='empty')plant(p);
        else if(p.st==='ripe')harvest(p);
        return true;
      }
    }
    return false;
  };
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(state==='over'){reset();return}
    const q=pos(e);hit(q[0],q[1]);draw();
  });

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-last)/1000);last=nn;step(dt);draw()});

  window.__fm={state:()=>state,crops:()=>crops,coins:()=>coins,time:()=>timeLeft,plots:()=>plots.map(p=>({st:p.st,c:p.c,r:p.r,t:p.t})),
    crow:()=>crow?{x:crow.x,y:crow.y,st:crow.st}:null,
    plant:(i)=>plant(plots[i]),harvest:(i)=>harvest(plots[i]),hit:(x,y)=>hit(x,y),
    ripen:()=>{for(const p of plots)if(p.st==='grow'){p.t=1;p.st='ripe'}},
    forceCrow:()=>{const ripe=plots.filter(p=>p.st==='ripe');if(!ripe.length)return false;const p=ripe[0];crow={p,life:2.4,x:-40,y:0,fly:1,st:'in',t:0};return true},
    reset,step:(k)=>{for(let i=0;i<(k||1);i++)step(1/60)},render:draw,
    off:()=>{loopOn=false},run:()=>{loopOn=true;last=Date.now()}};
});
