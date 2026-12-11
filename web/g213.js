/* ===== شعاع الليزر ===== */
add('laser','شعاع الليزر','⚡','ألعاب ذكاء','دوّر المرايات عشان شعاع الليزر يوصل للهدف',el=>{
  const W=640,H=600,TAU=6.2831853,CELL=84,COLS=6,ROWS=6,OX=68,OY=46;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const cx=i=>OX+i*CELL+CELL/2, cy=j=>OY+j*CELL+CELL/2;
  let best=store.get('lsbest',0)||0;
  let li=0,score=0,moves=0,state='play',winT=0,gt=0,parts=[],pops=[],loopOn=true,clock=Date.now(),flash=0,hist=[];

  const LV=[
    {e:{x:-1,y:0,d:0},t:{x:3,y:4},w:[],m:[[3,0,0]],sol:[[3,0,1]]},
    {e:{x:-1,y:1,d:0},t:{x:3,y:4},w:[[4,1]],m:[[2,1,0],[2,4,0]],sol:[[2,1,1],[2,4,1]]},
    {e:{x:-1,y:0,d:0},t:{x:4,y:1},w:[[2,2],[3,2]],m:[[1,0,0],[1,3,0],[4,3,1]],sol:[[1,0,1],[1,3,1],[4,3,0]]},
    {e:{x:-1,y:5,d:0},t:{x:4,y:4},w:[[3,4],[5,1]],m:[[1,5,1],[1,2,1],[4,2,0]],sol:[[1,5,0],[1,2,0],[4,2,1]]},
    {e:{x:-1,y:3,d:0},t:{x:5,y:4},w:[[4,2],[1,5],[0,1]],m:[[1,3,1],[1,1,1],[3,1,0],[3,4,0]],sol:[[1,3,0],[1,1,0],[3,1,1],[3,4,1]]},
    {e:{x:-1,y:0,d:0},t:{x:1,y:5},w:[[0,2],[3,1],[1,3]],m:[[2,0,0],[2,3,0],[5,3,0],[5,5,1]],sol:[[2,0,1],[2,3,1],[5,3,1],[5,5,0]]}
  ];
  const lv=()=>LV[li];

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>المرحلة <b class="gold" id="lsv" style="font-size:19px">1</b></span>
    <span>حركات <b id="lsm" style="font-size:19px">0</b></span>
    <span>الأفضل <b class="gold" id="lsb" style="font-size:19px">${best}</b></span></div>
  <div class="row"><canvas id="lsg" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0a1020;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px">دوس على أي مراية عشان تلفها ٩٠ درجة — لفّها صح وخلّي الشعاع يوصل للهدف</div>
  <div class="row" style="justify-content:center;gap:8px;margin-top:8px"><button class="btn sm alt" id="lsu">↩ تراجع</button><button class="btn sm alt" id="lsr">من الأول</button></div>`;
  const cv=$('#lsg',el),g=cv.getContext('2d');
  const upd=()=>{const a=$('#lsv',el);if(a)a.textContent=(li+1)+'/'+LV.length;
    const b=$('#lsm',el);if(b)b.textContent=moves;
    const c=$('#lsb',el);if(c)c.textContent=Math.max(best,score)};

  /* ---------- الخلفية الثابتة ---------- */
  const bgc=document.createElement('canvas');bgc.width=W;bgc.height=H;
  (()=>{const b=bgc.getContext('2d');
    const bg=b.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#0b1322');bg.addColorStop(1,'#060a14');
    b.fillStyle=bg;b.fillRect(0,0,W,H);
    // لوح اللعب
    b.fillStyle='#0f1a2e';b.beginPath();if(b.roundRect)b.roundRect(OX-10,OY-10,COLS*CELL+20,ROWS*CELL+20,18);else b.rect(OX-10,OY-10,COLS*CELL+20,ROWS*CELL+20);b.fill();
    b.strokeStyle='rgba(120,170,255,.18)';b.lineWidth=2;b.stroke();
    // خطوط الشبكة
    for(let i=0;i<=COLS;i++){b.strokeStyle=i%2?'rgba(140,180,255,.13)':'rgba(140,180,255,.22)';b.lineWidth=1;
      b.beginPath();b.moveTo(OX+i*CELL,OY);b.lineTo(OX+i*CELL,OY+ROWS*CELL);b.stroke()}
    for(let j=0;j<=ROWS;j++){b.strokeStyle=j%2?'rgba(140,180,255,.13)':'rgba(140,180,255,.22)';b.lineWidth=1;
      b.beginPath();b.moveTo(OX,OY+j*CELL);b.lineTo(OX+COLS*CELL,OY+j*CELL);b.stroke()}
  })();

  /* ---------- الرسم ---------- */
  const isWall=(x,y)=>lv().w.some(p=>p[0]===x&&p[1]===y);
  LV.forEach(L=>{L.o=L.m.map(p=>p[2])});
  const mAt=(x,y)=>lv().m.find(p=>p[0]===x&&p[1]===y);
  const R1=[3,2,1,0],R2=[1,0,3,2];
  const trace=()=>{
    const L=lv();let x=L.e.x,y=L.e.y,d=L.e.d;const path=[],seen={};
    for(let n=0;n<300;n++){
      if(d===0)x++;else if(d===1)y++;else if(d===2)x--;else y--;
      if(x<0||y<0||x>=COLS||y>=ROWS)return {path,hit:false,out:true,ex:x,ey:y,ed:d};
      if(isWall(x,y))return {path,hit:false,wall:true};
      path.push({x,y});
      if(x===L.t.x&&y===L.t.y)return {path,hit:true};
      const m=mAt(x,y);if(m){d=(m[2]===0?R1:R2)[d]}
      const k=x+'_'+y+'_'+d;if(seen[k])return {path,hit:false,loop:true};seen[k]=1;
    }
    return {path,hit:false,loop:true};
  };

  const drawWall=(i,j)=>{
    const x=OX+i*CELL,y=OY+j*CELL;
    g.fillStyle='#243149';g.beginPath();if(g.roundRect)g.roundRect(x+5,y+5,CELL-10,CELL-10,10);else g.rect(x+5,y+5,CELL-10,CELL-10);g.fill();
    g.strokeStyle='#3b4d6e';g.lineWidth=2;g.stroke();
    g.strokeStyle='rgba(255,255,255,.10)';g.lineWidth=2;
    for(let k=-CELL;k<CELL;k+=14){g.beginPath();g.moveTo(x+6+Math.max(0,k),y+6+Math.max(0,-k));g.lineTo(x+CELL-6-Math.max(0,-k),y+CELL-6-Math.max(0,k));g.stroke()}
  };
  const drawMirror=(i,j,o,hot)=>{
    const X=cx(i),Y=cy(j);
    g.save();g.translate(X,Y);g.rotate(o===0?-Math.PI/4:Math.PI/4);
    if(hot){g.shadowColor='#7fd7ff';g.shadowBlur=18}
    // الإطار
    g.fillStyle='#cfe4f5';g.beginPath();if(g.roundRect)g.roundRect(-32,-10,64,20,6);else g.rect(-32,-10,64,20);g.fill();
    g.shadowBlur=0;
    // الزجاج
    const gr=g.createLinearGradient(0,-8,0,8);gr.addColorStop(0,'#eaf7ff');gr.addColorStop(.45,'#9fd4f0');gr.addColorStop(.5,'#ffffff');gr.addColorStop(1,'#5f9fc4');
    g.fillStyle=gr;g.beginPath();if(g.roundRect)g.roundRect(-28,-7,56,14,4);else g.rect(-28,-7,56,14);g.fill();
    g.fillStyle='rgba(255,255,255,.85)';g.beginPath();if(g.roundRect)g.roundRect(-22,-4,18,3,2);else g.rect(-22,-4,18,3);g.fill();
    g.restore();
  };
  const drawTarget=(hit)=>{
    const X=cx(lv().t.x),Y=cy(lv().t.y),p=0.5+0.5*Math.sin(gt*3);
    g.save();g.translate(X,Y);
    g.globalAlpha=.35+.35*p;g.fillStyle='#ffd166';g.beginPath();g.arc(0,0,30,0,TAU);g.fill();g.globalAlpha=1;
    g.strokeStyle=hit?'#8ef0a8':'#ffd166';g.lineWidth=4;g.beginPath();g.arc(0,0,26,0,TAU);g.stroke();
    g.strokeStyle=hit?'#8ef0a8':'#ffd166';g.lineWidth=3;g.beginPath();g.arc(0,0,16,0,TAU);g.stroke();
    g.fillStyle=hit?'#8ef0a8':'#ffd166';g.beginPath();g.arc(0,0,8,0,TAU);g.fill();
    g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=2;
    for(let k=0;k<4;k++){g.save();g.rotate(k*Math.PI/2+gt*0.6);g.beginPath();g.moveTo(0,-32);g.lineTo(0,-38);g.stroke();g.restore()}
    g.restore();
  };
  const drawEmitter=(hit)=>{
    const L=lv(),Y=cy(L.e.y),X=OX-34;
    g.save();g.translate(X,Y);
    g.fillStyle='#1b2740';g.beginPath();if(g.roundRect)g.roundRect(-24,-30,44,60,10);else g.rect(-24,-30,44,60);g.fill();
    g.strokeStyle='#3b4d6e';g.lineWidth=2;g.stroke();
    g.fillStyle='#2a3a5c';g.beginPath();if(g.roundRect)g.roundRect(-18,-24,32,14,5);else g.rect(-18,-24,32,14);g.fill();
    g.fillStyle=hit?'#ff8fa3':'#ff4d6d';g.beginPath();g.arc(6,0,11,0,TAU);g.fill();
    g.fillStyle='#fff';g.globalAlpha=.85;g.beginPath();g.arc(9,-3,4,0,TAU);g.fill();g.globalAlpha=1;
    g.restore();
  };
  const drawBeam=(tr)=>{
    const pts=[{x:OX-22,y:cy(lv().e.y)}];
    for(const p of tr.path)pts.push({x:cx(p.x),y:cy(p.y)});
    if(tr.hit){const L=lv();pts[pts.length-1]={x:cx(L.t.x),y:cy(L.t.y)}}
    if(tr.wall||tr.loop){const q=pts[pts.length-1];pts.push({x:q.x,y:q.y})}
    if(tr.out){const q=pts[pts.length-1];const L=lv();let ex=q.x,ey=q.y;
      if(tr.ed===0)ex=OX+COLS*CELL;else if(tr.ed===2)ex=OX;else if(tr.ed===1)ey=OY+ROWS*CELL;else ey=OY;
      pts.push({x:ex,y:ey})}
    const stroke=(w,col,alpha,dash,off)=>{
      g.globalAlpha=alpha;g.strokeStyle=col;g.lineWidth=w;g.lineJoin='round';g.lineCap='round';
      if(dash){g.setLineDash(dash);g.lineDashOffset=off||0}
      g.beginPath();g.moveTo(pts[0].x,pts[0].y);
      for(let k=1;k<pts.length;k++)g.lineTo(pts[k].x,pts[k].y);
      g.stroke();g.setLineDash([]);g.globalAlpha=1;
    };
    stroke(22,'#ff2d55',.10);
    stroke(12,'#ff4d6d',.22);
    stroke(5,'#ff8fa3',.95);
    stroke(2,'#ffffff',.95);
    stroke(4,'rgba(255,255,255,.9)',.5,[12,16],-gt*90);
  };

  const draw=()=>{
    g.clearRect(0,0,W,H);g.drawImage(bgc,0,0);
    const tr=trace();
    const L=lv();
    for(const p of L.w)drawWall(p[0],p[1]);
    drawTarget(tr.hit);
    for(const m of L.m)drawMirror(m[0],m[1],m[2],false);
    drawEmitter(tr.hit);
    drawBeam(tr);
    // شرارات
    for(const p of parts){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill()}
    g.globalAlpha=1;
    g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
    for(const p of pops){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;g.font='bold 34px system-ui,-apple-system,sans-serif';g.fillText(p.txt,p.x,p.y);g.globalAlpha=1}
    g.globalAlpha=1;
    if(state==='done'){
      g.fillStyle='rgba(6,10,20,.8)';g.fillRect(0,0,W,H);
      g.fillStyle='#fff';g.font='bold 40px system-ui,-apple-system,sans-serif';g.fillText('خلصت كل المراحل',W/2,H/2-90);
      g.fillStyle='#ffd166';g.font='bold 48px system-ui,-apple-system,sans-serif';g.fillText(score+'',W/2,H/2-24);
      g.fillStyle='#cfd8e6';g.font='bold 22px system-ui,-apple-system,sans-serif';g.fillText('مرحلة من غير ما تخلص · الأفضل '+Math.max(best,score),W/2,H/2+22);
      const tw=g.measureText('تاني').width+56;
      g.fillStyle='rgba(255,255,255,.93)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-tw/2,H/2+62,tw,52,26);else g.rect(W/2-tw/2,H/2+62,tw,52);
      g.fill();
      g.fillStyle='#0d2b20';g.font='bold 28px system-ui,-apple-system,sans-serif';g.fillText('تاني',W/2,H/2+89);
    }
  };

  /* ---------- المنطق ---------- */
  const loadLevel=(k)=>{
    const L=LV[k];L.m.forEach((p,i)=>{p[2]=L.o[i]});
    li=k;moves=0;winT=0;parts=[];pops=[];state='play';flash=0;hist=[];upd();
  };
  const burst=(x,y)=>{
    for(let i=0;i<26;i++)parts.push({x:x+rr(-16,16),y:y+rr(-16,16),vx:rr(-3,3),vy:rr(-3.4,1.2),r:rr(2,5),life:1,col:i%3===0?'#ffd166':(i%3===1?'#8ef0a8':'#ff8fa3')});
  };
  const check=()=>{
    const tr=trace();
    if(tr.hit&&state==='play'){
      state='win';winT=1.35;score++;
      burst(cx(lv().t.x),cy(lv().t.y));
      pops.push({x:cx(lv().t.x),y:cy(lv().t.y)-78,txt:'وصل!',life:1,col:'#8ef0a8'});
      beep(880,.09);setTimeout(()=>beep(1180,.09),90);
      if(score>best){best=score;store.set('lsbest',best)}
      upd();
    }
    return tr.hit;
  };
  const tapCell=(i,j)=>{
    if(state!=='play')return false;
    const m=mAt(i,j);
    if(!m)return false;
    hist.push({i,j,ori:m[2]});
    m[2]=m[2]?0:1;moves++;beep(520,.04);upd();
    check();return true;
  };
  const undo=()=>{
    if(state!=='play'||!hist.length)return false;
    const h=hist.pop(),m=mAt(h.i,h.j);
    if(!m)return false;
    m[2]=h.ori;moves=Math.max(0,moves-1);beep(380,.04);upd();return true;
  };
  const restart=()=>{if(state==='done')return false;hist=[];loadLevel(li);return true};
  const step=(dt)=>{
    if(!loopOn)return;
    gt+=dt;
    for(const p of parts){p.x+=p.vx*dt*60;p.y+=p.vy*dt*60;p.vy+=0.22*dt*60;p.life-=dt*1.4}
    parts=parts.filter(p=>p.life>0);
    for(const p of pops){p.y-=30*dt;p.life-=dt*1.1}
    pops=pops.filter(p=>p.life>0);
    if(state==='win'){
      winT-=dt;
      if(winT<=0){
        if(li+1<LV.length)loadLevel(li+1);
        else{state='done';if(score>best){best=score;store.set('lsbest',best)}upd()}
      }
    }
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(state==='done'){score=0;loadLevel(0);draw();return}
    if(state!=='play')return;
    const q=pos(e);
    const i=Math.floor((q[0]-OX)/CELL),j=Math.floor((q[1]-OY)/CELL);
    if(i<0||j<0||i>=COLS||j>=ROWS)return;
    tapCell(i,j);draw();
  });

  const bu=$('#lsu',el),br=$('#lsr',el);
  if(bu)bu.onclick=()=>{if(undo())draw()};
  if(br)br.onclick=()=>{if(restart())draw()};
  loadLevel(0);draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__ls={state:()=>state,level:()=>li,moves:()=>moves,score:()=>score,hit:()=>trace().hit,
    trace:()=>trace(),tap:tapCell,loadLevel,reset:()=>{score=0;loadLevel(0)},
    sol:(k)=>{const L=LV[k||0];return L.sol.map(p=>[p[0],p[1],p[2]])},
    applySol:()=>{const L=lv();L.sol.forEach(p=>{const m=mAt(p[0],p[1]);if(m)m[2]=p[2]});return trace().hit},
    mirrors:()=>lv().m.map(p=>[p[0],p[1],p[2]]),
    cellAt:(px,py)=>[Math.floor((px-OX)/CELL),Math.floor((py-OY)/CELL)],
    geom:{OX,OY,CELL,W,H},check,render:draw,
    off:()=>{loopOn=false},run:()=>{loopOn=true;clock=Date.now()},best:()=>best,undo,restart,hist:()=>hist.length,
    LV:LV.length};
});
