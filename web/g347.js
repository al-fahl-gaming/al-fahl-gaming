/* ===== قاذف الفقاعات ===== */
add('bubshoot','قاذف الفقاعات','💧','ألعاب أركيد','دوس في أي مكان والفقاعة هتطير ناحيته. لما ٣ فقاعات من نفس اللون تتلمّوا مع بعض بتنفجروا، والفقاعات اللي بتفضل معلّقة لوحدها بتقع. فضّي اللوحة كلها',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const CL=['#ff5d7a','#5dc9ff','#ffd54a','#7cff9b','#c08bff'];
  const COLS=8,ROWS=8;
  const LEVELS=[{rows:4,colors:3},{rows:5,colors:4},{rows:6,colors:4},{rows:6,colors:5}];
  let level=0,rowsN=4,colorsN=3,board=[],score=0,cur=0,nextC=0,shots=0,busy=false,D=40,Dy=34,W=0,Hh=0;
  let total=+(store.get('bsTot',0)||0),cardShown=false,cardInfo=null,lastRound=null;
  const plP=n=>n===0?'ولا نقطة':n===1?'نقطة واحدة':n===2?'نقطتين':(n<=10?n+' نقاط':n+' نقطة');
  const plQ=n=>n===0?'ولا قذفة':n===1?'قذفة واحدة':n===2?'قذفتين':(n<=10?n+' قذفات':n+' قذفة');

  const idx=(r,c)=>r*COLS+c;
  const width=r=>r%2?COLS-1:COLS;

  const nb=(r,c)=>{
    const odd=r%2===1;
    const list=odd?[[r,c-1],[r,c+1],[r-1,c],[r-1,c+1],[r+1,c],[r+1,c+1]]:[[r,c-1],[r,c+1],[r-1,c-1],[r-1,c],[r+1,c-1],[r+1,c]];
    return list.filter(([rr,cc])=>rr>=0&&rr<ROWS&&cc>=0&&cc<width(rr));
  };

  const cx=(r,c)=>c*D+(r%2?D/2:0)+D/2;
  const cy=r=>r*Dy+D/2;

  const alive=()=>{
    let n=0;
    for(let r=0;r<ROWS;r++)for(let c=0;c<width(r);c++)if(board[r][c]>=0)n++;
    return n;
  };

  const colorsOn=()=>{
    const s=new Set();
    for(let r=0;r<ROWS;r++)for(let c=0;c<width(r);c++)if(board[r][c]>=0)s.add(board[r][c]);
    return [...s];
  };

  const fresh=()=>{
    board=[];
    for(let r=0;r<ROWS;r++){board.push(new Array(width(r)).fill(-1))}
    for(let r=0;r<rowsN;r++)for(let c=0;c<width(r);c++)board[r][c]=(Math.random()*colorsN)|0;
  };

  const sizes=()=>{
    W=Math.min(window.innerWidth*0.92,360);
    D=Math.floor(W/(COLS+0.5));
    Dy=Math.round(D*0.866);
    Hh=ROWS*Dy+D*0.9;
    W=D*COLS+D/2;
  };

  const paint=()=>{
    const g=$('#bsB');
    if(!g)return;
    g.style.width=W+'px';g.style.height=Hh+'px';
    let h='';
    for(let r=0;r<ROWS;r++)for(let c=0;c<width(r);c++){
      const v=board[r][c];
      if(v<0)continue;
      h+=`<div class="bsF" style="position:absolute;left:${cx(r,c)-D/2}px;top:${cy(r)-D/2}px;width:${D}px;height:${D}px;border-radius:50%;background:${CL[v]};box-shadow:inset -3px -4px 0 rgba(0,0,0,.18),inset 3px 3px 0 rgba(255,255,255,.25)"></div>`;
    }
    h+=`<div id="bsS" style="position:absolute;left:${W/2-D/2}px;top:${Hh-D*0.9}px;width:${D}px;height:${D}px;border-radius:50%;background:${CL[cur]};box-shadow:0 0 0 3px rgba(255,255,255,.18)"></div>`;
    g.innerHTML=h;
    $('#bsSc').textContent=ar(score);
    $('#bsL').textContent=ar(level+1)+'/'+ar(LEVELS.length);
    $('#bsN').textContent=ar(alive());
    $('#bsMsg').textContent=busy?'':'دوس على اللوحة تقذف الفقاعة';
  };

  const clusterFrom=(r,c)=>{
    const col=board[r][c];
    if(col<0)return [];
    const seen=new Set([idx(r,c)]),out=[[r,c]],q=[[r,c]];
    while(q.length){
      const [rr,cc]=q.shift();
      for(const [nr,nc] of nb(rr,cc)){
        if(board[nr][nc]!==col)continue;
        const k=idx(nr,nc);
        if(seen.has(k))continue;
        seen.add(k);out.push([nr,nc]);q.push([nr,nc]);
      }
    }
    return out;
  };

  const dropFloating=()=>{
    const seen=new Set(),q=[];
    for(let c=0;c<width(0);c++)if(board[0][c]>=0){seen.add(idx(0,c));q.push([0,c])}
    while(q.length){
      const [r,c]=q.shift();
      for(const [nr,nc] of nb(r,c)){
        if(board[nr][nc]<0)continue;
        const k=idx(nr,nc);
        if(seen.has(k))continue;
        seen.add(k);q.push([nr,nc]);
      }
    }
    let dropped=0;
    for(let r=0;r<ROWS;r++)for(let c=0;c<width(r);c++){
      if(board[r][c]>=0&&!seen.has(idx(r,c))){board[r][c]=-1;dropped++}
    }
    return dropped;
  };

  const resolve=(r,c)=>{
    const cl=clusterFrom(r,c);
    if(cl.length<3)return 0;
    cl.forEach(([rr,cc])=>{board[rr][cc]=-1});
    const dropped=dropFloating();
    score+=cl.length+dropped*2;
    beep(660,.08,'sine',.09);
    return cl.length+dropped;
  };

  const advance=()=>{
    level++;
    if(level>=LEVELS.length){over();return false}
    rowsN=LEVELS[level].rows;colorsN=LEVELS[level].colors;
    sizes();fresh();cur=colorsOn()[0];paint();return true;
  };

  const showCard=()=>{
    if(cardShown||!lastRound)return;
    cardShown=true;
    const o=$('#bsCard',el);if(o)o.remove();
    const R=lastRound;
    const l1='الجولة دي: '+plP(R.score)+' في '+plQ(R.shots);
    const l2='المجموع اللي جمعته: '+plP(R.total);
    const l3=R.nr?'رقم قياسي جديد! أحسن نتيجة: '+plP(R.score):'أحسن نتيجة: '+plP(R.rec);
    cardInfo={t:'فضّيت كل اللوحات!',l1:l1,l2:l2,l3:l3,s:l1+' · '+l2+' · '+l3};
    const d=document.createElement('div');
    d.id='bsCard';d.className='panel';
    d.style.cssText='margin:0 0 8px;text-align:center;padding:12px 8px';
    d.innerHTML='<div class="gold" style="font-size:19px;font-weight:800">'+cardInfo.t+'</div>'
      +'<div style="font-size:14px;margin-top:6px">'+cardInfo.l1+'</div>'
      +'<div style="font-size:14px;margin-top:3px">'+cardInfo.l2+'</div>'
      +'<div style="font-size:12.5px;color:#bda9ff;margin-top:3px">'+cardInfo.l3+'</div>'
      +'<div style="display:flex;gap:8px;margin-top:12px">'
      +'<button class="btn" id="bsA" style="flex:1 1 0;white-space:nowrap;font-size:15px;padding:11px">العب تاني</button>'
      +'<button class="btn alt" id="bsSh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:11px">شارك نتيجتك</button>'
      +'</div>';
    el.insertBefore(d,el.firstChild);
    const a=$('#bsA',el);if(a)a.onclick=()=>start();
    const sh=$('#bsSh',el);if(sh)sh.onclick=()=>shareResult('bubshoot','قاذف الفقاعات · '+cardInfo.s);
  };

  const over=()=>{
    const rec=+(store.get('bsbest',0)||0),nr=score>rec;if(nr)store.set('bsbest',score);
    total+=score;try{store.set('bsTot',total)}catch(e){}
    lastRound={score:score,shots:shots,total:total,rec:rec,nr:nr};
    el.innerHTML='';cardShown=false;
    showCard();
    confetti();
  };

  const clearAll=()=>{
    if(alive()>0)return false;
    beep(880,.14,'sine',.1);
    setTimeout(()=>advance(),450);
    return true;
  };

  const place=(r,c,col)=>{
    if(r<0||r>=ROWS||c<0||c>=width(r))return false;
    if(board[r][c]>=0)return false;
    board[r][c]=col;
    shots++;
    resolve(r,c);
    paint();
    clearAll();
    return true;
  };

  const losClear=(tx,ty,r,c)=>{
    const ex=cx(r,c),ey=cy(r);
    const steps=48;
    for(let i=1;i<steps;i++){
      const t=i/steps,px=tx+(ex-tx)*t,py=ty+(ey-ty)*t;
      for(let rr=0;rr<ROWS;rr++)for(let cc=0;cc<width(rr);cc++){
        if(board[rr][cc]<0)continue;
        if(rr===r&&cc===c)continue;
        const bx=cx(rr,cc),by=cy(rr);
        const tdx=bx-ex,tdy=by-ey;
        if(tdx*tdx+tdy*tdy<(D*1.15)*(D*1.15))continue;
        const dx=px-bx,dy=py-by;
        if(dx*dx+dy*dy<(D*0.88)*(D*0.88))return false;
      }
    }
    return true;
  };

  const shootAt=(tx,ty)=>{
    if(busy)return false;
    const sx=W/2,sy=Hh-D*0.9;
    const ang=Math.atan2(ty-sy,tx-sx);
    let dx=Math.cos(ang),dy=Math.sin(ang),px=sx,py=sy,hit=null;
    for(let t=0;t<3000;t++){
      px+=dx*3;py+=dy*3;
      if(px<D*0.5){px=D*0.5;dx=-dx}
      if(px>W-D*0.5){px=W-D*0.5;dx=-dx}
      if(py<=D*0.5){hit={x:px,y:D*0.5};break}
      let hitB=false;
      for(let r=0;r<ROWS&&!hitB;r++)for(let c=0;c<width(r);c++){
        if(board[r][c]<0)continue;
        const ddx=px-cx(r,c),ddy=py-cy(r);
        if(ddx*ddx+ddy*ddy<(D*0.9)*(D*0.9)){hitB=true;break}
      }
      if(hitB){hit={x:px,y:py};break}
      if(py>Hh){hit={x:px,y:Hh};break}
    }
    if(!hit)hit={x:px,y:py};
    let best=null;
    for(let r=0;r<ROWS;r++)for(let c=0;c<width(r);c++){
      if(board[r][c]>=0)continue;
      if(r!==0&&!nb(r,c).some(([rr,cc])=>board[rr][cc]>=0))continue;
      const d=Math.hypot(cx(r,c)-hit.x,cy(r)-hit.y);
      if(!best||d<best.d)best={r,c,d};
    }
    if(!best)return false;
    return land(best.r,best.c);
  };

  const land=(r,c)=>{
    busy=true;
    const g=$('#bsB');
    const fly=document.createElement('div');
    fly.style.cssText=`position:absolute;left:${W/2-D/2}px;top:${Hh-D*0.9}px;width:${D}px;height:${D}px;border-radius:50%;background:${CL[cur]};transition:left .22s linear,top .22s linear;z-index:3`;
    g.appendChild(fly);
    requestAnimationFrame(()=>{
      fly.style.left=(cx(r,c)-D/2)+'px';
      fly.style.top=(cy(r)-D/2)+'px';
    });
    setTimeout(()=>{
      fly.remove();
      place(r,c,cur);
      busy=false;
      const on=colorsOn();
      cur=on.length?on[(Math.random()*on.length)|0]:0;
      paint();
    },240);
    return true;
  };

  const start=()=>{
    level=0;score=0;shots=0;busy=false;cardShown=false;lastRound=null;
    rowsN=LEVELS[0].rows;colorsN=LEVELS[0].colors;
    sizes();fresh();cur=colorsOn()[0];
    el.innerHTML=`<div style="display:flex;flex-direction:column;align-items:center;gap:8px;padding-top:2px">
      <div class="panel" style="display:flex;gap:14px;font-size:13px;padding:7px 12px;white-space:nowrap">
        <span>مرحلة <b class="gold" style="font-size:16px" id="bsL">١/٤</b></span>
        <span>نقطتك <b style="font-size:16px" id="bsSc">٠</b></span>
        <span>باقي <b style="font-size:16px" id="bsN">٠</b></span></div>
      <div id="bsB" style="position:relative;background:rgba(0,0,0,.22);border-radius:14px;overflow:hidden;cursor:pointer"></div>
      <div class="panel" id="bsMsg" style="font-size:12.5px;padding:7px;min-height:34px;display:flex;align-items:center;justify-content:center;width:min(92vw,360px);box-sizing:border-box">دوس على اللوحة تقذف الفقاعة</div></div>`;
    const b=$('#bsB');
    b.onclick=e=>{
      const rc=b.getBoundingClientRect();
      shootAt(e.clientX-rc.left,e.clientY-rc.top);
    };
    paint();
    return true;
  };

  el.__bs={
    card:()=>{const c=document.getElementById('bsCard');return c?c.textContent:''},
    st:()=>({level,score,shots,total,cur,rowsN,colorsN,alive:alive(),D,Dy,W,Hh,board:board.map(r=>r.slice())}),
    shootAt:(x,y)=>shootAt(x,y),
    shootCell:(r,c)=>{place(r,c,cur);return true},
    setColor:c=>{cur=c;paint();return true},
    setBoard:arr=>{board=arr.map(r=>r.slice());paint();return true},
    reset:()=>start(),
    end:()=>{over();return true}
  };
  window.__bs=el.__bs;

  start();
});
