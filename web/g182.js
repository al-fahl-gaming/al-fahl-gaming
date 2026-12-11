/* ===== بوابات الألوان ===== */
add('colorgate','بوابات الألوان','🔴','ألعاب أركيد','دوس عشان الكورة تنط وتعدّي من الحلقات الدوارة — بس من الجزء اللي نفس لون الكورة',el=>{
  const ok=alive();
  const W=640,H=800,BX=320,BR=15,TH=26;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const COL=['#ff3d71','#ffd23a','#2ee6a6','#3aa0ff'];
  const plH=n=>n===0?'ولا حاجز':n===1?'حاجز واحد':n===2?'حاجزين':(n<=10?n+' حواجز':n+' حاجز');
  const plS=n=>n===0?'ولا نجمة':n===1?'نجمة واحدة':n===2?'نجمتين':(n<=10?n+' نجمات':n+' نجمة');
  let obs=[],sw=[],st=[],starN=0,by=640,vy=0,cam=0,col=0,over=false,started=false,score=0,fx=[],trail=[],n0=0,deadT=0,cardShown=false,cardInfo=null;
  let best=store.get('cgbest',0)||0;
  el.innerHTML=`<div class="panel row" style="justify-content:space-between;gap:4px"><span style="white-space:nowrap">نتيجة <b class="gold" id="ks" style="font-size:19px">0</b></span><span style="white-space:nowrap">نجوم <b id="kg" style="font-size:17px">0</b></span><span style="white-space:nowrap">أحسن <b class="gold" id="kb" style="font-size:17px">${best||0}</b></span></div><canvas id="kc" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas><div class="panel" id="km" style="text-align:center;font-size:14px;margin-top:8px">دوس عشان الكورة تنط، وعدّي من اللون اللي زيها</div><div id="kend" style="display:none"></div>`;
  const cv=$('#kc'),g=cv.getContext('2d');
  const hud=()=>{const a=$('#ks');if(a)a.textContent=score;const b=$('#kb');if(b)b.textContent=best||0;const c=$('#kg');if(c)c.textContent=starN};
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;
  (()=>{
    const b=bg.getContext('2d');
    const gr=b.createLinearGradient(0,0,0,H);
    gr.addColorStop(0,'#0c0a24');gr.addColorStop(1,'#1c1650');
    b.fillStyle=gr;b.fillRect(0,0,W,H);
    for(let i=0;i<60;i++){
      b.fillStyle='rgba(255,255,255,'+(0.15+((i*37)%50)/100).toFixed(2)+')';
      b.beginPath();b.arc((i*113)%W,(i*71)%H,0.8+(i%3)*0.6,0,7);b.fill();
    }
  })();
  const gen=()=>{
    while(obs.length<4||obs[obs.length-1].y>cam-200){
      const k=n0++;
      const y=(k===0?420:obs[obs.length-1].y-360);
      const ring=k%3!==2;
      const sp=Math.min(0.045,0.022+k*0.0012);
      obs.push({t:ring?'ring':'bar',y,rot:rr(6.28),sp:(k%2?1:-1)*sp,off:0,R:ring?Math.max(88,118-k*1.5):0,done:false,k});
      if(k>0)sw.push({y:y+180,used:false});
      if(ring)st.push({y,got:false});
    }
  };
  const sy=y=>y-cam;
  const arcSeg=(cx,cy,R,a0,a1,c)=>{
    g.strokeStyle=c;g.lineWidth=TH;g.lineCap='butt';
    g.beginPath();g.arc(cx,cy,R,a0,a1);g.stroke();
  };
  const paint=()=>{
    g.drawImage(bg,0,0);
    g.fillStyle='rgba(255,255,255,.55)';g.font='bold 64px system-ui';g.textAlign='center';g.fillText(String(score),W/2,100);
    for(const s of sw){
      const y=sy(s.y);if(s.used||y<-40||y>H+40)continue;
      for(let i=0;i<4;i++){
        g.fillStyle=COL[i];g.beginPath();g.moveTo(BX,y);g.arc(BX,y,19,i*1.5708-1.5708,i*1.5708);g.closePath();g.fill();
      }
      g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=3;g.beginPath();g.arc(BX,y,19,0,7);g.stroke();
    }
    for(const m of st){
      const y=sy(m.y);if(m.got||y<-30||y>H+30)continue;
      g.save();g.translate(BX,y);g.shadowColor='#ffd23a';g.shadowBlur=14;g.fillStyle='#ffd23a';g.beginPath();
      for(let i=0;i<10;i++){const r=i%2?7:16,a=-1.5708+i*0.6283;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}
      g.closePath();g.fill();g.restore();
    }
    for(const o of obs){
      const y=sy(o.y);if(y<-160||y>H+160)continue;
      if(o.t==='ring'){
        g.save();g.shadowColor='rgba(255,255,255,.25)';g.shadowBlur=14;
        for(let i=0;i<4;i++)arcSeg(BX,y,o.R,o.rot+i*1.5708,o.rot+(i+1)*1.5708+0.012,COL[i]);
        g.restore();
        g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2;
        g.beginPath();g.arc(BX,y,o.R+TH/2-1,0,7);g.stroke();
        g.beginPath();g.arc(BX,y,o.R-TH/2+1,0,7);g.stroke();
      }else{
        for(let i=-1;i<6;i++){
          const x=((i*160+o.off)%960+960)%960-160;
          g.fillStyle=COL[((i%4)+4)%4];
          g.fillRect(x,y-TH/2,161,TH);
        }
        g.fillStyle='rgba(255,255,255,.28)';g.fillRect(0,y-TH/2,W,4);
      }
    }
    for(let i=0;i<trail.length;i++){
      const t=trail[i];g.globalAlpha=(i+1)/trail.length*0.4;
      g.fillStyle=COL[col];g.beginPath();g.arc(BX,sy(t),BR*(0.35+0.5*(i+1)/trail.length),0,7);g.fill();
    }
    g.globalAlpha=1;
    const by2=sy(by);
    if(!over){
      const bgd=g.createRadialGradient(BX-5,by2-6,2,BX,by2,BR*1.2);
      bgd.addColorStop(0,'#fff');bgd.addColorStop(.3,COL[col]);bgd.addColorStop(1,COL[col]);
      g.save();g.shadowColor=COL[col];g.shadowBlur=18;
      g.fillStyle=bgd;g.beginPath();g.arc(BX,by2,BR,0,7);g.fill();g.restore();
    }
    for(const p of fx){
      g.globalAlpha=Math.min(1,p.t/12);g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,4,0,7);g.fill();
    }
    g.globalAlpha=1;
    if(!started&&!over){
      g.fillStyle='rgba(8,5,35,.5)';g.fillRect(0,520,W,70);
      g.fillStyle='#fff';g.font='bold 28px system-ui';g.fillText('دوس عشان تبدأ',W/2,566);
    }
  };
  const burst=()=>{
    for(let i=0;i<26;i++)fx.push({x:BX,y:sy(by),vx:rr(-7,7),vy:rr(-8,3),t:rr(20,34),c:COL[i%4]});
  };
  const showCard=prevBest=>{
    if(cardShown)return;
    cardShown=true;
    const old=$('#cgCard',el);if(old)old.remove();
    const line='عدّيت '+plH(score)+' وجمعت '+plS(starN);
    cardInfo={t:'اتخبطت في لون غلط',l:line,
      r:(score>prevBest)?(prevBest?('رقم جديد! كان '+plH(prevBest)):'أول مرة تلعب'):('أفضل نتيجة ليك: '+plH(prevBest)),
      s:line};
    const d=document.createElement('div');
    d.id='cgCard';d.className='panel';
    d.style.cssText='margin:0 0 8px;text-align:center;padding:10px 8px';
    d.innerHTML='<div class="gold" style="font-size:17px;font-weight:700">'+cardInfo.t+'</div>'
      +'<div style="font-size:14px;margin-top:4px">'+cardInfo.l+'</div>'
      +'<div style="font-size:12.5px;color:#bda9ff;margin-top:2px">'+cardInfo.r+'</div>'
      +'<div style="display:flex;gap:8px;margin-top:9px">'
      +'<button class="btn" id="cgNw" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">العب تاني</button>'
      +'<button class="btn alt" id="cgSh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">شارك نتيجتك</button>'
      +'</div>';
    el.insertBefore(d,el.firstChild);
    const nw=$('#cgNw',el);if(nw)nw.onclick=()=>{openGame('colorgate')};
    const sh=$('#cgSh',el);if(sh)sh.onclick=()=>shareResult('colorgate','بوابات الألوان · '+cardInfo.s);
  };
  const finish=()=>{
    over=true;
    const prevBest=best;
    if(score>best){best=score;store.set('cgbest',best)}
    hud();
    const m=$('#km');if(m)m.style.display='none';
    const p=$('#kend');if(p)p.style.display='none';
    showCard(prevBest);
  };
  let dbgDie=null;const die=()=>{if(deadT)return;dbgDie={by,cam,col,vy,obs:obs.map(o=>[o.t,Math.round(o.y),o.done])};burst();deadT=1;beep(200,.3);buzz(60)};
  const hitCol=o=>{
    if(o.t==='ring'){
      const d=Math.hypot(0,by-o.y);
      if(Math.abs(d-o.R)>=TH/2+BR-3)return 0;
      const a=Math.atan2(by-o.y,0);
      const rel=((a-o.rot)%6.283185+6.283185)%6.283185;
      const i=Math.floor(rel/1.5708)%4;
      return i===col?0:1;
    }
    if(Math.abs(by-o.y)>=TH/2+BR-3)return 0;
    const x=(((BX-o.off)%640)+640)%640;
    const i=Math.floor(x/160)%4;
    return i===col?0:1;
  };
  const needCol=o=>{
    if(o.t==='ring'){const rel=((Math.atan2(by-o.y,0)-o.rot-o.sp)%6.283185+6.283185)%6.283185;return Math.floor(rel/1.5708)%4}
    return Math.floor((((BX-o.off-o.sp*220)%640)+640)%640/160)%4;
  };
  const step=()=>{
    fx=fx.filter(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=0.4;p.t--;return p.t>0});
    if(over)return;
    if(deadT){deadT++;if(deadT>34)finish();return}
    if(!started)return;
    vy+=0.46;if(vy>12)vy=12;
    by+=vy;
    trail.push(by);if(trail.length>8)trail.shift();
    if(by-cam<H*0.42)cam=by-H*0.42;
    for(const o of obs){
      if(o.t==='ring')o.rot+=o.sp;else o.off+=o.sp*220;
      if(!deadT&&hitCol(o)){die();break}
      if(!o.done&&by<o.y-(o.t==='ring'?o.R+TH/2+BR:TH/2+BR)){o.done=true;score++;hud();beep(760,.05)}
    }
    for(const s of sw){
      if(!s.used&&Math.abs(by-s.y)<BR+19){
        s.used=true;let c=col;while(c===col)c=Math.floor(Math.random()*4);col=c;beep(980,.06);
        for(let i=0;i<10;i++)fx.push({x:BX,y:sy(s.y),vx:rr(-5,5),vy:rr(-5,2),t:18,c:COL[i%4]});
      }
    }
    for(const m of st){
      if(!m.got&&Math.abs(by-m.y)<BR+14){m.got=true;starN++;hud();beep(1200,.07);for(let i=0;i<10;i++)fx.push({x:BX,y:sy(m.y),vx:rr(-5,5),vy:rr(-6,1),t:18,c:'#ffd23a'})}
    }
    if(by>cam+H+30)die();
    while(obs.length>5&&obs[0].y>cam+H+400)obs.shift();
    while(st.length>5&&st[0].y>cam+H+400)st.shift();
    while(sw.length>5&&sw[0].y>cam+H+400)sw.shift();
    gen();
  };
  const tap=()=>{
    if(over||deadT)return;
    if(!started){started=true;const m=$('#km');if(m)m.textContent='كمّل دوس عشان تفضل طايرة'}
    vy=-9.2;beep(520,.03);
  };
  cv.addEventListener('pointerdown',e=>{tap();if(e&&e.preventDefault)e.preventDefault()});
  let loopOn=true;
  window.__cg=()=>({score:()=>score,over:()=>over,started:()=>started,best:()=>best,col:()=>col,by:()=>by,cam:()=>cam,dead:()=>deadT,stars:()=>starN,st:()=>st,dbg:()=>dbgDie,
    card:()=>cardShown?((document.getElementById('cgCard')||{}).textContent||''):'',
    die:()=>{die();return true},
    obs:()=>obs,tap:()=>tap(),step:n=>{for(let i=0;i<n;i++)step();paint()},
    setCol:c=>{col=c},setBy:(y,v)=>{by=y;vy=v||0;if(by-cam<H*0.42)cam=by-H*0.42},
    pilot:n=>{for(let i=0;i<n&&!over&&!deadT;i++){
      if(started&&vy>1.5&&by-cam>H*0.3)tap();
      const o=obs.find(q=>!q.done);if(o&&Math.abs(by-o.y)<260)col=needCol(o);
      step()}paint()},
    render:()=>paint(),off:()=>{loopOn=false}});
  const init=()=>{
    obs=[];sw=[];st=[];starN=0;by=640;vy=0;cam=0;col=Math.floor(Math.random()*4);over=false;started=false;score=0;fx=[];trail=[];n0=0;deadT=0;
    gen();hud();paint();
    every(16,()=>{if(!loopOn)return;step();paint()});
  };
  init();
});
