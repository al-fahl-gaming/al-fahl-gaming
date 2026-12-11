/* ===== لغز الصفر والواحد (Takuzu) ===== */
add('binary','لغز ٠ و ١','⚫','ألعاب ذكاء','املا الشبكة بالأصفار والآحاد بالقواعد',el=>{
  const N=6;
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>(AR[+c]===undefined?c:AR[+c])).join('');
  const okLine=(a)=>{for(let i=0;i+2<N;i++)if(a[i]!==-1&&a[i]===a[i+1]&&a[i]===a[i+2])return false;return true};
  const cntOk=(a)=>a.filter(x=>x===0).length<=N/2&&a.filter(x=>x===1).length<=N/2;
  const gen=()=>{const g=Array(N*N).fill(-1);const row=r=>g.slice(r*N,r*N+N),col=c=>Array.from({length:N},(_,r)=>g[r*N+c]);
    const rec=(i)=>{if(i===N*N)return true;const r=Math.floor(i/N),c=i%N;const opts=Math.random()<.5?[0,1]:[1,0];for(const v of opts){g[i]=v;if(okLine(row(r))&&okLine(col(c))&&cntOk(row(r))&&cntOk(col(c))){let ok=true;if(c===N-1){const rw=row(r).join();for(let k=0;k<r;k++)if(row(k).join()===rw)ok=false}if(r===N-1){const cl=col(c).join();for(let k=0;k<c;k++)if(col(k).join()===cl)ok=false}if(ok&&rec(i+1))return true}}g[i]=-1;return false};rec(0);return g};
  const check=g=>{const err=new Set();const lines=[];for(let r=0;r<N;r++)lines.push(Array.from({length:N},(_,c)=>r*N+c));for(let c=0;c<N;c++)lines.push(Array.from({length:N},(_,r)=>r*N+c));
    lines.forEach((ids,li)=>{const a=ids.map(i=>g[i]);for(let i=0;i+2<N;i++)if(a[i]!==-1&&a[i]===a[i+1]&&a[i]===a[i+2])[ids[i],ids[i+1],ids[i+2]].forEach(x=>err.add(x));[0,1].forEach(v=>{if(a.filter(x=>x===v).length>N/2)ids.forEach(x=>{if(g[x]===v)err.add(x)})})});
    for(const grp of[lines.slice(0,N),lines.slice(N)]){for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){const a=grp[i].map(x=>g[x]),b=grp[j].map(x=>g[x]);if(!a.includes(-1)&&a.join()===b.join()){grp[i].forEach(x=>err.add(x));grp[j].forEach(x=>err.add(x))}}}
    const full=g.every(x=>x!==-1);return{err,won:full&&err.size===0}};
  const W=330,GP=10,CS=(W-GP*2)/N;
  const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  const HINT='دوس على المربع: فاضي ثم 0 ثم 1 ثم فاضي. الأحمر معناه مخالفة للقواعد.';
  const start=()=>{const sol=gen();const fixed=sol.map(()=>Math.random()<.42);const g=sol.map((v,i)=>fixed[i]?v:-1);let moves=0,won=false,ctx=null;
    let prevBest=0,best=0,rec=false,total=0;
    try{prevBest=+(localStorage.getItem('fg_bnbest')||0)||0}catch(e){prevBest=0}
    best=prevBest;
    el.innerHTML=`<div id="bnEnd" style="display:none"></div><div class="panel row" style="justify-content:space-around"><span>حركات <b class="gold big" id="bnm">٠</b></span><span>حليت <b class="gold big" id="bnw">٠</b> لغز</span></div>
      <canvas id="bnc" style="width:100%;max-width:340px;display:block;margin:0 auto;border-radius:18px"></canvas>
      <p class="muted" style="text-align:center" id="bnh">${HINT}</p>
      <div class="panel" style="font-size:14px">القواعد: 1) مفيش 3 متشابهين ورا بعض في صف أو عمود. 2) كل صف وكل عمود فيه 3 أصفار و3 آحاد. 3) مفيش صفين زي بعض ولا عمودين زي بعض.</div>
      <div id="bnb"></div>`;
    const cx=c=>GP+c*CS+CS/2,cy=r=>GP+r*CS+CS/2;
    const disc=(x,y,rad,v)=>{
      ctx.save();
      ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.arc(x+1.5,y+2.5,rad,0,7);ctx.fill();
      const g2=ctx.createRadialGradient(x-rad*0.35,y-rad*0.4,rad*0.12,x,y,rad);
      if(v===0){g2.addColorStop(0,'#5a5a68');g2.addColorStop(.55,'#22222c');g2.addColorStop(1,'#08080e')}
      else{g2.addColorStop(0,'#ffffff');g2.addColorStop(.6,'#f0f0f6');g2.addColorStop(1,'#c4c4d0')}
      ctx.fillStyle=g2;ctx.beginPath();ctx.arc(x,y,rad,0,7);ctx.fill();
      ctx.lineWidth=1.2;ctx.strokeStyle=v===0?'rgba(255,255,255,.28)':'rgba(0,0,0,.18)';ctx.stroke();
      ctx.restore();
    };
    const paint=()=>{
      const cv=$('#bnc',el);if(!cv)return;ctx=cv.getContext('2d');
      const H=GP*2+N*CS;
      cv.width=W*2;cv.height=H*2;
      ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,W,H);
      const bg=ctx.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#1b1440');bg.addColorStop(1,'#120d2b');
      rr(ctx,0,0,W,H,18);ctx.fillStyle=bg;ctx.fill();
      const st=check(g);
      ctx.lineWidth=1.6;ctx.strokeStyle=st.won?'#ffd54a':'rgba(255,213,79,.28)';rr(ctx,4,4,W-8,H-8,15);ctx.stroke();
      if(st.won){ctx.lineWidth=1.2;ctx.strokeStyle='rgba(255,213,79,.5)';rr(ctx,8,8,W-16,H-16,12);ctx.stroke()}
      for(let i=0;i<N*N;i++){
        const r=Math.floor(i/N),c=i%N,x=GP+c*CS+2,y=GP+r*CS+2,w=CS-4,h=CS-4;
        const bad=st.err.has(i);
        const gg=ctx.createLinearGradient(x,y,x,y+h);
        if(bad){gg.addColorStop(0,'#5a1424');gg.addColorStop(1,'#3a0d18')}
        else if(fixed[i]){gg.addColorStop(0,'#312659');gg.addColorStop(1,'#231b46')}
        else{gg.addColorStop(0,'#241b4a');gg.addColorStop(1,'#1a1436')}
        rr(ctx,x,y,w,h,9);ctx.fillStyle=gg;ctx.fill();
        ctx.lineWidth=bad?2.6:(fixed[i]?1.4:1);
        ctx.strokeStyle=bad?'#ff5252':(fixed[i]?'rgba(255,213,79,.45)':'rgba(255,255,255,.09)');
        ctx.stroke();
        const v=g[i];
        if(v===0||v===1)disc(cx(c),cy(r),CS*0.28,v);
        else{ctx.fillStyle='rgba(255,255,255,.14)';ctx.beginPath();ctx.arc(cx(c),cy(r),2.6,0,7);ctx.fill()}
      }
    };
    const recLine=()=>rec?'🏆 أحسن حل لحد دلوقتي':(prevBest>0?('أقل حركات قبل كده: '+ar(prevBest)):'لسه مفيش رقم — جرّب تاني');
    const shareLine=()=>'لعبت «لغز ٠ و ١» ⚫\nحليت اللغز في '+ar(moves)+' حركة'+(rec?'\n🏆 أحسن حل لحد دلوقتي':'');
    const card=()=>{
      const box=$('#bnEnd',el);if(!box)return;
      box.style.display='block';
      box.innerHTML='<div class="panel" style="padding:14px;text-align:center;margin-bottom:10px">'+
        '<div class="big good">حليت اللغز</div>'+
        '<div style="margin-top:6px;font-size:15px">خلصته في <b class="gold">'+ar(moves)+'</b> حركة</div>'+
        '<div class="muted" style="margin-top:4px">أقل حركات لحل: <b class="gold">'+ar(best)+'</b></div>'+
        '<div class="muted" style="margin-top:2px">حليت <b class="gold">'+ar(total)+'</b> لغز لحد دلوقتي</div>'+
        '<div class="muted" style="margin-top:2px">'+recLine()+'</div>'+
        '<div class="row" style="gap:8px;margin-top:10px">'+
          '<button class="btn" id="bnAg" style="flex:1 1 0;white-space:nowrap;font-size:14px">لغز جديد</button>'+
          '<button class="btn alt" id="bnSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
        '</div></div>';
      const a=$('#bnAg',el);if(a)a.onclick=()=>start();
      const s=$('#bnSh',el);if(s)s.onclick=()=>shareResult('binary',shareLine());
      try{window.scrollTo(0,0)}catch(e){}
    };
    const sync=()=>{
      const e=$('#bnm',el);if(e)e.textContent=ar(moves);
      const e2=$('#bnw',el);if(e2)e2.textContent=ar(total);
      const e3=$('#bnh',el);if(e3)e3.textContent=won?'حليته، كل القواعد مظبوطة':HINT;
      if(won)card();
    };
    const draw=()=>{const st=check(g);
      if(st.won&&!won){
        won=true;
        try{total=store.get('binwins',0)+1;store.set('binwins',total)}catch(e){total=total||1}
        if(prevBest===0||moves<prevBest){best=moves;rec=true;try{localStorage.setItem('fg_bnbest',String(best))}catch(e){}}else{rec=false}
        beep(900,.3);confetti();
      }
      paint();sync()};
    const cv=$('#bnc',el);
    if(cv)cv.addEventListener('click',ev=>{
      if(won)return;
      const b=cv.getBoundingClientRect();
      const x=(ev.clientX-b.left)/b.width*W,y=(ev.clientY-b.top)/b.height*(GP*2+N*CS);
      const c=Math.floor((x-GP)/CS),r=Math.floor((y-GP)/CS);
      if(r<0||r>=N||c<0||c>=N)return;
      const i=r*N+c;if(fixed[i]){beep(240,.05);return}
      g[i]=g[i]===-1?0:g[i]===0?1:-1;moves++;beep(400,.02);draw();
    });
    try{total=store.get('binwins',0)||0}catch(e){total=0}
    window.__bn=()=>({g,sol,fixed,check:()=>check(g),set:(i,v)=>{g[i]=v;draw()},won:()=>won,moves:()=>moves,
      total:()=>total,best:()=>prevBest,rec:()=>rec,setMoves:n=>{moves=n},
      solve:()=>{for(let i=0;i<N*N;i++){if(g[i]!==sol[i]){g[i]=sol[i];moves++}}draw();return won},
      restart:()=>{start();return true},
      card:()=>{const b=$('#bnEnd',el);return !!b&&b.style.display!=='none'},
      cardText:()=>{const b=$('#bnEnd',el);return b?b.textContent:''},
      cardFirst:()=>{const b=$('#bnEnd',el);return !!b&&el.firstElementChild===b},
      hasShare:()=>!!$('#bnSh',el),
      share:()=>{const b=$('#bnSh',el);if(b)b.click();return true},
      shareLine:()=>shareLine(),recLine:()=>recLine(),
      hud:()=>{const a=$('#bnm',el),b=$('#bnw',el);return (a?a.textContent:'-')+'|'+(b?b.textContent:'-')},
      render:()=>{paint();sync()},
      cellPos:i=>{const cv2=$('#bnc',el);if(!cv2)return null;const b=cv2.getBoundingClientRect();
        return {x:b.left+cx(i%N)/W*b.width,y:b.top+cy(Math.floor(i/N))/(GP*2+N*CS)*b.height}},
      emptyCells:()=>{const out=[];for(let i=0;i<N*N;i++)if(!fixed[i]&&g[i]===-1)out.push(i);return out},
      canvas:()=>$('#bnc',el)});
    draw()};
  start();
});
