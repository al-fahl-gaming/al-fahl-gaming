/* ===== حجر الجليد ===== */
add('curling','حجر الجليد','🧊','ألعاب مهارة','اسحب الحجر وسيبه ينزلق على الجليد — قرّبه من نص الدايرة وكل ما تقرب تاخد نقط أكتر',el=>{
  const W=640,H=700,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const plN=n=>n===0?'ولا نقطة':n===1?'نقطة واحدة':n===2?'نقطتين':(n<=10?n+' نقط':n+' نقطة');
  const CX=320,CY=196,R1=30,R2=58,R3=86,R4=114,THROW=628;
  let best=store.get('curlbest',0)||0;
  let score=0,throws=0,stones=[],cur={x:CX,y:THROW,vx:0,vy:0},state='aim',aim=null,
      pops=[],sparks=[],over=false,newBest=false,msg='اسحب الحجر وسيبه',
      clock=Date.now(),loopOn=true,shake=0,cardShown=false,cardInfo=null;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>النقط <b class="gold" id="cls" style="font-size:19px">0</b></span>
    <span>الرميات <b id="clt" style="font-size:19px">8</b></span>
    <span>أحسن <b class="gold" id="clb" style="font-size:19px">0</b></span></div>
  <div class="row"><canvas id="clcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#dfe9f5;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="clh">اسحب الحجر وسيبه</div>`;
  const cv=$('#clcv',el),g=cv.getContext('2d');
  const upd=()=>{const a=$('#cls',el);if(a)a.textContent=score;
    const b=$('#clt',el);if(b)b.textContent=Math.max(0,8-throws);
    const c=$('#clb',el);if(c)c.textContent=best;
    const h=$('#clh',el);if(h)h.textContent=over?'خلصت الرميات — دوس تاني':msg};

  const reset=()=>{score=0;throws=0;stones=[];cur={x:CX,y:THROW,vx:0,vy:0};state='aim';aim=null;
    pops=[];sparks=[];over=false;newBest=false;msg='اسحب الحجر وسيبه';shake=0;cardShown=false;const cd=$('#clCard',el);if(cd)cd.remove();const h=$('#clh',el);if(h)h.style.display='';upd()};

  const drawIce=()=>{
    const ig=g.createLinearGradient(0,0,0,H);
    ig.addColorStop(0,'#eaf3fc');ig.addColorStop(.5,'#d6e6f5');ig.addColorStop(1,'#c3d8ec');
    g.fillStyle=ig;g.fillRect(0,0,W,H);
    for(let i=0;i<70;i++){
      const x=(i*97)%W,y=(i*173)%H;
      g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1.4;
      g.beginPath();g.moveTo(x,y);g.lineTo(x+rr(14,34),y+rr(-4,4));g.stroke();
    }
    g.strokeStyle='rgba(120,150,180,.35)';g.lineWidth=2;
    g.beginPath();g.moveTo(0,THROW+22);g.lineTo(W,THROW+22);g.stroke();
    g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(CX,THROW+22,120,16,0,0,TAU);g.fill();
  };

  const drawHouse=()=>{
    const rings=[[R4,'#8fb6d9'],[R3,'#ffffff'],[R2,'#d94a4a'],[R1,'#ffffff']];
    rings.forEach(([r,c])=>{
      g.fillStyle=c;g.beginPath();g.arc(CX,CY,r,0,TAU);g.fill();
      g.strokeStyle='rgba(80,110,140,.35)';g.lineWidth=2;g.stroke();
    });
    g.fillStyle='#d94a4a';g.beginPath();g.arc(CX,CY,6,0,TAU);g.fill();
    g.strokeStyle='rgba(120,150,180,.25)';g.lineWidth=3;
    g.beginPath();g.moveTo(CX,0);g.lineTo(CX,H);g.stroke();
  };

  const drawStone=(x,y,r,hot)=>{
    g.fillStyle='rgba(60,80,100,.28)';g.beginPath();g.ellipse(x+3,y+r*0.55,r*1.05,r*0.5,0,0,TAU);g.fill();
    const sg=g.createLinearGradient(x-r,y-r,x+r,y+r);
    sg.addColorStop(0,'#9aa7b3');sg.addColorStop(.45,'#e6edf3');sg.addColorStop(1,'#7d8b98');
    g.fillStyle=sg;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();
    g.strokeStyle='rgba(45,60,80,.75)';g.lineWidth=2.6;g.stroke();
    g.fillStyle=hot?'#ffd166':'#d94a4a';g.beginPath();
    if(g.roundRect)g.roundRect(x-r*0.34,y-r*0.9,r*0.68,r*0.42,4);else g.rect(x-r*0.34,y-r*0.9,r*0.68,r*0.42);
    g.fill();
    g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.ellipse(x-r*0.3,y-r*0.3,r*0.3,r*0.18,-0.6,0,TAU);g.fill();
  };

  const draw=()=>{
    g.clearRect(0,0,W,H);
    g.save();
    if(shake>0)g.translate(rr(-2,2)*shake,rr(-2,2)*shake);
    drawIce();drawHouse();
    for(const s of stones)drawStone(s.x,s.y,20,false);
    if(state!=='done')drawStone(cur.x,cur.y,22,true);
    if(aim){
      const dx=aim.x-cur.x,dy=aim.y-cur.y,len=Math.hypot(dx,dy);
      if(len>10){
        const ux=dx/len,uy=dy/len;
        g.strokeStyle='rgba(217,74,74,.6)';g.lineWidth=4;g.setLineDash([9,9]);
        g.beginPath();g.moveTo(cur.x,cur.y);g.lineTo(cur.x+ux*len*1.2,cur.y+uy*len*1.2);g.stroke();
        g.setLineDash([]);
        const p=Math.min(1,len/150);
        g.fillStyle='rgba(0,0,0,.18)';
        if(g.roundRect)g.roundRect(CX-90,THROW+44,180,14,7);else g.rect(CX-90,THROW+44,180,14);
        g.fill();
        const pg=g.createLinearGradient(CX-90,0,CX+90,0);
        pg.addColorStop(0,'#69f0ae');pg.addColorStop(.6,'#ffd166');pg.addColorStop(1,'#ff5252');
        g.fillStyle=pg;
        if(g.roundRect)g.roundRect(CX-88,THROW+46,176*p,10,5);else g.rect(CX-88,THROW+46,176*p,10);
        g.fill();
      }
    }
    for(const p of sparks){
      g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;
      g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill();g.globalAlpha=1;
    }
    for(const p of pops){
      g.globalAlpha=Math.min(1,p.life);g.fillStyle=p.col;g.direction='ltr';
      g.font='bold '+p.sz+'px system-ui';g.textAlign='center';
      g.fillText(p.txt,p.x,p.y);g.globalAlpha=1;
    }
    g.restore();
    if(over&&!cardShown){
      g.fillStyle='rgba(10,20,35,.7)';g.fillRect(0,0,W,H);
      g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 44px system-ui';g.fillText(score,CX,300);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('نقطة',CX,338);
      g.fillStyle='#ffffff';g.font='bold 24px system-ui';g.fillText('خلصت الرميات',CX,396);
      g.fillStyle=newBest?'#8ef0a0':'rgba(255,255,255,.7)';g.font='bold 18px system-ui';
      g.fillText(newBest?'أحسن نتيجة ليك':'أحسن: '+best,CX,432);
      g.fillStyle='#ffffff';g.font='bold 22px system-ui';g.fillText('دوس تاني',CX,492);
    }
  };

  const settle=()=>{
    const d=Math.hypot(cur.x-CX,cur.y-CY);
    let pts=0;
    if(d<R1)pts=5;else if(d<R2)pts=3;else if(d<R3)pts=2;else if(d<R4)pts=1;
    if(pts>0){
      score+=pts;
      pops.push({x:cur.x,y:cur.y-34,txt:'+'+pts,life:1,col:pts>=3?'#8ef0a0':'#ffffff',sz:26});
      for(let i=0;i<12;i++)sparks.push({x:cur.x,y:cur.y,vx:rr(-140,140),vy:rr(-180,-30),r:rr(1.6,3.4),life:1,col:i%2?'#ffd166':'#ffffff'});
      beep(pts>=3?900:660,.06);
    }else{
      pops.push({x:cur.x,y:cur.y-34,txt:'بره',life:1,col:'#ff8a80',sz:22});
      beep(200,.08,'square');
    }
    stones.push({x:cur.x,y:cur.y});
    throws++;
    if(throws>=8){
      over=true;state='done';
      const prevBest=best;
      if(score>best){best=score;store.set('curlbest',best);newBest=true}
      msg='';showCard(prevBest);
    }else{
      state='aim';cur={x:CX,y:THROW,vx:0,vy:0};msg='اسحب الحجر وسيبه';
    }
    upd();
  };

  const showCard=prevBest=>{
    if(cardShown)return;
    cardShown=true;
    const old=$('#clCard',el);if(old)old.remove();
    cardInfo={t:'خلصت الرميات!',l:'جمعت '+plN(score)+' في 8 رميات',
      r:(score>prevBest)?(prevBest?('رقم جديد! كان '+plN(prevBest)):'أول مرة تلعب'):('أفضل نتيجة ليك: '+plN(prevBest)),
      s:'جمعت '+plN(score)+' في 8 رميات'};
    const d=document.createElement('div');
    d.id='clCard';d.className='panel';
    d.style.cssText='margin:0 0 8px;text-align:center;padding:10px 8px';
    d.innerHTML='<div class="gold" style="font-size:17px;font-weight:700">'+cardInfo.t+'</div>'
      +'<div style="font-size:14px;margin-top:4px">'+cardInfo.l+'</div>'
      +'<div style="font-size:12.5px;color:#bda9ff;margin-top:2px">'+cardInfo.r+'</div>'
      +'<div style="display:flex;gap:8px;margin-top:9px">'
      +'<button class="btn" id="clNw" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">العب تاني</button>'
      +'<button class="btn alt" id="clSh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">شارك نتيجتك</button>'
      +'</div>';
    el.insertBefore(d,el.firstChild);
    const h=$('#clh',el);if(h)h.style.display='none';
    const nw=$('#clNw',el);if(nw)nw.onclick=()=>{reset()};
    const sh=$('#clSh',el);if(sh)sh.onclick=()=>shareResult('curling','حجر الجليد · '+cardInfo.s);
  };
  const step=(dt)=>{
    if(!loopOn)return;
    for(const p of sparks){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=500*dt;p.life-=dt*1.6}
    sparks=sparks.filter(p=>p.life>0);
    for(const p of pops){p.y-=44*dt;p.life-=dt*1.1}
    pops=pops.filter(p=>p.life>0);
    if(shake>0)shake=Math.max(0,shake-dt*4);
    if(state!=='slide')return;
    cur.x+=cur.vx*dt;cur.y+=cur.vy*dt;
    const f=Math.max(0,1-1.15*dt);
    cur.vx*=f;cur.vy*=f;
    if(cur.x<20){cur.x=20;cur.vx=Math.abs(cur.vx)*0.6;shake=.5}
    if(cur.x>W-20){cur.x=W-20;cur.vx=-Math.abs(cur.vx)*0.6;shake=.5}
    if(cur.y<24){cur.y=24;cur.vy=Math.abs(cur.vy)*0.5}
    if(Math.hypot(cur.vx,cur.vy)<9){cur.vx=0;cur.vy=0;settle()}
  };

  const pos=e=>{const r2=cv.getBoundingClientRect();return [(e.clientX-r2.left)*W/r2.width,(e.clientY-r2.top)*H/r2.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(over){reset();return}
    if(state!=='aim')return;
    const p=pos(e);
    aim={x:p[0],y:p[1]};msg='اسحب في اتجاه الدايرة وسيب';
  });
  cv.addEventListener('pointermove',e=>{
    if(e.cancelable)e.preventDefault();
    if(state!=='aim'||!aim)return;
    const p=pos(e);aim={x:p[0],y:p[1]};
  });
  const release=()=>{
    if(state!=='aim'||!aim)return;
    const dx=aim.x-cur.x,dy=aim.y-cur.y,len=Math.hypot(dx,dy);
    aim=null;
    if(len<16){upd();return}
    const sp=Math.min(620,len*4.2);
    const ux=dx/len,uy=dy/len;
    cur.vx=ux*sp;cur.vy=uy*sp;
    state='slide';msg='ماشي…';beep(300,.05);upd();
  };
  cv.addEventListener('pointerup',release);
  cv.addEventListener('pointercancel',()=>{aim=null});

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__cl={state:()=>state,score:()=>score,throws:()=>throws,over:()=>over,best:()=>best,
    cur:()=>({x:cur.x,y:cur.y,vx:cur.vx,vy:cur.vy}),stones:()=>stones.map(s=>({x:s.x,y:s.y})),
    aimAt:(x,y)=>{aim={x,y}},release,
    shoot:(vx,vy)=>{cur.vx=vx;cur.vy=vy;state='slide'},
    place:(x,y)=>{cur.x=x;cur.y=y;cur.vx=0;cur.vy=0},
    setThrows:n=>{throws=n},reset,render:draw,
    step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    card:()=>cardShown?((document.getElementById('clCard')||{}).textContent||''):'',
    off:()=>{loopOn=false},run:()=>{loopOn=true;clock=Date.now()}};
});
