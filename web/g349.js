/* ===== هروب الأسهم ===== */
add('arrowout','هروب الأسهم','➤','ألعاب ذكاء','كل سهم بيطلع من اللوحة في اتجاهه، بس لو فيه سهم تاني واقف قصاده ميقدرش يتحرك. دوس على الأسهم بالترتيب الصح وفضّي اللوحة',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const SIZES=[4,5,5,6,6,6];
  const DR=[-1,0,1,0],DC=[0,1,0,-1];
  let level=0,n=4,dirs=[],order=[],left=0,moves=0,busy=false,blocked=0,totalBlocked=0,msg='',best=null;
  try{const bv=localStorage.getItem('arrowoutbest');best=(bv===null||bv==='')?null:+bv}catch(e){}
  let best0=best;
  const setMsg=t=>{msg=t;const m=$('#awM2');if(m)m.textContent=t};

  const idx=(r,c)=>r*n+c;
  const clearIn=(grid,r,c,d)=>{
    let rr=r+DR[d],cc=c+DC[d];
    while(rr>=0&&cc>=0&&rr<n&&cc<n){
      if(grid[idx(rr,cc)]>=0)return false;
      rr+=DR[d];cc+=DC[d];
    }
    return true;
  };
  const clear=(r,c,d)=>clearIn(dirs,r,c,d);

  const gen=()=>{
    for(let attempt=0;attempt<300;attempt++){
      const d=new Array(n*n).fill(-1),ord=[];
      const cells=[];
      for(let i=0;i<n*n;i++)cells.push(i);
      for(let i=cells.length-1;i>0;i--){const j=(Math.random()*(i+1))|0;const t=cells[i];cells[i]=cells[j];cells[j]=t}
      let placed=0;
      for(const cell of cells){
        const r=(cell/n)|0,c=cell%n;
        const opts=[0,1,2,3].filter(k=>clearIn(d,r,c,k));
        if(!opts.length)continue;
        const k=opts[(Math.random()*opts.length)|0];
        d[cell]=k;ord.unshift(cell);placed++;
      }
      if(placed>=Math.floor(n*n*0.75)){dirs=d;order=ord;left=placed;return true}
    }
    return false;
  };

  const tri=(d,ok)=>{
    const rot=[0,90,180,270][d];
    return `<svg viewBox="0 0 24 24" style="width:58%;height:58%;transform:rotate(${rot}deg)"><polygon points="12,3 21,19 3,19" fill="${ok?'#2a2140':'#f6f1ff'}"/></svg>`;
  };

  const paint=()=>{
    let h='';
    for(let r=0;r<n;r++)for(let c=0;c<n;c++){
      const d=dirs[idx(r,c)];
      const on=d>=0;
      const ok=on&&clear(r,c,d);
      h+=`<div class="awT" data-r="${r}" data-c="${c}" style="aspect-ratio:1;border-radius:9px;display:flex;align-items:center;justify-content:center;background:${on?(ok?'#efeaff':'#8f81c6'):'rgba(255,255,255,.05)'};cursor:${on?'pointer':'default'};transition:background .15s,transform .12s;transform:translate(${on?0:0}px,0)">${on?tri(d,ok):''}</div>`;
    }
    const g=$('#awG');
    if(!g)return;
    g.style.gridTemplateColumns=`repeat(${n},1fr)`;
    g.innerHTML=h;
    $$('.awT',el).forEach(t=>t.onclick=()=>tap(+t.dataset.r,+t.dataset.c));
    $('#awL').textContent=ar(level+1)+'/'+ar(SIZES.length);
    $('#awN').textContent=ar(left);
    $('#awM').textContent=ar(moves);
    const bb=$('#awB');if(bb)bb.textContent=ar(blocked);
  };

  const next=()=>{
    if(busy)return false;
    level++;
    if(level>=SIZES.length){over();return false}
    n=SIZES[level];moves=0;busy=false;blocked=0;
    if(!gen()){n=4;gen()}
    setMsg('ابدأ بالأسهم اللي على الأطراف');paint();return true;
  };

  const recLine=()=>{
    if(best0===null||totalBlocked<best0){best=totalBlocked;try{localStorage.setItem('arrowoutbest',String(best))}catch(e){}return '🏆 رقم جديد'}
    return 'لسه مش أحسن من '+ar(best0);
  };

  const over=()=>{
    const rl=recLine();
    el.innerHTML=`<div style="display:flex;flex-direction:column;justify-content:center;min-height:56vh">
      <div class="panel" id="awC" style="padding:16px;text-align:center">
        <div style="font-size:19px;font-weight:800">فضّيت كل اللوحات</div>
        <div class="muted" style="font-size:13.5px;margin-top:6px">${ar(SIZES.length)} لوحات · ${ar(totalBlocked)} محاولة مقفولة</div>
        <div style="margin-top:6px;font-weight:800">${rl}</div>
        <button class="btn" id="awA" style="margin-top:12px;font-size:16px;padding:11px;max-width:220px">العب تاني</button>
        <button class="btn alt" id="awS" style="margin-top:8px;font-size:15px;padding:10px;max-width:220px">شارك نتيجتك</button>
      </div></div>`;
    confetti();
    $('#awA').onclick=()=>start();
    const sb=$('#awS');if(sb)sb.onclick=()=>{try{shareResult('arrowout','فضّيت '+ar(SIZES.length)+' لوحات في «هروب الأسهم» بمحاولات مقفولة '+ar(totalBlocked)+' ➤')}catch(e){}};
  };

  const tap=(r,c)=>{
    if(busy)return false;
    const d=dirs[idx(r,c)];
    if(d<0)return false;
    if(!clear(r,c,d)){buzz(25);beep(220,.08,'square',.05);blocked++;totalBlocked++;
      setMsg('مقفول — فيه سهم قصاده');paint();
      const bt=el.querySelector(`.awT[data-r="${r}"][data-c="${c}"]`);
      if(bt){bt.style.background='#e53935';bt.style.transform='scale(.92)'}
      setTimeout(()=>{if(!busy)paint()},420);
      return false}
    dirs[idx(r,c)]=-1;left--;moves++;
    beep(620,.05,'sine',.06);
    const t=el.querySelector(`.awT[data-r="${r}"][data-c="${c}"]`);
    if(t){t.style.transform=`translate(${DC[d]*26}px,${DR[d]*26}px)`;t.style.background='rgba(255,255,255,.05)'}
    setTimeout(()=>{
      paint();
      if(left<=0&&!busy){
        busy=true;beep(880,.14,'sine',.1);
        setTimeout(()=>{busy=false;next()},420);
      }
    },130);
    return true;
  };

  const start=()=>{
    level=0;n=SIZES[0];moves=0;busy=false;blocked=0;totalBlocked=0;
    best0=best;
    gen();
    el.innerHTML=`<div style="display:flex;flex-direction:column;align-items:center;gap:9px;padding-top:2px">
      <div class="panel" style="display:flex;gap:14px;font-size:13px;padding:7px 12px;white-space:nowrap">
        <span>مرحلة <b class="gold" style="font-size:16px" id="awL">١/٦</b></span>
        <span>باقي <b style="font-size:16px" id="awN">٠</b></span>
        <span>حركات <b style="font-size:16px" id="awM">٠</b></span>
        <span>مقفول <b style="font-size:16px" id="awB">٠</b></span></div>
      <div id="awG" style="display:grid;gap:4px;width:min(88vw,320px);background:rgba(0,0,0,.25);padding:6px;border-radius:14px;box-sizing:border-box"></div>
      <div class="muted" style="font-size:12.5px;text-align:center;line-height:1.5">السهم الفاتح يقدر يطلع · الغامق مقفول<br>دوس عليه وهو فاضي قصاده</div>
      <div class="panel" id="awM2" style="font-size:13px;padding:8px;min-height:36px;display:flex;align-items:center;justify-content:center;width:min(88vw,320px);box-sizing:border-box">ابدأ بالأسهم اللي على الأطراف</div></div>`;
    paint();
    return true;
  };

  el.__aw={
    st:()=>({level,n,left,moves,dirs:dirs.slice(),order:order.slice(),grid:dirs.map(d=>d)}),
    tap:(r,c)=>tap(r,c),
    solve:()=>{order.forEach(i=>{const r=(i/n)|0,c=i%n;if(dirs[i]>=0)tap(r,c)});return true},
    reset:()=>start()
  };

  window.__arx={
    st:()=>({level,n,left,moves,blocked,totalBlocked,best,best0,busy,msg,
      dirs:dirs.slice(),order:order.slice(),
      tiles:el.querySelectorAll('.awT').length,
      cardText:(()=>{const c=$('#awC');return c?c.textContent:''})(),
      tileBg:(r,c)=>{const t=el.querySelector('.awT[data-r="'+r+'"][data-c="'+c+'"]');return t?t.style.background:''},
      blockedIdx:()=>{for(let r=0;r<n;r++)for(let c=0;c<n;c++){const d=dirs[idx(r,c)];if(d>=0&&!clear(r,c,d))return [r,c]}return null},
      freeIdx:()=>{for(let r=0;r<n;r++)for(let c=0;c<n;c++){const d=dirs[idx(r,c)];if(d>=0&&clear(r,c,d))return [r,c]}return null}}),
    tap:(r,c)=>tap(r,c),
    solve:()=>{order.forEach(i=>{const r=(i/n)|0,c=i%n;if(dirs[i]>=0)tap(r,c)});return true},
    endNow:()=>{level=SIZES.length-1;next();return true},
    dismiss:()=>{const b=$('#awA');if(b){b.click();return true}return false},
    share:()=>{const b=$('#awS');if(b){b.click();return true}return false},
    cardText:()=>{const c=$('#awC');return c?c.textContent:''},
    restart:()=>start(),
    freeze:()=>{busy=true;return true}
  };

  start();
});
