/* ===== اطلع العربية ===== */
add('unblock','اطلع العربية','🚗','ألعاب ذكاء','حرّك العربيات بالسحب وفضّي الطريق للعربية الحمرا عشان تخرج من الباب اليمين. ١٠ مراحل، كل واحدة ليها أقل عدد حركات معروف',el=>{
  const LV=[{"m":3,"c":[[2,2,2,1],[0,1,2,0],[4,2,3,1],[1,4,2,0],[3,2,2,1],[4,0,2,0],[0,2,3,1],[1,0,2,0]],"s":[[2,1],[3,3],[0,4]]},{"m":5,"c":[[2,0,2,1],[0,0,2,1],[5,4,2,1],[2,2,2,0],[2,3,2,0],[0,3,2,0],[2,4,2,0],[5,2,2,1],[2,5,2,0],[1,1,2,1],[3,0,2,1],[5,0,2,1]],"s":[[3,3],[4,3],[6,0],[8,0],[0,4]]},{"m":9,"c":[[2,0,2,1],[1,0,2,1],[3,2,2,0],[2,4,2,0],[4,0,2,0],[3,0,2,1],[0,2,2,1],[4,1,2,0],[2,3,2,0],[4,3,3,1],[0,4,2,0],[5,3,2,1]],"s":[[6,0],[2,0],[8,0],[0,2],[5,2],[7,2],[9,1],[3,3],[0,4]]},{"m":11,"c":[[2,0,2,1],[1,2,2,0],[3,1,2,0],[0,3,2,0],[2,3,2,0],[0,5,3,0],[5,0,2,1],[4,3,2,1],[0,4,2,0]],"s":[[1,0],[7,4],[4,3],[0,2],[2,0],[0,1],[4,2],[7,1],[4,3],[5,3],[0,4]]},{"m":15,"c":[[2,0,2,1],[4,1,2,1],[4,0,2,0],[1,5,2,0],[0,2,3,0],[4,4,2,0],[5,2,2,1],[2,3,2,0],[0,0,2,1],[0,4,2,0]],"s":[[3,0],[5,2],[1,3],[6,3],[4,3],[0,1],[7,0],[8,1],[2,0],[0,0],[4,1],[1,0],[4,3],[5,3],[0,4]]},{"m":18,"c":[[2,0,2,1],[1,1,2,1],[2,5,2,0],[2,2,2,0],[4,0,3,1],[3,4,2,0],[1,3,2,1],[2,3,3,0],[5,2,2,1],[0,0,2,0]],"s":[[5,2],[6,4],[7,1],[4,3],[3,3],[0,1],[8,1],[9,3],[0,0],[1,0],[3,0],[0,1],[9,2],[4,0],[2,3],[5,3],[7,3],[0,4]]},{"m":19,"c":[[3,0,2,1],[1,4,2,0],[2,0,2,1],[0,4,2,1],[1,3,2,0],[1,1,2,1],[0,1,2,1],[5,0,3,1],[2,2,3,0],[0,0,2,0],[1,5,3,0],[4,3,2,1]],"s":[]},{"m":20,"c":[[2,0,2,1],[3,2,2,0],[3,5,2,0],[0,4,3,0],[1,2,2,0],[3,0,3,0],[1,3,2,0],[0,0,2,1],[3,1,2,0],[5,2,3,1],[3,3,2,1],[0,5,2,0]],"s":[[9,3],[1,4],[10,2],[3,1],[11,1],[7,4],[4,0],[6,0],[0,2],[5,0],[8,0],[0,1],[10,0],[1,3],[6,3],[7,3],[9,1],[3,3],[11,0],[0,4]]},{"m":20,"c":[[2,0,2,1],[1,5,2,0],[3,0,2,0],[2,2,2,0],[1,0,2,1],[4,5,2,0],[0,0,3,1],[1,4,3,0],[1,3,3,0],[0,3,2,1],[4,1,2,1],[5,2,3,1]],"s":[]},{"m":21,"c":[[4,0,2,1],[2,4,3,0],[4,2,2,0],[5,3,2,1],[1,1,3,1],[0,0,2,0],[2,3,3,0],[2,0,2,1],[0,4,2,1],[0,2,2,1],[1,5,2,0],[3,1,2,1]],"s":[]}];

  const N=6,CS=50,PW=N*CS+14,COL=['#42a5f5','#66bb6a','#ffd54a','#ab47bc','#ff9800','#26c6da','#8d6e63','#9ccc65','#ec407a','#78909c','#7e57c2'];
  const lvl=Math.min(LV.length-1,store.get('ublvl',0));
  const D=LV[lvl];const cars=D.c.map(([r,c,l,h])=>({r,c,l,h}));const pos=cars.map(k=>k.h?k.c:k.r);let moves=0,won=false,drag=null,exitX=null;
  const best=store.get('ubbest_'+lvl,0);let hist=[];
  el.innerHTML=`<div class="row" style="flex-wrap:wrap">${LV.map((_,i)=>`<button class="tab ${i===lvl?'on':''}" data-n="${i}">${i+1}</button>`).join('')}</div><div class="panel row" style="justify-content:space-around"><span>الحركات <b class="gold big" id="um">0</b></span><span>أقل عدد ممكن <b class="good big">${D.m}</b></span><span>أحسن نتيجتك <b class="gold big">${best||'—'}</b></span></div><div style="display:flex;justify-content:center"><canvas id="ub" width="${PW*2}" height="${N*CS*2}" style="width:100%;max-width:${PW}px;height:auto;display:block;touch-action:none"></canvas></div><div class="panel" id="umsg" style="text-align:center;min-height:22px">اسحب العربيات في اتجاهها. العربية الحمرا لازم تخرج من اليمين</div><div class="row" style="justify-content:center;gap:8px"><button class="btn sm alt" id="uh">تلميح</button><button class="btn sm alt" id="uz" disabled>تراجع</button><button class="btn sm alt" id="ur">من الأول</button></div>`;
  $$('[data-n]',el).forEach(b=>b.onclick=()=>{store.set('ublvl',+b.dataset.n);openGame('unblock')});$('#ur').onclick=()=>openGame('unblock');$('#uh').onclick=()=>hint();
  const cv=$('#ub'),g=cv.getContext('2d');
  const bg=(()=>{const o=document.createElement('canvas');o.width=PW*2;o.height=N*CS*2;const q=o.getContext('2d');q.scale(2,2);
    q.fillStyle='#10091f';q.fillRect(0,0,PW,N*CS);
    const gr=q.createLinearGradient(0,0,0,N*CS);gr.addColorStop(0,'#3a3f4b');gr.addColorStop(1,'#262a33');q.fillStyle=gr;q.beginPath();q.roundRect(0,0,N*CS,N*CS,10);q.fill();
    q.strokeStyle='rgba(255,255,255,.07)';q.lineWidth=1;for(let i=1;i<N;i++){q.beginPath();q.moveTo(i*CS,0);q.lineTo(i*CS,N*CS);q.stroke();q.beginPath();q.moveTo(0,i*CS);q.lineTo(N*CS,i*CS);q.stroke()}
    q.setLineDash([8,8]);q.strokeStyle='rgba(255,213,74,.35)';q.lineWidth=2;q.beginPath();q.moveTo(0,2*CS+CS/2);q.lineTo(N*CS,2*CS+CS/2);q.stroke();q.setLineDash([]);
    q.strokeStyle='#8a93a6';q.lineWidth=3;q.beginPath();q.moveTo(N*CS,0);q.lineTo(N*CS-0,2*CS+4);q.moveTo(N*CS,3*CS-4);q.lineTo(N*CS,N*CS);q.stroke();
    q.fillStyle='#43a047';q.fillRect(N*CS+1,2*CS+4,10,CS-8);q.fillStyle='#fff';q.beginPath();q.moveTo(N*CS+3,2*CS+CS/2-6);q.lineTo(N*CS+9,2*CS+CS/2);q.lineTo(N*CS+3,2*CS+CS/2+6);q.fill();return o})();
  const grid=()=>{const gg=Array.from({length:N},()=>Array(N).fill(-1));cars.forEach((k,i)=>{for(let j=0;j<k.l;j++){const r=k.h?k.r:pos[i]+j,c=k.h?pos[i]+j:k.c;gg[r][c]=i}});return gg};
  const range=i=>{const gg=grid(),k=cars[i];let lo=pos[i],hi=pos[i];const at=p=>k.h?gg[k.r][p]:gg[p][k.c];
    while(lo-1>=0&&(at(lo-1)===-1))lo--;while(hi+k.l<N&&(at(hi+k.l)===-1))hi++;return [lo,hi]};
  let hintCar=-1,hintDir=0,hintUntil=0;
  const solveHint=()=>{
    const key=p=>p.join(','),goal=p=>p[0]===4;
    const start=pos.slice();if(goal(start))return null;
    const seen=new Set([key(start)]),q=[start],prev=new Map(),mvOf=new Map();
    let head=0,nodes=0;
    while(head<q.length&&nodes<120000){
      const st=q[head++];nodes++;
      const gg=Array.from({length:N},()=>Array(N).fill(-1));
      for(let i=0;i<cars.length;i++){const k=cars[i];for(let j=0;j<k.l;j++){const r=k.h?k.r:st[i]+j,c=k.h?st[i]+j:k.c;if(r<0||c<0||r>=N||c>=N)continue;gg[r][c]=i}}
      for(let i=0;i<cars.length;i++){
        const k=cars[i];let lo=st[i],hi=st[i];
        const at=p=>k.h?gg[k.r][p]:gg[p][k.c];
        while(lo-1>=0&&at(lo-1)===-1)lo--;
        while(hi+k.l<N&&at(hi+k.l)===-1)hi++;
        for(let p=lo;p<=hi;p++){
          if(p===st[i])continue;
          const ns=st.slice();ns[i]=p;const kk=key(ns);
          if(seen.has(kk))continue;
          seen.add(kk);q.push(ns);prev.set(kk,key(st));mvOf.set(kk,{i,p});
          if(goal(ns)){
            let cur=kk,mv=mvOf.get(kk);
            while(prev.get(cur)!==key(start)){cur=prev.get(cur);mv=mvOf.get(cur)}
            return mv;
          }
        }
      }
    }
    return null;
  };
  const hintLoop=()=>{if(hintCar<0)return;if(performance.now()>hintUntil){hintCar=-1;paint();return}paint();later(90,hintLoop)};
  const hint=()=>{
    if(won)return;
    const mv=solveHint();
    if(!mv){$('#umsg').innerHTML='<b class="bad">مفيش حل من الوضع ده — دوس «من الأول»</b>';return}
    hintCar=mv.i;hintDir=Math.sign(mv.p-pos[mv.i])||1;hintUntil=performance.now()+2800;
    const k=cars[mv.i];
    $('#umsg').innerHTML=`حرّك العربية المعلّمة ${k.h?(hintDir>0?'يمين':'شمال'):(hintDir>0?'تحت':'فوق')}`;
    beep(760,.05);hintLoop();
  };
  const drawCar=(i,off)=>{const k=cars[i],col=i===0?'#e53935':COL[(i-1)%COL.length];const L=k.l*CS-8,Wd=CS-10;
    const x0=(k.h?off:k.c*CS)+4,y0=(k.h?k.r*CS:off)+5;
    g.save();g.translate(x0,y0);if(!k.h){g.translate(Wd,0);g.rotate(Math.PI/2);g.translate(0,0)}
    // after rotation local frame: x along length (0..L), y across (0..Wd)  (vertical: x axis maps to screen y)
    g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.roundRect(2,3,L,Wd,9);g.fill();
    g.fillStyle='#111';[[L*0.18],[L*0.72]].forEach(w=>{g.fillRect(w[0],-2,L*0.12,4);g.fillRect(w[0],Wd-2,L*0.12,4)});
    const gr=g.createLinearGradient(0,0,0,Wd);gr.addColorStop(0,'#fff');gr.addColorStop(0.18,col);gr.addColorStop(1,'rgba(0,0,0,.6)');
    g.fillStyle=col;g.beginPath();g.roundRect(0,0,L,Wd,9);g.fill();g.globalAlpha=.55;g.fillStyle=gr;g.fill();g.globalAlpha=1;
    g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=1.5;g.stroke();
    const rx=L*0.26,rw=L*0.46;g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.roundRect(rx,4,rw,Wd-8,6);g.fill();
    g.fillStyle='#1c2a3a';g.beginPath();g.roundRect(rx+rw*0.78,5,rw*0.22,Wd-10,3);g.fill();g.beginPath();g.roundRect(rx,5,rw*0.18,Wd-10,3);g.fill();
    g.fillStyle='#fff3b0';g.beginPath();g.arc(L-3,6,2.6,0,7);g.arc(L-3,Wd-6,2.6,0,7);g.fill();
    g.fillStyle='#ff1744';g.fillRect(1,4,3,5);g.fillRect(1,Wd-9,3,5);
    if(i===0){g.fillStyle='rgba(255,255,255,.7)';g.fillRect(rx,Wd/2-1.5,rw,3)}
    g.restore()};
  const paint=()=>{g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,PW,N*CS);g.drawImage(bg,0,0,PW,N*CS);
    cars.forEach((k,i)=>{if(i===0&&exitX!==null)return;const off=drag&&drag.i===i?drag.off:pos[i]*CS;drawCar(i,off)});
    if(exitX!==null)drawCar(0,exitX)
    if(hintCar>=0){
      const k=cars[hintCar],px=(k.h?pos[hintCar]:k.c)*CS+4,py=(k.h?k.r:pos[hintCar])*CS+5;
      const pw=k.h?k.l*CS-8:CS-10,ph=k.h?CS-10:k.l*CS-8;
      const al=.45+.35*Math.abs(Math.sin(performance.now()/220));
      g.save();g.strokeStyle='rgba(255,213,74,'+al.toFixed(2)+')';g.lineWidth=3.5;g.setLineDash([]);
      g.beginPath();g.roundRect(px-3,py-3,pw+6,ph+6,11);g.stroke();
      const cx=px+pw/2,cy=py+ph/2,ax=k.h?(hintDir>0?px+pw+16:px-16):cx,ay=k.h?cy:(hintDir>0?py+ph+16:py-16);
      g.fillStyle='rgba(255,213,74,.95)';g.beginPath();
      if(k.h){g.moveTo(ax+(hintDir>0?8:-8),ay);g.lineTo(ax,ay-7);g.lineTo(ax,ay+7)}
      else{g.moveTo(ax,ay+(hintDir>0?8:-8));g.lineTo(ax-7,ay);g.lineTo(ax+7,ay)}
      g.closePath();g.fill();g.restore();
    }};
  paint();
  const updUndo=()=>{const b=$('#uz');if(!b)return;const off=!hist.length||won;b.disabled=off;b.style.opacity=off?0.45:1};
  const undo=()=>{if(won||!hist.length)return;const [i,p]=hist.pop();pos[i]=p;moves=Math.max(0,moves-1);$('#um').textContent=moves;beep(320,.03);updUndo();paint()};
  const commit=(i,np)=>{if(won||np===pos[i])return false;const [lo,hi]=range(i);if(np<lo||np>hi)return false;hist.push([i,pos[i]]);pos[i]=np;moves++;$('#um').textContent=moves;beep(450,.03);paint();updUndo();
    if(pos[0]===4){won=true;beep(900,.2);const star=moves<=D.m;if(!best||moves<best)store.set('ubbest_'+lvl,moves);
      updUndo();exitX=4*CS;let f=0;const st=()=>{f++;exitX=4*CS+(N*CS+20-4*CS)*(f/18)*(f/18);paint();if(f<18)later(18,st)};later(18,st);
      $('#umsg').innerHTML=`<b class="good">خرجت! ${moves} حركة${star?' - أقل عدد ممكن':''}</b>`+(lvl<LV.length-1?'<br><button class="btn" id="un">المرحلة الجاية</button>':'<br>خلصت كل المراحل');const n=$('#un');if(n)n.onclick=()=>{store.set('ublvl',lvl+1);openGame('unblock')}}return true};
  cv.onpointerdown=e=>{if(won)return;const r=cv.getBoundingClientRect(),sc=r.width/PW,x=(e.clientX-r.left)/sc,y=(e.clientY-r.top)/sc;
    const c=Math.floor(x/CS),rr=Math.floor(y/CS);if(c<0||c>=N||rr<0||rr>=N)return;const i=grid()[rr][c];if(i<0)return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}
    const k=cars[i],[lo,hi]=range(i);drag={i,s0:k.h?e.clientX:e.clientY,p0:pos[i]*CS,lo:lo*CS,hi:hi*CS,sc,off:pos[i]*CS};paint()};
  cv.onpointermove=e=>{if(!drag)return;const k=cars[drag.i];const d=((k.h?e.clientX:e.clientY)-drag.s0)/drag.sc;drag.off=Math.max(drag.lo,Math.min(drag.hi,drag.p0+d));paint()};
  const up=()=>{if(!drag)return;const i=drag.i,np=Math.round(drag.off/CS);drag=null;if(!commit(i,np))paint()};
  cv.onpointerup=up;cv.onpointercancel=up;
  const uzB=$('#uz');if(uzB)uzB.onclick=undo;updUndo();
  window.__ub=()=>({LV,D,pos,commit,range,undo,hist:()=>hist.length,unOff:()=>{const b=$('#uz');return !b||b.disabled},moves:()=>moves,won:()=>won,lvl,hint,solveHint,applyHint:()=>{const mv=solveHint();if(mv)commit(mv.i,mv.p);return mv},hintCar:()=>hintCar});
});
