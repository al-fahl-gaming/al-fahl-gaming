/* ===== كين كين ===== */
add('kenken','كين كين','🟩','ألعاب ذكاء','لغز حسابي: املأ الشبكة بأرقام من ١ لعدد الصفوف، من غير تكرار في أي صف أو عمود. كل مجموعة مربعات ملزوقة (قفص) لازم تعطي الرقم المكتوب في ركنها بالعملية المكتوبة. دوس على المربع يغيّر رقمه. المربعات اللي فيها رقم لوحدها ثابتة',el=>{
  const N=5,NN=N*N,PAD=16,CELL=60,W=PAD*2+CELL*N,H=PAD*2+CELL*N;
  let SOL=[],CAGE=[],CAGES=[],GRID=[],CLUE=[],conf=[],solved=0,msg='',phase='play',gen=0;
  solved=store.get('kkSolved',0)||0;

  const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=a[i];a[i]=a[j];a[j]=t}return a};
  const nbrs4=i=>{const r=(i/N)|0,c=i%N,o=[];if(r>0)o.push(i-N);if(r<N-1)o.push(i+N);if(c>0)o.push(i-1);if(c<N-1)o.push(i+1);return o};

  const makeSol=()=>{
    const base=(r,c)=>(r+c)%N+1;
    const rows=shuffle([...Array(N).keys()]),cols=shuffle([...Array(N).keys()]);
    const sym=shuffle([...Array(N).keys()].map(x=>x+1));
    const g=[];
    for(let r=0;r<N;r++)for(let c=0;c<N;c++)g[rows[r]*N+cols[c]]=sym[base(r,c)-1];
    return g;
  };

  const opFor=(vals)=>{
    if(vals.length===1)return {op:'',t:vals[0]};
    if(vals.length===2){
      const a=vals[0],b=vals[1];
      const opts=['+','-','×'];
      if(a%b===0||b%a===0)opts.push('÷');
      const pick=opts[Math.floor(Math.random()*opts.length)];
      if(pick==='+')return {op:'+',t:a+b};
      if(pick==='-')return {op:'-',t:Math.abs(a-b)};
      if(pick==='×')return {op:'×',t:a*b};
      return {op:'÷',t:Math.max(a,b)/Math.min(a,b)};
    }
    const prod=vals.reduce((x,y)=>x*y,1);
    if(Math.random()<0.5&&prod<=60)return {op:'×',t:prod};
    return {op:'+',t:vals.reduce((x,y)=>x+y,0)};
  };

  const build=()=>{
    SOL=makeSol();
    const cage=new Array(NN).fill(-1),cages=[];
    const order=shuffle([...Array(NN).keys()]);
    for(const start of order){
      if(cage[start]>=0)continue;
      const id=cages.length;
      const target=1+Math.floor(Math.random()*4);
      const cells=[start];cage[start]=id;
      let guard=0;
      while(cells.length<target&&guard++<40){
        const cands=[];
        for(const cc of cells)for(const nb of nbrs4(cc))if(cage[nb]<0)cands.push(nb);
        if(!cands.length)break;
        const pick=cands[Math.floor(Math.random()*cands.length)];
        cage[pick]=id;cells.push(pick);
      }
      const vals=cells.map(i=>SOL[i]);
      const o=opFor(vals);
      cages.push({cells,op:o.op,t:o.t});
    }
    CAGE=cage;CAGES=cages;
    CLUE=new Array(NN).fill(false);
    GRID=new Array(NN).fill(0);
    for(const cg of cages)if(cg.cells.length===1){CLUE[cg.cells[0]]=true;GRID[cg.cells[0]]=SOL[cg.cells[0]]}
    conf=new Array(NN).fill(false);
    phase='play';gen++;
    msg='املأ الشبكة — مفيش تكرار في الصف أو العمود، وكل قفص يحقق العملية';
    return true;
  };

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
      <span style="white-space:nowrap">لغز <b class="gold" id="kkG" style="font-size:18px">1</b></span>
      <span style="white-space:nowrap">حلّيت <b id="kkS" style="font-size:18px">0</b></span>
      <span style="white-space:nowrap">فاضي <b id="kkE" style="font-size:18px">0</b></span></div>
    <div style="display:flex;justify-content:center;margin-top:8px"><canvas id="kkCv" width="${W}" height="${H}" style="width:100%;max-width:${W}px;height:auto;display:block;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:manipulation"></canvas></div>
    <div class="panel" style="text-align:center;font-size:14px;margin-top:8px;min-height:22px" id="kkM">—</div>
    <div class="row" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;max-width:332px;margin:8px auto 0">
      <button class="btn alt" id="kkN" style="font-size:14px;padding:11px">لغز جديد</button>
      <button class="btn alt" id="kkX" style="font-size:14px;padding:11px">امسح</button>
      <button class="btn alt" id="kkK" style="font-size:14px;padding:11px">تحقق</button></div>`;
  const cv=$('#kkCv'),c2=cv.getContext('2d');
  const rrect=(x,y,w,h,r)=>{c2.beginPath();c2.moveTo(x+r,y);c2.arcTo(x+w,y,x+w,y+h,r);c2.arcTo(x+w,y+h,x,y+h,r);c2.arcTo(x,y+h,x,y,r);c2.arcTo(x,y,x+w,y,r);c2.closePath()};

  const cageOK=(cg)=>{
    const v=cg.cells.map(i=>GRID[i]);
    if(v.some(x=>!x))return null;
    if(!cg.op)return v[0]===cg.t;
    if(cg.op==='+')return v.reduce((a,b)=>a+b,0)===cg.t;
    if(cg.op==='×')return v.reduce((a,b)=>a*b,1)===cg.t;
    if(cg.op==='-')return Math.abs(v[0]-v[1])===cg.t;
    if(cg.op==='÷')return Math.max(v[0],v[1])/Math.min(v[0],v[1])===cg.t;
    return false;
  };

  const findConf=()=>{
    const f=new Array(NN).fill(false);
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){
      const i=r*N+c,v=GRID[i];if(!v)continue;
      for(let k=0;k<N;k++){
        const jr=r*N+k,jc=k*N+c;
        if(jr!==i&&GRID[jr]===v){f[i]=true;f[jr]=true}
        if(jc!==i&&GRID[jc]===v){f[i]=true;f[jc]=true}
      }
    }
    for(const cg of CAGES){
      if(cg.cells.length===1)continue;
      const v=cg.cells.map(i=>GRID[i]);
      if(v.some(x=>!x))continue;
      if(cageOK(cg)===false)for(const i of cg.cells)f[i]=true;
    }
    return f;
  };

  const paint=()=>{
    conf=findConf();
    c2.clearRect(0,0,W,H);
    const bg=c2.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#123a2c');bg.addColorStop(1,'#08211a');
    c2.fillStyle=bg;rrect(0,0,W,H,18);c2.fill();
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){
      const i=r*N+c,x=PAD+c*CELL,y=PAD+r*CELL;
      c2.fillStyle=conf[i]?'rgba(255,23,68,.34)':'rgba(255,255,255,.05)';
      c2.fillRect(x+1,y+1,CELL-2,CELL-2);
    }
    c2.strokeStyle='rgba(255,255,255,.16)';c2.lineWidth=1;
    for(let k=0;k<=N;k++){
      c2.beginPath();c2.moveTo(PAD+k*CELL,PAD);c2.lineTo(PAD+k*CELL,PAD+N*CELL);c2.stroke();
      c2.beginPath();c2.moveTo(PAD,PAD+k*CELL);c2.lineTo(PAD+N*CELL,PAD+k*CELL);c2.stroke();
    }
    c2.strokeStyle='#ffd54a';c2.lineWidth=3;c2.lineCap='round';
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){
      const i=r*N+c,x=PAD+c*CELL,y=PAD+r*CELL;
      if(c<N-1&&CAGE[i]!==CAGE[i+1]){c2.beginPath();c2.moveTo(x+CELL,y+2);c2.lineTo(x+CELL,y+CELL-2);c2.stroke()}
      if(r<N-1&&CAGE[i]!==CAGE[i+N]){c2.beginPath();c2.moveTo(x+2,y+CELL);c2.lineTo(x+CELL-2,y+CELL);c2.stroke()}
    }
    c2.lineWidth=3;c2.strokeStyle='#ffd54a';
    rrect(PAD,PAD,N*CELL,N*CELL,4);c2.stroke();
    c2.lineCap='butt';
    for(const cg of CAGES){
      if(!cg.op)continue;
      const i=cg.cells[0],r=(i/N)|0,c=i%N;
      c2.fillStyle='#ffd54a';c2.textAlign='left';c2.textBaseline='top';c2.direction='ltr';
      c2.font='bold 12px system-ui,sans-serif';
      c2.fillText(cg.t+cg.op,PAD+c*CELL+4,PAD+r*CELL+3);
    }
    for(let i=0;i<NN;i++){
      const v=GRID[i];if(!v)continue;
      const r=(i/N)|0,c=i%N,x=PAD+c*CELL,y=PAD+r*CELL;
      c2.textAlign='center';c2.textBaseline='middle';c2.direction='ltr';
      c2.font='bold '+(CLUE[i]?24:23)+'px system-ui,sans-serif';
      c2.fillStyle=conf[i]?'#fff':(CLUE[i]?'#ffd54a':'#eaf0ff');
      c2.fillText(String(v),x+CELL/2,y+CELL/2+7);
    }
    $('#kkG').textContent=gen;
    $('#kkS').textContent=solved;
    $('#kkE').textContent=GRID.filter(v=>!v).length;
    if(phase==='end'){
      $('#kkM').innerHTML='حل صحيح! 🎉<br><button class="btn" id="kkAgain" style="margin-top:10px;font-size:16px;padding:12px 22px">لغز جديد</button>';
      const b=$('#kkAgain');if(b)b.onclick=()=>newPuzzle();
    }else $('#kkM').textContent=msg;
  };

  const isWin=()=>GRID.every(v=>v)&&!conf.some(Boolean);

  const tap=(r,c)=>{
    if(phase!=='play')return false;
    if(r<0||r>=N||c<0||c>=N)return false;
    const i=r*N+c;
    if(CLUE[i]){msg='المربع ده رقمه ثابت';paint();return false}
    GRID[i]=GRID[i]>=N?0:GRID[i]+1;
    msg='';
    if(isWin()){solved++;store.set('kkSolved',solved);phase='end';msg='حل صحيح!'}
    paint();return true;
  };
  const clearAll=()=>{if(phase!=='play')return false;GRID=GRID.map((v,i)=>CLUE[i]?v:0);msg='مسحت اللي كتبته';paint();return true};
  const check=()=>{
    if(phase!=='play')return false;
    const empty=GRID.filter(v=>!v).length;
    if(empty)msg='فاضل '+empty+' مربع';
    else if(conf.some(Boolean))msg='فيه تكرار أو قفص مش مظبوط';
    else msg='تمام لحد دلوقتي';
    paint();return true;
  };
  const newPuzzle=()=>{build();paint();return true};

  cv.addEventListener('pointerdown',e=>{
    const rc=cv.getBoundingClientRect();
    const x=(e.clientX-rc.left)*(W/rc.width),y=(e.clientY-rc.top)*(H/rc.height);
    tap(Math.floor((y-PAD)/CELL),Math.floor((x-PAD)/CELL));
  });
  $('#kkN').onclick=()=>newPuzzle();
  $('#kkX').onclick=()=>clearAll();
  $('#kkK').onclick=()=>check();

  el.__kk={
    st:()=>({N,GRID:GRID.slice(),CLUE:CLUE.slice(),CAGE:CAGE.slice(),CAGES:CAGES.map(c=>({cells:c.cells.slice(),op:c.op,t:c.t})),SOL:SOL.slice(),conf:conf.slice(),solved,msg,phase,gen}),
    tap:(r,c)=>tap(r,c),
    cell:(r,c)=>GRID[r*N+c],
    newG:()=>newPuzzle(),
    clear:()=>clearAll(),
    check:()=>check(),
    solve:()=>{for(let i=0;i<NN;i++)if(!CLUE[i])GRID[i]=SOL[i];paint();if(isWin()){solved++;store.set('kkSolved',solved);phase='end';msg='حل صحيح!';paint()}return phase},
    dup:()=>{for(let r=0;r<N;r++)for(let c=0;c<N;c++){const i=r*N+c;if(CLUE[i])continue;for(let k=0;k<N;k++){const j=r*N+k;if(j!==i&&!CLUE[j]){GRID[i]=3;GRID[j]=3;paint();return conf[i]&&conf[j]}}}return false},
    valid:()=>GRID.every(v=>v)&&!findConf().some(Boolean)
  };

  build();paint();
});
