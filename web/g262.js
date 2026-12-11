/* ===== البيانو ===== */
add('piano','البيانو','🎹','ألعاب ذكاء','اسمع الألوان وكرّر نفس الترتيب — كل دور بيطول نغمة، وفي الآخر كارت نتيجة فيه مستواك وأحسن نتيجة',el=>{
  const W=640,H=700,TAU=6.2831853;
  const CX=W/2,CY=380,R=250;
  const COL=[['#43a86b','#8ff0b8'],['#c9a227','#ffe98a'],['#e2564a','#ffb1a5'],['#3b82c4','#a8d8ff']];
  const TONE=[392,466,523,659];
  let best=store.get('pnobest',0)||0;
  let score=0,lives=3,over=false,msg='اسمع النغمات وكرّرها',level=0,seq=[],idx=0,phase='show',flash=-1,alive=true,started=false;
  let maxSeq=0,bestAtStart=best;
  let ac=null;
  const tone=f=>{try{
    ac=ac||new (window.AudioContext||window.webkitAudioContext)();
    const o=ac.createOscillator(),g2=ac.createGain();
    o.type='sine';o.frequency.value=f;g2.gain.value=.12;
    o.connect(g2);g2.connect(ac.destination);o.start();
    g2.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.32);
    o.stop(ac.currentTime+.38);
  }catch(e){}};
  onLeave(()=>{alive=false});

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>دور <b class="gold" id="pns" style="font-size:19px">0</b></span>
    <span>أحسن <b id="pnb" style="font-size:19px">${best}</b></span>
    <span>فرص <b class="gold" id="pnl" style="font-size:19px">3</b></span></div>
  <div class="row"><canvas id="pncv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#16202f;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="pnh">${msg}</div>`;
  const cv=$('#pncv',el),g=cv.getContext('2d');

  const upd=()=>{
    const a=$('#pns',el);if(a)a.textContent=score;
    const b=$('#pnb',el);if(b)b.textContent=best;
    const c=$('#pnl',el);if(c)c.textContent=lives;
    const d=$('#pnh',el);if(d)d.textContent=over?'شوف نتيجتك فوق 👆':msg;
  };

  const draw=()=>{
    const bg=g.createRadialGradient(CX,CY,40,CX,CY,H);
    bg.addColorStop(0,'#1e2c3f');bg.addColorStop(1,'#0d1622');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    for(let i=0;i<4;i++){
      const a0=-Math.PI/4+i*Math.PI/2,a1=a0+Math.PI/2;
      const on=flash===i;
      g.beginPath();g.moveTo(CX,CY);g.arc(CX,CY,R,a0,a1);g.closePath();
      g.fillStyle=on?COL[i][1]:COL[i][0];g.globalAlpha=on?1:.92;g.fill();g.globalAlpha=1;
      g.beginPath();g.moveTo(CX,CY);g.arc(CX,CY,R,a0,a1);g.closePath();
      g.strokeStyle='#0b1420';g.lineWidth=6;g.stroke();
      if(on){
        g.beginPath();g.moveTo(CX,CY);g.arc(CX,CY,R,a0,a1);g.closePath();
        g.strokeStyle='#ffffff';g.globalAlpha=.65;g.lineWidth=3;g.stroke();g.globalAlpha=1;
      }
    }
    g.beginPath();g.fillStyle='#0b1420';g.arc(CX,CY,R*.42,0,TAU);g.fill();
    g.beginPath();g.strokeStyle='#2b3a55';g.lineWidth=4;g.arc(CX,CY,R*.42,0,TAU);g.stroke();
    g.save();g.direction='ltr';g.fillStyle='#8fa3bf';g.font='bold 46px system-ui';
    g.textAlign='center';g.textBaseline='middle';
    g.fillText(String(seq.length||0),CX,CY-8);
    g.font='bold 19px system-ui';g.fillStyle='#7d90ad';g.direction='rtl';
    g.fillText(over?'خلصت':(phase==='show'?'استنى':'دورك'),CX,CY+34);
    g.restore();
  };

  const dropCard=()=>{const c=$('#pnEnd',el);if(c)c.remove()};

  const showCard=isNew=>{
    dropCard();
    const verdict=score>=8?'ذاكرة حديد':(score>=4?'كويس':'محتاج تدريب');
    el.insertAdjacentHTML('afterbegin',`<div class="panel pop" id="pnEnd" style="text-align:center;padding:12px;margin:0 0 8px">
      <div class="big gold">${verdict}</div>
      <div class="muted" style="font-size:14px;margin-top:4px">وصلت لمستوى <b class="gold">${score}</b></div>
      <div class="muted" style="font-size:12.5px;margin-top:2px">أطول ترتيب سمعته <b class="gold">${maxSeq}</b> نغمة</div>
      <div class="muted" style="font-size:12.5px;margin-top:2px">أحسن نتيجة عندك <b class="gold">${best}</b></div>
      <p class="muted" style="margin:6px 0 8px">${isNew?'🏆 رقم جديد':(best>0?'لسه مش أحسن من '+best:'لسه مفيش رقم — حاول تكمّل')}</p>
      <div class="row" style="gap:8px;justify-content:center"><button class="btn" id="pnA">العب تاني</button><button class="btn" id="pnSh">شارك نتيجتك</button></div></div>`);
    const a=$('#pnA',el);if(a)a.onclick=()=>reset();
    const sh=$('#pnSh',el);if(sh)sh.onclick=()=>shareResult('piano','وصلت لمستوى '+score+' في «البيانو» على الفحل جيمنج');
  };

  const playSeq=()=>{
    phase='show';idx=0;msg='استنى واسمعلها';upd();draw();
    seq.forEach((p,i)=>{
      setTimeout(()=>{
        if(!alive)return;
        flash=p;tone(TONE[p]);draw();
        setTimeout(()=>{if(!alive)return;if(flash===p){flash=-1;draw()}},270);
      },430*i+450);
    });
    setTimeout(()=>{
      if(!alive||over)return;
      phase='input';idx=0;msg='دورك — كرّر الترتيب';upd();draw();
    },430*seq.length+520);
  };

  const newRound=()=>{
    level++;
    seq=[];for(let i=0;i<Math.min(9,2+level);i++)seq.push(Math.floor(Math.random()*4));
    maxSeq=Math.max(maxSeq,seq.length);
    playSeq();
  };

  const reset=()=>{score=0;lives=3;over=false;level=0;seq=[];idx=0;flash=-1;phase='show';maxSeq=0;bestAtStart=best;
    dropCard();
    msg='اسمع النغمات وكرّرها';upd();draw();newRound()};

  const tapPad=i=>{
    if(over){reset();return false}
    if(phase!=='input')return false;
    flash=i;tone(TONE[i]);draw();
    setTimeout(()=>{if(!alive)return;if(flash===i){flash=-1;draw()}},180);
    if(seq[idx]===i){
      idx++;
      if(idx>=seq.length){
        score++;phase='wait';msg='صح! مستوى '+(score+1);upd();
        if(score>best){best=score;store.set('pnobest',best)}
        upd();
        setTimeout(()=>{if(!alive||over)return;newRound()},700);
      }
    }else{
      lives--;phase='wait';msg='غلط! ركز في اللون';
      if(lives<=0){
        over=true;phase='end';
        if(score>best){best=score;store.set('pnobest',best)}
        msg='خلصت الفرص';upd();draw();
        showCard(score>bestAtStart&&score>0);
        return true;
      }
      upd();
      setTimeout(()=>{if(!alive)return;idx=0;playSeq()},900);
    }
    return true;
  };

  const pos=e=>{const r=cv.getBoundingClientRect();
    return {x:(e.clientX-r.left)*(W/r.width),y:(e.clientY-r.top)*(H/r.height)}};

  cv.onpointerdown=e=>{e.preventDefault();
    const p=pos(e);
    const dx=p.x-CX,dy=p.y-CY,d=Math.hypot(dx,dy);
    if(d>R+10||d<R*.42)return;
    let a=Math.atan2(dy,dx);
    let i=Math.floor(((a+Math.PI/4+TAU)%TAU)/(Math.PI/2));
    tapPad(i%4);
  };

  cv.__dbg=()=>({phase,seq:seq.slice(),idx,lives,score,over});
  window.__pnx={
    st:()=>({phase,seq:seq.slice(),idx,lives,score,over,best,maxSeq,msg,alive,
      card:!!$('#pnEnd',el),share:!!$('#pnSh',el),cardText:''}),
    tap:i=>tapPad(i),
    reset:()=>reset(),
    dismiss:dropCard,
    cardText:()=>{const c=$('#pnEnd',el);return c?c.textContent:''}
  };
  upd();draw();
  setTimeout(()=>{if(alive)newRound()},300);
});
