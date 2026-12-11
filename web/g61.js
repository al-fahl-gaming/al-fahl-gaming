/* ===== ساعة الذروة (اخرج العربية) ===== */
add('rush','اخرج العربية','🚗','ألعاب ذكاء','حرّك العربيات وفضّي الطريق للعربية الحمرا',el=>{
  const L=[
  [[2,1,2,1],[2,0,3,0],[0,5,3,0],[1,4,2,0],[5,3,2,1],[0,2,2,1],[3,4,2,1],[4,3,2,1],[3,1,2,1],[0,0,2,0],[5,0,2,1]],
  [[2,0,2,1],[4,3,2,1],[0,4,2,0],[5,2,2,1],[5,0,2,1],[1,2,3,0],[0,5,2,0],[2,3,2,0],[0,0,2,0]],
  [[2,0,2,1],[2,4,2,0],[0,3,2,1],[4,2,2,1],[3,5,2,0],[1,2,2,1],[5,4,2,1],[0,0,2,0],[4,0,2,0],[3,0,2,1],[2,2,2,0]],
  [[2,1,2,1],[4,1,2,0],[2,3,3,0],[3,1,2,1],[1,5,2,0],[1,3,2,1],[2,4,2,0],[0,3,2,1],[1,1,2,1],[5,2,3,1]],
  [[2,1,2,1],[1,4,3,0],[3,0,2,0],[3,1,2,1],[5,0,2,1],[4,2,2,0],[4,3,2,0],[5,4,2,1],[1,0,2,0],[4,4,2,1]],
  [[2,1,2,1],[0,3,2,1],[2,4,2,0],[3,2,2,1],[4,4,2,0],[5,0,2,1],[2,5,2,0],[0,2,2,0],[0,0,3,0],[3,0,2,1],[4,2,2,1]],
  [[2,1,2,1],[3,2,3,1],[4,2,2,0],[4,0,2,0],[0,3,2,0],[5,4,2,1],[4,3,2,0],[3,1,2,0],[0,5,3,0],[0,0,2,1],[4,4,2,1]],
  [[2,0,2,1],[2,2,2,0],[1,5,2,0],[0,4,3,0],[0,2,2,0],[5,2,2,1],[4,2,2,1],[3,1,2,0],[0,0,2,1]],
  [[2,0,2,1],[3,1,2,0],[5,1,2,1],[2,3,2,0],[1,5,2,0],[0,3,2,0],[5,3,2,1],[0,0,2,1],[0,4,3,0],[3,4,2,1],[4,3,2,1]]];
  const NAMES=['1 سهل','2 سهل','3 سهل','4 وسط','5 وسط','6 وسط','7 صعب','8 صعب','9 صعب'];
  const PAR=[4,4,4,11,11,12,19,15,20];
  const COL=['#e53935','#1e88e5','#43a047','#fb8c00','#8e24aa','#00acc1','#fdd835','#6d4c41','#ec407a','#78909c','#3949ab','#9e9d24'];
  const shade=(hex,p)=>{const n=parseInt(hex.slice(1),16);let r=(n>>16)&255,g=(n>>8)&255,b=n&255;
    r=Math.round(Math.min(255,Math.max(0,r+255*p)));g=Math.round(Math.min(255,Math.max(0,g+255*p)));b=Math.round(Math.min(255,Math.max(0,b+255*p)));
    return`rgb(${r},${g},${b})`};
  const menu=()=>{const done=store.get('rushdone',{});const solved=Object.keys(done).length;
    el.innerHTML=`<div class="panel" style="text-align:center">اختار مرحلة (${solved} من ${L.length} اتحلت)</div><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">${L.map((_,i)=>`<button class="btn ${done[i]===undefined?'alt':''}" data-l="${i}"><div>${done[i]===undefined?'':'✓ '}${NAMES[i]}</div><div class="muted" style="font-size:11px;margin-top:2px">${done[i]===undefined?'لسه':'أقل حركات: '+done[i]}</div></button>`).join('')}</div>`;$$('[data-l]',el).forEach(b=>listen(b,'click',()=>play(+b.dataset.l)))};
  const play=lv=>{const cars=L[lv].map(x=>({r:x[0],c:x[1],n:x[2],h:!!x[3]}));
    const done=store.get('rushdone',{});const prevBest=done[lv]||0;
    let moves=0,won=false,exiting=0,drag=null,slide=null;
    const BW=340,F=8,CELL=(BW-F*2)/6;
    el.innerHTML=`<div class="panel row" style="justify-content:space-around;padding:8px"><span>مرحلة <b class="gold">${NAMES[lv]}</b></span><span>حركات <b class="gold big" id="mv">0</b></span></div>
      <div style="display:flex;justify-content:center;margin-top:6px"><canvas id="rc" width="${BW}" height="${BW}" style="max-width:100%;border-radius:14px;touch-action:none;box-shadow:0 10px 24px rgba(0,0,0,.5)"></canvas></div>
      <p class="muted" style="text-align:center;margin:8px 0 0">اسحب العربية في اتجاهها. العربية الحمرا لازم تخرج من اليمين</p>
      <div class="row" style="justify-content:center;gap:8px;margin-top:8px"><button class="btn sm alt" id="rs" style="white-space:nowrap">من الأول</button><button class="btn sm alt" id="bk" style="white-space:nowrap">المراحل</button></div>
      <div id="rwend" class="panel pop" hidden style="margin-top:10px"><div id="rwsc" class="big good"></div><div id="rwrec" class="muted" style="margin-top:4px"></div><div id="rwpar" class="muted" style="margin-top:2px"></div>${lv+1<L.length?'<button class="btn" id="rwnext" style="width:100%;margin-top:10px;white-space:nowrap">المرحلة الجاية</button>':''}<div class="row" style="gap:8px;margin-top:8px"><button class="btn alt" id="rwagain" style="flex:1 1 0;white-space:nowrap">العب تاني</button><button class="btn alt" id="rwshare" style="flex:1 1 0;white-space:nowrap">شارك نتيجتك</button></div></div>`;
    const cv=$('#rc'),c=cv.getContext('2d');
    const rr=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
    const occ=(skip)=>{const g=Array.from({length:6},()=>Array(6).fill(-1));cars.forEach((x,i)=>{if(i===skip)return;for(let k=0;k<x.n;k++){if(x.h)g[x.r][x.c+k]=i;else g[x.r+k][x.c]=i}});return g};
    const range=i=>{const x=cars[i],g=occ(i);let lo=0,hi=0;if(x.h){while(x.c+lo-1>=0&&g[x.r][x.c+lo-1]<0)lo--;while(x.c+x.n+hi<6&&g[x.r][x.c+x.n+hi]<0)hi++}else{while(x.r+lo-1>=0&&g[x.r+lo-1][x.c]<0)lo--;while(x.r+x.n+hi<6&&g[x.r+x.n+hi][x.c]<0)hi++}return[lo,hi]};
    const drawCar=(i,off)=>{
      const x=cars[i],col=COL[i%COL.length];
      const px=F+(x.h?x.c+off:x.c)*CELL, py=F+(x.h?x.r:x.r+off)*CELL;
      const pw=(x.h?x.n:1)*CELL, ph=(x.h?1:x.n)*CELL, P=3.5;
      const X=px+P,Y=py+P,W=pw-P*2,H=ph-P*2;
      if(i===0){c.shadowColor='rgba(229,57,53,.6)';c.shadowBlur=16}
      c.fillStyle='rgba(0,0,0,.45)';rr(X+1.5,Y+3,W,H,9);c.fill();c.shadowBlur=0;
      const gr=c.createLinearGradient(X,Y,X,Y+H);gr.addColorStop(0,shade(col,.35));gr.addColorStop(.45,col);gr.addColorStop(1,shade(col,-.35));
      c.fillStyle=gr;rr(X,Y,W,H,9);c.fill();
      c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=1.5;rr(X,Y,W,H,9);c.stroke();
      c.fillStyle='rgba(255,255,255,.30)';rr(X+4,Y+3,W-8,3,1.5);c.fill();
      const ix=X+7,iy=Y+7,iw=W-14,ih=H-14;
      c.fillStyle='rgba(0,0,0,.18)';rr(ix,iy,iw,ih,6);c.fill();
      const glass='rgba(180,225,255,.85)';
      if(x.h){c.fillStyle=glass;rr(ix+iw*.55,iy+2,iw*.28,ih-4,3);c.fill();rr(ix+iw*.1,iy+2,iw*.2,ih-4,3);c.fill()}
      else{c.fillStyle=glass;rr(ix+2,iy+ih*.55,iw-4,ih*.28,3);c.fill();rr(ix+2,iy+ih*.1,iw-4,ih*.2,3);c.fill()}
      c.fillStyle='#1b1b22';
      if(x.h){[Y+1,Y+H-6].forEach(y=>{rr(X+9,y,12,5,2.5);c.fill();rr(X+W-21,y,12,5,2.5);c.fill()})}
      else{[X+1,X+W-6].forEach(xx=>{rr(xx,Y+9,5,12,2.5);c.fill();rr(xx,Y+H-21,5,12,2.5);c.fill()})}
      if(i===0){c.fillStyle='#ffe082';if(x.h){rr(X+W-5,Y+H*.3,4,6,2);c.fill();rr(X+W-5,Y+H*.6,4,6,2);c.fill()}else{rr(X+W*.3,Y+1,6,4,2);c.fill();rr(X+W*.6,Y+1,6,4,2);c.fill()}}
    };
    const paint=()=>{
      c.fillStyle='#2b2b34';c.fillRect(0,0,BW,BW);
      c.fillStyle='#1a1a21';c.fillRect(0,0,BW,F);c.fillRect(0,BW-F,BW,F);c.fillRect(0,0,F,BW);
      c.fillStyle='#33333d';rr(F,F,BW-F*2,BW-F*2,6);c.fill();
      c.strokeStyle='rgba(255,255,255,.10)';c.lineWidth=1.5;
      for(let k=1;k<6;k++){c.beginPath();c.moveTo(F+k*CELL,F);c.lineTo(F+k*CELL,BW-F);c.moveTo(F,F+k*CELL);c.lineTo(BW-F,F+k*CELL);c.stroke()}
      c.fillStyle='#0f0f14';c.fillRect(BW-F-1,F+2*CELL,F+1,CELL);
      c.strokeStyle='#ffd54a';c.lineWidth=2.5;c.setLineDash([7,5]);
      c.beginPath();c.moveTo(BW-F-14,F+2*CELL+CELL*.5);c.lineTo(BW-6,F+2*CELL+CELL*.5);c.stroke();c.setLineDash([]);
      c.fillStyle='#ffd54a';c.beginPath();c.moveTo(BW-2,F+2*CELL+CELL*.5);c.lineTo(BW-12,F+2*CELL+CELL*.5-7);c.lineTo(BW-12,F+2*CELL+CELL*.5+7);c.closePath();c.fill();
      for(let i=cars.length-1;i>=0;i--)drawCar(i,(i===0?exiting:0)+(drag&&drag.i===i?drag.off:0)-(slide&&slide.i===i?slide.off:0));
    };
    const scoreLine=()=>`خلصت مرحلة ${NAMES[lv]} في ${moves} حركة`;
    const win=()=>{won=true;beep(900,.2);
      const justBest=!prevBest||moves<prevBest;
      if(justBest){const d=store.get('rushdone',{});d[lv]=moves;store.set('rushdone',d)}
      const fin=()=>{
        $('#rwsc').innerHTML=scoreLine();
        $('#rwrec').textContent=justBest?`رقم جديد: ${moves} حركة`:(prevBest?`أحسن نتيجة: ${prevBest} حركة`:'لسه مفيش نتيجة مسجلة');
        $('#rwpar').textContent=`أقل عدد حركات ممكن: ${PAR[lv]}`+(moves<=PAR[lv]?' · مثالي!':'');
        const nx=$('#rwnext');if(nx)listen(nx,'click',()=>play(lv+1));
        listen($('#rwagain'),'click',()=>play(lv));
        listen($('#rwshare'),'click',()=>shareResult('rush','ساعة الذروة · '+scoreLine()));
        $('#rwend').hidden=false;try{$('#rwend').scrollIntoView({block:'nearest'})}catch(_){}
      };
      let k=0;const step=()=>{k++;exiting=Math.min(1,k/14)*5.2;paint();if(k<14)later(30,step);else fin()};
      step()};
    const slideStep=()=>{const s=slide;if(!s)return;s.k++;s.off=s.k>=6?0:s.off*(1-s.k/6);paint();if(s.k<6)later(16,slideStep);else{slide=null;paint()}};
    const moveBy=(i,d)=>{const [lo,hi]=range(i);d=Math.max(lo,Math.min(hi,d));if(!d)return false;const x=cars[i];if(x.h)x.c+=d;else x.r+=d;moves++;const mv=$('#mv');if(mv)mv.textContent=moves;beep(400,.03);
      slide={i,off:d,k:0};slideStep();
      paint();if(cars[0].c===4)win();return true};
    const hit=(x,y)=>{const cc=Math.floor((x-F)/CELL),rr2=Math.floor((y-F)/CELL);if(cc<0||rr2<0||cc>5||rr2>5)return -1;
      for(let i=0;i<cars.length;i++){const q=cars[i];if(q.h){if(q.r===rr2&&cc>=q.c&&cc<q.c+q.n)return i}else{if(q.c===cc&&rr2>=q.r&&rr2<q.r+q.n)return i}}return -1};
    cv.addEventListener('pointerdown',e=>{if(won)return;const b=cv.getBoundingClientRect();
      const x=(e.clientX-b.left)/b.width*BW,y=(e.clientY-b.top)/b.height*BW;const i=hit(x,y);if(i<0)return;
      drag={i,sx:e.clientX,sy:e.clientY,rg:range(i),off:0};try{cv.setPointerCapture(e.pointerId)}catch(_){}paint();e.preventDefault()});
    cv.addEventListener('pointermove',e=>{if(!drag)return;const x=cars[drag.i];const cell=cv.getBoundingClientRect().width/6;
      let o=(x.h?e.clientX-drag.sx:e.clientY-drag.sy)/cell;o=Math.max(drag.rg[0],Math.min(drag.rg[1],o));drag.off=o;paint()});
    const up=()=>{if(!drag)return;const{i,off}=drag;drag=null;const d=Math.round(off);if(d)moveBy(i,d);else paint()};
    cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
    listen($('#rs'),'click',()=>play(lv));
    listen($('#bk'),'click',menu);
    window.__rh=()=>({cars,moveBy,moves:()=>moves,won:()=>won,range,level:()=>lv,prevBest,slide:()=>slide,
      par:()=>PAR[lv],card:()=>{const w=$('#rwend');return w&&!w.hidden?w.innerText:''}});
    paint();
  };
  menu();
});
