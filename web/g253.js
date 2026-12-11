/* ===== دوّر ولاقي ===== */
add('findobj','دوّر ولاقي','🔍','ألعاب ذكاء','فيه حاجات متبعترة على الترابيزة — لاقي الحاجات اللي فوق ودوس عليها',el=>{
  const W=640,H=700,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const TOP=112;
  const ITEMS=[
    {id:'key',n:'مفتاح'},{id:'coin',n:'عملة'},{id:'cup',n:'كوباية'},
    {id:'scissors',n:'مقص'},{id:'pencil',n:'قلم'},{id:'ring',n:'خاتم'},
    {id:'star',n:'نجمة'},{id:'fish',n:'سمكة'},{id:'brush',n:'فرشاة'},
    {id:'button',n:'زرار'}
  ];
  let best=store.get('fobest',0)||0;
  let score=0,left=60,started=false,over=false,
      targets=[],clutter=[],round=1,found=0,msg='لاقي الحاجات اللي فوق',
      pops=[],rings=[],t=0,lastUpd=0,newBest=false,clock=Date.now(),loopOn=true;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>دورات <b class="gold" id="fos" style="font-size:19px">0</b></span>
    <span>الوقت <b id="fot" style="font-size:19px">60</b></span>
    <span>لقيت <b class="gold" id="fof" style="font-size:19px">0</b>/<b id="fon" style="font-size:19px">4</b></span></div>
  <div class="row"><canvas id="focv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#3b2a1c;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="foh">لاقي الحاجات اللي فوق</div>`;
  const cv=$('#focv',el),g=cv.getContext('2d');

  const upd=()=>{const a=$('#fos',el);if(a)a.textContent=score;
    const b=$('#fot',el);if(b)b.textContent=Math.max(0,Math.ceil(left));
    const c=$('#fof',el);if(c)c.textContent=found;
    const d=$('#fon',el);if(d)d.textContent=targets.length||4;
    const e=$('#foh',el);if(e)e.textContent=over?'خلص الوقت — دوس تاني':msg};

  // ---- item drawings (centred at 0,0) ----
  const drawItem=(id)=>{
    if(id==='key'){
      g.strokeStyle='#d9b23c';g.lineWidth=5;g.lineCap='round';
      g.beginPath();g.arc(-11,0,8,0,TAU);g.stroke();
      g.beginPath();g.moveTo(-3,0);g.lineTo(18,0);g.stroke();
      g.beginPath();g.moveTo(12,0);g.lineTo(12,8);g.moveTo(18,0);g.lineTo(18,6);g.stroke();
    } else if(id==='coin'){
      g.fillStyle='#f0c419';g.beginPath();g.arc(0,0,14,0,TAU);g.fill();
      g.strokeStyle='#c9a10f';g.lineWidth=3;g.beginPath();g.arc(0,0,9,0,TAU);g.stroke();
      g.fillStyle='#fff3b0';g.beginPath();g.arc(-4,-4,3,0,TAU);g.fill();
    } else if(id==='cup'){
      g.fillStyle='#eef2f6';g.beginPath();
      g.moveTo(-11,-12);g.lineTo(11,-12);g.lineTo(8,12);g.lineTo(-8,12);g.closePath();g.fill();
      g.strokeStyle='#b9c4d0';g.lineWidth=3;g.stroke();
      g.beginPath();g.arc(13,0,7,-1.2,1.2);g.stroke();
      g.fillStyle='#8b5a2b';g.beginPath();g.ellipse(0,-12,11,4,0,0,TAU);g.fill();
    } else if(id==='scissors'){
      g.strokeStyle='#b8c2cc';g.lineWidth=5;g.lineCap='round';
      g.beginPath();g.moveTo(-4,-10);g.lineTo(14,6);g.moveTo(-4,10);g.lineTo(14,-6);g.stroke();
      g.strokeStyle='#8a97a4';g.lineWidth=4;
      g.beginPath();g.arc(-10,-10,6,0,TAU);g.stroke();
      g.beginPath();g.arc(-10,10,6,0,TAU);g.stroke();
    } else if(id==='pencil'){
      g.fillStyle='#f2b134';g.beginPath();g.roundRect(-16,-5,26,10,3);g.fill();
      g.fillStyle='#e8a0a0';g.beginPath();g.moveTo(10,-5);g.lineTo(18,0);g.lineTo(10,5);g.closePath();g.fill();
      g.fillStyle='#3a3a3a';g.beginPath();g.moveTo(15,-2);g.lineTo(18,0);g.lineTo(15,2);g.closePath();g.fill();
      g.fillStyle='#d98e2b';g.fillRect(-16,-5,4,10);
    } else if(id==='ring'){
      g.strokeStyle='#e8d44d';g.lineWidth=4;
      g.beginPath();g.arc(0,3,12,0,TAU);g.stroke();
      g.fillStyle='#e35d5d';g.beginPath();g.arc(0,-11,6,0,TAU);g.fill();
      g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(-2,-13,2,0,TAU);g.fill();
    } else if(id==='star'){
      g.fillStyle='#ffd93b';
      g.beginPath();
      for(let i=0;i<10;i++){
        const a=-Math.PI/2+i*Math.PI/5,r=i%2?7:16;
        const px=Math.cos(a)*r,py=Math.sin(a)*r;
        if(i===0)g.moveTo(px,py);else g.lineTo(px,py);
      }
      g.closePath();g.fill();
      g.strokeStyle='#d9a90f';g.lineWidth=2;g.stroke();
    } else if(id==='fish'){
      g.fillStyle='#7ec8e3';
      g.beginPath();g.ellipse(-2,0,14,9,0,0,TAU);g.fill();
      g.beginPath();g.moveTo(11,0);g.lineTo(20,-8);g.lineTo(20,8);g.closePath();g.fill();
      g.fillStyle='#22303f';g.beginPath();g.arc(-9,-2,2.2,0,TAU);g.fill();
    } else if(id==='brush'){
      g.fillStyle='#c98b5e';g.beginPath();g.roundRect(-15,-4,22,8,3);g.fill();
      g.fillStyle='#8d8d8d';g.beginPath();g.roundRect(7,-6,9,12,2);g.fill();
      g.strokeStyle='#5f5f5f';g.lineWidth=1.6;
      for(let i=0;i<4;i++){g.beginPath();g.moveTo(16,-4+i*2.6);g.lineTo(20,-4+i*2.6);g.stroke()}
    } else {
      g.fillStyle='#e05a5a';g.beginPath();g.arc(0,0,13,0,TAU);g.fill();
      g.fillStyle='#b23f3f';g.beginPath();g.arc(0,0,9,0,TAU);g.fill();
      g.fillStyle='#f7dede';
      g.beginPath();g.arc(-4,-4,2.2,0,TAU);g.fill();
      g.beginPath();g.arc(4,-4,2.2,0,TAU);g.fill();
      g.beginPath();g.arc(-4,4,2.2,0,TAU);g.fill();
      g.beginPath();g.arc(4,4,2.2,0,TAU);g.fill();
    }
  };

  const newRound=()=>{
    const pool=ITEMS.slice();
    for(let i=pool.length-1;i>0;i--){const j=Math.floor(rr(0,i+1));const tmp=pool[i];pool[i]=pool[j];pool[j]=tmp}
    targets=[];
    for(let i=0;i<4;i++){
      let x,y,tries=0;
      do{
        x=rr(60,W-60);y=rr(TOP+50,H-50);tries++;
      }while(tries<60&&targets.some(t=>Math.hypot(t.x-x,t.y-y)<120));
      targets.push({id:pool[i].id,n:pool[i].n,x,y,got:false,rot:rr(-.4,.4)});
    }
    clutter=[];
    for(let i=0;i<26;i++){
      const kind=i%5;
      clutter.push({kind,x:rr(46,W-46),y:rr(TOP+26,H-26),s:rr(.5,1.0),rot:rr(-.6,.6),
        c:['#5a4433','#6b5340','#7a5f47','#4e3a2b','#8a6b4f'][i%5]});
    }
    found=0;msg='لاقي الحاجات اللي فوق';upd();
  };

  const reset=()=>{score=0;left=60;started=false;over=false;newBest=false;round=1;
    pops=[];rings=[];t=0;newRound();msg='لاقي الحاجات اللي فوق';upd()};

  const tapAt=(x,y)=>{
    if(!started||over)return false;
    for(const t of targets){
      if(t.got)continue;
      if(Math.hypot(t.x-x,t.y-y)<38){
        t.got=true;found++;
        rings.push({x:t.x,y:t.y,life:1});
        pops.push({x:t.x,y:t.y-24,txt:'+1',life:1,col:'#8ef0a0',sz:26});
        if(found>=targets.length){
          score++;round++;
          pops.push({x:W/2,y:TOP+120,txt:'دورة كاملة!',life:1.4,col:'#ffd166',sz:34});
          msg='دورة كاملة — حاجات جديدة';
          newRound();
        }else msg='لقيت '+found+' من '+targets.length;
        upd();return true;
      }
    }
    msg='مش هنا';
    upd();return false;
  };

  const step=dt=>{
    if(!loopOn)return;
    t+=dt;
    if(started&&!over){
      left-=dt;
      if(left<=0){left=0;over=true;
        if(score>best){best=score;store.set('fobest',best);newBest=true}
        upd()}
    }
    for(const r of rings)r.life-=dt*1.5;
    rings=rings.filter(r=>r.life>0);
    for(const p of pops){p.y-=34*dt;p.life-=dt*1.1}
    pops=pops.filter(p=>p.life>0);
    if(t-lastUpd>.12){lastUpd=t;upd()}
  };

  const drawClutter=(c)=>{
    g.save();g.translate(c.x,c.y);g.rotate(c.rot);g.scale(c.s,c.s);
    if(c.kind===0){ // paper
      g.fillStyle='#d9d2c3';g.beginPath();g.roundRect(-34,-26,68,52,4);g.fill();
      g.strokeStyle='rgba(0,0,0,.10)';g.lineWidth=2;
      for(let i=0;i<4;i++){g.beginPath();g.moveTo(-24,-14+i*10);g.lineTo(24,-14+i*10);g.stroke()}
    } else if(c.kind===1){ // book
      g.fillStyle=c.c;g.beginPath();g.roundRect(-30,-22,60,44,5);g.fill();
      g.fillStyle='rgba(255,255,255,.18)';g.fillRect(-30,-4,60,7);
      g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=3;g.beginPath();g.moveTo(-30,-22);g.lineTo(-30,22);g.stroke();
    } else if(c.kind===2){ // box
      g.fillStyle='#a9784a';g.beginPath();g.roundRect(-26,-26,52,52,5);g.fill();
      g.strokeStyle='#8a5f37';g.lineWidth=3;g.strokeRect(-26,-26,52,52);
      g.beginPath();g.moveTo(-26,-26);g.lineTo(26,26);g.moveTo(26,-26);g.lineTo(-26,26);g.stroke();
    } else if(c.kind===3){ // plate
      g.fillStyle='#cfc9bd';g.beginPath();g.arc(0,0,30,0,TAU);g.fill();
      g.fillStyle='#e6e1d6';g.beginPath();g.arc(0,0,20,0,TAU);g.fill();
    } else { // tape roll
      g.fillStyle='#8f9aa6';g.beginPath();g.arc(0,0,24,0,TAU);g.fill();
      g.fillStyle='#3b2a1c';g.beginPath();g.arc(0,0,11,0,TAU);g.fill();
    }
    g.restore();
  };

  const draw=()=>{
    g.clearRect(0,0,W,H);
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#4a3623');bg.addColorStop(1,'#2c1e12');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    for(let i=0;i<8;i++){
      g.fillStyle=i%2?'rgba(255,255,255,.022)':'rgba(0,0,0,.09)';
      g.fillRect(0,i*90,W,44);
    }
    for(const c of clutter)drawClutter(c);
    for(const t of targets){
      if(t.got)continue;
      g.save();g.translate(t.x,t.y);g.rotate(t.rot);
      g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=8;g.shadowOffsetY=3;
      g.scale(1.18,1.18);drawItem(t.id);g.restore();
    }
    for(const r of rings){
      g.globalAlpha=Math.max(0,r.life);g.strokeStyle='#8ef0a0';g.lineWidth=4;
      g.beginPath();g.arc(r.x,r.y,20+38*(1-r.life),0,TAU);g.stroke();g.globalAlpha=1;
    }
    // target strip
    g.fillStyle='rgba(10,8,6,.62)';
    g.beginPath();g.roundRect(14,14,W-28,86,16);g.fill();
    const bw=(W-56)/4;
    for(let i=0;i<4;i++){
      const bx=28+i*bw,by=22,bwid=bw-12,bhei=70;
      const t=targets[i];
      g.fillStyle=t&&t.got?'rgba(142,240,160,.18)':'rgba(255,255,255,.07)';
      g.beginPath();g.roundRect(bx,by,bwid,bhei,12);g.fill();
      g.strokeStyle=t&&t.got?'rgba(142,240,160,.7)':'rgba(255,255,255,.16)';
      g.lineWidth=2;g.stroke();
      if(t){
        g.save();g.translate(bx+bwid/2,by+30);g.scale(.72,.72);drawItem(t.id);g.restore();
        if(t.got){
          g.strokeStyle='#8ef0a0';g.lineWidth=5;g.lineCap='round';
          g.beginPath();g.moveTo(bx+bwid-24,by+16);g.lineTo(bx+bwid-17,by+24);g.lineTo(bx+bwid-6,by+8);g.stroke();
        }
      }
    }
    // pops
    for(const p of pops){
      g.globalAlpha=Math.min(1,p.life);g.fillStyle=p.col;
      g.direction='rtl';g.textAlign='center';g.font='bold '+p.sz+'px system-ui';
      g.fillText(p.txt,p.x,p.y);g.globalAlpha=1;
    }
    if(!started&&!over){
      g.fillStyle='rgba(8,6,4,.78)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 38px system-ui';g.fillText('دوّر ولاقي',W/2,296);
      g.fillStyle='rgba(255,255,255,.9)';g.font='bold 19px system-ui';
      g.fillText('فيه ٤ حاجات متبعترة على الترابيزة',W/2,348);
      g.fillText('شوف الصور اللي فوق ودوس عليهم',W/2,380);
      g.fillStyle='#ffd166';g.font='bold 23px system-ui';g.fillText('دوس عشان تبدأ',W/2,442);
    }
    if(over){
      g.fillStyle='rgba(8,6,4,.86)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 56px system-ui';g.fillText(score,W/2,300);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('دورة كاملة',W/2,342);
      g.fillStyle=newBest?'#8ef0a0':'rgba(255,255,255,.7)';g.font='bold 18px system-ui';
      g.fillText(newBest?'أحسن نتيجة ليك':'أحسن: '+best,W/2,386);
      g.fillStyle='#ffffff';g.font='bold 22px system-ui';g.fillText('دوس تاني',W/2,446);
    }
  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(over){reset();return}
    if(!started){started=true;msg='لاقي الحاجات اللي فوق';upd();return}
    const [x,y]=pos(e);
    tapAt(x,y);
  });

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__fo={score:()=>score,left:()=>left,over:()=>over,best:()=>best,started:()=>started,
    found:()=>found,round:()=>round,targets:()=>targets.map(t=>({id:t.id,x:t.x,y:t.y,got:t.got})),
    tapAt,reset,render:draw,newRound,
    find:i=>{const t=targets[i];if(t&&!t.got)return tapAt(t.x,t.y);return false},
    setTime:v=>{left=v;started=true;upd()},
    step:k=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    off:()=>{loopOn=false},on:()=>{loopOn=true;clock=Date.now()}};
});
