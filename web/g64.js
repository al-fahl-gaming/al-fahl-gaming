/* ===== كنز الرادار ===== */
add('radar','دوّر على الكنز','🏴‍☠️','ألعاب ذكاء','استخدم تلميحات السخونة والبرودة وادفن الكنز',el=>{
  const N=8,MAX=10;
  const dropCard=()=>{const c=$('#rdEnd',el);if(c)c.remove()};
  const start=()=>{
    const tx=Math.floor(Math.random()*N),ty=Math.floor(Math.random()*N);
    let tries=0,over=false,ang=0,won=false;
    const seen={};
    const bestPrev=+(store.get('rdbest',0)||0);
    const hint=d=>d===0?{col:'#ffd54a',txt:'لقيته!'}:d<=1?{col:'#ff5252',txt:'سخن قوي، قريب جدًا'}:d<=2?{col:'#ff9800',txt:'سخن'}:d<=4?{col:'#ffd54a',txt:'دافي'}:d<=6?{col:'#4fc3f7',txt:'بارد'}:{col:'#1e88e5',txt:'ساقع جدًا'};
    const SZ=330,PAD=6,CELL=(SZ-PAD*2)/N;
    el.innerHTML=`<div class="panel row" style="justify-content:space-around"><span>محاولات باقية <b class="gold big" id="rt">${MAX}</b></span><span>أقل محاولات <b class="gold" id="rbest">${bestPrev||'—'}</b></span><span id="rh" class="muted">دوس على الرادار</span></div><div style="display:flex;justify-content:center"><canvas id="rdcv" width="${SZ}" height="${SZ}" style="width:100%;max-width:${SZ}px;height:auto;display:block;border-radius:50%;box-shadow:0 10px 26px #00000077;touch-action:manipulation"></canvas></div><div id="rdw" style="margin-top:8px"></div><p class="muted" style="text-align:center;margin:6px 0 0">الكنز مستخبي في مربع واحد. كل دوسة بتقولك قد إيه إنت قريب. عندك ${MAX} محاولات.</p>`;
    const cv=$('#rdcv'),c2=cv.getContext('2d');
    const cx=SZ/2,cy=SZ/2;
    const cellCenter=(x,y)=>[PAD+x*CELL+CELL/2,PAD+y*CELL+CELL/2];
    const paint=()=>{
      c2.clearRect(0,0,SZ,SZ);
      c2.save();c2.beginPath();c2.arc(cx,cy,SZ/2-1,0,7);c2.clip();
      const bg=c2.createRadialGradient(cx,cy,10,cx,cy,SZ/2);
      bg.addColorStop(0,'#0d3b2e');bg.addColorStop(.7,'#07231b');bg.addColorStop(1,'#04140f');
      c2.fillStyle=bg;c2.fillRect(0,0,SZ,SZ);
      c2.strokeStyle='rgba(80,220,150,.13)';c2.lineWidth=1;
      for(let i=1;i<=N;i++){c2.beginPath();c2.moveTo(PAD+i*CELL,PAD);c2.lineTo(PAD+i*CELL,PAD+N*CELL);c2.stroke();
        c2.beginPath();c2.moveTo(PAD,PAD+i*CELL);c2.lineTo(PAD+N*CELL,PAD+i*CELL);c2.stroke()}
      c2.strokeStyle='rgba(80,220,150,.22)';
      [0.32,0.56,0.8,1].forEach(k=>{c2.beginPath();c2.arc(cx,cy,(SZ/2-4)*k,0,7);c2.stroke()});
      c2.strokeStyle='rgba(80,220,150,.16)';c2.beginPath();c2.moveTo(cx-150,cy);c2.lineTo(cx+150,cy);c2.moveTo(cx,cy-150);c2.lineTo(cx,cy+150);c2.stroke();
      for(let k=0;k<9;k++){
        const a=ang-k*0.075;
        c2.strokeStyle='rgba(90,255,170,'+(0.30-k*0.032).toFixed(3)+')';c2.lineWidth=k?2:2.6;
        c2.beginPath();c2.moveTo(cx,cy);c2.lineTo(cx+Math.cos(a)*SZ,cy+Math.sin(a)*SZ);c2.stroke();
      }
      for(const key in seen){
        const g2=seen[key];const[px,py]=cellCenter(g2.x,g2.y);const h=hint(g2.d);
        const gl=c2.createRadialGradient(px,py,1,px,py,CELL*0.55);
        gl.addColorStop(0,h.col);gl.addColorStop(1,'rgba(0,0,0,0)');
        c2.fillStyle=gl;c2.beginPath();c2.arc(px,py,CELL*0.55,0,7);c2.fill();
        c2.fillStyle=h.col;c2.beginPath();c2.arc(px,py,CELL*0.16,0,7);c2.fill();
        c2.strokeStyle=h.col;c2.lineWidth=1.6;c2.beginPath();c2.arc(px,py,CELL*0.3,0,7);c2.stroke();
      }
      if(over){
        const[px,py]=cellCenter(tx,ty);
        c2.save();c2.translate(px,py);c2.rotate(Math.PI/4);
        c2.fillStyle='#ffd54a';c2.fillRect(-CELL*0.2,-CELL*0.2,CELL*0.4,CELL*0.4);
        c2.strokeStyle='#fff6cc';c2.lineWidth=2;c2.strokeRect(-CELL*0.2,-CELL*0.2,CELL*0.4,CELL*0.4);
        c2.restore();
      }
      c2.restore();
      c2.strokeStyle='rgba(90,255,170,.5)';c2.lineWidth=3;c2.beginPath();c2.arc(cx,cy,SZ/2-2,0,7);c2.stroke();
      c2.fillStyle='rgba(90,255,170,.8)';c2.beginPath();c2.arc(cx,cy,2.4,0,7);c2.fill();
    };
    const showCard=()=>{
      dropCard();
      const bestNow=+(store.get('rdbest',0)||0);
      let tail,head,line;
      if(won){
        head='🏆 لقيت الكنز';
        line='لقيت الكنز في <b class="gold">'+tries+'</b> '+(tries===1?'محاولة':'محاولات');
        const isNew=!bestPrev||tries<bestPrev;
        tail=isNew?'🏆 أفضل رقم جديد':'لسه مش أحسن من '+bestPrev;
      }else{
        head='خلصت المحاولات';
        line='الكنز كان في مربع تاني — جرّب تاني';
        tail=bestPrev?('أفضل رقم عندك '+bestPrev):'لسه مفيش رقم — حاول تكمّل';
      }
      el.insertAdjacentHTML('afterbegin',`<div class="panel pop" id="rdEnd" style="text-align:center;padding:12px;margin:0 0 8px">
        <div class="big ${won?'good':'bad'}">${head}</div>
        <div class="muted" style="font-size:14px;margin-top:4px">${line}</div>
        <div class="muted" style="font-size:12.5px;margin-top:2px">أقل محاولات وصلتلها <b class="gold">${bestNow||'—'}</b></div>
        <p class="muted" style="margin:6px 0 8px">${tail}</p>
        <div class="row" style="gap:8px;justify-content:center"><button class="btn" id="rdA">العب تاني</button><button class="btn" id="rdSh">شارك نتيجتك</button></div></div>`);
      const a=$('#rdA',el);if(a)a.onclick=()=>start();
      const sh=$('#rdSh',el);if(sh)sh.onclick=()=>shareResult('radar',won?('لقيت الكنز في '+tries+' محاولة في «دوّر على الكنز» على الفحل جيمنج'):'جرّبت أدوّر على الكنز في «دوّر على الكنز» على الفحل جيمنج');
    };
    const tap=(x,y)=>{
      if(over||seen[x+','+y])return false;
      tries++;
      const d=Math.max(Math.abs(x-tx),Math.abs(y-ty));
      seen[x+','+y]={x,y,d};
      const h=hint(d);
      const rt=$('#rt');if(rt)rt.textContent=MAX-tries;
      const rh=$('#rh');if(rh)rh.textContent=h.txt;
      beep(d===0?900:300+(8-d)*60,.05);
      const w=$('#rdw');
      if(d===0){
        over=true;won=true;
        if(!bestPrev||tries<bestPrev){store.set('rdbest',tries)}
        const rb=$('#rbest');if(rb)rb.textContent=(+store.get('rdbest',0)||tries);
        if(w)w.innerHTML='';
        beep(900,.25);
        paint();showCard();return true;
      }
      if(tries>=MAX){
        over=true;won=false;
        if(w)w.innerHTML='';
        paint();showCard();return true;
      }
      paint();return true;
    };
    cv.addEventListener('click',e=>{
      const q=cv.getBoundingClientRect(),sc=SZ/q.width;
      const x=(e.clientX-q.left)*sc,y=(e.clientY-q.top)*sc;
      const gx=Math.floor((x-PAD)/CELL),gy=Math.floor((y-PAD)/CELL);
      if(gx<0||gy<0||gx>=N||gy>=N)return;tap(gx,gy);
    });
    every(60,()=>{ang+=0.075;paint()});
    window.__rd=()=>({tx,ty,tries:()=>tries,over:()=>over,tap,canvas:()=>cv.width,cell:(x,y)=>cellCenter(x,y),angle:()=>ang,seen:()=>Object.keys(seen).length});
    window.__rdx={
      st:()=>({tx,ty,tries,over,won,seen:Object.keys(seen).length,best:+(store.get('rdbest',0)||0),
        card:!!$('#rdEnd',el),share:!!$('#rdSh',el),hintTxt:($('#rh',el)||{textContent:''}).textContent,
        leftTxt:($('#rt',el)||{textContent:''}).textContent,bestTxt:($('#rbest',el)||{textContent:''}).textContent}),
      tap:(x,y)=>tap(x,y),
      reset:()=>start(),
      dismiss:dropCard,
      cardText:()=>{const c=$('#rdEnd',el);return c?c.textContent:''}
    };
    paint();
  };
  start();
});
