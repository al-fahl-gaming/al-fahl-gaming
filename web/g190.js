/* ===== فرز الأشكال ===== */
add('sorter','فرز الأشكال','🗂️','ألعاب سرعة','دوس يمين أو شمال عشان تفرز كل شكل في الصندوق الصح، والقاعدة بتتعكس فجأة',el=>{
  const ok=alive();
  const W=640,H=800;
  const TAU=6.283185;
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  let strk=0,q=[],score=0,lives=3,over=false,flip=false,cnt=0,tk=0,fx=[],fly=null,lim=0,flash=0,flashC='',msg='',msgT=0,bannerT=0;
  let best=store.get('sortbest',0)||0;
  let best0=best,loopFrozen=false;
  el.innerHTML=`<div class="panel row" style="justify-content:space-between;gap:4px"><span style="white-space:nowrap">نتيجة <b class="gold" id="ss" style="font-size:19px">${ar(0)}</b></span><span style="white-space:nowrap">محاولات <b id="sl" style="font-size:17px">${ar(3)}</b></span><span style="white-space:nowrap">أحسن <b class="gold" id="sb" style="font-size:17px">${ar(best||0)}</b></span></div><canvas id="sc" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas><div class="panel" id="sm" style="text-align:center;font-size:14px;margin-top:8px">دوس على الشمال أو اليمين عشان تبعت الشكل للصندوق بتاعه</div><div id="send" style="display:none"></div>`;
  const cv=$('#sc'),g=cv.getContext('2d');
  const hud=()=>{const x=$('#ss');if(x)x.textContent=ar(score);const y=$('#sl');if(y)y.textContent=ar(lives);const z=$('#sb');if(z)z.textContent=ar(best||0)};
  const COL=['#ff5a6a','#4aa3ff','#ffd23a','#5ee08a'];
  const LIM=()=>Math.max(55,170-score*3);
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;
  (()=>{
    const b=bg.getContext('2d');
    const gr=b.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#1f2a44');gr.addColorStop(1,'#0e1220');
    b.fillStyle=gr;b.fillRect(0,0,W,H);
    b.fillStyle='#3a4258';b.fillRect(250,0,140,560);
    b.fillStyle='#2a3044';for(let y=0;y<560;y+=40)b.fillRect(250,y,140,4);
  })();
  const mk=()=>({s:Math.random()<0.5?0:1,c:Math.floor(Math.random()*4)});
  const side=it=>(it.s===0)!==flip?0:1;
  const init=()=>{q=[mk(),mk(),mk(),mk()];score=0;lives=3;over=false;flip=false;cnt=0;fx=[];fly=null;strk=0;lim=LIM();hud()};
  const shape=(x,y,s,sz,c)=>{
    g.fillStyle=COL[c];g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();
    if(s===0)g.arc(x,y,sz,0,TAU);else g.rect(x-sz,y-sz,sz*2,sz*2);
    g.fill();g.stroke();
    g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.arc(x-sz*0.3,y-sz*0.3,sz*0.28,0,TAU);g.fill();
  };
  const bin=(x,s,hot)=>{
    g.fillStyle=hot?'#3d6bff':'#2b3456';g.fillRect(x,600,180,150);
    g.strokeStyle='#9bb0ff';g.lineWidth=5;g.strokeRect(x,600,180,150);
    shape(x+90,675,s,30,3);
  };
  const paint=()=>{
    g.drawImage(bg,0,0);
    // bins: left shows the shape that belongs left
    const ls=flip?1:0;
    bin(40,ls,fly&&fly.side===0);bin(420,1-ls,fly&&fly.side===1);
    for(let i=q.length-1;i>=0;i--){
      const it=q[i];const y=430-i*105;const sz=i===0?46:34-i*2;
      if(i===0&&fly)continue;
      shape(320,y,it.s,sz,it.c);
    }
    if(fly)shape(fly.x,fly.y,fly.it.s,46*(1-fly.p*0.4),fly.it.c);
    g.fillStyle='rgba(255,255,255,.2)';g.fillRect(120,40,400,10);g.fillStyle=lim<30?'#ff5a6a':'#6bd4ff';g.fillRect(120,40,400*Math.max(0,lim)/LIM(),10);
    for(const f of fx){g.globalAlpha=Math.min(1,f.t/10);g.fillStyle=f.c;g.fillRect(f.x,f.y,6,6)}
    g.globalAlpha=1;
    if(flash>0){g.fillStyle=flashC.replace('A',String(flash/16*0.35));g.fillRect(0,0,W,H)}
    g.fillStyle='rgba(255,255,255,.9)';g.font='bold 56px system-ui';g.textAlign='center';g.fillText(ar(score),110,110);
    if(strk>1){g.save();g.direction='ltr';g.fillStyle='#ffd23a';g.font='bold 28px system-ui';g.fillText('×'+ar(strk),110,150);g.restore()}
    if(msgT>0){g.fillStyle='#ffd23a';g.font='bold 32px system-ui';g.fillText(msg,480,110)}
    if(bannerT>0){g.fillStyle='rgba(232,36,60,.92)';g.fillRect(0,260,W,70);g.fillStyle='#fff';g.font='bold 40px system-ui';g.fillText('القاعدة اتعكست',CX2,308)}
  };
  const CX2=320;
  const cardEl=()=>el.querySelector('#sorEnd');
  const start=()=>{
    const old=cardEl();if(old)old.remove();
    const m=$('#sm');if(m)m.style.display='block';
    const p=$('#send');if(p){p.style.display='none';p.innerHTML=''}
    best0=best;init();paint();
  };
  const finish=()=>{
    over=true;
    if(score>best){best=score;store.set('sortbest',best)}
    hud();
    const m=$('#sm');if(m)m.style.display='none';
    const p=$('#send');if(p){p.style.display='none';p.innerHTML=''}
    const old=cardEl();if(old)old.remove();
    const rec=score>best0;
    el.insertAdjacentHTML('afterbegin','<div class="panel" id="sorEnd" style="text-align:center;margin:0 auto 8px;max-width:400px">'+
      '<div style="font-size:18px;font-weight:800">الدور خلص</div>'+
      '<div class="muted" style="font-size:13px;margin-top:4px">فرزت '+ar(score)+' شكل · أحسن '+ar(best)+'</div>'+
      '<div class="muted" style="font-size:13px;margin-top:2px">'+(rec?'🏆 رقم جديد':('لسه مش أحسن من '+ar(best0)))+'</div>'+
      '<button class="btn" id="sor" style="margin-top:10px;font-size:15px;padding:10px;max-width:200px">العب تاني</button>'+
      '<button class="btn alt" id="sorSh" style="margin-top:8px;font-size:15px;padding:10px;max-width:200px">شارك نتيجتك</button></div>');
    const b=$('#sor');if(b)b.onclick=()=>start();
    const sb=$('#sorSh');if(sb)sb.onclick=()=>{try{shareResult('sorter','فرزت '+score+' شكل في «فرز الأشكال» 🗂️')}catch(e){}};
  };
  const lose=(t)=>{strk=0;lives--;hud();beep(170,.25);buzz(60);flash=16;flashC='rgba(255,60,60,A)';msg=t;msgT=24;if(lives<=0)finish()};
  const next=()=>{q.shift();q.push(mk());lim=LIM()};
  const send=sd=>{
    if(over||fly)return;
    const it=q[0];
    fly={it:it,side:sd,x:320,y:430,p:0};
    if(side(it)===sd){
      strk++;score+=1+(strk%5===0?2:0);cnt++;if(strk%5===0){msg='سلسلة '+ar(strk)+' +٢';msgT=36}hud();beep(800+Math.min(score,10)*30,.05);flash=8;flashC='rgba(80,220,120,A)';
      if(cnt%8===0){flip=!flip;bannerT=60}
    }else{lose('غلط')}
  };
  const step=()=>{
    tk++;
    fx=fx.filter(f=>{f.x+=f.vx;f.y+=f.vy;f.vy+=0.3;f.t--;return f.t>0});
    if(flash>0)flash--;if(msgT>0)msgT--;if(bannerT>0)bannerT--;
    if(over)return;
    if(fly){
      fly.p+=0.14;fly.x=320+(fly.side?1:-1)*230*fly.p;fly.y=430+170*fly.p;
      if(fly.p>=1){for(let i=0;i<8;i++)fx.push({x:fly.x,y:600,vx:(Math.random()-.5)*6,vy:-Math.random()*5,t:16,c:COL[fly.it.c]});fly=null;if(!over)next()}
    }else{
      lim--;if(lim<=0){lose('الوقت خلص');lim=LIM()}
    }
  };
  cv.addEventListener('pointerdown',e=>{
    const r=cv.getBoundingClientRect();const x=(e.clientX-r.left)/r.width;
    send(x<0.5?0:1);if(e&&e.preventDefault)e.preventDefault()});
  let loopOn=true;
  window.__sor=()=>({score:()=>score,lives:()=>lives,over:()=>over,flip:()=>flip,cnt:()=>cnt,strk:()=>strk,right:()=>side(q[0]),
    step:n=>{for(let i=0;i<n;i++)step();paint()},
    pilot:n=>{let k=0;while(k<n&&!over){if(!fly)send(side(q[0]));step();k++}paint()},
    wrong:()=>{send(1-side(q[0]))},
    render:()=>paint(),off:()=>{loopOn=false},
    finish:()=>{finish();return true},reset:()=>{start();return true},
    share:()=>{const b=$('#sorSh');if(!b)return false;b.click();return true},
    cardText:()=>{const c=cardEl();return c?c.textContent:''},
    cardFirst:()=>{const c=cardEl();return c?el.firstElementChild===c:false},
    hasShare:()=>!!$('#sorSh'),
    hudS:()=>($('#ss')||{}).textContent,hudL:()=>($('#sl')||{}).textContent,hudB:()=>($('#sb')||{}).textContent,
    best:()=>best,best0:()=>best0,
    freeze:()=>{loopFrozen=true;return loopFrozen},unfreeze:()=>{loopFrozen=false;return loopFrozen}});
  init();paint();
  every(16,()=>{if(!loopOn||loopFrozen)return;step();paint()});
});
