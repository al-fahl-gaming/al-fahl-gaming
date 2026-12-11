/* ===== مفجّر ===== */
add('bomber','مفجّر','💣','ألعاب أركيد','حرّك اللاعب بدوسة على المربع اللي جنبه، وحط قنبلة تفجّر الطوب والأعداء. خلي بالك متبقاش واقف في الانفجار. كل ما تخلص الأعداء بيبدأ دور جديد بأعداء أكتر',el=>{
  const N=9;
  const pl=(n,one,two,many)=>{if(n===0)return many;const m=n%100;if(n===1)return one;if(n===2)return two;if(m>=3&&m<=10)return many;return one};
  let grid=[],pr=1,pc=1,enemies=[],bombs=[],lives=3,kills=0,round=1,over2=false,etimer=0,msg='',sxy=null,swipedAt=0,gen=0;
  let legacy=0;try{legacy=+(localStorage.getItem('fg_bomber_best')||0)||0}catch(e){legacy=0}
  let best=Math.max(store.get('bmBest',0)||0,legacy);

  const idx=(r,c)=>r*N+c;
  const wall=(r,c)=>grid[idx(r,c)]===1;
  const block=(r,c)=>grid[idx(r,c)]===2;
  const free=(r,c)=>r>=0&&c>=0&&r<N&&c<N&&grid[idx(r,c)]===0;

  const build=()=>{
    grid=new Array(N*N).fill(0);
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){
      if(r%2===1&&c%2===1)grid[idx(r,c)]=1;
    }
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){
      if(grid[idx(r,c)]!==0)continue;
      if(r<3&&c<3)continue;
      if(Math.random()<0.42)grid[idx(r,c)]=2;
    }
    pr=1;pc=1;
    bombs=[];
    const want=Math.min(2+round-1,5);
    enemies=[];
    for(let k=0;k<want;k++){
      for(let t=0;t<120;t++){
        const r=2+((Math.random()*(N-3))|0),c=2+((Math.random()*(N-3))|0);
        if(grid[idx(r,c)]!==0)continue;
        if(Math.abs(r-pr)+Math.abs(c-pc)<5)continue;
        if(enemies.some(e=>e.r===r&&e.c===c))continue;
        enemies.push({r,c});break;
      }
    }
  };

  const paint=()=>{
    let h='';
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){
      const t=grid[idx(r,c)];
      const hasE=enemies.some(e=>e.r===r&&e.c===c);
      const hasB=bombs.some(b=>b.r===r&&b.c===c);
      const isP=(pr===r&&pc===c);
      let bg='rgba(255,255,255,.06)',inner='';
      if(t===1){bg='#4a3f6b';inner=''}
      else if(t===2){bg='#8a6b4a';inner=''}
      if(hasB){bg='#2b2340';inner='<div style="width:54%;height:54%;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffc46b,#e2571f 70%)"></div>'}
      if(hasE&&!hasB){bg='#7a2b3a';inner='<div style="width:44%;height:44%;border-radius:3px;background:#ffd9df;transform:rotate(45deg)"></div>'}
      if(isP){bg='#1f6b4a';inner='<div style="width:40%;height:40%;border-radius:50%;background:#eafff4;box-shadow:0 0 0 2px rgba(255,255,255,.45)"></div>'}
      h+=`<div class="bmC" data-r="${r}" data-c="${c}" style="aspect-ratio:1;border-radius:5px;background:${bg};display:flex;align-items:center;justify-content:center;line-height:1;overflow:hidden">${inner}</div>`;
    }
    const g=$('#bmG');
    if(!g)return;
    g.innerHTML=h;
    $$('.bmC',el).forEach(t=>t.onclick=()=>tapCell(+t.dataset.r,+t.dataset.c));
    const L=$('#bmL'),K=$('#bmK'),B=$('#bmB'),M=$('#bmM');
    if(L)L.textContent=lives;
    if(K)K.textContent=kills;
    if(B)B.textContent=round;
    if(M)M.textContent=msg||'خلي بالك من الأعداء';
  };

  const neighbors=(r,c)=>[[r-1,c],[r+1,c],[r,c-1],[r,c+1]].filter(([rr,cc])=>free(rr,cc));

  const moveTo=(r,c)=>{
    if(over2)return false;
    if(!free(r,c))return false;
    if(Math.abs(r-pr)+Math.abs(c-pc)!==1)return false;
    if(enemies.some(e=>e.r===r&&e.c===c)){hurt();return false}
    pr=r;pc=c;beep(480,.03,'sine',.03);paint();return true;
  };

  const tapCell=(r,c)=>{
    if(swipedAt&&Date.now()-swipedAt<400)return false;
    if(r===pr&&c===pc){placeBomb();return true}
    return moveTo(r,c);
  };

  const hurt=()=>{
    if(over2)return;
    lives--;buzz(60);beep(180,.18,'square',.06);
    msg=lives>0?'خدت ضربة! باقي '+lives:'خلصت الفرص';
    paint();
    if(lives<=0)end();
  };

  const blast=(r,c)=>{
    const cells=[[r,c]];
    for(const [dr,dc] of [[-1,0],[1,0],[0,-1],[0,1]]){
      for(let k=1;k<=2;k++){
        const rr=r+dr*k,cc=c+dc*k;
        if(rr<0||cc<0||rr>=N||cc>=N)break;
        if(wall(rr,cc))break;
        if(block(rr,cc)){grid[idx(rr,cc)]=0;cells.push([rr,cc]);break}
        cells.push([rr,cc]);
      }
    }
    return cells;
  };

  const placeBomb=()=>{
    if(over2)return false;
    if(bombs.some(b=>b.r===pr&&b.c===pc))return false;
    const b={r:pr,c:pc,t:0};
    bombs.push(b);
    const g0=gen;
    beep(300,.06,'square',.05);
    paint();
    setTimeout(()=>{
      if(over2||g0!==gen)return;
      bombs=bombs.filter(x=>x!==b);
      const cells=blast(b.r,b.c);
      cells.forEach(([rr,cc])=>{
        enemies=enemies.filter(e=>{
          if(e.r===rr&&e.c===cc){kills++;return false}
          return true;
        });
      });
      if(cells.some(([rr,cc])=>rr===pr&&cc===pc)){paint();hurt();if(over2)return}
      beep(140,.2,'sawtooth',.07);
      if(!enemies.length){nextRound();return}
      paint();
    },1600);
    return true;
  };

  const nextRound=()=>{
    if(over2)return;
    round++;
    build();
    msg='دور '+round+' · فيه '+enemies.length+' '+pl(enemies.length,'عدو','عدوين','أعداء');
    beep(760,.12,'sine',.09);
    paint();
  };

  const stepEnemies=()=>{
    if(over2)return;
    enemies.forEach(e=>{
      const opts=neighbors(e.r,e.c);
      if(!opts.length)return;
      const [r,c]=opts[(Math.random()*opts.length)|0];
      e.r=r;e.c=c;
    });
    if(enemies.some(e=>e.r===pr&&e.c===pc)){
      hurt();
      if(over2)return;
      const spots=[];
      for(let r=0;r<N;r++)for(let c=0;c<N;c++){
        if(grid[idx(r,c)]!==0)continue;
        if(enemies.some(e=>e.r===r&&e.c===c))continue;
        if(bombs.some(b=>b.r===r&&b.c===c))continue;
        spots.push([r,c]);
      }
      if(spots.length){const [r,c]=spots[(Math.random()*spots.length)|0];pr=r;pc=c}
    }
    paint();
  };

  const scoreLine=()=>`قتلت ${kills} ${pl(kills,'عدو','عدوين','أعداء')} ووصلت للدور ${round}`;

  const end=()=>{
    if(over2)return;
    over2=true;clearInterval(etimer);
    const justBest=kills>best;
    if(justBest){best=kills;store.set('bmBest',best);try{localStorage.setItem('fg_bomber_best',String(best))}catch(e){}}
    beep(210,.2,'sawtooth',.08);
    el.innerHTML=`<div style="display:flex;flex-direction:column;justify-content:center;min-height:56vh">
      <div class="panel" style="padding:16px;text-align:center">
        <div class="big good">خلصت الفرص</div>
        <div style="font-size:16px;font-weight:800;margin-top:8px" id="bmSc">${scoreLine()}</div>
        <div class="muted" style="font-size:13.5px;margin-top:6px" id="bmRec">${justBest?'رقم جديد: '+best+' '+pl(best,'عدو','عدوين','أعداء'):'أحسن نتيجة: '+best+' '+pl(best,'عدو','عدوين','أعداء')}</div>
        <div class="row" style="gap:8px;margin-top:14px">
          <button class="btn" id="bmA" style="flex:1 1 0;white-space:nowrap">العب تاني</button>
          <button class="btn alt" id="bmSh" style="flex:1 1 0;white-space:nowrap">شارك نتيجتك</button></div>
      </div></div>`;
    const a=$('#bmA');if(a)a.onclick=()=>start();
    const s=$('#bmSh');if(s)s.onclick=()=>shareResult('bomber','مفجّر · '+scoreLine());
  };

  const start=()=>{
    clearInterval(etimer);
    gen++;
    kills=0;round=1;lives=3;over2=false;msg='';
    build();
    el.innerHTML=`<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;min-height:74vh;padding:4px 0">
      <div class="panel" style="display:flex;gap:14px;font-size:13px;padding:7px 12px;white-space:nowrap">
        <span>فرص <b class="gold" style="font-size:16px" id="bmL">3</b></span>
        <span>قتلت <b style="font-size:16px" id="bmK">0</b></span>
        <span>دور <b class="gold" style="font-size:16px" id="bmB">1</b></span></div>
      <div id="bmG" style="display:grid;grid-template-columns:repeat(${N},1fr);gap:2px;width:min(92vw,340px);background:rgba(0,0,0,.3);padding:5px;border-radius:12px;box-sizing:border-box;direction:ltr"></div>
      <div class="muted" style="font-size:12px;text-align:center;line-height:1.5">اسحب بإيدك (أو أسهم الكيبورد) تتحرك · دوس على مربعك تحط قنبلة</div>
      <div class="panel" id="bmM" style="font-size:13px;padding:8px;min-height:36px;display:flex;align-items:center;justify-content:center;width:min(92vw,340px);box-sizing:border-box">خلي بالك من الأعداء</div></div>`;
    paint();
    const gEl=$('#bmG');
    if(gEl){
      listen(gEl,'pointerdown',e=>{sxy={x:e.clientX,y:e.clientY}});
      listen(gEl,'pointerup',e=>{if(!sxy)return;const dx=e.clientX-sxy.x,dy=e.clientY-sxy.y;sxy=null;
        if(Math.abs(dx)<22&&Math.abs(dy)<22)return;
        swipedAt=Date.now();
        if(Math.abs(dx)>Math.abs(dy))moveTo(pr,pc+(dx>0?1:-1));else moveTo(pr+(dy>0?1:-1),pc);
      });
      listen(gEl,'pointercancel',()=>{sxy=null});
    }
    listen(document,'keydown',e=>{const m={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]}[e.key];if(m){e.preventDefault();moveTo(pr+m[0],pc+m[1])}});
    etimer=setInterval(stepEnemies,700);
    return true;
  };

  const st=()=>({pr,pc,lives,kills,round,enemies:enemies.map(e=>({...e})),bombs:bombs.map(b=>({...b})),grid:grid.slice(),over:over2,msg,best});
  el.__bm={st,move:(r,c)=>moveTo(r,c),bomb:()=>placeBomb(),step:()=>{stepEnemies();return true},
    setEnemies:list=>{enemies=list.map(e=>({...e}));paint();return true},stop:()=>{clearInterval(etimer);return true},
    best:()=>best,reset:()=>{clearInterval(etimer);return start()}};
  window.__bmx={st,move:(r,c)=>moveTo(r,c),bomb:()=>placeBomb(),step:()=>{stepEnemies();return true},
    setEnemies:list=>{enemies=list.map(e=>({...e}));paint();return true},stop:()=>{clearInterval(etimer);return true},
    hurt:()=>hurt(),nextRound:()=>nextRound(),restart:()=>start(),best:()=>best};

  start();
});
