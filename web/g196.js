/* ===== كسّر الطوب بالكور ===== */
add('ballbricks','طوب وكور','🧱','ألعاب أركيد','صوّب واضرب بكور كتير عشان تكسّر الطوب قبل ما ينزل لتحت',el=>{
  const ok=alive();
  const W=640,H=800,TAU=6.283185,COLS=8,CW=80,RH=62,TOP=110,ROWS=9,LY=740,BR=9;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let grid=[],balls=[],nballs=1,turn=1,lx=320,nlx=null,st='aim',aim=null,fireQ=0,fireAng=0,fireT=0,over=false,fx=[],flash=0,tk=0,score=0,gotPick=0;
  let best=store.get('bbbest',0)||0;
  el.innerHTML=`<div class="panel row" style="justify-content:space-between;gap:4px"><span style="white-space:nowrap">دور <b class="gold" id="bs" style="font-size:19px">1</b></span><span style="white-space:nowrap">كور <b id="bn" style="font-size:17px">1</b></span><span style="white-space:nowrap">أحسن <b class="gold" id="bb" style="font-size:17px">${best||0}</b></span></div><canvas id="bc" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas><div class="panel" id="bm" style="text-align:center;font-size:14px;margin-top:8px">اسحب عشان تحدد الاتجاه وسيب عشان تضرب</div><div id="bend" style="display:none"></div>`;
  const cv=$('#bc'),g=cv.getContext('2d');
  const hud=()=>{const x=$('#bs');if(x)x.textContent=turn;const y=$('#bn');if(y)y.textContent=nballs;const z=$('#bb');if(z)z.textContent=best||0};
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;
  (()=>{
    const b=bg.getContext('2d');
    const gr=b.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#1b2a4e');gr.addColorStop(1,'#0c1226');
    b.fillStyle=gr;b.fillRect(0,0,W,H);
    b.fillStyle='rgba(255,90,90,.18)';b.fillRect(0,TOP+ROWS*RH-4,W,6);
    b.fillStyle='#2a3558';b.fillRect(0,LY+14,W,H);
  })();
  const colr=h=>{const c=['#4aa3ff','#5ee08a','#ffd23a','#ff9a3c','#ff5a6a','#c77dff'];return c[Math.min(5,Math.floor((h-1)/8))]};
  const newRow=()=>{
    const row=[];for(let c=0;c<COLS;c++)row.push(null);
    let n=2+Math.floor(rr(3));let cols=[...Array(COLS).keys()].sort(()=>Math.random()-.5).slice(0,n);
    for(const c of cols){const hp=Math.max(1,Math.round(turn*rr(0.8,1.6)));row[c]={hp,pick:0,bomb:turn>=3&&Math.random()<0.14}}
    const free=[...Array(COLS).keys()].filter(c=>!row[c]);
    if(free.length&&Math.random()<0.6)row[free[Math.floor(rr(free.length))]]={hp:0,pick:1};
    grid.unshift(row);
  };
  const init=()=>{grid=[];for(let i=0;i<ROWS+1;i++){const e=[];for(let c=0;c<COLS;c++)e.push(null);grid.push(e)}turn=1;nballs=1;balls=[];lx=320;nlx=null;st='aim';aim=null;over=false;fx=[];score=0;newRow();while(grid.length>ROWS+1)grid.pop();hud()};
  const rowY=r=>TOP+r*RH;
  const paint=()=>{
    g.drawImage(bg,0,0);
    for(let r=0;r<grid.length;r++)for(let c=0;c<COLS;c++){
      const b=grid[r][c];if(!b)continue;
      const x=c*CW,y=rowY(r);
      if(b.pick){g.fillStyle='#5ee08a';g.beginPath();g.arc(x+CW/2,y+RH/2,16,0,TAU);g.fill();g.strokeStyle='#fff';g.lineWidth=3;g.stroke();g.fillStyle='#fff';g.fillRect(x+CW/2-8,y+RH/2-2,16,4);g.fillRect(x+CW/2-2,y+RH/2-8,4,16);continue}
      g.fillStyle=b.bomb?'#3a3a48':colr(b.hp);g.fillRect(x+4,y+4,CW-8,RH-8);
      g.fillStyle='rgba(255,255,255,.25)';g.fillRect(x+4,y+4,CW-8,10);
      g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=3;g.strokeRect(x+4,y+4,CW-8,RH-8);
      if(b.bomb){g.fillStyle='#ff5a3a';g.beginPath();g.arc(x+CW-16,y+16,7,0,TAU);g.fill()}
      g.fillStyle='#fff';g.font='bold 28px system-ui';g.textAlign='center';g.fillText(String(b.hp),x+CW/2,y+RH/2+10);
    }
    if(st==='aim'&&aim!==null){
      g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=4;g.setLineDash([10,12]);g.beginPath();
      let x=lx,y=LY,dx=Math.cos(aim),dy=Math.sin(aim);g.moveTo(x,y);
      for(let k=0;k<2;k++){
        let t=1e9;if(dy<0)t=(y-(TOP-30))/-dy;let tx=dx>0?(W-BR-x)/dx:dx<0?(BR-x)/dx:1e9;
        const tt=Math.min(t,tx);x+=dx*tt;y+=dy*tt;g.lineTo(x,y);if(tx<t){dx=-dx}else break;
      }
      g.stroke();g.setLineDash([]);
    }
    for(const b of balls){g.fillStyle='#fff';g.beginPath();g.arc(b.x,b.y,BR,0,TAU);g.fill();g.strokeStyle='#6bd4ff';g.lineWidth=3;g.stroke()}
    if(st==='aim'||st==='fire'){g.fillStyle='#fff';g.beginPath();g.arc(lx,LY,BR+2,0,TAU);g.fill();g.fillStyle='#fff';g.font='bold 24px system-ui';g.textAlign='center';g.fillText('x'+(nballs-(st==='fire'?balls.length*0:0)),lx,LY+40)}
    for(const f of fx){g.globalAlpha=Math.min(1,f.t/10);g.fillStyle=f.c;g.fillRect(f.x,f.y,6,6)}
    g.globalAlpha=1;
    if(flash>0){g.fillStyle='rgba(255,40,40,'+(flash/16*0.4)+')';g.fillRect(0,0,W,H)}
  };
  const finish=()=>{
    over=true;
    if(turn>best){best=turn;store.set('bbbest',best)}
    hud();flash=16;beep(150,.35);buzz(90);
    const m=$('#bm');if(m)m.style.display='none';
    const p=$('#bend');
    if(p){
      p.style.display='block';p.className='panel';
      p.innerHTML='<div style="text-align:center;font-size:19px;font-weight:800">الطوب وصل لتحت</div><div style="text-align:center;font-size:15px;opacity:.85;margin:4px 0 10px">وصلت للدور '+turn+' — كسرت '+score+' طوبة'+(turn>=best&&turn>1?' 🏆 رقم قياسي':'')+'</div><button class="btn" id="br">العب تاني</button>';
      const b=$('#br');if(b)b.onclick=()=>openGame('ballbricks');
    }
  };
  const hitBrick=(b,x,y)=>{
    if(b.pick){b.hp=0;b.pick=0;gotPick++;beep(1100,.06);return}
    b.hp--;score++;beep(500+Math.min(500,b.hp*20),.03);
    for(let i=0;i<3;i++)fx.push({x,y,vx:rr(-3,3),vy:rr(-3,1),t:12,c:colr(b.hp+1)});
  };
  const boom=(r,c)=>{
    beep(120,.2);buzz(40);
    for(let i=0;i<14;i++)fx.push({x:c*CW+CW/2,y:rowY(r)+RH/2,vx:rr(-6,6),vy:rr(-6,2),t:20,c:'#ff9a3c'});
    for(const [dr,dc] of [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[-1,1],[1,-1],[1,1]]){
      const rr2=r+dr,cc=c+dc;if(rr2<0||rr2>=grid.length||cc<0||cc>=COLS)continue;
      const n=grid[rr2][cc];if(!n||n.pick)continue;
      n.hp-=3;score+=1;if(n.hp<=0){grid[rr2][cc]=null}
    }
  };
  const moveBall=(b)=>{
    b.x+=b.vx;b.y+=b.vy;
    if(b.x<BR){b.x=BR;b.vx=Math.abs(b.vx)}if(b.x>W-BR){b.x=W-BR;b.vx=-Math.abs(b.vx)}
    if(b.y<TOP-30+BR){b.y=TOP-30+BR;b.vy=Math.abs(b.vy)}
    const c0=Math.max(0,Math.floor((b.x-BR)/CW)),c1=Math.min(COLS-1,Math.floor((b.x+BR)/CW));
    const r0=Math.max(0,Math.floor((b.y-BR-TOP)/RH)),r1=Math.min(grid.length-1,Math.floor((b.y+BR-TOP)/RH));
    for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++){
      const k=grid[r][c];if(!k)continue;
      if(k.pick){if(Math.hypot(b.x-(c*CW+CW/2),b.y-(rowY(r)+RH/2))<16+BR){hitBrick(k,b.x,b.y);grid[r][c]=null}continue}
      const x0=c*CW+4,x1=c*CW+CW-4,y0=rowY(r)+4,y1=rowY(r)+RH-4;
      const nx=Math.max(x0,Math.min(b.x,x1)),ny=Math.max(y0,Math.min(b.y,y1));
      const dx=b.x-nx,dy=b.y-ny;
      if(dx*dx+dy*dy<BR*BR){
        const ox=BR-Math.abs(dx),oy=BR-Math.abs(dy);
        if(dx===0&&dy===0){b.vy=-b.vy}
        else if(Math.abs(dx)>Math.abs(dy)){b.vx=dx>0?Math.abs(b.vx):-Math.abs(b.vx);b.x+=dx>0?ox:-ox}
        else{b.vy=dy>0?Math.abs(b.vy):-Math.abs(b.vy);b.y+=dy>0?oy:-oy}
        hitBrick(k,b.x,b.y);if(k.hp<=0){grid[r][c]=null;if(k.bomb)boom(r,c)}
      }
    }
  };
  const endTurn=()=>{
    nballs+=gotPick;gotPick=0;
    if(nlx!==null)lx=nlx;nlx=null;
    turn++;
    // push rows down: add new row at top
    newRow();
    while(grid.length>ROWS+1)grid.pop();
    // check bottom reach
    const last=grid.length-1;
    for(let r=ROWS;r<grid.length;r++){if(grid[r]&&grid[r].some(b=>b&&!b.pick&&b.hp>0)){finish();return}}
    st='aim';hud();
  };
  const step=()=>{
    tk++;
    for(const f of fx){f.x+=f.vx;f.y+=f.vy;f.vy+=0.25;f.t--}
    fx=fx.filter(f=>f.t>0);
    if(flash>0)flash--;
    if(over)return;
    if(st==='fire'){
      fireT--;
      if(fireQ>0&&fireT<=0){balls.push({x:lx,y:LY,vx:Math.cos(fireAng)*13,vy:Math.sin(fireAng)*13});fireQ--;fireT=5}
      for(let s=0;s<2;s++)for(const b of balls){
        const sv=b.vx,sw=b.vy;b.vx/=2;b.vy/=2;
        moveBall(b);b.vx*=2;b.vy*=2;
      }
      balls=balls.filter(b=>{if(b.y>=LY&&b.vy>0){if(nlx===null)nlx=Math.max(BR,Math.min(W-BR,b.x));return false}return true});
      if(fireQ===0&&balls.length===0)endTurn();
    }
  };
  const fire=ang=>{
    if(over||st!=='aim')return;
    if(Math.sin(ang)>-0.12)return;
    st='fire';fireAng=ang;fireQ=nballs;fireT=0;balls=[];nlx=null;aim=null;
  };
  const angOf=(x,y)=>Math.atan2(y-LY,x-lx);
  let down=false;
  const pt=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  cv.addEventListener('pointerdown',e=>{if(st!=='aim'||over)return;down=true;const [x,y]=pt(e);aim=angOf(x,y);if(e.preventDefault)e.preventDefault()});
  cv.addEventListener('pointermove',e=>{if(!down||st!=='aim')return;const [x,y]=pt(e);aim=angOf(x,y)});
  const up=()=>{if(!down)return;down=false;if(aim!==null&&st==='aim')fire(aim);aim=null};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  let loopOn=true;
  window.__bb=()=>({turn:()=>turn,balls:()=>nballs,over:()=>over,st:()=>st,score:()=>score,boom:(r,c)=>boom(r,c),setBomb:(r,c)=>{grid[r][c]={hp:1,pick:0,bomb:true}},setBrick:(r,c,h)=>{grid[r][c]={hp:h,pick:0}},cell:(r,c)=>grid[r][c]&&grid[r][c].hp,
    step:n=>{for(let i=0;i<n;i++)step();paint()},
    shootAt:(x,y)=>fire(angOf(x,y)),
    pilot:n=>{let k=0;while(k<n&&!over){
      if(st==='aim'){
        // aim at a random brick in the grid
        let t=null;for(let r=grid.length-1;r>=0&&!t;r--)for(let c=0;c<COLS;c++){const b=grid[r][c];if(b&&!b.pick&&Math.random()<0.4){t=[c*CW+CW/2,rowY(r)+RH/2];break}}
        if(!t)t=[320+rr(-200,200),300];
        fire(angOf(t[0],t[1]));
      }
      step();k++}paint()},
    render:()=>paint(),off:()=>{loopOn=false}});
  init();paint();
  every(16,()=>{if(!loopOn)return;step();paint()});
});
