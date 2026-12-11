/* ===== نوري كابي ===== */
add('nurikabe','نوري كابي','🏝️','ألعاب ذكاء','الجزيرة مجموعة مربعات متلاصقة وفيها رقم واحد بس، والرقم ده هو عدد مربعات الجزيرة. الجزر مش بتلمس بعض، والميّة كلها لازم تكون متوصلة ومفيش مربع ٢×٢ ميّة. دوس على المربع يتحول جزيرة، وبعدها ميّة، وبعدها فاضي',el=>{
  const W=332,PAD=10;
  const LV=[6,7,7];
  let lvl=0,N=6,CLUES=[],SOLU=[],ST=[],hist=[],msg='',phase='play',solved=0;
  let best=store.get('nkBest',0);

  const compsOf=(g,n,val)=>{
    const seen=new Array(n*n).fill(false),out=[];
    for(let i=0;i<n*n;i++){
      if(seen[i]||g[i]!==val)continue;
      const q=[i];seen[i]=true;const comp=[];
      while(q.length){
        const k=q.pop();comp.push(k);
        const r=Math.floor(k/n),c=k%n;
        [[r-1,c],[r+1,c],[r,c-1],[r,c+1]].forEach(p=>{
          const rr=p[0],cc=p[1];
          if(rr<0||cc<0||rr>=n||cc>=n)return;
          const j=rr*n+cc;
          if(!seen[j]&&g[j]===val){seen[j]=true;q.push(j)}
        });
      }
      out.push(comp);
    }
    return out;
  };

  const gen=()=>{
    const n=LV[lvl];
    for(let attempt=0;attempt<90;attempt++){
      let g=new Array(n*n).fill(0);
      const p=0.44+Math.random()*0.10;
      for(let i=0;i<n*n;i++)if(Math.random()<p)g[i]=1;
      let done=false;
      for(let it=0;it<400&&!done;it++){
        let hit=null;
        for(let r=0;r<n-1&&!hit;r++)for(let c=0;c<n-1&&!hit;c++){
          const a=r*n+c,b=a+1,cc=a+n,d=a+n+1;
          if(g[a]===0&&g[b]===0&&g[cc]===0&&g[d]===0)hit=[a,b,cc,d];
        }
        if(hit){g[hit[Math.floor(Math.random()*4)]]=1;continue}
        const wc=compsOf(g,n,0);
        if(wc.length>1){
          wc.sort((x,y)=>y.length-x.length);
          const main=new Set(wc[0]);
          const par=new Array(n*n).fill(-1),seen=new Array(n*n).fill(false);
          const q=[];wc[0].forEach(i=>{seen[i]=true;q.push(i)});
          let found=-1;
          for(let qi=0;qi<q.length&&found<0;qi++){
            const k=q[qi],r=Math.floor(k/n),c=k%n;
            const nb=[[r-1,c],[r+1,c],[r,c-1],[r,c+1]];
            for(let t=0;t<4&&found<0;t++){
              const rr=nb[t][0],cc=nb[t][1];
              if(rr<0||cc<0||rr>=n||cc>=n)continue;
              const j=rr*n+cc;
              if(seen[j])continue;
              seen[j]=true;par[j]=k;q.push(j);
              if(g[j]===0&&!main.has(j))found=j;
            }
          }
          if(found<0)break;
          let k=found;
          while(k!==-1){if(g[k]===1)g[k]=0;k=par[k]}
          continue;
        }
        done=true;
      }
      if(!done)continue;
      const ic=compsOf(g,n,1);
      if(ic.length<4||ic.length>14)continue;
      if(ic.some(c=>c.length>5))continue;
      const clues=ic.map(comp=>{const i=comp[Math.floor(Math.random()*comp.length)];return {r:Math.floor(i/n),c:i%n,v:comp.length}});
      N=n;CLUES=clues;SOLU=g.map(v=>v?1:2);ST=new Array(n*n).fill(0);hist=[];phase='play';
      msg='دوس على المربع يتحول جزيرة، وبعدها ميّة';
      return true;
    }
    return false;
  };

  const check=()=>{
    if(ST.some(v=>v===0))return {ok:false,msg:'لسه فيه مربعات فاضية'};
    const clueAt={};
    CLUES.forEach(cl=>{clueAt[cl.r*N+cl.c]=cl.v});
    for(const cl of CLUES)if(ST[cl.r*N+cl.c]!==1)return {ok:false,msg:'الرقم لازم يبقى جوه جزيرة'};
    const ic=compsOf(ST,N,1);
    for(const comp of ic){
      const nums=comp.filter(i=>clueAt[i]!==undefined);
      if(nums.length===0)return {ok:false,msg:'فيه جزيرة من غير رقم'};
      if(nums.length>1)return {ok:false,msg:'فيه جزيرة فيها أكتر من رقم'};
      if(comp.length!==clueAt[nums[0]])return {ok:false,msg:'الرقم '+clueAt[nums[0]]+' مش قد حجم الجزيرة ('+comp.length+')'};
    }
    const wc=compsOf(ST,N,2);
    if(wc.length>1)return {ok:false,msg:'الميّة لازم تكون كلها متوصلة'};
    for(let r=0;r<N-1;r++)for(let c=0;c<N-1;c++){
      const a=r*N+c;
      if(ST[a]===2&&ST[a+1]===2&&ST[a+N]===2&&ST[a+N+1]===2)return {ok:false,msg:'مفيش مربع ٢×٢ ميّة'};
    }
    return {ok:true,msg:'تمام'};
  };

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
      <span style="white-space:nowrap">لغز <b class="gold" id="nkL" style="font-size:18px">1/3</b></span>
      <span style="white-space:nowrap">حلّيت <b id="nkS" style="font-size:18px">0</b></span>
      <span style="white-space:nowrap">أحسن <b id="nkB" style="font-size:18px">${best||'—'}</b></span></div>
    <div style="display:flex;justify-content:center;margin-top:8px"><canvas id="nkCv" width="${W}" height="${W}" style="width:100%;max-width:${W}px;height:auto;display:block;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:manipulation"></canvas></div>
    <div class="panel" style="text-align:center;font-size:14px;margin-top:8px;min-height:22px" id="nkM">—</div>
    <div class="row" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;max-width:332px;margin:8px auto 0">
      <button class="btn alt" id="nkN" style="font-size:14px;padding:11px">لغز جديد</button>
      <button class="btn alt" id="nkU" style="font-size:14px;padding:11px">تراجع</button>
      <button class="btn alt" id="nkR" style="font-size:14px;padding:11px">امسح الكل</button></div>`;
  const cv=$('#nkCv'),c2=cv.getContext('2d');
  const CS=()=>(W-PAD*2)/N;
  const rrect=(x,y,w,h,r)=>{c2.beginPath();c2.moveTo(x+r,y);c2.arcTo(x+w,y,x+w,y+h,r);c2.arcTo(x+w,y+h,x,y+h,r);c2.arcTo(x,y+h,x,y,r);c2.arcTo(x,y,x+w,y,r);c2.closePath()};

  const paint=()=>{
    const cs=CS();
    c2.clearRect(0,0,W,W);
    const bg=c2.createLinearGradient(0,0,W,W);bg.addColorStop(0,'#1b2b45');bg.addColorStop(1,'#0d1524');
    c2.fillStyle=bg;rrect(0,0,W,W,18);c2.fill();
    c2.strokeStyle='rgba(255,255,255,.06)';c2.lineWidth=2;rrect(1,1,W-2,W-2,18);c2.stroke();
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){
      const s=ST[r*N+c],x=PAD+c*cs,y=PAD+r*cs;
      if(s===1){c2.fillStyle='rgba(120,232,172,.42)';rrect(x+2,y+2,cs-4,cs-4,6);c2.fill()}
      else if(s===2){c2.fillStyle='rgba(46,108,235,.72)';c2.fillRect(x+1,y+1,cs-2,cs-2)}
      else{c2.fillStyle='rgba(255,255,255,.035)';c2.fillRect(x+1,y+1,cs-2,cs-2)}
    }
    c2.strokeStyle='rgba(255,255,255,.13)';c2.lineWidth=1;
    for(let i=0;i<=N;i++){
      c2.beginPath();c2.moveTo(PAD+i*cs,PAD);c2.lineTo(PAD+i*cs,PAD+N*cs);c2.stroke();
      c2.beginPath();c2.moveTo(PAD,PAD+i*cs);c2.lineTo(PAD+N*cs,PAD+i*cs);c2.stroke();
    }
    c2.strokeStyle='rgba(255,255,255,.22)';c2.lineWidth=2;
    c2.strokeRect(PAD,PAD,N*cs,N*cs);
    CLUES.forEach(cl=>{
      const s=ST[cl.r*N+cl.c];
      const x=PAD+cl.c*cs+cs/2,y=PAD+cl.r*cs+cs/2;
      c2.fillStyle=s===1?'#ffe9a8':(s===2?'#ff9b9b':'#ffd54a');
      c2.font='bold '+Math.round(cs*0.42)+'px system-ui,sans-serif';
      c2.textAlign='center';c2.textBaseline='middle';c2.direction='ltr';
      c2.fillText(String(cl.v),x,y+1);
    });
    $('#nkL').textContent=(lvl+1)+'/3';
    $('#nkS').textContent=solved;
    $('#nkB').textContent=best||'—';
    if(phase==='end'){
      $('#nkM').innerHTML='حلّيت الـ ٣ ألغاز!<br><button class="btn" id="nkAgain" style="margin-top:10px;font-size:16px;padding:12px 22px">العب تاني</button>';
      const b=$('#nkAgain');if(b)b.onclick=()=>{lvl=0;solved=0;newPuzzle()};
    }else $('#nkM').textContent=msg;
  };

  const finish=()=>{
    solved++;
    if(solved>best){best=solved;store.set('nkBest',best)}
    if(solved>=3){phase='end';msg='حلّيت الـ ٣ ألغاز!'}
    else{phase='over';msg='صح! دوس «لغز جديد» لللي بعده'}
  };

  const tap=(r,c)=>{
    if(phase!=='play')return false;
    if(r<0||c<0||r>=N||c>=N)return false;
    const i=r*N+c,prev=ST[i];
    ST[i]=(prev+1)%3;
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
    if(!gen()){msg='مش قادر أبني لغز — دوس تاني';paint();return false}
    paint();return true;
  };

  cv.addEventListener('pointerdown',e=>{
    const rc=cv.getBoundingClientRect();
    const x=(e.clientX-rc.left)*(W/rc.width),y=(e.clientY-rc.top)*(W/rc.height);
    const cs=CS();
    const c=Math.floor((x-PAD)/cs),r=Math.floor((y-PAD)/cs);
    tap(r,c);
  });
  $('#nkN').onclick=()=>newPuzzle();
  $('#nkU').onclick=()=>{
    if(!hist.length){msg='مفيش حاجة أرجعها';paint();return}
    const h=hist.pop();ST[h.i]=h.prev;msg='رجعت خطوة';paint();
  };
  $('#nkR').onclick=()=>{ST=new Array(N*N).fill(0);hist=[];msg='مسحت الشبكة';paint()};

  el.__nk={st:()=>({N,lvl,CLUES:CLUES.map(o=>({r:o.r,c:o.c,v:o.v})),ST:ST.slice(),SOLU:SOLU.slice(),msg,phase,solved,best,hist:hist.length}),
    tap:(r,c)=>tap(r,c),
    cell:(r,c)=>ST[r*N+c],
    check:()=>check(),
    win:()=>check().ok,
    solve:()=>{ST=SOLU.slice();hist=[];const res=check();if(res.ok)finish();else msg='مش حال';paint();return res.ok},
    next:()=>newPuzzle(),
    reset:()=>{lvl=0;solved=0;phase='play';return newPuzzle()},
    genN:k=>{let bad=0;for(let i=0;i<k;i++){if(!gen())bad++}paint();return bad}};

  if(!gen())msg='مش قادر أبني لغز';
  paint();
});
