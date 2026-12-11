/* ===== القطة ===== */
add('catcare','القطة','🐱','ألعاب مهارة','خد بالك من القطة: كّلها واغسلها والعب معاها قبل ما تزعل',el=>{
  const W=640,H=620,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('ccbest',0)||0;
  let food=70,clean=70,fun=70,hearts=3,score=0,left=60,state='play',gt=0,
      blink=0,mood='ok',bubble=null,parts=[],pops=[],loopOn=true,clock=Date.now(),newBest=false,shake=0;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>الوقت <b class="gold" id="cct" style="font-size:19px">60</b></span>
    <span>اهتمام <b id="ccs" style="font-size:19px">0</b></span>
    <span>الأفضل <b class="gold" id="ccb" style="font-size:19px">${best}</b></span></div>
  <div class="row"><canvas id="ccc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#161228;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="row" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;max-width:400px;margin:0 auto">
    <button class="btn" id="ccf">أكل</button>
    <button class="btn" id="ccw">غسيل</button>
    <button class="btn" id="ccp">لعب</button></div>
  <div class="panel" style="text-align:center;font-size:13px">لما تحتاج القطة حاجة، بتظهر فقاعة فوق دماغها — دوس الزرار اللي يناسبها</div>`;
  const cv=$('#ccc',el),g=cv.getContext('2d');
  const upd=()=>{const a=$('#cct',el);if(a)a.textContent=Math.ceil(left);
    const b=$('#ccs',el);if(b)b.textContent=score;
    const c=$('#ccb',el);if(c)c.textContent=Math.max(best,score)};

  /* ---------- خلفية الغرفة ---------- */
  const bgc=document.createElement('canvas');bgc.width=W;bgc.height=H;
  (()=>{const b=bgc.getContext('2d');
    // حيطة
    const wall=b.createLinearGradient(0,0,0,H);
    wall.addColorStop(0,'#3b3160');wall.addColorStop(.7,'#4a3d72');wall.addColorStop(1,'#2a2344');
    b.fillStyle=wall;b.fillRect(0,0,W,H);
    b.fillStyle='rgba(255,255,255,.045)';
    for(let x=0;x<W;x+=44)b.fillRect(x,0,20,H);
    // شباك
    b.fillStyle='#241d3d';b.beginPath();if(b.roundRect)b.roundRect(60,80,180,150,12);else b.rect(60,80,180,150);b.fill();
    const sky=b.createLinearGradient(0,80,0,230);sky.addColorStop(0,'#101a3a');sky.addColorStop(1,'#25376b');
    b.fillStyle=sky;b.beginPath();if(b.roundRect)b.roundRect(68,88,164,134,8);else b.rect(68,88,164,134);b.fill();
    b.fillStyle='#f5f0d0';b.beginPath();b.arc(180,132,22,0,TAU);b.fill();
    b.fillStyle='#25376b';b.beginPath();b.arc(170,124,18,0,TAU);b.fill();
    b.fillStyle='#fff';
    for(const s of [[100,110,1.6],[120,160,1.2],[145,105,1],[200,180,1.4],[90,190,1.1],[215,120,1.3]]){b.beginPath();b.arc(s[0],s[1],s[2],0,TAU);b.fill()}
    b.fillStyle='#241d3d';b.fillRect(146,88,8,134);b.fillRect(68,150,164,8);
    // سجادة
    b.fillStyle='#5c4b8a';b.beginPath();b.ellipse(330,510,250,86,0,0,TAU);b.fill();
    b.fillStyle='#6f5ca6';b.beginPath();b.ellipse(330,510,214,70,0,0,TAU);b.fill();
    b.strokeStyle='rgba(255,255,255,.14)';b.lineWidth=4;b.beginPath();b.ellipse(330,510,180,56,0,0,TAU);b.stroke();
    // سرير القطة
    b.fillStyle='#8d5a3c';b.beginPath();if(b.roundRect)b.roundRect(430,430,170,90,26);else b.rect(430,430,170,90);b.fill();
    b.fillStyle='#a9704c';b.beginPath();if(b.roundRect)b.roundRect(438,438,154,58,22);else b.rect(438,438,154,58);b.fill();
    b.fillStyle='#c98d63';b.beginPath();b.ellipse(515,470,66,22,0,0,TAU);b.fill();
    // طبق أكل
    b.fillStyle='#4f7fd6';b.beginPath();b.ellipse(120,540,44,16,0,0,TAU);b.fill();
    b.fillStyle='#3a63ad';b.beginPath();b.ellipse(120,534,40,13,0,0,TAU);b.fill();
    b.fillStyle='#e8b06a';b.beginPath();b.ellipse(120,532,26,8,0,0,TAU);b.fill();
    // كرة
    b.fillStyle='#ff8fb1';b.beginPath();b.arc(210,556,16,0,TAU);b.fill();
    b.strokeStyle='#ffffff';b.lineWidth=3;b.beginPath();b.arc(210,556,10,0.6,2.4);b.stroke();
  })();

  /* ---------- رسم القطة ---------- */
  const catColor='#f0b27a',stripe='#d18f4f';
  const drawCat=()=>{
    const cx=320,cy=430;
    const breathe=1+Math.sin(gt*2.2)*0.02;
    const sad=mood==='sad';
    g.save();
    g.translate(cx,cy+ (shake>0?Math.sin(gt*40)*4:0));
    g.scale(1,breathe);
    // ديل
    g.save();
    g.strokeStyle=catColor;g.lineWidth=17;g.lineCap='round';
    const tw=Math.sin(gt*2.6)*22;
    g.beginPath();g.moveTo(64,-16);g.quadraticCurveTo(120,-40+tw*0.4,112,-96+tw);g.stroke();
    g.strokeStyle=stripe;g.lineWidth=4;
    for(let k=0;k<3;k++){const t=(k+1)/4;g.beginPath();
      g.moveTo(64+(112-64)*t,-16+(-96+16)*t*0.55);g.lineTo(64+(112-64)*t+9,-16+(-96+16)*t*0.55);g.stroke()}
    g.restore();
    // جسم
    g.fillStyle=catColor;
    g.beginPath();g.ellipse(0,0,92,72,0,0,TAU);g.fill();
    // أرجل
    g.beginPath();g.ellipse(-46,52,26,18,0,0,TAU);g.fill();
    g.beginPath();g.ellipse(46,52,26,18,0,0,TAU);g.fill();
    // خطوط الجسم
    g.strokeStyle=stripe;g.lineWidth=6;g.lineCap='round';
    for(let k=-1;k<=1;k++){g.beginPath();g.moveTo(-30+k*26,-52);g.quadraticCurveTo(-34+k*26,-40,-28+k*26,-26);g.stroke()}
    // راس
    g.save();g.translate(0,-96);
    // ودان
    g.fillStyle=catColor;
    g.beginPath();g.moveTo(-54,-26);g.lineTo(-62,-76);g.lineTo(-16,-46);g.closePath();g.fill();
    g.beginPath();g.moveTo(54,-26);g.lineTo(62,-76);g.lineTo(16,-46);g.closePath();g.fill();
    g.fillStyle='#f4a3b8';
    g.beginPath();g.moveTo(-50,-34);g.lineTo(-55,-64);g.lineTo(-28,-46);g.closePath();g.fill();
    g.beginPath();g.moveTo(50,-34);g.lineTo(55,-64);g.lineTo(28,-46);g.closePath();g.fill();
    // الراس
    g.fillStyle=catColor;g.beginPath();g.ellipse(0,0,66,56,0,0,TAU);g.fill();
    // خطوط الجبهة
    g.strokeStyle=stripe;g.lineWidth=5;
    for(let k=-1;k<=1;k++){g.beginPath();g.moveTo(k*16,-44);g.lineTo(k*16,-28);g.stroke()}
    // عينين
    const closed=blink>0||(sad&&Math.sin(gt*3)>0.4);
    if(closed){
      g.strokeStyle='#3a2b1a';g.lineWidth=5;g.lineCap='round';
      g.beginPath();g.moveTo(-40,-4);g.quadraticCurveTo(-26,6,-12,-4);g.stroke();
      g.beginPath();g.moveTo(12,-4);g.quadraticCurveTo(26,6,40,-4);g.stroke();
    } else {
      g.fillStyle='#ffffff';g.beginPath();g.ellipse(-26,-6,15,17,0,0,TAU);g.fill();g.beginPath();g.ellipse(26,-6,15,17,0,0,TAU);g.fill();
      g.fillStyle='#2b6b4a';g.beginPath();g.ellipse(-26,-4,9,13,0,0,TAU);g.fill();g.beginPath();g.ellipse(26,-4,9,13,0,0,TAU);g.fill();
      g.fillStyle='#111';g.beginPath();g.ellipse(-26,-3,4,10,0,0,TAU);g.fill();g.beginPath();g.ellipse(26,-3,4,10,0,0,TAU);g.fill();
      g.fillStyle='#fff';g.beginPath();g.arc(-30,-10,4,0,TAU);g.fill();g.beginPath();g.arc(22,-10,4,0,TAU);g.fill();
    }
    // أنف وبق
    g.fillStyle='#e5809b';g.beginPath();g.moveTo(-7,16);g.lineTo(7,16);g.lineTo(0,24);g.closePath();g.fill();
    g.strokeStyle='#3a2b1a';g.lineWidth=3.5;g.lineCap='round';
    if(sad){g.beginPath();g.moveTo(-12,36);g.quadraticCurveTo(0,28,12,36);g.stroke()}
    else{g.beginPath();g.moveTo(0,24);g.lineTo(0,30);g.stroke();
      g.beginPath();g.moveTo(0,30);g.quadraticCurveTo(-8,38,-14,32);g.stroke();
      g.beginPath();g.moveTo(0,30);g.quadraticCurveTo(8,38,14,32);g.stroke()}
    // شنب
    g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=2.5;
    for(const s of [-1,1]){
      for(let k=0;k<2;k++){g.beginPath();g.moveTo(s*14,20+k*8);g.lineTo(s*62,10+k*16);g.stroke()}
    }
    g.restore();
    // بقع لو مكركبة
    if(clean<45){
      g.fillStyle='rgba(120,90,60,.55)';
      g.beginPath();g.ellipse(-40,10,16,11,0.4,0,TAU);g.fill();
      g.beginPath();g.ellipse(30,-20,12,8,-0.3,0,TAU);g.fill();
      g.beginPath();g.ellipse(60,30,9,7,0,0,TAU);g.fill();
    }
    g.restore();
  };
  const drawBubble=()=>{
    if(!bubble)return;
    const x=320,y=176+Math.sin(gt*3)*5;
    g.save();
    g.fillStyle='rgba(255,255,255,.94)';
    g.beginPath();if(g.roundRect)g.roundRect(x-46,y-42,92,84,24);else g.rect(x-46,y-42,92,84);g.fill();
    g.beginPath();g.moveTo(x-12,y+40);g.lineTo(x+6,y+62);g.lineTo(x+14,y+40);g.closePath();g.fill();
    if(bubble==='food'){
      g.fillStyle='#f0a05a';g.beginPath();g.ellipse(x,y,30,15,0,0,TAU);g.fill();
      g.fillStyle='#c97b34';g.beginPath();g.moveTo(x+30,y);g.lineTo(x+44,y-14);g.lineTo(x+44,y+14);g.closePath();g.fill();
      g.fillStyle='#7a4a20';g.beginPath();g.arc(x-12,y-3,3,0,TAU);g.fill();
    } else if(bubble==='wash'){
      g.fillStyle='#8fd3f4';
      for(const p of [[-16,6,13],[8,10,15],[22,-8,10],[-2,-12,11]]){g.beginPath();g.arc(x+p[0],y+p[1],p[2],0,TAU);g.fill()}
      g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(x-19,y+2,4,0,TAU);g.fill();g.beginPath();g.arc(x+5,y+6,5,0,TAU);g.fill();
    } else {
      g.fillStyle='#ff8fb1';g.beginPath();g.arc(x,y,22,0,TAU);g.fill();
      g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.arc(x,y,13,0.5,2.6);g.stroke();
    }
    g.restore();
  };
  const bar=(x,y,w,val,col)=>{
    g.fillStyle='rgba(0,0,0,.32)';g.beginPath();if(g.roundRect)g.roundRect(x,y,w,14,7);else g.rect(x,y,w,14);g.fill();
    g.fillStyle=col;g.beginPath();if(g.roundRect)g.roundRect(x+2,y+2,(w-4)*Math.max(0,Math.min(1,val/100)),10,5);else g.rect(x+2,y+2,(w-4)*Math.max(0,val/100),10);g.fill();
  };

  const btns=()=>[$('#ccf',el),$('#ccw',el),$('#ccp',el)];
  const draw=()=>{
    g.clearRect(0,0,W,H);g.drawImage(bgc,0,0);
    g.fillStyle='rgba(10,8,20,.30)';g.beginPath();g.ellipse(320,508,112,20,0,0,TAU);g.fill();
    drawCat();
    drawBubble();
    // شرارات
    for(const p of parts){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;
      g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill()}
    g.globalAlpha=1;
    // شرايط الحالة
    bar(30,28,180,food,'#f0a05a');
    bar(30,50,180,clean,'#8fd3f4');
    bar(30,72,180,fun,'#ff8fb1');
    // قلوب
    const heart=(x,y,s,on)=>{g.save();g.translate(x,y);g.scale(s,s);
      g.beginPath();g.moveTo(0,6);g.bezierCurveTo(-12,-4,-8,-14,0,-8);g.bezierCurveTo(8,-14,12,-4,0,6);g.closePath();
      g.fillStyle=on?'#ff5470':'rgba(255,255,255,.18)';g.fill();g.restore()};
    for(let i=0;i<3;i++)heart(556+i*34,38,1.35,i<hearts);
    g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
    for(const p of pops){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;g.font='bold 30px system-ui,-apple-system,sans-serif';g.fillText(p.txt,p.x,p.y);g.globalAlpha=1}
    g.globalAlpha=1;
    const op=state==='over'?0.38:1;
    for(const b of btns())if(b)b.style.opacity=op;
    if(state==='over'){
      g.fillStyle='rgba(8,10,22,.86)';g.fillRect(0,0,W,H);
      g.fillStyle='rgba(26,22,46,.97)';g.beginPath();if(g.roundRect)g.roundRect(W/2-186,H/2-152,372,304,26);else g.rect(W/2-186,H/2-152,372,304);g.fill();
      g.strokeStyle='rgba(255,255,255,.14)';g.lineWidth=2;g.stroke();
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.fillStyle='#fff';g.font='bold 38px system-ui,-apple-system,sans-serif';g.fillText('خلص الوقت',W/2,H/2-92);
      g.fillStyle='#ffd166';g.font='bold 52px system-ui,-apple-system,sans-serif';g.fillText(score+'',W/2,H/2-26);
      g.fillStyle='#cfd8e6';g.font='bold 22px system-ui,-apple-system,sans-serif';
      g.fillText(newBest?'أحسن رقم ليك':'الأفضل '+Math.max(best,score),W/2,H/2+22);
      const tw=g.measureText('تاني').width+56;
      g.fillStyle='rgba(255,255,255,.93)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-tw/2,H/2+62,tw,52,26);else g.rect(W/2-tw/2,H/2+62,tw,52);
      g.fill();
      g.fillStyle='#0d2b20';g.font='bold 28px system-ui,-apple-system,sans-serif';g.fillText('تاني',W/2,H/2+89);
    }
  };

  /* ---------- المنطق ---------- */
  const want=()=>{
    const m=[['food',food],['wash',clean],['play',fun]].sort((a,b)=>a[1]-b[1]);
    return m[0][1]<45?m[0][0]:null;
  };
  const reset=()=>{food=70;clean=70;fun=70;hearts=3;score=0;left=60;state='play';mood='ok';
    bubble=null;parts=[];pops=[];newBest=false;shake=0;upd()};
  const act=(kind)=>{
    if(state!=='play')return false;
    const need=want();
    if(kind==='food')food=Math.min(100,food+58);
    if(kind==='wash')clean=Math.min(100,clean+58);
    if(kind==='play')fun=Math.min(100,fun+58);
    if(kind===need){
      score++;mood='ok';
      pops.push({x:320,y:236,txt:'+1',life:1,col:'#8ef0a8'});
      for(let i=0;i<12;i++)parts.push({x:320+rr(-70,70),y:300+rr(-60,20),vx:rr(-2,2),vy:rr(-3,-0.6),r:rr(2,4),life:1,col:i%2?'#ff8fb1':'#ffd166'});
      beep(780,.07);
    } else {
      score=Math.max(0,score-1);mood='sad';shake=0.35;
      pops.push({x:320,y:236,txt:'مش دلوقتي',life:1,col:'#ff8a80'});
      beep(190,.1);
    }
    bubble=null;upd();return true;
  };
  const step=(dt)=>{
    if(!loopOn)return;
    gt+=dt;
    blink=blink>0?Math.max(0,blink-dt):0;
    if(Math.random()<0.004)blink=0.12;
    if(shake>0)shake=Math.max(0,shake-dt);
    for(const p of parts){p.x+=p.vx*dt*60;p.y+=p.vy*dt*60;p.vy+=0.12*dt*60;p.life-=dt*1.3}
    parts=parts.filter(p=>p.life>0);
    for(const p of pops){p.y-=32*dt;p.life-=dt*1.05}
    pops=pops.filter(p=>p.life>0);
    if(state!=='play')return;
    left-=dt;
    if(left<=0){left=0;state='over';
      if(score>best){best=score;store.set('ccbest',best);newBest=true}
      upd();return}
    food=Math.max(0,food-dt*7.5);
    clean=Math.max(0,clean-dt*5.5);
    fun=Math.max(0,fun-dt*6.5);
    bubble=want();
    if(food<=0||clean<=0||fun<=0){
      hearts--;shake=0.6;mood='sad';
      if(food<=0)food=45;if(clean<=0)clean=45;if(fun<=0)fun=45;
      pops.push({x:320,y:236,txt:'زعلت!',life:1,col:'#ff8a80'});
      beep(140,.18);
      if(hearts<=0){state='over';
        if(score>best){best=score;store.set('ccbest',best);newBest=true}}
      upd();
    }
  };

  $('#ccf',el).onclick=()=>act('food');
  $('#ccw',el).onclick=()=>act('wash');
  $('#ccp',el).onclick=()=>act('play');
  cv.addEventListener('pointerdown',e=>{if(state==='over'){reset();draw()}else if(e.cancelable)e.preventDefault()});

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__cc={state:()=>state,score:()=>score,left:()=>left,hearts:()=>hearts,
    needs:()=>({food,clean,fun}),bubble:()=>bubble,mood:()=>mood,
    act,setNeeds:(f,c,u)=>{food=f;clean=c;fun=u},
    step:(k)=>{for(let i=0;i<(k||1);i++)step(1/60)},
    reset,render:draw,off:()=>{loopOn=false},run:()=>{loopOn=true;clock=Date.now()},best:()=>best,
    setLeft:(t)=>{left=t}};
});
