/* ===== المرجيحة ===== */
add('swing','المرجيحة','🎪','ألعاب سرعة','الكورة بتتأرجح، دوس في اللحظة الصح عشان تسيبها وتقع جوه السلة',el=>{
  const ok=alive();
  const W=640,H=800,PX=320,PY=70,L=260,BY=700,G=0.45;
  const TAU=6.283185;
  let thr=0,gold=false,th=0.9,om=0,st='swing',bx=0,by=0,vx=0,vy=0,bk=320,bd=1,bw=150,score=0,lives=3,over=false,fx=[],flash=0,flashC='',msg='',msgT=0,rest=0,strk=0,maxStrk=0;
  let best=store.get('swbest',0)||0,prevBest=best,rec=false;
  el.innerHTML=`<div id="swEnd" style="display:none"></div>
  <div class="panel row" style="justify-content:space-between;gap:4px"><span style="white-space:nowrap">نتيجة <b class="gold" id="ws" style="font-size:19px">0</b></span><span style="white-space:nowrap">محاولات <b id="wl" style="font-size:17px">3</b></span><span style="white-space:nowrap">أحسن نتيجة <b class="gold" id="wb" style="font-size:17px">—</b></span></div>
  <canvas id="wc" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas>
  <div class="panel" id="wm" style="text-align:center;font-size:14px;margin-top:8px">دوس عشان تسيب الكورة وتقع في السلة اللي تحت</div>`;
  const cv=$('#wc'),g=cv.getContext('2d');
  const hud=()=>{const x=$('#ws');if(x)x.textContent=score;const y=$('#wl');if(y)y.textContent=lives;const z=$('#wb');if(z)z.textContent=(best>0)?best:'—'};
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;
  (()=>{
    const b=bg.getContext('2d');
    const gr=b.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#ff9a5a');gr.addColorStop(0.55,'#ffd27a');gr.addColorStop(1,'#7a4a2a');
    b.fillStyle=gr;b.fillRect(0,0,W,H);
    b.fillStyle='rgba(255,255,255,.55)';for(const [x,y,r] of [[120,200,34],[160,194,26],[480,300,32],[520,292,24]]){b.beginPath();b.arc(x,y,r,0,TAU);b.fill()}
    b.fillStyle='#5a3318';b.fillRect(0,BY+40,W,H);
    b.fillStyle='#3a2a2a';b.fillRect(PX-120,PY-30,240,22);b.fillRect(PX-12,PY-30,24,30);
  })();
  const nb=()=>{bw=Math.max(80,150-score*3);if(gold)bw=Math.max(64,bw*0.72);bk=Math.max(bw/2+30,Math.min(W-bw/2-30,bk))};
  const paint=()=>{
    g.drawImage(bg,0,0);
    const sx=PX+Math.sin(th)*L,sy=PY+Math.cos(th)*L;
    if(st==='swing'){g.strokeStyle='#4a3020';g.lineWidth=5;g.beginPath();g.moveTo(PX,PY);g.lineTo(sx,sy);g.stroke()}
    const x=st==='swing'?sx:bx,y=st==='swing'?sy:by;
    if(st!=='gone'){
      const gg=g.createRadialGradient(x-6,y-6,2,x,y,24);gg.addColorStop(0,'#fff');gg.addColorStop(0.3,'#ff6a5a');gg.addColorStop(1,'#a01830');
      g.fillStyle=gg;g.beginPath();g.arc(x,y,22,0,TAU);g.fill();g.strokeStyle='#fff';g.lineWidth=3;g.stroke();
    }
    const l=bk-bw/2,r=bk+bw/2;
    g.fillStyle=gold?'#ffe14a':'#d9a441';g.beginPath();g.moveTo(l-8,BY-40);g.lineTo(l+10,BY+34);g.lineTo(r-10,BY+34);g.lineTo(r+8,BY-40);g.closePath();g.fill();
    g.strokeStyle='#7a5014';g.lineWidth=5;g.stroke();
    g.strokeStyle='rgba(122,80,20,.5)';g.lineWidth=3;for(let i=1;i<5;i++){g.beginPath();g.moveTo(l+i*(bw/5),BY-36);g.lineTo(l+10+i*((bw-20)/5),BY+32);g.stroke()}
    for(const f of fx){g.globalAlpha=Math.min(1,f.t/10);g.fillStyle=f.c;g.fillRect(f.x,f.y,6,6)}
    g.globalAlpha=1;
    if(flash>0){g.fillStyle=flashC.replace('A',String(flash/16*0.3));g.fillRect(0,0,W,H)}
    g.fillStyle='rgba(60,30,10,.9)';g.font='bold 60px system-ui';g.textAlign='center';g.fillText(String(score),PX+170,150);
    if(strk>1){g.font='bold 26px system-ui';g.fillText('x'+strk,PX+170,190)}
    if(msgT>0){g.fillStyle='#fff';g.font='bold 32px system-ui';g.fillText(msg,PX,420)}
  };

  const recLine=()=>rec?'أحسن نتيجة ليك':(prevBest>0?'أحسن نتيجة قبل كده: '+prevBest:'لسه مفيش نتيجة مسجلة');
  const verdict=()=>score>=8?'إيد ذهبية':(score>=3?'مش وحش':'محتاج تدريب');
  const shareLine=()=>'المرجيحة: دخلت '+score+' كورة وأطول سلسلة '+maxStrk+' في الفحل جيمنج';
  const hideCard=()=>{const c=$('#swEnd',el);if(c){c.style.display='none';c.innerHTML=''}};
  const showCard=()=>{
    const c=$('#swEnd',el);
    if(!c)return;
    c.innerHTML='<div class="panel" style="padding:14px;text-align:center;margin-bottom:10px">'+
      '<div class="big gold">الدور خلص</div>'+
      '<div class="big" style="margin-top:2px">'+verdict()+'</div>'+
      '<div class="big gold" style="margin-top:2px">دخلت '+score+' كورة</div>'+
      '<div class="muted" style="margin-top:4px">أطول سلسلة: '+maxStrk+' · محاولات خلصت: '+thr+'</div>'+
      '<div style="margin-top:4px;font-size:13px">'+recLine()+'</div>'+
      '<div class="row" style="gap:8px;margin-top:10px">'+
        '<button class="btn" id="swAg" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'+
        '<button class="btn alt" id="swSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
      '</div></div>';
    c.style.display='';
    const a=$('#swAg',el);if(a)a.onclick=()=>reset();
    const s=$('#swSh',el);if(s)s.onclick=()=>shareResult('swing',shareLine());
    try{window.scrollTo(0,0)}catch(x){}
  };

  const finish=()=>{
    over=true;rec=false;
    if(score>prevBest&&score>0){rec=true;best=score;try{store.set('swbest',score)}catch(e){}}
    hud();
    const m=$('#wm');if(m)m.style.display='none';
    showCard();paint();
  };
  const miss=()=>{thr++;gold=thr%5===4;nb();lives--;strk=0;hud();beep(170,.25);buzz(60);flash=16;flashC='rgba(255,40,40,A)';msg='فاتت';msgT=26;st='gone';rest=30;if(lives<=0)finish()};
  const step=()=>{
    for(const f of fx){f.x+=f.vx;f.y+=f.vy;f.vy+=0.3;f.t--}
    fx=fx.filter(f=>f.t>0);
    if(flash>0)flash--;if(msgT>0)msgT--;
    if(over)return;
    const spd=1.2+Math.min(1.6,score*0.06);
    bk+=bd*spd*(1+Math.min(1.2,score*0.05));
    if(bk>W-bw/2-30){bk=W-bw/2-30;bd=-1}if(bk<bw/2+30){bk=bw/2+30;bd=1}
    if(st==='swing'){
      om+=-0.0011*Math.sin(th)*8*0.6;
      om+=-Math.sin(th)*0.0022;
      th+=om;
      if(Math.abs(th)>1.15){th=Math.sign(th)*1.15}
    }else if(st==='fly'){
      vy+=G;bx+=vx;by+=vy;
      if(bx<22){bx=22;vx=Math.abs(vx)*0.6}if(bx>W-22){bx=W-22;vx=-Math.abs(vx)*0.6}
      if(by>=BY-30&&vy>0){
        if(Math.abs(bx-bk)<bw/2-4){
          score++;strk++;if(strk>maxStrk)maxStrk=strk;
          if(gold){score+=2;msg='سلة ذهبية +3'}else if(strk>1){score++;msg='سلسلة x'+strk+' +1'}else msg='تمام';
          msgT=30;hud();beep(900,.06);flash=8;flashC='rgba(80,220,120,A)';
          for(let i=0;i<12;i++)fx.push({x:bx,y:BY-30,vx:(Math.random()-.5)*8,vy:-Math.random()*7,t:20,c:'#ffd23a'});
          st='gone';rest=24;thr++;gold=thr%5===4;nb();
        }else if(by>=BY+30){miss()}
      }
    }else if(st==='gone'){
      rest--;if(rest<=0&&!over){st='swing';th=(Math.random()<0.5?-1:1)*0.9;om=0}
    }
  };
  const tap=()=>{
    if(over||st!=='swing')return false;
    const sx=PX+Math.sin(th)*L,sy=PY+Math.cos(th)*L;
    const v=om*L;
    bx=sx;by=sy;vx=Math.cos(th)*v;vy=-Math.sin(th)*v;
    st='fly';beep(420,.04);
    return true;
  };
  cv.addEventListener('pointerdown',e=>{tap();if(e&&e.preventDefault)e.preventDefault()});
  let loopOn=true;
  function reset(){
    score=0;lives=3;strk=0;maxStrk=0;thr=0;gold=false;th=0.9;om=0;st='swing';bk=320;bd=1;bw=150;
    over=false;fx=[];flash=0;msg='';msgT=0;rest=0;rec=false;
    prevBest=store.get('swbest',0)||0;best=prevBest;
    hideCard();
    const m=$('#wm');if(m)m.style.display='';
    nb();hud();paint();
  }
  const aim=(n,good)=>{let k=0;while(k<n&&!over){
      step();k++;
      if(st==='swing'){
        const sx=PX+Math.sin(th)*L,sy=PY+Math.cos(th)*L,v=om*L;
        let x=sx,y=sy,ux=Math.cos(th)*v,uy=-Math.sin(th)*v,t=0,kk=bk,dd=bd;
        const sp=1.2+Math.min(1.6,score*0.06),mul=(1+Math.min(1.2,score*0.05));
        while(y<BY-30&&t<300){uy+=G;x+=ux;y+=uy;t++;kk+=dd*sp*mul;if(kk>W-bw/2-30){kk=W-bw/2-30;dd=-1}if(kk<bw/2+30){kk=bw/2+30;dd=1}if(x<22){x=22;ux=Math.abs(ux)*0.6}if(x>W-22){x=W-22;ux=-Math.abs(ux)*0.6}}
        const on=Math.abs(x-kk)<bw/2*0.5;
        if(good?on:!on)tap();
      }
    }paint();return {score,lives,over}};
  window.__sw=()=>({score:()=>score,lives:()=>lives,over:()=>over,st:()=>st,strk:()=>strk,maxStrk:()=>maxStrk,gold:()=>gold,thr:()=>thr,
    best:()=>best,prevBest:()=>prevBest,rec:()=>rec,verdict,recLine,shareLine,
    step:n=>{for(let i=0;i<(n||1);i++)step();paint()},
    pilot:n=>aim(n,true),
    badPilot:n=>aim(n,false),
    tap:()=>tap(),
    miss:()=>{tap();for(let i=0;i<400&&st==='fly';i++)step();return st},
    render:()=>paint(),off:()=>{loopOn=false},on:()=>{loopOn=true},
    reset:()=>{reset()},
    card:()=>{const c=$('#swEnd',el);return !!c&&c.style.display!=='none'},
    cardText:()=>{const c=$('#swEnd',el);return c?c.textContent:''},
    cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='swEnd',
    hasShare:()=>!!$('#swSh',el),
    share:()=>{const b=$('#swSh',el);if(b){b.click();return true}return false},
    again:()=>{const b=$('#swAg',el);if(b){b.click();return true}return false},
    hud:()=>({s:$('#ws')?$('#ws').textContent:'',l:$('#wl')?$('#wl').textContent:'',b:$('#wb')?$('#wb').textContent:''}),
    msgShown:()=>{const m=$('#wm');return !!m&&m.style.display!=='none'},
    canvas:()=>cv,clientOf:(x,y)=>{const r=cv.getBoundingClientRect();return{x:r.left+x*(r.width/W),y:r.top+y*(r.height/H)}}});
  reset();
  every(16,()=>{if(!loopOn)return;step();paint()});
});
