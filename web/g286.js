/* ===== لعبة الإيدين ===== */
add('hands','لعبة الإيدين','🙌','ألعاب مهارة','كرة في كل ناحية وإيدك على الاتنين — متسيبش ولا كرة تقع، كل ثانية بتصعّبها',el=>{
  const W=640,H=480,TAU=6.2831853,MID=W/2,PW=104,PH=16,PY=H-54,BR=11;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('handsbest',0)||0,prevBest=best,rec=false;
  let st='ready',t=0,speed=250,lost=-1,msg='دوس في أي مكان تبدأ — إيد على كل ناحية',paused=false,trailL=[],trailR=[],topSpd=1;

  el.innerHTML=`<div id="hdEnd" style="display:none"></div>
  <div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
    <span style="white-space:nowrap">الوقت <b class="gold" id="hnt" style="font-size:19px">0.0</b></span>
    <span style="white-space:nowrap;font-size:12px">أحسن وقت <b class="gold" id="hnb" style="font-size:19px">—</b></span>
    <span style="white-space:nowrap;font-size:12px">السرعة <b class="gold" id="hns" style="font-size:19px">1.0</b></span></div>
  <div class="row"><canvas id="hnc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0d1024;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div class="row" style="max-width:400px;margin:8px auto 0"><button class="btn alt" id="hnrs" style="width:100%;font-size:18px;padding:13px">من جديد</button></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="hnh">${msg}</div>`;
  const cv=$('#hnc',el),g=cv.getContext('2d');

  const side=i=>i===0?{x0:18,x1:MID-18}:{x0:MID+18,x1:W-18};
  let pad=[MID/2,W-MID/2],ball=[{x:0,y:0,vx:0,vy:0},{x:0,y:0,vx:0,vy:0}];

  const upd=()=>{
    const a=$('#hnt',el);if(a)a.textContent=t.toFixed(1);
    const b=$('#hnb',el);if(b)b.textContent=(best>0)?best.toFixed(1):'—';
    const c=$('#hns',el);if(c)c.textContent=(speed/250).toFixed(1);
    const d=$('#hnh',el);if(d)d.textContent=msg;
  };

  const resetBall=i=>{
    const s=side(i);
    ball[i]={x:(s.x0+s.x1)/2,y:H*0.35,vx:rr(-1,1)*speed*0.7,vy:speed};
    pad[i]=(s.x0+s.x1)/2;
  };
  const hideCard=()=>{const c=$('#hdEnd',el);if(c){c.style.display='none';c.innerHTML=''}};
  const reset=()=>{st='ready';t=0;speed=250;lost=-1;trailL=[];trailR=[];topSpd=1;rec=false;
    prevBest=+(store.get('handsbest',0)||0);best=prevBest;
    resetBall(0);resetBall(1);
    msg='دوس في أي مكان تبدأ — إيد على كل ناحية';
    hideCard();
    const h=$('#hnh',el);if(h)h.style.display='';
    upd();draw()};
  const start=()=>{if(st==='ready'){st='play';t=0;speed=250;resetBall(0);resetBall(1);msg='يلا — إيد على كل ناحية'}};

  const verdict=()=>t>=60?'إيد ذهبية':(t>=25?'مش وحش':'محتاج تدريب');
  const recLine=()=>rec?'أحسن وقت ليك':(prevBest>0?'أحسن وقت قبل كده: '+prevBest.toFixed(1)+' ثانية':'لسه مفيش وقت مسجل');
  const shareLine=()=>'لعبة الإيدين: قعدت '+t.toFixed(1)+' ثانية وأنا ماسك الاتنين في الفحل جيمنج';
  const showCard=()=>{
    const c=$('#hdEnd',el);
    if(!c)return;
    c.innerHTML='<div class="panel" style="padding:14px;text-align:center;margin-bottom:10px">'+
      '<div class="big gold">وقعت الكرة</div>'+
      '<div class="big" style="margin-top:2px">'+verdict()+'</div>'+
      '<div class="big gold" style="margin-top:2px">قعدت '+t.toFixed(1)+' ثانية</div>'+
      '<div style="margin-top:4px;font-size:13px">أعلى سرعة وصلتها: '+topSpd.toFixed(1)+'</div>'+
      '<div style="margin-top:4px;font-size:13px">'+recLine()+'</div>'+
      '<div class="row" style="gap:8px;margin-top:10px">'+
        '<button class="btn" id="hdAg" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'+
        '<button class="btn alt" id="hdSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
      '</div></div>';
    c.style.display='';
    const a=$('#hdAg',el);if(a)a.onclick=()=>reset();
    const s=$('#hdSh',el);if(s)s.onclick=()=>shareResult('hands',shareLine());
    const h=$('#hnh',el);if(h)h.style.display='none';
    try{window.scrollTo(0,0)}catch(x){}
  };

  const lose=i=>{
    lost=i;st='over';
    msg=i===0?'الكرة الشمال وقعت!':'الكرة اليمين وقعت!';
    if(t>prevBest&&t>0){rec=true;best=Math.round(t*10)/10;try{store.set('handsbest',best)}catch(e){}}
    else best=Math.max(best,prevBest);
    upd();draw();showCard();
  };

  const step=dt=>{
    if(paused||st!=='play')return;
    t+=dt;speed=250+t*9;
    if(speed/250>topSpd)topSpd=speed/250;
    for(let i=0;i<2;i++){
      const b=ball[i],s=side(i);
      const y0=b.y;
      b.x+=b.vx*dt;b.y+=b.vy*dt;
      if(b.x-BR<s.x0){b.x=s.x0+BR;b.vx=Math.abs(b.vx)}
      if(b.x+BR>s.x1){b.x=s.x1-BR;b.vx=-Math.abs(b.vx)}
      if(b.y-BR<8){b.y=8+BR;b.vy=Math.abs(b.vy)}
      // swept paddle hit: did the ball cross the paddle line this frame?
      if(b.vy>0&&y0+BR<PY&&b.y+BR>=PY){
        const px=pad[i];
        if(Math.abs(b.x-px)<PW/2+BR*0.6){
          b.y=PY-BR;
          const off=Math.max(-1,Math.min(1,(b.x-px)/(PW/2)));
          const sp=Math.max(260,speed*0.95);
          b.vx=off*sp*0.72;
          b.vy=-Math.sqrt(Math.max(120,sp*sp-b.vx*b.vx));
        }
      }
      if(b.y-BR>H){lose(i);break}
    }
    const tl=trailL,tr=trailR;
    (tl.push({x:ball[0].x,y:ball[0].y}),tl.length>14&&tl.shift());
    (tr.push({x:ball[1].x,y:ball[1].y}),tr.length>14&&tr.shift());
    upd();
  };

  const draw=()=>{
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#151a3a');bg.addColorStop(1,'#090b18');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    for(let i=0;i<2;i++){
      const s=side(i);
      g.fillStyle=i===0?'rgba(80,160,255,.06)':'rgba(255,120,90,.06)';
      g.fillRect(s.x0-6,0,s.x1-s.x0+12,H);
    }
    g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=3;
    g.beginPath();g.moveTo(MID,10);g.lineTo(MID,H-10);g.stroke();
    const cols=[['#4fa8ff','#bfe0ff'],['#ff7a5e','#ffd2c6']];
    for(let i=0;i<2;i++){
      const s=side(i),c=cols[i],tr=i===0?trailL:trailR;
      for(let k=0;k<tr.length;k++){
        g.globalAlpha=(k/tr.length)*0.35;
        g.fillStyle=c[0];g.beginPath();g.arc(tr[k].x,tr[k].y,BR*0.8,0,TAU);g.fill();
        g.globalAlpha=1;
      }
      g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.roundRect?g.roundRect(pad[i]-PW/2+2,PY+6,PW,PH,8):g.rect(pad[i]-PW/2+2,PY+6,PW,PH);g.fill();
      const pg=g.createLinearGradient(0,PY,0,PY+PH);
      pg.addColorStop(0,c[1]);pg.addColorStop(1,c[0]);
      g.fillStyle=pg;g.beginPath();g.roundRect?g.roundRect(pad[i]-PW/2,PY,PW,PH,8):g.rect(pad[i]-PW/2,PY,PW,PH);g.fill();
      const b=ball[i];
      const bg2=g.createRadialGradient(b.x-4,b.y-5,2,b.x,b.y,BR);
      bg2.addColorStop(0,'#ffffff');bg2.addColorStop(1,c[0]);
      g.fillStyle=bg2;g.beginPath();g.arc(b.x,b.y,BR,0,TAU);g.fill();
      g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=2;g.stroke();
    }
    if(st==='ready'){
      g.fillStyle='rgba(6,8,20,.7)';g.fillRect(0,H/2-50,W,100);
      g.fillStyle='#ffd86b';g.font='bold 30px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';
      g.fillText('دوس في أي مكان تبدأ',W/2,H/2-12);
      g.fillStyle='#cdd8ff';g.font='bold 18px system-ui,sans-serif';
      g.fillText('إيد على كل ناحية',W/2,H/2+24);
    }
    if(st==='over'){
      g.fillStyle='rgba(10,6,14,.72)';g.fillRect(0,0,W,H);
    }
  };

  const toX=e=>{const r=cv.getBoundingClientRect();return (e.clientX-r.left)*(W/r.width)};
  const pick=e=>{const x=toX(e);return x<MID?0:1};
  const clampP=(i,x)=>{const s=side(i);pad[i]=Math.max(s.x0+PW/2,Math.min(s.x1-PW/2,x))};
  let active={};
  cv.addEventListener('pointerdown',e=>{
    e.preventDefault();
    if(st==='ready')start();
    if(st!=='play')return;
    const i=pick(e);active[e.pointerId]=i;clampP(i,toX(e));
    try{cv.setPointerCapture(e.pointerId)}catch(_){}
  });
  cv.addEventListener('pointermove',e=>{
    if(st!=='play')return;
    if(active[e.pointerId]===undefined)return;
    e.preventDefault();clampP(active[e.pointerId],toX(e));
  });
  const up=e=>{delete active[e.pointerId]};
  cv.addEventListener('pointerup',up);
  cv.addEventListener('pointercancel',up);
  $('#hnrs',el).addEventListener('click',()=>reset());

  every(30,()=>{step(.03);draw()});

  window.__hd=()=>({
    st:()=>st,t:()=>t,over:()=>st==='over',best:()=>best,prevBest:()=>prevBest,rec:()=>rec,
    speed:()=>(speed/250),topSpd:()=>topSpd,lost:()=>lost,
    start:()=>{start();draw()},reset:()=>reset(),pause:v=>{paused=!!v},
    step:n=>{const pz=paused;paused=false;for(let i=0;i<(n||1);i++)step(.03);paused=pz;draw();upd()},
    setT:v=>{t=v;upd()},
    setBall:(i,x,y,vx,vy)=>{ball[i].x=x;ball[i].y=y;ball[i].vx=vx;ball[i].vy=vy},
    movePad:(i,x)=>{clampP(i,x)},
    pad:()=>pad.slice(),ball:()=>ball.map(b=>({x:b.x,y:b.y,vx:b.vx,vy:b.vy})),
    verdict,recLine,shareLine,
    card:()=>{const c=$('#hdEnd',el);return !!c&&c.style.display!=='none'},
    cardText:()=>{const c=$('#hdEnd',el);return c?c.textContent:''},
    cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='hdEnd',
    hasShare:()=>!!$('#hdSh',el),
    share:()=>{const b=$('#hdSh',el);if(b){b.click();return true}return false},
    again:()=>{const b=$('#hdAg',el);if(b){b.click();return true}return false},
    restartBtn:()=>$('#hnrs',el),
    hud:()=>({t:$('#hnt',el)?$('#hnt',el).textContent:'',b:$('#hnb',el)?$('#hnb',el).textContent:'',s:$('#hns',el)?$('#hns',el).textContent:''}),
    msg:()=>$('#hnh',el)?$('#hnh',el).textContent:'',
    msgShown:()=>{const h=$('#hnh',el);return !!h&&h.style.display!=='none'},
    canvas:()=>cv,clientOf:x=>{const r=cv.getBoundingClientRect();return{x:r.left+x*(r.width/W),y:r.top+0.5*r.height}}
  });

  reset();draw();
});
