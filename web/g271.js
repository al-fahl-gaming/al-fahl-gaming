/* ===== خط واحد ===== */
add('oneline','خط واحد','✏️','ألعاب ذكاء','ارسم الشكل كله من غير ما ترفع صباعك، وكل خط بتمشيه مرة واحدة بس — ٨ أشكال بساعة وأفضل وقت بيتحفظ',el=>{
  const W=640,H=520,TAU=6.2831853;
  const P5=[];for(let i=0;i<5;i++){const a=-Math.PI/2+i*2*Math.PI/5;P5.push([320+170*Math.cos(a),250+170*Math.sin(a)])}
  const LEVELS=[
    {n:[[190,110],[450,110],[450,370],[190,370]],e:[[0,1],[1,2],[2,3],[3,0]]},
    {n:[[320,100],[170,390],[470,390]],e:[[0,1],[1,2],[2,0]]},
    {n:P5,e:[[0,2],[2,4],[4,1],[1,3],[3,0]]},
    {n:[[200,190],[440,190],[440,410],[200,410],[320,80]],e:[[0,1],[1,2],[2,3],[3,0],[0,4],[1,4]]},
    {n:[[200,90],[200,200],[200,310],[200,420],[440,90],[440,200],[440,310],[440,420]],e:[[0,1],[1,2],[2,3],[4,5],[5,6],[6,7],[0,4],[1,5],[2,6],[3,7],[1,6],[2,5]]},
    {n:[[200,90],[440,90],[200,410],[440,410],[320,250]],e:[[0,1],[2,3],[0,4],[1,4],[2,4],[3,4]]},
    {n:[[190,180],[450,180],[450,400],[190,400],[320,300]],e:[[0,1],[1,2],[2,3],[3,0],[0,4],[1,4]]},
    {n:[[200,110],[440,110],[440,370],[200,370],[320,240]],e:[[0,1],[1,2],[2,3],[3,0],[0,4],[2,4]]}
  ];
  let li=0,done=0,over=false,msg='ابدأ من أي نقطة واسحب على الخطوط',used=LEVELS[0].e.map(()=>0),cur=-1,started=false;
  let timeAdj=0,elapsed=0,t0=null,times=[];
  const now=()=>Date.now()+timeAdj;
  const best=()=>+(store.get('olbt',0)||0);

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:12.5px;text-align:center;padding:8px 6px">
    <span>الشكل <b class="gold" id="oln" style="font-size:18px">1</b> من 8</span>
    <span>خلصت <b id="old" style="font-size:18px">0</b></span>
    <span>الوقت <b class="gold" id="olt" style="font-size:18px">0.0</b></span></div>
  <div class="row"><canvas id="olc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0f1a2b;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="olh">${msg}</div>`;
  const cv=$('#olc',el),g=cv.getContext('2d');

  const liveT=()=>{
    const s=elapsed+(t0?((now()-t0)/1000):0);
    const b=$('#olt',el);if(b)b.textContent=s.toFixed(1);
  };
  const upd=()=>{
    const a=$('#oln',el);if(a)a.textContent=li+1;
    const b=$('#old',el);if(b)b.textContent=done;
    const c=$('#olh',el);if(c)c.textContent=msg;
    liveT();
  };

  const draw=()=>{
    g.fillStyle='#0f1a2b';g.fillRect(0,0,W,H);
    const L=LEVELS[li];
    L.e.forEach((ed,i)=>{
      const a=L.n[ed[0]],b=L.n[ed[1]];
      g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);
      g.lineCap='round';g.lineWidth=used[i]?9:6;
      g.strokeStyle=used[i]?'#ffd86b':'#3f5877';g.stroke();
    });
    L.n.forEach((p,i)=>{
      g.beginPath();g.arc(p[0],p[1],12,0,TAU);
      g.fillStyle='#eaf3ff';g.fill();
      g.lineWidth=3;g.strokeStyle='#0f1a2b';g.stroke();
      if(i===cur){
        g.beginPath();g.arc(p[0],p[1],21,0,TAU);
        g.lineWidth=4;g.strokeStyle='#6ee7a8';g.stroke();
      }
    });
  };

  const dropCard=()=>{const c=$('#olend',el);if(c)c.remove()};

  const showCard=()=>{
    dropCard();
    const tot=elapsed,bt=best();
    let fast=-1,ft=1e9;
    times.forEach((t,i)=>{if(t<ft){ft=t;fast=i}});
    const isBest=!(bt>0)||tot<bt;
    if(isBest)store.set('olbt',+tot.toFixed(1));
    const tail=isBest?'🏆 أفضل وقت جديد':'لسه مش أحسن من '+(+bt).toFixed(1)+' ث';
    el.insertAdjacentHTML('afterbegin',`<div class="panel pop" id="olend" style="text-align:center;padding:12px;margin:0 0 8px">
      <div class="big gold">خلصت الـ٨ أشكال ⏱</div>
      <div style="font-size:15px;margin-top:4px">الوقت الكلي <b class="gold">${tot.toFixed(1)} ث</b></div>
      <div class="muted" style="font-size:12.5px;margin-top:3px">أفضل وقت عندك <b class="gold">${(+(store.get('olbt',0)||0)).toFixed(1)} ث</b></div>
      <div class="muted" style="font-size:12.5px;margin-top:2px">أسرع شكل: <b class="gold">الشكل ${fast+1}</b> في <b class="gold">${ft.toFixed(1)} ث</b></div>
      <p class="muted" style="margin:6px 0 8px">${tail}</p>
      <div class="row" style="gap:8px;justify-content:center"><button class="btn" id="olw">العب تاني</button><button class="btn" id="olsh">شارك نتيجتك</button></div></div>`);
    const w2=$('#olw',el);if(w2)w2.onclick=restart;
    const sh=$('#olsh',el);if(sh)sh.onclick=()=>shareResult('oneline','خلصت الـ٨ أشكال في «خط واحد» في '+tot.toFixed(1)+' ثانية على الفحل جيمنج');
  };

  const resetUsed=()=>{used=LEVELS[li].e.map(()=>0);cur=-1;started=false;t0=null};

  const restart=()=>{
    li=0;done=0;over=false;elapsed=0;t0=null;times=[];timeAdj=0;
    msg='ابدأ من أي نقطة واسحب على الخطوط';resetUsed();dropCard();upd();draw();
  };

  const complete=()=>{
    if(t0){times.push((now()-t0)/1000);elapsed+=(now()-t0)/1000;t0=null}
    done++;started=false;cur=-1;
    if(li<LEVELS.length-1){li++;used=LEVELS[li].e.map(()=>0);msg='تمام! الشكل اللي بعده'}
    else{over=true;msg='خلصت كل الأشكال بخط واحد!'}
    upd();draw();
    if(over)showCard();
  };

  const startAt=i=>{
    if(over||started)return false;
    if(!LEVELS[li].n[i])return false;
    cur=i;started=true;t0=now();msg='كمّل الخطوط من غير ما ترفع صباعك';upd();draw();return true;
  };

  const to=i=>{
    if(!started||cur<0)return false;
    if(!LEVELS[li].n[i]||i===cur)return false;
    const L=LEVELS[li];
    const k=L.e.findIndex((ed,j)=>!used[j]&&((ed[0]===cur&&ed[1]===i)||(ed[1]===cur&&ed[0]===i)));
    if(k<0)return false;
    used[k]=1;cur=i;
    if(used.every(x=>x)){complete();return true}
    draw();liveT();return true;
  };

  const endDrag=()=>{
    if(started&&cur>=0&&!used.every(x=>x)){resetUsed();msg='لسه فيه خطوط — حاول تاني';upd();draw()}
    started=false;cur=-1;
  };

  const toXY=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
  const hit=(x,y)=>{let bi=-1,bd=46;LEVELS[li].n.forEach((p,i)=>{const d=Math.hypot(p[0]-x,p[1]-y);if(d<bd){bd=d;bi=i}});return bi};

  cv.addEventListener('pointerdown',e=>{
    if(over){restart();return}
    const p=toXY(e),i=hit(p.x,p.y);
    if(i>=0&&!started)startAt(i);
  });
  cv.addEventListener('pointermove',e=>{
    if(!started||cur<0)return;
    const p=toXY(e),i=hit(p.x,p.y);
    if(i<0||i===cur)return;
    to(i);
  });
  cv.addEventListener('pointerup',endDrag);
  cv.addEventListener('pointercancel',endDrag);
  cv.addEventListener('pointerleave',()=>{});

  every(100,liveT);

  window.__oldbg=()=>({li,done,over,used:used.slice(),cur,started});
  window.__ollevels=()=>LEVELS.map(L=>({n:L.n.map(p=>p.slice()),e:L.e.map(x=>x.slice())}));
  window.__olx={
    st:()=>({li,done,over,used:used.slice(),cur,started,card:!!$('#olend',el),share:!!$('#olsh',el),
      elapsed:+elapsed.toFixed(1),timeTxt:($('#olt',el)||{textContent:''}).textContent,best:+(store.get('olbt',0)||0),
      times:times.map(t=>+t.toFixed(1)),msg:($('#olh',el)||{textContent:''}).textContent}),
    startAt:i=>startAt(i),
    to:i=>to(i),
    release:()=>endDrag(),
    advance:s=>{timeAdj+=s*1000;liveT()},
    reset:()=>restart(),
    dismiss:dropCard,
    cardText:()=>{const c=$('#olend',el);return c?c.textContent:''}
  };
  upd();draw();
});
