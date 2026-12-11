/* ===== برمجة الروبوت ===== */
add('robot','برمجة الروبوت','🤖','ألعاب ذكاء','رتّب الأوامر (قدّم ولف) وركّب برنامج يوصّل الروبوت للنجمة',el=>{
  const W=640,H=560,TAU=6.2831853;
  const N=6,CELL=80,X0=(W-N*CELL)/2,Y0=52;
  const plWin=n=>n===0?'ولا مرة':n===1?'مرة واحدة':n===2?'مرتين':n<=10?n+' مرات':n+' مرة';
  const plStar=n=>n===0?'ولا نجمة':n===1?'نجمة واحدة':n===2?'نجمتين':n<=10?n+' نجوم':n+' نجمة';
  const plCmd=n=>n===0?'ولا أمر':n===1?'أمر واحد':n===2?'أمرين':n<=10?n+' أوامر':n+' أمر';
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('rbtbest',0)||0;
  let score=0,left=90,over=false,msg='رتّب الأوامر وبعدها شغّل البرنامج';
  let level=0,robot={r:5,c:0,d:0},star={r:0,c:5},walls=[],cmds=[],running=false,pc=0;
  let flash=0,flashCol='#6ee7a8',won=0,usedCmds=0,cardInfo=null,startBest=best;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>مراحل <b class="gold" id="rbs" style="font-size:19px">0</b></span>
    <span>أحسن <b id="rbb" style="font-size:19px">${best}</b></span>
    <span>الوقت <b class="gold" id="rbt" style="font-size:19px">90</b></span></div>
  <div class="row"><canvas id="rbc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#16202f;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div id="rbq" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;min-height:34px;max-width:400px;margin:10px auto 0;font-size:22px"></div>
  <div id="rbbar" style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;max-width:400px;margin:8px auto 0"></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="rbh">${msg}</div>`;
  const cv=$('#rbc',el),g=cv.getContext('2d'),q=$('#rbq',el),bar=$('#rbbar',el);

  const upd=()=>{
    const a=$('#rbs',el);if(a)a.textContent=score;
    const b=$('#rbb',el);if(b)b.textContent=best;
    const c=$('#rbt',el);if(c)c.textContent=Math.max(0,Math.ceil(left));
    const d=$('#rbh',el);if(d)d.textContent=over?'النتيجة فوق — «العب تاني» تبدأ جولة جديدة':msg;
  };

  const mkBtn=(label,fn,bg)=>{
    const b=document.createElement('button');
    b.textContent=label;
    b.style.cssText='border:0;border-radius:14px;padding:12px 14px;font-size:20px;font-weight:800;color:#10202e;background:'+(bg||'linear-gradient(#ffd86b,#f0a72c)')+';box-shadow:0 4px 10px #0007;cursor:pointer';
    b.onclick=fn;
    bar.appendChild(b);
    return b;
  };

  const renderQueue=()=>{
    q.innerHTML='';
    if(!cmds.length){
      const s=document.createElement('span');
      s.textContent='لسه مفيش أوامر';
      s.style.cssText='color:#7d90ad;font-size:14px';
      q.appendChild(s);
      return;
    }
    cmds.forEach(c=>{
      const s=document.createElement('span');
      s.textContent=c==='f'?'↑':(c==='l'?'↰':'↱');
      s.style.cssText='width:34px;height:34px;display:flex;align-items:center;justify-content:center;border-radius:10px;background:#22344a;color:#eaf3ff;font-size:18px;font-weight:800';
      q.appendChild(s);
    });
  };

  const blocked=(r,c)=>{
    if(r<0||c<0||r>=N||c>=N)return true;
    return walls.some(w=>w.r===r&&w.c===c);
  };

  const pathExists=(start,target,ws)=>{
    const seen={},key=(r,c)=>r+','+c;
    const qq=[start];seen[key(start.r,start.c)]=1;
    while(qq.length){
      const cur=qq.shift();
      if(cur.r===target.r&&cur.c===target.c)return true;
      [[1,0],[-1,0],[0,1],[0,-1]].forEach(([dr,dc])=>{
        const nr=cur.r+dr,nc=cur.c+dc;
        if(nr<0||nc<0||nr>=N||nc>=N)return;
        if(ws.some(w=>w.r===nr&&w.c===nc))return;
        if(seen[key(nr,nc)])return;
        seen[key(nr,nc)]=1;qq.push({r:nr,c:nc});
      });
    }
    return false;
  };

  const newLevel=()=>{
    running=false;pc=0;cmds=[];renderQueue();
    let tries=0;
    do{
      robot={r:Math.floor(rr(0,N)),c:Math.floor(rr(0,N)),d:Math.floor(rr(0,4))};
      star={r:Math.floor(rr(0,N)),c:Math.floor(rr(0,N))};
      const nw=Math.min(9,2+level);
      walls=[];
      for(let i=0;i<nw;i++){
        const w={r:Math.floor(rr(0,N)),c:Math.floor(rr(0,N))};
        if((w.r===robot.r&&w.c===robot.c)||(w.r===star.r&&w.c===star.c))continue;
        walls.push(w);
      }
      tries++;
    }while((star.r===robot.r&&star.c===robot.c||!pathExists(robot,star,walls))&&tries<80);
    msg='رتّب الأوامر وبعدها شغّل البرنامج';upd();draw();
  };

  const drawStar=(cx,cy,s)=>{
    g.beginPath();
    for(let i=0;i<10;i++){
      const a=-Math.PI/2+i*Math.PI/5,r=i%2?s*.45:s;
      const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;
      if(i===0)g.moveTo(x,y);else g.lineTo(x,y);
    }
    g.closePath();g.fillStyle='#ffd54a';g.fill();
    g.strokeStyle='#b98a12';g.lineWidth=3;g.stroke();
  };

  const draw=()=>{
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#1d2b41');bg.addColorStop(1,'#101927');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){
      const x=X0+c*CELL,y=Y0+r*CELL;
      g.beginPath();g.fillStyle=(r+c)%2?'#182636':'#1b2a3c';g.rect(x,y,CELL,CELL);g.fill();
      g.beginPath();g.strokeStyle='#243a52';g.lineWidth=1;g.rect(x,y,CELL,CELL);g.stroke();
    }
    walls.forEach(w=>{
      const x=X0+w.c*CELL+6,y=Y0+w.r*CELL+6;
      g.beginPath();
      if(g.roundRect)g.roundRect(x,y,CELL-12,CELL-12,10);else g.rect(x,y,CELL-12,CELL-12);
      g.fillStyle='#2f3f56';g.fill();
      g.beginPath();g.strokeStyle='#46617f';g.lineWidth=2;
      if(g.roundRect)g.roundRect(x,y,CELL-12,CELL-12,10);else g.rect(x,y,CELL-12,CELL-12);
      g.stroke();
    });
    drawStar(X0+star.c*CELL+CELL/2,Y0+star.r*CELL+CELL/2,26);
    const rx=X0+robot.c*CELL+CELL/2,ry=Y0+robot.r*CELL+CELL/2;
    g.beginPath();g.fillStyle='#0d1622';g.ellipse(rx,ry+24,24,8,0,0,TAU);g.fill();
    g.beginPath();
    if(g.roundRect)g.roundRect(rx-24,ry-26,48,50,14);else g.rect(rx-24,ry-26,48,50);
    g.fillStyle='#8fd8ff';g.fill();
    g.beginPath();g.strokeStyle='#2b6f96';g.lineWidth=3;
    if(g.roundRect)g.roundRect(rx-24,ry-26,48,50,14);else g.rect(rx-24,ry-26,48,50);
    g.stroke();
    g.beginPath();g.fillStyle='#0d1622';
    g.arc(rx-9,ry-4,4.5,0,TAU);g.fill();
    g.beginPath();g.fillStyle='#0d1622';g.arc(rx+9,ry-4,4.5,0,TAU);g.fill();
    g.beginPath();g.strokeStyle='#0d1622';g.lineWidth=3;
    g.arc(rx,ry+6,9,.15*Math.PI,.85*Math.PI);g.stroke();
    const ang=[-Math.PI/2,0,Math.PI/2,Math.PI][robot.d];
    const ax=rx+Math.cos(ang)*34,ay=ry+Math.sin(ang)*34;
    g.beginPath();g.fillStyle='#ffd54a';
    g.moveTo(ax+Math.cos(ang)*10,ay+Math.sin(ang)*10);
    g.lineTo(ax+Math.cos(ang+2.4)*10,ay+Math.sin(ang+2.4)*10);
    g.lineTo(ax+Math.cos(ang-2.4)*10,ay+Math.sin(ang-2.4)*10);
    g.closePath();g.fill();
    if(flash>0){g.save();g.globalAlpha=Math.min(.3,flash);g.fillStyle=flashCol;g.fillRect(0,0,W,H);g.restore()}
  };

  const resetRobot=()=>{robot.r=startPos.r;robot.c=startPos.c;robot.d=startPos.d;pc=0;running=false};
  let startPos={r:5,c:0,d:0};

  const step=()=>{
    if(!running)return;
    if(pc>=cmds.length){
      running=false;msg='خلصت الأوامر ومش وصلت للنجمة';flash=.4;flashCol='#ff6b5c';
      upd();draw();setTimeout(()=>{if(!over)resetRobot();draw()},600);
      return;
    }
    const c=cmds[pc++];
    if(c==='l')robot.d=(robot.d+3)%4;
    else if(c==='r')robot.d=(robot.d+1)%4;
    else{
      const dr=[-1,0,1,0][robot.d],dc=[0,1,0,-1][robot.d];
      const nr=robot.r+dr,nc=robot.c+dc;
      if(blocked(nr,nc)){
        running=false;msg='الروبوت خبط في حيطة! عدّل الأوامر';flash=.45;flashCol='#ff6b5c';
        upd();draw();setTimeout(()=>{if(!over)resetRobot();draw()},700);
        return;
      }
      robot.r=nr;robot.c=nc;
    }
    draw();
    if(robot.r===star.r&&robot.c===star.c){
      running=false;score++;won++;level++;
      if(score>best){best=score;store.set('rbtbest',best)}
      msg='وصل للنجمة! +١';flash=.45;flashCol='#6ee7a8';upd();draw();
      setTimeout(()=>{if(!over)newLevel()},800);
      return;
    }
    setTimeout(step,320);
  };

  const startRun=()=>{
    if(over||running)return;
    if(!cmds.length){msg='ضيف أوامر الأول';upd();return}
    startPos={r:robot.r,c:robot.c,d:robot.d};
    running=true;pc=0;msg='البرنامج شغال...';upd();step();
  };

  const clearAll=()=>{
    if(running)return;
    cmds=[];renderQueue();msg='مسحت الأوامر';upd();
  };

  const addCmd=(c)=>{
    if(over||running)return;
    if(cmds.length>=12){msg='الأوامر كتير — امسح شوية';upd();return}
    cmds.push(c);usedCmds++;renderQueue();msg='كمّل الأوامر وشغّل';upd();
  };

  mkBtn('↑ قدّم',()=>addCmd('f'));
  mkBtn('↰ شمال',()=>addCmd('l'));
  mkBtn('↱ يمين',()=>addCmd('r'));
  mkBtn('▶ شغّل',startRun,'linear-gradient(#8ff0b8,#3fbf7f)');
  mkBtn('🗑 مسح',clearAll,'linear-gradient(#ffb1a5,#e2564a)');

  const showCard=(rec)=>{
    const o=$('#rbCard',el);if(o)o.remove();
    const t=rec?'رقم قياسي جديد!':'خلص الوقت';
    const tcol=rec?'#69f0ae':'#ffd54a';
    const l1='وصّلت للنجمة '+plWin(score);
    const l2='كتبت '+plCmd(usedCmds)+' في الجولة';
    const l3='أحسن نتيجة عندك: '+plStar(best);
    cardInfo={t:t,l1:l1,l2:l2,l3:l3,s:l1+' · '+l2+' · '+l3};
    const d=document.createElement('div');
    d.id='rbCard';d.className='panel';
    d.style.cssText='margin:0 0 8px;text-align:center;padding:12px 8px';
    d.innerHTML='<div style="font-size:20px;font-weight:800;color:'+tcol+'">'+t+'</div>'
      +'<div style="font-size:15px;margin-top:6px">'+l1+'</div>'
      +'<div style="font-size:13.5px;margin-top:3px">'+l2+'</div>'
      +'<div style="font-size:12.5px;color:#bda9ff;margin-top:3px">'+l3+'</div>'
      +'<div style="display:flex;gap:8px;margin-top:12px">'
      +'<button class="btn" id="rbA" style="flex:1 1 0;white-space:nowrap;font-size:15px;padding:11px">العب تاني</button>'
      +'<button class="btn alt" id="rbSh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:11px">شارك نتيجتك</button>'
      +'</div>';
    el.insertBefore(d,el.firstChild);
    const a=$('#rbA',el);if(a)a.onclick=()=>reset();
    const sh=$('#rbSh',el);if(sh)sh.onclick=()=>shareResult('robot','برمجة الروبوت · '+cardInfo.s);
    const qq=$('#rbq',el);if(qq)qq.style.display='none';
    const bb=$('#rbbar',el);if(bb)bb.style.display='none';
  };

  const reset=()=>{score=0;left=90;over=false;level=0;flash=0;won=0;cmds=[];running=false;usedCmds=0;cardInfo=null;startBest=best;
    const oc=$('#rbCard',el);if(oc)oc.remove();
    const qq=$('#rbq',el);if(qq)qq.style.display='';
    const bb=$('#rbbar',el);if(bb)bb.style.display='';
    newLevel();upd()};

  every(200,()=>{
    if(over)return;
    left-=.2;
    if(flash>0)flash=Math.max(0,flash-.06);
    if(left<=0){over=true;running=false;const rec=score>startBest;if(score>best){best=score;store.set('rbtbest',best);msg='رقم قياسي!'}else msg='خلص الوقت';showCard(rec)}
    upd();
    if(flash>0)draw();
  });

  window.__rbdbg=()=>({robot:{...robot},star:{...star},walls:walls.slice(),cmds:cmds.slice(),score,left,over,running,level,usedCmds,best,dirs:4});
  window.__rb={
    st:()=>window.__rbdbg(),
    card:()=>{const c=$('#rbCard',el);return c?c.textContent:''},
    info:()=>cardInfo,
    end:()=>{left=0.05},
    reset:()=>reset(),
    add:c=>addCmd(c),
    run:()=>startRun(),
    best:()=>best
  };
  window.__rbset=(seq)=>seq.forEach(x=>addCmd(x));
  newLevel();startPos={r:robot.r,c:robot.c,d:robot.d};upd();draw();
});
