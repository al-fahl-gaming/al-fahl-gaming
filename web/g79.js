/* ===== وصّل الألوان (Flow) ===== */
add('flow','وصّل الألوان','🌈','ألعاب ذكاء','وصّل كل لونين زي بعض بخط من غير ما الخطوط تتقاطع',el=>{
  const N=5;const COL=['#e53935','#1e88e5','#43a047','#fdd835','#8e24aa','#fb8c00','#00acc1'];
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>(AR[+c]===undefined?c:AR[+c])).join('');
  const gen=()=>{for(let tries=0;tries<500;tries++){const own=Array(N*N).fill(-1);const paths=[];let ok=true;
      const nb=i=>{const r=Math.floor(i/N),c=i%N,o=[];if(r>0)o.push(i-N);if(r<N-1)o.push(i+N);if(c>0)o.push(i-1);if(c<N-1)o.push(i+1);return o};
      while(own.includes(-1)){const free=own.map((v,i)=>v<0?i:-1).filter(i=>i>=0);const start=free[Math.floor(Math.random()*free.length)];const p=[start];own[start]=paths.length;const L=3+Math.floor(Math.random()*5);
        while(p.length<L){const cur=p[p.length-1];const o=nb(cur).filter(x=>own[x]<0);if(!o.length)break;const nx=o[Math.floor(Math.random()*o.length)];own[nx]=paths.length;p.push(nx)}
        if(p.length<3){ok=false;break}paths.push(p)}
      if(ok&&paths.length>=4&&paths.length<=7)return paths}return null};
  let solvedTotal=store.get('flowwins',0),bestMoves=store.get('flbestmoves',0);
  const start=()=>{
    let sol=gen();while(!sol)sol=gen();
    const ends=sol.map(p=>[p[0],p[p.length-1]]);
    let paths=sol.map(()=>[]);let drag=-1,moves=0,won=false,prevBest=bestMoves,rec=false;
    const cellColor=Array(N*N).fill(-1);
    const SZ=320,PAD=6,CELL=(SZ-PAD*2)/N;
    const endOf=i=>ends.findIndex(e=>e[0]===i||e[1]===i);
    el.innerHTML=`<div id="flEnd" style="display:none"></div><div class="panel row" style="justify-content:space-around"><span>حركات <b class="gold big" id="flmv">٠</b></span><span>حليت <b class="gold big" id="flw">${ar(solvedTotal)}</b></span><span>أقل حركات <b class="gold big" id="flb">${bestMoves?ar(bestMoves):'—'}</b></span></div><div style="display:flex;justify-content:center"><canvas id="flcv" width="${SZ}" height="${SZ}" style="width:100%;max-width:${SZ}px;height:auto;display:block;border-radius:16px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas></div><p id="flm" class="muted" style="text-align:center;min-height:20px;margin:8px 0 0;font-size:13px">اسحب بصباعك من دايرة لنفس لونها. لازم تملا كل المربعات، والخطوط ماتتقاطعش.</p><div class="row" style="justify-content:center"><button class="btn alt" id="nw">لغز جديد</button></div>`;
    const cv=$('#flcv'),c2=cv.getContext('2d');
    const rr=(x,y,w,h,r)=>{c2.beginPath();c2.moveTo(x+r,y);c2.arcTo(x+w,y,x+w,y+h,r);c2.arcTo(x+w,y+h,x,y+h,r);c2.arcTo(x,y+h,x,y,r);c2.arcTo(x,y,x+w,y,r);c2.closePath()};
    const ctr=i=>[PAD+(i%N+0.5)*CELL,PAD+(Math.floor(i/N)+0.5)*CELL];
    const rebuild=()=>{cellColor.fill(-1);paths.forEach((p,k)=>p.forEach(i=>cellColor[i]=k))};
    const checkWin=()=>ends.every((e,k)=>{const p=paths[k];return p.length>1&&((p[0]===e[0]&&p[p.length-1]===e[1])||(p[0]===e[1]&&p[p.length-1]===e[0]))})&&cellColor.every(x=>x>=0);
    const shareLine=()=>'حليت لغز «وصّل الألوان» في '+ar(moves)+' حركة 🌈\n'+(rec?'أقل حركات لحد دلوقتي: '+ar(bestMoves)+'\n':'')+'إجمالي اللي حليته: '+ar(solvedTotal);
    const paint=()=>{
      rebuild();
      c2.clearRect(0,0,SZ,SZ);
      const bg=c2.createLinearGradient(0,0,SZ,SZ);bg.addColorStop(0,'#251b4b');bg.addColorStop(1,'#110d26');c2.fillStyle=bg;rr(0,0,SZ,SZ,16);c2.fill();
      c2.strokeStyle='rgba(255,255,255,.07)';c2.lineWidth=2;rr(1,1,SZ-2,SZ-2,16);c2.stroke();
      for(let i=0;i<N*N;i++){const x=PAD+(i%N)*CELL,y=PAD+Math.floor(i/N)*CELL;c2.fillStyle='rgba(255,255,255,.05)';rr(x+2,y+2,CELL-4,CELL-4,9);c2.fill()}
      paths.forEach((p,k)=>{
        if(!p.length)return;
        const col=COL[k];
        if(p.length===1){const [x,y]=ctr(p[0]);c2.fillStyle=col;c2.globalAlpha=.55;c2.beginPath();c2.arc(x,y,CELL*0.17,0,7);c2.fill();c2.globalAlpha=1;return}
        c2.save();c2.lineCap='round';c2.lineJoin='round';
        c2.strokeStyle=col;c2.globalAlpha=.95;c2.lineWidth=CELL*0.34;c2.shadowColor=col;c2.shadowBlur=9;
        c2.beginPath();p.forEach((i,idx)=>{const q=ctr(i);idx?c2.lineTo(q[0],q[1]):c2.moveTo(q[0],q[1])});c2.stroke();
        c2.shadowBlur=0;c2.globalAlpha=.28;c2.strokeStyle='#ffffff';c2.lineWidth=CELL*0.11;c2.stroke();
        c2.restore();
      });
      ends.forEach((e,k)=>e.forEach(i=>{
        const [x,y]=ctr(i);
        c2.fillStyle=COL[k];c2.beginPath();c2.arc(x,y,CELL*0.30,0,7);c2.fill();
        c2.strokeStyle='rgba(255,255,255,.85)';c2.lineWidth=3;c2.stroke();
        c2.fillStyle='rgba(255,255,255,.55)';c2.beginPath();c2.arc(x-CELL*0.1,y-CELL*0.12,CELL*0.07,0,7);c2.fill();
      }));
    };
    const finish=()=>{
      solvedTotal++;store.set('flowwins',solvedTotal);
      if(bestMoves===0||moves<bestMoves){bestMoves=moves;rec=true;store.set('flbestmoves',moves)}else{rec=false}
      const w=$('#flw');if(w)w.textContent=ar(solvedTotal);
      const b=$('#flb');if(b)b.textContent=ar(bestMoves);
      const pn=$('#flEnd');
      if(pn){
        pn.style.display='block';
        pn.innerHTML='<div class="panel pop" style="text-align:center;padding:14px">'+
          '<div class="big good">حليته!</div>'+
          '<div style="margin-top:6px;font-size:15px">خلصته في <b class="gold">'+ar(moves)+'</b> حركة</div>'+
          '<div class="muted" style="margin-top:4px">حليت <b class="good">'+ar(solvedTotal)+'</b> لغز لحد دلوقتي</div>'+
          '<div class="muted" style="margin-top:2px">'+(rec?'🏆 رقم جديد':(prevBest>0?('أقل حركات قبل كده: '+ar(prevBest)):'لسه مفيش رقم — كمّل'))+'</div>'+
          '<div class="row" style="gap:8px;margin-top:10px"><button class="btn" id="flNw" style="flex:1 1 0;white-space:nowrap;font-size:14px">لغز جديد</button>'+
          '<button class="btn alt" id="flSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button></div></div>';
        const nb=$('#flNw');if(nb)nb.onclick=()=>reset();
        const sb=$('#flSh');if(sb)sb.onclick=()=>shareResult('flow',shareLine());
        try{pn.scrollIntoView({block:'center'})}catch(e){}
      }
    };
    const winCheck=()=>{rebuild();if(!won&&checkWin()){won=true;beep(900,.3);const m=$('#flm');if(m)m.innerHTML='<b class="good">حليته! جرّب لغز جديد</b>';finish()}paint()};
    const cellAt=e=>{const q=cv.getBoundingClientRect();const sc=SZ/q.width;const x=(e.clientX-q.left)*sc,y=(e.clientY-q.top)*sc;
      const c=Math.floor((x-PAD)/CELL),r=Math.floor((y-PAD)/CELL);if(r<0||r>=N||c<0||c>=N)return -1;return r*N+c};
    const adj=(a,b)=>{const d=Math.abs(a-b);return d===N||(d===1&&Math.floor(a/N)===Math.floor(b/N))};
    const step=i=>{const p=paths[drag];if(!p||!p.length)return;const last=p[p.length-1];if(i===last)return;if(!adj(last,i))return;
      const idx=p.indexOf(i);if(idx>=0){paths[drag]=p.slice(0,idx+1);paint();return}
      const en=endOf(i);if(en>=0&&en!==drag)return;
      const own=cellColor[i];if(own>=0&&own!==drag){paths[own]=paths[own].slice(0,paths[own].indexOf(i));if(paths[own].length<=1&&endOf(paths[own][0])<0)paths[own]=[]}
      if(p.length>1&&ends[drag].includes(last)&&last!==p[0])return;p.push(i);paint()};
    cv.addEventListener('pointerdown',e=>{
      if(won)return;
      const i=cellAt(e);if(i<0)return;
      e.preventDefault();
      const k=cellColor[i]>=0?cellColor[i]:-1,en=endOf(i);
      if(en>=0){drag=en;paths[en]=[i]}
      else if(k>=0&&paths[k][paths[k].length-1]===i){drag=k}
      else if(k>=0){drag=k;paths[k]=paths[k].slice(0,paths[k].indexOf(i)+1)}
      else return;
      moves++;const mv=$('#flmv');if(mv)mv.textContent=ar(moves);
      try{cv.setPointerCapture(e.pointerId)}catch(_){}
      paint();
    });
    cv.addEventListener('pointermove',e=>{if(drag<0||won)return;const i=cellAt(e);if(i<0)return;step(i)});
    const up=()=>{if(drag<0)return;drag=-1;winCheck()};
    cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
    const reset=()=>{
      const pn=$('#flEnd');if(pn){pn.style.display='none';pn.innerHTML=''}
      start();
    };
    const nwb=$('#nw');if(nwb)nwb.onclick=()=>reset();
    window.__fl=()=>({sol,ends,paths:()=>paths,setPath:(k,p)=>{paths[k]=p.slice();paint()},won:()=>won,cc:()=>cellColor,moves:()=>moves,cellAt:()=>cellAt,canvas:()=>cv.width,cell:(i)=>ctr(i),
      solve:(m)=>{sol.forEach((p,k)=>{paths[k]=p.slice()});if(m!=null){moves=m;const mv=$('#flmv');if(mv)mv.textContent=ar(moves)}winCheck();return won},
      setMoves:n=>{moves=n;const mv=$('#flmv');if(mv)mv.textContent=ar(moves)},
      solved:()=>solvedTotal,bestMoves:()=>bestMoves,rec:()=>rec,
      card:()=>{const c=$('#flEnd');return !!c&&c.style.display!=='none'},
      cardText:()=>{const c=$('#flEnd');return c?c.textContent:''},
      cardFirst:()=>{const c=$('#flEnd');return !!c&&el.firstElementChild===c},
      hasShare:()=>!!$('#flSh'),
      share:()=>{const b=$('#flSh');if(b)b.click();return true},
      shareLine:()=>shareLine(),
      restart:()=>{reset();return true},
      hud:()=>{const a=$('#flmv'),b=$('#flw'),c=$('#flb');return (a?a.textContent:'')+'/'+(b?b.textContent:'')+'/'+(c?c.textContent:'')}});
    paint();
  };
  start();
});
