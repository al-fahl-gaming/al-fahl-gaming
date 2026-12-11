/* ===== الوثب الطويل ===== */
add('longjump','الوثب الطويل','🏃','ألعاب مهارة','دوس «جري» بسرعة عشان توصل لأقصى سرعة، ونط من على اللوحة بالظبط — بعد اللوحة خطأ، وقبلها بتخسر مسافة',el=>{
  const W=640,H=420,TAU=6.2831853,GY=306,BOARD=430,PIT0=436,PIT1=620,PPM=22,MAXV=212,TAP=24,DECAY=55;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('ljbest',0)||0;
  let total=+(store.get('ljTot',0)||0),cardShown=false,cardInfo=null,runNr=false;
  const mDist=d=>d>0?(d.toFixed(1)+' متر'):'ولا متر';
  let px=70,v=0,y=0,vy=0,phase='run',attempts=0,runBest=0,foul=false,legT=0,timer=0;
  let marks=[],msg='دوس «جري» بسرعة — كل دوسة تزود سرعتك',last=0,bestMark=0,paused=false;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0 5px;font-size:11px;text-align:center;padding:8px 3px">
    <span>سرعة <b class="gold" id="ljs" style="font-size:17px">0</b></span>
    <span>محاولة <b class="gold" id="lja" style="font-size:17px">1</b></span>
    <span>أحسن نطة <b class="gold" id="ljr" style="font-size:17px">0</b></span>
    <span>الرقم <b id="ljb" style="font-size:17px">${best}</b></span></div>
  <div class="row"><canvas id="ljc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#bfe4f6;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div class="row" style="display:flex;gap:10px;max-width:400px;margin:8px auto 0">
    <button class="btn" id="ljgo" style="flex:1.4;font-size:19px;padding:14px">🏃 جري</button>
    <button class="btn alt" id="ljmp" style="flex:1;font-size:19px;padding:14px">⬆️ نطة</button></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="ljh">${msg}</div>`;
  const cv=$('#ljc',el),g=cv.getContext('2d');

  const upd=()=>{
    const a=$('#ljs',el);if(a)a.textContent=(v/PPM).toFixed(1);
    const b=$('#lja',el);if(b)b.textContent=Math.min(3,attempts+1);
    const c=$('#ljr',el);if(c)c.textContent=runBest.toFixed(1);
    const d=$('#ljb',el);if(d)d.textContent=best.toFixed(1);
    const h=$('#ljh',el);if(h)h.textContent=msg;
  };

  const newRun=()=>{
    px=70;v=0;y=0;vy=0;phase='run';foul=false;legT=0;timer=0;last=0;
    msg='دوس «جري» بسرعة — ونط من على اللوحة قبل ما تعديها';upd();
  };
  const showCard=(nr)=>{
    if(cardShown)return;
    cardShown=true;
    const o=$('#ljCard',el);if(o)o.remove();
    const l1='أحسن نطة في الجولة: '+mDist(runBest);
    const l2='المجموع اللي نطته: '+mDist(total);
    const l3=nr?('رقم قياسي جديد! أحسن نطة: '+mDist(best)):('أحسن نطة عندك: '+mDist(best));
    cardInfo={t:'خلصت الـ3 محاولات!',l1:l1,l2:l2,l3:l3,s:l1+' · '+l2+' · '+l3};
    const d=document.createElement('div');
    d.id='ljCard';d.className='panel';
    d.style.cssText='margin:0 0 8px;text-align:center;padding:12px 8px';
    d.innerHTML='<div class="gold" style="font-size:19px;font-weight:800">'+cardInfo.t+'</div>'
      +'<div style="font-size:15px;margin-top:6px">'+cardInfo.l1+'</div>'
      +'<div style="font-size:14px;margin-top:3px">'+cardInfo.l2+'</div>'
      +'<div style="font-size:12.5px;color:#bda9ff;margin-top:3px">'+cardInfo.l3+'</div>'
      +'<div style="display:flex;gap:8px;margin-top:12px">'
      +'<button class="btn" id="ljA" style="flex:1 1 0;white-space:nowrap;font-size:15px;padding:11px">العب تاني</button>'
      +'<button class="btn alt" id="ljSh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:11px">شارك نتيجتك</button>'
      +'</div>';
    el.insertBefore(d,el.firstChild);
    const a=$('#ljA',el);if(a)a.onclick=()=>reset();
    const sh=$('#ljSh',el);if(sh)sh.onclick=()=>shareResult('longjump','الوثب الطويل · '+cardInfo.s);
  };

  const reset=()=>{attempts=0;runBest=0;marks=[];runNr=false;cardShown=false;const o=$('#ljCard',el);if(o)o.remove();newRun();draw()};

  const doJump=()=>{
    if(phase!=='run')return;
    foul=px>BOARD+2;
    vy=-(300+v*0.37);
    phase='air';
    msg=foul?'خطأ! نطيت بعد اللوحة':'في الهوا...';
    upd();
  };

  const land=()=>{
    phase='result';timer=0;
    const dist=Math.max(0,(px-BOARD)/PPM);
    last=foul?0:dist;
    const nr=!foul&&dist>best;
    if(!foul&&dist>runBest)runBest=dist;
    if(nr){best=dist;store.set('ljbest',best);runNr=true}
    if(!foul){total+=dist;try{store.set('ljTot',total)}catch(e){}}
    marks.push({x:px,m:foul});
    attempts++;
    msg=foul?('خطأ — نطيت بعد اللوحة. محاولة '+attempts+' من 3'):('نطيت '+dist.toFixed(1)+' متر');
    if(attempts>=3){phase='done';msg='خلصت المحاولات — أحسن نطة '+runBest.toFixed(1)+' متر';showCard(runNr)}
    upd();
  };

  const step=dt=>{
    if(paused)return;
    if(phase==='run'){
      v=Math.max(0,v-DECAY*dt);
      px+=v*dt;legT+=v*dt*0.05;
      if(px>PIT1){foul=true;phase='result';timer=0;attempts++;marks.push({x:px,m:true});last=0;msg='عدّيت اللوحة من غير ما تنط!';if(attempts>=3){phase='done';msg='خلصت المحاولات — أحسن نطة '+runBest.toFixed(1)+' متر';showCard(runNr)}upd()}
    } else if(phase==='air'){
      vy+=900*dt;y+=vy*dt;px+=v*dt;
      if(y>=0&&vy>0){y=0;land()}
    } else if(phase==='result'){
      timer+=dt;
      if(timer>1.5&&attempts<3){newRun()}
    }
  };

  const drawPerson=(x,feetY,air)=>{
    const s=1.95;
    g.save();g.translate(x,feetY);g.scale(s,s);
    g.lineCap='round';
    g.fillStyle='rgba(40,30,20,.18)';if(!air){g.beginPath();g.ellipse(0,2,16,5,0,0,TAU);g.fill()}
    const sw=air?0:Math.sin(legT*6)*9;
    g.strokeStyle='#22243a';g.lineWidth=6;
    if(air){g.beginPath();g.moveTo(-3,-24);g.lineTo(-11,-6);g.moveTo(3,-24);g.lineTo(12,-10);g.stroke()}
    else{g.beginPath();g.moveTo(0,-24);g.lineTo(sw,-2);g.moveTo(0,-24);g.lineTo(-sw,-2);g.stroke()}
    g.strokeStyle='#e04b4b';g.lineWidth=11;
    g.beginPath();g.moveTo(0,-24);g.lineTo(air?2:-2,-50);g.stroke();
    g.strokeStyle='#e8b98a';g.lineWidth=6;
    if(air){g.beginPath();g.moveTo(0,-46);g.lineTo(-13,-58);g.moveTo(2,-46);g.lineTo(15,-56);g.stroke()}
    else{g.beginPath();g.moveTo(-1,-46);g.lineTo(-10,-34);g.moveTo(1,-46);g.lineTo(11,-36);g.stroke()}
    g.fillStyle='#e8b98a';g.beginPath();g.arc(1,-58,9,0,TAU);g.fill();
    g.fillStyle='#1f1f33';g.beginPath();g.arc(1,-61,9.5,Math.PI*1.02,Math.PI*2.06);g.fill();
    g.restore();
  };

  const draw=()=>{
    const sky=g.createLinearGradient(0,0,0,GY);
    sky.addColorStop(0,'#a9dcf5');sky.addColorStop(.65,'#d7eefa');sky.addColorStop(1,'#eef8fd');
    g.fillStyle=sky;g.fillRect(0,0,W,GY);
    g.fillStyle='rgba(255,250,210,.95)';g.beginPath();g.arc(96,62,34,0,TAU);g.fill();
    g.fillStyle='rgba(255,255,255,.85)';
    for(const c of [{x:250,y:74,r:26},{x:300,y:70,r:18},{x:470,y:52,r:22},{x:510,y:56,r:15}]){g.beginPath();g.ellipse(c.x,c.y,c.r*1.7,c.r,0,0,TAU);g.fill()}
    // distant hills
    g.fillStyle='#bcd9c4';
    g.beginPath();g.moveTo(0,GY-18);
    for(let x=0;x<=W;x+=24){g.lineTo(x,GY-26-20*Math.sin(x/180)-9*Math.sin(x/77))}
    g.lineTo(W,GY-18);g.closePath();g.fill();
    // fence
    g.fillStyle='#f7fbff';g.fillRect(0,GY-16,W,7);
    g.strokeStyle='rgba(150,170,190,.7)';g.lineWidth=3;
    for(let x=18;x<W;x+=52){g.beginPath();g.moveTo(x,GY-9);g.lineTo(x,GY+2);g.stroke()}
    // track
    const tr=g.createLinearGradient(0,GY,0,H);
    tr.addColorStop(0,'#d8695a');tr.addColorStop(1,'#b94a3c');
    g.fillStyle=tr;g.fillRect(0,GY,W,H-GY);
    g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=4;
    g.beginPath();g.moveTo(0,GY+26);g.lineTo(W,GY+26);g.stroke();
    g.strokeStyle='rgba(255,255,255,.22)';g.lineWidth=3;
    for(let x=30;x<BOARD;x+=64){g.beginPath();g.moveTo(x,GY+62);g.lineTo(x+30,GY+62);g.stroke()}
    // takeoff board
    g.fillStyle='#fbfbfb';g.fillRect(BOARD-7,GY,16,H-GY);
    g.fillStyle='#e04b4b';g.fillRect(BOARD-7,GY,16,12);
    // pit
    const pit=g.createLinearGradient(0,GY,0,H);
    pit.addColorStop(0,'#f4dfb2');pit.addColorStop(1,'#dcc086');
    g.fillStyle=pit;g.fillRect(PIT0,GY,PIT1-PIT0,H-GY);
    g.strokeStyle='rgba(150,120,60,.3)';g.lineWidth=2;
    for(let i=0;i<9;i++){const yy=GY+14+i*10;g.beginPath();g.moveTo(PIT0+6,yy);g.quadraticCurveTo((PIT0+PIT1)/2,yy-5,PIT1-6,yy+3);g.stroke()}
    // metre ticks
    g.font='bold 18px system-ui,sans-serif';g.textAlign='center';g.textBaseline='top';
    for(let m=2;m<=8;m+=2){
      const x=BOARD+m*PPM;if(x>PIT1)break;
      g.strokeStyle='rgba(90,60,20,.45)';g.lineWidth=2;g.beginPath();g.moveTo(x,GY);g.lineTo(x,GY+14);g.stroke();
      g.fillStyle='rgba(80,50,15,.8)';g.fillText(m+'م',x,GY+16);
    }
    // marks
    for(const mk of marks){
      const x=Math.min(PIT1,mk.x);
      g.strokeStyle=mk.m?'#c0392b':'#14703a';g.lineWidth=5;
      g.beginPath();g.moveTo(x,GY+4);g.lineTo(x,H-6);g.stroke();
    }
    if(phase==='air'||phase==='result'){
      const cx=Math.min(PIT1,px);
      g.strokeStyle='rgba(15,95,168,.85)';g.lineWidth=4;g.beginPath();g.moveTo(cx,GY);g.lineTo(cx,H-6);g.stroke();
    }
    drawPerson(px,GY+y,phase==='air');
    // speed bar
    g.fillStyle='rgba(18,22,40,.35)';g.beginPath();g.roundRect?g.roundRect(W-216,16,198,24,10):g.rect(W-216,16,198,24);g.fill();
    g.fillStyle=v>MAXV*0.85?'#43c46b':'#ffd86b';g.fillRect(W-208,24,182*(v/MAXV),9);
    if(phase==='result'&&!foul){
      g.fillStyle='rgba(255,255,255,.92)';g.beginPath();g.roundRect?g.roundRect(W/2-96,70,192,58,14):g.rect(W/2-96,70,192,58);g.fill();
      g.fillStyle='#1c2333';g.font='bold 34px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';
      g.fillText(last.toFixed(1)+' م',W/2,100);
    }
    if(phase==='done'&&!cardShown){
      g.fillStyle='rgba(16,20,30,.84)';g.fillRect(0,H/2-64,W,128);
      g.fillStyle='#ffd86b';g.font='bold 34px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';
      g.fillText('أحسن نطة '+runBest.toFixed(1)+' متر',W/2,H/2-16);
      g.fillStyle='#eaf3ff';g.font='bold 19px system-ui,sans-serif';
      g.fillText('دوس «جري» تبدأ من جديد',W/2,H/2+26);
    }
  };

  const go=$('#ljgo',el),mp=$('#ljmp',el);
  const tap=()=>{
    if(phase==='done'){reset();return}
    if(phase==='run'){v=Math.min(MAXV,v+TAP);if(msg.indexOf('دوس')===0)msg='كمّل — ونط قبل اللوحة';upd()}
  };
  go.addEventListener('pointerdown',e=>{e.preventDefault();tap()});
  mp.addEventListener('pointerdown',e=>{e.preventDefault();if(phase==='done'){reset();return}doJump()});

  every(40,()=>{
    step(.02);step(.02);
    upd();draw();
  });

  window.__ljdbg=()=>({px,v,y,phase,attempts,runBest,best,total,foul,last,msg,card:cardShown});
  window.__ljcard=()=>{const c=document.getElementById('ljCard');return c?c.textContent:''};
  window.__ljrun=n=>{for(let i=0;i<(n||1);i++){v=Math.min(MAXV,v+TAP)}};
  window.__ljstep=n=>{for(let i=0;i<(n||1);i++){step(.02);step(.02)}draw()};
  window.__ljump=()=>doJump();
  window.__ljreset=()=>reset();
  window.__ljpause=v=>{paused=!!v};

  newRun();draw();
});
