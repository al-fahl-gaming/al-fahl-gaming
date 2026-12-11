/* ===== فك التشابك ===== */
add('untangle','فك التشابك','🕸️','ألعاب ذكاء','اسحب النقط لحد ما الخطوط ما تتقاطعش — كل مستوى بيزود نقطة، وأسرع وقت لكل مستوى',el=>{
  const W=640,H=480,TAU=6.2831853,PAD=56,PR=13;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('unxbest',{})||{};
  let level=0,pts=[],edges=[],cross=0,solved=false,moves=0,secs=0,t0=0,drag=-1,paused=false,msg='اسحب النقط لحد ما الخطوط ما تتقاطعش';
  let winT=0,hinted=false,prevBest=0,rec=false,solveT=0;

  el.innerHTML=`<div id="unEnd" style="display:none"></div>
  <div class="panel" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0 5px;font-size:12px;text-align:center;padding:8px 4px">
    <span>مستوى <b class="gold" id="unl" style="font-size:18px">1</b></span>
    <span>تقاطعات <b class="gold" id="unc" style="font-size:18px">0</b></span>
    <span>حركات <b class="gold" id="unm" style="font-size:18px">0</b></span>
    <span>أحسن <b id="unb" style="font-size:18px">—</b></span></div>
  <div class="row"><canvas id="unc2" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#12112a;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div class="row" id="unbtns" style="display:flex;gap:10px;max-width:400px;margin:8px auto 0">
    <button class="btn" id="unnew" style="flex:1;font-size:17px;padding:13px">مستوى جديد</button>
    <button class="btn alt" id="unhint" style="flex:1;font-size:16px;padding:13px">رتّبهم</button></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="unh">${msg}</div>`;
  const cv=$('#unc2',el),g=cv.getContext('2d');

  const upd=()=>{
    const a=$('#unl',el);if(a)a.textContent=level+1;
    const b=$('#unc',el);if(b)b.textContent=cross;
    const c=$('#unm',el);if(c)c.textContent=moves;
    const d=$('#unb',el);if(d)d.textContent=best[level]?best[level]+' ث':'—';
    const h=$('#unh',el);if(h)h.textContent=msg;
  };

  const segCross=(a,b,c,d)=>{
    const o=(p,q,r)=>Math.sign((q.x-p.x)*(r.y-p.y)-(q.y-p.y)*(r.x-p.x));
    const o1=o(a,b,c),o2=o(a,b,d),o3=o(c,d,a),o4=o(c,d,b);
    return o1!==o2&&o3!==o4;
  };
  const countCross=()=>{
    let n=0;
    for(let i=0;i<edges.length;i++)for(let j=i+1;j<edges.length;j++){
      const [a,b]=edges[i],[c,d]=edges[j];
      if(a===c||a===d||b===c||b===d)continue;
      if(segCross(pts[a],pts[b],pts[c],pts[d]))n++;
    }
    return n;
  };

  const hideCard=()=>{const c=$('#unEnd',el);if(c){c.style.display='none';c.innerHTML=''}};
  const timeLine=()=>hinted?'حلّتها بـ«رتّبهم» — الوقت مش بيتحسب كرقم':(rec?'أسرع وقت في المستوى ده':(prevBest>0?'أسرع وقت قبل كده: '+prevBest+' ثانية':'لسه مفيش وقت للمستوى ده'));
  const shareLine=()=>'فك التشابك: المستوى '+(level+1)+' في '+solveT+' ثانية بـ'+moves+' حركة';
  const showCard=()=>{
    const c=$('#unEnd',el);
    if(!c)return;
    const last=level>=6;
    c.innerHTML='<div class="panel" style="padding:14px;text-align:center;margin-bottom:10px">'+
      '<div class="big good">فكيت التشابك</div>'+
      '<div class="muted" style="margin-top:2px">المستوى '+(level+1)+' · '+pts.length+' نقطة</div>'+
      '<div class="big gold" style="margin-top:4px">'+solveT+' ثانية</div>'+
      '<div class="muted" style="margin-top:4px">حركات: <b class="gold">'+moves+'</b></div>'+
      '<div style="margin-top:4px;font-size:13px">'+timeLine()+'</div>'+
      '<div class="row" style="gap:8px;margin-top:10px">'+
        '<button class="btn" id="unNext" style="flex:1 1 0;white-space:nowrap;font-size:14px">'+(last?'لغز جديد':'المستوى اللي بعده')+'</button>'+
        '<button class="btn alt" id="unSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
      '</div></div>';
    c.style.display='';
    const hl=$('#unh',el);if(hl)hl.style.display='none';
    const b1=$('#unNext',el);if(b1)b1.onclick=()=>nextLevel();
    const b2=$('#unSh',el);if(b2)b2.onclick=()=>shareResult('untangle',shareLine());
    try{window.scrollTo(0,0)}catch(x){}
  };

  const build=(lvl)=>{
    const n=7+lvl*2;
    pts=[];edges=[];solved=false;moves=0;secs=0;winT=0;hinted=false;rec=false;solveT=0;
    prevBest=best[lvl]||0;
    hideCard();
    const hl=$('#unh',el);if(hl)hl.style.display='';
    const cx=W/2,cy=H/2,rad=Math.min(W,H)/2-PAD;
    for(let i=0;i<n;i++){
      let x,y,tries=0;
      do{x=rr(PAD,W-PAD);y=rr(PAD,H-PAD);tries++}
      while(tries<80&&pts.some(p=>Math.hypot(p.x-x,p.y-y)<PR*4.4));
      pts.push({x,y});
    }
    for(let i=0;i<n;i++)edges.push([i,(i+1)%n]);
    if(n>=6){edges.push([0,2]);edges.push([0,4])}
    if(n>=9)edges.push([0,6]);
    cross=countCross();
    if(cross<3){build(lvl);return}
    t0=Date.now();
    msg='اسحب النقط لحد ما الخطوط ما تتقاطعش';
    upd();
  };

  const circleLayout=()=>{
    const n=pts.length,cx=W/2,cy=H/2,rad=Math.min(W,H)/2-PAD;
    pts.forEach((p,i)=>{const a=-Math.PI/2+i*TAU/n;p.x=cx+Math.cos(a)*rad;p.y=cy+Math.sin(a)*rad});
    cross=countCross();draw();checkWin();
  };

  const checkWin=()=>{
    if(cross>0||solved)return;
    solved=true;
    const t=Math.max(1,Math.round((Date.now()-t0)/1000));
    solveT=t;
    rec=false;
    if(!hinted){
      if(!prevBest||t<prevBest){rec=true;best[level]=t;try{store.set('unxbest',best)}catch(e){}}
    }
    msg=hinted?'فكيتها بالترتيب التلقائي — الوقت مش بيتحسب':'برافو! فكيت التشابك في '+t+' ثانية و'+moves+' حركة';
    winT=1;upd();showCard();
  };

  const draw=()=>{
    g.fillStyle='#12112a';g.fillRect(0,0,W,H);
    const bg=g.createRadialGradient(W/2,H/2,60,W/2,H/2,W*0.62);
    bg.addColorStop(0,'#242048');bg.addColorStop(1,'#0e0d1e');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    // edges
    for(let i=0;i<edges.length;i++){
      const [a,b]=edges[i];
      let bad=false;
      for(let j=0;j<edges.length;j++){
        if(j===i)continue;
        const [c,d]=edges[j];
        if(a===c||a===d||b===c||b===d)continue;
        if(segCross(pts[a],pts[b],pts[c],pts[d])){bad=true;break}
      }
      g.strokeStyle=solved?'rgba(110,255,170,.9)':(bad?'rgba(255,110,110,.85)':'rgba(120,170,255,.75)');
      g.lineWidth=solved?7:6;g.lineCap='round';
      g.beginPath();g.moveTo(pts[a].x,pts[a].y);g.lineTo(pts[b].x,pts[b].y);g.stroke();
    }
    // points
    pts.forEach((p,i)=>{
      g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.arc(p.x+2,p.y+4,PR,0,TAU);g.fill();
      const gr=g.createRadialGradient(p.x-5,p.y-6,3,p.x,p.y,PR);
      gr.addColorStop(0,'#ffe9a8');gr.addColorStop(1,i===drag?'#ff9f1a':'#e8b24a');
      g.fillStyle=gr;g.beginPath();g.arc(p.x,p.y,PR,0,TAU);g.fill();
      g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=2.5;g.stroke();
    });
  };

  const toXY=e=>{const r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*(W/r.width),y:(e.clientY-r.top)*(H/r.height)}};
  cv.addEventListener('pointerdown',e=>{
    e.preventDefault();
    if(solved)return;
    const p=toXY(e);let bi=-1,bd=1e9;
    pts.forEach((q,i)=>{const d=Math.hypot(q.x-p.x,q.y-p.y);if(d<bd){bd=d;bi=i}});
    if(bd<PR*2.4){drag=bi;try{cv.setPointerCapture(e.pointerId)}catch(_){}moves++;}
    upd();
  });
  cv.addEventListener('pointermove',e=>{
    if(drag<0||solved)return;
    e.preventDefault();
    const p=toXY(e);
    pts[drag].x=Math.max(PR+6,Math.min(W-PR-6,p.x));
    pts[drag].y=Math.max(PR+6,Math.min(H-PR-6,p.y));
    cross=countCross();checkWin();upd();draw();
  });
  const endDrag=()=>{if(drag>=0){drag=-1;cross=countCross();checkWin();upd();draw()}};
  cv.addEventListener('pointerup',endDrag);
  cv.addEventListener('pointercancel',endDrag);

  const nextLevel=()=>{
    let note='';
    if(solved&&level<6)level++;
    else if(solved)note='دي آخر مستوى — بنجيب لك لغز جديد في نفس المستوى';
    build(level);
    if(note)msg=note;
    draw();upd();
  };

  $('#unnew',el).addEventListener('click',()=>nextLevel());
  $('#unhint',el).addEventListener('click',()=>{hinted=true;moves+=5;circleLayout();upd()});

  every(200,()=>{
    if(paused||solved)return;
    secs=Math.round((Date.now()-t0)/1000);upd();
  });

  window.__unx=()=>({n:()=>pts.length,cross:()=>cross,level:()=>level,moves:()=>moves,solved:()=>solved,
    hinted:()=>hinted,rec:()=>rec,best:()=>best[level]||0,prevBest:()=>prevBest,solveT:()=>solveT,secs:()=>secs,
    msg:()=>msg,timeLine,shareLine,
    card:()=>{const c=$('#unEnd',el);return !!c&&c.style.display!=='none'},
    cardText:()=>{const c=$('#unEnd',el);return c?c.textContent:''},
    cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='unEnd',
    hasShare:()=>!!$('#unSh',el),
    share:()=>{const b=$('#unSh',el);if(b){b.click();return true}return false},
    hint:()=>{const b=$('#unhint',el);if(b){b.click();return true}return false},
    newPuzzle:()=>{const b=$('#unnew',el);if(b){b.click();return true}return false},
    next:()=>{const b=$('#unNext',el);if(b){b.click();return true}return false},
    restart:()=>{level=0;build(0);draw();upd()},
    solve:()=>{circleLayout();upd()},
    pause:v=>{paused=!!v},
    ptPos:i=>({x:pts[i].x,y:pts[i].y}),
    clientOf:(x,y)=>{const r=cv.getBoundingClientRect();return {x:r.left+x*(r.width/W),y:r.top+y*(r.height/H)}},
    canvas:()=>cv});
  window.__unxdbg=()=>({n:pts.length,cross,level,moves,solved,secs,best:best[level]||0,pts:pts.map(p=>({x:Math.round(p.x),y:Math.round(p.y)}))});
  window.__unxset=(i,x,y)=>{pts[i].x=x;pts[i].y=y;cross=countCross();checkWin();draw();upd()};
  window.__unxcircle=()=>{circleLayout();upd()};
  window.__unxnew=()=>{level=0;build(0);draw();upd()};
  window.__unxpause=v=>{paused=!!v};

  build(0);draw();
});
