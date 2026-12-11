/* ===== سكة القطر ===== */
add('rail','حوّل حارة القطر','🚂','ألعاب سرعة','غيّر حارة القطر في الوقت الصح عشان يوصل للمحطة اللي بلونه — عندك ٣ أرواح',el=>{
  const W=640,H=520,TAU=6.2831853;
  const LANES=[128,252,376],COL=['#e8534a','#6ee7a8','#6ea8ff'],JX=[250,430];
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('railbest',0)||0;
  let frozen=false,best0=best,score=0,lives=3,over=false,msg='اضغط فوق أو تحت عشان تغيّر حارة القطر',train=null,queue=0,spawnT=1.2,speed=112,flash=0,flashCol='#6ee7a8',passed=0;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>وصلوا <b class="gold" id="rls" style="font-size:19px">0</b></span>
    <span>أرواح <span style="display:inline-flex;gap:4px;vertical-align:middle;margin-inline-start:2px"><i id="rlp0" style="width:10px;height:10px;border-radius:50%;background:#6ee7a8;display:inline-block"></i><i id="rlp1" style="width:10px;height:10px;border-radius:50%;background:#6ee7a8;display:inline-block"></i><i id="rlp2" style="width:10px;height:10px;border-radius:50%;background:#6ee7a8;display:inline-block"></i></span></span>
    <span>أحسن <b id="rlb" style="font-size:19px">${best}</b></span></div>
  <div class="row"><canvas id="rlc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#101828;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div class="row" style="display:flex;gap:10px;max-width:400px;margin:8px auto 0">
    <button class="btn" id="rlup" style="flex:1;font-size:20px;padding:12px">⬆ فوق</button>
    <button class="btn alt" id="rldn" style="flex:1;font-size:20px;padding:12px">⬇ تحت</button></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="rlh">${msg}</div>`;
  const cv=$('#rlc',el),g=cv.getContext('2d');

  const upd=()=>{
    const a=$('#rls',el);if(a)a.textContent=score;
    for(let k=0;k<3;k++){const p=$('#rlp'+k,el);if(p)p.style.background=(k<lives?'#6ee7a8':'#33465f')}
    const c=$('#rlb',el);if(c)c.textContent=best;
    const d=$('#rlh',el);if(d)d.textContent=msg;
  };

  const spawn=(lane,col,x)=>{
    train={x:x===undefined?-50:x,lane:lane===undefined?Math.floor(rr(0,3)):lane,col:col===undefined?Math.floor(rr(0,3)):col};
    return train;
  };

  const arrive=()=>{
    if(train.lane===train.col){
      score++;flash=.6;flashCol='#6ee7a8';msg='وصل صح! +1';
      if(score>best){best=score;store.set('railbest',best)}
    } else {
      lives--;flash=1;flashCol='#ff6b6b';msg='المحطة غلط — خسرت روح';
      if(lives<=0){lives=0;over=true;msg='خلصت الأرواح';if(score>best){best=score;store.set('railbest',best)}endCard()}
    }
    train=null;queue=0;spawnT=1.1;
    upd();
  };

  const step=dt=>{
    if(over)return;
    if(!train){
      spawnT-=dt;
      if(spawnT<=0)spawn();
      return;
    }
    const px=train.x;
    train.x+=speed*dt;
    JX.forEach(jx=>{
      if(px<jx&&train.x>=jx&&queue!==0){
        const nl=Math.max(0,Math.min(2,train.lane+queue));
        if(nl!==train.lane){train.lane=nl;passed=1}
        queue=0;
      }
    });
    if(train.x>598)arrive();
    speed=112+Math.min(120,score*7);
  };

  const drawTrain=t=>{
    const y=LANES[t.lane];
    g.fillStyle='#dbe7f5';g.fillRect(t.x-42,y-22,84,44);
    g.fillStyle='#0f1726';g.fillRect(t.x-42,y-22,84,5);g.fillRect(t.x-42,y+17,84,5);
    g.fillStyle='#22314a';g.fillRect(t.x-30,y-13,26,18);
    g.fillStyle=COL[t.col];g.beginPath();g.arc(t.x+18,y-1,13,0,TAU);g.fill();
    g.fillStyle='#2b3b56';g.beginPath();g.arc(t.x-30,y+21,6,0,TAU);g.fill();
    g.beginPath();g.arc(t.x+30,y+21,6,0,TAU);g.fill();
    if(queue!==0){
      g.fillStyle='#ffd86b';
      g.beginPath();
      if(queue<0){g.moveTo(t.x,y-44);g.lineTo(t.x-12,y-30);g.lineTo(t.x+12,y-30)}
      else{g.moveTo(t.x,y+44);g.lineTo(t.x-12,y+30);g.lineTo(t.x+12,y+30)}
      g.closePath();g.fill();
    }
  };

  const draw=()=>{
    g.fillStyle='#101828';g.fillRect(0,0,W,H);
    LANES.forEach((y,i)=>{
      g.strokeStyle='#243349';g.lineWidth=8;
      g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();
      g.strokeStyle='#33465f';g.lineWidth=2;
      for(let x=8;x<W;x+=26){g.beginPath();g.moveTo(x,y-9);g.lineTo(x,y+9);g.stroke()}
      g.fillStyle=COL[i];g.fillRect(586,y-30,54,60);
      g.strokeStyle='#eaf3ff';g.lineWidth=3;g.strokeRect(586,y-30,54,60);
      g.fillStyle='rgba(0,0,0,.25)';g.fillRect(596,y-16,34,32);
    });
    JX.forEach(jx=>{
      LANES.forEach(y=>{
        g.fillStyle='#3d5273';g.beginPath();
        g.moveTo(jx,y-9);g.lineTo(jx+9,y);g.lineTo(jx,y+9);g.lineTo(jx-9,y);g.closePath();g.fill();
      });
      g.strokeStyle='#2b3c55';g.lineWidth=2;
      g.beginPath();g.moveTo(jx,LANES[0]-40);g.lineTo(jx,LANES[2]+40);g.stroke();
    });
    if(train&&queue!==0){
      const tl=Math.max(0,Math.min(2,train.lane+queue)),ty=LANES[tl];
      g.save();g.strokeStyle='#ffd86b';g.lineWidth=5;g.setLineDash([11,11]);
      g.beginPath();g.moveTo(train.x+42,ty);g.lineTo(566,ty);g.stroke();g.setLineDash([]);
      g.fillStyle='#ffd86b';g.beginPath();g.moveTo(580,ty);g.lineTo(562,ty-11);g.lineTo(562,ty+11);g.closePath();g.fill();
      g.restore();
    }
    if(train)drawTrain(train);
    if(flash>0){g.globalAlpha=flash*.25;g.fillStyle=flashCol;g.fillRect(0,0,W,H);g.globalAlpha=1}
  };

  const cardEl=()=>document.getElementById('rlEnd');
  const endCard=()=>{
    const old=cardEl();if(old)old.remove();
    const rec=(score>best0)?'🏆 رقم جديد':('لسه مش أحسن من '+best0);
    el.insertAdjacentHTML('afterbegin','<div class="panel" id="rlEnd" style="text-align:center;margin:0 auto 8px;max-width:400px">'+
      '<div style="font-size:18px;font-weight:800">خلصت الأرواح</div>'+
      '<div class="muted" style="font-size:13px;margin-top:4px">وصلت '+score+' قطر · أحسن '+best+'</div>'+
      '<div class="muted" style="font-size:13px;margin-top:2px">'+rec+'</div>'+
      '<button class="btn" id="rlR" style="margin-top:10px;font-size:15px;padding:10px;max-width:200px">العب تاني</button>'+
      '<button class="btn alt" id="rlS" style="margin-top:8px;font-size:15px;padding:10px;max-width:200px">شارك نتيجتك</button></div>');
    const rb=$('#rlR',el);if(rb)rb.onclick=()=>restart();
    const sb=$('#rlS',el);if(sb)sb.onclick=()=>{try{shareResult('rail','وصّلت '+score+' قطر في «حوّل حارة القطر» 🚂')}catch(e){}};
  };
  const restart=()=>{const c=cardEl();if(c)c.remove();
    frozen=false;over=false;score=0;lives=3;train=null;queue=0;spawnT=.6;speed=112;best0=best;msg='يلا، قطار جديد';upd();draw()};
  const push=q=>{
    if(over){restart();return}
    queue=(queue===q)?0:q;
    msg=queue<0?'القطر هيطلع فوق عند أول تقاطع':(queue>0?'القطر هينزل تحت عند أول تقاطع':'لغيت التغيير');
    upd();draw();
  };
  $('#rlup',el).onclick=()=>push(-1);
  $('#rldn',el).onclick=()=>push(1);

  const stopT=every(40,()=>{
    if(frozen)return;
    if(flash>0)flash=Math.max(0,flash-.06);
    step(.04);step(.04);
    upd();draw();
  });

  window.__raildbg=()=>({train:train?{x:train.x,lane:train.lane,col:train.col}:null,queue,score,lives,over,spawnT,speed,best,msg});
  window.__railspawn=(lane,col,x)=>spawn(lane,col,x);
  window.__railstep=n=>{for(let i=0;i<(n||1);i++){step(.04);step(.04)}draw()};
  window.__railqueue=q=>push(q);
  window.__rail={
    st:()=>({score,best,best0,lives,over,msg,queue,speed,spawnT,
      train:train?{x:train.x,lane:train.lane,col:train.col}:null,
      previewLane:(train&&queue!==0)?Math.max(0,Math.min(2,train.lane+queue)):null,
      pips:(()=>{const r=[];for(let k=0;k<3;k++){const p=$('#rlp'+k,el);r.push(p?p.style.background:'')}return r})(),
      cardText:(cardEl()?cardEl().textContent:''),cardFirst:(cardEl()?el.firstElementChild===cardEl():false),
      hasShare:!!document.getElementById('rlS')}),
    push:q=>{push(q);return queue},
    spawn:(lane,col,x)=>{spawn(lane,col,x);draw();return true},
    step:n=>{for(let i=0;i<(n||1);i++){step(.04);step(.04)}draw();return true},
    setX:v=>{if(train){train.x=v;draw()}return train?train.x:-1},
    end:()=>{lives=0;over=true;if(score>best){best=score;store.set('railbest',best)}endCard();upd();draw();return true},
    reset:()=>{restart();return true},
    share:()=>{const b=document.getElementById('rlS');if(!b)return false;b.click();return true},
    cardText:()=>{const c=cardEl();return c?c.textContent:''},
    freeze:()=>{frozen=true;try{stopT()}catch(e){}}
  };
  spawnT=.6;upd();draw();
});
