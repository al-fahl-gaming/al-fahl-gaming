/* ===== أبراج ===== */
add('towers','أبراج','🏢','ألعاب ذكاء','لغز الأبراج: املأ الشبكة بأرقام من 1 لـ 5، من غير تكرار في أي صف أو عمود. الرقم اللي بره الشبكة بيقولك كام برج تشوفه من الناحية دي (البرج الطويل بيخفي اللي وراه). دوس على المربع يغيّر رقمه',el=>{
  const N=5,NN=N*N,PAD=30,CELL=54,W=PAD*2+CELL*N,H=PAD*2+CELL*N;
  let SOL=[],GRID=[],CLU=[],conf=[],solved=0,msg='',phase='play',gen=0;
  let t=0,paused=false,done=false,rec=false;
  let prevBest=+(store.get('twfast',0)||0),best=prevBest;

  const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t2=a[i];a[i]=a[j];a[j]=t2}return a};
  const vis=arr=>{let m=0,c=0;for(const v of arr){if(v>m){m=v;c++}}return c};
  const rowOf=(g,r)=>g.slice(r*N,r*N+N);
  const colOf=(g,c)=>{const o=[];for(let r=0;r<N;r++)o.push(g[r*N+c]);return o};

  const makeSol=()=>{
    const rows=shuffle([...Array(N).keys()]),cols=shuffle([...Array(N).keys()]),sym=shuffle([...Array(N).keys()].map(x=>x+1));
    const g=new Array(NN).fill(0);
    for(let r=0;r<N;r++)for(let c=0;c<N;c++)g[rows[r]*N+cols[c]]=sym[(r+c)%N];
    return g;
  };
  const cluesOf=g=>{
    const top=[],bottom=[],left=[],right=[];
    for(let c=0;c<N;c++){const col=colOf(g,c);top.push(vis(col));bottom.push(vis(col.slice().reverse()))}
    for(let r=0;r<N;r++){const row=rowOf(g,r);left.push(vis(row));right.push(vis(row.slice().reverse()))}
    return {top,bottom,left,right};
  };

  const verdict=()=>t<=120?'سريع جداً':(t<=300?'وقت معقول':'خد وقتك');
  const recLine=()=>rec?'أسرع حل ليك':(prevBest>0?'أسرع حل قبل كده: '+prevBest+' ثانية':'لسه مفيش وقت مسجل');
  const shareLine=()=>'لعبة أبراج: حلّيت لغز الأبراج في '+t.toFixed(1)+' ثانية في الفحل جيمنج';

  const build=()=>{
    SOL=makeSol();
    CLU=cluesOf(SOL);
    GRID=new Array(NN).fill(0);
    conf=new Array(NN).fill(false);
    phase='play';gen++;t=0;done=false;rec=false;
    prevBest=+(store.get('twfast',0)||0);best=prevBest;
    msg='املأ الشبكة — الأرقام من 1 لـ 5 من غير تكرار، والأرقام بره بتديك عدد الأبراج اللي تشوفها';
    hideCard();
    return true;
  };

  el.innerHTML=`<div id="twEnd" style="display:none"></div>
  <div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
      <span style="white-space:nowrap">الوقت <b class="gold" id="twT" style="font-size:18px">0.0</b></span>
      <span style="white-space:nowrap;font-size:12px">أسرع حل <b class="gold" id="twB" style="font-size:18px">—</b></span>
      <span style="white-space:nowrap">فاضي <b class="gold" id="twE" style="font-size:18px">0</b></span></div>
    <div style="display:flex;justify-content:center;margin-top:8px"><canvas id="twCv" width="${W}" height="${H}" style="width:100%;max-width:${W}px;height:auto;display:block;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:manipulation"></canvas></div>
    <div class="panel" style="text-align:center;font-size:14px;margin-top:8px;min-height:22px" id="twM">—</div>
    <div class="row" id="twBtns" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;max-width:332px;margin:8px auto 0">
      <button class="btn alt" id="twN" style="font-size:14px;padding:11px">لغز جديد</button>
      <button class="btn alt" id="twX" style="font-size:14px;padding:11px">امسح</button>
      <button class="btn alt" id="twK" style="font-size:14px;padding:11px">تحقق</button></div>`;
  const cv=$('#twCv',el),c2=cv.getContext('2d');
  const rrect=(x,y,w,h,r)=>{c2.beginPath();c2.moveTo(x+r,y);c2.arcTo(x+w,y,x+w,y+h,r);c2.arcTo(x+w,y+h,x,y+h,r);c2.arcTo(x,y+h,x,y,r);c2.arcTo(x,y,x+w,y,r);c2.closePath()};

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
    return f;
  };
  const clueOK=()=>{
    if(GRID.some(v=>!v))return false;
    if(findConf().some(Boolean))return false;
    const cur=cluesOf(GRID);
    return ['top','bottom','left','right'].every(k=>cur[k].every((v,i)=>v===CLU[k][i]));
  };

  const upd=()=>{
    const a=$('#twT',el);if(a)a.textContent=t.toFixed(1);
    const b=$('#twB',el);if(b)b.textContent=best>0?best.toFixed(1):'—';
    const e=$('#twE',el);if(e)e.textContent=GRID.filter(v=>!v).length;
  };

  const hideCard=()=>{
    const c=$('#twEnd',el);if(c){c.style.display='none';c.innerHTML=''}
    const m=$('#twM',el);if(m)m.style.display='';
    const bt=$('#twBtns',el);if(bt)bt.style.display='grid';
  };

  const showCard=()=>{
    const c=$('#twEnd',el);if(!c)return;
    c.innerHTML='<div class="panel" style="padding:14px;text-align:center;margin-bottom:10px">'+
      '<div class="big gold">حل صحيح</div>'+
      '<div class="big" style="margin-top:2px">'+verdict()+'</div>'+
      '<div class="big gold" style="margin-top:2px">حلّيته في '+t.toFixed(1)+' ثانية</div>'+
      '<div style="margin-top:4px;font-size:13px">حلّيت '+solved+' لغز من غير ما تقفل اللعبة</div>'+
      '<div style="margin-top:4px;font-size:13px">'+recLine()+'</div>'+
      '<div class="row" style="gap:8px;margin-top:10px">'+
        '<button class="btn" id="twAg" style="flex:1 1 0;white-space:nowrap;font-size:14px">لغز جديد</button>'+
        '<button class="btn alt" id="twSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
      '</div></div>';
    c.style.display='';
    const a=$('#twAg',el);if(a)a.onclick=()=>newPuzzle();
    const s=$('#twSh',el);if(s)s.onclick=()=>shareResult('towers',shareLine());
    const m=$('#twM',el);if(m)m.style.display='none';
    const bt=$('#twBtns',el);if(bt)bt.style.display='none';
    try{window.scrollTo(0,0)}catch(x){}
  };

  const finish=()=>{
    if(done)return;
    done=true;phase='end';solved++;msg='حل صحيح!';
    if(t>0&&(prevBest<=0||t<prevBest)){rec=true;best=Math.round(t*10)/10;try{store.set('twfast',best)}catch(e){}}
    else best=prevBest;
    upd();showCard();
  };

  const paint=()=>{
    conf=findConf();
    c2.clearRect(0,0,W,H);
    const bg=c2.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#1a2140');bg.addColorStop(1,'#0a0d1c');
    c2.fillStyle=bg;rrect(0,0,W,H,18);c2.fill();
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){
      const i=r*N+c,x=PAD+c*CELL,y=PAD+r*CELL;
      c2.fillStyle=conf[i]?'rgba(255,23,68,.32)':'rgba(255,255,255,.05)';
      rrect(x+2,y+2,CELL-4,CELL-4,8);c2.fill();
      c2.strokeStyle='rgba(255,255,255,.18)';c2.lineWidth=1;
      rrect(x+2,y+2,CELL-4,CELL-4,8);c2.stroke();
      const v=GRID[i];
      if(v){
        c2.fillStyle=conf[i]?'#fff':'#eaf0ff';
        c2.textAlign='center';c2.textBaseline='middle';c2.direction='ltr';
        c2.font='bold 24px system-ui,sans-serif';
        c2.fillText(String(v),x+CELL/2,y+CELL/2+1);
      }
    }
    c2.fillStyle='#ffd54a';c2.textAlign='center';c2.textBaseline='middle';c2.direction='ltr';
    c2.font='bold 15px system-ui,sans-serif';
    for(let c=0;c<N;c++){
      c2.fillText(String(CLU.top[c]),PAD+c*CELL+CELL/2,PAD-15);
      c2.fillText(String(CLU.bottom[c]),PAD+c*CELL+CELL/2,PAD+N*CELL+15);
    }
    for(let r=0;r<N;r++){
      c2.fillText(String(CLU.left[r]),PAD-15,PAD+r*CELL+CELL/2);
      c2.fillText(String(CLU.right[r]),PAD+N*CELL+15,PAD+r*CELL+CELL/2);
    }
    upd();
    const m=$('#twM',el);if(m&&phase!=='end')m.textContent=msg||'دوس على المربع يغيّر رقمه';
  };

  const tap=(r,c)=>{
    if(phase!=='play')return false;
    if(r<0||r>=N||c<0||c>=N)return false;
    const i=r*N+c;
    GRID[i]=GRID[i]>=N?0:GRID[i]+1;
    msg='';
    if(clueOK())finish();
    paint();return true;
  };
  const clearAll=()=>{if(phase!=='play')return false;GRID=new Array(NN).fill(0);msg='مسحت الشبكة';paint();return true};
  const check=()=>{
    if(phase!=='play')return false;
    const empty=GRID.filter(v=>!v).length;
    if(empty)msg='فاضل '+empty+' مربع';
    else if(conf.some(Boolean))msg='فيه تكرار في صف أو عمود';
    else if(!clueOK())msg='الأرقام بره الشبكة مش مطابقة — راجع الأبراج';
    else msg='تمام لحد دلوقتي';
    paint();return true;
  };
  const newPuzzle=()=>{build();paint();return true};

  cv.addEventListener('pointerdown',e=>{
    e.preventDefault();
    const rc=cv.getBoundingClientRect();
    const x=(e.clientX-rc.left)*(W/rc.width),y=(e.clientY-rc.top)*(H/rc.height);
    tap(Math.floor((y-PAD)/CELL),Math.floor((x-PAD)/CELL));
  });
  $('#twN',el).onclick=()=>newPuzzle();
  $('#twX',el).onclick=()=>clearAll();
  $('#twK',el).onclick=()=>check();

  window.__tw=()=>({
    st:()=>({GRID:GRID.slice(),SOL:SOL.slice(),CLU:JSON.parse(JSON.stringify(CLU)),conf:conf.slice(),solved,msg,phase,gen,t,best,prevBest,rec}),
    tap:(r,c)=>tap(r,c),
    cell:(r,c)=>GRID[r*N+c],
    newG:()=>newPuzzle(),
    clear:()=>clearAll(),
    check:()=>check(),
    solve:()=>{GRID=SOL.slice();paint();if(clueOK()){finish();paint()}return phase},
    cluesOf:g=>cluesOf(g),
    t:()=>t,best:()=>best,prevBest:()=>prevBest,rec:()=>rec,solved:()=>solved,phase:()=>phase,
    pause:v=>{paused=!!v},
    tick:n=>{const p=paused;paused=false;for(let i=0;i<(n||1);i++){if(phase!=='play')break;t+=0.1}paused=p;upd()},
    setT:v=>{t=v;upd()},
    verdict,recLine,shareLine,
    card:()=>{const c=$('#twEnd',el);return !!c&&c.style.display!=='none'},
    cardText:()=>{const c=$('#twEnd',el);return c?c.textContent:''},
    cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='twEnd',
    hasShare:()=>!!$('#twSh',el),
    share:()=>{const b=$('#twSh',el);if(b){b.click();return true}return false},
    again:()=>{const b=$('#twAg',el);if(b){b.click();return true}return false},
    newBtn:()=>$('#twN',el),
    btnsShown:()=>{const b=$('#twBtns',el);return !!b&&b.style.display!=='none'},
    msgShown:()=>{const m=$('#twM',el);return !!m&&m.style.display!=='none'},
    hud:()=>({t:$('#twT',el)?$('#twT',el).textContent:'',b:$('#twB',el)?$('#twB',el).textContent:'',e:$('#twE',el)?$('#twE',el).textContent:''}),
    cellPos:(r,c)=>{const b=cv.getBoundingClientRect();return{x:b.left+(PAD+(c+0.5)*CELL)/W*b.width,y:b.top+(PAD+(r+0.5)*CELL)/H*b.height}},
    canvas:()=>cv
  });

  every(100,()=>{if(phase!=='play'||paused)return;t+=0.1;upd()});
  build();paint();
});
