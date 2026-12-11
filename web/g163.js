/* ===== بلياردو ===== */
add('pool','بلياردو','🎱','ألعاب أركيد','حط كل الكور في الفتحات بأقل عدد ضربات · اسحب ناحية اللي عايز تضربه',el=>{
  const COLORS={1:'#f6c915',2:'#2f6fd0',3:'#d8352a',4:'#7a3fa8',5:'#e07b2a',6:'#1f8f4a',7:'#8c2f39',8:'#1c1c1c'};
  const BS=332,HT=470,R=11,rail=16;
  let cv=null,c=null,balls=[],shots=0,best=store.get('poolbest',0),moving=false,won=false,scratch=false,aiming=false,aimPt=null;
  let cue=null,winNb=false,scratches=0,activePointer=null,pending=null;
  const cancel=()=>{if(pending!==null){clearTimeout(pending);pending=null}};
  const x0=()=>rail,y0=()=>rail,x1=()=>BS-rail,y1=()=>HT-rail;
  const pk=()=>{const d=rail*0.6;return[[x0()+d,y0()+d],[BS/2,y0()+d*0.55],[x1()-d,y0()+d],[x0()+d,y1()-d],[BS/2,y1()-d*0.55],[x1()-d,y1()-d]]};
  const rr=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  const start=()=>{
    cancel();activePointer=null;balls=[];shots=scratches=0;won=false;moving=false;aiming=false;aimPt=null;scratch=false;winNb=false;
    best=Number(store.get('poolbest',0))||0;$('#plEnd').hidden=true;
    cue={x:BS/2,y:y0()+HT*0.17,vx:0,vy:0,n:0,alive:true,c:'#fdfdfd'};
    balls.push(cue);
    const nums=shuffle([1,2,3,4,5,6,7,8]);
    const i8=nums.indexOf(8);const t8=nums[4];nums[4]=8;nums[i8]=t8;
    const cx=BS/2,apexY=y1()-HT*0.30,dx=R*2.08,dy=R*1.8;
    const pos=[[0,0],[-0.5,1],[0.5,1],[-1,2],[0,2],[1,2],[-0.5,3],[0.5,3]];
    pos.forEach(([fx,fy],i)=>{const nn=nums[i];balls.push({x:cx+fx*dx,y:apexY+fy*dy,vx:0,vy:0,n:nn,alive:true,c:COLORS[nn]})});
    upd();paint();
  };
  const remaining=()=>balls.filter(b=>b.n>0&&b.alive).length;
  const scoreLine=()=>`دخلت الكور في ${shots} ضربة · ${scratches} مرة دخلت البيضا`;
  const upd=()=>{$('#pls').textContent=shots;$('#plb').textContent=best||'—';$('#plleft').textContent=remaining();
    $('#plm').hidden=won;$('#plm').textContent=moving?'استنى الكور تقف':scratches?'البيضا رجعت مكان فاضي، صوّب تاني':'اسحب وصوّب من الكورة البيضا';};
  const stepPhysics=()=>{
    const xa=x0()+R,ya=y0()+R,xb=x1()-R,yb=y1()-R;
    for(const b of balls){
      if(!b.alive)continue;
      b.x+=b.vx;b.y+=b.vy;
      b.vx*=0.982;b.vy*=0.982;
      if(Math.abs(b.vx)<0.05)b.vx=0;if(Math.abs(b.vy)<0.05)b.vy=0;
      if(b.x<xa){b.x=xa;b.vx=Math.abs(b.vx)*0.82}
      if(b.x>xb){b.x=xb;b.vx=-Math.abs(b.vx)*0.82}
      if(b.y<ya){b.y=ya;b.vy=Math.abs(b.vy)*0.82}
      if(b.y>yb){b.y=yb;b.vy=-Math.abs(b.vy)*0.82}
    }
    for(let i=0;i<balls.length;i++)for(let j=i+1;j<balls.length;j++){
      const a=balls[i],b=balls[j];
      if(!a.alive||!b.alive)continue;
      const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||0.001;
      if(d<2*R){
        const nx=dx/d,ny=dy/d,ov=2*R-d;
        a.x-=nx*ov/2;a.y-=ny*ov/2;b.x+=nx*ov/2;b.y+=ny*ov/2;
        const p=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;
        if(p>0){const imp=p*0.94;a.vx-=imp*nx;a.vy-=imp*ny;b.vx+=imp*nx;b.vy+=imp*ny}
      }
    }
    const P=pk(),pr=R*1.5;
    for(const b of balls){
      if(!b.alive)continue;
      for(const[px,py]of P){
        if(Math.hypot(b.x-px,b.y-py)<pr){
          b.alive=false;b.vx=b.vy=0;
          if(b.n===0)scratch=true;else beep(620,.06);
          break;
        }
      }
    }
  };
  const paint=()=>{
    if(!cv||!cv.isConnected)return;
    const dpr=Math.min(3,window.devicePixelRatio||1),S=Math.round(BS*dpr),Sh=Math.round(HT*dpr);
    if(cv.width!==S||cv.height!==Sh){cv.width=S;cv.height=Sh}
    c.setTransform(S/BS,0,0,Sh/HT,0,0);c.clearRect(0,0,BS,HT);
    const wood=c.createLinearGradient(0,0,BS,HT);
    wood.addColorStop(0,'#8a5a2b');wood.addColorStop(.5,'#6d4520');wood.addColorStop(1,'#5a3818');
    rr(0,0,BS,HT,BS*0.03);c.fillStyle=wood;c.fill();
    const felt=c.createRadialGradient(BS/2,HT/2,R,BS/2,HT/2,HT*0.75);
    felt.addColorStop(0,'#1f7a48');felt.addColorStop(.6,'#186b3d');felt.addColorStop(1,'#0f4c2b');
    rr(x0()-rail*0.35,y0()-rail*0.35,BS-2*(rail-rail*0.35),HT-2*(rail-rail*0.35),BS*0.02);c.fillStyle=felt;c.fill();
    c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=2;c.stroke();
    for(const[px,py]of pk()){
      c.beginPath();c.arc(px,py,R*1.5,0,7);c.fillStyle='#08110c';c.fill();
      c.strokeStyle='rgba(0,0,0,.6)';c.lineWidth=2;c.stroke();
    }
    if(aiming&&aimPt&&!moving&&!won){
      const dx=aimPt.x-cue.x,dy=aimPt.y-cue.y,d=Math.hypot(dx,dy)||1;
      const ux=dx/d,uy=dy/d;
      c.save();c.setLineDash([6,6]);c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=2;
      c.beginPath();c.moveTo(cue.x+ux*R,cue.y+uy*R);c.lineTo(cue.x+ux*Math.min(d,HT*0.9),cue.y+uy*Math.min(d,HT*0.9));c.stroke();
      c.restore();
      const pw=Math.max(0.12,Math.min(1,d/(BS*0.85)));
      c.beginPath();c.arc(cue.x,cue.y,R*1.9,0,7);c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=3;c.stroke();
      c.beginPath();c.arc(cue.x,cue.y,R*1.9,-Math.PI/2,-Math.PI/2+pw*Math.PI*2);c.strokeStyle='#ffd54a';c.lineWidth=3;c.stroke();
    }
    for(const b of balls){
      if(!b.alive)continue;
      c.save();c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=5;c.shadowOffsetY=2.5;
      c.beginPath();c.arc(b.x,b.y,R,0,7);c.fillStyle=b.c;c.fill();c.restore();
      const g2=c.createRadialGradient(b.x-R*0.35,b.y-R*0.4,R*0.15,b.x,b.y,R);
      g2.addColorStop(0,'rgba(255,255,255,.55)');g2.addColorStop(.45,'rgba(255,255,255,.06)');g2.addColorStop(1,'rgba(0,0,0,.28)');
      c.beginPath();c.arc(b.x,b.y,R,0,7);c.fillStyle=g2;c.fill();
      c.beginPath();c.arc(b.x-R*0.34,b.y-R*0.38,R*0.22,0,7);c.fillStyle='rgba(255,255,255,.75)';c.fill();
      if(b.n>0){
        c.beginPath();c.arc(b.x,b.y,R*0.52,0,7);c.fillStyle='#fdfdfd';c.fill();
        c.fillStyle='#151515';c.textAlign='center';c.textBaseline='middle';
        c.font='800 '+Math.round(R*0.78)+'px "Segoe UI",system-ui,Arial';
        c.fillText(String(b.n),b.x,b.y+R*0.04);
      }
    }
    if(won){c.save();c.shadowColor='rgba(255,213,74,.75)';c.shadowBlur=18;rr(1,1,BS-2,HT-2,BS*0.03);c.strokeStyle='#ffd54a';c.lineWidth=3;c.stroke();c.restore()}
  };
  const endShot=()=>{
    cancel();moving=false;
    if(scratch){
      scratch=false;scratches++;
      const safe=(x,y)=>balls.every(b=>b.n===0||!b.alive||Math.hypot(b.x-x,b.y-y)>2*R+1)&&pk().every(([a,b])=>Math.hypot(x-a,y-b)>R*2);
      outer:for(let y=y0()+HT*.17;y<y1()-R;y+=R*2.2)for(const x of [BS/2,BS*.36,BS*.64,BS*.25,BS*.75])if(safe(x,y)){cue.x=x;cue.y=y;break outer}
      cue.alive=true;cue.vx=cue.vy=0;beep(180,.12);
    }
    if(!remaining()&&!won){
      won=true;winNb=shots>0&&(!best||shots<best);if(winNb){best=shots;store.set('poolbest',best)}
      $('#plEnd').hidden=false;$('#plScore').textContent=scoreLine();$('#plRecord').textContent=winNb?`رقم جديد: ${best} ضربة`:`أحسن نتيجة: ${best} ضربة`;beep(1000,.16);
    }
    upd();paint();
  };
  const anyMoving=()=>balls.some(b=>b.alive&&(b.vx||b.vy));
  const loop=()=>{
    pending=null;if(!cv?.isConnected||!moving)return;
    stepPhysics();if(anyMoving()){paint();pending=setTimeout(loop,16)}else endShot();
  };
  const shoot=(pow)=>{
    if(moving||won||!cue.alive||!aimPt)return;
    const dx=aimPt.x-cue.x,dy=aimPt.y-cue.y,d=Math.hypot(dx,dy);
    if(d<R*.75){aiming=false;aimPt=null;paint();return}
    const sp=(0.014+0.05*Math.max(0.12,Math.min(1,pow)))*BS;
    cue.vx=dx/d*sp;cue.vy=dy/d*sp;
    shots++;moving=true;aiming=false;aimPt=null;beep(300,.07);upd();
    loop();
  };
  const build=()=>{
    el.innerHTML=`<div class="panel" id="plEnd" hidden style="text-align:center;margin-bottom:10px"><strong style="color:#ffd54a;font-size:20px">دخلت كل الكور!</strong><p id="plScore"></p><p class="muted" id="plRecord"></p><div style="display:flex;gap:8px"><button class="btn" id="plAgain" style="flex:1">لعبة جديدة</button><button class="btn alt" id="plShare" style="flex:1">شارك نتيجتك</button></div></div><div class="panel row" style="justify-content:space-around;padding:9px 4px;font-size:13px"><span>الضربات <b id="pls" class="gold">0</b></span><span>الباقي <b id="plleft">8</b></span><span>الأفضل <b id="plb">—</b></span></div>
      <div class="panel" style="text-align:center;padding:8px" id="plm"></div>
      <div style="display:flex;justify-content:center"><canvas id="plc" style="width:100%;max-width:358px;height:auto;display:block;touch-action:none"></canvas></div>
      <button class="btn alt" id="plr">من الأول</button>`;
    cv=$('#plc');c=cv.getContext('2d');
    const pos=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*BS/Math.max(1,r.width),y:(e.clientY-r.top)*HT/Math.max(1,r.height)}};
    const drop=()=>{activePointer=null;aiming=false;aimPt=null;paint()};
    listen(cv,'pointerdown',e=>{if(moving||won||activePointer!==null||e.button!==0)return;activePointer=e.pointerId;aiming=true;aimPt=pos(e);try{cv.setPointerCapture(e.pointerId)}catch{}paint()});
    listen(cv,'pointermove',e=>{if(!aiming||activePointer!==e.pointerId)return;aimPt=pos(e);paint()});
    listen(cv,'pointerup',e=>{if(!aiming||activePointer!==e.pointerId)return;activePointer=null;aimPt=pos(e);shoot(Math.hypot(aimPt.x-cue.x,aimPt.y-cue.y)/(BS*.85))});
    for(const type of ['pointercancel','lostpointercapture'])listen(cv,type,e=>{if(activePointer===e.pointerId)drop()});
    $('#plr').onclick=$('#plAgain').onclick=start;
    $('#plShare').onclick=()=>shareResult('pool','بلياردو · '+scoreLine());
    start();
  };
  onLeave(()=>{cancel();delete window.__pl});
  window.__pl=()=>({balls,shots:()=>shots,moving:()=>moving,won:()=>won,aiming:()=>aiming,scratches:()=>scratches,
    BS:()=>BS,HT:()=>HT,R:()=>R,pockets:pk,step:()=>{if(moving){cancel();loop()}}});
  build();
});
