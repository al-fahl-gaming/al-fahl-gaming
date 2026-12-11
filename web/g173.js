/* ===== مطعم البرجر ===== */
add('burger','مطعم البرجر','🍔','ألعاب سرعة','جهّز طلبات الزباين: دوس على المكوّنات بالترتيب اللي الزبون طلبه قبل ما يزهق — 60 ثانية',el=>{
  const ok=alive();
  const W=640,H=620;
  const ING=[
    {k:'bun',n:'خبز',c:'#d9a24a',c2:'#b8823a'},
    {k:'meat',n:'لحمة',c:'#8a4f2b',c2:'#63351a'},
    {k:'cheese',n:'جبنة',c:'#f6c93f',c2:'#d3a41f'},
    {k:'lettuce',n:'خس',c:'#5cc45c',c2:'#3d9440'},
    {k:'tomato',n:'طماطم',c:'#ec4b45',c2:'#bf2f2b'},
    {k:'onion',n:'بصل',c:'#a877e0',c2:'#7f4fbb'}
  ];
  const byKey={};ING.forEach(i=>byKey[i.k]=i);
  let best=store.get('burgerbest',0);
  let order,built,patience,score,served,misses,time,over,started;
  let state,serveT,shakeT,popT,face,faceHue;
  const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  el.innerHTML=`<div class="panel row" style="justify-content:space-between;gap:4px"><span style="white-space:nowrap">نقاط <b class="gold" id="bs" style="font-size:17px">0</b></span><span style="white-space:nowrap">وقت <b id="bt" style="font-size:17px">60</b></span><span style="white-space:nowrap">طلبات <b id="bn" style="font-size:17px">0</b></span><span style="white-space:nowrap">أحسن <b class="gold" id="bb" style="font-size:17px">${best||'—'}</b></span></div><canvas id="bc" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:manipulation"></canvas><div id="bgrid" dir="rtl" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:10px"></div><div id="bend" style="display:none"></div>`;
  const cv=$('#bc'),g=cv.getContext('2d');
  const grid=$('#bgrid');
  ING.forEach(ing=>{
    const b=document.createElement('button');
    b.className='btn';b.dataset.k=ing.k;
    b.style.cssText='padding:12px 4px;font-size:15px;font-weight:800;background:linear-gradient('+ing.c+','+ing.c2+');color:#10161f;border:none;box-shadow:0 4px 0 rgba(0,0,0,.35)';
    b.textContent=ing.n;
    b.onclick=()=>tap(ing.k);
    grid.appendChild(b);
  });
  const hud=()=>{
    const a=$('#bs');if(a)a.textContent=score;
    const b=$('#bt');if(b)b.textContent=Math.max(0,time);
    const c=$('#bn');if(c)c.textContent=served;
    const d=$('#bb');if(d)d.textContent=best||'—';
  };
  const newCustomer=()=>{
    const n=3+rand(4);
    order=[];
    for(let i=0;i<n;i++)order.push(ING[rand(ING.length)].k);
    built=[];patience=1;state='play';serveT=0;shakeT=0;
    faceHue=rand(360);
  };
  const layerY=i=>552-i*27;
  const drawLayer=(ing,i,dx)=>{
    const w=132,h=24,x=W/2-w/2+(dx||0),y=layerY(i);
    g.save();
    g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=8;g.shadowOffsetY=3;
    const gr=g.createLinearGradient(0,y,0,y+h);
    gr.addColorStop(0,ing.c);gr.addColorStop(1,ing.c2);
    g.fillStyle=gr;rr(g,x,y,w,h,ing.k==='lettuce'?12:9);g.fill();
    g.restore();
    g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=1.5;rr(g,x+1,y+1,w-2,h-2,8);g.stroke();
    if(ing.k==='cheese'){
      g.fillStyle=ing.c;
      g.beginPath();g.moveTo(x+w-6,y+h);g.lineTo(x+w+4,y+h+9);g.lineTo(x+w-14,y+h);g.closePath();g.fill();
    }
    if(ing.k==='lettuce'){
      g.fillStyle=ing.c2;
      for(let k=0;k<6;k++){g.beginPath();g.arc(x+14+k*21,y+h-2,7,0,Math.PI);g.fill()}
    }
    if(ing.k==='tomato'){
      g.fillStyle='rgba(255,255,255,.25)';
      for(let k=0;k<4;k++){g.beginPath();g.arc(x+22+k*30,y+h/2,4,0,7);g.fill()}
    }
  };
  const paint=()=>{
    const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#f2e6d0');bg.addColorStop(0.62,'#e6d5b8');bg.addColorStop(0.63,'#8a5a2b');bg.addColorStop(1,'#5d3a17');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    g.strokeStyle='rgba(180,150,110,.55)';g.lineWidth=2;
    for(let x=0;x<=W;x+=80){g.beginPath();g.moveTo(x,0);g.lineTo(x,H*0.62);g.stroke()}
    for(let y=0;y<H*0.62;y+=80){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
    g.strokeStyle='rgba(120,70,20,.35)';g.lineWidth=3;
    for(let i=0;i<7;i++){const y=392+i*34;g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
    /* الزبون */
    const cx=W/2,cy=118;
    const skin='hsl('+faceHue+',45%,72%)',hair='hsl('+((faceHue+140)%360)+',35%,32%)';
    g.save();g.shadowColor='rgba(0,0,0,.25)';g.shadowBlur=14;g.shadowOffsetY=6;
    g.fillStyle='#3b5b8c';rr(g,cx-70,cy+64,140,76,26);g.fill();
    g.fillStyle='#31527e';rr(g,cx-92,cy+70,28,54,14);g.fill();rr(g,cx+64,cy+70,28,54,14);g.fill();g.restore();
    g.fillStyle=skin;g.beginPath();g.arc(cx,cy,54,0,7);g.fill();
    g.fillStyle=hair;g.beginPath();g.arc(cx,cy-8,54,Math.PI*1.02,Math.PI*1.98);g.fill();
    g.fillStyle='#2a2a33';
    g.beginPath();g.arc(cx-19,cy-2,5.5,0,7);g.fill();
    g.beginPath();g.arc(cx+19,cy-2,5.5,0,7);g.fill();
    g.strokeStyle='#2a2a33';g.lineWidth=3.5;g.lineCap='round';
    if(patience>0.45){g.beginPath();g.arc(cx,cy+16,15,0.35,Math.PI-0.35);g.stroke()}
    else{g.beginPath();g.arc(cx,cy+34,14,Math.PI+0.4,Math.PI*2-0.4);g.stroke()}
    g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=3;
    g.beginPath();g.moveTo(cx-23,cy-20);g.lineTo(cx-13,cy-24);g.stroke();
    g.beginPath();g.moveTo(cx+23,cy-20);g.lineTo(cx+13,cy-24);g.stroke();
    /* شريط الصبر */
    g.fillStyle='rgba(0,0,0,.18)';rr(g,cx-80,cy+150,160,14,7);g.fill();
    const pc=patience>0.5?'#4dff87':patience>0.25?'#ffd93d':'#ff5252';
    g.fillStyle=pc;rr(g,cx-80,cy+150,Math.max(0,160*patience),14,7);g.fill();
    g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=2;rr(g,cx-80,cy+150,160,14,7);g.stroke();
    /* فقاعة الطلب */
    const nn=order.length,cw=Math.min(78,Math.floor((W-70)/nn)-10),step=cw+14;
    const bw=Math.min(W-40,nn*step+30),bx0=W/2-bw/2,by0=286;
    g.save();g.shadowColor='rgba(0,0,0,.3)';g.shadowBlur=16;g.shadowOffsetY=6;
    g.fillStyle='#fffdf6';rr(g,bx0,by0,bw,96,20);g.fill();g.restore();
    g.strokeStyle='#d4a72c';g.lineWidth=3;rr(g,bx0,by0,bw,96,20);g.stroke();
    g.fillStyle='#fffdf6';g.beginPath();g.moveTo(cx-16,by0);g.lineTo(cx,by0-20);g.lineTo(cx+16,by0);g.closePath();g.fill();
    g.strokeStyle='#d4a72c';g.beginPath();g.moveTo(cx-16,by0+2);g.lineTo(cx,by0-18);g.lineTo(cx+16,by0+2);g.stroke();
    order.forEach((k,i)=>{
      const ing=byKey[k];
      const cxx=bx0+bw-15-cw/2-i*step,cyy=by0+48;
      const done=i<built.length;
      g.save();g.globalAlpha=done?0.32:1;
      const gr2=g.createLinearGradient(0,cyy-26,0,cyy+26);
      gr2.addColorStop(0,ing.c);gr2.addColorStop(1,ing.c2);
      g.fillStyle=gr2;rr(g,cxx-cw/2,cyy-26,cw,52,12);g.fill();
      g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=2;rr(g,cxx-cw/2,cyy-26,cw,52,12);g.stroke();
      g.fillStyle='#10161f';g.font='bold '+(cw<66?14:16)+'px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.direction='rtl';
      g.fillText(ing.n,cxx,cyy+1);
      g.restore();
      if(done){g.strokeStyle='#4dff87';g.lineWidth=3.5;g.beginPath();g.arc(cxx,cyy,cw/2+4,0,7);g.stroke()}
    });
    /* الطبق والبرجر */
    g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(W/2,566,110,20,0,0,7);g.fill();
    g.fillStyle='#e9edf2';g.beginPath();g.ellipse(W/2,562,104,18,0,0,7);g.fill();
    g.fillStyle='#cfd6de';g.beginPath();g.ellipse(W/2,558,104,16,0,0,7);g.fill();
    const dx=shakeT>0?Math.sin(shakeT*1.6)*7:0;
    const oy=serveT>0?-((24-serveT)/24)*140:0;
    g.save();g.globalAlpha=serveT>0?Math.max(0,serveT/24):1;
    built.forEach((k,i)=>drawLayer(byKey[k],i,dx));
    if(built.length===0){
      g.fillStyle='rgba(255,255,255,.35)';g.font='bold 22px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.direction='rtl';
      g.fillText('لسه فاضي',W/2,512);
    }
    g.restore();
    if(popT>0){
      g.save();g.globalAlpha=Math.min(1,popT/18);g.textAlign='center';g.textBaseline='middle';g.direction='ltr';
      g.fillStyle='#2f9c5d';g.font='bold 40px system-ui,sans-serif';g.fillText('+10',W/2,430-(24-popT)*1.6);
      g.restore();
    }
    if(over){
      g.fillStyle='rgba(6,10,18,.86)';rr(g,0,0,W,H,26);g.fill();
      g.textAlign='center';g.textBaseline='middle';g.direction='rtl';
      g.fillStyle='#ffd93d';g.font='bold 42px system-ui,sans-serif';
      g.fillText('قفلت المطعم',W/2,H/2-70);
      g.fillStyle='#fff';g.font='bold 62px system-ui,sans-serif';g.direction='ltr';
      g.fillText(String(score),W/2,H/2+8);
      g.direction='rtl';g.fillStyle='rgba(255,255,255,.85)';g.font='bold 26px system-ui,sans-serif';
      g.fillText('خدمت '+served+' طلب',W/2,H/2+76);
      g.direction='ltr';g.textAlign='left';g.textBaseline='alphabetic';
    }
  };
  const serve=()=>{
    state='serving';serveT=24;popT=24;
    const pts=order.length*5+(served%5===4?10:0);
    score+=pts;served++;hud();
    beep(780,.07);later(70,()=>beep(1040,.08));
    later(420,()=>{if(!over)newCustomer()});
  };
  const tap=k=>{
    if(over||state!=='play')return;
    started=true;
    if(k===order[built.length]){
      built.push(k);beep(520,.04);
      if(built.length===order.length)serve();
    }else{
      shakeT=9;patience=Math.max(0.02,patience-0.16);beep(190,.09);
    }
  };
  const tick=()=>{
    if(!over){
      if(state==='play'){patience-=0.016/6.5;if(patience<=0){patience=0;misses++;state='serving';serveT=0;later(380,()=>{if(!over)newCustomer()})}}
      if(serveT>0)serveT--;
      if(shakeT>0)shakeT--;
      if(popT>0)popT--;
    }
    paint();
  };
  const end=()=>{
    over=true;
    if(score>best){best=score;store.set('burgerbest',best)}
    hud();
    const p=$('#bend');
    if(p){p.style.display='block';p.className='panel';
      p.innerHTML='<button class="btn" id="brep" style="margin-top:8px">العب تاني</button>';
      const b=$('#brep');if(b)b.onclick=()=>openGame('burger');
    }
    beep(420,.2);later(120,()=>beep(300,.25));
  };
  window.__burger=()=>({order:()=>order.slice(),built:()=>built.slice(),tap:tap,score:()=>score,served:()=>served,misses:()=>misses,time:()=>time,patience:()=>patience,state:()=>state,over:()=>over,best:()=>best,newCustomer:()=>newCustomer(),keys:()=>ING.map(i=>i.k),names:()=>ING.map(i=>i.n)});
  const init=()=>{
    score=0;time=60;served=0;misses=0;over=false;started=false;popT=0;serveT=0;shakeT=0;
    newCustomer();hud();
    every(16,tick);
    every(1000,()=>{if(over||!started)return;time--;hud();if(time<=0)end()});
  };
  init();
});
