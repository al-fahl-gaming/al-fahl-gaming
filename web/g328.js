/* ===== لغز الحلقة ===== */
add('loopline','الحلقة المغلقة','🔵','ألعاب ذكاء','ارسم خط واحد مقفول بيمشي على الخطوط بين النقط. الرقم في المربع بيقول كام ضلع من أضلاعه الأربعة داخل في الخط. الخط مينفعش يتفرّع ولا يتقاطع، ولازم يرجع لنقطة البداية ويكوّن حلقة واحدة. دوس على أي ضلع يوصّله أو يشيله',el=>{
  const N=5,PAD=16,CELL=60,W=PAD*2+CELL*N,H=PAD*2+CELL*N;
  let HED=[],VED=[],NUM=[],CLUE=[],SOLH=[],SOLV=[],solved=0,msg='',phase='play',gen=0,conf=[];
  solved=store.get('slSolved',0)||0;

  const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=a[i];a[i]=a[j];a[j]=t}return a};
  const nbrs4=i=>{const r=(i/N)|0,c=i%N,o=[];if(r>0)o.push(i-N);if(r<N-1)o.push(i+N);if(c>0)o.push(i-1);if(c<N-1)o.push(i+1);return o};

  const D=N+1,DN=D*D;
  const dnbrs=i=>{const r=(i/D)|0,c=i%D,o=[];if(r>0)o.push(i-D);if(r<D-1)o.push(i+D);if(c>0)o.push(i-1);if(c<D-1)o.push(i+1);return o};
  const walkCycle=()=>{
    for(let attempt=0;attempt<160;attempt++){
      const start=Math.floor(Math.random()*DN);
      const path=[start],inPath=new Set([start]);
      let cur=start,nodes=0;
      const dfs=()=>{
        if(nodes++>20000)return false;
        const nb=dnbrs(cur);
        if(path.length>=12&&nb.indexOf(start)>=0)return true;
        for(const j of shuffle(nb.filter(x=>!inPath.has(x)))){
          path.push(j);inPath.add(j);
          const prev=cur;cur=j;
          if(dfs())return true;
          cur=prev;path.pop();inPath.delete(j);
        }
        return false;
      };
      if(dfs())return path;
    }
    return null;
  };

  const build=()=>{
    const path=walkCycle();
    if(!path)return false;
    SOLH=[];for(let r=0;r<=N;r++)SOLH.push(new Array(N).fill(false));
    SOLV=[];for(let r=0;r<N;r++)SOLV.push(new Array(N+1).fill(false));
    for(let k=0;k<path.length;k++){
      const a=path[k],b=path[(k+1)%path.length];
      const ar=(a/D)|0,ac=a%D,br=(b/D)|0,bc=b%D;
      if(ar===br)SOLH[ar][Math.min(ac,bc)]=true;
      else SOLV[Math.min(ar,br)][ac]=true;
    }
    NUM=[];
    for(let r=0;r<N;r++){
      const row=[];
      for(let c=0;c<N;c++){
        let n=0;
        if(SOLH[r][c])n++;
        if(SOLH[r+1][c])n++;
        if(SOLV[r][c])n++;
        if(SOLV[r][c+1])n++;
        row.push(n);
      }
      NUM.push(row);
    }
    CLUE=[];
    for(let r=0;r<N;r++){CLUE.push(new Array(N).fill(false))}
    const cells=shuffle([...Array(N*N).keys()]);
    let shown=0;
    for(const i of cells){
      if(Math.random()<0.62){CLUE[(i/N)|0][i%N]=true;shown++}
    }
    if(shown<8){
      for(const i of cells){if(!CLUE[(i/N)|0][i%N]){CLUE[(i/N)|0][i%N]=true;shown++;if(shown>=8)break}}
    }
    HED=[];for(let r=0;r<=N;r++)HED.push(new Array(N).fill(false));
    VED=[];for(let r=0;r<N;r++)VED.push(new Array(N+1).fill(false));
    conf=[];
    for(let r=0;r<N;r++)conf.push(new Array(N).fill(false));
    phase='play';gen++;
    msg='ارسم خط واحد مقفول يحقق كل الأرقام';
    return true;
  };

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
      <span style="white-space:nowrap">لغز <b class="gold" id="slG" style="font-size:18px">1</b></span>
      <span style="white-space:nowrap">حلّيت <b id="slS" style="font-size:18px">0</b></span>
      <span style="white-space:nowrap">خطوط <b id="slL" style="font-size:18px">0</b></span></div>
    <div style="display:flex;justify-content:center;margin-top:8px"><canvas id="slCv" width="${W}" height="${H}" style="width:100%;max-width:${W}px;height:auto;display:block;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:manipulation"></canvas></div>
    <div class="panel" style="text-align:center;font-size:14px;margin-top:8px;min-height:22px" id="slM">—</div>
    <div class="row" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;max-width:332px;margin:8px auto 0">
      <button class="btn alt" id="slN" style="font-size:14px;padding:11px">لغز جديد</button>
      <button class="btn alt" id="slX" style="font-size:14px;padding:11px">امسح</button>
      <button class="btn alt" id="slK" style="font-size:14px;padding:11px">تحقق</button></div>`;
  const cv=$('#slCv'),c2=cv.getContext('2d');
  const rrect=(x,y,w,h,r)=>{c2.beginPath();c2.moveTo(x+r,y);c2.arcTo(x+w,y,x+w,y+h,r);c2.arcTo(x+w,y+h,x,y+h,r);c2.arcTo(x,y+h,x,y,r);c2.arcTo(x,y,x+w,y,r);c2.closePath()};
  const dotXY=(r,c)=>({x:PAD+c*CELL,y:PAD+r*CELL});

  const analyse=()=>{
    const deg=[];
    for(let r=0;r<=N;r++)deg.push(new Array(N+1).fill(0));
    let edges=0;
    for(let r=0;r<=N;r++)for(let c=0;c<N;c++)if(HED[r][c]){deg[r][c]++;deg[r][c+1]++;edges++}
    for(let r=0;r<N;r++)for(let c=0;c<=N;c++)if(VED[r][c]){deg[r][c]++;deg[r+1][c]++;edges++}
    let branch=false,dead=false,active=0;
    for(let r=0;r<=N;r++)for(let c=0;c<=N;c++){const d=deg[r][c];if(d){active++;if(d>2)branch=true;if(d===1)dead=true}}
    let oneComp=true;
    if(!branch&&!dead&&edges){
      const seen=new Set();let start=null;
      for(let r=0;r<=N&&!start;r++)for(let c=0;c<=N;c++)if(deg[r][c]){start=[r,c];break}
      const st=[start];seen.add(start[0]+','+start[1]);
      while(st.length){
        const cur=st.pop(),r=cur[0],c=cur[1];
        if(c<N&&HED[r][c]){const k=r+','+(c+1);if(!seen.has(k)){seen.add(k);st.push([r,c+1])}}
        if(c>0&&HED[r][c-1]){const k=r+','+(c-1);if(!seen.has(k)){seen.add(k);st.push([r,c-1])}}
        if(r<N&&VED[r][c]){const k=(r+1)+','+c;if(!seen.has(k)){seen.add(k);st.push([r+1,c])}}
        if(r>0&&VED[r-1][c]){const k=(r-1)+','+c;if(!seen.has(k)){seen.add(k);st.push([r-1,c])}}
      }
      if(seen.size!==active)oneComp=false;
    }
    const numConf=[];
    for(let r=0;r<N;r++){numConf.push(new Array(N).fill(false))}
    let numsOK=true,wrong=0;
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){
      if(!CLUE[r][c])continue;
      let n=0;
      if(HED[r][c])n++;if(HED[r+1][c])n++;if(VED[r][c])n++;if(VED[r][c+1])n++;
      if(n!==NUM[r][c]){numsOK=false;wrong++}
      if(n>NUM[r][c])numConf[r][c]=true;
    }
    return {deg,edges,active,branch,dead,oneComp,numsOK,wrong,numConf,closed:!branch&&!dead&&oneComp&&edges>0};
  };

  const paint=()=>{
    const a=analyse();
    conf=a.numConf;
    c2.clearRect(0,0,W,H);
    const bg=c2.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#101a3a');bg.addColorStop(1,'#070a18');
    c2.fillStyle=bg;rrect(0,0,W,H,18);c2.fill();
    c2.strokeStyle='rgba(255,255,255,.07)';c2.lineWidth=2;
    for(let r=0;r<=N;r++){const p1=dotXY(r,0),p2=dotXY(r,N);c2.beginPath();c2.moveTo(p1.x,p1.y);c2.lineTo(p2.x,p2.y);c2.stroke()}
    for(let c=0;c<=N;c++){const p1=dotXY(0,c),p2=dotXY(N,c);c2.beginPath();c2.moveTo(p1.x,p1.y);c2.lineTo(p2.x,p2.y);c2.stroke()}
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){
      if(!CLUE[r][c])continue;
      const p=dotXY(r,c);
      c2.fillStyle=conf[r][c]?'rgba(255,23,68,.30)':'rgba(255,255,255,.06)';
      rrect(p.x+8,p.y+8,CELL-16,CELL-16,8);c2.fill();
      c2.fillStyle=conf[r][c]?'#fff':'#ffd54a';
      c2.textAlign='center';c2.textBaseline='middle';c2.direction='ltr';
      c2.font='bold 20px system-ui,sans-serif';
      c2.fillText(String(NUM[r][c]),p.x+CELL/2,p.y+CELL/2);
    }
    c2.strokeStyle='#6ee7ff';c2.lineWidth=7;c2.lineCap='round';
    for(let r=0;r<=N;r++)for(let c=0;c<N;c++)if(HED[r][c]){const p=dotXY(r,c);c2.beginPath();c2.moveTo(p.x+4,p.y);c2.lineTo(p.x+CELL-4,p.y);c2.stroke()}
    for(let r=0;r<N;r++)for(let c=0;c<=N;c++)if(VED[r][c]){const p=dotXY(r,c);c2.beginPath();c2.moveTo(p.x,p.y+4);c2.lineTo(p.x,p.y+CELL-4);c2.stroke()}
    c2.fillStyle='#dfe8ff';
    for(let r=0;r<=N;r++)for(let c=0;c<=N;c++){
      const p=dotXY(r,c);
      c2.beginPath();c2.arc(p.x,p.y,a.deg[r][c]?5:3.6,0,Math.PI*2);c2.fill();
    }
    $('#slG').textContent=gen;
    $('#slS').textContent=solved;
    $('#slL').textContent=a.edges;
    if(phase==='end'){
      $('#slM').innerHTML='حلقة صح! 🎉<br><button class="btn" id="slAgain" style="margin-top:10px;font-size:16px;padding:12px 22px">لغز جديد</button>';
      const b=$('#slAgain');if(b)b.onclick=()=>newPuzzle();
    }else $('#slM').textContent=msg;
  };

  const toggle=(r,c,dir)=>{
    if(phase!=='play')return false;
    if(dir==='h'){
      if(r<0||r>N||c<0||c>=N)return false;
      HED[r][c]=!HED[r][c];
    }else{
      if(r<0||r>=N||c<0||c>N)return false;
      VED[r][c]=!VED[r][c];
    }
    msg='';
    const a=analyse();
    if(a.closed&&a.numsOK){
      solved++;store.set('slSolved',solved);phase='end';msg='حلقة صح!';
    }else if(a.branch)msg='الخط اتفرّع — كل نقطة لازم ضلعين بس';
    else if(a.dead||a.oneComp)msg='';
    else if(!a.oneComp&&a.edges)msg='فيه أكتر من خط — لازم حلقة واحدة';
    paint();return true;
  };

  const clearAll=()=>{
    if(phase!=='play')return false;
    for(let r=0;r<=N;r++)for(let c=0;c<N;c++)HED[r][c]=false;
    for(let r=0;r<N;r++)for(let c=0;c<=N;c++)VED[r][c]=false;
    msg='مسحت الخطوط';paint();return true;
  };
  const check=()=>{
    if(phase!=='play')return false;
    const a=analyse();
    const left=a.wrong;
    if(!a.edges)msg='لسه مرسمتش حاجة';
    else if(a.branch)msg='فيه نقطة متفرّعة (٣ خطوط)';
    else if(a.dead)msg='فيه نقطة طرفها ضلع واحد — لازم ضلعين';
    else if(!a.oneComp)msg='الخط مقطوع — لازم حلقة واحدة مقفولة';
    else if(left)msg='فاضل '+left+' رقم مش مظبوط';
    else msg='تمام لحد دلوقتي';
    paint();return true;
  };
  const newPuzzle=()=>{if(!build()){msg='جرّب تاني';paint();return false}paint();return true};

  cv.addEventListener('pointerdown',e=>{
    const rc=cv.getBoundingClientRect();
    const x=(e.clientX-rc.left)*(W/rc.width),y=(e.clientY-rc.top)*(H/rc.height);
    const fx=(x-PAD)/CELL,fy=(y-PAD)/CELL;
    const rx=Math.round(fx),ry=Math.round(fy);
    const dx=Math.abs(fx-rx),dy=Math.abs(fy-ry);
    if(dy<=dx&&dy<0.3){
      const r=ry,c=Math.floor(fx);
      if(c>=0&&c<N)toggle(r,c,'h');
    }else if(dx<0.3){
      const c=rx,r=Math.floor(fy);
      if(r>=0&&r<N)toggle(r,c,'v');
    }
  });
  $('#slN').onclick=()=>newPuzzle();
  $('#slX').onclick=()=>clearAll();
  $('#slK').onclick=()=>check();

  el.__sl={
    st:()=>({HED:HED.map(a=>a.slice()),VED:VED.map(a=>a.slice()),NUM:NUM.map(a=>a.slice()),CLUE:CLUE.map(a=>a.slice()),SOLH:SOLH.map(a=>a.slice()),SOLV:SOLV.map(a=>a.slice()),solved,msg,phase,gen,an:analyse()}),
    edge:(r,c,dir)=>toggle(r,c,dir),
    tapXY:(x,y)=>{
      const fx=(x-PAD)/CELL,fy=(y-PAD)/CELL,rx=Math.round(fx),ry=Math.round(fy),dx=Math.abs(fx-rx),dy=Math.abs(fy-ry);
      if(dy<=dx&&dy<0.3){const c=Math.floor(fx);if(c>=0&&c<N)return toggle(ry,c,'h')}
      if(dx<0.3){const r=Math.floor(fy);if(r>=0&&r<N)return toggle(r,rx,'v')}
      return false;
    },
    newG:()=>newPuzzle(),
    clear:()=>clearAll(),
    check:()=>check(),
    solve:()=>{
      for(let r=0;r<=N;r++)for(let c=0;c<N;c++)HED[r][c]=SOLH[r][c];
      for(let r=0;r<N;r++)for(let c=0;c<=N;c++)VED[r][c]=SOLV[r][c];
      const a=analyse();
      if(a.closed&&a.numsOK){solved++;store.set('slSolved',solved);phase='end';msg='حلقة صح!'}
      paint();return phase;
    },
    an:()=>analyse()
  };

  build();paint();
});
