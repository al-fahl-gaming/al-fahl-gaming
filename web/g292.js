/* ===== لعبة الركلة الحرة ===== */
add('freekick','الركلة الحرة','⚽','ألعاب أركيد','اسحب لفوق عشان تشوط، ولفّ الكرة بصباعك عشان تعدّي من الحايط والحارس',el=>{
  const W=640,H=520,GOAL_Y=96,POST_L=160,POST_R=480;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const plF=n=>n===0?'ولا هدف':n===1?'هدف واحد':n===2?'هدفين':(n<=10?n+' أهداف':n+' هدف');
  let best=store.get('fkbest',0)||0;
  let shots=0,goals=0,over=false,msg='اسحب من الكرة لفوق وشوط',aim=null,spin=0,pts=[],flash=0,flashTxt='',cardShown=false,cardInfo=null;
  let ball={x:W/2,y:430,vx:0,vy:0,spin:0,moving:false};
  let keeper={x:W/2,tx:W/2,dive:0};
  let wall=[{x:196},{x:238},{x:280}].map(d=>({x:d.x,w:42,h:86,y:238,jump:0}));
  let paused=0;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span style="white-space:nowrap">أهداف <b class="gold" id="fkg" style="font-size:18px">0</b></span>
    <span style="white-space:nowrap">ضربات <b class="gold" id="fks" style="font-size:18px">0/5</b></span>
    <span style="white-space:nowrap">أحسن <b id="fkb" style="font-size:18px">0</b></span></div>
  <div class="row"><canvas id="fkc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#1f7a3d;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div class="row" style="max-width:400px;margin:8px auto 0"><button class="btn alt" id="fkrs" style="width:100%;font-size:18px;padding:13px">🔄 من جديد</button></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="fkh">${msg}</div>`;
  const cv=$('#fkc',el),g=cv.getContext('2d');

  const upd=()=>{
    const a=$('#fkg',el);if(a)a.textContent=goals;
    const b=$('#fks',el);if(b)b.textContent=shots+'/5';
    const c=$('#fkb',el);if(c)c.textContent=best;
    const d=$('#fkh',el);if(d)d.textContent=msg;
    const r=$('#fkrs',el);if(r)r.textContent='🔄 من جديد';
  };

  const showCard=prevBest=>{
    cardShown=true;
    const old=$('#fkCard',el);if(old)old.remove();
    const line=goals?('سجلت '+plF(goals)+' من 5'):'ماسجلتش ولا هدف من 5';
    cardInfo={t:'خلصت الخمس ضربات!',l:line,
      r:(goals>prevBest)?(prevBest?('رقم جديد! كان '+plF(prevBest)):'أول مرة تلعب'):('أفضل نتيجة ليك: '+plF(prevBest)),
      s:line};
    const d=document.createElement('div');
    d.id='fkCard';d.className='panel';
    d.style.cssText='margin:0 0 8px;text-align:center;padding:10px 8px';
    d.innerHTML='<div class="gold" style="font-size:17px;font-weight:700">'+cardInfo.t+'</div>'
      +'<div style="font-size:14px;margin-top:4px">'+cardInfo.l+'</div>'
      +'<div style="font-size:12.5px;color:#bda9ff;margin-top:2px">'+cardInfo.r+'</div>'
      +'<div style="display:flex;gap:8px;margin-top:9px">'
      +'<button class="btn" id="fkNw" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">العب تاني</button>'
      +'<button class="btn alt" id="fkSh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">شارك نتيجتك</button>'
      +'</div>';
    el.insertBefore(d,el.firstChild);
    const nw=$('#fkNw',el);if(nw)nw.onclick=()=>{newGame()};
    const sh=$('#fkSh',el);if(sh)sh.onclick=()=>shareResult('freekick','الركلة الحرة · '+cardInfo.s);
  };
  const resetShot=()=>{
    if(shots>=5||over){
      over=true;
      const prevBest=best;
      if(goals>best){best=goals;store.set('fkbest',best)}
      msg='';
      showCard(prevBest);
      upd();return;
    }
    ball={x:W/2+rr(-30,30),y:430,vx:0,vy:0,spin:0,moving:false};
    keeper={x:W/2+rr(-40,40),tx:W/2,dive:0};
    wall.forEach(d=>{d.jump=0;d.x=d.x0});
    aim=null;spin=0;pts=[];flash=0;
    msg='اسحب من الكرة لفوق وشوط';
    upd();
  };

  const newGame=()=>{
    shots=0;goals=0;over=false;cardShown=false;
    const cd=$('#fkCard',el);if(cd)cd.remove();
    wall=[{x:196},{x:238},{x:280}].map(d=>({x:d.x,x0:d.x,w:42,h:86,y:238,jump:0}));
    resetShot();
  };

  const endShot=(txt,scored)=>{
    ball.moving=false;
    shots++;
    if(scored){goals++;beep(880,.12);setTimeout(()=>beep(1180,.14),100)}
    else beep(220,.16,'sawtooth',.1);
    flash=1;flashTxt=txt;
    msg=txt;
    upd();
    setTimeout(()=>{resetShot()},900);
  };

  const goal=()=>endShot('جووول!',true);
  const miss=t=>endShot(t,false);

  const step=dt=>{
    if(over||!ball.moving)return;
    ball.vy+=GRAV*dt;
    ball.vx+=ball.spin*200*dt;
    ball.vx*=0.996;
    ball.x+=ball.vx*dt;
    ball.y+=ball.vy*dt;
    for(const d of wall){
      if(d.jump>0)d.jump-=dt*3;
      if(ball.y>d.y&&ball.y<d.y+d.h&&Math.abs(ball.x-d.x)<d.w/2+8){miss('الحايط صدّها!');return}
    }
    if(ball.y<GOAL_Y+70&&ball.y>GOAL_Y-12&&Math.abs(ball.x-keeper.x)<30){miss('الحارس صدّها!');return}
    if(ball.y<GOAL_Y){
      if(ball.x>POST_L+8&&ball.x<POST_R-8)goal();
      else miss('برّه المرمى');
      return;
    }
    if(ball.y>H+60||ball.x<-40||ball.x>W+40)miss('برّه الملعب');
  };

  const draw=()=>{
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#2b8f4a');bg.addColorStop(1,'#156332');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    g.fillStyle='rgba(255,255,255,.045)';
    for(let i=0;i<8;i++)if(i%2===0)g.fillRect(0,i*H/8,W,H/16);
    // المرمى
    g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=4;
    g.strokeRect(POST_L,GOAL_Y,POST_R-POST_L,120);
    g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=1.5;
    for(let x=POST_L+18;x<POST_R;x+=18){g.beginPath();g.moveTo(x,GOAL_Y);g.lineTo(x,GOAL_Y+120);g.stroke()}
    for(let y=GOAL_Y+16;y<GOAL_Y+120;y+=16){g.beginPath();g.moveTo(POST_L,y);g.lineTo(POST_R,y);g.stroke()}
    g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=3;
    g.strokeRect(110,GOAL_Y-26,420,190);
    g.beginPath();g.arc(W/2,GOAL_Y+164,120,0.18,Math.PI-0.18);g.stroke();
    g.strokeStyle='#fff';g.lineWidth=6;
    g.beginPath();g.moveTo(POST_L,GOAL_Y);g.lineTo(POST_L,GOAL_Y+120);g.moveTo(POST_R,GOAL_Y);g.lineTo(POST_R,GOAL_Y+120);g.moveTo(POST_L,GOAL_Y);g.lineTo(POST_R,GOAL_Y);g.stroke();
    // الحارس
    const kx=keeper.x,ky=GOAL_Y+52;
    g.fillStyle='#ffd54a';g.beginPath();g.roundRect?g.roundRect(kx-28,ky-6,56,44,8):g.rect(kx-28,ky-6,56,44);g.fill();
    g.fillStyle='#f0b98c';g.beginPath();g.arc(kx,ky-18,13,0,7);g.fill();
    g.fillStyle='#ffd54a';
    g.beginPath();g.roundRect?g.roundRect(kx-52,ky-2,20,12,6):g.rect(kx-52,ky-2,20,12);g.fill();
    g.beginPath();g.roundRect?g.roundRect(kx+32,ky-2,20,12,6):g.rect(kx+32,ky-2,20,12);g.fill();
    g.fillStyle='#e8a97a';g.beginPath();g.arc(kx-46,ky+10,6,0,7);g.fill();g.beginPath();g.arc(kx+46,ky+10,6,0,7);g.fill();
    // الحايط
    for(const d of wall){
      const y=d.y-(d.jump>0?Math.sin(d.jump*Math.PI)*46:0);
      g.fillStyle='#1b3f8f';g.beginPath();g.roundRect?g.roundRect(d.x-d.w/2,y,d.w,d.h,7):g.rect(d.x-d.w/2,y,d.w,d.h);g.fill();
      g.fillStyle='#f0b98c';g.beginPath();g.arc(d.x,y-10,11,0,7);g.fill();
    }
    // خط التصويب
    if(aim&&!ball.moving){
      const dx=aim.x-ball.x,dy=aim.y-ball.y;
      if(dy<-30){
        const T=flight(dx,dy),vx=dx/T,vy=(dy-0.5*GRAV*T*T)/T;
        g.save();g.fillStyle='rgba(255,255,255,.75)';
        for(let i=1;i<=12;i++){
          const t=T*i/12,x=ball.x+vx*t,y=ball.y+vy*t+0.5*GRAV*t*t;
          if(y<0)break;
          g.beginPath();g.arc(x,y,Math.max(1.6,4.2-i*0.2),0,7);g.fill();
        }
        g.restore();
      }
      g.fillStyle='rgba(255,213,74,.95)';
      g.beginPath();g.arc(aim.x,aim.y,7,0,7);g.fill();
    }
    // الكرة
    const r=15;
    g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(ball.x+3,ball.y+6,r,r*.7,0,0,7);g.fill();
    const bg2=g.createRadialGradient(ball.x-5,ball.y-6,3,ball.x,ball.y,r);
    bg2.addColorStop(0,'#ffffff');bg2.addColorStop(1,'#cfd8dd');
    g.fillStyle=bg2;g.beginPath();g.arc(ball.x,ball.y,r,0,7);g.fill();
    g.fillStyle='#2b3a44';
    g.beginPath();g.arc(ball.x,ball.y,5,0,7);g.fill();
    for(let i=0;i<5;i++){const a=i/5*6.283;g.beginPath();g.arc(ball.x+Math.cos(a)*10,ball.y+Math.sin(a)*10,2.6,0,7);g.fill()}
    if(flash>0){
      g.save();g.globalAlpha=Math.min(1,flash);
      g.fillStyle=flashTxt.indexOf('جووول')===0?'#ffd54a':'#ff7a7a';
      g.font='bold 54px sans-serif';g.textAlign='center';
      g.fillText(flashTxt.indexOf('جووول')===0?'GOAL':'MISS',W/2,H/2);
      g.restore();
    }
  };

  const ptOf=e=>{const r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};

  const GRAV=250;
  const flight=(dx,dy)=>{const d=Math.hypot(dx,dy)||1;return Math.max(0.34,Math.min(0.95,d/860))};
  const kick=()=>{
    if(over||ball.moving||!aim)return;
    let dx=aim.x-ball.x,dy=aim.y-ball.y;
    if(dy>-30){msg='اسحب لفوق عشان تشوط';upd();return}
    const T=flight(dx,dy);
    ball.vx=dx/T;
    ball.vy=(dy-0.5*GRAV*T*T)/T;
    ball.spin=spin;
    ball.moving=true;
    wall.forEach(d=>{d.jump=1});
    keeper.tx=Math.max(POST_L+52,Math.min(POST_R-52,ball.x+rr(-120,120)+ball.vx*0.10));
    msg='شوووط!';
    beep(520,.06,'square',.09);
    upd();
  };

  cv.addEventListener('pointerdown',e=>{
    if(over||ball.moving)return;
    e.preventDefault();
    aim=ptOf(e);pts=[aim];spin=0;
    try{cv.setPointerCapture(e.pointerId)}catch(x){}
  });
  cv.addEventListener('pointermove',e=>{
    if(!aim||ball.moving)return;
    const p=ptOf(e);
    if(pts.length){const q=pts[pts.length-1];spin=Math.max(-1.2,Math.min(1.2,spin*0.7+(p.x-q.x)*0.06))}
    pts.push(p);if(pts.length>12)pts.shift();
    aim=p;
  });
  cv.addEventListener('pointerup',e=>{if(aim&&!ball.moving){e.preventDefault();kick()}});
  cv.addEventListener('pointercancel',()=>{aim=null});

  $('#fkrs',el).onclick=()=>newGame();

  every(40,()=>{
    if(!over&&!ball.moving&&keeper){
      keeper.x+=Math.max(-160,Math.min(160,keeper.tx-keeper.x))*0.05;
    }
    if(!over&&ball.moving){
      keeper.x+=Math.max(-70,Math.min(70,keeper.tx-keeper.x))*0.02;
      if(keeper.x<POST_L+44)keeper.x=POST_L+44;
      if(keeper.x>POST_R-44)keeper.x=POST_R-44;
    }
    if(!over){step(.02);step(.02)}
    if(flash>0)flash=Math.max(0,flash-.03);
    draw();
  });

  el.__fk={st:()=>({shots,goals,over,msg,ball:{x:ball.x,y:ball.y,vx:ball.vx,vy:ball.vy,moving:ball.moving},keeper:{x:keeper.x},best}),
    aimAt:(x,y)=>{aim={x,y}},shoot:()=>kick(),setSpin:v=>{spin=v},
    step:n=>{for(let i=0;i<(n||1);i++)step(.02)},
    reset:()=>newGame(),setBall:(x,y)=>{ball.x=x;ball.y=y},next:()=>resetShot(),keeper:()=>keeper.x,draw:()=>draw()};

  window.__fk=el.__fk;
  window.__fk.card=()=>cardShown?((document.getElementById('fkCard')||{}).textContent||''):'';
  window.__fk.finish=()=>{shots=5;over=false;resetShot()};
  newGame();
});
