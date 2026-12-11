/* ===== لعبة معركة المدفعية ===== */
add('artillery','معركة المدفعية','💥','ألعاب أركيد','مدفعيتك على الشمال ومدفعية الخصم على اليمين والريح بتأثر على القذيفة. اسحب لورا وسبها عشان تضرب، وكل ضربة قريبة بتنقص دم الخصم وتعمل حفرة في الأرض',el=>{
  const W=640,H=420;
  const GRAV=760,RAD=36,MUZ0=240,MUZD=460;
  let terr=[],wind=0,turn='p',php=100,bhp=100,over=false,won=false,msg='',drag=null,shell=null,boom=[],trail=[];
  let aim=-Math.PI/4,pow=0.6;
  let wins=store.get('artbest',0)||0;

  const groundY=x=>terr[Math.max(0,Math.min(W-1,Math.round(x)))];

  const genTerr=()=>{
    terr=[];
    const a=Math.random()*Math.PI*2,b=Math.random()*Math.PI*2;
    for(let x=0;x<W;x++){
      const t=x/W;
      let y=300
        +Math.sin(t*Math.PI*1.6+a)*34
        +Math.sin(t*Math.PI*3.1+b)*16
        +Math.sin(t*Math.PI*0.7+a*0.5)*18;
      terr.push(Math.max(210,Math.min(360,y)));
    }
  };

  const pTank=()=>({x:64,y:groundY(64)-16});
  const bTank=()=>({x:W-64,y:groundY(W-64)-16});

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
    <span style="white-space:nowrap">دمك <b class="gold" id="arp" style="font-size:18px">100</b></span>
    <span style="white-space:nowrap">الخصم <b id="arb" style="font-size:18px">100</b></span>
    <span style="white-space:nowrap">انتصارات <b id="arw" style="font-size:18px">0</b></span></div>
  <div class="row"><canvas id="arc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#101a2e;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div id="arCtl" dir="ltr" style="max-width:400px;margin:8px auto 0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px">
    <button class="btn alt" id="arAD" style="font-size:15px;padding:12px 0;touch-action:none" aria-label="نزّل الزاوية">▼</button>
    <button class="btn alt" id="arAU" style="font-size:15px;padding:12px 0;touch-action:none" aria-label="علّي الزاوية">▲</button>
    <button class="btn alt" id="arPD" style="font-size:15px;padding:12px 0;touch-action:none" aria-label="قلل القوة">−</button>
    <button class="btn alt" id="arPU" style="font-size:15px;padding:12px 0;touch-action:none" aria-label="زود القوة">+</button>
    <button class="btn" id="arF" style="font-size:15px;padding:12px 0;background:linear-gradient(#ffd86b,#f0a72c);color:#241640;font-weight:900">اضرب</button>
  </div>
  <div style="max-width:400px;margin:6px auto 0;display:flex;justify-content:space-between;font-size:13px;opacity:.9">
    <span>الزاوية <b class="gold" id="arAng">45°</b></span><span>القوة <b class="gold" id="arPow">60%</b></span><span>الريح <b id="arWnd">0</b></span>
  </div>
  <div class="row" style="max-width:400px;margin:8px auto 0"><button class="btn alt" id="arr" style="width:100%;font-size:18px;padding:13px">من جديد</button></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="arm"></div>`;
  const cv=$('#arc',el),g=cv.getContext('2d');

  const deg=()=>Math.round(-aim*180/Math.PI);
  const upd=()=>{
    const a=$('#arp',el);if(a)a.textContent=Math.max(0,Math.round(php));
    const b=$('#arb',el);if(b)b.textContent=Math.max(0,Math.round(bhp));
    const c=$('#arw',el);if(c)c.textContent=wins;
    const d=$('#arm',el);if(d)d.textContent=msg;
    const e=$('#arAng',el);if(e)e.textContent=Math.max(0,Math.min(90,deg()))+'°';
    const f=$('#arPow',el);if(f)f.textContent=Math.round(pow*100)+'%';
    const h=$('#arWnd',el);if(h)h.textContent=(wind>0?'→ ':wind<0?'← ':'')+Math.abs(Math.round(wind));
  };

  const tank=(t,col)=>{
    const x=t.x,y=t.y;
    g.save();
    g.fillStyle='#0c0a14';
    g.beginPath();if(g.roundRect)g.roundRect(x-26,y-2,52,16,5);else g.rect(x-26,y-2,52,16);g.fill();
    g.fillStyle=col[0];
    g.beginPath();if(g.roundRect)g.roundRect(x-24,y-14,48,16,6);else g.rect(x-24,y-14,48,16);g.fill();
    g.fillStyle=col[1];
    g.beginPath();if(g.roundRect)g.roundRect(x-10,y-24,22,12,5);else g.rect(x-10,y-24,22,12);g.fill();
    g.fillStyle='#0c0a14';
    g.beginPath();g.arc(x-14,y+12,7,0,7);g.fill();
    g.beginPath();g.arc(x+14,y+12,7,0,7);g.fill();
    g.restore();
  };

  const barrel=(t,ang,col)=>{
    g.save();g.translate(t.x,t.y-18);g.rotate(ang);
    g.strokeStyle=col;g.lineWidth=7;g.lineCap='round';
    g.beginPath();g.moveTo(0,0);g.lineTo(30,0);g.stroke();
    g.restore();
  };

  const draw=()=>{
    const sky=g.createLinearGradient(0,0,0,H);
    sky.addColorStop(0,'#12203a');sky.addColorStop(.55,'#263a5c');sky.addColorStop(1,'#4a3b62');
    g.fillStyle=sky;g.fillRect(0,0,W,H);
    g.fillStyle='rgba(255,214,120,.85)';
    g.beginPath();g.arc(520,70,26,0,7);g.fill();
    // wind arrow
    g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=3;
    const wlen=Math.min(70,Math.abs(wind)*1.6);
    if(wlen>4){
      const dir=wind>0?1:-1;
      g.beginPath();g.moveTo(320-dir*wlen,44);g.lineTo(320+dir*wlen,44);g.stroke();
      g.beginPath();g.moveTo(320+dir*wlen,44);g.lineTo(320+dir*(wlen-10),38);g.moveTo(320+dir*wlen,44);g.lineTo(320+dir*(wlen-10),50);g.stroke();
    }
    g.fillStyle='rgba(255,255,255,.45)';g.font='bold 14px sans-serif';g.textAlign='center';g.direction='rtl';
    g.fillText('الريح',320,26);
    // terrain
    g.beginPath();g.moveTo(0,H);
    for(let x=0;x<W;x+=2)g.lineTo(x,terr[x]);
    g.lineTo(W,H);g.closePath();
    const tg=g.createLinearGradient(0,220,0,H);
    tg.addColorStop(0,'#3f6b4a');tg.addColorStop(1,'#22331f');
    g.fillStyle=tg;g.fill();
    g.strokeStyle='#5c8f66';g.lineWidth=3;
    g.beginPath();for(let x=0;x<W;x+=2){if(x===0)g.moveTo(x,terr[x]);else g.lineTo(x,terr[x])}g.stroke();
    // tanks
    const p=pTank(),b=bTank();
    tank(p,['#c98f12','#ffd54a']);
    tank(b,['#7a2f3f','#e2647a']);
    const pang=drag?drag.ang:aim;
    barrel(p,pang,'#ffd54a');
    barrel(b,Math.PI+Math.PI/4,'#e2647a');
    // hp bars
    const bar=(x,y,hp,col)=>{
      g.fillStyle='rgba(0,0,0,.55)';g.fillRect(x-30,y-46,60,9);
      g.fillStyle=col;g.fillRect(x-29,y-45,58*Math.max(0,hp)/100,7);
    };
    bar(p.x,p.y,php,'#7fe3a0');bar(b.x,b.y,bhp,'#ff9a9a');
    // shell + trail
    trail.forEach((t,i)=>{
      g.fillStyle='rgba(255,220,140,'+(i/Math.max(1,trail.length))*0.6+')';
      g.beginPath();g.arc(t.x,t.y,3,0,7);g.fill();
    });
    if(shell){
      g.fillStyle='#fff3c4';
      g.beginPath();g.arc(shell.x,shell.y,5,0,7);g.fill();
    }
    boom.forEach(o=>{
      const k=o.t/22;
      g.fillStyle='rgba(255,'+(150+k*80)+',80,'+(k*0.8)+')';
      g.beginPath();g.arc(o.x,o.y,o.r*(1.6-k),0,7);g.fill();
    });
    if(drag){
      g.strokeStyle='rgba(255,213,74,.55)';g.lineWidth=3;
      g.beginPath();g.moveTo(drag.sx,drag.sy);g.lineTo(drag.ex,drag.ey);g.stroke();
      g.fillStyle='#ffd54a';
      g.beginPath();g.arc(drag.ex,drag.ey,7,0,7);g.fill();
    }
    // خط المسار المنقّط: بيوريك القذيفة رايحة فين بالزاوية والقوة الحالية
    if(!shell&&!over&&turn==='p'){
      const t0=pTank();
      let ax=t0.x+Math.cos(aim)*34, ay=t0.y-18+Math.sin(aim)*34;
      const sp=MUZ0+pow*MUZD;
      let vx=Math.cos(aim)*sp, vy=Math.sin(aim)*sp, dt=0.024;
      g.fillStyle='rgba(255,255,255,.42)';
      for(let i=0;i<110;i++){
        vx+=wind*dt; vy+=GRAV*dt; ax+=vx*dt; ay+=vy*dt;
        if(ax<-20||ax>W+20||ay>H+20)break;
        if(ay>=groundY(ax))break;
        if(i%4===0){g.beginPath();g.arc(ax,ay,2.2,0,7);g.fill()}
      }
    }
    const label=(txt,col)=>{
      g.fillStyle='rgba(10,12,22,.85)';
      g.beginPath();if(g.roundRect)g.roundRect(320-140,H-52,280,40,20);else g.rect(320-140,H-52,280,40);g.fill();
      g.fillStyle=col;g.font='bold 19px sans-serif';g.textAlign='center';g.direction='rtl';
      g.fillText(txt,320,H-25);
    };
    if(over)label(won?'كسبت المعركة! 🎉':'خسرت — جرّب تاني','#ffd54a');
    else if(turn==='b')label('الخصم بيصوّب…','#ffb0b0');
    else if(drag)label('سبها عشان تضرب','#8fe6b0');
    else label('ظبّط الزاوية والقوة ودوس اضرب','#ffd54a');
  };

  const boomAt=(x,y)=>{
    boom.push({x,y,r:RAD,t:22});
    for(let dx=-RAD;dx<=RAD;dx++){
      const xx=Math.round(x+dx);
      if(xx<0||xx>=W)continue;
      const d=Math.sqrt(dx*dx+(terr[xx]-y)*(terr[xx]-y));
      if(d<RAD)terr[xx]=Math.min(H-6,terr[xx]+(RAD-d)*0.55);
    }
    const p=pTank(),b=bTank();
    const hit=(t)=>{
      const d=Math.hypot(t.x-x,(t.y-18)-y);
      return d<RAD+18?Math.round((RAD+18-d)*0.9):0;
    };
    const dp=hit(p),db=hit(b);
    if(dp){php-=dp;msg='الخصم ضربك — ناقص '+dp}
    if(db){bhp-=db;msg='ضربة! ناقص للخصم '+db}
    if(!dp&&!db)msg='ضربة على الأرض';
    upd();
    if(bhp<=0){bhp=0;over=true;won=true;wins++;store.set('artbest',wins);msg='كسبت المعركة!';upd();return true}
    if(php<=0){php=0;over=true;won=false;msg='خسرت — جرّب تاني';upd();return true}
    return false;
  };

  const fire=(ang,pow)=>{
    const p=pTank();
    const sp=MUZ0+pow*MUZD;
    shell={x:p.x+Math.cos(ang)*34,y:p.y-18+Math.sin(ang)*34,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp};
    trail=[];
  };

  const stepShot=(dt)=>{
    if(!shell)return;
    shell.vx+=wind*dt;
    shell.vy+=GRAV*dt;
    shell.x+=shell.vx*dt;
    shell.y+=shell.vy*dt;
    trail.push({x:shell.x,y:shell.y});
    if(trail.length>26)trail.shift();
    if(shell.x<-40||shell.x>W+40||shell.y>H+60){
      shell=null;trail=[];msg='طارت بره الملعب';upd();nextTurn();return;
    }
    if(shell.y>=groundY(shell.x)||shell.y>H-4){
      const bx=shell.x,by=Math.min(shell.y,groundY(shell.x));
      shell=null;trail=[];
      const ended=boomAt(bx,by);
      if(!ended)nextTurn();
    }
  };

  const solveFrom=(fromLeft)=>{
    const b=fromLeft?pTank():bTank(),p=fromLeft?bTank():pTank();
    const dir=fromLeft?0:Math.PI;
    let best=null;
    for(let ai=25;ai<=78;ai+=3){
      for(let pi=0.35;pi<=1;pi+=0.08){
        const ang=dir+(fromLeft?-1:1)*ai*Math.PI/180;
        const sp=MUZ0+pi*MUZD;
        let x=b.x+Math.cos(ang)*34,y=b.y-18+Math.sin(ang)*34;
        let vx=Math.cos(ang)*sp,vy=Math.sin(ang)*sp;
        for(let i=0;i<600;i++){
          vx+=wind*0.024;vy+=GRAV*0.024;
          x+=vx*0.024;y+=vy*0.024;
          if(x<0||x>W||y>H)break;
          if(y>=groundY(x))break;
        }
        const dist=Math.abs(x-p.x);
        if(!best||dist<best.d)best={d:dist,ang,pi};
      }
    }
    return best;
  };

  const botFire=()=>{
    const best=solveFrom(false);
    if(!best)return;
    const err=(Math.random()-0.5)*0.14;
    fire(best.ang+err*0.6,Math.min(1,Math.max(0.2,best.pi+err*0.35)));
  };

  const shoot=()=>{
    if(over||turn!=='p'||shell)return false;
    fire(aim,pow);upd();draw();return true;
  };

  const nextTurn=()=>{
    if(over)return;
    turn=turn==='p'?'b':'p';
    if(turn==='b'){
      msg='الخصم بيصوّب…';upd();
      setTimeout(()=>{if(!over&&turn==='b')botFire()},650);
    }else{msg='دورك — ظبّط الزاوية والقوة ودوس اضرب';upd()}
    draw();
  };

  const ptOf=e=>{const r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
  cv.addEventListener('pointerdown',e=>{
    e.preventDefault();
    if(over||turn!=='p'||shell)return;
    const p=ptOf(e);
    drag={sx:p.x,sy:p.y,ex:p.x,ey:p.y,ang:-Math.PI/4};
  });
  cv.addEventListener('pointermove',e=>{
    if(!drag)return;
    e.preventDefault();
    const p=ptOf(e);
    drag.ex=p.x;drag.ey=p.y;
    const dx=p.x-drag.sx,dy=p.y-drag.sy;
    const len=Math.hypot(dx,dy);
    if(len>8)drag.ang=Math.atan2(-dy,-dx);
    draw();
  });
  cv.addEventListener('pointerup',e=>{
    if(!drag)return;
    const d=drag;drag=null;
    const len=Math.hypot(d.ex-d.sx,d.ey-d.sy);
    if(len<18){msg='اسحب لورا شوية أكتر';upd();draw();return}
    aim=d.ang;pow=Math.min(1,len/220);
    fire(aim,pow);
    msg='';upd();
  });
  cv.addEventListener('pointercancel',e=>{drag=null});
  const bump=(dA,dP)=>{if(over||turn!=='p'||shell)return;
    if(dA){aim=Math.max(-Math.PI/2,Math.min(-Math.PI/18,aim+dA*Math.PI/180))}
    if(dP){pow=Math.max(0.15,Math.min(1,Math.round((pow+dP)*100)/100))}
    upd();draw()};
  const tap=(id,fn)=>{const b=$(id,el);if(!b)return;
    b.addEventListener('pointerdown',e=>{if(e&&e.preventDefault)e.preventDefault();fn()});
    b.onclick=e=>{e.preventDefault();fn()}};
  tap('#arAU',()=>bump(-5,0));
  tap('#arAD',()=>bump(5,0));
  tap('#arPU',()=>bump(0,0.05));
  tap('#arPD',()=>bump(0,-0.05));
  tap('#arF',()=>shoot());
  $('#arr',el).onclick=()=>reset();

  let last=0;
  every(24,()=>{
    const dt=0.024;
    if(shell)stepShot(dt);
    boom=boom.map(o=>({x:o.x,y:o.y,r:o.r,t:o.t-1})).filter(o=>o.t>0);
    draw();
  });

  function reset(){
    genTerr();
    wind=(Math.random()*2-1)*26;
    php=100;bhp=100;turn='p';over=false;won=false;shell=null;drag=null;trail=[];boom=[];
    aim=-Math.PI/4;pow=0.6;
    msg='دورك — ظبّط الزاوية والقوة ودوس اضرب';
    upd();draw();
  }

  el.__ar={st:()=>({php,bhp,turn,over,won,wins,wind,msg,shell:shell?{x:shell.x,y:shell.y}:null,terr:terr.slice(),drag:!!drag}),
    fire:(ang,pow)=>fire(ang,pow),
    step:dt=>{stepShot(dt||0.024);draw()},
    dragTo:(sx,sy,ex,ey)=>{drag={sx,sy,ex,ey,ang:Math.atan2(-(ey-sy),-(ex-sx))}},
    release:()=>{if(!drag)return false;const d=drag;drag=null;const len=Math.hypot(d.ex-d.sx,d.ey-d.sy);if(len<18)return false;fire(d.ang,Math.min(1,len/220));return true},
    botFire:()=>botFire(),
    boom:(x,y)=>boomAt(x,y),
    tanks:()=>({p:pTank(),b:bTank()}),
    setHp:(p,b)=>{php=p;bhp=b;upd()},
    setWind:w=>{wind=w},
    reset:()=>reset(),
    nextTurn:()=>nextTurn(),
    draw:()=>draw(), upd:()=>upd(),
    aim:()=>({deg:Math.round(-aim*180/Math.PI),pow:Math.round(pow*100)}),
    bump:(dA,dP)=>{bump(dA,dP);return {deg:Math.round(-aim*180/Math.PI),pow:Math.round(pow*100)}},
    shoot:()=>shoot(),
    solve:()=>{const b=solveFrom(true);return b?{deg:Math.round(Math.abs(b.ang)*180/Math.PI),pow:Math.round(b.pi*100),dist:Math.round(b.d)}:null},
    ctl:()=>({au:$('#arAU',el),ad:$('#arAD',el),pu:$('#arPU',el),pd:$('#arPD',el),f:$('#arF',el)}),
    txt:()=>({ang:$('#arAng',el).textContent,pow:$('#arPow',el).textContent,wnd:$('#arWnd',el).textContent})};

  reset();
});
