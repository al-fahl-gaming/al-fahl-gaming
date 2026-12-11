/* ===== لعبة تسلل ===== */
add('stealth','تسلل','🥷','ألعاب ذكاء','انت لص بتحاول توصل للباب الأخضر من غير ما حد يشوفك. دوس على المربع اللي جنبك تنقل خطوة واحدة، والحراس بيمشوا كل ما تتحرك وبيشوفوا 3 مربعات قدامهم. لو دخلت في نور حارس أو خبطت فيه اتقبض عليك وترجع المرحلة من الأول',el=>{
  const W=640,H=640,GW=7,GH=7,C=W/GW,RANGE=3;
  const LV=[
    {walls:[],exit:{x:6,y:0},guards:[[3,1,3,5]]},
    {walls:[[1,3],[5,3]],exit:{x:6,y:0},guards:[[2,1,2,5],[5,0,5,2]]},
    {walls:[[1,2],[3,4],[5,1]],exit:{x:6,y:0},guards:[[2,0,2,4],[4,6,4,2],[6,3,6,6]]},
    {walls:[[1,4],[3,2],[4,5],[6,1]],exit:{x:6,y:0},guards:[[2,1,2,5],[4,0,4,3],[6,5,6,2],[0,3,3,3]]},
    {walls:[[1,3],[2,5],[4,2],[5,4]],exit:{x:6,y:0},guards:[[2,0,2,4],[3,6,3,2],[5,1,5,5],[6,4,6,2],[0,1,4,1]]}
  ];
  const BTN='flex:1 1 0;min-width:0;border:0;border-radius:14px;padding:12px 6px;font-size:15px;font-weight:800;cursor:pointer;white-space:nowrap';
  const DOT=(c)=>'<span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:'+c+';vertical-align:middle;margin-left:3px"></span>';
  let lvl=0,turns=0,total=0,px=0,py=GH-1,over=false,won=false,caught=false,finished=false,msg='';
  let best=null,prevBest=0;

  const readBest=()=>{const v=store.get('stealthbest',null);return (typeof v==='number'&&v>0)?v:null};
  const bestTxt=()=>{const b=readBest();return b?b+' حركة':'—'};
  const verdict=()=>total<=72?'ظل خفي':(total<=95?'مش وحش':'محتاج تدريب');
  const recLine=()=>{
    if(total>0&&(prevBest===0||total<prevBest))return 'أحسن نتيجة ليك: '+total+' حركة';
    if(prevBest>0)return 'أحسن نتيجة قبل كده: '+prevBest+' حركة';
    return 'لسه مفيش نتيجة مسجلة';
  };
  const shareLine=()=>'خلصت الخمس مراحل في تسلل في '+total+' حركة';

  const cur=()=>LV[Math.min(lvl,LV.length-1)];
  const inB=(x,y)=>x>=0&&y>=0&&x<GW&&y<GH;
  const isWall=(x,y)=>!inB(x,y)||cur().walls.some(w=>w[0]===x&&w[1]===y);
  const ex=()=>cur().exit;
  const seqOf=gd=>{
    const ax=gd[0],ay=gd[1],bx=gd[2],by=gd[3],horiz=(ay===by);
    const n=Math.abs(horiz?bx-ax:by-ay)+1,s=[];
    for(let i=0;i<n;i++)s.push(horiz?[ax+Math.sign(bx-ax)*i,ay]:[ax,ay+Math.sign(by-ay)*i]);
    if(n>1)for(let i=n-2;i>=1;i--)s.push(s[i]);
    return s;
  };
  const guardsAt=t=>cur().guards.map(gd=>{
    const s=seqOf(gd),n=s.length,a=s[t%n],b=s[(t+1)%n];
    return {x:a[0],y:a[1],dx:n>1?Math.sign(b[0]-a[0]):0,dy:n>1?Math.sign(b[1]-a[1]):0};
  });
  const seen=(x,y,t)=>{
    const gs=guardsAt(t);
    for(let k=0;k<gs.length;k++){
      const gd=gs[k];
      if(!gd.dx&&!gd.dy)continue;
      for(let i=1;i<=RANGE;i++){
        const cx=gd.x+gd.dx*i,cy=gd.y+gd.dy*i;
        if(!inB(cx,cy)||isWall(cx,cy))break;
        if(cx===x&&cy===y)return true;
      }
    }
    return false;
  };
  const guardOn=(x,y,t)=>guardsAt(t).some(gd=>gd.x===x&&gd.y===y);

  el.innerHTML=`<div id="stEnd" class="panel" style="display:none;text-align:center;padding:14px 10px;margin-bottom:10px">
      <div style="font-size:18px;font-weight:800;color:#ffd54a">خلصت كل المراحل</div>
      <div id="stV" style="font-size:16px;font-weight:800;margin-top:6px"></div>
      <div id="stSc" style="font-size:15px;margin-top:6px"></div>
      <div id="stRec" style="font-size:13px;opacity:.85;margin-top:6px"></div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button id="stAg" style="background:linear-gradient(#ffd86b,#f0a72c);color:#10202e;${BTN}">من الأول</button>
        <button id="stSh" style="background:#2a3d5c;color:#fff;${BTN}">شارك نتيجتك</button>
      </div></div>
    <div id="stPlay">
      <div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
        <span style="white-space:nowrap">المرحلة <b class="gold" id="st3l" style="font-size:18px">1</b></span>
        <span style="white-space:nowrap">حركات <b id="st3m" style="font-size:18px">0</b></span>
        <span style="white-space:nowrap">أفضل <b id="st3b" style="font-size:18px">—</b></span></div>
      <div class="row"><canvas id="st3c" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0c1020;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
      <div class="row" style="max-width:400px;margin:8px auto 0"><button class="btn alt" id="st3r" style="width:100%;font-size:18px;padding:13px">من جديد</button></div>
      <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="st3m2">دوس على مربع جنبك عشان تنقل</div>
      <div class="panel" style="text-align:center;font-size:12px;margin-top:6px;opacity:.8">${DOT('#ffd54a')} انت · ${DOT('#ff4a4a')} حارس · ${DOT('#1f8a52')} الباب</div>
    </div>`;
  const card=$('#stEnd',el),cV=$('#stV',el),cS=$('#stSc',el),cR=$('#stRec',el),agB=$('#stAg',el),shB=$('#stSh',el);
  const playEl=$('#stPlay',el);
  const q=id=>el.querySelector('#'+id);
  if(typeof shareResult!=='function')shB.style.display='none';
  agB.onclick=()=>{resetRun()};
  shB.onclick=()=>{try{shareResult('stealth',shareLine())}catch(e){}};
  const cv=$('#st3c',el),g=cv.getContext('2d');

  const rr=(x,y,w,h,r)=>{g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);g.fill()};

  const draw=()=>{
    g.fillStyle='#0c1020';g.fillRect(0,0,W,H);
    for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){
      g.fillStyle=((x+y)%2)?'#151b30':'#111627';
      rr(x*C+4,y*C+4,C-8,C-8,12);
    }
    const gs=guardsAt(turns);
    gs.forEach(gd=>{
      if(!gd.dx&&!gd.dy)return;
      for(let i=1;i<=RANGE;i++){
        const cx=gd.x+gd.dx*i,cy=gd.y+gd.dy*i;
        if(!inB(cx,cy)||isWall(cx,cy))break;
        g.fillStyle='rgba(255,72,72,'+(0.30-i*0.06)+')';
        rr(cx*C+4,cy*C+4,C-8,C-8,12);
      }
    });
    cur().walls.forEach(w=>{
      g.fillStyle='#2c3450';rr(w[0]*C+4,w[1]*C+4,C-8,C-8,12);
      g.fillStyle='#3d4768';rr(w[0]*C+8,w[1]*C+8,C-16,(C-16)*0.34,8);
    });
    const E=ex();
    g.fillStyle='#1f8a52';rr(E.x*C+4,E.y*C+4,C-8,C-8,12);
    g.fillStyle='#7ff0b0';rr(E.x*C+C*0.28,E.y*C+C*0.22,C*0.44,C*0.6,8);
    g.fillStyle='#1f8a52';g.beginPath();g.arc(E.x*C+C*0.66,E.y*C+C*0.55,C*0.05,0,7);g.fill();
    gs.forEach(gd=>{
      const x=gd.x*C+C/2,y=gd.y*C+C/2;
      g.fillStyle='#ff4a4a';g.beginPath();g.arc(x,y,C*0.31,0,7);g.fill();
      g.fillStyle='#ffe0e0';g.beginPath();g.arc(x,y,C*0.19,0,7);g.fill();
      if(gd.dx||gd.dy){
        g.strokeStyle='#7a1220';g.lineWidth=6;g.beginPath();
        g.moveTo(x-gd.dx*C*0.16,y-gd.dy*C*0.16);g.lineTo(x+gd.dx*C*0.16,y+gd.dy*C*0.16);g.stroke();
      }
    });
    const x=px*C+C/2,y=py*C+C/2;
    g.fillStyle='#ffd54a';g.beginPath();g.arc(x,y,C*0.30,0,7);g.fill();
    g.fillStyle='#2a1d00';g.beginPath();g.arc(x-C*0.09,y-C*0.05,C*0.045,0,7);g.fill();
    g.beginPath();g.arc(x+C*0.09,y-C*0.05,C*0.045,0,7);g.fill();
    g.fillStyle='#2a1d00';g.beginPath();g.arc(x,y+C*0.10,C*0.06,0,Math.PI);g.fill();
    if(caught){
      g.fillStyle='rgba(255,40,40,.22)';g.fillRect(0,0,W,H);
    }
  };

  const upd=()=>{
    const a=q('st3l');if(a)a.textContent=Math.min(lvl+1,LV.length)+'/'+LV.length;
    const b=q('st3m');if(b)b.textContent=turns;
    const c=q('st3b');if(c)c.textContent=bestTxt();
    const d=q('st3m2');if(d)d.textContent=msg||'دوس على مربع جنبك عشان تنقل';
    const r=q('st3r');if(r)r.textContent=(over&&won)?'المرحلة اللي بعدها':'من جديد';
  };

  const showCard=()=>{
    cV.textContent=verdict();
    cS.textContent='خلصت '+LV.length+' مراحل في '+total+' حركة';
    cR.textContent=recLine();
    upd();
    card.style.display='block';
    playEl.style.display='none';
  };

  const endRun=()=>{
    finished=true;over=true;won=true;
    if(total>0&&(prevBest===0||total<prevBest)){best=total;store.set('stealthbest',best)}
    beep(900,.2);later(160,()=>beep(1200,.2));
    showCard();
    return true;
  };

  const move=(dx,dy)=>{
    if(over)return false;
    const nx=px+dx,ny=py+dy;
    if(isWall(nx,ny)){msg='مفيش طريق من هنا';upd();draw();return false}
    if(guardOn(nx,ny,turns)){over=true;caught=true;won=false;msg='خبطت في الحارس! دوس عشان تعيد المرحلة';upd();draw();return false}
    const wasSeen=seen(nx,ny,turns);
    px=nx;py=ny;turns++;
    if(wasSeen||seen(px,py,turns)||guardOn(px,py,turns)){
      over=true;caught=true;won=false;msg='الحارس شافك! دوس عشان تعيد المرحلة';upd();draw();return false;
    }
    if(px===ex().x&&py===ex().y){
      won=true;over=true;total+=turns;
      if(lvl>=LV.length-1){upd();draw();endRun();return true}
      msg='وصلت الباب! دوس عشان المرحلة اللي بعدها';
      upd();draw();return true;
    }
    msg='';upd();draw();return true;
  };

  function reset(){
    turns=0;px=0;py=GH-1;over=false;won=false;caught=false;msg='';
    upd();draw();
  }
  const next=()=>{
    if(finished){resetRun();return true}
    if(!(over&&won))return false;
    lvl=Math.min(lvl+1,LV.length-1);reset();return true;
  };
  const resetRun=()=>{
    lvl=0;total=0;finished=false;
    prevBest=readBest()||0;
    best=prevBest||null;
    card.style.display='none';playEl.style.display='block';
    reset();
    return true;
  };

  const ptOf=e=>{const r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
  cv.addEventListener('pointerdown',e=>{
    e.preventDefault();
    const p=ptOf(e),cx=Math.floor(p.x/C),cy=Math.floor(p.y/C);
    if(over){ if(won)next(); else reset(); return }
    const dx=cx-px,dy=cy-py;
    if(Math.abs(dx)+Math.abs(dy)!==1){msg='خطوة واحدة بس للمربع اللي جنبك';upd();return}
    move(dx,dy);
  });
  q('st3r').onclick=()=>{ if(over&&won)next(); else reset() };

  window.__st=()=>({
    lvl:lvl,moves:turns,total:total,px:px,py:py,over:over,won:won,caught:caught,finished:finished,
    msg:msg,best:best,prevBest:prevBest,levels:LV.length,
    guards:guardsAt(turns),seen:seen(px,py,turns),
    verdict:verdict(),recLine:recLine(),shareLine:shareLine(),bestTxt:bestTxt(),
    cardText:card.textContent.replace(/\s+/g,' ').trim(),
    cardFirst:!!(el.firstElementChild&&el.firstElementChild.id==='stEnd'),
    card:card.style.display!=='none',
    playShown:playEl.style.display!=='none',
    hasShare:typeof shareResult==='function',
    hud:()=>({l:q('st3l').textContent,m:q('st3m').textContent,b:q('st3b').textContent}),
    move:(dx,dy)=>move(dx,dy),reset:()=>reset(),next:()=>next(),
    setLvl:n=>{lvl=Math.max(0,Math.min(LV.length-1,n));reset();return true},
    setTotal:v=>{total=v;return true},
    setTurns:v=>{turns=v;return true},
    setPos:(x,y)=>{px=x;py=y;over=false;won=false;caught=false;draw();return true},
    finishRun:m=>{if(typeof m==='number')total=m;return endRun()},
    again:()=>resetRun(),
    share:()=>{try{shareResult('stealth',shareLine())}catch(e){return false}return true},
    guardsAt:t=>guardsAt(t),walls:()=>cur().walls.map(w=>w.slice()),exit:()=>({x:ex().x,y:ex().y}),
    gw:GW,gh:GH,cell:(x,y)=>({x:x*C+C/2,y:y*C+C/2}),draw:()=>draw(),
    againBtn:agB,shareBtn:shB,cardEl:card,canvas:()=>cv
  });

  resetRun();
});
