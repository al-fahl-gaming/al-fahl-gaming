/* ===== كهربا البيت ===== */
add('housewires','كهربا البيت','⚡','ألعاب ذكاء','لفّ قطع السلك عشان الكهربا توصل من البطارية للمبة. دوس على أي قطعة تلفّها ٩٠ درجة، ولما النور يوصل تكمّل للمرحلة اللي بعدها',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const SIZES=[4,4,5,5,6,6];
  const BITS=[1,2,4,8],OPP=[4,8,1,2],DR=[-1,0,1,0],DC=[0,1,0,-1];
  const rotMask=(m,r)=>{for(let k=0;k<r;k++)m=((m<<1)|(m>>3))&15;return m};

  let level=0,size=0,base=[],rot=[],pow=[],moves=0,done=false,timer=0;
  let totalMoves=0,totalElapsed=0,best0=store.get('hwbest',0)||0,bestT=best0,frozen=false,finished=false,stopW=null;

  const compute=()=>{
    const n=size,eff=base.map((m,i)=>rotMask(m,rot[i]));
    const seen=new Array(n*n).fill(false),q=[0];seen[0]=true;
    while(q.length){
      const c=q.shift(),r=(c/n)|0,cc=c%n;
      for(let d=0;d<4;d++){
        if(!(eff[c]&BITS[d]))continue;
        const nr=r+DR[d],nc=cc+DC[d];
        if(nr<0||nc<0||nr>=n||nc>=n)continue;
        const ni=nr*n+nc;
        if(seen[ni])continue;
        if(eff[ni]&OPP[d]){seen[ni]=true;q.push(ni)}
      }
    }
    pow=seen;
    return seen[n*n-1];
  };

  const gen=n=>{
    const b=new Array(n*n).fill(0),vis=new Array(n*n).fill(false),st=[0];
    vis[0]=true;
    while(st.length){
      const c=st[st.length-1],r=(c/n)|0,cc=c%n,opts=[];
      for(let d=0;d<4;d++){
        const nr=r+DR[d],nc=cc+DC[d];
        if(nr<0||nc<0||nr>=n||nc>=n)continue;
        const ni=nr*n+nc;
        if(!vis[ni])opts.push([d,ni]);
      }
      if(!opts.length){st.pop();continue}
      const pick=opts[(Math.random()*opts.length)|0],d=pick[0],ni=pick[1];
      b[c]|=BITS[d];b[ni]|=OPP[d];vis[ni]=true;st.push(ni);
    }
    b[0]|=8;b[n*n-1]|=2;
    return b;
  };

  const scramble=()=>{
    for(let t=0;t<80;t++){
      rot=base.map(()=>Math.random()<0.4?0:1+((Math.random()*3)|0));
      if(!compute())return;
    }
    rot=base.map(()=>0);rot[0]=1;compute();
  };

  const svg=m=>{
    let l='';
    if(m&1)l+='<line x1="50" y1="50" x2="50" y2="0"/>';
    if(m&2)l+='<line x1="50" y1="50" x2="100" y2="50"/>';
    if(m&4)l+='<line x1="50" y1="50" x2="50" y2="100"/>';
    if(m&8)l+='<line x1="50" y1="50" x2="0" y2="50"/>';
    return `<svg viewBox="0 0 100 100" style="width:100%;height:100%;display:block"><g stroke="#8b7fc4" stroke-width="10" stroke-linecap="round" fill="none" style="transition:transform .16s ease-out">${l}<circle cx="50" cy="50" r="8" stroke-width="9"/></g></svg>`;
  };

  const paint=()=>{
    $('#hwL').textContent=ar(level+1)+'/'+ar(SIZES.length);
    $('#hwM').textContent=ar(moves);
    const te=$('#hwT');if(te)te.textContent=ar(totalElapsed);
    const tiles=$$('.hwt',el);
    tiles.forEach((t,i)=>{
      const g=t.querySelector('g');
      g.setAttribute('transform','rotate('+(rot[i]*90)+' 50 50)');
      g.setAttribute('stroke',pow[i]?'#6dffb0':'#8b7fc4');
      t.style.background=pow[i]?'rgba(109,255,176,.15)':'rgba(255,255,255,.05)';
      t.style.boxShadow=pow[i]?'inset 0 0 0 1px rgba(109,255,176,.35)':'none';
    });
  };

  const finish=()=>{
    done=true;totalMoves+=moves;beep(880,.12,'sine',.12);confetti();
    $('#hwS').textContent='وصل النور';
    timer=setTimeout(()=>{
      level++;
      if(level>=SIZES.length){over();return}
      build();
    },560);
  };

  const over=()=>{
    finished=true;try{stopW&&stopW()}catch(e){}
    if(!best0||totalElapsed<best0){bestT=totalElapsed;store.set('hwbest',bestT)}
    const rec=(!best0||totalElapsed<best0)?'🏆 أسرع وقت':('لسه مش أسرع من '+best0+' ثانية');
    el.innerHTML=`<div style="display:flex;flex-direction:column;justify-content:center;min-height:56vh">
      <div class="panel" id="hwEnd" style="padding:16px;text-align:center;margin:0 auto;max-width:400px">
        <div style="font-size:19px;font-weight:800">نوّرت البيت كله</div>
        <div class="muted" style="font-size:13px;margin-top:6px">خلصت ${ar(SIZES.length)} مراحل و${ar(totalMoves)} لفّة</div>
        <div class="muted" style="font-size:13px;margin-top:2px">وقتك ${ar(totalElapsed)} ثانية · أسرع وقت ${ar(bestT)}</div>
        <div class="muted" style="font-size:13px;margin-top:2px">${rec}</div>
        <button class="btn" id="hwA" style="margin-top:12px;font-size:16px;padding:11px;max-width:220px">العب تاني</button>
        <button class="btn alt" id="hwS2" style="margin-top:8px;font-size:16px;padding:11px;max-width:220px">شارك نتيجتك</button>
      </div></div>`;
    $('#hwA').onclick=()=>start();
    const sb=$('#hwS2');
    if(sb)sb.onclick=()=>{try{shareResult('housewires','نوّرت البيت كله في '+totalElapsed+' ثانية و'+totalMoves+' لفّة في «كهربا البيت» ⚡')}catch(e){}};
  };

  const turn=i=>{
    if(done)return false;
    rot[i]=(rot[i]+1)%4;moves++;
    beep(430,.035,'square',.035);
    const win=compute();
    paint();
    if(win)finish();
    return true;
  };

  const build=()=>{
    clearTimeout(timer);
    size=SIZES[level];base=gen(size);moves=0;done=false;
    scramble();
    el.innerHTML=`<div style="display:flex;flex-direction:column;align-items:center;gap:9px;padding-top:2px">
      <div class="panel" style="display:flex;gap:14px;font-size:13px;padding:7px 12px;white-space:nowrap">
        <span>المرحلة <b class="gold" style="font-size:16px" id="hwL">١/${ar(SIZES.length)}</b></span>
        <span>لفّات <b style="font-size:16px" id="hwM">٠</b></span>
        <span>الوقت <b style="font-size:16px" id="hwT">٠</b></span></div>
      <div id="hwG" style="direction:ltr;display:grid;grid-template-columns:repeat(${size},1fr);gap:3px;width:min(88vw,330px);aspect-ratio:1;background:rgba(0,0,0,.28);padding:5px;border-radius:14px;box-sizing:border-box"></div>
      <div class="muted" style="font-size:12.5px;text-align:center;line-height:1.5"><b style="color:#6dffb0">الكهربا</b> جاية من فوق شمال · <b class="gold">الهدف</b> تحت يمين<br>دوس على القطعة تلفّها ٩٠ درجة</div>
      <div class="panel" id="hwS" style="font-size:13px;padding:8px;min-height:38px;display:flex;align-items:center;justify-content:center;width:min(88vw,330px);box-sizing:border-box">وصّل الكهربا للمبة</div></div>`;
    const g=$('#hwG');
    base.forEach((m,i)=>{
      const t=document.createElement('div');
      t.className='hwt';
      t.style.cssText='border-radius:9px;overflow:hidden;cursor:pointer;transition:background .15s';
      t.innerHTML=svg(m);
      t.onclick=()=>turn(i);
      g.appendChild(t);
    });
    paint();
  };

  const start=()=>{level=0;totalMoves=0;totalElapsed=0;finished=false;frozen=false;best0=bestT;
    try{stopW&&stopW()}catch(e){}
    stopW=every(1000,()=>{if(frozen||finished)return;totalElapsed++;paint()});
    build();return true};

  el.__hw={
    st:()=>({level,size,tiles:base.length,moves,rot:rot.slice(),powered:pow.filter(Boolean).length,solved:!!pow[pow.length-1],done,base:base.slice()}),
    rot:i=>turn(i),
    solve:()=>{if(done)return false;rot=base.map(()=>0);moves++;const w=compute();paint();if(w)finish();return w},
    reset:()=>start()
  };

  window.__hw={
    st:()=>({level,size,tiles:base.length,moves,totalMoves,totalElapsed,best:bestT,best0,finished,frozen,
      rot:rot.slice(),powered:pow.filter(Boolean).length,solved:!!pow[pow.length-1],done,
      hudTime:($('#hwT',el)?$('#hwT',el).textContent:''),
      cardText:(document.getElementById('hwEnd')?document.getElementById('hwEnd').textContent:''),
      hasShare:!!document.getElementById('hwS2')}),
    turn:i=>turn(i),
    solve:()=>{if(done)return false;rot=base.map(()=>0);moves++;const w=compute();paint();if(w)finish();return w},
    setElapsed:v=>{totalElapsed=v;paint();return totalElapsed},
    end:()=>{totalMoves+=moves;over();return true},
    reset:()=>start(),
    share:()=>{const b=document.getElementById('hwS2');if(!b)return false;b.click();return true},
    cardText:()=>{const c=document.getElementById('hwEnd');return c?c.textContent:''},
    freeze:()=>{frozen=true;try{stopW&&stopW()}catch(e){}}
  };
  start();
});
