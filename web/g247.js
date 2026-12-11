/* ===== وصّل النجوم ===== */
add('stars','وصّل النجوم','🌌','ألعاب ذكاء','دوس على النجوم بالترتيب من 1 لآخر نجمة وارسم شكل البرج',el=>{
  const W=640,H=700,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const AX=48,AY=96,AW=W-96,AH=470;
  const SHAPES=[
    {n:'الجبار',p:[[.10,.30],[.34,.42],[.52,.40],[.72,.26],[.58,.62],[.40,.78],[.24,.60]]},
    {n:'الدب الأكبر',p:[[.08,.72],[.24,.60],[.42,.56],[.60,.46],[.78,.34],[.86,.16],[.66,.10]]},
    {n:'التاج',p:[[.10,.40],[.20,.26],[.34,.34],[.46,.20],[.58,.34],[.72,.26],[.84,.40]]},
    {n:'السهم',p:[[.50,.08],[.50,.34],[.34,.46],[.66,.46],[.50,.62],[.50,.88]]},
    {n:'الفراشة',p:[[.50,.46],[.32,.30],[.14,.38],[.26,.56],[.50,.46],[.74,.56],[.86,.38],[.68,.30],[.50,.46]]},
    {n:'الكرسي',p:[[.16,.20],[.40,.28],[.62,.24],[.80,.36],[.56,.50],[.30,.52],[.20,.72],[.52,.74]]}
  ];
  let best=0, prevBest=0;
  let score=0,left=60,started=false,over=false,level=1,
      stars=[],next=0,lines=[],shape=0,shake=0,flash=0,flashCol='#8ef0a0',
      pops=[],bg=[],msg='دوس على النجمة رقم 1',hideAt=0,hidden=false,
      clock=Date.now(),loopOn=true,newBest=false;

  el.innerHTML=`<section class="panel" id="starsEnd" hidden style="text-align:center;padding:16px;margin-bottom:10px">
    <strong class="gold" style="font-size:20px">خلص الوقت</strong>
    <div id="starsScore" style="margin:8px 0"></div><div id="starsRecord" class="muted"></div>
    <div style="display:flex;gap:8px;margin-top:12px">
      <button class="btn" style="flex:1;min-width:0;font-size:14px;padding:10px 4px" id="starsAgain">جولة جديدة</button>
      <button class="btn alt" style="flex:1;min-width:0;font-size:14px;padding:10px 4px" id="starsShare">شارك نتيجتك</button>
    </div></section><div id="starsPlay"><div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>أبراج <b class="gold" id="sts" style="font-size:19px">0</b></span>
    <span>الوقت <b id="stt" style="font-size:19px">60</b></span>
    <span>المرحلة <b class="gold" id="stl" style="font-size:19px">1</b></span></div>
  <div class="row"><canvas id="stcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0b1026;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="sth">دوس على الملعب عشان تبدأ</div></div>`;
  const cv=$('#stcv',el),g=cv.getContext('2d');
  const card=$('#starsEnd',el), playArea=$('#starsPlay',el);
  const result=()=>`أشكال مكتملة: ${score}`;
  const shareLine=()=>`كملت ${score} شكل في وصّل النجوم`;
  $('#starsAgain',el).onclick=()=>{reset();draw()};
  $('#starsShare',el).onclick=()=>shareResult('stars',shareLine());
  const finish=()=>{
    if(over)return;
    left=0;over=true;
    newBest=score>0&&score>prevBest;
    if(newBest){best=score;store.set('strsbest',score)}
    $('#starsScore',el).textContent=result();
    $('#starsRecord',el).textContent=newBest?'أحسن نتيجة ليك: '+score:prevBest?'أحسن نتيجة قبل كده: '+prevBest:'لسه مفيش نتيجة مسجلة';
    card.hidden=false;playArea.hidden=true;
  };
  const upd=()=>{const a=$('#sts',el);if(a)a.textContent=score;
    const b=$('#stt',el);if(b)b.textContent=Math.max(0,Math.ceil(left));
    const c=$('#stl',el);if(c)c.textContent=level;
    const d=$('#sth',el);if(d)d.textContent=started?msg:'دوس على الملعب عشان تبدأ'};

  for(let i=0;i<90;i++)bg.push({x:rr(10,W-10),y:rr(20,H-20),r:rr(.8,2.2),a:rr(.2,.8)});

  const mk=()=>{
    const s=SHAPES[shape%SHAPES.length];
    stars=s.p.map(([x,y])=>({x:AX+x*AW,y:AY+y*AH}));
    next=0;lines=[];hidden=false;hideAt=Date.now()+2600;
    msg='دوس على النجمة رقم 1';upd();
  };
  const reset=()=>{score=0;left=60;started=false;over=false;level=1;shape=0;shake=0;flash=0;
    pops=[];newBest=false;best=prevBest=store.get('strsbest',0)||0;card.hidden=true;playArea.hidden=false;mk()};

  const tap=(x,y)=>{
    if(over)return;
    if(!started){started=true;clock=Date.now();hideAt=clock+2600;upd();return}
    // أقرب نجمة
    let bi=-1,bd=1e9;
    for(let i=0;i<stars.length;i++){
      const d=Math.hypot(stars[i].x-x,stars[i].y-y);
      if(d<bd||(d===bd&&i===next)){bd=d;bi=i}
    }
    if(bd>42)return;
    if(bi===next){
      if(next>0)lines.push([next-1,next]);
      next++;
      if(next>=stars.length){
        score++;flash=1;flashCol='#8ef0a0';
        pops.push({x:W/2,y:AY+AH/2,txt:SHAPES[shape%SHAPES.length].n,life:1,col:'#ffd166',sz:34});
        shape++;
        if(score%3===0)level++;
        mk();msg='كملت شكل '+SHAPES[(shape-1)%SHAPES.length].n+'، ابدأ من 1';upd();return;
      }
      msg='كمّل — النجمة '+(next+1);
      upd();
    }else{
      shake=1;flash=1;flashCol='#e74c3c';
      msg='لأ، دي مش رقم '+(next+1);
      upd();
    }
  };

  const step=dt=>{
    if(!loopOn||over)return;
    if(started&&!over){
      left-=dt;
      if(left<=0){finish();return}
    }
    if(!hidden&&Date.now()>hideAt&&started)hidden=true;
    for(const p of pops){p.y-=40*dt;p.life-=dt*1.1}
    pops=pops.filter(p=>p.life>0);
    if(shake>0)shake=Math.max(0,shake-dt*3);
    if(flash>0)flash=Math.max(0,flash-dt*2.2);
  };

  const draw=()=>{
    g.clearRect(0,0,W,H);
    const bgG=g.createRadialGradient(W/2,H*0.45,60,W/2,H*0.5,520);
    bgG.addColorStop(0,'#16224a');bgG.addColorStop(1,'#070a1a');
    g.fillStyle=bgG;g.fillRect(0,0,W,H);
    for(const b of bg){g.globalAlpha=b.a;g.fillStyle='#cfd8ff';g.beginPath();g.arc(b.x,b.y,b.r,0,TAU);g.fill()}
    g.globalAlpha=1;

    g.save();
    if(shake>0)g.translate(rr(-4,4)*shake,rr(-4,4)*shake);
    // خطوط
    g.strokeStyle='rgba(255,209,102,.9)';g.lineWidth=4;g.lineCap='round';
    for(const [a,b] of lines){
      g.beginPath();g.moveTo(stars[a].x,stars[a].y);g.lineTo(stars[b].x,stars[b].y);g.stroke();
    }
    // نجوم
    for(let i=0;i<stars.length;i++){
      const s=stars[i],done=i<next;
      const r=done?11:13;
      if(!done&&i===next){
        const pulse=0.5+0.5*Math.sin(Date.now()/260);
        g.strokeStyle='rgba(255,209,102,'+(0.35+0.45*pulse)+')';g.lineWidth=3;
        g.beginPath();g.arc(s.x,s.y,24+pulse*6,0,TAU);g.stroke();
      }
      const gr=g.createRadialGradient(s.x,s.y,2,s.x,s.y,r*2.4);
      gr.addColorStop(0,'#ffffff');gr.addColorStop(.45,done?'rgba(255,209,102,.9)':'rgba(180,205,255,.85)');
      gr.addColorStop(1,'rgba(120,150,255,0)');
      g.fillStyle=gr;g.beginPath();g.arc(s.x,s.y,r*2.4,0,TAU);g.fill();
      g.fillStyle=done?'#ffd166':'#ffffff';
      g.beginPath();g.arc(s.x,s.y,r,0,TAU);g.fill();
      if(!hidden && !stars.some((t,k)=>t.x===s.x&&t.y===s.y&&(k>=next?(i<next||k<i):i<next&&k<i))){
        g.direction='ltr';g.textAlign='center';g.fillStyle=done?'rgba(20,24,40,.85)':'#0b1026';
        g.font='bold 15px system-ui';
        g.fillText(String(i+1),s.x,s.y+5);
      }
    }
    g.restore();

    for(const p of pops){
      g.globalAlpha=Math.min(1,p.life);g.fillStyle=p.col;
      g.direction='rtl';g.textAlign='center';g.font='bold '+p.sz+'px system-ui';
      g.fillText(p.txt,p.x,p.y);g.globalAlpha=1;
    }
    if(flash>0){g.fillStyle=flashCol;g.globalAlpha=flash*.12;g.fillRect(0,0,W,H);g.globalAlpha=1}

    if(!started&&!over){
      g.fillStyle='rgba(6,9,22,.72)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 34px system-ui';g.fillText('وصّل النجوم',W/2,300);
      g.fillStyle='rgba(255,255,255,.86)';g.font='bold 17px system-ui';
      g.fillText('دوس على النجوم بالترتيب',W/2,344);
      g.fillText('من 1 لآخر نجمة وارسم البرج',W/2,374);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('دوس عشان تبدأ',W/2,440);
    }

  };

  const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    const [x,y]=pos(e);tap(x,y);
  });

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);if(!over)draw()});

  window.__st={score:()=>score,left:()=>left,over:()=>over,level:()=>level,best:()=>best,
    started:()=>started,next:()=>next,stars:()=>stars.map(s=>({x:s.x,y:s.y})),
    lines:()=>lines.length,hidden:()=>hidden,tap,reset,render:draw,
    setTime:v=>{left=v;started=true},
    step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    off:()=>{loopOn=false},on:()=>{loopOn=true;clock=Date.now()}};
});
