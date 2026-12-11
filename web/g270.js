/* ===== كرة الطاولة ===== */
add('fb','كرة الطاولة','⚽','ألعاب أركيد','اسحب صباعك على الشاشة عشان تحرّك عصاية اللاعبين وسجّل في مرمى البوت — أول واحد يوصل ٥',el=>{
  const W=640,H=560,TAU=6.2831853,CX=W/2,BW=18,GW=78,RMIN=84,RMAX=W-84;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('fbbest',0)||0,prevBest=best,rec=false;
  let me=0,opp=0,over=false,flash=0,flashCol='#ffd86b',msg='اسحب على الشاشة عشان تحرّك عصايتك';
  let ball={x:CX,y:H/2,vx:0,vy:-160};
  const rods=[
    {y:96,x:CX,mine:false,spd:132,lx:CX,vx:0,tx:CX,cd:0},
    {y:190,x:CX,mine:false,spd:88,lx:CX,vx:0,tx:CX,cd:0},
    {y:H-190,x:CX,mine:true,spd:0,lx:CX,vx:0},
    {y:H-96,x:CX,mine:true,spd:0,lx:CX,vx:0}
  ];

  el.innerHTML=`<div id="fbEnd" style="display:none"></div>
  <div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>إنت <b class="gold" id="fbm" style="font-size:19px">0</b></span>
    <span>البوت <b id="fbo" style="font-size:19px">0</b></span>
    <span>أحسن فرق <b id="fbb" style="font-size:19px">${best||'—'}</b></span></div>
  <div class="row"><canvas id="fbc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#12492f;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="fbh">${msg}</div>`;
  const cv=$('#fbc',el),g=cv.getContext('2d');

  const upd=()=>{
    const a=$('#fbm',el);if(a)a.textContent=me;
    const b=$('#fbo',el);if(b)b.textContent=opp;
    const c=$('#fbb',el);if(c)c.textContent=best||'—';
    const d=$('#fbh',el);if(d)d.textContent=msg;
  };

  const resetBall=dir=>{
    ball={x:CX+rr(-60,60),y:H/2,vx:rr(-70,70),vy:(dir||(Math.random()<.5?-1:1))*160};
  };

  const recLine=()=>rec?'أكبر فرق فوز ليك':(prevBest>0?'أكبر فرق فوز قبل كده: '+prevBest:'لسه مفيش ماتش مكسوب مسجل');
  const shareLine=()=>'كرة الطاولة: '+(me>=5?'كسبت ':'خسرت ')+me+' مقابل '+opp+' في الفحل جيمنج';
  const hideCard=()=>{const c=$('#fbEnd',el);if(c){c.style.display='none';c.innerHTML=''}};
  const showCard=()=>{
    const c=$('#fbEnd',el);
    if(!c)return;
    const won=me>=5,diff=Math.abs(me-opp);
    c.innerHTML='<div class="panel" style="padding:14px;text-align:center;margin-bottom:10px">'+
      '<div class="big '+(won?'good':'bad')+'">'+(won?'كسبت الماتش':'البوت كسب')+'</div>'+
      '<div class="big gold" style="margin-top:2px">إنت '+me+' · البوت '+opp+'</div>'+
      '<div class="muted" style="margin-top:4px">'+(won?'فرق الفوز: '+diff:'خسرت بفارق '+diff)+'</div>'+
      '<div style="margin-top:4px;font-size:13px">'+(won?recLine():'الماتش ده مش بيتحسب في رقم الفوز')+'</div>'+
      '<div class="row" style="gap:8px;margin-top:10px">'+
        '<button class="btn" id="fbAg" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'+
        '<button class="btn alt" id="fbSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
      '</div></div>';
    c.style.display='';
    const a=$('#fbAg',el);if(a)a.onclick=()=>reset();
    const s=$('#fbSh',el);if(s)s.onclick=()=>shareResult('fb',shareLine());
    try{window.scrollTo(0,0)}catch(x){}
  };

  const goal=mine=>{
    if(over)return;
    if(mine)me++;else opp++;
    flash=1;flashCol=mine?'#ffd86b':'#ff8a80';
    msg=mine?'جووول عليهم!':'البوت سجّل';
    if(me>=5||opp>=5){
      over=true;
      rec=false;
      if(me>=5){
        const diff=me-opp;
        if(diff>prevBest){rec=true;best=diff;try{store.set('fbbest',diff)}catch(e){}}
        msg='كسبت الماتش '+me+' مقابل '+opp;
      }else msg='البوت كسب '+opp+' مقابل '+me;
      const hl=$('#fbh',el);if(hl)hl.style.display='none';
      showCard();
    }
    resetBall(mine?-1:1);
    upd();
  };

  const substep=dt=>{
    rods.forEach(r=>{r.vx=(r.x-r.lx)/dt;r.lx=r.x});
    rods.forEach(r=>{
      if(r.mine)return;
      r.cd=(r.cd||0)-dt;
      if(r.cd<=0){r.cd=.26;r.tx=(Math.abs(ball.y-r.y)>250)?CX:ball.x}
      const d=r.tx-r.x,step=Math.min(Math.abs(d),r.spd*dt);
      r.x=Math.max(RMIN,Math.min(RMAX,r.x+(d>0?step:-step)));
    });
    ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;
    if(ball.x<BW){ball.x=BW;ball.vx=Math.abs(ball.vx)}
    if(ball.x>W-BW){ball.x=W-BW;ball.vx=-Math.abs(ball.vx)}
    if(ball.y<BW){
      if(Math.abs(ball.x-CX)<GW){goal(true);return}
      ball.y=BW;ball.vy=Math.abs(ball.vy);
    }
    if(ball.y>H-BW){
      if(Math.abs(ball.x-CX)<GW){goal(false);return}
      ball.y=H-BW;ball.vy=-Math.abs(ball.vy);
    }
    rods.forEach(r=>{
      [-72,0,72].forEach(o=>{
        const fx=r.x+o,fy=r.y,R=17+BW;
        const dx=ball.x-fx,dy=ball.y-fy,d=Math.hypot(dx,dy);
        if(d<R&&d>0.01){
          const nx=dx/d,ny=dy/d;
          ball.x=fx+nx*R;ball.y=fy+ny*R;
          const dot=ball.vx*nx+ball.vy*ny;
          ball.vx=ball.vx-2*dot*nx+(r.vx||0)*0.45;
          ball.vy=ball.vy-2*dot*ny;
          let sp=Math.hypot(ball.vx,ball.vy);
          if(sp<70){ball.vx+=nx*110;ball.vy+=ny*110;sp=Math.hypot(ball.vx,ball.vy)}
          if(sp>540){ball.vx=ball.vx/sp*540;ball.vy=ball.vy/sp*540}
        }
      });
    });
  };

  const draw=()=>{
    g.fillStyle='#12492f';g.fillRect(0,0,W,H);
    g.strokeStyle='#1d6642';g.lineWidth=6;g.strokeRect(3,3,W-6,H-6);
    g.strokeStyle='#2b7d52';g.lineWidth=3;
    g.beginPath();g.moveTo(0,H/2);g.lineTo(W,H/2);g.stroke();
    g.beginPath();g.arc(CX,H/2,66,0,TAU);g.stroke();
    g.strokeStyle='#2b7d52';g.strokeRect(CX-150,0,300,120);g.strokeRect(CX-150,H-120,300,120);
    g.fillStyle='#0a2116';
    g.fillRect(CX-GW,0,GW*2,22);g.fillRect(CX-GW,H-22,GW*2,22);
    g.strokeStyle='rgba(234,243,255,0.22)';g.lineWidth=2;
    for(let i=1;i<13;i++){
      const gx=CX-GW+i*(GW*2/13);
      g.beginPath();g.moveTo(gx,2);g.lineTo(gx,20);g.stroke();
      g.beginPath();g.moveTo(gx,H-20);g.lineTo(gx,H-2);g.stroke();
    }
    g.fillStyle='#eaf3ff';
    g.fillRect(CX-GW-6,0,6,26);g.fillRect(CX+GW,0,6,26);
    g.fillRect(CX-GW-6,H-26,6,26);g.fillRect(CX+GW,H-26,6,26);
    rods.forEach(r=>{
      g.fillStyle='rgba(255,255,255,0.07)';g.fillRect(0,r.y-4,W,8);
      [-72,0,72].forEach(o=>{
        const fx=r.x+o;
        g.beginPath();g.arc(fx,r.y,17,0,TAU);
        g.fillStyle=r.mine?'#ffd86b':'#6ea8ff';g.fill();
        g.lineWidth=3;g.strokeStyle='#0b2418';g.stroke();
        g.beginPath();g.arc(fx-5,r.y-5,5,0,TAU);g.fillStyle='rgba(255,255,255,0.55)';g.fill();
      });
    });
    g.beginPath();g.arc(ball.x,ball.y,BW,0,TAU);
    g.fillStyle='#f7fbff';g.fill();g.lineWidth=3;g.strokeStyle='#0b2418';g.stroke();
    g.beginPath();g.arc(ball.x-5,ball.y-5,4,0,TAU);g.fillStyle='#c9d8ea';g.fill();
    if(flash>0){g.globalAlpha=flash*.3;g.fillStyle=flashCol;g.fillRect(0,0,W,H);g.globalAlpha=1}
  };

  const reset=()=>{
    me=0;opp=0;over=false;flash=0;rec=false;
    prevBest=store.get('fbbest',0)||0;best=prevBest;
    rods.forEach(r=>{r.x=CX;r.lx=CX;r.vx=0});
    resetBall(1);
    hideCard();
    const hl=$('#fbh',el);if(hl)hl.style.display='';
    msg='اسحب على الشاشة عشان تحرّك عصايتك';
    upd();draw();
  };

  let dragRod=null;
  const toXY=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
  cv.addEventListener('pointerdown',e=>{
    if(over)return;
    const p=toXY(e);let bd=1e9,pick=null;
    rods.filter(r=>r.mine).forEach(r=>{const d=Math.abs(p.y-r.y);if(d<bd&&d<130){bd=d;pick=r}});
    dragRod=pick;
    if(dragRod)dragRod.x=Math.max(RMIN,Math.min(RMAX,p.x));
  });
  cv.addEventListener('pointermove',e=>{if(!dragRod||over)return;const p=toXY(e);dragRod.x=Math.max(RMIN,Math.min(RMAX,p.x))});
  cv.addEventListener('pointerup',()=>{dragRod=null});
  cv.addEventListener('pointercancel',()=>{dragRod=null});

  every(40,()=>{
    if(flash>0)flash=Math.max(0,flash-.07);
    if(!over){substep(.02);substep(.02)}
    draw();
  });

  window.__fb=()=>({me:()=>me,opp:()=>opp,over:()=>over,best:()=>best,prevBest:()=>prevBest,rec:()=>rec,
    ball:()=>({x:ball.x,y:ball.y,vx:ball.vx,vy:ball.vy}),
    rods:()=>rods.map(r=>({y:r.y,x:r.x,mine:r.mine})),
    msg:()=>msg,recLine,shareLine,
    goal:m=>{goal(m);return {me,opp,over}},
    step:n=>{for(let i=0;i<(n||1);i++){substep(.02);substep(.02)}draw()},
    setBall:(x,y,vx,vy)=>{ball={x,y,vx,vy}},
    reset:()=>{reset()},
    card:()=>{const c=$('#fbEnd',el);return !!c&&c.style.display!=='none'},
    cardText:()=>{const c=$('#fbEnd',el);return c?c.textContent:''},
    cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='fbEnd',
    hasShare:()=>!!$('#fbSh',el),
    share:()=>{const b=$('#fbSh',el);if(b){b.click();return true}return false},
    tap:()=>{const b=$('#fbAg',el);if(b){b.click();return true}return false},
    hud:()=>{const d=$('#fbh',el);return d?d.textContent:''},
    hudShown:()=>{const d=$('#fbh',el);return !!d&&d.style.display!=='none'},
    clientOf:(x,y)=>{const r=cv.getBoundingClientRect();return {x:r.left+x*(r.width/W),y:r.top+y*(r.height/H)}},
    canvas:()=>cv,
    drag:(y,x0,x1)=>{const c0=cv.getBoundingClientRect();
      cv.dispatchEvent(new PointerEvent('pointerdown',{clientX:c0.left+x0*(c0.width/W),clientY:c0.top+y*(c0.height/H),bubbles:true,cancelable:true,pointerId:1}));
      cv.dispatchEvent(new PointerEvent('pointermove',{clientX:c0.left+x1*(c0.width/W),clientY:c0.top+y*(c0.height/H),bubbles:true,cancelable:true,pointerId:1}));
      cv.dispatchEvent(new PointerEvent('pointerup',{bubbles:true,cancelable:true,pointerId:1}));
      return true}});

  upd();draw();
});
