/* ===== حلبة التصويب ===== */
add('shooter','حلبة التصويب','🎯','ألعاب سرعة','اضرب الأهداف الحمرا المتحركة وماتضربش الزرقا، والوقت ٤٥ ثانية',el=>{
  const ok=alive();
  const W=640,H=800,TAU=6.283185,TOT=2800;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const ROWS=[260,430,600];
  let ts=[],score=0,left=TOT,over=false,fx=[],holes=[],flash=0,flashC='',msg='',msgT=0,tk=0,hits=0,shots=0,combo=0;
  let best=store.get('shbest',0)||0,prevBest=best,rec=false;
  el.innerHTML=`<div id="shEnd" style="display:none"></div>
  <div class="panel row" style="justify-content:space-between;gap:4px"><span style="white-space:nowrap">نقط <b class="gold" id="hs" style="font-size:19px">0</b></span><span style="white-space:nowrap">وقت <b id="ht" style="font-size:17px">45</b></span><span style="white-space:nowrap">أحسن نتيجة <b class="gold" id="hb" style="font-size:17px">—</b></span></div>
  <canvas id="hc" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas>
  <div class="panel" id="hm" style="text-align:center;font-size:14px;margin-top:8px">دوس على الأهداف الحمرا بسرعة وبعيد عن الزرقا</div>`;
  const cv=$('#hc'),g=cv.getContext('2d');
  const acc=()=>shots?Math.round(hits*100/shots):0;
  const hud=()=>{const x=$('#hs');if(x)x.textContent=score;const y=$('#ht');if(y)y.textContent=Math.ceil(left/(TOT/45));const z=$('#hb');if(z)z.textContent=(best>0)?best:'—'};
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;
  (()=>{
    const b=bg.getContext('2d');
    const gr=b.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#6a2f1c');gr.addColorStop(1,'#2b120c');
    b.fillStyle=gr;b.fillRect(0,0,W,H);
    b.fillStyle='#8a4a2a';b.fillRect(0,0,W,120);
    for(let i=0;i<7;i++){b.fillStyle=i%2?'#d6204a':'#fff2d8';b.fillRect(i*92,120,92,26)}
    for(const y of ROWS){b.fillStyle='#4a2414';b.fillRect(0,y+46,W,20);b.fillStyle='#6b3a22';b.fillRect(0,y+46,W,6)}
  })();
  const mk=(row)=>{
    const dir=Math.random()<0.5?1:-1;
    const bad=Math.random()<0.28;
    const gold=!bad&&Math.random()<0.1;
    return {row,x:dir>0?-50:W+50,dir,sp:rr(2.2,3.4)*(1+Math.min(0.9,(TOT-left)/TOT))*(gold?1.9:1),bad,gold,r:bad?38:gold?26:rr(34,44),dead:0};
  };
  const fill=()=>{for(let i=0;i<3;i++){if(ts.filter(t=>t.row===i).length<2&&Math.random()<0.03)ts.push(mk(i))}};
  const init=()=>{ts=[];for(let i=0;i<3;i++){const t=mk(i);t.x=rr(80,560);ts.push(t)}score=0;left=TOT;over=false;fx=[];holes=[];hits=0;shots=0;combo=0;hud()};
  const paint=()=>{
    g.drawImage(bg,0,0);
    for(const t of ts){
      const y=ROWS[t.row];
      if(t.dead>0){g.save();g.globalAlpha=Math.max(0,t.dead/12);g.translate(t.x,y+(12-t.dead)*4);g.scale(1,Math.max(0.1,t.dead/12))}else g.save();
      g.fillStyle='#4a2414';g.fillRect(t.x-4,y,8,54);
      if(t.bad){
        g.fillStyle='#2d6cd6';g.beginPath();g.arc(t.x,y,t.r,0,TAU);g.fill();g.strokeStyle='#fff';g.lineWidth=4;g.stroke();
        g.fillStyle='#fff';g.fillRect(t.x-6,y-24,12,48);g.fillRect(t.x-24,y-6,48,12);
      }else{
        const cl=t.gold?['#ffd23a','#fff6c8','#ffd23a','#fff6c8','#ff9a1f']:['#d6204a','#fff','#d6204a','#fff','#d6204a'];
        for(let i=0;i<5;i++){g.fillStyle=cl[i];g.beginPath();g.arc(t.x,y,t.r*(1-i*0.2),0,TAU);g.fill()}
        g.strokeStyle='#5a1020';g.lineWidth=3;g.beginPath();g.arc(t.x,y,t.r,0,TAU);g.stroke();
      }
      g.restore();
    }
    for(const h of holes){g.fillStyle='rgba(0,0,0,.55)';g.beginPath();g.arc(h.x,h.y,5,0,TAU);g.fill()}
    for(const f of fx){g.globalAlpha=Math.min(1,f.t/10);g.fillStyle=f.c;g.fillRect(f.x,f.y,6,6)}
    g.globalAlpha=1;
    if(flash>0){g.fillStyle=flashC.replace('A',String(flash/12*0.3));g.fillRect(0,0,W,H)}
    g.fillStyle='rgba(255,255,255,.92)';g.font='bold 54px system-ui';g.textAlign='center';g.fillText(String(score),320,84);
    g.fillStyle='rgba(255,255,255,.25)';g.fillRect(120,700,400,10);g.fillStyle=left<620?'#ff5a6a':'#ffd23a';g.fillRect(120,700,400*Math.max(0,left)/TOT,10);
    if(combo>1){g.fillStyle='#ffd23a';g.font='bold 28px system-ui';g.fillText('x'+combo,320,760)}
    if(msgT>0){g.fillStyle='#fff';g.font='bold 32px system-ui';g.fillText(msg,320,200)}
  };

  const recLine=()=>rec?'أحسن نتيجة ليك':(prevBest>0?'أحسن نتيجة قبل كده: '+prevBest:'لسه مفيش نتيجة مسجلة');
  const verdict=()=>score>=40?'تصويب حديد':(score>=20?'مش وحش':'محتاج تدريب');
  const shareLine=()=>'حلبة التصويب: '+score+' نقطة ودقة '+acc()+' من 100 في الفحل جيمنج';
  const hideCard=()=>{const c=$('#shEnd',el);if(c){c.style.display='none';c.innerHTML=''}};
  const showCard=()=>{
    const c=$('#shEnd',el);
    if(!c)return;
    c.innerHTML='<div class="panel" style="padding:14px;text-align:center;margin-bottom:10px">'+
      '<div class="big gold">خلص الوقت</div>'+
      '<div class="big" style="margin-top:2px">'+verdict()+'</div>'+
      '<div class="big gold" style="margin-top:2px">نقطك: '+score+'</div>'+
      '<div class="muted" style="margin-top:4px">الدقة: '+acc()+' من 100 · أهداف مظبوطة: '+hits+' من '+shots+' طلقة</div>'+
      '<div style="margin-top:4px;font-size:13px">'+recLine()+'</div>'+
      '<div class="row" style="gap:8px;margin-top:10px">'+
        '<button class="btn" id="shAg" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'+
        '<button class="btn alt" id="shSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
      '</div></div>';
    c.style.display='';
    const a=$('#shAg',el);if(a)a.onclick=()=>reset();
    const s=$('#shSh',el);if(s)s.onclick=()=>shareResult('shooter',shareLine());
    try{window.scrollTo(0,0)}catch(x){}
  };

  const finish=()=>{
    over=true;rec=false;
    if(score>prevBest&&score>0){rec=true;best=score;try{store.set('shbest',score)}catch(e){}}
    hud();beep(300,.3);
    const m=$('#hm');if(m)m.style.display='none';
    showCard();paint();
  };
  const step=()=>{
    tk++;
    for(const f of fx){f.x+=f.vx;f.y+=f.vy;f.vy+=0.3;f.t--}
    fx=fx.filter(f=>f.t>0);
    holes=holes.filter(h=>tk-h.t<90);
    if(flash>0)flash--;if(msgT>0)msgT--;
    if(over)return;
    left--;if(left%62===0)hud();
    if(left<=0){left=0;finish();return}
    for(const t of ts){if(t.dead>0){t.dead--;if(t.dead===0)t.dead=-1;continue}t.x+=t.dir*t.sp}
    ts=ts.filter(t=>t.dead>=0&&t.x>-80&&t.x<W+80);
    fill();
  };
  const shoot=(x,y)=>{
    if(over)return false;
    shots++;holes.push({x,y,t:tk});
    let hit=null;
    for(const t of ts){if(t.dead>0)continue;const d=Math.hypot(x-t.x,y-ROWS[t.row]);if(d<t.r+10){hit=t;t.d=d}}
    if(!hit){combo=0;beep(200,.04);return false}
    hit.dead=12;
    if(hit.bad){score=Math.max(0,score-5);combo=0;msg='ضربت الأزرق -5';msgT=36;beep(160,.25);buzz(60);flash=12;flashC='rgba(255,40,40,A)';for(let i=0;i<8;i++)fx.push({x:hit.x,y:ROWS[hit.row],vx:rr(-4,4),vy:rr(-5,0),t:16,c:'#2d6cd6'})}
    else{
      hits++;combo++;const c=hit.d<hit.r*0.35;const p=hit.gold?5:(c?2:1)+(combo>=3?1:0);score+=p;msg=hit.gold?'هدف ذهبي +5':c?'في النص +'+p:'+'+p;msgT=24;beep(c?1100:800,.05);hud();
      for(let i=0;i<8;i++)fx.push({x:hit.x,y:ROWS[hit.row],vx:rr(-4,4),vy:rr(-5,0),t:16,c:'#ffd23a'});
    }
    hud();return true;
  };
  cv.addEventListener('pointerdown',e=>{
    const r=cv.getBoundingClientRect();
    shoot((e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height);
    if(e&&e.preventDefault)e.preventDefault()});
  let loopOn=true;
  function reset(){
    rec=false;
    prevBest=store.get('shbest',0)||0;best=prevBest;
    hideCard();
    const m=$('#hm');if(m)m.style.display='';
    init();paint();
  }
  window.__sh=()=>({score:()=>score,left:()=>left,over:()=>over,hits:()=>hits,shots:()=>shots,
    best:()=>best,prevBest:()=>prevBest,rec:()=>rec,acc,verdict,recLine,shareLine,
    targets:()=>ts.filter(t=>t.dead<=0).map(t=>({x:t.x,y:ROWS[t.row],bad:t.bad,gold:t.gold,r:t.r})),
    step:n=>{for(let i=0;i<n;i++)step();paint()},
    pilot:n=>{let k=0;while(k<n&&!over){step();k++;if(k%6===0){const g2=ts.find(t=>t.dead<=0&&!t.bad&&t.x>40&&t.x<W-40);if(g2)shoot(g2.x,ROWS[g2.row])}}paint()},
    shoot:(x,y)=>shoot(x,y),
    render:()=>paint(),off:()=>{loopOn=false},on:()=>{loopOn=true},
    reset:()=>{reset()},
    card:()=>{const c=$('#shEnd',el);return !!c&&c.style.display!=='none'},
    cardText:()=>{const c=$('#shEnd',el);return c?c.textContent:''},
    cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='shEnd',
    hasShare:()=>!!$('#shSh',el),
    share:()=>{const b=$('#shSh',el);if(b){b.click();return true}return false},
    again:()=>{const b=$('#shAg',el);if(b){b.click();return true}return false},
    hud:()=>({s:$('#hs')?$('#hs').textContent:'',t:$('#ht')?$('#ht').textContent:'',b:$('#hb')?$('#hb').textContent:''}),
    msgShown:()=>{const m=$('#hm');return !!m&&m.style.display!=='none'},
    canvas:()=>cv,clientOf:(x,y)=>{const r=cv.getBoundingClientRect();return{x:r.left+x*(r.width/W),y:r.top+y*(r.height/H)}}});
  init();hud();paint();
  every(16,()=>{if(!loopOn)return;step();paint()});
});
