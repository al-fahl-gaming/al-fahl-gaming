/* ===== شيكاكو ===== */
add('shikaku','شيكاكو','🧱','ألعاب ذكاء','اقسم الشبكة لمستطيلات: كل مستطيل فيه رقم واحد بس، والرقم ده هو عدد المربعات اللي جواه. دوس على مربع وبعدها على المربع المقابل له ترسم المستطيل',el=>{
  const W=332,PAD=10;
  const LV=[6,7,7];
  const COLS=['255,213,74','127,224,168','120,180,255','255,138,180','200,160,255','255,170,90'];
  let lvl=0,N=6,CLUES=[],SOL=[],RECTS=[],sel=null,msg='',phase='play',solved=0;
  let best=store.get('skBest',0),bestT=store.get('skBestT',0);
  let t0=Date.now(),moves=0,wrong=0,runT=0,cardShown=false,cardInfo=null;
  const plR=n=>n===0?'ولا مستطيل':n===1?'مستطيل واحد':n===2?'مستطيلين':n<=10?n+' مستطيلات':n+' مستطيل';
  const plT=n=>n===0?'ولا مرة':n===1?'مرة واحدة':n===2?'مرتين':n<=10?n+' مرات':n+' مرة';
  const plSec=n=>n===1?'ثانية واحدة':n===2?'ثانيتين':n<=10?n+' ثواني':n+' ثانية';
  const fmtT=s=>{if(s<=0)return 'أقل من ثانية';const m=Math.floor(s/60),ss=s%60;if(m===0)return plSec(ss);const mp=m===1?'دقيقة واحدة':m===2?'دقيقتين':m<=10?m+' دقايق':m+' دقيقة';return ss===0?mp:mp+' و'+plSec(ss)};

  const gen=()=>{
    const n=LV[lvl];
    for(let attempt=0;attempt<80;attempt++){
      let parts=[{r1:0,c1:0,r2:n-1,c2:n-1}];
      const target=n===6?11:14;
      let guard=0;
      while(parts.length<target&&guard++<300){
        const cand=parts.map((p,i)=>({p,i,a:(p.r2-p.r1+1)*(p.c2-p.c1+1)})).filter(o=>o.a>=2);
        if(!cand.length)break;
        const pickOne=cand[Math.floor(Math.random()*cand.length)];
        const p=pickOne.p;
        const h=p.r2-p.r1+1,w=p.c2-p.c1+1;
        const canH=h>=2,canV=w>=2;
        const cutH=canH&&(!canV||Math.random()<0.5);
        let a,b;
        if(cutH){
          const k=p.r1+1+Math.floor(Math.random()*(h-1));
          a={r1:p.r1,c1:p.c1,r2:k-1,c2:p.c2};
          b={r1:k,c1:p.c1,r2:p.r2,c2:p.c2};
        }else{
          const k=p.c1+1+Math.floor(Math.random()*(w-1));
          a={r1:p.r1,c1:p.c1,r2:p.r2,c2:k-1};
          b={r1:p.r1,c1:k,r2:p.r2,c2:p.c2};
        }
        parts.splice(pickOne.i,1,a,b);
      }
      if(parts.some(p=>((p.r2-p.r1+1)*(p.c2-p.c1+1))>8))continue;
      if(parts.some(p=>((p.r2-p.r1+1)*(p.c2-p.c1+1))<1))continue;
      const cs=parts.map(p=>{
        const area=(p.r2-p.r1+1)*(p.c2-p.c1+1);
        const r=p.r1+Math.floor(Math.random()*(p.r2-p.r1+1));
        const c=p.c1+Math.floor(Math.random()*(p.c2-p.c1+1));
        return {r,c,v:area};
      });
      const seen=new Set(cs.map(o=>o.r+','+o.c));
      if(seen.size!==cs.length)continue;
      N=n;CLUES=cs;SOL=parts;RECTS=[];sel=null;phase='play';
      msg='دوس على مربع وبعدها على المربع المقابل له';
      return true;
    }
    return false;
  };

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
      <span style="white-space:nowrap">لغز <b class="gold" id="skL" style="font-size:18px">1/3</b></span>
      <span style="white-space:nowrap">حلّيت <b id="skS" style="font-size:18px">0</b></span>
      <span style="white-space:nowrap">أحسن <b id="skB" style="font-size:18px">${best||'—'}</b></span></div>
    <div style="display:flex;justify-content:center;margin-top:8px"><canvas id="skCv" width="${W}" height="${W}" style="width:100%;max-width:${W}px;height:auto;display:block;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:manipulation"></canvas></div>
    <div class="panel" style="text-align:center;font-size:14px;margin-top:8px;min-height:22px" id="skM">—</div>
    <div class="row" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;max-width:332px;margin:8px auto 0">
      <button class="btn alt" id="skN" style="font-size:14px;padding:11px">لغز جديد</button>
      <button class="btn alt" id="skU" style="font-size:14px;padding:11px">تراجع</button>
      <button class="btn alt" id="skR" style="font-size:14px;padding:11px">امسح الكل</button></div>`;
  const cv=$('#skCv'),c2=cv.getContext('2d');
  const CS=()=>(W-PAD*2)/N;
  const cx=c=>PAD+c*CS()+CS()/2, cy=r=>PAD+r*CS()+CS()/2;
  const rrect=(x,y,w,h,r)=>{c2.beginPath();c2.moveTo(x+r,y);c2.arcTo(x+w,y,x+w,y+h,r);c2.arcTo(x+w,y+h,x,y+h,r);c2.arcTo(x,y+h,x,y,r);c2.arcTo(x,y,x+w,y,r);c2.closePath()};

  const clueAt=(r,c)=>CLUES.find(o=>o.r===r&&o.c===c);
  const clueIn=(r1,c1,r2,c2)=>CLUES.filter(o=>o.r>=r1&&o.r<=r2&&o.c>=c1&&o.c<=c2);
  const covered=(r,c)=>RECTS.some(q=>r>=q.r1&&r<=q.r2&&c>=q.c1&&c<=q.c2);

  const paint=()=>{
    const cs=CS();
    c2.clearRect(0,0,W,W);
    const bg=c2.createLinearGradient(0,0,W,W);bg.addColorStop(0,'#20183f');bg.addColorStop(1,'#120f26');
    c2.fillStyle=bg;rrect(0,0,W,W,18);c2.fill();
    c2.strokeStyle='rgba(255,255,255,.06)';c2.lineWidth=2;rrect(1,1,W-2,W-2,18);c2.stroke();
    // grid
    c2.strokeStyle='rgba(255,255,255,.10)';c2.lineWidth=1;
    for(let i=0;i<=N;i++){
      c2.beginPath();c2.moveTo(PAD+i*cs,PAD);c2.lineTo(PAD+i*cs,PAD+N*cs);c2.stroke();
      c2.beginPath();c2.moveTo(PAD,PAD+i*cs);c2.lineTo(PAD+N*cs,PAD+i*cs);c2.stroke();
    }
    // rectangles
    RECTS.forEach((q,idx)=>{
      const col=COLS[idx%COLS.length];
      const x=PAD+q.c1*cs+1,y=PAD+q.r1*cs+1,w=(q.c2-q.c1+1)*cs-2,h=(q.r2-q.r1+1)*cs-2;
      c2.fillStyle='rgba('+col+',.20)';rrect(x,y,w,h,7);c2.fill();
      c2.strokeStyle='rgba('+col+',.85)';c2.lineWidth=2.5;rrect(x,y,w,h,7);c2.stroke();
    });
    // selection
    if(sel){
      c2.strokeStyle='#ffd54a';c2.lineWidth=3;
      c2.beginPath();c2.arc(cx(sel.c),cy(sel.r),cs*0.36,0,7);c2.stroke();
      c2.strokeStyle='rgba(255,213,74,.35)';c2.lineWidth=2;c2.setLineDash([5,5]);
      c2.beginPath();c2.arc(cx(sel.c),cy(sel.r),cs*0.45,0,7);c2.stroke();c2.setLineDash([]);
    }
    // clues
    CLUES.forEach(o=>{
      const x=cx(o.c),y=cy(o.r);
      const cov=covered(o.r,o.c);
      if(cov){
        c2.fillStyle='rgba(0,0,0,.28)';c2.beginPath();c2.arc(x,y,cs*0.30,0,7);c2.fill();
      }
      c2.fillStyle=cov?'#ffe9a8':'#ffd54a';
      c2.font='bold '+Math.round(cs*0.42)+'px system-ui,sans-serif';
      c2.textAlign='center';c2.textBaseline='middle';c2.direction='ltr';
      c2.fillText(String(o.v),x,y+1);
    });
    $('#skL').textContent=(lvl+1)+'/3';
    $('#skS').textContent=solved;
    $('#skB').textContent=best||'—';
    if(phase==='end')$('#skM').textContent='النتيجة فوق — «العب تاني» تبدأ رحلة جديدة';
    else $('#skM').textContent=msg;
  };

  const showCard=()=>{
    if(cardShown)return;
    cardShown=true;
    const o=$('#shCard',el);if(o)o.remove();
    const t='كسبت!';
    const l1='حلّيت كل الألغاز التلاتة';
    const l2='خلصتهم في '+fmtT(runT);
    const l3='رسمت '+plR(moves)+' في الرحلة دي';
    const l4=wrong===0?'مغلطتش ولا مرة':'غلطت '+plT(wrong);
    const l5='أحسن وقت عندك: '+(bestT?fmtT(bestT):'—');
    cardInfo={t:t,l1:l1,l2:l2,l3:l3,l4:l4,l5:l5,s:l1+' · '+l2+' · '+l3+' · '+l4};
    const d=document.createElement('div');
    d.id='shCard';d.className='panel';
    d.style.cssText='margin:0 0 8px;text-align:center;padding:12px 8px';
    d.innerHTML='<div style="font-size:20px;font-weight:800;color:#69f0ae">'+t+'</div>'
      +'<div style="font-size:15px;margin-top:6px">'+l1+'</div>'
      +'<div style="font-size:13.5px;margin-top:3px">'+l2+'</div>'
      +'<div style="font-size:13.5px;margin-top:2px">'+l3+'</div>'
      +'<div style="font-size:13.5px;margin-top:2px">'+l4+'</div>'
      +'<div style="font-size:12.5px;color:#bda9ff;margin-top:3px">'+l5+'</div>'
      +'<div style="display:flex;gap:8px;margin-top:12px">'
      +'<button class="btn" id="shA" style="flex:1 1 0;white-space:nowrap;font-size:15px;padding:11px">العب تاني</button>'
      +'<button class="btn alt" id="shSh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:11px">شارك نتيجتك</button>'
      +'</div>';
    el.insertBefore(d,el.firstChild);
    const a=$('#shA',el);if(a)a.onclick=()=>startRun();
    const sh=$('#shSh',el);if(sh)sh.onclick=()=>shareResult('shikaku','شيكاكو · '+cardInfo.s);
  };

  const startRun=()=>{
    lvl=0;solved=0;moves=0;wrong=0;runT=0;t0=Date.now();cardShown=false;cardInfo=null;
    const oc=$('#shCard',el);if(oc)oc.remove();
    phase='play';newPuzzle();
  };

  const onSolved=()=>{
    solved++;
    if(solved>best){best=solved;store.set('skBest',best)}
    if(solved>=3){
      phase='end';runT=Math.round((Date.now()-t0)/1000);
      if(!bestT||runT<bestT){bestT=runT;store.set('skBestT',bestT)}
      msg='حلّيت كل الألغاز — شوف كارت النتيجة فوق';
      showCard();
    }else{phase='over';msg='قسمت الشبكة صح! دوس «لغز جديد» لللي بعده'}
    return true;
  };

  const isWin=()=>{
    let cnt=0;
    RECTS.forEach(q=>{cnt+=(q.r2-q.r1+1)*(q.c2-q.c1+1)});
    return cnt===N*N;
  };

  const tryRect=(r1,c1,r2,c2)=>{
    if(r1>r2){const t=r1;r1=r2;r2=t}
    if(c1>c2){const t=c1;c1=c2;c2=t}
    const area=(r2-r1+1)*(c2-c1+1);
    for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++){
      if(covered(r,c)){msg='فيه مستطيل تاني واقف في النص';return false}
    }
    const inside=clueIn(r1,c1,r2,c2);
    if(inside.length===0){msg='المستطيل لازم يكون فيه رقم';return false}
    if(inside.length>1){msg='المستطيل فيه أكتر من رقم — كل مستطيل فيه رقم واحد';return false}
    if(inside[0].v!==area){msg='الرقم '+inside[0].v+' مش قد عدد المربعات ('+area+')';return false}
    RECTS.push({r1,c1,r2,c2,v:inside[0].v});
    moves++;
    if(isWin())return onSolved();
    msg='تمام — كمّل باقي الشبكة';
    return true;
  };

  const tap=(r,c)=>{
    if(phase!=='play')return false;
    if(r<0||c<0||r>=N||c>=N)return false;
    if(!sel){sel={r,c};msg='دوس على المربع المقابل (الركن التاني)';paint();return true}
    if(sel.r===r&&sel.c===c){
      const cl=clueAt(r,c);
      if(cl&&cl.v===1){sel=null;const ok1=tryRect(r,c,r,c);if(!ok1)wrong++;paint();return ok1}
      sel=null;msg='شيلت الاختيار';paint();return true;
    }
    const a=sel;sel=null;
    const ok=tryRect(a.r,a.c,r,c);
    if(!ok)wrong++;
    paint();return ok;
  };

  const newPuzzle=()=>{
    if(phase==='over')lvl=Math.min(2,lvl+1);
    if(!gen()){msg='مش قادر أبني لغز — دوس تاني';paint();return false}
    if(phase!=='play')phase='play';
    paint();return true;
  };

  cv.addEventListener('pointerdown',e=>{
    const rc=cv.getBoundingClientRect();
    const x=(e.clientX-rc.left)*(W/rc.width),y=(e.clientY-rc.top)*(W/rc.height);
    const cs=CS();
    const c=Math.floor((x-PAD)/cs),r=Math.floor((y-PAD)/cs);
    tap(r,c);
  });
  $('#skN').onclick=()=>newPuzzle();
  $('#skU').onclick=()=>{if(RECTS.length){RECTS.pop();msg='شلت آخر مستطيل';sel=null;paint()}else{msg='مفيش حاجة أشيلها';paint()}};
  $('#skR').onclick=()=>{RECTS=[];sel=null;msg='مسحت كل المستطيلات';paint()};

  el.__sk={st:()=>({N,lvl,CLUES:CLUES.map(o=>({r:o.r,c:o.c,v:o.v})),SOL:SOL.map(o=>Object.assign({},o)),RECTS:RECTS.map(o=>Object.assign({},o)),sel,msg,phase,solved,best,bestT,moves,wrong,runT,cardShown}),
    tap:(r,c)=>tap(r,c),
    solve:()=>{RECTS=[];SOL.forEach(p=>{const cl=clueIn(p.r1,p.c1,p.r2,p.c2);RECTS.push({r1:p.r1,c1:p.c1,r2:p.r2,c2:p.c2,v:cl.length?cl[0].v:0})});
      const w=isWin();if(w){solved++;if(solved>best){best=solved;store.set('skBest',best)}if(solved>=3)phase='end';else phase='over';msg='حل صح'}else msg='مش حال';paint();return w},
    next:()=>newPuzzle(),reset:()=>startRun(),
    card:()=>{const c=document.getElementById('shCard');return c?c.textContent:''},
    info:()=>cardInfo,
    startRun:()=>startRun(),
    win:()=>isWin(),covered:(r,c)=>covered(r,c)};

  if(!gen())msg='مش قادر أبني لغز';
  window.__sh=el.__sk;
  paint();
});
