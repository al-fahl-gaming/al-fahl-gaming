/* ===== الكيرلنج ===== */
add('curl','الكيرلنج','🥌','ألعاب مهارة','اسحب الكورة لورا وسيبها تنزلق على الجليد — قرّبها من نص الدايرة، وكل ما تقرب تاخد نقط أكتر',el=>{
  const W=640,H=520,TAU=6.2831853,HX=320,HY=140,SR=20,TX=320,TY=470;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('curlbest',0)||0,prevBest=best,rec=false;
  let stones=[],shots=0,score=0,over=false,drag=null,msg='اسحب من الكورة لورا وسيب',gain=0,gainT=0,paused=false;

  const verdict=()=>score>=20?'إيد ثابتة':(score>=10?'مش وحش':'محتاج تدريب');
  const recLine=()=>rec?'أحسن نتيجة ليك':(prevBest>0?'أحسن نتيجة قبل كده: '+prevBest+' نقطة':'لسه مفيش نتيجة مسجلة');
  const shareLine=()=>'لعبة الكيرلنج: جبت '+score+' نقطة من 30 في الفحل جيمنج';

  el.innerHTML=`<div id="cuEnd" style="display:none"></div>
  <div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span style="white-space:nowrap">الكور <b class="gold" id="cus" style="font-size:19px">0</b> من 6</span>
    <span style="white-space:nowrap">نقطك <b class="gold" id="cuc" style="font-size:19px">0</b></span>
    <span style="white-space:nowrap;font-size:12px">أحسن نتيجة <b class="gold" id="cub" style="font-size:19px">—</b></span></div>
  <div class="row"><canvas id="cuc2" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#e8f1fa;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="cuh">${msg}</div>
  <div class="row" id="cuBtns" style="margin-top:8px"><button class="btn sm alt" id="curset">ماتش جديد</button></div>`;
  const cv=$('#cuc2',el),g=cv.getContext('2d');

  const upd=()=>{
    const a=$('#cus',el);if(a)a.textContent=shots;
    const b=$('#cuc',el);if(b)b.textContent=score;
    const c=$('#cub',el);if(c)c.textContent=best>0?best:'—';
    const d=$('#cuh',el);if(d)d.textContent=msg;
  };

  const hideCard=()=>{
    const c=$('#cuEnd',el);if(c){c.style.display='none';c.innerHTML=''}
    const h=$('#cuh',el);if(h)h.style.display='';
    const b=$('#cuBtns',el);if(b)b.style.display='';
  };

  const showCard=()=>{
    const c=$('#cuEnd',el);if(!c)return;
    c.innerHTML='<div class="panel" style="padding:14px;text-align:center;margin-bottom:10px">'+
      '<div class="big gold">خلص الماتش</div>'+
      '<div class="big" style="margin-top:2px">'+verdict()+'</div>'+
      '<div class="big gold" style="margin-top:2px">نقطك '+score+' من 30</div>'+
      '<div style="margin-top:4px;font-size:13px">'+recLine()+'</div>'+
      '<div class="row" style="gap:8px;margin-top:10px">'+
        '<button class="btn" id="cuAg" style="flex:1 1 0;white-space:nowrap;font-size:14px">ماتش جديد</button>'+
        '<button class="btn alt" id="cuSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
      '</div></div>';
    c.style.display='';
    const a=$('#cuAg',el);if(a)a.onclick=()=>newMatch();
    const s=$('#cuSh',el);if(s)s.onclick=()=>shareResult('curl',shareLine());
    const h=$('#cuh',el);if(h)h.style.display='none';
    const b=$('#cuBtns',el);if(b)b.style.display='none';
    try{window.scrollTo(0,0)}catch(x){}
  };

  const finish=()=>{
    if(over)return;
    over=true;
    if(score>prevBest&&score>0){rec=true;best=score;try{store.set('curlbest',best)}catch(e){}}
    else best=Math.max(best,prevBest);
    msg='خلص الماتش — '+score+' نقطة';
    upd();showCard();
  };

  const newMatch=()=>{
    stones=[];
    for(let i=0;i<3;i++){const a=rr(0,TAU),d=rr(18,64);stones.push({x:HX+Math.cos(a)*d,y:HY+Math.sin(a)*d,vx:0,vy:0,mine:false,stopped:true,scored:false})}
    shots=0;score=0;over=false;drag=null;gain=0;gainT=0;rec=false;
    prevBest=+(store.get('curlbest',0)||0);best=prevBest;
    msg='اسحب من الكورة لورا وسيب';
    hideCard();upd();draw();
  };

  const landing=(s)=>{
    if(!s.mine||s.scored)return;
    s.scored=true;
    const d=Math.hypot(s.x-HX,s.y-HY);
    const p=d<32?5:(d<64?3:(d<96?1:0));
    score+=p;gain=p;gainT=1.4;
    msg=p>0?('+'+p+' نقطة!'):'بره الدايرة — صفر';
  };

  const step=dt=>{
    stones.forEach(s=>{
      if(s.stopped)return;
      s.x+=s.vx*dt;s.y+=s.vy*dt;
      s.vx*=0.988;s.vy*=0.988;
      if(s.x<SR){s.x=SR;s.vx=Math.abs(s.vx)*.7}
      if(s.x>W-SR){s.x=W-SR;s.vx=-Math.abs(s.vx)*.7}
      if(s.y<SR){s.y=SR;s.vy=Math.abs(s.vy)*.7}
      if(s.y>H-SR){s.y=H-SR;s.vy=-Math.abs(s.vy)*.7}
      if(Math.hypot(s.vx,s.vy)<14){s.vx=0;s.vy=0;s.stopped=true;landing(s)}
    });
    for(let i=0;i<stones.length;i++)for(let j=i+1;j<stones.length;j++){
      const a=stones[i],b=stones[j];
      let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
      if(d<SR*2&&d>0.001){
        const nx=dx/d,ny=dy/d,ov=(SR*2-d)/2;
        a.x-=nx*ov;a.y-=ny*ov;b.x+=nx*ov;b.y+=ny*ov;
        const av=a.vx*nx+a.vy*ny,bv=b.vx*nx+b.vy*ny;
        if(av-bv>0){
          a.vx+=(bv-av)*nx;a.vy+=(bv-av)*ny;
          b.vx+=(av-bv)*nx;b.vy+=(av-bv)*ny;
        }
        if(Math.hypot(a.vx,a.vy)>14)a.stopped=false;
        if(Math.hypot(b.vx,b.vy)>14)b.stopped=false;
      }
    }
    if(shots>0&&stones.every(s=>s.stopped)){
      if(shots>=6&&!over){finish()}
      else if(!over&&msg.charAt(0)!=='+') msg='دورك — اسحب الكورة الجاية';
    }
    upd();
  };

  const drawStone=s=>{
    g.beginPath();g.arc(s.x,s.y,SR,0,TAU);
    g.fillStyle=s.mine?'#c9d3e0':'#8f9aab';g.fill();
    g.lineWidth=3;g.strokeStyle=s.mine?'#3d5c86':'#5b6678';g.stroke();
    g.beginPath();g.arc(s.x-4,s.y-5,6,0,TAU);g.fillStyle='rgba(255,255,255,.6)';g.fill();
    g.beginPath();g.arc(s.x,s.y,8,0,TAU);g.fillStyle=s.mine?'#3d5c86':'#5b6678';g.fill();
  };

  const draw=()=>{
    g.fillStyle='#e8f1fa';g.fillRect(0,0,W,H);
    g.strokeStyle='#cfe0f2';g.lineWidth=2;
    for(let y=40;y<H;y+=40){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
    g.strokeStyle='#b9cde4';g.lineWidth=3;g.setLineDash([14,12]);
    g.beginPath();g.moveTo(0,392);g.lineTo(W,392);g.stroke();g.setLineDash([]);
    g.beginPath();g.arc(HX,HY,96,0,TAU);g.fillStyle='#5b8cc0';g.fill();
    g.beginPath();g.arc(HX,HY,64,0,TAU);g.fillStyle='#ffffff';g.fill();
    g.beginPath();g.arc(HX,HY,32,0,TAU);g.fillStyle='#e8534a';g.fill();
    stones.forEach(drawStone);
    if(!over&&shots<6&&stones.every(s=>s.stopped)){
      g.beginPath();g.arc(TX,TY,26,0,TAU);g.strokeStyle='#3d5c86';g.lineWidth=3;g.setLineDash([8,8]);g.stroke();g.setLineDash([]);
    }
    if(drag){
      const dx=TX-drag.x,dy=TY-drag.y,d=Math.hypot(dx,dy)||1,pw=Math.min(d,170);
      const ex=TX+dx/d*pw,ey=TY+dy/d*pw;
      g.strokeStyle='#3d5c86';g.lineWidth=6;g.beginPath();g.moveTo(TX,TY);g.lineTo(ex,ey);g.stroke();
      g.beginPath();g.moveTo(ex,ey);
      g.lineTo(ex-dx/d*16-dy/d*10,ey-dy/d*16+dx/d*10);
      g.lineTo(ex-dx/d*16+dy/d*10,ey-dy/d*16-dx/d*10);
      g.closePath();g.fillStyle='#3d5c86';g.fill();
      g.fillStyle='#e8534a';g.fillRect(24,H-40,(W-48)*(pw/170),16);
      g.strokeStyle='#3d5c86';g.lineWidth=2;g.strokeRect(24,H-40,W-48,16);
    }
    if(gainT>0&&gain>0){
      g.fillStyle='rgba(232,83,74,'+Math.min(1,gainT)+')';
      g.font='bold 34px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';
      g.fillText('+'+gain,HX,HY-100);
    }
    if(over){g.fillStyle='rgba(10,20,34,0.55)';g.fillRect(0,0,W,H)}
  };

  const toXY=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
  const ready=()=>!over&&shots<6&&stones.every(s=>s.stopped);
  cv.addEventListener('pointerdown',e=>{if(!ready())return;const p=toXY(e);if(Math.hypot(p.x-TX,p.y-TY)<80){drag={x:p.x,y:p.y}}});
  cv.addEventListener('pointermove',e=>{if(!drag)return;const p=toXY(e);drag={x:p.x,y:p.y};draw()});
  const release=()=>{
    if(!drag)return;
    const dx=TX-drag.x,dy=TY-drag.y,d=Math.hypot(dx,dy);
    drag=null;
    if(d<24){draw();return}
    const pw=Math.min(d,170),sp=pw*3.1;
    stones.push({x:TX,y:TY,vx:dx/d*sp,vy:dy/d*sp,mine:true,stopped:false,scored:false});
    shots++;msg='يلا بينا';upd();draw();
  };
  cv.addEventListener('pointerup',release);
  cv.addEventListener('pointercancel',release);

  every(40,()=>{
    if(paused)return;
    if(gainT>0)gainT=Math.max(0,gainT-.06);
    step(.02);step(.02);
    draw();
  });

  $('#curset',el).onclick=()=>newMatch();

  window.__curl=()=>({
    st:()=>({shots,score,over,best,prevBest,rec,msg,gain,stones:stones.map(s=>({x:s.x,y:s.y,mine:s.mine,stopped:s.stopped,scored:s.scored}))}),
    shots:()=>shots,score:()=>score,over:()=>over,best:()=>best,prevBest:()=>prevBest,rec:()=>rec,
    newMatch:()=>{newMatch();return true},
    shot:(vx,vy)=>{stones.push({x:TX,y:TY,vx:vx,vy:vy,mine:true,stopped:false,scored:false});shots++;upd();return shots},
    drop:d=>{stones.push({x:HX+(d||0),y:HY,vx:0,vy:0,mine:true,stopped:false,scored:false});shots++;upd();return shots},
    nudge:(i,vx,vy)=>{const s=stones[i];if(!s)return false;s.vx=vx||60;s.vy=vy||0;s.stopped=false;return true},
    step:n=>{for(let i=0;i<(n||1);i++)step(.02);draw()},
    endMatch:()=>{shots=6;stones.forEach(s=>{s.stopped=true});step(.02);draw();return over},
    setScore:v=>{score=v;upd()},
    pause:v=>{paused=!!v},
    verdict,recLine,shareLine,
    card:()=>{const c=$('#cuEnd',el);return !!c&&c.style.display!=='none'},
    cardText:()=>{const c=$('#cuEnd',el);return c?c.textContent:''},
    cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='cuEnd',
    hasShare:()=>!!$('#cuSh',el),
    share:()=>{const b=$('#cuSh',el);if(b){b.click();return true}return false},
    again:()=>{const b=$('#cuAg',el);if(b){b.click();return true}return false},
    restartBtn:()=>$('#curset',el),
    btnsShown:()=>{const b=$('#cuBtns',el);return !!b&&b.style.display!=='none'},
    msgShown:()=>{const h=$('#cuh',el);return !!h&&h.style.display!=='none'},
    hud:()=>({s:$('#cus',el)?$('#cus',el).textContent:'',c:$('#cuc',el)?$('#cuc',el).textContent:'',b:$('#cub',el)?$('#cub',el).textContent:''}),
    clientOf:(x,y)=>{const r=cv.getBoundingClientRect();return{x:r.left+x*(r.width/W),y:r.top+y*(r.height/H)}},
    canvas:()=>cv
  });

  newMatch();
});
