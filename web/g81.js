/* ===== الضفادع القفّازة ===== */
add('frogs','الضفادع القفّازة','🐸','ألعاب ذكاء','بدّل مكان الضفادع الخضرا والحمرا',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=v=>String(v).split('').map(c=>(AR[+c]===undefined?c:AR[+c])).join('');
  const start=(k=3)=>{
    let a=[...Array(k).fill(1),0,...Array(k).fill(2)],moves=0,won=false,anim=null,ripple=null;
    const min=(k+1)*(k+1)-1;
    let best=store.get('frogbest'+k,0)||0;
    const prevBest=best;
    let wins=store.get('frogwins'+k,0)||0;
    let rec=false,ended=false,lastWin=false;
    const n=2*k+1,SZ=340,SW=136,PADX=8,GAP=3,PW=(SZ-PADX*2-GAP*(n-1))/n,CY=82;
    const can=i=>{if(a[i]===0)return false;const d=a[i]===1?1:-1;return(a[i+d]===0)||(a[i+d]!==undefined&&a[i+d]!==0&&a[i+2*d]===0)};
    const goal=()=>a.slice(0,k).every(x=>x===2)&&a[k]===0&&a.slice(k+1).every(x=>x===1);
    const stuck=()=>!a.some((_,i)=>can(i));
    el.innerHTML=`<div id="frEnd" style="display:none"></div>
    <div class="panel row" style="justify-content:space-around"><span>حركات <b class="gold big" id="frm">٠</b></span><span>أقل عدد <b class="gold big">${ar(min)}</b></span><span>أفضل <b class="gold big" id="frb">${prevBest?ar(prevBest):'—'}</b></span></div><div style="display:flex;justify-content:center"><canvas id="frcv" width="${SZ}" height="${SW}" style="width:100%;max-width:${SZ}px;height:auto;display:block;border-radius:16px;box-shadow:0 10px 26px #00000066;touch-action:manipulation"></canvas></div><div id="frw" style="margin-top:8px"></div><p class="muted" style="text-align:center;margin:6px 0 0">الخضرا بتمشي يمين بس، والحمرا شمال بس. الضفدعة تخطو خطوة للفاضي أو تنط فوق واحدة قدامها. بدّل أماكن الفريقين.</p><div class="row" style="justify-content:center;gap:6px"><button class="btn alt" id="rs">من الأول</button><button class="btn" id="up">${k<5?'زوّد الضفادع ('+ar(k+1)+' لكل فريق)':'مستوى أصعب مفيش'}</button>${k>2?'<button class="btn alt" id="dn">أسهل</button>':''}</div>`;
    const cv=$('#frcv'),c2=cv.getContext('2d');
    const px=i=>PADX+i*(PW+GAP);
    const ctr=i=>[px(i)+PW/2,CY];
    const rr=(x,y,w,h,r)=>{c2.beginPath();c2.moveTo(x+r,y);c2.arcTo(x+w,y,x+w,y+h,r);c2.arcTo(x+w,y+h,x,y+h,r);c2.arcTo(x,y+h,x,y,r);c2.arcTo(x,y,x+w,y,r);c2.closePath()};
    const pad=(cx,cy,r)=>{
      c2.fillStyle='rgba(0,0,0,.35)';c2.beginPath();c2.ellipse(cx,cy+r*0.22,r,r*0.42,0,0,7);c2.fill();
      const g2=c2.createLinearGradient(cx,cy-r,cx,cy+r);
      g2.addColorStop(0,'#4fb06d');g2.addColorStop(1,'#1f6b3c');
      c2.fillStyle=g2;c2.beginPath();c2.ellipse(cx,cy,r,r*0.42,0,0,7);c2.fill();
      c2.strokeStyle='rgba(180,255,200,.45)';c2.lineWidth=1.4;c2.stroke();
      c2.fillStyle='#0d3a4d';c2.beginPath();
      c2.moveTo(cx,cy);c2.lineTo(cx+r*0.9,cy-r*0.14);c2.lineTo(cx+r*0.86,cy+r*0.1);c2.closePath();c2.fill();
    };
    const frog=(cx,cy,s,team,facing)=>{
      c2.save();c2.translate(cx,cy);c2.scale(facing,1);
      c2.fillStyle='rgba(0,0,0,.3)';c2.beginPath();c2.ellipse(0,s*0.34,s*0.34,s*0.1,0,0,7);c2.fill();
      const body=c2.createLinearGradient(0,-s*0.4,0,s*0.4);
      if(team===1){body.addColorStop(0,'#63e08c');body.addColorStop(1,'#1f8f4e')}
      else{body.addColorStop(0,'#ff8a7a');body.addColorStop(1,'#c03a34')}
      c2.fillStyle=body;
      c2.beginPath();c2.ellipse(0,s*0.06,s*0.33,s*0.28,0,0,7);c2.fill();
      c2.beginPath();c2.ellipse(0,-s*0.16,s*0.27,s*0.20,0,0,7);c2.fill();
      c2.strokeStyle=team===1?'#0f5c33':'#8c2620';c2.lineWidth=Math.max(1,s*0.05);
      c2.beginPath();c2.moveTo(-s*0.26,s*0.26);c2.lineTo(-s*0.34,s*0.34);c2.moveTo(s*0.26,s*0.26);c2.lineTo(s*0.34,s*0.34);c2.stroke();
      const ex=s*0.13,ey=-s*0.30;
      c2.fillStyle='#ffffff';c2.beginPath();c2.arc(-ex,ey,s*0.095,0,7);c2.fill();c2.beginPath();c2.arc(ex,ey,s*0.095,0,7);c2.fill();
      c2.fillStyle='#101820';c2.beginPath();c2.arc(-ex+s*0.02,ey,s*0.045,0,7);c2.fill();c2.beginPath();c2.arc(ex+s*0.02,ey,s*0.045,0,7);c2.fill();
      c2.restore();
    };
    const paint=()=>{
      c2.clearRect(0,0,SZ,SW);
      const bg=c2.createLinearGradient(0,0,0,SW);bg.addColorStop(0,'#0d3f5c');bg.addColorStop(1,'#06202f');
      c2.fillStyle=bg;rr(0,0,SZ,SW,16);c2.fill();
      c2.strokeStyle='rgba(140,220,255,.18)';c2.lineWidth=2;
      for(let y=18;y<SW;y+=26){c2.beginPath();for(let x=6;x<SZ-6;x+=8){c2.lineTo(x,y+Math.sin((x+y)/26)*2.2)}c2.stroke()}
      c2.strokeStyle=won?'rgba(255,213,74,.9)':'rgba(140,220,255,.25)';c2.lineWidth=won?4:2;rr(1,1,SZ-2,SW-2,15);c2.stroke();
      for(let i=0;i<n;i++)pad(ctr(i)[0],CY,PW*0.56);
      if(ripple){
        const c=ctr(ripple.i);
        c2.strokeStyle='rgba(200,245,255,'+(0.75*(1-ripple.f/8)).toFixed(2)+')';c2.lineWidth=2.5;
        c2.beginPath();c2.ellipse(c[0],CY+4,PW*0.3+ripple.f*3,PW*0.12+ripple.f*1.4,0,0,7);c2.stroke();
      }
      for(let i=0;i<n;i++){
        if(!a[i])continue;
        if(anim&&anim.from===i)continue;
        const c=ctr(i);frog(c[0],CY-PW*0.18,PW*1.0,a[i],a[i]===1?1:-1);
      }
      if(anim){
        const p0=ctr(anim.from),p1=ctr(anim.to),t=anim.t;
        const cx=p0[0]+(p1[0]-p0[0])*t, cy=CY-PW*0.18-Math.sin(Math.PI*t)*PW*0.8;
        frog(cx,cy,PW*1.0,anim.v,anim.v===1?1:-1);
      }
    };
    const recLine=()=>{
      if(rec)return '🏆 رقم جديد';
      return prevBest>0?('أفضل رقم قبل كده: '+ar(prevBest)+' حركة'):'لسه مفيش رقم للمستوى ده';
    };
    const shareLine=()=>'لعبت «الضفادع القفّازة» 🐸\n'+(lastWin?('نجحت في '+ar(moves)+' حركة'):('اتعلقت بعد '+ar(moves)+' حركة'))+
      ' · المستوى '+ar(k)+' لكل فريق'+(rec?'\n🏆 رقم جديد':'');

    const endAll=winFlag=>{
      if(ended)return;
      ended=true;lastWin=!!winFlag;rec=false;
      if(winFlag){
        wins++;
        try{store.set('frogwins'+k,wins)}catch(e){}
        if(!prevBest||moves<prevBest){best=moves;rec=true;try{store.set('frogbest'+k,moves)}catch(e){}}
      }
      const c=$('#frEnd');
      if(c){
        c.innerHTML='<div class="panel" style="padding:14px;text-align:center;margin-bottom:10px">'+
          '<div class="big '+(winFlag?'good':'bad')+'">'+(winFlag?'نجحت':'اتعلقت')+'</div>'+
          '<div style="margin-top:6px;font-size:15px">حركات: <b class="gold">'+ar(moves)+'</b></div>'+
          '<div class="muted" style="margin-top:4px">أقل عدد ممكن: <b class="gold">'+ar(min)+'</b></div>'+
          '<div class="muted" style="margin-top:2px">المستوى: '+ar(k)+' ضفادع لكل فريق</div>'+
          '<div class="muted" style="margin-top:2px">نجحت في المستوى ده: <b class="gold">'+ar(wins)+'</b> مرة</div>'+
          '<div class="muted" style="margin-top:2px">'+recLine()+'</div>'+
          '<div class="row" style="gap:8px;margin-top:10px">'+
            '<button class="btn" id="frAg" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'+
            '<button class="btn alt" id="frSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
          '</div></div>';
        c.style.display='';
        const b1=$('#frAg');if(b1)b1.onclick=()=>start(k);
        const b2=$('#frSh');if(b2)b2.onclick=()=>shareResult('frogs',shareLine());
      }
      sync();paint();
      try{window.scrollTo(0,0)}catch(e){}
    };

    const sync=()=>{
      const m=$('#frm');if(m)m.textContent=ar(moves);
      const bb=$('#frb');if(bb)bb.textContent=(prevBest||(rec?moves:0))?ar(Math.max(prevBest,rec?moves:0)):'—';
      const w=$('#frw');
      if(w){
        if(ended)w.innerHTML='';
        else if(stuck())w.innerHTML='<div class="panel pop" style="padding:10px;text-align:center"><div class="big bad">اتعلقت! مفيش حركة</div><div class="muted">جرّب تاني</div></div>';
        else w.innerHTML='';
      }
    };
    const hop=i=>{
      if(won||ended||anim||!can(i))return;
      const d=a[i]===1?1:-1,j=a[i+d]===0?i+d:i+2*d,v=a[i];
      a[j]=v;a[i]=0;moves++;beep(500,.04);
      anim={from:i,to:j,v,t:0};ripple=null;
      let f=0;
      const step=()=>{f++;anim.t=Math.min(f/8,1);paint();
        if(f<8)later(16,step);else{
          anim=null;ripple={i:j,f:0};
          let r=0;const rstep=()=>{r++;ripple.f=Math.min(r,8);paint();if(r<8)later(24,rstep);else ripple=null};
          rstep();
          if(goal()){won=true;beep(900,.3);endAll(true)}
          else if(stuck())endAll(false);
          sync();
        }};
      step();
    };

    const goalState=()=>[...Array(k).fill(2),0,...Array(k).fill(1)].join('');
    const solveMove=()=>{
      const gs=goalState(),s0=a.join('');
      if(s0===gs)return -1;
      const first={};first[s0]=null;
      let q=[s0],guard=0;
      while(q.length&&guard++<4000){
        const nq=[];
        for(const s of q){
          const arr=s.split('').map(Number);
          for(let i=0;i<arr.length;i++){
            if(!arr[i])continue;
            const d=arr[i]===1?1:-1;
            let j=-1;
            if(arr[i+d]===0)j=i+d;
            else if(arr[i+d]!==undefined&&arr[i+2*d]===0)j=i+2*d;
            if(j<0)continue;
            const b=arr.slice();b[j]=b[i];b[i]=0;
            const ns=b.join('');
            if(ns in first)continue;
            first[ns]=(s===s0)?i:first[s];
            if(ns===gs)return first[ns];
            nq.push(ns);
          }
        }
        q=nq;
      }
      return -1;
    };
    const moveNow=i=>{
      if(won||ended||!can(i))return false;
      const d=a[i]===1?1:-1,j=a[i+d]===0?i+d:i+2*d;
      a[j]=a[i];a[i]=0;moves++;
      if(goal()){won=true;beep(900,.3);endAll(true)}
      else if(stuck())endAll(false);
      sync();paint();return true;
    };

    cv.addEventListener('click',e=>{
      const q=cv.getBoundingClientRect(),sc=SZ/q.width;
      const x=(e.clientX-q.left)*sc,y=(e.clientY-q.top)*sc;
      if(y<CY-PW*1.1||y>CY+PW*0.7)return;
      const i=Math.floor((x-PADX)/(PW+GAP));
      if(i<0||i>=n)return;hop(i);
    });
    $('#rs').onclick=()=>start(k);
    if(k<5)$('#up').onclick=()=>start(k+1);else $('#up').disabled=true;
    if($('#dn'))$('#dn').onclick=()=>start(k-1);
    window.__fr=()=>({
      st:()=>({moves,won,ended,k,min,best,prevBest,wins,rec,a:a.slice()}),
      a:()=>a.slice(),moves:()=>moves,won:()=>won,ended:()=>ended,k:()=>k,min:()=>min,
      best:()=>best,prevBest:()=>prevBest,wins:()=>wins,rec:()=>rec,n:()=>n,
      can:i=>can(i),stuck:()=>stuck(),
      hop:i=>{hop(i);return true},
      move:i=>moveNow(i),
      hint:()=>solveMove(),
      solveAll:()=>{let g=0;while(!won&&!ended&&g++<60){const i=solveMove();if(i<0)break;if(!moveNow(i))break}return {won:won,ended:ended,moves:moves}},
      cell:i=>ctr(i),
      setLevel:nk=>{start(nk);return true},
      restart:()=>{start(k);return true},
      finish:w=>{endAll(!!w);return true},
      card:()=>{const c=$('#frEnd');return !!c&&c.style.display!=='none'},
      cardText:()=>{const c=$('#frEnd');return c?c.textContent:''},
      cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='frEnd',
      hasShare:()=>!!$('#frSh'),
      share:()=>{const b=$('#frSh');if(b)b.click();return true},
      shareLine:()=>shareLine(),recLine:()=>recLine(),
      hud:()=>{const a1=$('#frm'),b1=$('#frb');return (a1?a1.textContent:'-')+'|'+(b1?b1.textContent:'-')},
      render:()=>{sync();paint();return true}
    });
    sync();paint();
  };
  start();
});
