/* ===== فرز الغسيل ===== */
add('laundry','فرز الغسيل','🧺','ألعاب ذكاء','اسحب كل قطعة هدوم وحطها في السلة الصح: أبيض، ملوّن، أو غامق',el=>{
  const W=640,H=700,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const BW=190,BH=132,BG=15,BY=524;
  const COLS={w:['#f8f8f6','#eceff3','#fdf3e7'],c:['#e8563f','#3f8ee8','#57c785','#f2c14e','#c77df2'],d:['#2f3a4a','#43352a','#243b46','#3b2b45']};
  const NAMES={w:'أبيض',c:'ملوّن',d:'غامق'};
  const plC=n=>n===0?'ولا قطعة':n===1?'قطعة واحدة':n===2?'قطعتين':(n<=10?n+' قطع':n+' قطعة');
  const BCOLS={w:'#dfe6ef',c:'#ffd166',d:'#5b6b82'};
  let best=store.get('lndbest',0)||0;
  let score=0,left=60,started=false,over=false,level=1,
      items=[],spawnT=.5,held=null,holdDX=0,holdDY=0,
      pops=[],flash=0,flashCol='#8ef0a0',msg='اسحب الهدوم للسلة الصح',
      clock=Date.now(),loopOn=true,newBest=false,good=0,cardShown=false,cardInfo=null;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>صح <b class="gold" id="lss" style="font-size:19px">0</b></span>
    <span>الوقت <b id="lst" style="font-size:19px">60</b></span>
    <span>المرحلة <b class="gold" id="lsl" style="font-size:19px">1</b></span></div>
  <div class="row"><canvas id="lscv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#1b2233;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="lsh">اسحب الهدوم للسلة الصح</div>`;
  const cv=$('#lscv',el),g=cv.getContext('2d');
  const upd=()=>{const a=$('#lss',el);if(a)a.textContent=score;
    const b=$('#lst',el);if(b)b.textContent=Math.max(0,Math.ceil(left));
    const c=$('#lsl',el);if(c)c.textContent=level;
    const d=$('#lsh',el);if(d)d.textContent=over?'خلص الوقت — دوس تاني':msg};

  const bX=i=>20+i*(BW+BG);
  const basketAt=(x,y)=>{
    if(y<BY-10)return -1;
    for(let i=0;i<3;i++){if(x>=bX(i)-6&&x<=bX(i)+BW+6)return i}
    return -1;
  };
  const CATS=['w','c','d'];

  const reset=()=>{score=0;left=60;started=false;over=false;level=1;items=[];spawnT=.5;
    held=null;pops=[];flash=0;newBest=false;good=0;msg='اسحب الهدوم للسلة الصح';cardShown=false;const cd=$('#lsCard',el);if(cd)cd.remove();const hh=$('#lsh',el);if(hh)hh.style.display='';upd()};

  const spawn=()=>{
    if(items.length>=8)return;
    const cat=CATS[Math.floor(Math.random()*3)];
    const col=COLS[cat][Math.floor(Math.random()*COLS[cat].length)];
    let x=W/2,y=300,ok=false,tries=0;
    while(!ok&&tries++<30){
      x=rr(70,W-70);y=rr(120,460);
      ok=!items.some(it=>Math.hypot(it.x-x,it.y-y)<72);
    }
    items.push({x,y,w:62,h:70,rot:rr(-.25,.25),col,cat});
  };

  const drop=(x,y)=>{
    if(!held||over)return;
    const b=basketAt(x,y);
    if(b<0){held.x=held.hx;held.y=held.hy;held=null;return}
    const cat=CATS[b];
    if(cat===held.cat){
      score++;good++;flash=1;flashCol='#8ef0a0';
      pops.push({x:held.x,y:held.y,txt:'+1',life:1,col:'#8ef0a0',sz:28});
      items=items.filter(it=>it!==held);
      if(good%8===0)level++;
      msg='صح! '+NAMES[cat];
    }else{
      flash=1;flashCol='#e74c3c';
      pops.push({x:held.x,y:held.y,txt:'غلط',life:1,col:'#ff8a65',sz:24});
      held.x=held.hx;held.y=held.hy;
      msg='دي '+NAMES[held.cat]+' مش '+NAMES[cat];
    }
    held=null;upd();
  };

  const showCard=prevBest=>{
    if(cardShown)return;
    cardShown=true;
    const old=$('#lsCard',el);if(old)old.remove();
    cardInfo={t:'خلص الوقت!',l:'فرزت '+plC(score)+' صح ووصلت للمرحلة '+level,
      r:(score>prevBest)?(prevBest?('رقم جديد! كان '+plC(prevBest)):'أول مرة تلعب'):('أفضل نتيجة ليك: '+plC(prevBest)),
      s:'فرزت '+plC(score)+' صح ووصلت للمرحلة '+level};
    const d=document.createElement('div');
    d.id='lsCard';d.className='panel';
    d.style.cssText='margin:0 0 8px;text-align:center;padding:10px 8px';
    d.innerHTML='<div class="gold" style="font-size:17px;font-weight:700">'+cardInfo.t+'</div>'
      +'<div style="font-size:14px;margin-top:4px">'+cardInfo.l+'</div>'
      +'<div style="font-size:12.5px;color:#bda9ff;margin-top:2px">'+cardInfo.r+'</div>'
      +'<div style="display:flex;gap:8px;margin-top:9px">'
      +'<button class="btn" id="lsNw" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">العب تاني</button>'
      +'<button class="btn alt" id="lsSh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">شارك نتيجتك</button>'
      +'</div>';
    el.insertBefore(d,el.firstChild);
    const h=$('#lsh',el);if(h)h.style.display='none';
    const nw=$('#lsNw',el);if(nw)nw.onclick=()=>{reset()};
    const sh=$('#lsSh',el);if(sh)sh.onclick=()=>shareResult('laundry','فرز الغسيل · '+cardInfo.s);
  };
  const step=dt=>{
    if(!loopOn)return;
    if(started&&!over){
      left-=dt;
      if(left<=0){left=0;over=true;held=null;
        const prevBest=best;
        if(score>best){best=score;store.set('lndbest',best);newBest=true}
        msg='';showCard(prevBest);
        upd()}
      spawnT-=dt;
      if(spawnT<=0){spawn();spawnT=Math.max(.5,1.15-level*.06)}
    }
    for(const p of pops){p.y-=46*dt;p.life-=dt*1.2}
    pops=pops.filter(p=>p.life>0);
    if(flash>0)flash=Math.max(0,flash-dt*2.2);
  };

  const drawShirt=(it)=>{
    g.save();g.translate(it.x,it.y);g.rotate(it.rot);
    const w=it.w,h=it.h;
    g.fillStyle='rgba(0,0,0,.3)';
    g.beginPath();g.roundRect(-w/2+3,-h/2+6,w,h,12);g.fill();
    g.fillStyle=it.col;
    g.beginPath();g.roundRect(-w/2,-h/2,w,h,12);g.fill();
    g.beginPath();g.roundRect(-w/2-10,-h/2+8,16,30,7);g.fill();
    g.beginPath();g.roundRect(w/2-6,-h/2+8,16,30,7);g.fill();
    g.fillStyle='rgba(0,0,0,.18)';
    g.beginPath();g.moveTo(-10,-h/2);g.lineTo(0,-h/2+12);g.lineTo(10,-h/2);g.closePath();g.fill();
    g.fillStyle='rgba(255,255,255,.22)';
    g.beginPath();g.roundRect(-w/2+7,-h/2+8,7,h-22,4);g.fill();
    g.restore();
  };

  const drawBasket=(i)=>{
    const x=bX(i),y=BY;
    g.fillStyle='rgba(0,0,0,.35)';
    g.beginPath();g.roundRect(x+4,y+8,BW,BH,16);g.fill();
    g.fillStyle=BCOLS[CATS[i]];
    g.beginPath();g.moveTo(x,y+10);g.lineTo(x+BW,y+10);g.lineTo(x+BW-16,y+BH);g.lineTo(x+16,y+BH);g.closePath();g.fill();
    g.strokeStyle='rgba(0,0,0,.12)';g.lineWidth=3;
    for(let k=1;k<4;k++){
      const yy=y+10+k*28;
      g.beginPath();g.moveTo(x+6,yy);g.lineTo(x+BW-6,yy);g.stroke();
    }
    g.fillStyle='rgba(255,255,255,.5)';
    g.beginPath();g.roundRect(x+8,y+2,BW-16,12,6);g.fill();
    g.direction='rtl';g.textAlign='center';
    g.fillStyle=CATS[i]==='w'?'#2b3440':'#ffffff';
    g.font='bold 19px system-ui';
    g.fillText(NAMES[CATS[i]],x+BW/2,y+BH-26);
  };

  const draw=()=>{
    g.clearRect(0,0,W,H);
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#232c40');bg.addColorStop(1,'#141a26');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    g.fillStyle='rgba(255,255,255,.05)';
    g.beginPath();g.roundRect(14,86,W-28,404,18);g.fill();
    g.strokeStyle='rgba(255,255,255,.1)';g.lineWidth=2;g.stroke();

    for(const it of items){if(it!==held)drawShirt(it)}
    for(let i=0;i<3;i++)drawBasket(i);
    if(held)drawShirt(held);

    for(const p of pops){
      g.globalAlpha=Math.min(1,p.life);g.fillStyle=p.col;
      g.direction='rtl';g.textAlign='center';g.font='bold '+p.sz+'px system-ui';
      g.fillText(p.txt,p.x,p.y);g.globalAlpha=1;
    }
    if(flash>0){g.fillStyle=flashCol;g.globalAlpha=flash*.14;g.fillRect(0,0,W,H);g.globalAlpha=1}

    if(!started&&!over){
      g.fillStyle='rgba(10,14,22,.66)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 34px system-ui';g.fillText('فرز الغسيل',W/2,300);
      g.fillStyle='rgba(255,255,255,.86)';g.font='bold 17px system-ui';
      g.fillText('اسحب كل قطعة وحطها في سلتها',W/2,344);
      g.fillText('أبيض • ملوّن • غامق',W/2,374);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('دوس عشان تبدأ',W/2,440);
    }
    if(over&&!cardShown){
      g.fillStyle='rgba(10,14,22,.78)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 46px system-ui';g.fillText(score,W/2,290);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('قطعة في مكانها',W/2,330);
      g.fillStyle='#ffffff';g.font='bold 20px system-ui';g.fillText('وصلت مرحلة '+level,W/2,378);
      g.fillStyle=newBest?'#8ef0a0':'rgba(255,255,255,.7)';g.font='bold 18px system-ui';
      g.fillText(newBest?'أحسن نتيجة ليك':'أحسن: '+best,W/2,416);
      g.fillStyle='#ffffff';g.font='bold 22px system-ui';g.fillText('دوس تاني',W/2,476);
    }
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(over){reset();return}
    if(!started){started=true;msg='اسحب الهدوم للسلة الصح'}
    const [x,y]=pos(e);
    let pick=null;
    for(let i=items.length-1;i>=0;i--){
      const it=items[i];
      if(Math.abs(it.x-x)<=it.w/2+12&&Math.abs(it.y-y)<=it.h/2+12){pick=it;break}
    }
    if(pick){
      held=pick;held.hx=pick.x;held.hy=pick.y;
      holdDX=pick.x-x;holdDY=pick.y-y;
      items=items.filter(it=>it!==pick);items.push(pick);
    }
  });
  cv.addEventListener('pointermove',e=>{
    if(!held)return;
    if(e.cancelable)e.preventDefault();
    const [x,y]=pos(e);
    held.x=x+holdDX;held.y=y+holdDY;
  });
  cv.addEventListener('pointerup',e=>{
    if(!held)return;
    const [x,y]=pos(e);
    drop(x,y);
  });
  cv.addEventListener('pointercancel',()=>{
    if(held){held.x=held.hx;held.y=held.hy;held=null}
  });

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__ls={score:()=>score,left:()=>left,over:()=>over,level:()=>level,best:()=>best,
    card:()=>cardShown?((document.getElementById('lsCard')||{}).textContent||''):'',
    started:()=>started,items:()=>items.map(i=>({x:i.x,y:i.y,cat:i.cat})),held:()=>!!held,
    spawnNow:spawn,baskets:()=>[0,1,2].map(i=>({x:bX(i)+BW/2,y:BY+BH/2,cat:CATS[i]})),
    addItem:(cat,x,y)=>{const it={x,y,w:62,h:70,rot:0,col:COLS[cat][0],cat};items.push(it);return it},
    reset,render:draw,
    setTime:v=>{left=v;started=true},
    step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    off:()=>{loopOn=false},on:()=>{loopOn=true;clock=Date.now()}};
});
