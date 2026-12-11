/* ===== لعبة الحجلة ===== */
add('hopscotch','لعبة الحجلة','🦶','ألعاب مهارة','ارمي الطوبة في المربع الصح، وبعدين اقفز على المربعات بالترتيب من غير ما تدوس على مربع الطوبة، بسرعة قبل ما الوقت يخلص. وفي الآخر بيطلعلك كارت فيه المستوى اللي وصلتله وعدد القفزات وأحسن مستوى',el=>{
  const LAYOUT=[[1,2],[2,1],[2,3],[3,2],[4,1],[4,3],[5,2],[6,1],[6,3],[7,2]];
  let best=Number(store.get('hopbest',0))||0,beforeBest=best,justBest=false;
  let lvl=1,tries=3,phase='throw',stone=1,next=0,bar=0,dir=1,zone=[40,60],msg='',order=[];
  let barT=0,hopT=0,hopLeft=0,hopMax=2000,hops=0,throws=0,over=false;

  if(!document.getElementById('hpcss'))document.head.insertAdjacentHTML('beforeend',`<style id="hpcss">
#hpg{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(7,50px);gap:6px;max-width:400px;margin:0 auto;padding:10px;border-radius:16px;background:linear-gradient(180deg,#1d2b39,#2c4155);box-shadow:inset 0 0 20px #0007,0 8px 20px #0005;touch-action:manipulation;-webkit-user-select:none;user-select:none}
#hpg .sq{display:flex;align-items:center;justify-content:center;position:relative;border:3px dashed rgba(255,255,255,.55);border-radius:10px;color:#eaf6ff;font-weight:700;font-size:20px;cursor:pointer;transition:background .15s,box-shadow .15s,border-color .15s}
#hpg .sq.on{background:rgba(255,213,74,.22);border-color:#ffd54a;box-shadow:0 0 0 3px #ffd54a,0 0 16px #ffd54a66}
#hpg .sq.done{background:rgba(110,230,160,.16);border-color:rgba(110,230,160,.85);color:#bfffd6}
#hpg .sq.hps{background:rgba(255,255,255,.06)}
#hpg .sq.hps:after{content:'';position:absolute;left:7px;bottom:6px;width:13px;height:13px;border-radius:50%;background:radial-gradient(circle at 34% 30%,#dfe7ec,#4f5d69 74%);box-shadow:0 1px 3px #0009,inset 0 -2px 3px #0006}
#hpb{position:relative;max-width:400px;margin:0 auto 8px;height:22px;border-radius:11px;background:#0d1a26;box-shadow:inset 0 0 8px #0008;overflow:hidden}
#hpb i{position:absolute;top:0;bottom:0;right:0;background:linear-gradient(90deg,#3aa0ff,#7fe3ff);width:0}
#hpb u{position:absolute;top:0;bottom:0;background:rgba(110,230,160,.42);border-left:2px solid #6ee6a0;border-right:2px solid #6ee6a0}
#hpt{position:relative;max-width:400px;margin:0 auto 8px;height:10px;border-radius:5px;background:#0d1a26;overflow:hidden}
#hpt i{position:absolute;top:0;bottom:0;right:0;background:linear-gradient(90deg,#ffd54a,#ff9a3a);width:100%}
</style>`);

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span style="white-space:nowrap">المستوى <b class="gold" id="hpl" style="font-size:18px">1</b></span>
    <span style="white-space:nowrap">محاولات <b class="gold" id="hptr" style="font-size:18px">3</b></span>
    <span style="white-space:nowrap">أحسن <b id="hpb2" style="font-size:18px">0</b></span></div>
  <div id="hpend" class="panel" hidden style="text-align:center;margin:0 auto 8px;max-width:400px"><strong style="font-size:19px;color:#ffd54a">خلصت المحاولات</strong><p id="hpsc" style="margin:6px 0 2px;font-weight:700"></p><p id="hprec" class="muted" style="margin:0 0 10px"></p><div style="display:flex;gap:8px"><button class="btn" id="hpagain" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب من الأول</button><button class="btn alt" id="hpshare" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button></div></div>
  <div id="hpb"><u id="hpz" style="right:40%;width:20%"></u><i id="hpf"></i></div>
  <div id="hpt" style="display:none"><i id="hptf"></i></div>
  <div id="hpg"></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="hph">دوس «ارمي» عشان ترمي الطوبة في المربع</div>
  <div class="row" style="display:flex;gap:10px;max-width:400px;margin:10px auto 0">
    <button class="btn" id="hpgo" style="flex:1 1 0;font-size:17px;padding:13px;white-space:nowrap">ارمي</button>
    <button class="btn alt" id="hprs" style="flex:1 1 0;font-size:17px;padding:13px;white-space:nowrap">من جديد</button></div>`;

  const gEl=$('#hpg',el);
  const num=n=>gEl.querySelector('.sq[data-n="'+n+'"]');

  const hopTime=()=>Math.max(900,2100-(lvl-1)*110);
  const zoneHalf=()=>Math.max(7,17-(lvl-1)*2);
  const barSpeed=()=>100/Math.max(520,1250-(lvl-1)*55);

  const paint=()=>{
    for(let n=1;n<=10;n++){
      const c=num(n);if(!c)continue;
      let cls='sq';
      if(n===stone)cls+=' hps';
      if(phase==='hop'&&order[next]===n)cls+=' on';
      if(phase==='hop'&&order.indexOf(n)>-1&&order.indexOf(n)<next)cls+=' done';
      c.className=cls;
    }
  };

  const upd=()=>{
    const a=$('#hpl',el);if(a)a.textContent=lvl;
    const b=$('#hptr',el);if(b)b.textContent=tries;
    const c=$('#hpb2',el);if(c)c.textContent=best;
    const d=$('#hph',el);if(d)d.textContent=msg;
    const go=$('#hpgo',el);if(go){
      go.textContent=phase==='won'?'المستوى اللي بعده':'ارمي';
      go.disabled=phase==='hop'||phase==='lost';
      go.style.opacity=(phase==='hop'||phase==='lost')?'.45':'1';
    }
    const meter=$('#hpb',el);if(meter)meter.style.display=phase==='throw'?'block':'none';
    const tm=$('#hpt',el);if(tm)tm.style.display=phase==='hop'?'block':'none';
    const z=$('#hpz',el);if(z){z.style.right=(100-zone[1])+'%';z.style.width=(zone[1]-zone[0])+'%'}
    const f=$('#hpf',el);if(f)f.style.width=Math.max(0,Math.min(100,bar))+'%';
    const tf=$('#hptf',el);if(tf)tf.style.width=Math.max(0,Math.min(100,hopMax?hopLeft/hopMax*100:0))+'%';
    paint();
  };

  const stopBar=()=>{if(barT){clearInterval(barT);barT=0}};
  const stopHop=()=>{if(hopT){clearInterval(hopT);hopT=0}};

  const startBar=()=>{
    stopBar();bar=0;dir=1;
    const half=zoneHalf(),mid=25+Math.random()*50;
    zone=[Math.max(2,mid-half),Math.min(98,mid+half)];
    const f=$('#hpf',el);
    barT=setInterval(()=>{
      bar+=barSpeed()*16*dir;
      if(bar>=100){bar=100;dir=-1}
      if(bar<=0){bar=0;dir=1}
      if(f)f.style.width=bar+'%';
    },16);
    upd();
  };

  const startHop=()=>{
    stopHop();phase='hop';next=0;hopMax=hopTime();hopLeft=hopMax;
    const tf=$('#hptf',el);
    hopT=setInterval(()=>{
      hopLeft-=100;
      if(hopLeft<=0){hopLeft=0;fail('الوقت خلص والمربع فات')}
      else if(tf)tf.style.width=Math.max(0,hopLeft/hopMax*100)+'%';
    },100);
    msg='اقفز على '+order[0]+' الأول، بسرعة!';
    upd();
  };

  const tw=n=>n===1?'محاولة واحدة':n===2?'محاولتين':n+' محاولات';
  const scoreLine=()=>`وصلت للمستوى ${lvl} · عدد القفزات ${hops}`;
  const cardLine=()=>`وصلت للمستوى ${lvl} · عدد القفزات ${hops}<br>عدد الرميات ${throws}`;
  const showCard=()=>{
    const p=$('#hpend');if(!p)return;
    p.hidden=false;
    const sc=$('#hpsc');if(sc)sc.innerHTML=cardLine();
    const rc=$('#hprec');if(rc)rc.textContent=justBest?`رقم جديد: المستوى ${best}`:(best?`أحسن مستوى: ${best}`:'لسه مفيش رقم مسجل');
  };
  const fail=t=>{
    stopHop();tries--;
    if(tries<=0){
      phase='lost';over=true;
      if(lvl>beforeBest){best=lvl;store.set('hopbest',best);justBest=true}
      msg=t+'، خلصت المحاولات';
      beep(210,.2,'sawtooth',.1);
      showCard();
    } else if(phase==='hop'){
      beep(300,.12,'square',.09);
      startHop();
      msg=t+'، فاضل '+tw(tries)+'، ابدأ القفز من الأول';
    } else {
      msg=t+'، فاضل '+tw(tries);
      beep(300,.12,'square',.09);
      startBar();
    }
    upd();
  };

  const doThrow=()=>{
    if(phase!=='throw'||over)return;
    stopBar();throws++;
    const hit=bar>=zone[0]&&bar<=zone[1];
    if(!hit){fail('الطوبة طلعت بره المربع');return}
    beep(760,.08,'triangle',.1);
    startHop();
  };

  const hop=n=>{
    if(phase!=='hop'||over)return;
    if(n===stone){fail('دست على مربع الطوبة');return}
    if(n!==order[next]){
      if(order.indexOf(n)>next){fail('قفزت مربع، لازم بالترتيب');return}
      return;
    }
    beep(620+next*40,.06,'sine',.09);
    next++;hops++;
    if(next>=order.length){
      stopHop();phase='won';
      msg='عدّيت الحجلة كلها! المستوى '+lvl+' خلص';
      beep(880,.12);setTimeout(()=>beep(1180,.16),110);
    } else {
      hopLeft=hopMax;
      msg='تمام، بعدين '+order[next];
    }
    upd();
  };

  const build=()=>{
    stopBar();stopHop();
    phase='throw';tries=3;next=0;bar=0;over=false;
    const p=$('#hpend');if(p)p.hidden=true;
    stone=1+((Math.random()*9)|0);
    order=[];
    for(let n=1;n<=10;n++)if(n!==stone)order.push(n);
    gEl.innerHTML=LAYOUT.map((rc,i)=>'<div class="sq" data-n="'+(i+1)+'" style="grid-area:'+rc[0]+'/'+rc[1]+'">'+(i+1)+'</div>').join('');
    msg='الطوبة لازم تقع في المربع اللي فيه حجر، دوس «ارمي»';
    startBar();
  };

  const newRun=()=>{
    lvl=1;hops=0;throws=0;
    beforeBest=Number(store.get('hopbest',0))||0;best=beforeBest;justBest=false;
    build();upd();
  };

  gEl.addEventListener('pointerdown',e=>{
    const t=e.target.closest?e.target.closest('.sq'):null;
    if(!t||!gEl.contains(t))return;
    e.preventDefault();
    hop(+t.dataset.n);
  });

  $('#hpgo',el).onclick=()=>{
    if(phase==='throw')doThrow();
    else if(phase==='won'){lvl++;build()}
  };

  $('#hprs',el).onclick=()=>{build()};
  listen($('#hpagain',el),'click',newRun);
  listen($('#hpshare',el),'click',()=>{if(over)shareResult('hopscotch','لعبة الحجلة · '+scoreLine())});

  onLeave(()=>{stopBar();stopHop()});

  window.__hp=el.__hp={st:()=>({lvl,phase,tries,stone,next,bar,zone,msg,order:order.slice(),hopLeft,hops,throws,best,over}),
    hop:n=>hop(n),throwNow:()=>doThrow(),forceThrow:()=>{bar=(zone[0]+zone[1])/2;doThrow()},
    setBar:v=>{bar=v;upd()},setTries:n=>{tries=n;upd()},setLvl:n=>{lvl=n;build();upd()},
    failNow:()=>fail('اختبار'),newRun:()=>newRun(),
    card:()=>{const p=$('#hpend');return p&&!p.hidden?p.textContent:''},
    render:()=>upd(),off:()=>{stopBar();stopHop()}};

  newRun();
});
