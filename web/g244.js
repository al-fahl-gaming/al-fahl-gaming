/* ===== إشارة المرور ===== */
add('traffic','إشارة المرور','🚦','ألعاب مهارة','دوس على الإشارة عشان تبدّل بين الطريقين — سيب كل عربية تعدي من غير ما يحصل خبطة',el=>{
  const W=640,H=700,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const CX=320,CY=350,L=330,ROAD=132,LANE=34,JUNC=66;
  const COLS=['#e8563f','#3f8ee8','#f2c14e','#57c785','#c77df2','#e8a13f'];
  let best=store.get('trbest',0)||0;
  let score=0,left=60,started=false,over=false,level=1,
      cars=[],light='ns',spawnT=1.2,pops=[],flash=0,flashCol='#8ef0a0',
      msg='دوس على الإشارة تبدّل الطريق',clock=Date.now(),loopOn=true,newBest=false,crashes=0;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>عدّت <b class="gold" id="trs" style="font-size:19px">0</b></span>
    <span>الوقت <b id="trt" style="font-size:19px">60</b></span>
    <span>خبطات <b id="trc" style="font-size:19px">0</b></span></div>
  <div class="row"><canvas id="trcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#1d232e;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="trh">دوس على الإشارة تبدّل الطريق</div>`;
  const cv=$('#trcv',el),g=cv.getContext('2d');
  const upd=()=>{const a=$('#trs',el);if(a)a.textContent=score;
    const b=$('#trt',el);if(b)b.textContent=Math.max(0,Math.ceil(left));
    const c=$('#trc',el);if(c)c.textContent=crashes;
    const d=$('#trh',el);if(d)d.textContent=over?'خلص الوقت — دوس تاني':msg};

  const reset=()=>{score=0;left=60;started=false;over=false;level=1;cars=[];light='ns';
    spawnT=1.2;pops=[];flash=0;crashes=0;newBest=false;
    msg='دوس على الإشارة تبدّل الطريق';upd()};

  const axisOf=d=>d%2===0?'v':'h';
  const xyOf=c=>{
    const off=LANE*(axisOf(c.dir)==='v'?(c.dir===0?1:-1):(c.dir===3?1:-1));
    if(axisOf(c.dir)==='v'){
      const y=c.dir===0?CY+c.p*L:CY-c.p*L;
      return [CX+off,y];
    }
    const x=c.dir===3?CX+c.p*L:CX-c.p*L;
    return [x,CY+off];
  };

  const spawn=dir=>{
    const d=dir===undefined?Math.floor(Math.random()*4):dir;
    const busy=cars.some(c=>c.dir===d&&c.p<-0.55);
    if(busy)return null;
    const c={dir:d,p:-1,sp:rr(0.9,1.15),col:COLS[Math.floor(Math.random()*COLS.length)]};
    cars.push(c);return c;
  };

  const toggle=()=>{
    if(over)return;
    if(!started){started=true;msg='خلّي بالك من العربية اللي جاية'}
    light=light==='ns'?'ew':'ns';
    msg=light==='ns'?'الطريق الرأسي أخضر':'الطريق الأفقي أخضر';
    upd();
  };

  const crash=c=>{
    crashes++;score=Math.max(0,score-1);
    flash=1;flashCol='#e74c3c';
    const [x,y]=xyOf(c);
    pops.push({x,y,txt:'خبطة',life:1,col:'#ff8a65',sz:26});
    msg='خبطة! خلّي بالك';
    beep(150,.1,'square');upd();
  };

  const step=dt=>{
    if(!loopOn)return;
    if(started&&!over){
      left-=dt;
      if(left<=0){left=0;over=true;
        if(score>best){best=score;store.set('trbest',best);newBest=true}
        upd()}
    }
    if(started&&!over){
      spawnT-=dt;
      if(spawnT<=0){spawn();spawnT=Math.max(.62,1.45-level*.08)}
      if(score>0&&score%8===0&&level<9){level=Math.max(level,1+Math.floor(score/8))}
    }
    const pStep=dt/L*110;
    for(const c of cars){
      if(c.p>=1){c.p=2;continue}
      const ax=axisOf(c.dir);
      const green=(ax==='v'&&light==='ns')||(ax==='h'&&light==='ew');
      // يوقف قبل التقاطع لو الإشارة حمرا ولسه برّا
      if(!green&&c.p<0&&c.p>-0.40){c.p=-0.29;c.wait=true;continue}
      c.wait=false;
      c.p+=pStep*c.sp;
      if(c.p>=1){score++;pops.push({x:W/2,y:120,txt:'+1',life:1,col:'#8ef0a0',sz:24});upd()}
    }
    // خبطات: عربيتين من طريقين مختلفين جوه التقاطع
    for(let i=0;i<cars.length;i++)for(let j=i+1;j<cars.length;j++){
      const a=cars[i],b=cars[j];
      if(axisOf(a.dir)===axisOf(b.dir))continue;
      if(Math.abs(a.p)<0.13&&Math.abs(b.p)<0.13){
        crashes++;score=Math.max(0,score-1);
        flash=1;flashCol='#e74c3c';
        const [cx2,cy2]=xyOf(a);
        pops.push({x:cx2,y:cy2,txt:'خبطة',life:1,col:'#ff8a65',sz:26});
        msg='خبطة! خلّي بالك';beep(150,.1,'square');upd();
        a.p=2;b.p=2;
      }
    }
    cars=cars.filter(c=>c.p<2);
    for(const p of pops){p.y-=44*dt;p.life-=dt*1.15}
    pops=pops.filter(p=>p.life>0);
    if(flash>0)flash=Math.max(0,flash-dt*2.2);
  };

  const draw=()=>{
    g.clearRect(0,0,W,H);
    g.fillStyle='#20262f';g.fillRect(0,0,W,H);
    // عشب/رصيف
    g.fillStyle='#2b3440';
    g.fillRect(0,0,W,H);
    // الطرق
    g.fillStyle='#3a4150';
    g.fillRect(CX-ROAD/2,0,ROAD,H);
    g.fillRect(0,CY-ROAD/2,W,ROAD);
    // خطوط منقّطة في نص الطريق
    g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=4;g.setLineDash([18,16]);
    g.beginPath();g.moveTo(CX,0);g.lineTo(CX,CY-JUNC);g.moveTo(CX,CY+JUNC);g.lineTo(CX,H);g.stroke();
    g.beginPath();g.moveTo(0,CY);g.lineTo(CX-JUNC,CY);g.moveTo(CX+JUNC,CY);g.lineTo(W,CY);g.stroke();
    g.setLineDash([]);
    // قلب التقاطع بلون أفتح شوية
    g.fillStyle='#454e60';
    g.fillRect(CX-JUNC,CY-JUNC,JUNC*2,JUNC*2);
    // زيبرا على أربع جهات (برّه التقاطع)
    g.fillStyle='rgba(255,255,255,.85)';
    const BW=16,BS=30;
    for(let k=0;k<5;k++){
      const bx=CX-ROAD/2+14+k*BS;
      g.fillRect(bx,CY-JUNC-42,BW,26);
      g.fillRect(bx,CY+JUNC+16,BW,26);
      const by=CY-ROAD/2+14+k*BS;
      g.fillRect(CX-JUNC-42,by,26,BW);
      g.fillRect(CX+JUNC+16,by,26,BW);
    }
    // خطوط الوقوف
    g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=6;
    g.beginPath();g.moveTo(CX+8,CY-JUNC-48);g.lineTo(CX+ROAD/2-8,CY-JUNC-48);g.stroke();
    g.beginPath();g.moveTo(CX-ROAD/2+8,CY+JUNC+48);g.lineTo(CX-8,CY+JUNC+48);g.stroke();
    g.beginPath();g.moveTo(CX-JUNC-48,CY+8);g.lineTo(CX-JUNC-48,CY+ROAD/2-8);g.stroke();
    g.beginPath();g.moveTo(CX+JUNC+48,CY-ROAD/2+8);g.lineTo(CX+JUNC+48,CY-8);g.stroke();

    // إشارتين
    const drawLight=(x,y,green)=>{
      g.fillStyle='#11161d';
      g.beginPath();g.roundRect(x-15,y-40,30,74,8);g.fill();
      g.fillStyle=green?'#2a3a30':'#e74c3c';
      g.beginPath();g.arc(x,y-24,9,0,TAU);g.fill();
      g.fillStyle=green?'#4cd07d':'#2a3a30';
      g.beginPath();g.arc(x,y+14,9,0,TAU);g.fill();
      if(green){g.fillStyle='rgba(76,208,125,.25)';g.beginPath();g.arc(x,y+14,18,0,TAU);g.fill()}
      else{g.fillStyle='rgba(231,76,60,.25)';g.beginPath();g.arc(x,y-24,18,0,TAU);g.fill()}
    };
    drawLight(CX+ROAD/2+34,CY-JUNC-46,light==='ns');
    drawLight(CX-ROAD/2-34,CY+JUNC+46,light==='ns');
    drawLight(CX+JUNC+46,CY+ROAD/2+34,light==='ew');
    drawLight(CX-JUNC-46,CY-ROAD/2-34,light==='ew');

    // العربيات
    for(const c of cars){
      const [x,y]=xyOf(c);
      const horiz=axisOf(c.dir)==='h';
      g.save();g.translate(x,y);
      g.fillStyle='rgba(0,0,0,.35)';
      g.beginPath();g.roundRect(horiz?-28:-19,horiz?-14:-28,56,28,9);g.fill();
      g.fillStyle=c.col;
      g.beginPath();g.roundRect(horiz?-28:-19,horiz?-16:-28,56,32,9);g.fill();
      g.fillStyle='rgba(255,255,255,.55)';
      g.beginPath();g.roundRect(horiz?-6:-11,horiz?-11:-10,horiz?16:22,horiz?22:20,4);g.fill();
      g.fillStyle='#ffe9a8';
      if(horiz){g.beginPath();g.arc(c.dir===3?26:-26,-9,3.4,0,TAU);g.fill();g.beginPath();g.arc(c.dir===3?26:-26,9,3.4,0,TAU);g.fill()}
      else{g.beginPath();g.arc(-9,c.dir===0?26:-26,3.4,0,TAU);g.fill();g.beginPath();g.arc(9,c.dir===0?26:-26,3.4,0,TAU);g.fill()}
      g.restore();
    }

    for(const p of pops){
      g.globalAlpha=Math.min(1,p.life);g.fillStyle=p.col;
      g.direction='rtl';g.textAlign='center';g.font='bold '+p.sz+'px system-ui';
      g.fillText(p.txt,p.x,p.y);g.globalAlpha=1;
    }
    if(flash>0){g.fillStyle=flashCol;g.globalAlpha=flash*.16;g.fillRect(0,0,W,H);g.globalAlpha=1}

    if(!started&&!over){
      g.fillStyle='rgba(10,14,20,.7)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 34px system-ui';g.fillText('إشارة المرور',W/2,300);
      g.fillStyle='rgba(255,255,255,.85)';g.font='bold 17px system-ui';
      g.fillText('دوس على الشاشة تبدّل الطريقين',W/2,344);
      g.fillText('عدّي العربيات من غير خبطة',W/2,374);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('دوس عشان تبدأ',W/2,440);
    }
    if(over){
      g.fillStyle='rgba(10,14,20,.78)';g.fillRect(0,0,W,H);
      g.direction='rtl';g.textAlign='center';
      g.fillStyle='#ffffff';g.font='bold 46px system-ui';g.fillText(score,W/2,290);
      g.fillStyle='#ffd166';g.font='bold 22px system-ui';g.fillText('عربية عدّت',W/2,330);
      g.fillStyle='#ffffff';g.font='bold 20px system-ui';g.fillText('خبطات: '+crashes,W/2,378);
      g.fillStyle=newBest?'#8ef0a0':'rgba(255,255,255,.7)';g.font='bold 18px system-ui';
      g.fillText(newBest?'أحسن نتيجة ليك':'أحسن: '+best,W/2,416);
      g.fillStyle='#ffffff';g.font='bold 22px system-ui';g.fillText('دوس تاني',W/2,476);
    }
  };

  cv.addEventListener('pointerdown',e=>{
    if(e.cancelable)e.preventDefault();
    if(over){reset();return}
    toggle();
  });

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__tr={score:()=>score,left:()=>left,over:()=>over,level:()=>level,best:()=>best,
    started:()=>started,light:()=>light,crashes:()=>crashes,
    cars:()=>cars.map(c=>({dir:c.dir,p:c.p})),spawn,toggle,reset,render:draw,
    put:(dir,p)=>{const c={dir,p,sp:1,col:COLS[dir%COLS.length]};cars.push(c);return c},
    setTime:v=>{left=v;started=true},
    step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    off:()=>{loopOn=false},on:()=>{loopOn=true;clock=Date.now()}};
});
