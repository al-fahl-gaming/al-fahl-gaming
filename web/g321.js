/* ===== الأقطاب ===== */
add('poles','الأقطاب','🔋','ألعاب ذكاء','كل دومينو فيه طرف موجب وطرف سالب. الأرقام اللي فوق ويمين الشبكة بتقول عدد الموجب في كل عمود وكل صف. دوس على الدومينو تقلب اتجاهه: موجب، وبعدها سالب، وبعدها فاضي',el=>{
  const W=332,PAD=8,LBLT=22,LBLR=26;
  const LV=[6,6,8];
  const GX=PAD,GY=PAD+LBLT,G=W-PAD*2-LBLR;
  let lvl=0,N=6,DOMS=[],OWN=[],ROW=[],COL=[],ST=[],hist=[],msg='',phase='play',solved=0;
  let best=store.get('plTime',0),elapsed=0,clockOn=false,cardShown=false;
  const fmtT=t=>{const m=Math.floor(t/60),x=t%60;return m+':'+(x<10?'0':'')+x};

  const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=a[i];a[i]=a[j];a[j]=t}return a};

  const gen=()=>{
    const n=LV[lvl];
    for(let attempt=0;attempt<8;attempt++){
      const owner=new Array(n*n).fill(-1),doms=[];
      const place=()=>{
        let i=-1;
        for(let k=0;k<n*n;k++)if(owner[k]===-1){i=k;break}
        if(i<0)return true;
        const r=(i/n)|0,c=i%n,cands=[];
        if(c+1<n&&owner[i+1]===-1)cands.push(i+1);
        if(r+1<n&&owner[i+n]===-1)cands.push(i+n);
        if(c-1>=0&&owner[i-1]===-1)cands.push(i-1);
        if(r-1>=0&&owner[i-n]===-1)cands.push(i-n);
        shuffle(cands);
        for(const j2 of cands){
          owner[i]=doms.length;owner[j2]=doms.length;
          doms.push({a:i,b:j2,p:Math.random()<0.5?1:-1});
          if(place())return true;
          doms.pop();owner[i]=-1;owner[j2]=-1;
        }
        return false;
      };
      if(!place())continue;
      const rowP=new Array(n).fill(0),colP=new Array(n).fill(0);
      doms.forEach(dm=>{
        const plus=dm.p===1?dm.a:dm.b;
        rowP[(plus/n)|0]++;colP[plus%n]++;
      });
      N=n;DOMS=doms;OWN=owner;ROW=rowP;COL=colP;ST=new Array(doms.length).fill(0);hist=[];phase='play';
      msg='دوس على الدومينو تحدد اتجاه الموجب';
      return true;
    }
    return false;
  };

  const counts=()=>{
    const rp=new Array(N).fill(0),cp=new Array(N).fill(0);
    DOMS.forEach((dm,i)=>{
      if(ST[i]===0)return;
      const plus=ST[i]===1?dm.a:dm.b;
      rp[(plus/N)|0]++;cp[plus%N]++;
    });
    return {rp,cp};
  };

  const check=()=>{
    if(ST.some(v=>v===0))return {ok:false,msg:'لسه فيه دومينوهات من غير اتجاه'};
    const cc=counts();
    for(let r=0;r<N;r++)if(cc.rp[r]!==ROW[r])return {ok:false,msg:'صف '+(r+1)+': فيه '+cc.rp[r]+' موجب والمطلوب '+ROW[r]};
    for(let c=0;c<N;c++)if(cc.cp[c]!==COL[c])return {ok:false,msg:'عمود '+(c+1)+': فيه '+cc.cp[c]+' موجب والمطلوب '+COL[c]};
    return {ok:true,msg:'تمام'};
  };

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0 3px;font-size:11.5px;text-align:center;padding:7px 4px">
      <span style="white-space:nowrap">لغز <b class="gold" id="plL" style="font-size:15px">1/3</b></span>
      <span style="white-space:nowrap">وقت <b id="plT" style="font-size:15px">0:00</b></span>
      <span style="white-space:nowrap">حلّيت <b id="plS" style="font-size:15px">0</b></span>
      <span style="white-space:nowrap">أحسن <b id="plB" style="font-size:15px">${best?fmtT(best):'—'}</b></span></div>
    <div style="display:flex;justify-content:center;margin-top:8px"><canvas id="plCv" width="${W}" height="${W}" style="width:100%;max-width:${W}px;height:auto;display:block;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:manipulation"></canvas></div>
    <div class="panel" style="text-align:center;font-size:14px;margin-top:8px;min-height:22px" id="plM">—</div>
    <div class="row" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;max-width:332px;margin:8px auto 0">
      <button class="btn alt" id="plN" style="font-size:14px;padding:11px">لغز جديد</button>
      <button class="btn alt" id="plU" style="font-size:14px;padding:11px">تراجع</button>
      <button class="btn alt" id="plR" style="font-size:14px;padding:11px">امسح الكل</button></div>`;
  const cv=$('#plCv'),c2=cv.getContext('2d');
  const CS=()=>G/N;
  const rrect=(x,y,w,h,r)=>{c2.beginPath();c2.moveTo(x+r,y);c2.arcTo(x+w,y,x+w,y+h,r);c2.arcTo(x+w,y+h,x,y+h,r);c2.arcTo(x,y+h,x,y,r);c2.arcTo(x,y,x+w,y,r);c2.closePath()};

  const paint=()=>{
    const cs=CS(),cc=counts();
    c2.clearRect(0,0,W,W);
    const bg=c2.createLinearGradient(0,0,W,W);bg.addColorStop(0,'#241a3f');bg.addColorStop(1,'#121022');
    c2.fillStyle=bg;rrect(0,0,W,W,18);c2.fill();
    c2.strokeStyle='rgba(255,255,255,.06)';c2.lineWidth=2;rrect(1,1,W-2,W-2,18);c2.stroke();
    // cells
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){
      const i=r*N+c,k=OWN[i],st=ST[k];
      const x=GX+c*cs,y=GY+r*cs;
      let fill='rgba(255,255,255,.045)';
      if(st!==0){
        const dm=DOMS[k];
        const isA=dm.a===i;
        const plusCell=(st===1&&isA)||(st===2&&!isA);
        fill=plusCell?'rgba(120,232,172,.38)':'rgba(255,120,120,.30)';
      }
      c2.fillStyle=fill;c2.fillRect(x+1,y+1,cs-2,cs-2);
    }
    // domino outlines
    DOMS.forEach(dm=>{
      const ra=(dm.a/N)|0,ca=dm.a%N,rb=(dm.b/N)|0,cb=dm.b%N;
      const r0=Math.min(ra,rb),c0=Math.min(ca,cb),r1=Math.max(ra,rb),c1=Math.max(ca,cb);
      const x=GX+c0*cs+2,y=GY+r0*cs+2,w=(c1-c0+1)*cs-4,h=(r1-r0+1)*cs-4;
      c2.strokeStyle='rgba(255,255,255,.28)';c2.lineWidth=1.6;rrect(x,y,w,h,7);c2.stroke();
    });
    // symbols
    DOMS.forEach((dm,k)=>{
      const st=ST[k];
      if(st===0)return;
      const plus=st===1?dm.a:dm.b,minus=st===1?dm.b:dm.a;
      [[plus,'+','#d6ffe6'],[minus,'\u2212','#ffdcdc']].forEach(t=>{
        const i=t[0],r=(i/N)|0,c=i%N;
        c2.fillStyle=t[2];
        c2.font='bold '+Math.round(cs*0.5)+'px system-ui,sans-serif';
        c2.textAlign='center';c2.textBaseline='middle';c2.direction='ltr';
        c2.fillText(t[1],GX+c*cs+cs/2,GY+r*cs+cs/2+1);
      });
    });
    // column counts
    c2.textAlign='center';c2.textBaseline='middle';c2.direction='ltr';
    for(let c=0;c<N;c++){
      c2.fillStyle=cc.cp[c]===COL[c]?'#7fe0a8':'#ffd54a';
      c2.font='bold '+Math.round(Math.min(cs*0.42,14))+'px system-ui,sans-serif';
      c2.fillText(String(COL[c]),GX+c*cs+cs/2,PAD+LBLT/2);
    }
    // row counts
    for(let r=0;r<N;r++){
      c2.fillStyle=cc.rp[r]===ROW[r]?'#7fe0a8':'#ffd54a';
      c2.font='bold '+Math.round(Math.min(cs*0.42,14))+'px system-ui,sans-serif';
      c2.fillText(String(ROW[r]),GX+G+LBLR/2-2,GY+r*cs+cs/2);
    }
    $('#plL').textContent=(lvl+1)+'/3';
    $('#plT').textContent=fmtT(elapsed);
    $('#plS').textContent=solved;
    $('#plB').textContent=best?fmtT(best):'—';
    $('#plM').textContent=msg;
  };

  const showCard=(t,line)=>{
    cardShown=true;
    const old=$('#plCard');if(old)old.remove();
    const d=document.createElement('div');
    d.id='plCard';d.className='panel';
    d.style.cssText='margin:0 0 8px;text-align:center;padding:10px 8px';
    d.innerHTML='<div class="gold" style="font-size:17px;font-weight:700">حلّيت الـ 3 ألغاز!</div>'
      +'<div style="font-size:14px;margin-top:4px">وقتك: <b>'+fmtT(t)+'</b></div>'
      +'<div style="font-size:12.5px;color:#bda9ff;margin-top:2px">'+line+'</div>'
      +'<div style="display:flex;gap:8px;margin-top:9px">'
      +'<button class="btn" id="plNw" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">العب تاني</button>'
      +'<button class="btn alt" id="plSh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">شارك نتيجتك</button>'
      +'</div>';
    el.insertBefore(d,el.firstChild);
    $('#plNw').onclick=()=>{d.remove();cardShown=false;elapsed=0;lvl=0;solved=0;phase='play';clockOn=false;msg='دوس على الدومينو تحدد اتجاه الموجب';newPuzzle()};
    $('#plSh').onclick=()=>shareResult('poles','الأقطاب · حلّيت الـ 3 ألغاز في '+fmtT(t));
  };

  const finish=()=>{
    solved++;
    if(solved>=3){
      phase='end';clockOn=false;
      const t=elapsed||1,prev=best;let line='';
      if(!prev){best=t;store.set('plTime',best);line='أول نتيجة ليك'}
      else if(t<prev){best=t;store.set('plTime',best);line='أسرع وقت جديد! كان '+fmtT(prev)}
      else line='أسرع وقت ليك: '+fmtT(prev);
      msg='حلّيت الـ 3 ألغاز! شوف كارت النتيجة فوق';
      showCard(t,line);
    }
    else{phase='over';msg='صح! دوس «لغز جديد» لللي بعده'}
  };

  const tap=(r,c)=>{
    if(phase!=='play')return false;
    clockOn=true;
    if(r<0||c<0||r>=N||c>=N)return false;
    const k=OWN[r*N+c];
    if(k<0)return false;
    const prev=ST[k];
    ST[k]=(prev+1)%3;
    hist.push({k,prev});
    const res=check();
    if(res.ok)finish();
    else{
      const left=ST.filter(v=>v===0).length;
      msg=left>0?('فاضل '+left+' دومينو'):res.msg;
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
    const c=Math.floor((x-GX)/cs),r=Math.floor((y-GY)/cs);
    tap(r,c);
  });
  $('#plN').onclick=()=>newPuzzle();
  $('#plU').onclick=()=>{
    if(!hist.length){msg='مفيش حاجة أرجعها';paint();return}
    const h=hist.pop();ST[h.k]=h.prev;msg='رجعت خطوة';paint();
  };
  $('#plR').onclick=()=>{ST=new Array(DOMS.length).fill(0);hist=[];msg='مسحت الشبكة';paint()};

  every(1000,()=>{if(phase==='end'||!clockOn)return;elapsed++;const e2=$('#plT');if(e2)e2.textContent=fmtT(elapsed)});

  el.__pl={st:()=>({N,lvl,DOMS:DOMS.map(o=>({a:o.a,b:o.b,p:o.p})),OWN:OWN.slice(),ROW:ROW.slice(),COL:COL.slice(),ST:ST.slice(),msg,phase,solved,best,hist:hist.length}),
    tap:(r,c)=>tap(r,c),
    dom:(r,c)=>OWN[r*N+c],
    state:k=>ST[k],
    check:()=>check(),
    win:()=>check().ok,
    solve:()=>{ST=DOMS.map(dm=>dm.p===1?1:2);hist=[];const res=check();if(res.ok)finish();else msg='مش حال';paint();return res.ok},
    next:()=>newPuzzle(),
    reset:()=>{lvl=0;solved=0;phase='play';elapsed=0;clockOn=false;const c=$('#plCard');if(c)c.remove();cardShown=false;return newPuzzle()},
    genN:k=>{let bad=0;for(let i=0;i<k;i++){if(!gen())bad++}paint();return bad},
    t:()=>elapsed,
    setT:v=>{elapsed=v},
    card:()=>cardShown?($('#plCard')?$('#plCard').textContent:''):''};
  window.__pl=el.__pl;

  if(!gen())msg='مش قادر أبني لغز';
  paint();
});
