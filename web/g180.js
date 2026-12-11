/* ===== دمج الفواكه ===== */
add('merge','دمج الفواكه','🍉','ألعاب مهارة','نزّل الفاكهة وادمج اتنين زي بعض يطلعوا فاكهة أكبر — متخلّيش الكومة توصل للخط',el=>{
  const ok=alive();
  const W=640,H=820,L=34,R=606,FLOOR=790,LINE=170,DROPY=96;
  const RAD=[17,25,33,42,53,66,81,98];
  const COL=['#e8344a','#ff6f8a','#8e5bd6','#ff9a2e','#d92b3a','#ffb38a','#ffd23a','#4fc464'];
  const PTS=[1,3,6,10,15,21,28,40];
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let fr=[],score=0,over=false,aimx=W/2,cool=0,cur=0,nxt=0,loopOn=true,hold=false,mergeFx=[],maxLv=0,idc=0;
  let best=store.get('mergebest',0)||0;
  el.innerHTML=`<div class="panel row" style="justify-content:space-between;gap:4px"><span style="white-space:nowrap">نتيجة <b class="gold" id="ms" style="font-size:19px">0</b></span><span style="white-space:nowrap">أكبر فاكهة <b id="mx" style="font-size:17px">1</b>/8</span><span style="white-space:nowrap">أحسن <b class="gold" id="mb" style="font-size:17px">${best||0}</b></span></div><canvas id="mc" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas><div class="panel" id="mm" style="text-align:center;font-size:14px;margin-top:8px">حرّك صباعك وسيبه عشان تنزّل الفاكهة، وادمج الزي بعض</div><div id="mend" style="display:none"></div>`;
  const cv=$('#mc'),g=cv.getContext('2d');
  const hud=()=>{const a=$('#ms');if(a)a.textContent=score;const b=$('#mb');if(b)b.textContent=best||0;const c=$('#mx');if(c)c.textContent=maxLv+1};
  const pick=()=>{const r=Math.random();return r<0.38?0:r<0.7?1:r<0.9?2:3};
  /* ---- cached background ---- */
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;
  (()=>{
    const b=bg.getContext('2d');
    const gr=b.createLinearGradient(0,0,0,H);
    gr.addColorStop(0,'#ffe9c4');gr.addColorStop(1,'#ffc98a');
    b.fillStyle=gr;b.fillRect(0,0,W,H);
    b.fillStyle='rgba(255,255,255,.35)';
    for(let i=0;i<14;i++){b.beginPath();b.arc((i*97)%W,(i*131)%H,18+(i%4)*9,0,7);b.fill()}
    // jar
    const jg=b.createLinearGradient(L,0,R,0);
    jg.addColorStop(0,'rgba(255,255,255,.55)');jg.addColorStop(.5,'rgba(255,255,255,.28)');jg.addColorStop(1,'rgba(255,255,255,.5)');
    b.fillStyle=jg;b.beginPath();b.roundRect(L-10,LINE-60,R-L+20,FLOOR-LINE+76,[10,10,34,34]);b.fill();
    b.strokeStyle='rgba(120,80,40,.55)';b.lineWidth=8;b.lineJoin='round';
    b.beginPath();b.moveTo(L-5,LINE-60);b.lineTo(L-5,FLOOR+10);b.lineTo(R+5,FLOOR+10);b.lineTo(R+5,LINE-60);b.stroke();
    b.fillStyle='rgba(120,80,40,.15)';b.fillRect(L,FLOOR,R-L,12);
    // danger line
    b.strokeStyle='rgba(220,60,60,.7)';b.lineWidth=3;b.setLineDash([14,10]);
    b.beginPath();b.moveTo(L,LINE);b.lineTo(R,LINE);b.stroke();b.setLineDash([]);
  })();
  /* ---- fruit drawing ---- */
  const drawFruit=(x,y,lv,r,a)=>{
    g.save();g.translate(x,y);if(a)g.rotate(a);
    const gr=g.createRadialGradient(-r*0.35,-r*0.4,r*0.1,0,0,r*1.05);
    gr.addColorStop(0,'#fff');gr.addColorStop(.12,COL[lv]);gr.addColorStop(1,COL[lv]);
    g.fillStyle=COL[lv];g.beginPath();g.arc(0,0,r,0,7);g.fill();
    const sh=g.createRadialGradient(r*0.3,r*0.35,r*0.2,0,0,r);
    sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(60,0,20,.28)');
    g.fillStyle=sh;g.beginPath();g.arc(0,0,r,0,7);g.fill();
    // features
    g.lineCap='round';
    if(lv===0){g.strokeStyle='#4a7c2a';g.lineWidth=Math.max(2,r*0.14);g.beginPath();g.moveTo(0,-r*0.9);g.quadraticCurveTo(r*0.3,-r*1.5,r*0.7,-r*1.45);g.stroke()}
    if(lv===1){g.fillStyle='#ffe58a';for(let i=0;i<7;i++){const t=i*0.9;g.beginPath();g.ellipse(Math.cos(t)*r*0.55,Math.sin(t*1.3)*r*0.55+r*0.05,r*0.05,r*0.08,0,0,7);g.fill()}
      g.fillStyle='#3fae4f';g.beginPath();g.moveTo(0,-r*0.9);g.lineTo(r*0.4,-r*1.2);g.lineTo(0,-r*1.1);g.lineTo(-r*0.4,-r*1.2);g.closePath();g.fill()}
    if(lv===2){g.fillStyle='rgba(255,255,255,.22)';for(let i=0;i<9;i++){g.beginPath();g.arc((i%3-1)*r*0.5,(Math.floor(i/3)-1)*r*0.5-r*0.1,r*0.17,0,7);g.fill()}
      g.strokeStyle='#4a7c2a';g.lineWidth=Math.max(2,r*0.12);g.beginPath();g.moveTo(0,-r*0.95);g.lineTo(r*0.1,-r*1.25);g.stroke()}
    if(lv===3){g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=2;for(let i=0;i<4;i++){g.beginPath();g.arc(0,0,r*(0.35+i*0.15),0.2+i,0.9+i);g.stroke()}
      g.fillStyle='#3fae4f';g.beginPath();g.ellipse(0,-r*0.92,r*0.16,r*0.1,0,0,7);g.fill()}
    if(lv===4){g.strokeStyle='#6b4a2a';g.lineWidth=Math.max(2,r*0.1);g.beginPath();g.moveTo(0,-r*0.85);g.lineTo(r*0.08,-r*1.2);g.stroke();
      g.fillStyle='#3fae4f';g.beginPath();g.ellipse(r*0.35,-r*1.05,r*0.28,r*0.13,-0.5,0,7);g.fill()}
    if(lv===5){g.strokeStyle='rgba(200,90,60,.5)';g.lineWidth=Math.max(2,r*0.07);g.beginPath();g.arc(r*0.25,0,r*0.82,Math.PI*0.65,Math.PI*1.35);g.stroke();
      g.fillStyle='#3fae4f';g.beginPath();g.ellipse(-r*0.1,-r*1.0,r*0.3,r*0.13,-0.4,0,7);g.fill()}
    if(lv===6){g.save();g.beginPath();g.arc(0,0,r,0,7);g.clip();g.strokeStyle='rgba(160,110,0,.45)';g.lineWidth=2;for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(i*r*0.28-r,-r);g.lineTo(i*r*0.28+r,r);g.stroke();g.beginPath();g.moveTo(i*r*0.28+r,-r);g.lineTo(i*r*0.28-r,r);g.stroke()}
      g.restore();g.fillStyle='#3fae4f';for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(i*r*0.22-r*0.1,-r*0.9);g.lineTo(i*r*0.35,-r*1.45);g.lineTo(i*r*0.22+r*0.1,-r*0.9);g.closePath();g.fill()}}
    if(lv===7){g.fillStyle='rgba(20,100,40,.55)';for(let i=-2;i<=2;i++){g.beginPath();g.ellipse(i*r*0.32,0,r*0.1,r*0.95,0,0,7);g.fill()}}
    // face
    const ey=-r*0.05,ex=r*0.3;
    g.fillStyle='#2a1a1a';g.beginPath();g.arc(-ex,ey,Math.max(1.6,r*0.1),0,7);g.arc(ex,ey,Math.max(1.6,r*0.1),0,7);g.fill();
    g.fillStyle='#fff';g.beginPath();g.arc(-ex-r*0.03,ey-r*0.03,Math.max(.7,r*0.035),0,7);g.arc(ex-r*0.03,ey-r*0.03,Math.max(.7,r*0.035),0,7);g.fill();
    g.strokeStyle='#2a1a1a';g.lineWidth=Math.max(1.5,r*0.05);g.beginPath();g.arc(0,ey+r*0.14,r*0.14,0.15,Math.PI-0.15);g.stroke();
    // glossy highlight
    g.fillStyle='rgba(255,255,255,.42)';g.beginPath();g.ellipse(-r*0.4,-r*0.45,r*0.2,r*0.12,-0.7,0,7);g.fill();
    g.restore();
  };
  const paint=()=>{
    g.drawImage(bg,0,0);
    // aim guide + held fruit
    if(!over&&cool<=0){
      g.strokeStyle='rgba(120,80,40,.35)';g.lineWidth=2;g.setLineDash([6,8]);
      g.beginPath();g.moveTo(aimx,DROPY+RAD[cur]);g.lineTo(aimx,FLOOR);g.stroke();g.setLineDash([]);
    }
    if(!over)drawFruit(aimx,DROPY,cur,RAD[cur],0);
    for(const f of fr)drawFruit(f.x,f.y,f.lv,RAD[f.lv],f.a);
    for(const m of mergeFx){
      g.globalAlpha=Math.max(0,m.t/14);g.strokeStyle='#fff';g.lineWidth=5;
      g.beginPath();g.arc(m.x,m.y,m.r*(1+(14-m.t)*0.05),0,7);g.stroke();g.globalAlpha=1;
    }
    // next preview
    g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.roundRect(W-118,16,100,66,14);g.fill();
    g.fillStyle='#6b4a2a';g.font='bold 17px system-ui';g.textAlign='center';g.fillText('الجاية',W-68,36);
    drawFruit(W-68,60,nxt,Math.min(RAD[nxt],16),0);
    if(over){g.fillStyle='rgba(30,10,0,.45)';g.fillRect(0,0,W,H)}
  };
  /* ---- physics ---- */
  const addFruit=(x,y,lv,vx,vy)=>{fr.push({x:x,y:y,vx:vx||0,vy:vy||0,lv:lv,a:0,va:0,age:0,id:++idc,out:0})};
  const step=()=>{
    if(cool>0)cool--;
    mergeFx=mergeFx.filter(m=>{m.t--;return m.t>0});
    if(over)return;
    for(const f of fr){
      f.age++;f.vy+=0.42;f.vx*=0.995;f.vy*=0.995;
      f.x+=f.vx;f.y+=f.vy;f.a+=f.va;f.va*=0.97;
    }
    for(let it=0;it<5;it++){
      for(const f of fr){
        const r=RAD[f.lv];
        if(f.x<L+r){f.x=L+r;if(f.vx<0)f.vx*=-0.2}
        if(f.x>R-r){f.x=R-r;if(f.vx>0)f.vx*=-0.2}
        if(f.y>FLOOR-r){f.y=FLOOR-r;if(f.vy>0)f.vy*=-0.12;f.vx*=0.9;f.va=f.vx/r}
      }
      for(let i=0;i<fr.length;i++){
        for(let j=i+1;j<fr.length;j++){
          const a=fr[i],b=fr[j];
          if(!a||!b||a.dead||b.dead)continue;
          const dx=b.x-a.x,dy=b.y-a.y,rs=RAD[a.lv]+RAD[b.lv];
          const d2=dx*dx+dy*dy;
          if(d2>=rs*rs)continue;
          const d=Math.sqrt(d2)||0.001;
          if(a.lv===b.lv&&a.lv<7){
            const nl=a.lv+1;
            a.dead=b.dead=true;
            const mx=(a.x+b.x)/2,my=(a.y+b.y)/2;
            const nf={x:mx,y:my,vx:(a.vx+b.vx)/2,vy:(a.vy+b.vy)/2-0.5,lv:nl,a:0,va:0,age:30,id:++idc,out:0};
            fr.push(nf);
            score+=PTS[nl];maxLv=Math.max(maxLv,nl);
            mergeFx.push({x:mx,y:my,r:RAD[nl],t:14});
            beep(420+nl*70,.07);hud();
            continue;
          }
          if(a.lv===b.lv&&a.lv===7){/* two watermelons just bounce */}
          const nx=dx/d,ny=dy/d,ov=(rs-d)/2;
          const ma=RAD[a.lv]*RAD[a.lv],mb=RAD[b.lv]*RAD[b.lv],tm=ma+mb;
          a.x-=nx*ov*(mb/tm)*2;a.y-=ny*ov*(mb/tm)*2;
          b.x+=nx*ov*(ma/tm)*2;b.y+=ny*ov*(ma/tm)*2;
          const rvx=b.vx-a.vx,rvy=b.vy-a.vy,vn=rvx*nx+rvy*ny;
          if(vn<0){
            const jn=-(1.08)*vn/(1/ma+1/mb);
            a.vx-=jn*nx/ma;a.vy-=jn*ny/ma;b.vx+=jn*nx/mb;b.vy+=jn*ny/mb;
          }
        }
      }
      fr=fr.filter(f=>!f.dead);
    }
    // rest damping
    for(const f of fr){if(Math.abs(f.vx)<0.04)f.vx=0;if(Math.abs(f.vy)<0.06&&f.y>FLOOR-RAD[f.lv]-1)f.vy=0}
    // game over check
    let danger=false;
    for(const f of fr){
      if(f.age>70&&f.y-RAD[f.lv]<LINE){f.out++;danger=true}else f.out=0;
      if(f.out>110){finish();return}
    }
  };
  const finish=()=>{
    over=true;
    if(score>best){best=score;store.set('mergebest',best)}
    hud();
    const m=$('#mm');if(m)m.style.display='none';
    const p=$('#mend');
    if(p){
      p.style.display='block';p.className='panel';
      p.innerHTML='<div style="text-align:center;font-size:19px;font-weight:800">الكومة وصلت للخط</div><div style="text-align:center;font-size:15px;opacity:.85;margin:4px 0 10px">نتيجتك '+score+' — أكبر فاكهة وصلتلها '+(maxLv+1)+' من 8'+(score>=best&&score>0?' (أحسن نتيجة!)':'')+'</div><button class="btn" id="mrep">العب تاني</button>';
      const b=$('#mrep');if(b)b.onclick=()=>openGame('merge');
    }
    beep(260,.3);buzz(60);
  };
  const dropIt=()=>{
    if(over||cool>0)return;
    addFruit(aimx,DROPY,cur,0,1.5);
    cur=nxt;nxt=pick();cool=26;beep(300,.04);
  };
  const clampX=x=>{const r=RAD[cur];return Math.max(L+r,Math.min(R-r,x))};
  const px=e=>{const r=cv.getBoundingClientRect();return clampX((e.clientX-r.left)*W/r.width)};
  cv.addEventListener('pointerdown',e=>{hold=true;aimx=px(e);if(e.preventDefault)e.preventDefault()});
  cv.addEventListener('pointermove',e=>{if(hold||e.buttons){aimx=px(e)}if(e.preventDefault)e.preventDefault()});
  cv.addEventListener('pointerup',e=>{if(hold){aimx=px(e);dropIt()}hold=false;if(e.preventDefault)e.preventDefault()});
  cv.addEventListener('pointercancel',()=>{hold=false});
  cv.addEventListener('click',()=>{if(over)openGame('merge')});
  window.__merge=()=>({score:()=>score,over:()=>over,best:()=>best,maxLv:()=>maxLv,cur:()=>cur,nxt:()=>nxt,
    fruits:()=>fr.map(f=>({x:Math.round(f.x),y:Math.round(f.y),lv:f.lv})),
    setCur:l=>{cur=l},aim:x=>{aimx=clampX(x)},drop:()=>{cool=0;dropIt()},
    add:(x,y,lv)=>addFruit(x,y,lv,0,0),clear:()=>{fr=[]},
    step:n=>{for(let i=0;i<n;i++)step();paint()},render:()=>paint(),off:()=>{loopOn=false},floor:FLOOR,line:LINE});
  const init=()=>{
    fr=[];score=0;over=false;cool=0;maxLv=0;cur=pick();nxt=pick();aimx=W/2;
    hud();paint();
    every(16,()=>{if(!loopOn)return;step();paint()});
  };
  init();
});
