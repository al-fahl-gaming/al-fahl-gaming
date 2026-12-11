/* ===== لعبة اليويو ===== */
add('yoyo','لعبة اليويو','🪀','ألعاب مهارة','اليويو بينزل ويطلع — دوس بالظبط لما يبقى جوّه الحلقة الدهبية عشان تنطّه وتكسب، وكل نطة بتسرّعه',el=>{
  const W=640,H=480,TAU=6.2831853,handY=74,R=24;
  let best=store.get('yybest',0)||0,prevBest=best;
  let p=0,speed=3.3,A=250,score=0,combo=0,bestCombo=0,errors=0,over=false,msg='',flash=0,trail=[],shake=0,frozen=false,reason='';

  el.innerHTML=`<div id="yyEnd" style="display:none"></div>
  <div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span style="white-space:nowrap">نطّات <b class="gold" id="yys" style="font-size:18px">0</b></span>
    <span style="white-space:nowrap" id="yyh2"></span>
    <span style="white-space:nowrap">أحسن <b class="gold" id="yyb" style="font-size:18px">0</b></span></div>
  <div class="row"><canvas id="yyc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#1b1030;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div class="row" id="yybtns" style="display:flex;gap:10px;max-width:400px;margin:8px auto 0">
    <button class="btn" id="yygo" style="flex:1.4;font-size:20px;padding:14px">🖐️ نطّة</button>
    <button class="btn alt" id="yyrs" style="flex:1;font-size:18px;padding:14px">🔄 من جديد</button></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="yyh">دوس لما اليويو يبقى جوّه الحلقة</div>`;
  const cv=$('#yyc',el),g=cv.getContext('2d');

  const ballY=()=>handY+A*(1-Math.cos(p))/2;
  const ballX=()=>W/2+16*Math.sin(p);
  const inZone=()=>Math.cos(p)<-0.88;
  const acc=()=>{const t=score+errors;return t>0?Math.round(score/t*100):0};
  const recLine=()=>best>prevBest&&score>prevBest?'رقم جديد في النطّات':(prevBest>0?'أفضل رقم قبل كده: '+prevBest:'لسه مفيش رقم مسجل');
  const shareLine=()=>'لعبة اليويو: '+score+' نطة · أحسن متتالي '+bestCombo+' · دقة '+acc()+' من 100';

  const upd=()=>{
    const a=$('#yys',el);if(a)a.textContent=score;
    const h2=$('#yyh2',el);if(h2)h2.innerHTML='<span style="color:#ff5252">●</span> '.repeat(Math.max(0,3-errors)).trim()||'<span class="muted">0</span>';
    const c=$('#yyb',el);if(c)c.textContent=best;
    const d=$('#yyh',el);if(d)d.textContent=msg;
  };

  const hideCard=()=>{const c=$('#yyEnd',el);if(c){c.style.display='none';c.innerHTML=''}};
  const showCard=()=>{
    const c=$('#yyEnd',el);
    if(!c)return;
    c.innerHTML='<div class="panel" style="padding:14px;text-align:center;margin-bottom:10px">'+
      '<div class="big bad">خلصت الجولة</div>'+
      '<div class="muted" style="margin-top:2px">'+reason+'</div>'+
      '<div class="big gold" style="margin-top:4px">'+score+' نطة</div>'+
      '<div class="muted" style="margin-top:4px">أحسن متتالي في الجولة: <b class="gold">'+bestCombo+'</b></div>'+
      '<div class="muted" style="margin-top:2px">دقة التوقيت: <b class="gold">'+acc()+'</b> من 100 · '+score+' صح من '+(score+errors)+'</div>'+
      '<div style="margin-top:4px;font-size:13px">'+recLine()+'</div>'+
      '<div class="row" style="gap:8px;margin-top:10px">'+
        '<button class="btn" id="yyAg" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'+
        '<button class="btn alt" id="yySh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
      '</div></div>';
    c.style.display='';
    const b1=$('#yyAg',el);if(b1)b1.onclick=()=>reset();
    const b2=$('#yySh',el);if(b2)b2.onclick=()=>shareResult('yoyo',shareLine());
    try{window.scrollTo(0,0)}catch(x){}
  };

  const reset=()=>{
    p=0;speed=3.3;A=250;score=0;combo=0;bestCombo=0;errors=0;over=false;trail=[];flash=0;shake=0;
    prevBest=store.get('yybest',0)||0;best=prevBest;reason='';
    hideCard();
    const bt=$('#yybtns',el);if(bt)bt.style.display='flex';
    const mp=$('#yyh',el);if(mp)mp.style.display='';
    msg='دوس لما اليويو يبقى جوّه الحلقة الذهبية';
    upd();draw();
  };

  const endGame=()=>{
    if(over)return;
    over=true;
    reason=errors>=3?'ثلاث أخطاء واليويو وقف':'اليويو خلصت طاقته';
    if(score>prevBest){best=score;try{store.set('yybest',score)}catch(e){}}
    else if(score>best)best=score;
    msg=reason+' — نطّاتك: '+score;
    beep(200,.22,'sawtooth',.1);
    const bt=$('#yybtns',el);if(bt)bt.style.display='none';
    const mp=$('#yyh',el);if(mp)mp.style.display='none';
    upd();showCard();
  };

  const tap=()=>{
    if(over)return;
    if(inZone()){
      score++;combo++;if(combo>bestCombo)bestCombo=combo;
      A=Math.min(330,A+16);
      speed=Math.min(8.6,speed*1.016);
      flash=1;shake=6;
      beep(520+Math.min(360,combo*22),.07,'triangle',.09);
      msg=combo>=3?'كمّل كده — '+combo+' ورا بعض!':'نطة حلوة';
    } else {
      errors++;combo=0;
      A=Math.max(70,A-26);
      speed=Math.max(2.8,speed*.99);
      shake=10;
      beep(240,.12,'square',.1);
      msg='بدري أو متأخر — الأخطاء '+errors+' من 3';
      if(errors>=3){upd();endGame();return}
    }
    upd();
  };

  const step=dt=>{
    if(over)return;
    const prev=p;
    p+=speed*dt;
    if(p>=TAU){
      p-=TAU;A-=6;
      if(A<=70){A=70;endGame();return}
    }
    if(flash>0)flash=Math.max(0,flash-dt*4);
    if(shake>0)shake=Math.max(0,shake-dt*40);
    trail.push([ballX(),ballY()]);
    if(trail.length>9)trail.shift();
  };

  const drawHand=()=>{
    g.save();g.translate(W/2,handY-26);
    g.fillStyle='#e8ad80';
    g.beginPath();g.roundRect?g.roundRect(-15,-64,30,54,10):g.rect(-15,-64,30,54);g.fill();
    g.fillStyle='#f0b98c';
    g.beginPath();g.roundRect?g.roundRect(-30,-16,60,34,12):g.rect(-30,-16,60,34);g.fill();
    g.strokeStyle='#d69a6d';g.lineWidth=2.5;
    for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(i*13+2,-13);g.lineTo(i*13+2,9);g.stroke()}
    g.fillStyle='#e0a577';
    g.beginPath();g.roundRect?g.roundRect(-34,-8,16,26,8):g.rect(-34,-8,16,26);g.fill();
    g.fillStyle='#c98f63';
    g.beginPath();g.arc(0,18,9,0,TAU);g.fill();
    g.restore();
  };

  const draw=()=>{
    const sx=(Math.random()-.5)*shake,sy=(Math.random()-.5)*shake;
    g.setTransform(1,0,0,1,sx,sy);
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#1b1030');bg.addColorStop(.55,'#2a1a48');bg.addColorStop(1,'#3d2560');
    g.fillStyle=bg;g.fillRect(-10,-10,W+20,H+20);
    const sp=g.createRadialGradient(W/2,handY+40,20,W/2,handY+40,320);
    sp.addColorStop(0,'rgba(255,225,160,.18)');sp.addColorStop(1,'rgba(255,225,160,0)');
    g.fillStyle=sp;g.fillRect(0,0,W,H);

    const bx=ballX(),by=ballY();
    // حلقة الهدف
    const ringY=handY+A, hot=!over&&inZone();
    g.save();
    g.setLineDash([10,9]);
    g.lineWidth=hot?5:3;
    g.strokeStyle=hot?'rgba(255,213,74,.95)':'rgba(255,213,74,.45)';
    g.beginPath();g.arc(W/2,ringY,R+14,0,TAU);g.stroke();
    g.restore();
    if(hot){
      g.save();g.globalAlpha=.25+.25*Math.sin(Date.now()/120);
      g.fillStyle='#ffd54a';g.beginPath();g.arc(W/2,ringY,R+14,0,TAU);g.fill();g.restore();
    }
    // مسار الحركة
    for(let i=0;i<trail.length;i++){
      const t=trail[i],a=(i+1)/trail.length*.28;
      g.fillStyle='rgba(255,120,90,'+a+')';
      g.beginPath();g.arc(t[0],t[1],R*(.35+.55*(i+1)/trail.length),0,TAU);g.fill();
    }
    // الخيط
    g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=3;
    g.beginPath();g.moveTo(W/2,handY-8);
    g.quadraticCurveTo((W/2+bx)/2+12*Math.sin(p*.7),(handY-8+by)/2,bx,by);
    g.stroke();
    // اليويو
    const bg2=g.createRadialGradient(bx-8,by-9,4,bx,by,R);
    bg2.addColorStop(0,'#ffd7a8');bg2.addColorStop(.45,'#ff7a4d');bg2.addColorStop(1,'#b02a1e');
    g.fillStyle=bg2;g.beginPath();g.arc(bx,by,R,0,TAU);g.fill();
    g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=2.5;
    g.beginPath();g.arc(bx,by,R*.62,p*2.2,p*2.2+2.2);g.stroke();
    g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(bx-8,by-9,5,0,TAU);g.fill();
    if(flash>0){
      g.save();g.globalAlpha=flash*.6;g.strokeStyle='#ffd54a';g.lineWidth=4;
      g.beginPath();g.arc(bx,by,R+10+16*(1-flash),0,TAU);g.stroke();g.restore();
    }
    drawHand();
    if(combo>=3){
      g.fillStyle='#ffd54a';g.font='bold 30px sans-serif';g.textAlign='center';g.direction='ltr';
      g.fillText('x'+combo,W/2,by-R-18);
    }
    g.setTransform(1,0,0,1,0,0);
  };

  cv.addEventListener('pointerdown',e=>{e.preventDefault();tap()});
  $('#yygo',el).onclick=()=>tap();
  $('#yyrs',el).onclick=()=>reset();

  every(40,()=>{
    if(!over&&!frozen){step(.02);step(.02)}
    draw();
  });

  const st=()=>({p,speed,A,score,errors,combo,bestCombo,over,msg,best,prevBest,acc:acc(),reason,zone:inZone()});
  window.__yy=()=>({st,tap,setP:v=>{p=v;draw()},step:n=>{for(let i=0;i<(n||1);i++)step(.02)},reset,freeze:v=>{frozen=v},
    end:()=>endGame(),inZone,
    card:()=>{const c=$('#yyEnd',el);return !!c&&c.style.display!=='none'},
    cardText:()=>{const c=$('#yyEnd',el);return c?c.textContent:''},
    cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='yyEnd',
    hasShare:()=>!!$('#yySh',el),
    share:()=>{const b=$('#yySh',el);if(b){b.click();return true}return false},
    shareLine,recLine,
    hud:()=>{const d=$('#yyh',el);return d?d.textContent:''},
    hearts:()=>{const d=$('#yyh2',el);return d?d.textContent:''},
    btnRow:()=>{const b=$('#yybtns',el);return !!b&&b.style.display!=='none'},
    canvas:()=>cv,
    tapReal:()=>{cv.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}));return true}});

  reset();
});
