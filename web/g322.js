/* ===== هيداتو ===== */
add('hidato','هيداتو','🧭','ألعاب ذكاء','املأ الشبكة بالأرقام ورا بعض، وكل رقم لازم يبقى جنب الرقم اللي قبله (بالجنب أو بالقطر). الأرقام اللي ظاهرة ثابتة ومش بتتغير. دوس على المربع اللي عايز تحط فيه الرقم الجاي',el=>{
  const W=332,PAD=10;
  const LV=[5,6,6];
  let lvl=0,N=5,SOL=[],CLUE=[],ST=[],hist=[],msg='',phase='play',solved=0;
  let best=Number(store.get('hdBest',0))||0,startAt=null,secs=0,mistakes=0;
  const adj=(i,j,n)=>i!==j&&i>=0&&j>=0&&Math.abs((i/n|0)-(j/n|0))<=1&&Math.abs(i%n-j%n)<=1;
  const count=(n,values,clue)=>{
    const size=n*n,cl=Array(size+1).fill(-1),used=Array(size).fill(false);
    const near=Array.from({length:size},(_,i)=>Array.from({length:size},(_,j)=>j).filter(j=>adj(i,j,n)));
    for(let i=0;i<size;i++)if(clue[i])cl[values[i]]=i;
    if(cl[1]<0||cl[size]<0)return -1;
    let budget=12000,found=0;
    const walk=(k,i)=>{
      if(found>=2||--budget<0)return;
      if(k===size){found++;return}
      let a=k+1;while(cl[a]===-1)a++;
      for(const j of cl[k+1]===-1?near[i]:[cl[k+1]]){
        if(used[j]||!adj(i,j,n)||(cl[k+1]===-1&&clue[j]))continue;
        const z=cl[a],dist=Math.max(Math.abs((j/n|0)-(z/n|0)),Math.abs(j%n-z%n));
        if(dist>a-k-1)continue;
        used[j]=true;walk(k+1,j);used[j]=false;if(found>=2||budget<0)return;
      }
    };
    used[cl[1]]=true;walk(1,cl[1]);return budget<0?-1:found;
  };
  const seconds=()=>startAt===null?0:Math.floor((performance.now()-startAt)/1000);

  const gen=()=>{
    const n=LV[lvl],total=n*n;
    const path=[],used=Array(total).fill(false);let budget=1800;
    const near=Array.from({length:total},(_,i)=>Array.from({length:total},(_,j)=>j).filter(j=>adj(i,j,n)));
    const walk=i=>{
      path.push(i);used[i]=true;
      if(path.length===total)return true;
      if(--budget>0){
        const ranked=near[i].filter(j=>!used[j]).map(j=>[j,near[j].filter(k=>!used[k]).length+Math.random()]);
        ranked.sort((a,b)=>a[1]-b[1]);for(const [j] of ranked)if(budget>0&&walk(j))return true;
      }
      path.pop();used[i]=false;return false;
    };
    if(!walk(Math.floor(Math.random()*total))){
      // Always finish with a connected snake if the random walk runs out of budget.
      for(let r=0;r<n;r++)for(let c=0;c<n;c++)path.push(r*n+(r%2?n-1-c:c));
    }
    const sol=Array(total).fill(0),clue=Array(total).fill(true);path.forEach((i,k)=>sol[i]=k+1);
    const candidate=path.slice(1,-1);
    for(let i=candidate.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[candidate[i],candidate[j]]=[candidate[j],candidate[i]]}
    let blanks=0;
    for(const i of candidate){clue[i]=false;if(count(n,sol,clue)!==1)clue[i]=true;else blanks++;if(blanks>=Math.floor(total*(lvl===2?.66:.58)))break}
    N=n;SOL=sol;CLUE=clue;ST=sol.map((v,i)=>clue[i]?v:0);hist=[];phase='play';
    msg='حط الرقم '+nextNum()+' جنب الرقم '+(nextNum()-1);return true;
  };

  const nextNum=()=>{
    for(let k=1;k<=N*N;k++)if(ST.indexOf(k)<0)return k;
    return N*N+1;
  };
  const isDone=()=>ST.every(v=>v>0);

  el.innerHTML=`<div class="panel" id="hdEnd" hidden style="text-align:center;margin-bottom:10px"><strong style="font-size:20px;color:#ffd54a">حلّيت التلات ألغاز!</strong><p id="hdScore"></p><p class="muted" id="hdRec"></p><div style="display:flex;gap:8px"><button class="btn" id="hdAgain" style="flex:1">العب تاني</button><button class="btn alt" id="hdShare" style="flex:1">شارك نتيجتك</button></div></div><div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
      <span style="white-space:nowrap">لغز <b class="gold" id="hdL" style="font-size:18px">1/3</b></span>
      <span style="white-space:nowrap">حلّيت <b id="hdS" style="font-size:18px">0</b></span>
      <span style="white-space:nowrap">أحسن <b id="hdB" style="font-size:18px">${best||'—'}</b></span></div>
    <div style="display:flex;justify-content:center;margin-top:8px"><canvas id="hdCv" width="${W}" height="${W}" style="width:100%;max-width:${W}px;height:auto;display:block;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:manipulation"></canvas></div>
    <div class="panel" style="text-align:center;font-size:14px;margin-top:8px;min-height:22px" id="hdM">—</div>
    <div class="row" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;max-width:332px;margin:8px auto 0">
      <button class="btn alt" id="hdN" style="font-size:14px;padding:11px">لغز جديد</button>
      <button class="btn alt" id="hdU" style="font-size:14px;padding:11px">تراجع</button>
      <button class="btn alt" id="hdR" style="font-size:14px;padding:11px">امسح الكل</button></div>`;
  const cv=$('#hdCv'),c2=cv.getContext('2d');
  const CS=()=>(W-PAD*2)/N;
  const rrect=(x,y,w,h,r)=>{c2.beginPath();c2.moveTo(x+r,y);c2.arcTo(x+w,y,x+w,y+h,r);c2.arcTo(x+w,y+h,x,y+h,r);c2.arcTo(x,y+h,x,y,r);c2.arcTo(x,y,x+w,y,r);c2.closePath()};

  const paint=()=>{
    const cs=CS(),nx=nextNum();
    c2.clearRect(0,0,W,W);
    const bg=c2.createLinearGradient(0,0,W,W);bg.addColorStop(0,'#1d2a4a');bg.addColorStop(1,'#101527');
    c2.fillStyle=bg;rrect(0,0,W,W,18);c2.fill();
    c2.strokeStyle='rgba(255,255,255,.06)';c2.lineWidth=2;rrect(1,1,W-2,W-2,18);c2.stroke();
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){
      const i=r*N+c,v=ST[i],x=PAD+c*cs,y=PAD+r*cs;
      if(CLUE[i]){c2.fillStyle='rgba(255,213,74,.20)';c2.fillRect(x+1,y+1,cs-2,cs-2)}
      else if(v>0){c2.fillStyle='rgba(127,224,168,.24)';c2.fillRect(x+1,y+1,cs-2,cs-2)}
    }
    c2.strokeStyle='rgba(255,255,255,.12)';c2.lineWidth=1;
    for(let i=0;i<=N;i++){
      c2.beginPath();c2.moveTo(PAD+i*cs,PAD);c2.lineTo(PAD+i*cs,PAD+N*cs);c2.stroke();
      c2.beginPath();c2.moveTo(PAD,PAD+i*cs);c2.lineTo(PAD+N*cs,PAD+i*cs);c2.stroke();
    }
    c2.strokeStyle='rgba(255,255,255,.20)';c2.lineWidth=2;c2.strokeRect(PAD,PAD,N*cs,N*cs);
    // ring around the last placed number
    const last=ST.indexOf(nx-1);
    if(last>=0&&phase==='play'){
      const r=(last/N)|0,c=last%N;
      c2.strokeStyle='#ffd54a';c2.lineWidth=2.5;
      rrect(PAD+c*cs+2,PAD+r*cs+2,cs-4,cs-4,6);c2.stroke();
    }
    c2.textAlign='center';c2.textBaseline='middle';c2.direction='ltr';
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){
      const i=r*N+c,v=ST[i];
      if(!v)continue;
      c2.fillStyle=CLUE[i]?'#ffd54a':'#d9ffe8';
      c2.font='bold '+Math.round(cs*(v>9?0.34:0.42))+'px system-ui,sans-serif';
      c2.fillText(String(v),PAD+c*cs+cs/2,PAD+r*cs+cs/2+1);
    }
    $('#hdL').textContent=(lvl+1)+'/3';
    $('#hdS').textContent=solved;
    $('#hdB').textContent=best||'—';
    $('#hdM').hidden=phase==='end';$('#hdM').textContent=msg;
    $('#hdN').disabled=phase==='end';$('#hdN').textContent=phase==='over'?'اللي بعده':'غيّر اللغز';
    $('#hdU').disabled=phase!=='play'||!hist.length;$('#hdR').disabled=phase!=='play'||!hist.length;
  };
  const scoreLine=()=>`حلّيت 3 ألغاز في ${secs} ثانية · ${mistakes} غلطة`;
  const finish=()=>{
    if(phase!=='play')return;
    solved++;
    if(solved>best){best=solved;store.set('hdBest',best)}
    if(solved>=3){
      phase='end';secs=Math.max(1,seconds());const old=Number(store.get('hdFastest',0))||0,bumped=!old||secs<old;
      if(bumped)store.set('hdFastest',secs);
      $('#hdEnd').hidden=false;$('#hdScore').textContent=scoreLine();$('#hdRec').textContent=bumped?'رقم جديد: '+secs+' ثانية':'أسرع وقت ليك: '+old+' ثانية';
    }else{phase='over';msg='كمّلت السلسلة! دوس «اللي بعده» عشان تكمّل'}
  };

  const tap=(r,c)=>{
    if(phase!=='play')return false;
    if(r<0||c<0||r>=N||c>=N)return false;
    const i=r*N+c;
    if(ST[i]>0){msg='المربع ده فيه رقم خلاص';paint();return false}
    const nx=nextNum();
    if(nx>N*N){return false}
    if(startAt===null)startAt=performance.now();
    if(!adj(i,ST.indexOf(nx-1),N)){
      mistakes++;msg='الرقم '+nx+' لازم يبقى جنب الرقم '+(nx-1);paint();return false;
    }
    const next=ST.indexOf(nx+1);
    if(next>=0&&!adj(i,next,N)){
      mistakes++;msg='ده لازم يوصّل كمان للرقم '+(nx+1);paint();return false;
    }
    ST[i]=nx;hist.push(i);
    if(isDone()){finish()}
    else{msg='حط الرقم '+nextNum()+' جنب الرقم '+(nextNum()-1)}
    paint();return true;
  };

  const newPuzzle=()=>{
    if(phase==='end')return false;
    if(phase==='over')lvl=Math.min(2,lvl+1);
    gen();
    paint();return true;
  };

  cv.addEventListener('pointerdown',e=>{
    const rc=cv.getBoundingClientRect();
    const x=(e.clientX-rc.left)*(W/rc.width),y=(e.clientY-rc.top)*(W/rc.height);
    const cs=CS();
    const c=Math.floor((x-PAD)/cs),r=Math.floor((y-PAD)/cs);
    tap(r,c);
  });
  $('#hdN').onclick=()=>newPuzzle();
  $('#hdU').onclick=()=>{
    if(phase!=='play'||!hist.length)return;
    const i=hist.pop();ST[i]=0;
    msg='حط الرقم '+nextNum()+' جنب الرقم '+(nextNum()-1);
    paint();
  };
  $('#hdR').onclick=()=>{if(phase!=='play')return;ST=ST.map((v,i)=>CLUE[i]?v:0);hist=[];msg='حط الرقم '+nextNum()+' جنب الرقم '+(nextNum()-1);paint()};

  $('#hdAgain').onclick=()=>{lvl=solved=secs=mistakes=0;startAt=null;phase='play';$('#hdEnd').hidden=true;newPuzzle()};
  $('#hdShare').onclick=()=>shareResult('hidato','هيداتو · '+scoreLine());
  onLeave(()=>{delete window.__hd});
  window.__hd=()=>({N,lvl,SOL:[...SOL],CLUE:[...CLUE],ST:[...ST],next:nextNum(),phase,solved,best,secs,mistakes,hist:hist.length,count:()=>count(N,SOL,CLUE)});
  gen();paint();
});
