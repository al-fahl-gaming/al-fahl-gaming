/* ===== وصّل المواسير ===== */
add('pipes','وصّل المواسير','⚙️','ألعاب ذكاء','لفّ المواسير لحد ما الماية توصل من الشمال لليمين',el=>{
  const Z=104,PAD=40,TAU=6.2831853;
  const rot=m=>((m<<1)|(m>>3))&15;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let N=5,M,S0,path,start0,end0,moves=0,won=false,anim=[],water=0,gt=0,loopOn=true,last=Date.now(),splash=[],winT=0,best=0,W=0,H=0;
  const bestK=()=>'pi'+(N===5?'5':'6');

  const gen=(n)=>{
    N=n;
    let p=null;
    const walk=()=>{const r0=Math.floor(Math.random()*n);const seen=new Set([r0*n]);const pp=[[r0,0]];
      const go=()=>{const cu=pp[pp.length-1];if(cu[1]===n-1&&pp.length>=n+3)return true;
        const d=[[0,1],[1,0],[-1,0],[0,-1]].sort(()=>Math.random()-.5);
        for(const q of d){const x=cu[0]+q[0],y=cu[1]+q[1];if(x<0||y<0||x>=n||y>=n||seen.has(x*n+y))continue;seen.add(x*n+y);pp.push([x,y]);if(go())return true;pp.pop();seen.delete(x*n+y)}
        return false};
      return go()?pp:null};
    while(!(p=walk()));
    path=p;
    const bit=(a,b)=>a[0]<b[0]?4:a[0]>b[0]?1:a[1]<b[1]?2:8;
    const grid=Array.from({length:n},()=>Array(n).fill(0));
    path.forEach((c,i)=>{let m=0;if(i===0)m|=8;if(i===path.length-1)m|=2;if(i>0)m|=bit(c,path[i-1]);if(i<path.length-1)m|=bit(c,path[i+1]);grid[c[0]][c[1]]=m});
    for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(!grid[r][c])grid[r][c]=[3,5,6,9,10,12,7,11,13,14,5,10][Math.floor(Math.random()*12)];
    S0=grid.map(r=>r.slice());
    start0=path[0];end0=path[path.length-1];
    M=grid.map(r=>r.slice());
    for(let r=0;r<n;r++)for(let c=0;c<n;c++){const k=Math.floor(Math.random()*4);for(let i=0;i<k;i++)M[r][c]=rot(M[r][c])}
    M[start0[0]][0]=S0[start0[0]][0];
    M[end0[0]][n-1]=S0[end0[0]][n-1];
    anim=Array.from({length:n},()=>Array(n).fill(0));
    moves=0;won=false;water=0;splash=[];winT=0;
    best=store.get(bestK(),0)||0;
    upd();
  };

  el.innerHTML=`<div class="panel row" style="justify-content:space-around;gap:4px"><span>اللفات <b class="big" id="pmv">0</b></span><span class="gold">أقل لفات <b class="big" id="pbs">0</b></span></div>
  <div class="row"><canvas id="pvc" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0b1a2e;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="row" style="justify-content:center;gap:8px"><button class="btn sm alt" id="pnw">لغز جديد</button><button class="btn sm alt" id="psz">5×5</button></div>
  <div class="panel" style="text-align:center;font-size:13px">دوس على أي ماسورة تلفّها ٩٠° · وصّل الماية من الشمال لليمين</div>`;
  const cv=$('#pvc'),g=cv.getContext('2d');

  const upd=()=>{const a=$('#pmv',el);if(a)a.textContent=moves;const b=$('#pbs',el);if(b)b.textContent=best||0;const s=$('#psz',el);if(s)s.textContent=N+'×'+N};

  const flow=()=>{
    const f=new Set(),order=new Map(),q=[];
    for(let r=0;r<N;r++)if(M[r][0]&8&&r===start0[0]){q.push([r,0]);f.add(r*N);order.set(r*N,0)}
    let reach=false;
    while(q.length){
      const cur=q.shift(),r=cur[0],c=cur[1],m=M[r][c];
      if(c===N-1&&(m&2)&&r===end0[0])reach=true;
      for(const d of [[-1,0,1,4],[0,1,2,8],[1,0,4,1],[0,-1,8,2]]){
        if(!(m&d[2]))continue;
        const x=r+d[0],y=c+d[1];
        if(x<0||y<0||x>=N||y>=N||f.has(x*N+y))continue;
        if(M[x][y]&d[3]){f.add(x*N+y);order.set(x*N+y,(order.get(r*N+c)||0)+1);q.push([x,y])}
      }
    }
    return {f,order,reach};
  };

  const tileX=c=>PAD+c*Z+Z/2, tileY=r=>PAD+r*Z+Z/2;

  const pipeTile=(m,cx,cy,a,wet,phase)=>{
    g.save();g.translate(cx,cy);g.rotate(a);
    const dirs=[[1,0,-1],[2,1,0],[4,0,1],[8,-1,0]];
    g.lineCap='butt';
    for(const d of dirs){
      if(!(m&d[0]))continue;
      const ex=d[1]*Z/2,ey=d[2]*Z/2;
      g.strokeStyle='#41536b';g.lineWidth=30;g.beginPath();g.moveTo(0,0);g.lineTo(ex,ey);g.stroke();
      const lg=g.createLinearGradient(0,0,ex,ey);lg.addColorStop(0,'#93a7bd');lg.addColorStop(1,'#65788f');
      g.strokeStyle=lg;g.lineWidth=22;g.beginPath();g.moveTo(0,0);g.lineTo(ex,ey);g.stroke();
      g.strokeStyle='rgba(255,255,255,.22)';g.lineWidth=5;
      const ox=d[2]!==0?-6:0, oy=d[1]!==0?-6:0;
      g.beginPath();g.moveTo(ox,oy);g.lineTo(ex*0.9+ox,ey*0.9+oy);g.stroke();
      if(wet){
        g.save();
        g.shadowColor='#35c4ff';g.shadowBlur=16;
        g.strokeStyle='#3fc9ff';g.lineWidth=12;
        g.setLineDash([14,12]);g.lineDashOffset=-phase*40;
        g.beginPath();g.moveTo(0,0);g.lineTo(ex,ey);g.stroke();
        g.setLineDash([]);
        g.strokeStyle='rgba(220,248,255,.85)';g.lineWidth=4;
        g.beginPath();g.moveTo(0,0);g.lineTo(ex*0.86,ey*0.86);g.stroke();
        g.restore();
      }
    }
    const jg=g.createRadialGradient(-5,-6,2,0,0,17);
    jg.addColorStop(0,'#c3d3e4');jg.addColorStop(1,'#6d8098');
    g.fillStyle=jg;g.beginPath();g.arc(0,0,16,0,TAU);g.fill();
    g.fillStyle='#46586e';g.beginPath();g.arc(0,0,9,0,TAU);g.fill();
    if(wet){g.fillStyle='#3fc9ff';g.beginPath();g.arc(0,0,6.5,0,TAU);g.fill()}
    g.restore();
  };

  const drawTap=(x,y)=>{
    g.fillStyle='#2b3c52';g.beginPath();
    if(g.roundRect)g.roundRect(x-20,y-16,26,32,6);else g.rect(x-20,y-16,26,32);
    g.fill();
    g.fillStyle='#8fa2b8';g.beginPath();
    if(g.roundRect)g.roundRect(x-16,y-12,18,24,5);else g.rect(x-16,y-12,18,24);
    g.fill();
    g.strokeStyle='#d9e6f2';g.lineWidth=4;g.beginPath();g.moveTo(x+2,y-18);g.lineTo(x+14,y-18);g.stroke();
    g.fillStyle='rgba(63,201,255,.9)';g.beginPath();g.arc(x+8,y+16,4,0,TAU);g.fill();
  };
  const drawBucket=(x,y,lvl)=>{
    g.save();g.translate(x,y);
    g.fillStyle='#26374d';g.beginPath();
    g.moveTo(-24,-22);g.lineTo(24,-22);g.lineTo(18,24);g.lineTo(-18,24);g.closePath();g.fill();
    g.fillStyle='#3c5169';g.beginPath();
    g.moveTo(-20,-18);g.lineTo(20,-18);g.lineTo(15,20);g.lineTo(-15,20);g.closePath();g.fill();
    const h=Math.max(0,Math.min(1,lvl))*(34);
    if(h>0){
      g.fillStyle='rgba(63,201,255,.85)';g.beginPath();
      const top=-18+(38-h);
      g.moveTo(-19+ (top+18)*0.12, top);g.lineTo(19-(top+18)*0.12, top);g.lineTo(15,20);g.lineTo(-15,20);g.closePath();g.fill();
      g.fillStyle='rgba(220,248,255,.6)';g.fillRect(-18+ (top+18)*0.12, top, 36-(top+18)*0.24, 3);
    }
    g.strokeStyle='#8fa2b8';g.lineWidth=4;g.beginPath();g.moveTo(-26,-22);g.lineTo(26,-22);g.stroke();
    g.restore();
  };

  const pill=(x,y,txt,col,bg,size)=>{
    g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
    g.font='bold '+(size||26)+'px system-ui,-apple-system,sans-serif';
    const tw=g.measureText(txt).width,pw=tw+40,ph=(size||26)*1.7;
    g.fillStyle=bg;g.beginPath();
    if(g.roundRect)g.roundRect(x-pw/2,y-ph/2,pw,ph,ph/2);else g.rect(x-pw/2,y-ph/2,pw,ph);
    g.fill();g.fillStyle=col;g.fillText(txt,x,y+2);
  };

  const draw=()=>{
    const fl=flow();
    g.clearRect(0,0,W,H);
    const bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#0e2038');bg.addColorStop(1,'#081422');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    g.strokeStyle='rgba(120,170,220,.07)';g.lineWidth=1;
    for(let x=PAD;x<=PAD+N*Z;x+=Z){g.beginPath();g.moveTo(x,PAD);g.lineTo(x,PAD+N*Z);g.stroke()}
    for(let y=PAD;y<=PAD+N*Z;y+=Z){g.beginPath();g.moveTo(PAD,y);g.lineTo(PAD+N*Z,y);g.stroke()}
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){
      const wet=fl.f.has(r*N+c);
      g.fillStyle=wet?'rgba(30,80,120,.55)':'rgba(18,38,60,.75)';
      g.beginPath();
      if(g.roundRect)g.roundRect(PAD+c*Z+3,PAD+r*Z+3,Z-6,Z-6,10);else g.rect(PAD+c*Z+3,PAD+r*Z+3,Z-6,Z-6);
      g.fill();
      if(wet){g.strokeStyle='rgba(63,201,255,.22)';g.lineWidth=2;g.stroke()}
    }
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){
      pipeTile(M[r][c],tileX(c),tileY(r),anim[r][c],fl.f.has(r*N+c),gt);
    }
    drawTap(26,tileY(start0[0]));
    drawBucket(W-26,tileY(end0[0]),won?Math.min(1,winT*1.6):0);
    if(won){
      for(const p of splash){
        g.fillStyle='rgba(63,201,255,'+Math.max(0,p.life).toFixed(2)+')';
        g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill();
      }
      pill(W/2,W+23,'الماية وصلت! في '+moves+' لفة','#062b1a','rgba(120,255,190,.92)',26);
    }
  };

  const check=()=>{
    const fl=flow();
    if(fl.reach&&!won){
      won=true;winT=0;
      for(let i=0;i<22;i++)splash.push({x:W-26+rr(-16,16),y:tileY(end0[0])+rr(-20,10),vx:rr(-90,90),vy:rr(-180,-60),r:rr(2,5),life:1});
      if(!best||moves<best){best=moves;store.set(bestK(),best)}
      beep(880,.16);buzz(30);upd();
    }
  };
  const turn=(r,c)=>{
    if(won||r<0||c<0||r>=N||c>=N)return;
    M[r][c]=rot(M[r][c]);anim[r][c]=-TAU/4;moves++;beep(430,.03);upd();check();
  };

  const pos=e=>{const rc=cv.getBoundingClientRect();return [(e.clientX-rc.left)*W/rc.width,(e.clientY-rc.top)*H/rc.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    const p=pos(e);
    const c=Math.floor((p[0]-PAD)/Z),r=Math.floor((p[1]-PAD)/Z);
    turn(r,c);draw();
  });

  const size=(n)=>{gen(n);W=N*Z+PAD*2;H=W+46;cv.width=W;cv.height=H;cv.style.maxWidth='400px';upd();draw()};
  $('#pnw',el).onclick=()=>size(N);
  $('#psz',el).onclick=()=>size(N===5?6:5);

  every(16,()=>{
    const nn=Date.now();const dt=Math.min(.05,(nn-last)/1000);last=nn;
    if(!loopOn)return;
    gt+=dt;
    for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(anim[r][c]<0)anim[r][c]=Math.min(0,anim[r][c]+dt*14);
    if(won){winT+=dt;for(const p of splash){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=900*dt;p.life-=dt*1.1}}
    draw();
  });

  size(5);

  window.__pi={M:()=>M,S0:()=>S0,N:()=>N,moves:()=>moves,won:()=>won,rot,
    click:(r,c)=>turn(r,c),
    solve:()=>{for(let r=0;r<N;r++)for(let c=0;c<N;c++)M[r][c]=S0[r][c];check();draw()},
    flow:()=>flow(),path:()=>path,start0:()=>start0,end0:()=>end0,
    size:(n)=>{size(n);return W},render:draw,
    off:()=>{loopOn=false},run:()=>{loopOn=true;last=Date.now()}};
});
