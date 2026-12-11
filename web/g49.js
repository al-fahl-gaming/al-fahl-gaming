/* ===== هيكس ===== */
add('hex','هيكس','⬡','ألعاب ذكاء','وصّل فوقك بالتحت قبل ما البوت يوصل شماله بيمينه — 3 مقاسات، تراجع، وبوت أذكى',el=>{
  const ok=alive();
  const NB=[[0,1],[0,-1],[1,0],[-1,0],[-1,1],[1,-1]];
  const RT=Math.sqrt(3);
  let N=store.get('hxN',7);if(![7,9,11].includes(N))N=7;
  let lvl=store.get('hxlvl','hard');if(lvl!=='easy'&&lvl!=='hard')lvl='hard';
  let SZ=22,W=0,H=0,gen=0;
  const start=()=>{
    gen++;const my=gen;
    SZ=N===7?22:N===9?18:14;
    W=Math.ceil(SZ*RT*(N+N/2))+30;H=Math.ceil(SZ*1.5*N)+SZ+10;
    const b=Array.from({length:N},()=>Array(N).fill(0));
    let turn=1,over=0,busy=false,hist=[],last=null,winPath=null;
    el.innerHTML=
      '<div id="hxres"></div>'+
      '<div class="row" dir="ltr" style="justify-content:center;gap:6px;margin-bottom:6px">'+[7,9,11].map(n=>'<button class="tab '+(N===n?'on':'')+'" data-n="'+n+'">'+n+'×'+n+'</button>').join('')+'</div>'+
      '<div class="row" style="justify-content:space-between;padding:0 4px;font-size:12.5px;margin-bottom:6px">'+
        '<span class="muted">نقلات <b class="gold" id="hxmv">0</b></span>'+
        '<span class="row" style="gap:6px"><button class="tab '+(lvl==='easy'?'on':'')+'" id="hxle" style="font-size:12px">سهل</button><button class="tab '+(lvl==='hard'?'on':'')+'" id="hxlh" style="font-size:12px">صعب</button></span>'+
      '</div>'+
      '<div style="text-align:center"><canvas id="cv" width="'+W+'" height="'+H+'" style="width:100%;max-width:'+Math.min(340,W)+'px;border-radius:14px;background:#101a3a"></canvas></div>'+
      '<div class="muted" id="hxst" style="text-align:center;font-size:13px;margin-top:6px;min-height:18px"></div>'+
      '<div class="row" style="gap:7px;margin-top:8px">'+
        '<button class="btn sm alt" id="hxu" style="flex:1 1 0;white-space:nowrap;font-size:12.5px;margin:0">تراجع</button>'+
        '<button class="btn sm alt" id="hxn" style="flex:1 1 0;white-space:nowrap;font-size:12.5px;margin:0">من الأول</button>'+
      '</div>';
    const cv=el.querySelector('#cv'),g=cv.getContext('2d');
    const pos=(r,c)=>[15+SZ*RT*(c+r/2)+SZ*RT/2,SZ+SZ*1.5*r+4];
    const stones=()=>{let n=0;for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(b[r][c])n++;return n};
    const distOf=p=>{
      const INF=1e9,D=Array.from({length:N},()=>Array(N).fill(INF));
      let cur=[],nxt=[],k=0;
      for(let i=0;i<N;i++){
        const r=p===1?0:i,c=p===1?i:0;
        if(b[r][c]===3-p)continue;
        const w=b[r][c]===p?0:1;
        if(w<D[r][c]){D[r][c]=w;(w===0?cur:nxt).push([r,c])}
      }
      while(cur.length||nxt.length){
        if(!cur.length){cur=nxt;nxt=[];k++}
        const [r,c]=cur.pop();
        if(D[r][c]!==k)continue;
        for(const [dr,dc] of NB){
          const a=r+dr,d=c+dc;
          if(a<0||d<0||a>=N||d>=N)continue;
          if(b[a][d]===3-p)continue;
          const nd=k+(b[a][d]===p?0:1);
          if(nd<D[a][d]){D[a][d]=nd;(nd===k?cur:nxt).push([a,d])}
        }
      }
      let m=INF;
      for(let i=0;i<N;i++){const r=p===1?N-1:i,c=p===1?i:N-1;if(D[r][c]<m)m=D[r][c]}
      return m;
    };
    const findPath=p=>{
      const seeds=[];
      for(let i=0;i<N;i++){const r=p===1?0:i,c=p===1?i:0;if(b[r][c]===p)seeds.push([r,c])}
      if(!seeds.length)return null;
      const seen=new Set(),par={},q=seeds.slice();
      seeds.forEach(([r,c])=>seen.add(r*N+c));
      let head=0,endC=null;
      while(head<q.length){
        const [r,c]=q[head++];
        if(p===1?r===N-1:c===N-1){endC=[r,c];break}
        for(const [dr,dc] of NB){
          const a=r+dr,d=c+dc;
          if(a<0||d<0||a>=N||d>=N)continue;
          if(b[a][d]!==p||seen.has(a*N+d))continue;
          seen.add(a*N+d);par[a*N+d]=r*N+c;q.push([a,d]);
        }
      }
      if(!endC)return null;
      const path=[];let cur=endC,guard=0;
      while(cur&&guard++<N*N){
        path.push(cur);
        const key=cur[0]*N+cur[1];
        if(par[key]===undefined)break;
        const pv=par[key];cur=[Math.floor(pv/N),pv%N];
      }
      return path.reverse();
    };
    const won=p=>{
      if(p===1){for(let c=0;c<N;c++)if(b[0][c]===1&&findPath(1))return true;return false}
      for(let r=0;r<N;r++)if(b[r][0]===2&&findPath(2))return true;
      return false;
    };
    const aiPick=()=>{
      const empties=[];
      for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(!b[r][c])empties.push([r,c]);
      if(!empties.length)return null;
      for(const [r,c] of empties){b[r][c]=2;const d=distOf(2);b[r][c]=0;if(d===0)return [r,c]}
      const scored=empties.map(([r,c])=>{
        b[r][c]=2;const ai=distOf(2),op=distOf(1);b[r][c]=0;
        const rnd=lvl==='easy'?Math.random()*3.2:Math.random()*0.3;
        return {r,c,ai,op,s:-ai+0.95*op+rnd};
      }).sort((x,y)=>y.s-x.s);
      if(lvl==='easy')return [scored[0].r,scored[0].c];
      let best=scored[0],bestV=-1e9;
      for(const cand of scored.slice(0,5)){
        b[cand.r][cand.c]=2;
        let rep=null,repV=1e9;
        for(const [r,c] of empties){
          if(b[r][c])continue;
          b[r][c]=1;const d=distOf(1);b[r][c]=0;
          if(d<repV){repV=d;rep=[r,c]}
        }
        if(rep)b[rep[0]][rep[1]]=1;
        const v=-distOf(2)+0.95*distOf(1);
        if(rep)b[rep[0]][rep[1]]=0;
        b[cand.r][cand.c]=0;
        if(v>bestV){bestV=v;best=cand}
      }
      return [best.r,best.c];
    };
    const hexPath=(x,y,rad)=>{g.beginPath();for(let k=0;k<6;k++){const a=Math.PI/180*(60*k-30),px=x+(rad-1)*Math.cos(a),py=y+(rad-1)*Math.sin(a);k?g.lineTo(px,py):g.moveTo(px,py)}g.closePath()};
    const draw=()=>{
      g.clearRect(0,0,W,H);
      g.fillStyle='#42a5f5';g.globalAlpha=.55;g.fillRect(12,0,W-24,5);g.fillRect(12,H-5,W-24,5);
      g.fillStyle='#ef5350';g.fillRect(0,6,5,H-12);g.fillRect(W-5,6,5,H-12);g.globalAlpha=1;
      for(let r=0;r<N;r++)for(let c=0;c<N;c++){
        const [x,y]=pos(r,c);
        hexPath(x,y,SZ);
        if(b[r][c]===1){const gr=g.createRadialGradient(x-SZ*.3,y-SZ*.35,1,x,y,SZ);gr.addColorStop(0,'#90caf9');gr.addColorStop(1,'#1e88e5');g.fillStyle=gr}
        else if(b[r][c]===2){const gr=g.createRadialGradient(x-SZ*.3,y-SZ*.35,1,x,y,SZ);gr.addColorStop(0,'#ff8a80');gr.addColorStop(1,'#d32f2f');g.fillStyle=gr}
        else g.fillStyle='#1b2a52';
        g.fill();
        g.strokeStyle=b[r][c]?'#ffffff55':'#ffffff1f';g.lineWidth=1.4;g.stroke();
      }
      if(winPath&&winPath.length>1){
        g.beginPath();
        winPath.forEach(([r,c],i)=>{const [x,y]=pos(r,c);i?g.lineTo(x,y):g.moveTo(x,y)});
        g.strokeStyle='#ffd54a';g.lineWidth=Math.max(3,SZ*.28);g.lineCap='round';g.lineJoin='round';
        g.shadowColor='#ffd54a';g.shadowBlur=12;g.stroke();g.shadowBlur=0;
      }
      if(last){
        const [x,y]=pos(last.r,last.c);
        g.beginPath();g.arc(x,y,SZ*.36,0,7);g.strokeStyle='#ffd54a';g.lineWidth=2.4;g.stroke();
      }
      const st=el.querySelector('#hxst');
      if(st)st.textContent=over?(over===1?'كسبت — وصّلت فوقك بالتحت':'البوت وصّل شماله بيمينه'):(turn===2?'البوت بيفكر…':'دورك: دوس على أي خانة فاضية');
      const mv=el.querySelector('#hxmv');if(mv)mv.textContent=String(hist.filter(m=>m.p===1).length);
    };
    const result=()=>{
      const box=el.querySelector('#hxres');
      if(!box)return;
      box.innerHTML=over?('<div id="hxwin" class="panel pop" style="text-align:center;padding:12px 10px;margin-bottom:8px;border:1px solid rgba(255,213,74,.35)">'+
        '<div class="big '+(over===1?'good':'bad')+'">'+(over===1?'كسبت':'البوت كسب')+'</div>'+
        '<div class="muted" style="font-size:12.5px;margin-top:3px">نقلاتك <b class="gold">'+hist.filter(m=>m.p===1).length+'</b> · مقاس <b class="gold">'+N+'×'+N+'</b></div>'+
        '<button class="btn sm" id="hxagain" style="margin-top:9px">العب تاني</button>'+
      '</div>'):'';
      const a=el.querySelector('#hxagain');if(a)a.onclick=()=>start();
    };
    const place=(r,c,p)=>{
      b[r][c]=p;hist.push({r,c,p});last={r,c};
      try{beep(p===1?520:360,.04)}catch(e){}
      if(won(p)){over=p;winPath=findPath(p)}
      draw();result();
    };
    const botTurn=()=>{
      if(!ok()||over||turn!==2)return;
      const mv=aiPick();
      if(!mv){busy=false;turn=1;draw();return}
      place(mv[0],mv[1],2);
      busy=false;turn=1;draw();
    };
    const click=(r,c)=>{
      if(over||busy||turn!==1)return false;
      if(r<0||c<0||r>=N||c>=N||b[r][c])return false;
      place(r,c,1);
      if(over)return true;
      turn=2;busy=true;draw();
      later(420,botTurn);
      return true;
    };
    const undo=()=>{
      if(busy||!hist.length)return false;
      let got=false;
      while(hist.length){const m=hist.pop();b[m.r][m.c]=0;if(m.p===1){got=true;break}}
      over=0;winPath=null;turn=1;busy=false;
      last=hist.length?hist[hist.length-1]:null;
      draw();result();
      return got;
    };
    cv.addEventListener('click',e=>{
      const rc=cv.getBoundingClientRect();
      const x=(e.clientX-rc.left)*W/rc.width,y=(e.clientY-rc.top)*H/rc.height;
      let bd=SZ*1.15,bc=null;
      for(let r=0;r<N;r++)for(let c=0;c<N;c++){const [px,py]=pos(r,c);const d=Math.hypot(px-x,py-y);if(d<bd){bd=d;bc=[r,c]}}
      if(bc)click(bc[0],bc[1]);
    });
    el.querySelectorAll('.tab[data-n]').forEach(t=>t.onclick=()=>{
      const n=+t.dataset.n;if(n===N)return;store.set('hxN',n);N=n;start();
    });
    const le=el.querySelector('#hxle'),lh=el.querySelector('#hxlh');
    if(le)le.onclick=()=>{lvl='easy';store.set('hxlvl',lvl);start()};
    if(lh)lh.onclick=()=>{lvl='hard';store.set('hxlvl',lvl);start()};
    const un=el.querySelector('#hxu');if(un)un.onclick=()=>undo();
    const nw=el.querySelector('#hxn');if(nw)nw.onclick=()=>start();
    window.__hx={
      state:()=>({N,lvl,turn,over,busy,moves:hist.filter(m=>m.p===1).length,stones:stones(),last,winLen:winPath?winPath.length:0,my:gen}),
      size:()=>({W,H,SZ}),
      pos:(r,c)=>pos(r,c),
      click:(r,c)=>click(r,c),
      undo,reset:()=>start(),
      setSize:n=>{N=n;store.set('hxN',n);start();return N},
      setLevel:l=>{lvl=l;store.set('hxlvl',l);start();return lvl},
      aiPick:()=>aiPick(),
      place:(r,c,p)=>{b[r][c]=p;draw();return true},
      setBoard:a=>{for(let r=0;r<N;r++)for(let c=0;c<N;c++)b[r][c]=a[r][c]||0;last=null;winPath=null;over=0;draw();return true},
      dist:p=>distOf(p),
      path:p=>findPath(p),
      isWon:p=>won(p),
      finish:p=>{over=p;winPath=findPath(p);draw();result();return over}
    };
    draw();result();
  };
  start();
});
