/* ===== فتح القفل ===== */
add('lockpick','فتح القفل','🔐','ألعاب سرعة','دوس في اللحظة اللي المؤشر بيعدي فيها على النقطة الحمرا عشان تفتح القفل',el=>{
  const ok=alive();
  const W=640,H=800,CX=320,CY=380,R=200;
  let drift=1,lim=300,ang=0,dir=1,sp=0.05,tgt=2,score=0,lives=3,over=false,fx=[],tk=0,flash=0,flashC='',lock=0,combo=0,msg='',msgT=0,lv=1;
  let best=store.get('lpbest',0)||0;
  let best0=best,miss=0,loopFrozen=false;
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const TAU=6.283185;
  el.innerHTML=`<div class="panel row" style="justify-content:space-between;gap:4px"><span style="white-space:nowrap">أقفال <b class="gold" id="ls" style="font-size:19px">${ar(0)}</b></span><span style="white-space:nowrap">محاولات <b id="ll" style="font-size:17px">${ar(3)}</b></span><span style="white-space:nowrap">أحسن <b class="gold" id="lb" style="font-size:17px">${ar(best||0)}</b></span></div><canvas id="lc" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas><div class="panel" id="lm" style="text-align:center;font-size:14px;margin-top:8px">دوس لما المؤشر يوصل للنقطة الحمرا</div><div id="lend" style="display:none"></div>`;
  const cv=$('#lc'),g=cv.getContext('2d');
  const hud=()=>{const x=$('#ls');if(x)x.textContent=ar(score);const y=$('#ll');if(y)y.textContent=ar(lives);const z=$('#lb');if(z)z.textContent=ar(best||0)};
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;
  (()=>{
    const b=bg.getContext('2d');
    const gr=b.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#26324d');gr.addColorStop(1,'#10131f');
    b.fillStyle=gr;b.fillRect(0,0,W,H);
    b.strokeStyle='#9aa7c4';b.lineWidth=26;b.beginPath();b.arc(CX,CY,R,0,TAU);b.stroke();
    b.strokeStyle='#3b4766';b.lineWidth=18;b.beginPath();b.arc(CX,CY,R,0,TAU);b.stroke();
    b.fillStyle='#caa14a';b.beginPath();b.arc(CX,CY,118,0,TAU);b.fill();
    b.fillStyle='#e8c46a';b.beginPath();b.arc(CX-10,CY-10,104,0,TAU);b.fill();
    b.fillStyle='#6b4f14';b.beginPath();b.arc(CX,CY-14,20,0,TAU);b.fill();b.fillRect(CX-8,CY-14,16,56);
  })();
  const LIM=()=>Math.max(130,300-score*6);
  const nt=()=>{lim=LIM();tgt=(ang+rr2(1.2,TAU-1.2))%TAU};
  function rr2(a,b){return a+Math.random()*(b-a)}
  const diff=(x,y)=>{let d=(x-y)%TAU;if(d>TAU/2)d-=TAU;if(d<-TAU/2)d+=TAU;return d};
  const tol=()=>Math.max(0.13,0.26-score*0.01);
  const init=()=>{ang=0;dir=1;sp=0.05;score=0;lives=3;over=false;fx=[];combo=0;lv=1;miss=0;nt();hud()};
  const paint=()=>{
    g.drawImage(bg,0,0);
    const [tx,ty]=[CX+Math.cos(tgt)*R,CY+Math.sin(tgt)*R];
    g.fillStyle='#e8243c';g.beginPath();g.arc(tx,ty,24,0,TAU);g.fill();g.strokeStyle='#fff';g.lineWidth=4;g.stroke();
    g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=5;g.beginPath();g.arc(CX,CY,R+26,tgt-tol(),tgt+tol());g.stroke();
    const px=CX+Math.cos(ang)*R,py=CY+Math.sin(ang)*R;
    g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=6;g.beginPath();g.moveTo(CX,CY);g.lineTo(CX+Math.cos(ang)*(R-30),CY+Math.sin(ang)*(R-30));g.stroke();
    g.fillStyle='#fff';g.beginPath();g.arc(px,py,14,0,TAU);g.fill();g.strokeStyle='#4aa3ff';g.lineWidth=4;g.stroke();
    for(const f of fx){g.globalAlpha=Math.min(1,f.t/10);g.fillStyle=f.c;g.fillRect(f.x,f.y,6,6)}
    g.globalAlpha=1;
    if(flash>0){g.fillStyle=flashC.replace('A',String(flash/16*0.35));g.fillRect(0,0,W,H)}
    g.fillStyle='#3a2a05';g.font='bold 64px system-ui';g.textAlign='center';g.fillText(ar(score),CX,CY+80);
    g.fillStyle='rgba(255,255,255,.85)';g.font='bold 28px system-ui';g.fillText('مستوى '+ar(lv),CX,720);g.fillStyle='rgba(255,255,255,.2)';g.fillRect(120,742,400,8);g.fillStyle=lim<60?'#ff5a6a':'#6bd4ff';g.fillRect(120,742,400*Math.max(0,lim)/LIM(),8);
    if(msgT>0){g.fillStyle='#ffd23a';g.font='bold 34px system-ui';g.fillText(msg,CX,110)}
    for(let i=0;i<3;i++){g.fillStyle=i<lives?'#ff5a6a':'rgba(255,255,255,.2)';g.beginPath();g.arc(260+i*60,770,14,0,TAU);g.fill()}
  };
  const cardEl=()=>el.querySelector('#lpEnd');
  const start=()=>{
    const old=cardEl();if(old)old.remove();
    const m=$('#lm');if(m)m.style.display='block';
    const p=$('#lend');if(p){p.style.display='none';p.innerHTML=''}
    best0=best;init();paint();
  };
  const finish=()=>{
    over=true;
    if(score>best){best=score;store.set('lpbest',best)}
    hud();
    const m=$('#lm');if(m)m.style.display='none';
    const p=$('#lend');if(p){p.style.display='none';p.innerHTML=''}
    const old=cardEl();if(old)old.remove();
    const rec=score>best0;
    const tries=score+miss;
    const acc=tries?Math.round(score*100/tries):0;
    el.insertAdjacentHTML('afterbegin','<div class="panel" id="lpEnd" style="text-align:center;margin:0 auto 8px;max-width:400px">'+
      '<div style="font-size:18px;font-weight:800">القفل اتقفل</div>'+
      '<div class="muted" style="font-size:13px;margin-top:4px">فتحت '+ar(score)+' قفل · أحسن '+ar(best)+'</div>'+
      (tries?'<div class="muted" style="font-size:13px;margin-top:2px">دقة '+ar(acc)+'٪ من '+ar(tries)+' محاولة</div>':'')+
      '<div class="muted" style="font-size:13px;margin-top:2px">'+(rec?'🏆 رقم جديد':('لسه مش أحسن من '+ar(best0)))+'</div>'+
      '<button class="btn" id="lpr" style="margin-top:10px;font-size:15px;padding:10px;max-width:200px">العب تاني</button>'+
      '<button class="btn alt" id="lpSh" style="margin-top:8px;font-size:15px;padding:10px;max-width:200px">شارك نتيجتك</button></div>');
    const b=$('#lpr');if(b)b.onclick=()=>start();
    const sb=$('#lpSh');if(sb)sb.onclick=()=>{try{shareResult('lockpick','فتحت '+score+' قفل في «فتح القفل» 🔐')}catch(e){}};
  };
  const step=()=>{
    tk++;
    fx=fx.filter(f=>{f.x+=f.vx;f.y+=f.vy;f.vy+=0.3;f.t--;return f.t>0});
    if(flash>0)flash--;if(msgT>0)msgT--;
    if(over)return;
    ang=(ang+dir*sp+TAU)%TAU;
    if(score>=8)tgt=(tgt+drift*Math.min(0.012,0.003+(score-8)*0.0004)+TAU)%TAU;
    // missed the target by passing it fully
    lim--;if(lim<=0){lives--;combo=0;hud();beep(170,.25);flash=16;flashC='rgba(255,60,60,A)';msg='الوقت خلص';msgT=24;lim=LIM();if(lives<=0)finish()}
  };
  const burst=(c)=>{for(let i=0;i<12;i++)fx.push({x:CX+Math.cos(tgt)*R,y:CY+Math.sin(tgt)*R,vx:(Math.random()-.5)*7,vy:-Math.random()*5,t:18,c})};
  const tap=()=>{
    if(over)return;
    if(Math.abs(diff(ang,tgt))<tol()){
      score++;combo++;lv=1+Math.floor(score/5);hud();beep(900+Math.min(combo,8)*60,.07);burst('#ffd23a');
      msg=combo>2?('سلسلة '+ar(combo)):'تمام';msgT=30;flash=10;flashC='rgba(80,220,120,A)';
      dir=-dir;drift=Math.random()<0.5?1:-1;sp=Math.min(0.11,0.05+score*0.0028);nt();
    }else{
      lives--;combo=0;miss++;hud();beep(170,.25);buzz(60);flash=16;flashC='rgba(255,60,60,A)';burst('#ff5a6a');
      msg='غلط';msgT=24;if(lives<=0)finish();
    }
  };
  cv.addEventListener('pointerdown',e=>{tap();if(e&&e.preventDefault)e.preventDefault()});
  let loopOn=true;
  window.__lp=()=>({score:()=>score,lives:()=>lives,over:()=>over,ang:()=>ang,tgt:()=>tgt,tol:()=>tol(),sp:()=>sp,
    step:n=>{for(let i=0;i<n;i++)step();paint()},
    aim:()=>{ang=(tgt+0.02)%TAU},
    pilot:n=>{let k=0;while(k<n&&!over){step();k++;if(Math.abs(diff(ang,tgt))<0.05)tap()}paint()},
    render:()=>paint(),off:()=>{loopOn=false},
    tap:()=>{tap();return true},
    aimOff:()=>{ang=(tgt+Math.PI)%TAU;return ang},
    finish:()=>{finish();return true},reset:()=>{start();return true},
    share:()=>{const b=$('#lpSh');if(!b)return false;b.click();return true},
    cardText:()=>{const c=cardEl();return c?c.textContent:''},
    cardFirst:()=>{const c=cardEl();return c?el.firstElementChild===c:false},
    hasShare:()=>!!$('#lpSh'),miss:()=>miss,
    hudS:()=>($('#ls')||{}).textContent,hudL:()=>($('#ll')||{}).textContent,hudB:()=>($('#lb')||{}).textContent,
    best:()=>best,best0:()=>best0,
    freeze:()=>{loopFrozen=true;return loopFrozen},unfreeze:()=>{loopFrozen=false;return loopFrozen}});
  init();paint();
  every(16,()=>{if(!loopOn||loopFrozen)return;step();paint()});
});
