/* ===== جولة الحصان ===== */
add('knight','جولة الحصان','🐴','ألعاب ذكاء','لف بالحصان على كل خانات الرقعة مرة واحدة بس',el=>{
  const start=(N=6)=>{
    let path=[],won=false,stuck=false,anim=null,gave=false,sec=0,t0=null,locked=false,done=false;
    const SZ=340,PAD=10,CELL=(SZ-PAD*2)/N;
    const key='knbest'+N;
    const prevBest=+(store.get(key,0)||0);
    let best=prevBest,rec=false;
    const moves=k=>{if(k===undefined)return[];const r=Math.floor(k/N),c=k%N,v=new Set(path),o=[];for(const[a,b]of[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]]){const x=r+a,y=c+b;if(x>=0&&y>=0&&x<N&&y<N&&!v.has(x*N+y))o.push(x*N+y)}return o};
    const mmss=s=>{const m=Math.floor(s/60),r=s%60;return m+':'+(r<10?'0':'')+r};
    el.innerHTML=`<div id="knEnd" style="display:none"></div>
    <div class="panel" style="text-align:center;padding:8px 6px"><div id="knh"></div>
      <div style="margin-top:4px;font-size:13px;display:flex;justify-content:space-around;gap:6px">
        <span style="white-space:nowrap">اتزارت <b class="gold" id="knc">0</b> من ${N*N}</span>
        <span style="white-space:nowrap">الوقت <b id="knt">0:00</b></span>
        <span style="white-space:nowrap;font-size:12px">أسرع جولة <b class="gold" id="knb">—</b></span></div></div>
    <div style="display:flex;justify-content:center"><canvas id="kncv" width="${SZ}" height="${SZ}" style="width:100%;max-width:${SZ}px;height:auto;display:block;border-radius:14px;box-shadow:0 10px 26px #00000066;touch-action:manipulation"></canvas></div>
    <div class="row" style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:10px">
      <button class="btn sm alt" id="un" style="flex:1 1 40%;white-space:nowrap">↩ تراجع</button>
      <button class="btn sm alt" id="rs" style="flex:1 1 40%;white-space:nowrap">من الأول</button>
      <button class="btn sm alt" id="sz" style="flex:1 1 40%;white-space:nowrap">${N}×${N}</button>
      <button class="btn sm alt" id="gv" style="flex:1 1 40%;white-space:nowrap">استسلم</button></div>`;
    const cv=$('#kncv',el),c2=cv.getContext('2d');
    const rr=(x,y,w,h,r)=>{c2.beginPath();c2.moveTo(x+r,y);c2.arcTo(x+w,y,x+w,y+h,r);c2.arcTo(x+w,y+h,x,y+h,r);c2.arcTo(x,y+h,x,y,r);c2.arcTo(x,y,x+w,y,r);c2.closePath()};
    const xy=k=>[PAD+(k%N)*CELL,PAD+Math.floor(k/N)*CELL];
    const knight=(cx,cy,s)=>{
      c2.save();c2.translate(cx,cy);
      c2.fillStyle='rgba(0,0,0,.4)';c2.beginPath();c2.ellipse(0,s*0.44,s*0.34,s*0.12,0,0,7);c2.fill();
      const g2=c2.createLinearGradient(0,-s*0.5,0,s*0.5);g2.addColorStop(0,'#ffe9a8');g2.addColorStop(.5,'#f5c23c');g2.addColorStop(1,'#c8860b');
      c2.fillStyle=g2;c2.strokeStyle='#7a5200';c2.lineWidth=Math.max(1.2,s*0.05);
      const B=[[-0.34,0.44],[0.34,0.44],[0.32,0.28],[-0.32,0.28]];
      c2.beginPath();B.forEach((q,i)=>i?c2.lineTo(q[0]*s,q[1]*s):c2.moveTo(q[0]*s,q[1]*s));c2.closePath();
      c2.fill();c2.stroke();
      c2.beginPath();
      c2.moveTo(-0.16*s,0.30*s);
      c2.lineTo(0.16*s,0.30*s);
      c2.bezierCurveTo(0.16*s,-0.02*s,0.12*s,-0.20*s,0.06*s,-0.32*s);
      c2.bezierCurveTo(0.00*s,-0.44*s,-0.06*s,-0.50*s,-0.12*s,-0.52*s);
      c2.lineTo(-0.16*s,-0.42*s);
      c2.bezierCurveTo(-0.22*s,-0.36*s,-0.26*s,-0.30*s,-0.34*s,-0.24*s);
      c2.bezierCurveTo(-0.42*s,-0.18*s,-0.44*s,-0.08*s,-0.36*s,-0.04*s);
      c2.bezierCurveTo(-0.28*s,0.00*s,-0.20*s,-0.02*s,-0.16*s,0.04*s);
      c2.bezierCurveTo(-0.16*s,0.14*s,-0.16*s,0.22*s,-0.16*s,0.30*s);
      c2.closePath();
      c2.fill();c2.stroke();
      c2.fillStyle='#5a3a00';c2.beginPath();c2.arc(-0.26*s,-0.20*s,0.045*s,0,7);c2.fill();
      c2.restore();
    };
    const paint=()=>{
      c2.clearRect(0,0,SZ,SZ);
      const bg=c2.createLinearGradient(0,0,SZ,SZ);bg.addColorStop(0,'#3a2a18');bg.addColorStop(1,'#1d1409');
      c2.fillStyle=bg;rr(0,0,SZ,SZ,14);c2.fill();
      c2.strokeStyle='rgba(255,213,74,.5)';c2.lineWidth=3;rr(2,2,SZ-4,SZ-4,12);c2.stroke();
      const cur=path.length?path[path.length-1]:-1;
      const opts=path.length?moves(cur):[];
      const order={};path.forEach((k,i)=>order[k]=i+1);
      for(let k=0;k<N*N;k++){
        const p=xy(k),dark=(Math.floor(k/N)+k%N)%2===1;
        const g2=c2.createLinearGradient(p[0],p[1],p[0]+CELL,p[1]+CELL);
        if(dark){g2.addColorStop(0,'#6b4a2e');g2.addColorStop(1,'#4d3320')}
        else{g2.addColorStop(0,'#f0e2c4');g2.addColorStop(1,'#d8c39c')}
        c2.fillStyle=g2;c2.fillRect(p[0],p[1],CELL,CELL);
        if(order[k]){
          c2.fillStyle=won?'rgba(255,213,74,.6)':'rgba(74,47,189,.62)';
          c2.fillRect(p[0],p[1],CELL,CELL);
        }
        c2.strokeStyle='rgba(0,0,0,.25)';c2.lineWidth=1;c2.strokeRect(p[0]+.5,p[1]+.5,CELL-1,CELL-1);
        if(order[k]&&k!==cur){
          c2.fillStyle=won?'#3a2600':'#ffe9a8';
          c2.font='bold '+Math.round(CELL*0.36)+'px system-ui,sans-serif';
          c2.textAlign='center';c2.textBaseline='middle';c2.direction='ltr';
          c2.fillText(String(order[k]),p[0]+CELL/2,p[1]+CELL/2+1);
        }
      }
      if(path.length&&!won){
        for(const k of opts){const p=xy(k);
          c2.strokeStyle='rgba(102,187,106,.95)';c2.lineWidth=2.5;
          rr(p[0]+4,p[1]+4,CELL-8,CELL-8,CELL*0.22);c2.stroke();
          c2.fillStyle='rgba(102,187,106,.95)';c2.beginPath();c2.arc(p[0]+CELL/2,p[1]+CELL/2,CELL*0.09,0,7);c2.fill()}
      }
      if(path.length&&!won&&cur>=0){
        const p=xy(cur);
        c2.strokeStyle='#ffd54a';c2.lineWidth=3.5;rr(p[0]+2.5,p[1]+2.5,CELL-5,CELL-5,CELL*0.22);c2.stroke();
        const gr=c2.createRadialGradient(p[0]+CELL/2,p[1]+CELL/2,CELL*0.1,p[0]+CELL/2,p[1]+CELL/2,CELL*0.75);
        gr.addColorStop(0,'rgba(255,213,74,.35)');gr.addColorStop(1,'rgba(255,213,74,0)');
        c2.fillStyle=gr;rr(p[0],p[1],CELL,CELL,CELL*0.2);c2.fill();
      }
      if(anim){
        const a=xy(anim.from),b=xy(anim.to),t=anim.f/8;
        const cx=a[0]+(b[0]-a[0])*t+CELL/2, cy=a[1]+(b[1]-a[1])*t+CELL/2-Math.sin(Math.PI*t)*CELL*0.75;
        knight(cx,cy,CELL*0.82);
      }else if(cur>=0){
        const p=xy(cur);knight(p[0]+CELL/2,p[1]+CELL/2,CELL*0.82);
      }
    };
    const hudT=()=>{const t=$('#knt',el);if(t)t.textContent=mmss(sec);const b=$('#knb',el);if(b)b.textContent=(best>0)?mmss(best):'—'};
    const checkWin=()=>{
      won=path.length===N*N;
      stuck=path.length>0&&!won&&!moves(path[path.length-1]).length;
      const cnt=$('#knc',el);if(cnt)cnt.textContent=path.length;
      const h=$('#knh',el);
      if(h){
        if(won)h.innerHTML='<b class="big gold">برافو! لفيت على كل الخانات</b>';
        else if(stuck)h.innerHTML='<b class="bad big">اتحاصر الحصان!</b> <span class="muted">دوس تراجع</span>';
        else h.innerHTML='<span class="muted">'+(path.length?'كمّل من الخانات الخضرا':'دوس على أي خانة تبدأ منها')+'</span>';
      }
    };

    const recLine=()=>rec?'أسرع جولة ليك':(prevBest>0?'أسرع جولة قبل كده: '+mmss(prevBest):'لسه مفيش جولة مسجلة');
    const shareLine=()=>won
      ?('جولة الحصان: لفّيت على '+N*N+' خانة في '+mmss(sec)+' في الفحل جيمنج')
      :('جولة الحصان: وصلت لـ'+path.length+' خانة من '+N*N+' في الفحل جيمنج');
    const hideCard=()=>{const c=$('#knEnd',el);if(c){c.style.display='none';c.innerHTML=''}};
    const showCard=()=>{
      const c=$('#knEnd',el);
      if(!c)return;
      const ver=won?(sec<=(N===6?150:70)?'سريع جداً':(sec<=(N===6?360:180)?'وقت معقول':'خد وقتك')):'وقفة قبل الآخر';
      c.innerHTML='<div class="panel" style="padding:14px;text-align:center;margin-bottom:10px">'+
        '<div class="big gold">'+(won?'خلصت الرقعة':'وقفت قبل ما تخلص')+'</div>'+
        '<div class="big" style="margin-top:2px">'+ver+'</div>'+
        '<div class="big gold" style="margin-top:2px">'+(won?('الوقت: '+mmss(sec)):('لفّيت على '+path.length+' من '+N*N))+'</div>'+
        '<div style="margin-top:4px;font-size:13px">الرقعة '+N+'×'+N+'</div>'+
        '<div style="margin-top:4px;font-size:13px">'+recLine()+'</div>'+
        '<div class="row" style="gap:8px;margin-top:10px">'+
          '<button class="btn" id="knAg" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'+
          '<button class="btn alt" id="knSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
        '</div></div>';
      c.style.display='';
      const hh=$('#knh',el);if(hh)hh.style.display='none';
      const a=$('#knAg',el);if(a)a.onclick=()=>start(N);
      const s=$('#knSh',el);if(s)s.onclick=()=>shareResult('knight',shareLine());
      try{window.scrollTo(0,0)}catch(x){}
    };

    const finish=isWin=>{
      done=true;
      if(isWin&&sec>0&&(prevBest<=0||sec<prevBest)){rec=true;best=sec;try{store.set(key,sec)}catch(e){}}
      hudT();
      if(isWin){try{beep(900,.2)}catch(e){}try{confetti()}catch(e){}}
      paint();showCard();
    };

    const tickT=()=>{if(!t0||locked||done)return;sec=Math.floor((Date.now()-t0)/1000);hudT()};
    every(1000,tickT);

    const tap=k=>{
      if(won||anim||gave)return;
      if(!path.length){path.push(k);if(!t0){t0=Date.now();if(!locked)sec=0}}
      else if(moves(path[path.length-1]).includes(k)){
        const from=path[path.length-1];path.push(k);beep(450,.03);
        anim={from,to:k,f:0};
        let f=0;
        const step=()=>{f++;anim.f=Math.min(f,8);paint();
          if(f<8)later(16,step);else{anim=null;paint();checkWin();if(won)finish(true)}};
        step();checkWin();return;
      } else return;
      beep(450,.03);paint();checkWin();
    };
    cv.addEventListener('click',e=>{
      const q=cv.getBoundingClientRect(),sc=SZ/q.width;
      const x=(e.clientX-q.left)*sc,y=(e.clientY-q.top)*sc;
      const c=Math.floor((x-PAD)/CELL),r=Math.floor((y-PAD)/CELL);
      if(r<0||r>=N||c<0||c>=N)return;tap(r*N+c);
    });
    const giveUp=()=>{if(won||gave)return;gave=true;done=true;checkWin();finish(false)};
    listen($('#un',el),'click',()=>{if(anim||gave)return;path.pop();checkWin();paint()});
    listen($('#rs',el),'click',()=>start(N));
    listen($('#sz',el),'click',()=>start(N===6?5:6));
    listen($('#gv',el),'click',giveUp);

    window.__kn=()=>({tap,N:()=>N,won:()=>won,stuck:()=>stuck,path:()=>path,moves,anim:()=>!!anim,
      gave:()=>gave,time:()=>sec,best:()=>best,prevBest:()=>prevBest,rec:()=>rec,setSec:v=>{sec=v;locked=true;hudT()},
      cell:k=>{const p=xy(k);return [p[0]+CELL/2,p[1]+CELL/2]},
      setPath:p=>{path=p.slice();checkWin();paint()},
      giveUp,startSize:n=>start(n||N),mmss,
      card:()=>{const c=$('#knEnd',el);return !!c&&c.style.display!=='none'},
      cardText:()=>{const c=$('#knEnd',el);return c?c.textContent:''},
      cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='knEnd',
      hasShare:()=>!!$('#knSh',el),
      share:()=>{const b=$('#knSh',el);if(b){b.click();return true}return false},
      again:()=>{const b=$('#knAg',el);if(b){b.click();return true}return false},
      restartBtn:()=>$('#rs',el),giveBtn:()=>$('#gv',el),
      hud:()=>({c:$('#knc',el)?$('#knc',el).textContent:'',t:$('#knt',el)?$('#knt',el).textContent:'',b:$('#knb',el)?$('#knb',el).textContent:''}),
      msgShown:()=>{const h=$('#knh',el);return !!h&&h.style.display!=='none'},
      msg:()=>$('#knh',el)?$('#knh',el).textContent:'',
      canvas:()=>cv,clientOf:k=>{const p=xy(k),r=cv.getBoundingClientRect();return{x:r.left+(p[0]+CELL/2)*r.width/SZ,y:r.top+(p[1]+CELL/2)*r.height/SZ}}});
    checkWin();hudT();paint();
  };
  start();
});
