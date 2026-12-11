/* ===== قلب الإزازة ===== */
add('bottleflip','قلب الإزازة','🍼','ألعاب سرعة','اضغط واستمر، وسيب في اللحظة الصح عشان الإزازة تلف وتقف على الترابيزة اللي بعدها',el=>{
  const W=640,H=800,TY=560,HX=190,LO=0.07,HI=0.5;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let tabs=[],cur=0,cam=0,tgtCam=0,st='idle',c=0,om=LO,t=0,T=40,x0=0,dist=0,ang=0,bx=0,by=TY,score=0,perf=0,over=false,fx=[],land=0,fallV=0,fallA=0,msg=0,msgT='',sq=0,spinT=0;
  let best=store.get('bfbest',0)||0;
  el.innerHTML=`<div id="bfend"></div>
    <div class="panel row" style="justify-content:space-between;gap:4px;padding:8px 10px">
      <span style="white-space:nowrap;font-size:13px">نقاط <b class="gold big" id="bs">0</b></span>
      <span style="white-space:nowrap;font-size:13px">ممتاز <b class="gold" id="bp">0</b></span>
      <span style="white-space:nowrap;font-size:13px">أحسن <b class="gold" id="bb">${best||0}</b></span>
    </div>
    <canvas id="bc" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:8px auto 0;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas>
    <div class="panel" id="bm" style="text-align:center;font-size:13.5px;margin-top:8px">دوس واستمر، وسيب والمؤشر في المنطقة الخضرا</div>`;
  const cv=$('#bc'),g=cv.getContext('2d');
  const hud=()=>{const a=$('#bs');if(a)a.textContent=score;const b=$('#bb');if(b)b.textContent=best||0;const d=$('#bp');if(d)d.textContent=perf};
  const bgc=document.createElement('canvas');bgc.width=W;bgc.height=H;
  const paintBg=()=>{const b=bgc.getContext('2d');
    const wall=b.createLinearGradient(0,0,0,TY+70);wall.addColorStop(0,'#eef6ff');wall.addColorStop(1,'#d6e6f5');
    b.fillStyle=wall;b.fillRect(0,0,W,TY+70);
    b.fillStyle='#c7dcef';b.fillRect(0,0,W,10);
    b.save();b.translate(430,150);
    b.fillStyle='#ffffff';b.fillRect(-95,-80,190,160);
    b.fillStyle='#bfe3ff';b.fillRect(-82,-67,164,134);
    b.fillStyle='#fff';b.fillRect(-4,-67,8,134);b.fillRect(-82,-4,164,8);
    b.strokeStyle='#b9cfe4';b.lineWidth=8;b.strokeRect(-95,-80,190,160);
    b.restore();
    b.fillStyle='rgba(255,255,255,.75)';
    for(const p of [[120,120,30],[152,112,24],[92,118,20]]){b.beginPath();b.arc(p[0],p[1],p[2],0,7);b.fill()}
    b.save();b.translate(150,190);
    b.fillStyle='#8a5a2c';b.fillRect(-62,-48,124,96);
    b.fillStyle='#fffdf5';b.fillRect(-54,-40,108,80);
    const pic=b.createLinearGradient(0,-36,0,36);pic.addColorStop(0,'#bfe3ff');pic.addColorStop(.62,'#e9f6d8');pic.addColorStop(1,'#8fbf6a');
    b.fillStyle=pic;b.fillRect(-50,-36,100,72);
    b.fillStyle='#ffd54a';b.beginPath();b.arc(24,-16,11,0,7);b.fill();
    b.fillStyle='#6fae4f';b.beginPath();b.moveTo(-50,30);b.lineTo(-18,-6);b.lineTo(6,18);b.lineTo(24,4);b.lineTo(50,30);b.closePath();b.fill();
    b.restore();
    const fl=b.createLinearGradient(0,TY+70,0,H);fl.addColorStop(0,'#dcc9a4');fl.addColorStop(1,'#c3ab84');
    b.fillStyle=fl;b.fillRect(0,TY+70,W,H-TY-70);
    b.strokeStyle='rgba(150,120,80,.22)';b.lineWidth=3;
    for(let i=0;i<7;i++){b.beginPath();b.moveTo(0,TY+96+i*22);b.lineTo(W,TY+90+i*22);b.stroke()}
  };
  paintBg();
  const mk=x=>({x:x,w:130});
  const nextTab=()=>{const p=tabs[tabs.length-1];tabs.push(mk(p.x+p.w/2+rr(190,290)))};
  const calc=()=>{dist=tabs[cur+1].x-tabs[cur].x;T=Math.round(30+dist/9);x0=tabs[cur].x};
  const tri=cc=>{const m=(cc%100)/50;return m<1?m:2-m};
  const tol=()=>Math.max(0.36,0.62-score*0.01);
  const good=w=>{const r=w*T/6.283185;return Math.abs(r-Math.round(r))*6.283185<tol()&&Math.round(r)>=1};
  const init=()=>{
    tabs=[mk(HX)];nextTab();nextTab();cur=0;cam=0;tgtCam=0;st='idle';c=0;om=LO;ang=0;score=0;perf=0;over=false;fx=[];land=0;sq=0;msg=0;
    bx=tabs[0].x;by=TY;calc();hud();
    const p=$('#bfend');if(p){p.innerHTML='';p.style.display='none'}
    const m=$('#bm');if(m)m.style.display='block';
  };
  const bottle=(x,y,a,sc)=>{
    g.save();g.translate(x-cam,y);g.rotate(a);g.scale(sc?1+0.28*(1-sc):1,sc||1);
    g.beginPath();
    g.moveTo(-17,40);g.lineTo(-17,-6);g.quadraticCurveTo(-17,-18,-8,-24);g.lineTo(-8,-42);g.lineTo(8,-42);g.lineTo(8,-24);
    g.quadraticCurveTo(17,-18,17,-6);g.lineTo(17,40);g.closePath();
    const glass=g.createLinearGradient(-17,0,17,0);glass.addColorStop(0,'#9ecdf3');glass.addColorStop(.35,'#e8f6ff');glass.addColorStop(1,'#7fb6e4');
    g.fillStyle=glass;g.fill();
    g.strokeStyle='#4a8fd0';g.lineWidth=3;g.stroke();
    g.fillStyle='rgba(40,120,230,.55)';g.fillRect(-15,12,30,28);
    g.fillStyle='#ffffff';g.fillRect(-15,-2,30,14);
    g.fillStyle='#2e9e5b';g.fillRect(-15,4,30,5);
    g.fillStyle='#e03a3a';g.fillRect(-9,-50,18,10);
    g.fillStyle='#b32424';g.fillRect(-9,-50,18,3);
    g.fillStyle='rgba(255,255,255,.75)';g.fillRect(-12,-4,5,40);
    g.restore();
  };
  const table=(tb)=>{
    const x=tb.x-tb.w/2-cam;if(x>W+40||x+tb.w<-40)return;
    g.fillStyle='rgba(60,40,20,.18)';g.fillRect(x+6,TY+16,tb.w,10);
    g.fillStyle='#5e3c1c';g.fillRect(x+12,TY+16,13,74);g.fillRect(x+tb.w-25,TY+16,13,74);
    g.fillStyle='#7d5127';g.fillRect(x+12,TY+16,6,74);g.fillRect(x+tb.w-25,TY+16,6,74);
    const top=g.createLinearGradient(0,TY,0,TY+16);top.addColorStop(0,'#c08a4a');top.addColorStop(1,'#8a5a2c');
    g.fillStyle=top;g.fillRect(x,TY,tb.w,16);
    g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x,TY,tb.w,4);
    g.fillStyle='rgba(90,55,20,.25)';for(let i=0;i<4;i++)g.fillRect(x+14+i*30,TY+7,18,2);
  };
  const paint=()=>{
    g.drawImage(bgc,0,0);
    g.save();g.translate(-cam*0.3,0);
    g.fillStyle='rgba(255,255,255,.5)';g.fillRect(0,0,W,10);
    g.restore();
    for(const tb of tabs)table(tb);
    if(st!=='dead'&&!(over&&st==='fall')){g.fillStyle='rgba(0,0,0,.16)';g.beginPath();g.ellipse(bx-cam,TY+3,20+Math.max(0,(TY-by))*0.02,6,0,0,7);g.fill()}
    for(const f of fx){g.globalAlpha=Math.min(1,f.t/12);g.fillStyle=f.c;g.beginPath();g.arc(f.x-cam,f.y,f.s||3,0,7);g.fill()}
    g.globalAlpha=1;
    if(st==='charge'){const pu=0.5+0.5*Math.sin(c*0.35);
      g.fillStyle='rgba(255,213,74,'+(0.1+0.12*pu).toFixed(3)+')';g.beginPath();g.arc(bx-cam,by-40,52+9*pu,0,7);g.fill();
      g.strokeStyle='rgba(255,213,74,.7)';g.lineWidth=3;g.beginPath();g.arc(bx-cam,by-40,42,0,7);g.stroke()}
    bottle(bx,by-40,ang+(st==='charge'?Math.sin(c*0.4)*0.05:0),sq>0?1-0.3*sq:1);
    if(msg>0){g.textAlign='center';g.font='bold 30px system-ui';
      const tw=g.measureText(msgT).width+44;
      g.fillStyle='rgba(255,255,255,.93)';g.beginPath();g.roundRect(W/2-tw/2,278,tw,56,16);g.fill();
      g.strokeStyle='rgba(232,36,60,.45)';g.lineWidth=3;g.beginPath();g.roundRect(W/2-tw/2,278,tw,56,16);g.stroke();
      g.fillStyle='#e8243c';g.fillText(msgT,W/2,316)}
    const mx=60,mw=520,my=700;
    g.fillStyle='rgba(30,40,70,.14)';g.beginPath();g.roundRect(mx,my,mw,28,14);g.fill();
    for(let i=0;i<mw;i++){const w=LO+(HI-LO)*i/mw;if(good(w)){g.fillStyle='rgba(46,200,120,.85)';g.fillRect(mx+i,my+3,1,22)}}
    g.strokeStyle='rgba(30,40,70,.45)';g.lineWidth=3;g.beginPath();g.roundRect(mx,my,mw,28,14);g.stroke();
    for(let i=0;i<=10;i++){const x=mx+mw*i/10;g.strokeStyle='rgba(30,40,70,.28)';g.lineWidth=2;g.beginPath();g.moveTo(x,my+28);g.lineTo(x,my+36);g.stroke()}
    const px=mx+mw*(om-LO)/(HI-LO);
    g.fillStyle=st==='charge'?'#e8243c':'#33415e';
    g.beginPath();g.roundRect(px-5,my-14,10,56,5);g.fill();
    g.fillStyle='#fff';g.beginPath();g.roundRect(px-2,my-10,4,20,2);g.fill();
  };
  const finish=()=>{
    over=true;
    if(score>best){best=score;store.set('bfbest',best)}
    hud();
    const m=$('#bm');if(m)m.style.display='none';
    const p=$('#bfend');
    if(p){
      p.style.display='block';
      p.innerHTML='<div class="panel pop" id="bfcard" style="text-align:center;padding:12px 10px;margin:0 0 8px;border:1px solid rgba(255,213,74,.35)">'+
        '<div class="big gold">الإزازة وقعت</div>'+
        '<div class="muted" style="font-size:12.5px;margin-top:3px">نتيجتك <b class="gold">'+score+'</b> · ممتاز <b class="gold">'+perf+'</b> · أحسن <b class="gold">'+best+'</b></div>'+
        '<button class="btn sm" id="bfr" style="margin-top:9px">العب تاني</button></div>';
      const b=$('#bfr');if(b)b.onclick=()=>start();
    }
    beep(160,.25);
  };
  const dust=(x,n,col)=>{for(let i=0;i<n;i++)fx.push({x:x+rr(-14,14),y:TY+rr(-4,4),vx:rr(-3.4,3.4),vy:rr(-6,-1.5),t:20,c:col,s:rr(2,4.4)})};
  const step=()=>{
    fx=fx.filter(f=>{f.x+=f.vx;f.y+=f.vy;f.vy+=0.42;f.t--;return f.t>0});
    if(msg>0)msg--;
    if(sq>0)sq=Math.max(0,sq-0.08);
    if(over)return;
    if(st==='charge'){c++;om=LO+(HI-LO)*tri(c);spinT=c}
    else if(st==='fly'){
      t++;const p=t/T;
      bx=x0+dist*p;by=TY-4*150*p*(1-p);ang=om*t;
      if(t%3===0)fx.push({x:bx+rr(-10,10),y:by-40+rr(-14,14),vx:rr(-.8,.8),vy:rr(-.4,.6),t:14,c:'rgba(120,190,255,.9)',s:rr(1.6,3)});
      if(t>=T){
        by=TY;bx=tabs[cur+1].x;
        let a=ang%6.283185;if(a>3.1416)a-=6.283185;
        const tl=tol();
        if(Math.abs(a)<tl){
          const perfect=Math.abs(a)<tl*0.3;
          ang=0;st='land';land=0;sq=1;
          if(perfect){perf++;score+=2;msgT='ممتاز';msg=45;beep(1100,.08);SFX.play('win');
            for(let i=0;i<12;i++)fx.push({x:bx+rr(-26,26),y:TY-rr(10,70),vx:rr(-2.6,2.6),vy:rr(-5,-1),t:22,c:'#ffd54a',s:rr(2,4.6)})}
          else{score+=1;msgT='وقفت';msg=30;beep(760,.07);dust(bx,8,'rgba(180,160,130,.9)')}
          hud();
        }else{st='fall';fallV=0;fallA=a;beep(180,.3);buzz(60);dust(bx,6,'rgba(150,140,120,.8)')}
      }
    }else if(st==='land'){
      land++;if(land>10){cur++;nextTab();calc();tgtCam=tabs[cur].x-HX;st='scroll'}
    }else if(st==='scroll'){
      const d=tgtCam-cam;if(Math.abs(d)<3){cam=tgtCam;st='idle';om=LO;c=0}else cam+=d*0.18;
    }else if(st==='fall'){
      fallV+=0.6;ang+=(fallA>0?1:-1)*0.07;by+=fallV*0.5;
      if(by>TY+20){by=TY+20;land++;if(land>40)finish()}
    }
  };
  const down=()=>{if(over||st!=='idle')return;st='charge';c=0;om=LO;land=0};
  const up=()=>{if(st==='charge'){st='fly';t=0;ang=0;beep(380,.05);calc()}};
  listen(cv,'pointerdown',e=>{down();if(e&&e.preventDefault)e.preventDefault()});
  listen(cv,'pointerup',up);listen(cv,'pointercancel',up);listen(cv,'pointerleave',up);
  let loopOn=true;
  window.__bf=()=>({state:()=>({score:score,perf:perf,over:over,st:st,om:om,c:c,t:t,T:T,cur:cur,best:best,msg:msgT,sq:sq,dust:fx.length}),
    score:()=>score,perf:()=>perf,over:()=>over,st:()=>st,om:()=>om,good:()=>good(om),tol:()=>tol(),
    setOm:v=>{om=v},setScore:n=>{score=n},T:()=>T,best:()=>best,
    step:n=>{for(let i=0;i<n;i++)step();paint()},
    pilot:n=>{for(let i=0;i<n&&!over;i++){
      if(st==='idle')down();
      if(st==='charge'&&good(om)){const r=om*T/6.283185;if(Math.abs(r-Math.round(r))*6.283185<0.3)up()}
      step()}paint()},
    render:()=>paint(),off:()=>{loopOn=false},on:()=>{loopOn=true}});
  const start=()=>{init();paint()};
  init();paint();
  every(16,()=>{if(!loopOn)return;step();paint()});
});
