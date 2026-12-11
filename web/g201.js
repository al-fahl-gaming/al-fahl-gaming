/* ===== النحلة ===== */
add('bee','النحلة','🐝','ألعاب أركيد','طير بالنحلة بصباعك، حوم على الورود لحد ما تجمع الرحيق، وابعد عن الدبابير',el=>{
  const W=640,H=800,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const FCOL=[['#ff8fb1','#e91e63'],['#ffd166','#f9a825'],['#b39ddb','#7e57c2'],['#ffb4a2','#e76f51'],['#90caf9','#1e88e5']];
  let best=store.get('beebest',0)||0;
  let me,tgt,flowers,wasps,parts,shake,flash,nectar,lives,level,over,inv,loopOn=true,last=Date.now(),tt=0;
  el.innerHTML=`<div class="panel row" style="justify-content:space-around;gap:4px"><span>الرحيق <b class="gold big" id="bn">0</b></span><span>القلوب <b class="bad big" id="bl">3</b></span><span>الأفضل <b class="gold big" id="bb">${best}</b></span></div>
  <div class="row"><canvas id="bnc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#cfeaff;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000055"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px">حوم على الوردة لحد ما رحيقها يخلص · الدبور بياخد قلب</div>`;
  const cv=$('#bnc'),g=cv.getContext('2d');
  const bgl=document.createElement('canvas');bgl.width=W;bgl.height=H;
  (()=>{const b=bgl.getContext('2d');
    const sky=b.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#7ec8f2');sky.addColorStop(.55,'#cbeafd');sky.addColorStop(1,'#eafaf1');
    b.fillStyle=sky;b.fillRect(0,0,W,H);
    const sun=b.createRadialGradient(96,96,10,96,96,110);sun.addColorStop(0,'rgba(255,240,150,.95)');sun.addColorStop(.35,'rgba(255,228,120,.5)');sun.addColorStop(1,'rgba(255,228,120,0)');
    b.fillStyle=sun;b.beginPath();b.arc(96,96,110,0,TAU);b.fill();
    b.fillStyle='#fff6b0';b.beginPath();b.arc(96,96,38,0,TAU);b.fill();
    const cloud=(x,y,s)=>{b.fillStyle='rgba(255,255,255,.92)';for(const[dx,dy,r] of [[0,0,26],[-26,6,18],[26,6,20],[10,-12,18]]){b.beginPath();b.arc(x+dx*s,y+dy*s,r*s,0,TAU);b.fill()}};
    cloud(470,110,1.1);cloud(210,190,.8);cloud(560,270,.7);
    b.fillStyle='#7ed17a';b.beginPath();b.moveTo(0,H);b.lineTo(0,H-120);
    for(let x=0;x<=W;x+=40)b.lineTo(x,H-120+Math.sin(x/90)*16+rr(-5,5));
    b.lineTo(W,H);b.closePath();b.fill();
    b.fillStyle='#57b95a';b.beginPath();b.moveTo(0,H);b.lineTo(0,H-46);
    for(let x=0;x<=W;x+=30)b.lineTo(x,H-46+Math.sin(x/60)*10+rr(-4,4));
    b.lineTo(W,H);b.closePath();b.fill();
    for(let i=0;i<24;i++){const x=rr(10,W-10),y=H-30+rr(-10,10);b.strokeStyle='rgba(38,120,50,.5)';b.lineWidth=2;b.beginPath();b.moveTo(x,y);b.quadraticCurveTo(x+rr(-6,6),y-12,x+rr(-10,10),y-22);b.stroke()}
  })();
  const flower=(f)=>{const sw=Math.sin(tt*1.3+f.ph)*4;
    g.strokeStyle='#2e7d32';g.lineWidth=5;g.beginPath();g.moveTo(f.x,f.y+16);g.quadraticCurveTo(f.x+sw,f.y+70,f.x+sw*1.4,f.y+120);g.stroke();
    g.fillStyle='#43a047';
    g.beginPath();g.ellipse(f.x+sw-16,f.y+92,14,7,-0.5,0,TAU);g.fill();
    g.beginPath();g.ellipse(f.x+sw+16,f.y+70,14,7,0.5,0,TAU);g.fill();
    const cx=f.x+sw,cy=f.y,k=f.alive?Math.max(0,f.nectar/3):0;
    g.globalAlpha=f.alive?(0.5+0.5*k):0.3;
    for(let i=0;i<6;i++){const a=i/6*TAU+tt*.25;g.fillStyle=f.col;g.beginPath();g.ellipse(cx+Math.cos(a)*18,cy+Math.sin(a)*18,15,9,a,0,TAU);g.fill()}
    g.globalAlpha=1;
    g.fillStyle=f.col2;g.beginPath();g.arc(cx,cy,12,0,TAU);g.fill();
    g.fillStyle='#fff8d6';g.beginPath();g.arc(cx,cy,5.5,0,TAU);g.fill();
    if(f.alive&&k>0){g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=3;g.beginPath();g.arc(cx,cy,20,-1.57,-1.57+TAU*k);g.stroke()}
  };
  const bee=(x,y,dir,wing,alpha)=>{g.save();g.globalAlpha=alpha;g.translate(x,y);g.scale(dir*1.12,1.12);
    const fl=.55+.45*Math.sin(wing);
    g.fillStyle='rgba(235,248,255,.8)';
    g.beginPath();g.ellipse(-4,-17,17,8*fl,-.5,0,TAU);g.fill();
    g.beginPath();g.ellipse(7,-19,14,7*fl,.35,0,TAU);g.fill();
    const grd=g.createLinearGradient(0,-16,0,16);grd.addColorStop(0,'#ffe066');grd.addColorStop(1,'#f2a300');
    g.fillStyle=grd;g.beginPath();g.ellipse(0,0,20,15,0,0,TAU);g.fill();
    g.save();g.beginPath();g.ellipse(0,0,20,15,0,0,TAU);g.clip();g.fillStyle='#2b2620';
    g.fillRect(-1,-16,6,32);g.fillRect(9,-16,5,32);g.restore();
    g.fillStyle='#2b2620';g.beginPath();g.arc(18,-2,9,0,TAU);g.fill();
    g.fillStyle='#fff';g.beginPath();g.arc(21,-5,3.6,0,TAU);g.fill();
    g.fillStyle='#111';g.beginPath();g.arc(22.2,-5,1.8,0,TAU);g.fill();
    g.strokeStyle='#2b2620';g.lineWidth=2.2;g.beginPath();g.moveTo(23,-9);g.quadraticCurveTo(29,-18,27,-23);g.stroke();
    g.fillStyle='#2b2620';g.beginPath();g.moveTo(-19,0);g.lineTo(-28,3);g.lineTo(-19,6);g.closePath();g.fill();
    g.restore();
  };
  const wasp=(f,alpha)=>{g.save();g.globalAlpha=alpha;g.translate(f.x,f.y);g.scale(f.dir,1);
    const fl=.5+.5*Math.sin(tt*14+f.ph);
    g.strokeStyle='rgba(255,70,70,.5)';g.lineWidth=3;g.beginPath();g.arc(0,0,27,0,TAU);g.stroke();
    g.fillStyle='rgba(255,255,255,.5)';
    g.beginPath();g.ellipse(-2,-15,15,6*fl,-.6,0,TAU);g.fill();
    const grd=g.createLinearGradient(0,-12,0,12);grd.addColorStop(0,'#4a4a55');grd.addColorStop(1,'#17171d');
    g.fillStyle=grd;g.beginPath();g.ellipse(0,0,18,12,0,0,TAU);g.fill();
    g.save();g.beginPath();g.ellipse(0,0,18,12,0,0,TAU);g.clip();g.fillStyle='#e53935';
    g.fillRect(-3,-13,4,26);g.fillRect(7,-13,3.5,26);g.restore();
    g.fillStyle='#17171d';g.beginPath();g.arc(16,-2,8.5,0,TAU);g.fill();
    g.fillStyle='#ff5252';g.beginPath();g.arc(19,-4,3.4,0,TAU);g.fill();
    g.strokeStyle='#17171d';g.lineWidth=2.4;g.beginPath();g.moveTo(-17,0);g.lineTo(-26,4);g.stroke();
    g.restore();
  };
  const spawnFlower=(anywhere)=>{
    let x,y,ok=false,n=0;
    while(!ok&&n++<40){x=rr(70,W-70);y=rr(200,H-230);ok=flowers.every(f=>Math.hypot(f.x-x,f.y-y)>110)}
    const c=FCOL[Math.floor(rr(FCOL.length))];
    return {x:x||rr(70,W-70),y:y||rr(200,H-230),col:c[0],col2:c[1],nectar:3,alive:true,ph:rr(TAU),regrow:0};
  };
  const spawnWasp=()=>{const sp=70+level*16;const a=rr(TAU);return {x:rr(80,W-80),y:rr(200,H-200),vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,dir:1,ph:rr(TAU)}};
  const reset=()=>{
    me={x:W/2,y:H/2,dir:1,wing:0};tgt={x:W/2,y:H/2};
    flowers=[];wasps=[];parts=[];shake=0;flash=0;nectar=0;lives=3;level=1;over=false;inv=0;tt=0;last=Date.now();
    for(let i=0;i<5;i++)flowers.push(spawnFlower(true));
    wasps.push(spawnWasp());
    $('#bn').textContent='0';$('#bl').textContent='3';$('#bb').textContent=best;
    const e2=el.querySelector('#bend2');if(e2)e2.remove();
  };
  const pt=e=>{const r=cv.getBoundingClientRect(),p=(e.touches&&e.touches[0])?e.touches[0]:e;tgt={x:(p.clientX-r.left)*W/r.width,y:(p.clientY-r.top)*H/r.height};if(e.cancelable)e.preventDefault()};
  cv.addEventListener('pointerdown',pt,{passive:false});
  cv.addEventListener('pointermove',pt,{passive:false});
  cv.addEventListener('touchmove',pt,{passive:false});
  const end=()=>{
    over=true;beep(150,.32);flash=14;shake=12;
    for(let k=0;k<24;k++){const a=rr(TAU),v=rr(60,300);parts.push({x:me.x,y:me.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:rr(20,38),c:'#ffd54a',s:rr(2,5)})}
    const rec=nectar>best;if(rec){best=nectar;store.set('beebest',best);$('#bb').textContent=best}
    el.insertAdjacentHTML('beforeend',`<div class="panel pop" id="bend2" style="text-align:center"><div class="big bad">خلصت القلوب! جمعت ${nectar} رحيق${rec?' 🏆 رقم قياسي جديد':''}</div><button class="btn" id="bw2" style="margin-top:8px">العب تاني</button></div>`);
    $('#bw2').onclick=()=>reset();
  };
  const draw=()=>{
    g.drawImage(bgl,0,0);
    g.save();
    if(shake>.3)g.translate(rr(-shake,shake),rr(-shake,shake));
    flowers.forEach(flower);
    wasps.forEach(w=>wasp(w,1));
    for(const p of parts){g.globalAlpha=Math.max(0,Math.min(1,p.l/38));g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,p.s,0,TAU);g.fill()}
    g.globalAlpha=1;
    const al=(inv>0&&Math.floor(tt*10)%2===0)?0.35:1;
    bee(me.x,me.y,me.dir,me.wing,al);
    g.restore();
    const got=nectar%10,cw=(W-36)/10;
    for(let i=0;i<10;i++){const x=W-18-(i+1)*cw+3;
      g.fillStyle=(i<got)?'#ffd54a':'rgba(0,0,0,.22)';
      g.beginPath();
      if(g.roundRect)g.roundRect(x,16,cw-6,13,6);else g.rect(x,16,cw-6,13);
      g.fill()}
    if(flash>0){g.fillStyle='rgba(255,70,70,'+Math.min(.4,flash/34).toFixed(3)+')';g.fillRect(0,0,W,H)}
  };
  const step=(dt)=>{
    if(!loopOn)return;
    tt+=dt;
    if(!over){
      inv=Math.max(0,inv-dt);
      const dx=tgt.x-me.x,dy=tgt.y-me.y,d=Math.hypot(dx,dy);
      const sp=Math.min(d*8,340);
      if(d>1){me.x+=dx/d*sp*dt;me.y+=dy/d*sp*dt;if(dx>3)me.dir=1;else if(dx<-3)me.dir=-1}
      me.wing+=dt*(18+sp*.02);
      me.x=Math.max(26,Math.min(W-26,me.x));me.y=Math.max(60,Math.min(H-70,me.y));
      for(const f of flowers){
        if(!f.alive){f.regrow-=dt;if(f.regrow<=0){const nf=spawnFlower(false);Object.assign(f,nf)}continue}
        if(Math.hypot(f.x-me.x,f.y-me.y)<38){
          f.nectar-=dt*2.4;
          for(let i=0;i<2;i++)parts.push({x:f.x+rr(-12,12),y:f.y+rr(-12,12),vx:rr(-20,20),vy:rr(-70,-30),l:26,c:'#ffd54a',s:rr(2,4)});
          if(f.nectar<=0){
            f.alive=false;f.regrow=rr(2.5,4);
            nectar++;beep(820,.05);shake=Math.max(shake,3);
            for(let i=0;i<12;i++){const a=rr(TAU),v=rr(50,190);parts.push({x:f.x,y:f.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:rr(18,32),c:f.col,s:rr(2,5)})}
            $('#bn').textContent=nectar;
            const nl=1+Math.floor(nectar/10);
            if(nl>level){level=nl;if(wasps.length<6)wasps.push(spawnWasp());beep(1040,.08)}
          }
        }
      }
      for(const w of wasps){
        const sp2=Math.hypot(w.vx,w.vy)||1;
        if(level>=2){const ax=(me.x-w.x)/Math.max(1,Math.hypot(me.x-w.x,me.y-w.y)),ay=(me.y-w.y)/Math.max(1,Math.hypot(me.x-w.x,me.y-w.y));
          w.vx+=ax*22*dt;w.vy+=ay*22*dt;
          const s2=Math.hypot(w.vx,w.vy);const mx=70+level*16;if(s2>mx){w.vx=w.vx/s2*mx;w.vy=w.vy/s2*mx}}
        w.x+=w.vx*dt;w.y+=w.vy*dt;
        if(w.x<60){w.x=60;w.vx=Math.abs(w.vx)}if(w.x>W-60){w.x=W-60;w.vx=-Math.abs(w.vx)}
        if(w.y<170){w.y=170;w.vy=Math.abs(w.vy)}if(w.y>H-90){w.y=H-90;w.vy=-Math.abs(w.vy)}
        w.dir=w.vx>0?1:-1;
        if(inv<=0&&Math.hypot(w.x-me.x,w.y-me.y)<32){
          lives--;inv=2.2;flash=12;shake=14;beep(180,.25);
          $('#bl').textContent=Math.max(0,lives);
          const a=Math.atan2(me.y-w.y,me.x-w.x);me.x+=Math.cos(a)*60;me.y+=Math.sin(a)*60;
          me.x=Math.max(26,Math.min(W-26,me.x));me.y=Math.max(60,Math.min(H-70,me.y));
          tgt={x:me.x,y:me.y};
          if(lives<=0){end();break}
        }
      }
    }
    for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=90*dt;p.l-=dt*50}
    parts=parts.filter(p=>p.l>0);
    shake=Math.max(0,shake-dt*40);flash=Math.max(0,flash-dt*45);
    draw();
  };
  reset();
  every(16,()=>{const n=Date.now();const dt=Math.min(.05,(n-last)/1000);last=n;step(dt)});
  window.__be={me:()=>me,flowers:()=>flowers,wasps:()=>wasps,nectar:()=>nectar,lives:()=>lives,inv:()=>inv,level:()=>level,over:()=>over,render:draw,reset,off:()=>{loopOn=false},run:()=>{loopOn=true;last=Date.now()},setT:(x,y)=>{tgt={x,y}},step:(n)=>{for(let i=0;i<(n||1);i++)step(1/60)},flower:(x,y,n)=>{const f={x,y,col:'#ff8fb1',col2:'#e91e63',nectar:n===undefined?3:n,alive:true,ph:0,regrow:0};flowers.push(f);return f},waspAt:(x,y,vx,vy)=>{const w={x,y,vx:vx||0,vy:vy||0,dir:1,ph:0};wasps.push(w);return w}};
});
