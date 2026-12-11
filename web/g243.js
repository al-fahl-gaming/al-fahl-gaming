/* ===== المخبز ===== */
add('bakery','المخبز','🥖','ألعاب مهارة','استنى العيش يستوي وطلّعه في الوقت الدهبي — بدري يطلع نيّ وبعد كده بيتحرق',el=>{
  const W=640,H=700,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const SL=3,SX=96,SY=210,SW=448,SH=126,SGAP=22;
  let best=store.get('bkbest',0)||0;
  let score=0,left=60,started=false,over=false,level=1,
      goldAt=2.0,burnAt=3.4,trays=[],spawnT=.4,pops=[],steam=[],
      flash=0,flashCol='#8ef0a0',msg='استنى العيش يستوي وطلّعه',
      clock=Date.now(),loopOn=true,newBest=false,good=0;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>العيش <b class="gold" id="bks" style="font-size:19px">0</b></span>
    <span>الوقت <b id="bkt" style="font-size:19px">60</b></span>
    <span>المرحلة <b class="gold" id="bkl" style="font-size:19px">1</b></span></div>
  <div class="row"><canvas id="bkcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#2a1b12;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="bkh">استنى العيش يستوي وطلّعه</div>`;
  const cv=$('#bkcv',el),g=cv.getContext('2d');
  const upd=()=>{const a=$('#bks',el);if(a)a.textContent=score;
    const b=$('#bkt',el);if(b)b.textContent=Math.max(0,Math.ceil(left));
    const c=$('#bkl',el);if(c)c.textContent=level;
    const d=$('#bkh',el);if(d)d.textContent=over?'خلص الوقت — دوس تاني':msg};

  const slotY=i=>SY+i*(SH+SGAP);
  const reset=()=>{score=0;left=60;started=false;over=false;level=1;goldAt=2.0;burnAt=3.4;
    trays=[];spawnT=.4;pops=[];steam=[];flash=0;newBest=false;good=0;
    msg='استنى العيش يستوي وطلّعه';upd()};

  const spawn=()=>{
    const used=trays.map(t=>t.slot);
    const free=[];for(let i=0;i<SL;i++)if(used.indexOf(i)<0)free.push(i);
    if(!free.length)return;
    const slot=free[Math.floor(Math.random()*free.length)];
    trays.push({slot,t:0,done:false,id:Math.random()});
  };

  const pull=slot=>{
    if(over)return;
    const i=trays.findIndex(t=>t.slot===slot&&!t.done);
    if(i<0)return;
    const tr=trays[i];
    if(!started){started=true}
    if(tr.t>=goldAt&&tr.t<burnAt){
      score++;good++;flash=1;flashCol='#8ef0a0';
      pops.push({x:SX+SW/2,y:slotY(slot)+30,txt:'+1',life:1,col:'#8ef0a0',sz:26});
      msg='تمام! عيش دهبي';
      if(good%5===0){level++;goldAt=Math.max(1.2,goldAt-0.14);burnAt=Math.max(goldAt+0.85,burnAt-0.12)}
      trays.splice(i,1);
    }else if(tr.t<goldAt){
      msg='لسه نيّ — استنى شوية';
      tr.done=true;tr.bad='raw';tr.clear=1.0;
      pops.push({x:SX+SW/2,y:slotY(slot)+30,txt:'نيّ',life:1,col:'#9fb3c8',sz:22});
    }else{
      msg='اتحرق! كان لازم تطلّعه بدري';
      tr.done=true;tr.bad='burnt';tr.clear=1.0;
      pops.push({x:SX+SW/2,y:slotY(slot)+30,txt:'اتحرق',life:1,col:'#e0603a',sz:22});
    }
    upd();
  };

  const step=dt=>{
    if(!loopOn)return;
    if(started&&!over){
      left-=dt;
      if(left<=0){left=0;over=true;
        if(score>best){best=score;store.set('bkbest',best);newBest=true}
        upd()}
    }
    if(!over){
      spawnT-=dt;
      if(spawnT<=0&&trays.length<SL){spawn();spawnT=Math.max(.45,1.25-level*.06)}
    }
    for(const tr of trays){
      if(tr.done)continue;
      tr.t+=dt;
      if(tr.t>=burnAt+1.1){tr.done=true;tr.bad='burnt';tr.clear=1.0}
      if(tr.t>goldAt&&tr.t<burnAt&&Math.random()<dt*14){
        steam.push({x:SX+SW/2+rr(-70,70),y:slotY(tr.slot)+40,vx:rr(-14,14),vy:rr(-70,-30),life:1,r:rr(3,7)});
      }
    }
    // الصواني الفاشلة بتتشال بعد ثانية عشان الرف يفضى
    for(const tr of trays)if(tr.done&&tr.clear>0)tr.clear-=dt;
    trays=trays.filter(t=>!t.done||t.clear>0);
    for(const p of pops){p.y-=44*dt;p.life-=dt*1.15}
    pops=pops.filter(p=>p.life>0);
    for(const s of steam){s.x+=s.vx*dt;s.y+=s.vy*dt;s.life-=dt*.85}
    steam=steam.filter(s=>s.life>0);
    if(flash>0)flash=Math.max(0,flash-dt*2.2);
  };

  const loafCol=t=>{
    const a=[246,226,187],b=[216,152,64],c=[96,52,22];
    let o;
    if(t<=goldAt){const k=Math.max(0,t/goldAt);o=[0,1,2].map(i=>a[i]+(b[i]-a[i])*k)}
    else{const q=Math.min(1,(t-goldAt)/(burnAt-goldAt));o=[0,1,2].map(i=>b[i]+(c[i]-b[i])*q)}
    return 'rgb('+o.map(v=>Math.round(v)).join(',')+')';
  };

  const draw=()=>{
    g.clearRect(0,0,W,H);
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#3a2418');bg.addColorStop(1,'#1d1109');
    g.fillStyle=bg;g.fillRect(0,0,W,H);

    // جسم الفرن
    g.fillStyle='#4b3225';
    g.beginPath();g.roundRect(52,120,W-104,H-250,22);g.fill();
    g.strokeStyle='rgba(255,190,120,.25)';g.lineWidth=3;g.stroke();
    // نار تحت
    const fg=g.createRadialGradient(W/2,H-150,20,W/2,H-150,190);
    fg.addColorStop(0,'rgba(255,170,60,.55)');fg.addColorStop(1,'rgba(255,120,20,0)');
    g.fillStyle=fg;g.fillRect(0,H-320,W,300);

    for(let i=0;i<SL;i++){
      const y=slotY(i);
      // رف
      g.fillStyle='#6b4a33';
      g.beginPath();g.roundRect(SX-14,y+SH-16,SW+28,16,6);g.fill();
      g.fillStyle='rgba(255,220,170,.18)';
      g.beginPath();g.roundRect(SX-14,y+SH-16,SW+28,5,3);g.fill();
      const tr=trays.find(t=>t.slot===i&&!t.done);
      if(!tr)continue;
      const f=tr.t;
      const golden=tr.t>=goldAt&&tr.t<burnAt;
      // صينية
      g.fillStyle='#8d8f99';
      g.beginPath();g.roundRect(SX+30,y+SH-34,SW-60,14,5);g.fill();
      // رغيفين
      for(let k=0;k<2;k++){
        const bx=SX+SW/2+(k?66:-66),by=y+SH-46;
        g.fillStyle=loafCol(f);
        g.beginPath();g.ellipse(bx,by,62,30,0,0,TAU);g.fill();
        g.strokeStyle='rgba(90,50,20,.35)';g.lineWidth=2;g.stroke();
        g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=3;g.lineCap='round';
        g.beginPath();g.moveTo(bx-26,by-6);g.lineTo(bx+18,by-6);g.stroke();
      }
      if(golden){
        g.strokeStyle='rgba(255,209,102,.85)';g.lineWidth=4;
        g.beginPath();g.roundRect(SX+18,y+SH-62,SW-36,72,14);g.stroke();
      }
      // شريط الاستواء
      const bw=SW-120,bx=SX+60,by=y+SH+2;
      g.fillStyle='rgba(0,0,0,.4)';
      g.beginPath();g.roundRect(bx,by,bw,12,6);g.fill();
      g.fillStyle='rgba(255,209,102,.75)';
      g.beginPath();g.roundRect(bx+bw*(goldAt/(burnAt+1.1)),by,bw*((burnAt-goldAt)/(burnAt+1.1)),12,6);g.fill();
      g.fillStyle='#ffffff';
      g.beginPath();g.roundRect(bx,by,Math.min(bw,bw*tr.t/(burnAt+1.1)),12,6);g.fill();
      if(tr.done&&tr.bad==='raw'){
        g.direction='rtl';g.textAlign='center';g.fillStyle='#9fb3c8';g.font='bold 20px system-ui';
        g.fillText('نيّ',SX+SW/2,y+SH-60);
      }
    }

    for(const s of steam){
      g.globalAlpha=Math.max(0,s.life)*.5;g.fillStyle='#ffffff';
      g.beginPath();g.arc(s.x,s.y,s.r,0,TAU);g.fill();g.globalAlpha=1;
    }
    for(const p of pops){
      g.globalAlpha=Math.min(1,p.life);g.fillStyle=p.col;
      g.direction='rtl';g.textAlign='center';g.font='bold '+p.sz+'px system-ui';
      g.fillText(p.txt,p.x,p.y);g.globalAlpha=1;
    }
    if(flash>0){g.fillStyle=flashCol;g.globalAlpha=flash*.12;g.fillRect(0,0,W,H);g.globalAlpha=1}

    if(!started&&!over){
      g.fillStyle='rgba(20,10,6,.66)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 34px system-ui';g.fillText('المخبز',W/2,300);
      g.fillStyle='rgba(255,255,255,.85)';g.font='bold 17px system-ui';
      g.fillText('دوس على الصينية وطلّع العيش',W/2,344);
      g.fillText('لما يبقى دهبي — مش نيّ ولا محروق',W/2,374);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('دوس عشان تبدأ',W/2,440);
    }
    if(over){
      g.fillStyle='rgba(20,10,6,.76)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 46px system-ui';g.fillText(score,W/2,290);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('رغيف دهبي',W/2,330);
      g.fillStyle='#ffffff';g.font='bold 20px system-ui';g.fillText('وصلت مرحلة '+level,W/2,378);
      g.fillStyle=newBest?'#8ef0a0':'rgba(255,255,255,.7)';g.font='bold 18px system-ui';
      g.fillText(newBest?'أحسن نتيجة ليك':'أحسن: '+best,W/2,416);
      g.fillStyle='#ffffff';g.font='bold 22px system-ui';g.fillText('دوس تاني',W/2,476);
    }
  };

  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(over){reset();return}
    const r=cv.getBoundingClientRect();
    const y=(e.clientY-r.top)*H/r.height;
    for(let i=0;i<SL;i++){
      const top=slotY(i)-24,bot=slotY(i)+SH+6;
      if(y>=top&&y<=bot){pull(i);return}
    }
  });

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__bk={score:()=>score,left:()=>left,over:()=>over,level:()=>level,best:()=>best,
    started:()=>started,trays:()=>trays.map(t=>({slot:t.slot,t:t.t,done:!!t.done,bad:t.bad||null})),
    goldAt:()=>goldAt,burnAt:()=>burnAt,pull,reset,render:draw,
    slotY:i=>slotY(i),spawnNow:spawn,
    setTime:v=>{left=v;started=true},
    step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    off:()=>{loopOn=false},on:()=>{loopOn=true;clock=Date.now()}};
});
