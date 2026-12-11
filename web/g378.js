/* ===== كنز الجواهر ===== */
add('jewels','كنز الجواهر','💎','ألعاب ذكاء','لعبة مطابقة الجواهر: بدّل جوهرة بجوهرة جنبها عشان تعمل صف 3 أو أكتر، امسحهم واجمع أعلى نتيجة قبل ما الـ25 حركة تخلص',el=>{
  const N=8,K=6,MV=25;
  const ar=n=>String(n);
  const COL=['#ff5d73','#4fc3f7','#66bb6a','#ffd54f','#ba68c8','#ffa726'];
  const SH={1:'polygon(50% 0,100% 50%,50% 100%,0 50%)',3:'polygon(50% 4%,96% 96%,4% 96%)',4:'polygon(25% 5%,75% 5%,100% 50%,75% 95%,25% 95%,0 50%)',5:'polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)'};
  const shape=i=>i===0?'border-radius:50%':(i===2?'border-radius:5px':'clip-path:'+SH[i]);
  let grid=[],score=0,moves=MV,over=false,best=0,sel=null,msg='',level=1,target=800,bestLvl=1,prevBest=0;
  try{bestLvl=+(localStorage.getItem('m3lvl')||0)||1}catch(e){bestLvl=1}
  try{best=+(localStorage.getItem('m3best')||0)||0}catch(e){best=0}

  const init=()=>{
    grid=[];
    for(let y=0;y<N;y++){
      const row=[];
      for(let x=0;x<N;x++){
        let c=0,t=0;
        do{c=rand(K);t++}while(t<40&&((x>=2&&row[x-1]===c&&row[x-2]===c)||(y>=2&&grid[y-1][x]===c&&grid[y-2][x]===c)));
        row.push(c);
      }
      grid.push(row);
    }
  };

  const matches=g=>{
    const s=new Set();
    for(let y=0;y<N;y++){
      let run=1;
      for(let x=1;x<=N;x++){
        if(x<N&&g[y][x]!==null&&g[y][x]===g[y][x-1])run++;
        else{if(run>=3)for(let k=x-run;k<x;k++)s.add(y+','+k);run=1;}
      }
    }
    for(let x=0;x<N;x++){
      let run=1;
      for(let y=1;y<=N;y++){
        if(y<N&&g[y][x]!==null&&g[y][x]===g[y-1][x])run++;
        else{if(run>=3)for(let k=y-run;k<y;k++)s.add(k+','+x);run=1;}
      }
    }
    return s;
  };

  const hasMove=g=>{
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){
      if(x<N-1){
        const a=g[y][x];g[y][x]=g[y][x+1];g[y][x+1]=a;
        const ok=matches(g).size>0;
        g[y][x+1]=g[y][x];g[y][x]=a;
        if(ok)return true;
      }
      if(y<N-1){
        const a=g[y][x];g[y][x]=g[y+1][x];g[y+1][x]=a;
        const ok=matches(g).size>0;
        g[y+1][x]=g[y][x];g[y][x]=a;
        if(ok)return true;
      }
    }
    return false;
  };

  const settle=()=>{
    for(let x=0;x<N;x++){
      const col=[];
      for(let y=N-1;y>=0;y--)if(grid[y][x]!==null)col.push(grid[y][x]);
      for(let y=N-1;y>=0;y--){const i=N-1-y;grid[y][x]=i<col.length?col[i]:rand(K);}
    }
  };

  const resolve=()=>{
    let combo=0,reshuffled=false,m=matches(grid);
    while(m.size){
      combo++;
      score+=10*m.size*combo;
      m.forEach(k=>{const p=k.split(',');grid[+p[0]][+p[1]]=null;});
      settle();
      m=matches(grid);
    }
    if(!hasMove(grid)){init();reshuffled=true;}
    return {combo,reshuffled};
  };

  const paint=()=>{
    const a=$('#m3S');if(a)a.textContent=ar(score);
    const b=$('#m3M');if(b)b.textContent=ar(Math.max(0,moves));
    const c=$('#m3B2');if(c)c.textContent=ar(best);
    const m=$('#m3Msg');if(m)m.textContent=msg||'دوس على جوهرة وجوهرة جنبها';
    const lv=$('#m3L');if(lv)lv.textContent=ar(level);
    const tg=$('#m3T');if(tg)tg.textContent=ar(target);
    const bar=$('#m3Bar');if(bar)bar.style.width=Math.max(0,Math.min(100,Math.round(score/target*100)))+'%';
  };

  const render=()=>{
    const bd=$('#m3B');if(!bd)return;
    let h='';
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){
      const c=grid[y][x],isSel=!!sel&&sel[0]===x&&sel[1]===y;
      h+='<div class="m3t" data-x="'+x+'" data-y="'+y+'" style="aspect-ratio:1;display:flex;align-items:center;justify-content:center;border-radius:8px;background:'+(isSel?'rgba(255,213,74,.24)':'rgba(255,255,255,.05)')+';box-shadow:'+(isSel?'0 0 0 2px #ffd54a inset':'none')+'">'+
        (c===null||c===undefined?'':'<i style="display:block;width:76%;height:76%;background:'+COL[c%6]+';'+shape(c%6)+'"></i>')+'</div>';
    }
    bd.innerHTML=h;
  };

  const levelUp=()=>{
    level++;
    if(level>bestLvl){bestLvl=level;try{localStorage.setItem('m3lvl',String(bestLvl))}catch(e){}}
    target=800+(level-1)*600;
    moves=MV;
    sel=null;init();
    msg='عدّيت المرحلة '+ar(level-1)+'! الهدف الجديد '+ar(target);
    beep(760,.1,'sine',.06);setTimeout(()=>beep(980,.12,'sine',.06),110);
    const old=$('#m3E');if(old)old.remove();
    render();paint();
  };

  const end=()=>{
    over=true;sel=null;
    buzz(90);beep(180,.2,'square',.07);
    const p=document.createElement('div');
    p.className='panel';p.id='m3E';
    p.style.cssText='padding:14px;text-align:center;margin-top:10px;width:min(94vw,340px);box-sizing:border-box';
    const justBest=score>prevBest&&prevBest>0;
    const recLine=justBest?('أفضل نتيجة جديدة! كان '+ar(prevBest)):(prevBest?('أفضل نتيجة: '+ar(best)):'أول نتيجة ليك');
    const shareLine='كنز الجواهر · وصلت للمرحلة '+ar(level)+' وجمعت '+ar(score)+' نقطة';
    p.innerHTML='<div style="font-size:19px;font-weight:800">خلصت الحركات</div>'+
      '<div class="muted" style="font-size:13px;margin-top:5px">وصلت للمرحلة '+ar(level)+' · جمعت '+ar(score)+' نقطة</div>'+
      '<div class="gold" style="font-size:12.5px;margin-top:4px;font-weight:700">'+recLine+'</div>'+
      '<div class="muted" style="font-size:12px;margin-top:3px">الهدف كان '+ar(target)+' · أعلى مرحلة: '+ar(bestLvl)+'</div>'+
      '<div class="row" style="gap:8px;margin-top:10px">'+
        '<button class="btn" id="m3N" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'+
        '<button class="btn alt" id="m3Sh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
      '</div>';
    el.insertBefore(p,el.firstChild);
    const b=$('#m3N');if(b)b.onclick=()=>start();
    const sb=$('#m3Sh');if(sb)sb.onclick=()=>shareResult('jewels',shareLine);
    paint();
  };

  const swap=(a,b)=>{
    if(over)return false;
    if(Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])!==1)return false;
    const t=grid[a[1]][a[0]];grid[a[1]][a[0]]=grid[b[1]][b[0]];grid[b[1]][b[0]]=t;
    if(!matches(grid).size){
      const u=grid[a[1]][a[0]];grid[a[1]][a[0]]=grid[b[1]][b[0]];grid[b[1]][b[0]]=u;
      msg='مش مطابقة — جرّب جوهرة تانية';buzz(40);render();paint();
      return false;
    }
    const before=score;
    moves--;
    const r=resolve();
    if(score>best){best=score;try{localStorage.setItem('m3best',String(best))}catch(e){}}
    const times=n=>n===2?'مرتين':n+' مرات';
    msg=r.reshuffled?'مفيش حركات — خلطنا الجواهر':(r.combo>=2?('كومبو '+times(r.combo)+'!'):('تمام · زوّدت '+ar(score-before)+' نقطة'));
    beep(520+Math.min(r.combo,6)*60,.06,'sine',.05);
    render();paint();
    if(moves<=0){
      if(score>=target){levelUp()}
      else end();
    }
    return true;
  };

  const tap=(x,y)=>{
    if(over)return;
    if(!sel){sel=[x,y];render();return;}
    if(sel[0]===x&&sel[1]===y){sel=null;render();return;}
    const a=sel;
    if(Math.abs(a[0]-x)+Math.abs(a[1]-y)!==1){sel=[x,y];render();return;}
    sel=null;swap(a,[x,y]);
  };

  const start=()=>{
    const old=$('#m3E');if(old)old.remove();
    score=0;moves=MV;over=false;sel=null;msg='';level=1;target=800;prevBest=best;
    init();
    el.innerHTML='<div style="display:flex;flex-direction:column;gap:9px;align-items:center;padding:2px 0">'+
      '<div class="panel" style="display:flex;gap:11px;font-size:12.5px;padding:7px 11px;white-space:nowrap">'+
      '<span>نقط <b class="gold" style="font-size:15px" id="m3S">0</b></span>'+
      '<span>حركات <b class="good" style="font-size:15px" id="m3M">25</b></span>'+
      '<span>الأفضل <b style="font-size:15px" id="m3B2">0</b></span></div>'+
      '<div class="panel" style="padding:7px 11px;width:min(94vw,340px);box-sizing:border-box">'+
        '<div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px"><span>المرحلة <b class="gold" id="m3L">1</b></span><span class="muted">الهدف <b id="m3T">800</b></span></div>'+
        '<div style="height:8px;background:rgba(255,255,255,.13);border-radius:5px;overflow:hidden"><div id="m3Bar" style="height:100%;width:0%;background:linear-gradient(90deg,#ffd54a,#ff6d00);border-radius:5px;transition:width .25s"></div></div></div>'+
      '<div class="panel" id="m3B" style="display:grid;grid-template-columns:repeat(8,1fr);gap:3px;width:min(94vw,340px);box-sizing:border-box;padding:6px"></div>'+
      '<div class="panel" id="m3Msg" style="font-size:12.5px;padding:8px;min-height:32px;display:flex;align-items:center;justify-content:center;width:min(94vw,340px);box-sizing:border-box;text-align:center">دوس على جوهرة وجوهرة جنبها</div></div>';
    const bd=$('#m3B');
    bd.onclick=e=>{
      const t=e.target.closest?e.target.closest('.m3t'):null;
      if(!t)return;
      tap(+t.getAttribute('data-x'),+t.getAttribute('data-y'));
    };
    render();paint();
    return true;
  };

  const H3={
    st:()=>({score,moves,over,best,msg,level,target,bestLvl,sel:sel?sel.slice():null,grid:grid.map(r=>r.slice()),matchCount:matches(grid).size,hasMove:hasMove(grid)}),
    swap:(x1,y1,x2,y2)=>swap([x1,y1],[x2,y2]),
    tap:(x,y)=>tap(x,y),
    set:g=>{grid=g.map(r=>r.slice());sel=null;render();paint();},
    setMoves:n=>{moves=n;paint();},
    setScore:n=>{score=n;paint();},
    reset:()=>start()
  };
  el.__m3=H3;window.__m3=H3;

  start();
});
