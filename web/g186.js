/* ===== جسر النينجا ===== */
add('stickhero','جسر النينجا','🥷','ألعاب سرعة','اضغط واستمر عشان العصاية تطول، وسيبها لما توصل للجزيرة التانية بالظبط',el=>{
  const W=640,H=800,PY=560,HX=200;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let cur,nxt,cam=0,len=0,ang=0,st='idle',hx=0,hy=0,vy=0,score=0,over=false,fx=[],perf=0,combo=0,pdB=0,walkT=0,goal=0,okLand=false,pdMsg=0,tgtCam=0;
  let best=store.get('shbest',0)||0,prevBest=best,rec=false,loopOn=true;

  el.innerHTML=`<div id="shEnd" style="display:none"></div>
  <div class="panel row" style="justify-content:space-between;gap:4px;font-size:13px;text-align:center">
    <span style="white-space:nowrap">نتيجة <b class="gold" id="hs2" style="font-size:19px">0</b></span>
    <span style="white-space:nowrap;font-size:12px">مظبوط <b id="hp" style="font-size:17px">0</b></span>
    <span style="white-space:nowrap;font-size:12px">أطول نتيجة <b class="gold" id="hb2" style="font-size:17px">—</b></span></div>
  <canvas id="hc2" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas>
  <div class="panel" id="hm2" style="text-align:center;font-size:14px;margin-top:8px">دوس واستمر عشان العصاية تطول، وسيبها عشان تقع</div>`;
  const cv=$('#hc2',el),g=cv.getContext('2d');

  const hud=()=>{
    const a=$('#hs2',el);if(a)a.textContent=score;
    const b=$('#hb2',el);if(b)b.textContent=(best>0)?best:'—';
    const c=$('#hp',el);if(c)c.textContent=perf;
  };
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;
  (()=>{
    const b=bg.getContext('2d');
    const gr=b.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#ff9a5a');gr.addColorStop(.45,'#ffd9a0');gr.addColorStop(1,'#7a4a8f');
    b.fillStyle=gr;b.fillRect(0,0,W,H);
    b.fillStyle='rgba(255,250,220,.9)';b.beginPath();b.arc(480,170,48,0,7);b.fill();
  })();
  const skyline=document.createElement('canvas');skyline.width=1280;skyline.height=300;
  (()=>{
    const b=skyline.getContext('2d');b.fillStyle='rgba(70,40,90,.55)';
    let x=0,i=0;while(x<1280){const w=50+((i*37)%60),h=60+((i*91)%170);b.fillRect(x,300-h,w,h);x+=w+8;i++}
  })();
  const mkPlat=(x,w)=>({x,w});
  const next=()=>{
    const wd=Math.max(44,rr(54,130)-Math.min(30,score*1.5));
    const gp=rr(50,Math.min(300,120+score*6));
    return mkPlat(cur.x+cur.w+gp,wd);
  };
  const edge=()=>cur.x+cur.w;

  const paint=()=>{
    g.drawImage(bg,0,0);
    const sx=-(cam*0.3)%1280;
    g.drawImage(skyline,sx,PY-250);g.drawImage(skyline,sx+1280,PY-250);
    g.fillStyle='#1d1530';
    const draw=(p)=>{if(!p)return;const x=p.x-cam;if(x>W+20||x+p.w<-20)return;g.fillRect(x,PY,p.w,H-PY);g.fillStyle='#3a2a5a';g.fillRect(x,PY,p.w,8);g.fillStyle='#1d1530'};
    draw(cur);draw(nxt);
    if(nxt){
      g.fillStyle='#e8243c';const px=nxt.x+nxt.w/2-cam;g.fillRect(px-5,PY,10,6);
    }
    if(len>0){
      g.save();g.translate(edge()-cam,PY);g.rotate(ang*Math.PI/180);
      g.fillStyle='#2a1a10';g.fillRect(-4,-len,8,len);g.fillStyle='#6b3b1c';g.fillRect(-4,-len,4,len);
      g.restore();
    }
    const x=hx-cam,y=hy;
    const bob=(st==='walk')?Math.sin(walkT*0.9)*3:0;
    g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(x,PY+3,13,4,0,0,7);g.fill();
    g.fillStyle='#14121f';
    g.beginPath();if(g.roundRect)g.roundRect(x-12,y-34+bob,24,26,6);else g.rect(x-12,y-34+bob,24,26);g.fill();
    g.fillRect(x-10,y-10+bob,8,10-bob);g.fillRect(x+2,y-10,8,10);
    g.fillStyle='#f1c9a0';g.fillRect(x-9,y-28+bob,18,7);
    g.fillStyle='#e8243c';g.fillRect(x-12,y-33+bob,24,5);g.fillRect(x-17,y-31+bob,6,3);
    g.fillStyle='#000';g.fillRect(x+2,y-26+bob,3,3);
    for(const f of fx){g.globalAlpha=Math.min(1,f.t/10);g.fillStyle=f.c;g.fillRect(f.x-cam,f.y,5,5)}
    g.globalAlpha=1;
    if(!over){
      g.fillStyle='rgba(255,255,255,.92)';g.font='bold 64px system-ui';g.textAlign='center';
      g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=6;g.strokeText(String(score),W/2,110);g.fillText(String(score),W/2,110);
      if(pdMsg>0){
        g.fillStyle='#e8243c';g.font='bold 32px system-ui';g.textAlign='center';
        const t='مظبوط · '+pdB+' نقط'+(combo>1?' · كومبو '+combo:'');
        g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=5;g.strokeText(t,W/2,170);g.fillText(t,W/2,170);
      }
    }
  };

  const verdict=()=>score>=30?'جسّار محترف':(score>=12?'مش وحش':'محتاج تدريب');
  const recLine=()=>rec?'أطول نتيجة ليك':(prevBest>0?'أطول نتيجة قبل كده: '+prevBest:'لسه مفيش نتيجة مسجلة');
  const shareLine=()=>'جسر النينجا: عدّيت '+score+' جزيرة وضربت '+perf+' ضربة مظبوطة في الفحل جيمنج';
  const hideCard=()=>{const c=$('#shEnd',el);if(c){c.style.display='none';c.innerHTML=''}};
  const showCard=()=>{
    const c=$('#shEnd',el);
    if(!c)return;
    c.innerHTML='<div class="panel" style="padding:14px;text-align:center;margin-bottom:10px">'+
      '<div class="big gold">وقع النينجا</div>'+
      '<div class="big" style="margin-top:2px">'+verdict()+'</div>'+
      '<div class="big gold" style="margin-top:2px">عدّيت '+score+' جزيرة</div>'+
      '<div style="margin-top:4px;font-size:13px">ضربات مظبوطة: '+perf+'</div>'+
      '<div style="margin-top:4px;font-size:13px">'+recLine()+'</div>'+
      '<div class="row" style="gap:8px;margin-top:10px">'+
        '<button class="btn" id="shAg" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'+
        '<button class="btn alt" id="shSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
      '</div></div>';
    c.style.display='';
    const a=$('#shAg',el);if(a)a.onclick=()=>reset();
    const s=$('#shSh',el);if(s)s.onclick=()=>shareResult('stickhero',shareLine());
    try{window.scrollTo(0,0)}catch(x){}
  };

  const init=()=>{
    cur=mkPlat(0,HX+10);nxt=null;cam=0;len=0;ang=0;st='idle';score=0;perf=0;combo=0;pdB=0;over=false;fx=[];pdMsg=0;walkT=0;
    hx=HX-14;hy=PY;vy=0;okLand=false;goal=0;tgtCam=0;rec=false;
    nxt=next();
    prevBest=store.get('shbest',0)||0;best=prevBest;
  };
  const reset=()=>{
    init();hideCard();
    const m=$('#hm2',el);if(m){m.style.display='';m.textContent='دوس واستمر عشان العصاية تطول، وسيبها عشان تقع'}
    hud();paint();
  };

  const finish=()=>{
    over=true;
    if(score>prevBest&&score>0){rec=true;best=score;try{store.set('shbest',best)}catch(e){}}
    hud();
    const m=$('#hm2',el);if(m)m.style.display='none';
    paint();showCard();
  };

  const step=()=>{
    fx=fx.filter(f=>{f.x+=f.vx;f.y+=f.vy;f.vy+=0.4;f.t--;return f.t>0});
    if(pdMsg>0)pdMsg--;
    if(over)return;
    if(st==='grow'){len=Math.min(560,len+6)}
    else if(st==='fall'){
      ang=Math.min(90,ang+5);
      if(ang>=90){
        const end=edge()+len;
        okLand=end>=nxt.x&&end<=nxt.x+nxt.w;
        const centered=okLand&&Math.abs(end-(nxt.x+nxt.w/2))<=7;
        if(centered){combo++;pdB=Math.min(combo,5);score+=pdB;perf++;pdMsg=44;beep(900+pdB*90,.09)}else if(okLand)combo=0;
        goal=okLand?nxt.x+nxt.w-14:end+16;
        st='walk';walkT=0;
      }
    }else if(st==='walk'){
      walkT++;hx=Math.min(goal,hx+6);
      if(hx>=goal){
        if(okLand){
          score++;beep(700,.05);hud();
          cur=nxt;len=0;ang=0;nxt=next();tgtCam=edge()-HX;st='scroll';
        }else{st='drop';vy=0;beep(200,.3);buzz(60)}
      }
    }else if(st==='scroll'){
      const d=tgtCam-cam;if(Math.abs(d)<3){cam=tgtCam;st='idle'}else cam+=d*0.18;
    }else if(st==='drop'){
      vy+=0.8;hy+=vy;if(hy>H+80){finish()}
    }
  };
  const down=()=>{if(over||st!=='idle')return;st='grow';len=0;ang=0;const m=$('#hm2',el);if(m)m.textContent='سيب في الوقت المناسب'};
  const rel=()=>{if(st==='grow'){st='fall';beep(300,.04)}};

  cv.addEventListener('pointerdown',e=>{down();if(e&&e.preventDefault)e.preventDefault()});
  cv.addEventListener('pointerup',rel);cv.addEventListener('pointercancel',rel);cv.addEventListener('pointerleave',rel);

  const cardOn=()=>{const c=$('#shEnd',el);return !!c&&c.style.display!=='none'};
  window.__sh=()=>({
    score:()=>score,perf:()=>perf,combo:()=>combo,over:()=>over,st:()=>st,len:()=>len,best:()=>best,prevBest:()=>prevBest,rec:()=>rec,
    need:()=>nxt?nxt.x+nxt.w/2-edge():0,minNeed:()=>nxt?nxt.x-edge():0,maxNeed:()=>nxt?nxt.x+nxt.w-edge():0,
    verdict,recLine,shareLine,
    step:n=>{for(let i=0;i<(n||1);i++)step();paint()},
    pilot:n=>{for(let i=0;i<(n||1)&&!over;i++){
      if(st==='idle'){down()}
      if(st==='grow'&&len>=nxt.x+nxt.w/2-edge()-2)rel();
      step()}paint()},
    fail:n=>{for(let i=0;i<(n||1)&&!over;i++){
      if(st==='idle'){down()}
      if(st==='grow'&&len>=Math.max(12,nxt.x-edge()-10))rel();
      step()}paint()},
    tap:()=>{down()},drop:()=>{rel()},
    render:()=>paint(),
    off:()=>{loopOn=false},on:()=>{loopOn=true},
    card:cardOn,cardText:()=>{const c=$('#shEnd',el);return c?c.textContent:''},
    cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='shEnd',
    hasShare:()=>!!$('#shSh',el),
    share:()=>{const b=$('#shSh',el);if(b){b.click();return true}return false},
    again:()=>{const b=$('#shAg',el);if(b){b.click();return true}return false},
    restartBtn:()=>null,
    hud:()=>({s:$('#hs2',el)?$('#hs2',el).textContent:'',p:$('#hp',el)?$('#hp',el).textContent:'',b:$('#hb2',el)?$('#hb2',el).textContent:''}),
    msgShown:()=>{const m=$('#hm2',el);return !!m&&m.style.display!=='none'},
    canvas:()=>cv,
    clientOf:x=>{const r=cv.getBoundingClientRect();return{x:r.left+x*(r.width/W),y:r.top+0.5*r.height}}
  });

  init();paint();
  every(16,()=>{if(!loopOn)return;step();paint()});
});
