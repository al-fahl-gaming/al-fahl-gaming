/* ===== فيلومينو ===== */
add('fillomino','فيلومينو','🔹','ألعاب ذكاء','قسّم الشبكة لمجموعات متلاصقة، كل مجموعة كلها نفس الرقم، وعدد مربعاتها لازم يساوي الرقم ده. مجموعتين بنفس الحجم مش بينفع يلمسوا بعض. دوس على المربع تغيّر رقمه 1 → 2 → 3 → 4 → فاضي',el=>{
  const W=332,PAD=10;
  const LV=[5,5,6];
  const COL=['','255,213,74','127,224,168','120,180,255','255,138,180'];
  let lvl=0,N=5,SOL=[],CLUE=[],ST=[],hist=[],msg='',phase='play',solved=0;
  let clockOn=true;
  let best=store.get('fmBest',0),bestT=store.get('fmTime',0)||0,elapsed=0,cardShown=false;
  const fmtT=s=>{const m=Math.floor(s/60),ss=Math.floor(s%60);return m+':'+String(ss).padStart(2,'0')};

  const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=a[i];a[i]=a[j];a[j]=t}return a};
  const nbrs=(i,n)=>{
    const r=(i/n)|0,c=i%n,out=[];
    if(r>0)out.push(i-n);
    if(r<n-1)out.push(i+n);
    if(c>0)out.push(i-1);
    if(c<n-1)out.push(i+1);
    return out;
  };
  const comps=(g,n,val)=>{
    const seen=new Array(n*n).fill(false),out=[];
    for(let i=0;i<n*n;i++){
      if(seen[i]||g[i]!==val)continue;
      const q=[i];seen[i]=true;const comp=[];
      while(q.length){
        const k=q.pop();comp.push(k);
        nbrs(k,n).forEach(j=>{if(!seen[j]&&g[j]===val){seen[j]=true;q.push(j)}});
      }
      out.push(comp);
    }
    return out;
  };

  const build=()=>{
    const n=LV[lvl],total=n*n;
    for(let attempt=0;attempt<400;attempt++){
      const reg=new Array(total).fill(-1),sizes=[];
      let ok=true;
      for(let seed=0;seed<total&&ok;seed++){
        if(reg[seed]>=0)continue;
        const id=sizes.length;
        let placed=false;
        for(const s of shuffle([1,2,3,4])){
          const cells=[seed],local=new Set([seed]);
          let guard=0;
          while(cells.length<s&&guard++<60){
            const cands=[];
            for(const k of cells)nbrs(k,n).forEach(j=>{if(reg[j]<0&&!local.has(j))cands.push(j)});
            if(!cands.length)break;
            const j=cands[Math.floor(Math.random()*cands.length)];
            local.add(j);cells.push(j);
          }
          const f=cells.length;
          let bad=false;
          for(const k of cells){
            for(const j of nbrs(k,n)){
              if(reg[j]>=0&&sizes[reg[j]]===f){bad=true;break}
            }
            if(bad)break;
          }
          if(bad)continue;
          for(const k of cells)reg[k]=id;
          sizes.push(f);placed=true;break;
        }
        if(!placed)ok=false;
      }
      if(!ok)continue;
      if(sizes.length<Math.max(5,Math.round(total/3.2)))continue;
      const sol=reg.map(k=>sizes[k]);
      const clue=new Array(total).fill(false);
      const want=Math.max(3,Math.round(total*0.34));
      let got=0,guard=0;
      while(got<want&&guard++<500){
        const i=Math.floor(Math.random()*total);
        if(clue[i])continue;
        clue[i]=true;got++;
      }
      N=n;SOL=sol;CLUE=clue;ST=sol.map((v,i)=>clue[i]?v:0);hist=[];phase='play';
      msg='كمّل الأرقام — كل مجموعة قد رقمها';
      return true;
    }
    return false;
  };

  const check=()=>{
    if(ST.some(v=>v===0))return {ok:false,msg:'لسه فيه مربعات فاضية'};
    const vals=[...new Set(ST)];
    for(const v of vals){
      for(const comp of comps(ST,N,v)){
        if(comp.length!==v)return {ok:false,msg:'فيه مجموعة رقمها '+v+' وفيها '+comp.length+' مربع'};
      }
    }
    return {ok:true,msg:'تمام'};
  };

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0 4px;font-size:12px;text-align:center;padding:8px 4px">
      <span style="white-space:nowrap">لغز <b class="gold" id="fmL" style="font-size:17px">1/3</b></span>
      <span style="white-space:nowrap">وقت <b id="fmT" style="font-size:17px">0</b></span>
      <span style="white-space:nowrap">حلّيت <b id="fmS" style="font-size:17px">0</b></span>
      <span style="white-space:nowrap">أحسن <b id="fmB" style="font-size:17px">${best||'—'}</b></span></div>
    <div style="display:flex;justify-content:center;margin-top:8px"><canvas id="fmCv" width="${W}" height="${W}" style="width:100%;max-width:${W}px;height:auto;display:block;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:manipulation"></canvas></div>
    <div class="panel" style="text-align:center;font-size:14px;margin-top:8px;min-height:22px" id="fmM">—</div>
    <div class="row" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;max-width:332px;margin:8px auto 0">
      <button class="btn alt" id="fmN" style="font-size:14px;padding:11px">لغز جديد</button>
      <button class="btn alt" id="fmU" style="font-size:14px;padding:11px">تراجع</button>
      <button class="btn alt" id="fmR" style="font-size:14px;padding:11px">امسح الكل</button></div>`;
  const cv=$('#fmCv'),c2=cv.getContext('2d');
  const CS=()=>(W-PAD*2)/N;
  const rrect=(x,y,w,h,r)=>{c2.beginPath();c2.moveTo(x+r,y);c2.arcTo(x+w,y,x+w,y+h,r);c2.arcTo(x+w,y+h,x,y+h,r);c2.arcTo(x,y+h,x,y,r);c2.arcTo(x,y,x+w,y,r);c2.closePath()};

  const paint=()=>{
    const cs=CS();
    c2.clearRect(0,0,W,W);
    const bg=c2.createLinearGradient(0,0,W,W);bg.addColorStop(0,'#241a3f');bg.addColorStop(1,'#121022');
    c2.fillStyle=bg;rrect(0,0,W,W,18);c2.fill();
    c2.strokeStyle='rgba(255,255,255,.06)';c2.lineWidth=2;rrect(1,1,W-2,W-2,18);c2.stroke();
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){
      const i=r*N+c,v=ST[i],x=PAD+c*cs,y=PAD+r*cs;
      if(v>0){c2.fillStyle='rgba('+COL[v]+',.26)';c2.fillRect(x+1,y+1,cs-2,cs-2)}
      else{c2.fillStyle='rgba(255,255,255,.035)';c2.fillRect(x+1,y+1,cs-2,cs-2)}
      if(CLUE[i]){
        c2.strokeStyle='rgba(255,213,74,.55)';c2.lineWidth=2;
        rrect(x+3,y+3,cs-6,cs-6,6);c2.stroke();
      }
    }
    c2.strokeStyle='rgba(255,255,255,.12)';c2.lineWidth=1;
    for(let i=0;i<=N;i++){
      c2.beginPath();c2.moveTo(PAD+i*cs,PAD);c2.lineTo(PAD+i*cs,PAD+N*cs);c2.stroke();
      c2.beginPath();c2.moveTo(PAD,PAD+i*cs);c2.lineTo(PAD+N*cs,PAD+i*cs);c2.stroke();
    }
    c2.strokeStyle='rgba(255,255,255,.20)';c2.lineWidth=2;c2.strokeRect(PAD,PAD,N*cs,N*cs);
    c2.textAlign='center';c2.textBaseline='middle';c2.direction='ltr';
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){
      const v=ST[r*N+c];
      if(!v)continue;
      c2.fillStyle=CLUE[r*N+c]?'#ffe9a8':'#ffffff';
      c2.font='bold '+Math.round(cs*0.46)+'px system-ui,sans-serif';
      c2.fillText(String(v),PAD+c*cs+cs/2,PAD+r*cs+cs/2+1);
    }
    $('#fmL').textContent=(lvl+1)+'/3';
    $('#fmS').textContent=solved;
    $('#fmB').textContent=best||'—';
    const tw=$('#fmT');if(tw)tw.textContent=elapsed;
    if(phase==='end'){
      $('#fmM').innerHTML='';
      if(!cardShown)showCard();
    }else $('#fmM').textContent=msg;
  };

  const showCard=()=>{
    cardShown=true;
    const prevT=bestT;let justBest=false;
    if(bestT===0||elapsed<bestT){bestT=elapsed;store.set('fmTime',bestT);justBest=true}
    const recLine=prevT===0?'أول نتيجة ليك':(justBest?('أسرع وقت جديد! كان '+fmtT(prevT)):('أسرع وقت: '+fmtT(bestT)));
    const t=fmtT(elapsed);
    const p=document.createElement('div');
    p.className='panel pop';p.id='fmCard';p.style.cssText='text-align:center;margin-bottom:9px;padding:13px';
    p.innerHTML='<div class="big gold">حلّيت الـ 3 ألغاز!</div>'+
      '<div class="muted" style="font-size:13px;margin-top:5px">وقتك: '+t+'</div>'+
      '<div class="gold" style="font-size:12.5px;margin-top:4px;font-weight:700">'+recLine+'</div>'+
      '<div class="row" style="gap:8px;margin-top:9px">'+
        '<button class="btn" id="fmNw" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'+
        '<button class="btn alt" id="fmSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
      '</div>';
    el.insertBefore(p,el.firstChild);
    const nb=$('#fmNw');if(nb)nb.onclick=()=>{const c=$('#fmCard');if(c)c.remove();cardShown=false;elapsed=0;lvl=0;solved=0;phase='play';newPuzzle()};
    const sb=$('#fmSh');if(sb)sb.onclick=()=>shareResult('fillomino','فيلومينو · حلّيت الـ 3 ألغاز في '+t);
  };

  const finish=()=>{
    solved++;
    if(solved>best){best=solved;store.set('fmBest',best)}
    if(solved>=3){phase='end';msg='حلّيت الـ 3 ألغاز!'}
    else{phase='over';msg='صح! دوس «لغز جديد» لللي بعده'}
  };

  const tap=(r,c)=>{
    if(phase!=='play')return false;
    if(r<0||c<0||r>=N||c>=N)return false;
    const i=r*N+c;
    if(CLUE[i]){msg='الرقم ده ثابت';paint();return false}
    const prev=ST[i];
    ST[i]=(prev+1)%5;
    hist.push({i,prev});
    const res=check();
    if(res.ok)finish();
    else{
      const empty=ST.filter(v=>v===0).length;
      msg=empty>0?('فاضل '+empty+' مربع'):res.msg;
    }
    paint();return res.ok;
  };

  const newPuzzle=()=>{
    if(phase==='over')lvl=Math.min(2,lvl+1);
    if(!build()){msg='مش قادر أبني لغز — دوس تاني';paint();return false}
    paint();return true;
  };

  cv.addEventListener('pointerdown',e=>{
    const rc=cv.getBoundingClientRect();
    const x=(e.clientX-rc.left)*(W/rc.width),y=(e.clientY-rc.top)*(W/rc.height);
    const cs=CS();
    tap(Math.floor((y-PAD)/cs),Math.floor((x-PAD)/cs));
  });
  $('#fmN').onclick=()=>newPuzzle();
  $('#fmU').onclick=()=>{
    if(!hist.length){msg='مفيش حاجة أرجعها';paint();return}
    const h=hist.pop();ST[h.i]=h.prev;msg='رجعت خطوة';paint();
  };
  $('#fmR').onclick=()=>{ST=ST.map((v,i)=>CLUE[i]?v:0);hist=[];msg='مسحت الشبكة';paint()};

  const HFM={st:()=>({N,lvl,SOL:SOL.slice(),CLUE:CLUE.slice(),ST:ST.slice(),msg,phase,solved,best,bestT,elapsed,hist:hist.length}),
    tap:(r,c)=>tap(r,c),
    cell:(r,c)=>ST[r*N+c],
    check:()=>check(),
    win:()=>check().ok,
    solve:()=>{ST=SOL.slice();hist=[];const res=check();if(res.ok){finish();paint();return true}msg='مش حال';paint();return false},
    next:()=>newPuzzle(),
    reset:()=>{lvl=0;solved=0;phase='play';return newPuzzle()},
    genN:k=>{let bad=0;for(let i=0;i<k;i++){if(!build())bad++}paint();return bad},
    t:()=>elapsed,setT:v=>{elapsed=v;paint()}};
  el.__fm=HFM;window.__fm=HFM;

  every(1000,()=>{if(phase!=='end'&&clockOn){elapsed++;const tw=$('#fmT');if(tw)tw.textContent=elapsed}});
  if(!build())msg='مش قادر أبني لغز';
  paint();
});
