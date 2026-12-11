/* ===== ميني جولف ===== */
add('minigolf','ميني جولف (٩ حفر)','⛳','ألعاب أركيد','9 حفر ميني جولف: اسحب الكرة لورا وسيبها تروح ناحية الحفرة، عدّي الحوائط والرملة بأقل ضربات',el=>{
  const ok=alive();
  const W=640,H=760;
  const R=9,CUP=15,FR=0.972,MAXV=18;
  const best=store.get('golfbest',0);
  const HOLES=[
    {par:2,tee:[320,690],cup:[320,110],walls:[],sand:[]},
    {par:3,tee:[110,690],cup:[520,110],walls:[[300,180,34,380]],sand:[[80,300,120,150]]},
    {par:3,tee:[320,690],cup:[320,100],walls:[[24,320,240,30],[376,320,240,30]],sand:[]},
    {par:3,tee:[320,690],cup:[320,300],walls:[[180,180,20,140],[180,180,180,20],[440,180,20,140],[260,300,20,110],[360,300,20,110],[260,400,120,20]],sand:[[210,220,90,60],[340,220,90,60]]},
    {par:4,tee:[90,690],cup:[560,110],walls:[[24,520,420,26],[200,320,416,26]],sand:[[80,380,140,110]]},
    {par:3,tee:[320,690],cup:[320,120],walls:[[270,440,30,30],[340,440,30,30],[270,360,100,20]],sand:[[150,420,90,90],[400,420,90,90]]},
    {par:4,tee:[100,110],cup:[540,650],walls:[[300,300,316,34],[24,560,300,26]],sand:[[380,380,150,120]]},
    {par:3,tee:[320,690],cup:[320,110],walls:[[240,400,26,190],[374,400,26,190]],sand:[]},
    {par:4,tee:[320,700],cup:[320,90],walls:[[24,480,200,26],[416,480,200,26],[280,300,80,26]],sand:[[60,200,110,110],[470,200,110,110],[270,150,100,80]]}
  ];
  const N=HOLES.length;
  let hole,strokes,total,state,bx,by,vx,vy,over,dragging,dx0,dy0,px0,py0,sunkT,msgT;
  let walls,sand,tee,cup,par;
  const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  el.innerHTML=`<div class="panel row" style="justify-content:space-between;gap:6px"><span>الحفرة <b class="gold big" id="gh">1</b></span><span>بار <b class="big" id="gp">2</b></span><span>ضربات <b class="big" id="gs">0</b></span><span>المجموع <b class="gold big" id="gt">0</b></span></div><div class="panel" id="gm" style="text-align:center">اسحب الكرة لورا وسيب</div><canvas id="gc" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas><div id="gend" style="display:none"></div>`;
  const cv=$('#gc'),g=cv.getContext('2d');
  const hud=()=>{
    const a=$('#gh');if(a)a.textContent=Math.min(hole+1,N)+'/'+N;
    const b=$('#gp');if(b)b.textContent=par;
    const c=$('#gs');if(c)c.textContent=strokes;
    const d=$('#gt');if(d)d.textContent=total;
  };
  const msg=t=>{const m=$('#gm');if(m)m.textContent=t};
  const inSand=(x,y)=>sand.some(s=>x>s[0]&&x<s[0]+s[2]&&y>s[1]&&y<s[1]+s[3]);
  const paint=()=>{
    const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#0a1a12');bg.addColorStop(1,'#050d09');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=24;
    g.fillStyle='#2a8a52';rr(g,10,10,W-20,H-20,30);g.fill();g.restore();
    const gr=g.createRadialGradient(W/2,H/2,60,W/2,H/2,H*0.75);
    gr.addColorStop(0,'#2f9c5d');gr.addColorStop(1,'#1b6b3c');
    g.fillStyle=gr;rr(g,22,22,W-44,H-44,24);g.fill();
    g.strokeStyle='rgba(255,255,255,.10)';g.lineWidth=2;
    for(let i=0;i<26;i++){const y=40+i*28;g.beginPath();g.moveTo(24,y);g.lineTo(W-24,y);g.stroke()}
    sand.forEach(s=>{
      g.fillStyle='#e6d3a0';rr(g,s[0],s[1],s[2],s[3],12);g.fill();
      g.fillStyle='rgba(190,165,110,.55)';
      for(let i=0;i<26;i++){const x=s[0]+6+((i*37)%(s[2]-12)),y=s[1]+6+((i*53)%(s[3]-12));g.beginPath();g.arc(x,y,1.8,0,7);g.fill()}
    });
    walls.forEach(w=>{
      g.fillStyle='rgba(0,0,0,.28)';rr(g,w[0]+3,w[1]+4,w[2],w[3],8);g.fill();
      const wg=g.createLinearGradient(0,w[1],0,w[1]+w[3]);
      wg.addColorStop(0,'#6b4c28');wg.addColorStop(1,'#3a2712');
      g.fillStyle=wg;rr(g,w[0],w[1],w[2],w[3],8);g.fill();
      g.strokeStyle='rgba(255,215,140,.35)';g.lineWidth=2;rr(g,w[0]+1,w[1]+1,w[2]-2,w[3]-2,7);g.stroke();
    });
    g.fillStyle='#0c2a18';g.beginPath();g.arc(cup[0],cup[1],CUP,0,7);g.fill();
    g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2.5;g.beginPath();g.arc(cup[0],cup[1],CUP,0,7);g.stroke();
    g.strokeStyle='#e8eef7';g.lineWidth=3;g.beginPath();g.moveTo(cup[0],cup[1]);g.lineTo(cup[0],cup[1]-56);g.stroke();
    g.fillStyle='#ff5252';g.beginPath();g.moveTo(cup[0],cup[1]-56);g.lineTo(cup[0]+34,cup[1]-46);g.lineTo(cup[0],cup[1]-36);g.closePath();g.fill();
    if(dragging){
      const ddx=bx-px0,ddy=by-py0,dm=Math.hypot(ddx,ddy)||1;
      const ux=ddx/dm,uy=ddy/dm,len=46+Math.min(80,dm*0.45);
      g.save();g.setLineDash([9,9]);g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=3;
      g.beginPath();g.moveTo(bx+ux*12,by+uy*12);g.lineTo(bx+ux*len,by+uy*len);g.stroke();g.restore();
      g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(bx+ux*len,by+uy*len,5,0,7);g.fill();
      const pw=Math.min(1,Math.hypot(px0-bx,py0-by)/(MAXV/0.9));
      g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=10;rr(g,W/2-90,H-52,180,14,7);g.stroke();
      g.fillStyle=pw>0.75?'#ff5252':pw>0.4?'#ffd93d':'#4dff87';rr(g,W/2-90,H-52,180*pw,14,7);g.fill();
      g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=2.5;rr(g,W/2-90,H-52,180,14,7);g.stroke();
    }
    g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=8;g.shadowOffsetY=3;
    g.fillStyle='#fbfdff';g.beginPath();g.arc(bx,by,R,0,7);g.fill();g.restore();
    g.fillStyle='rgba(150,170,190,.45)';
    for(let i=0;i<4;i++){const a=i*1.7;g.beginPath();g.arc(bx+Math.cos(a)*R*0.42,by+Math.sin(a)*R*0.42,1.6,0,7);g.fill()}
    g.strokeStyle='rgba(120,140,165,.7)';g.lineWidth=1.6;g.beginPath();g.arc(bx,by,R,0,7);g.stroke();
    if(msgT>0){
      g.save();g.globalAlpha=Math.min(1,msgT/20);g.textAlign='center';g.textBaseline='middle';g.direction='rtl';
      g.fillStyle='#ffd93d';g.font='bold 40px system-ui,sans-serif';
      g.fillText(state==='sunk'?'دخلت!':'',W/2,H/2-40);
      g.restore();
    }
    if(state==='done'){
      g.fillStyle='rgba(4,10,8,.86)';rr(g,0,0,W,H,26);g.fill();
      g.textAlign='center';g.textBaseline='middle';g.direction='rtl';
      g.fillStyle='#ffd93d';g.font='bold 42px system-ui,sans-serif';
      g.fillText('خلصت الـ 9 حفر',W/2,H/2-80);
      g.fillStyle='#fff';g.font='bold 64px system-ui,sans-serif';g.direction='ltr';
      g.fillText(String(total),W/2,H/2+6);
      g.direction='rtl';g.fillStyle='rgba(255,255,255,.8)';g.font='bold 26px system-ui,sans-serif';
      g.fillText('ضربة في المجموع',W/2,H/2+76);
      g.direction='ltr';g.textAlign='left';g.textBaseline='alphabetic';
    }
  };
  const load=()=>{
    const h=HOLES[hole];
    tee=h.tee;cup=h.cup;par=h.par;
    walls=h.walls.map(w=>w.slice());
    sand=h.sand.map(s=>s.slice());
    bx=tee[0];by=tee[1];vx=0;vy=0;strokes=0;state='ready';dragging=false;
    hud();paint();
  };
  const nextHole=()=>{
    hole++;
    if(hole>=N){finish();return}
    load();msg('حفرة '+(hole+1)+' — بار '+par);
  };
  const finish=()=>{
    state='done';over=true;
    if(!best||total<best)store.set('golfbest',total);
    hud();
    const p=$('#gend');
    if(p){p.style.display='block';p.className='panel';
      p.innerHTML='<div style="text-align:center;margin-bottom:8px">مجموعك '+total+' ضربة · أحسن مجموع '+(best||total)+'</div><button class="btn" id="grep">العب تاني</button>';
      const b=$('#grep');if(b)b.onclick=()=>openGame('minigolf');
    }
    paint();
  };
  const sink=()=>{
    state='sunk';total+=strokes;msgT=40;
    beep(700,.08);later(60,()=>beep(950,.1));
    msg(strokes===1?'في ضربة واحدة!':(strokes+' ضربة'));
    hud();
    later(1100,nextHole);
  };
  const step=()=>{
    if(state!=='roll')return;
    const f=inSand(bx,by)?0.90:FR;
    vx*=f;vy*=f;
    bx+=vx;by+=vy;
    for(const w of walls){
      const nx=Math.max(w[0],Math.min(bx,w[0]+w[2]));
      const ny=Math.max(w[1],Math.min(by,w[1]+w[3]));
      const ddx=bx-nx,ddy=by-ny;
      const d2=ddx*ddx+ddy*ddy;
      if(d2<R*R){
        const d=Math.sqrt(d2)||0.001;
        const ux=ddx/d,uy=ddy/d;
        bx=nx+ux*R;by=ny+uy*R;
        const dot=vx*ux+vy*uy;
        if(dot<0){vx-=2*dot*ux;vy-=2*dot*uy;vx*=0.82;vy*=0.82}
        beep(190,.03);
      }
    }
    if(bx<R+24){bx=R+24;vx=Math.abs(vx)*0.82}
    if(bx>W-R-24){bx=W-R-24;vx=-Math.abs(vx)*0.82}
    if(by<R+24){by=R+24;vy=Math.abs(vy)*0.82}
    if(by>H-R-24){by=H-R-24;vy=-Math.abs(vy)*0.82}
    const dc=Math.hypot(bx-cup[0],by-cup[1]);
    const sp=Math.hypot(vx,vy);
    if(dc<CUP-1&&sp<6){bx=cup[0];by=cup[1];vx=0;vy=0;sink();return}
    if(sp<0.32){vx=0;vy=0;state='ready';msg(strokes?'كمّل — فاضل '+(par-strokes)+' عن البار':'اسحب الكرة لورا وسيب')}
  };
  const tick=()=>{
    if(state==='roll')step();
    if(msgT>0)msgT--;
    paint();
  };
  const shoot=(nvx,nvy)=>{
    if(state!=='ready'||over)return false;
    const m=Math.hypot(nvx,nvy);
    if(m<0.6)return false;
    vx=nvx;vy=nvy;state='roll';dragging=false;strokes++;hud();
    beep(430,.05);
    return true;
  };
  const pos=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
  cv.addEventListener('pointerdown',e=>{
    if(state!=='ready'||over)return;
    const p=pos(e);
    if(Math.hypot(p.x-bx,p.y-by)>70)return;
    dragging=true;px0=p.x;py0=p.y;
    try{cv.setPointerCapture(e.pointerId)}catch(_){}
    e.preventDefault();
  });
  cv.addEventListener('pointermove',e=>{
    if(!dragging)return;
    const p=pos(e);px0=p.x;py0=p.y;
    e.preventDefault();
  });
  cv.addEventListener('pointerup',e=>{
    if(!dragging)return;
    const p=pos(e);px0=p.x;py0=p.y;dragging=false;
    let dx=bx-px0,dy=by-py0;
    const m=Math.hypot(dx,dy);
    if(m<10){msg('اسحب لورا شوية كمان');return}
    const v=Math.min(MAXV,m*0.16);
    shoot(dx/m*v,dy/m*v);
    e.preventDefault();
  });
  cv.addEventListener('pointercancel',()=>{dragging=false});
  cv.addEventListener('click',()=>{if(state==='done')openGame('minigolf')});
  window.__golf=()=>({ball:()=>({x:bx,y:by,vx:vx,vy:vy}),cup:()=>cup,tee:()=>tee,hole:()=>hole,par:()=>par,strokes:()=>strokes,total:()=>total,state:()=>state,over:()=>over,shoot:shoot,n:()=>N,next:()=>nextHole(),MAXV:MAXV,FR:FR});
  const init=()=>{
    hole=0;total=0;over=false;msgT=0;
    load();msg('حفرة 1 — بار '+par);
    every(16,tick);
  };
  init();
});
