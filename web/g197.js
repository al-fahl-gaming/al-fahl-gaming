/* ===== الشواية ===== */
add('grill','الشواية','🥩','ألعاب سرعة','شوي اللحمة ودوس عليها في اللحظة اللي تبقى مستوية بالظبط قبل ما تتحرق، ولو قدمت طلبات ورا بعض من غير غلط السلسلة بتكبر والنقط بتزيد',el=>{
  const W=640,H=800,TAU=6.283185;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const SL=[];for(let r=0;r<3;r++)for(let c=0;c<2;c++)SL.push({x:60+c*280,y:170+r*190,w:240,h:170});
  let flare=0,fnext=900,items=[],score=0,lives=3,over=false,fx=[],pops=[],flash=0,flashC='',msg='',msgT=0,tk=0,spawnT=40,served=0,strk=0,bestStreak=0;
  let best=Number(store.get('grbest',0))||0,beforeBest=best,justBest=false,lastHud=-1;
  el.innerHTML=`<div class="panel row" style="justify-content:space-between;gap:3px;padding:7px 6px"><span style="white-space:nowrap;font-size:11px">نقط <b class="gold" id="gs" style="font-size:17px">0</b></span><span style="white-space:nowrap;font-size:11px">محاولات <b id="gl" style="font-size:15px">3</b></span><span style="white-space:nowrap;font-size:11px">سلسلة <b id="gk" style="font-size:15px">0</b></span><span style="white-space:nowrap;font-size:11px">أحسن <b class="gold" id="gb" style="font-size:15px">${best||0}</b></span></div><canvas id="gc" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas><div class="panel" id="gm" style="text-align:center;font-size:14px;margin-top:8px">دوس على اللحمة لما تبقى في المنطقة الخضرا</div><div id="gend" class="panel" hidden style="text-align:center;margin-top:8px"><strong style="font-size:19px;color:#ffd54a">المطعم قفل</strong><p id="gsc" style="margin:6px 0 2px;font-weight:700"></p><p id="grec" class="muted" style="margin:0 0 10px"></p><div style="display:flex;gap:8px"><button class="btn" id="gagain" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button><button class="btn alt" id="gshare" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button></div></div>`;
  const cv=$('#gc'),g=cv.getContext('2d');
  const hud=()=>{const a=$('#gs');if(a)a.textContent=score;const b=$('#gl');if(b)b.textContent=lives;const c=$('#gb');if(c)c.textContent=best||0;const d=$('#gk');if(d)d.textContent=strk};
  const say=t=>{msg=t;msgT=34};
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;
  (()=>{
    const b=bg.getContext('2d');
    const gr=b.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#2a1810');gr.addColorStop(1,'#120a06');
    b.fillStyle=gr;b.fillRect(0,0,W,H);
    for(const s of SL){
      b.fillStyle='#2e2e34';b.fillRect(s.x,s.y,s.w,s.h);
      b.strokeStyle='#55555e';b.lineWidth=6;b.strokeRect(s.x,s.y,s.w,s.h);
      b.strokeStyle='#18181c';b.lineWidth=5;for(let i=1;i<7;i++){b.beginPath();b.moveTo(s.x+i*s.w/7,s.y+6);b.lineTo(s.x+i*s.w/7,s.y+s.h-6);b.stroke()}
    }
  })();
  const mk=(si)=>({s:si,t:0,type:Math.random()<0.5?0:1,done:0,sp:0.0042*(1+Math.min(1.2,score/80))*rr(0.9,1.15)});
  const mix=(t)=>{
    const stops=[[236,130,130],[214,120,80],[156,86,40],[96,50,24],[28,20,18]];
    const f=Math.min(0.9999,t)*4,i=Math.floor(f),k=f-i;
    const a=stops[i],b=stops[i+1];
    return 'rgb('+Math.round(a[0]+(b[0]-a[0])*k)+','+Math.round(a[1]+(b[1]-a[1])*k)+','+Math.round(a[2]+(b[2]-a[2])*k)+')';
  };
  const paint=()=>{
    g.drawImage(bg,0,0);
    for(const it of items){
      const s=SL[it.s],cx=s.x+s.w/2,cy=s.y+s.h/2;
      const alpha=it.done>0?Math.max(0,it.done/14):(it.done<0?0:1);
      g.save();g.globalAlpha=alpha;g.translate(cx,cy-(it.done>0?(14-it.done)*5:0));
      g.fillStyle=mix(it.t);g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=5;
      if(it.type===0){g.beginPath();g.moveTo(-80,-12);g.quadraticCurveTo(-90,-48,-30,-52);g.quadraticCurveTo(40,-62,82,-24);g.quadraticCurveTo(100,18,60,44);g.quadraticCurveTo(0,60,-60,38);g.quadraticCurveTo(-100,22,-80,-12);g.closePath();g.fill();g.stroke();
        g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.ellipse(24,-8,22,12,0.3,0,TAU);g.fill()}
      else{g.beginPath();g.moveTo(-84,-10);g.arc(-72,0,16,Math.PI/2,Math.PI*1.5);g.lineTo(72,-16);g.arc(72,0,16,-Math.PI/2,Math.PI/2);g.lineTo(-72,16);g.closePath();g.fill();g.stroke();
        g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=4;for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(i*20-8,-14);g.lineTo(i*20+8,14);g.stroke()}}
      g.restore();
      if(!it.done){
        const mx=s.x+14,my=s.y+s.h-24,mw=s.w-28;
        g.fillStyle='rgba(0,0,0,.5)';g.fillRect(mx,my,mw,14);
        g.fillStyle='rgba(80,220,120,.55)';g.fillRect(mx+mw*0.55,my,mw*0.25,14);
        g.fillStyle='rgba(255,230,80,.9)';g.fillRect(mx+mw*0.62,my,mw*0.12,14);
        g.fillStyle='#fff';g.fillRect(mx+mw*it.t-3,my-5,6,24);
        if(it.t>0.8){g.fillStyle='rgba(180,180,180,'+(0.3+0.3*Math.sin(tk*0.4))+')';for(let i=0;i<3;i++){g.beginPath();g.arc(cx-40+i*40+Math.sin(tk*0.2+i)*6,cy-70-((tk*2+i*20)%40),10,0,TAU);g.fill()}}
      }
    }
    for(const f of fx){g.globalAlpha=Math.min(1,f.t/10);g.fillStyle=f.c;g.fillRect(f.x,f.y,6,6)}
    g.globalAlpha=1;
    for(const p of pops){g.globalAlpha=Math.min(1,p.t/14);g.fillStyle=p.c;g.font='bold 34px system-ui';g.textAlign='center';g.fillText(p.txt,p.x,p.y);g.globalAlpha=1}
    if(flare>0){const a=0.12+0.08*Math.sin(tk*0.3);g.fillStyle='rgba(255,110,20,'+a+')';g.fillRect(0,0,W,H);g.fillStyle='#ff9a3c';g.font='bold 30px system-ui';g.textAlign='center';g.fillText('نار عالية! الشوي أسرع',320,150)}
    if(flash>0){g.fillStyle=flashC.replace('A',String(flash/14*0.3));g.fillRect(0,0,W,H)}
    g.fillStyle='rgba(255,255,255,.9)';g.font='bold 56px system-ui';g.textAlign='center';g.fillText(String(score),320,96);
    if(msgT>0){g.fillStyle='#ffd23a';g.font='bold 34px system-ui';g.fillText(msg,320,760)}
  };
  const scoreLine=()=>`جبت ${score} نقطة · عدد الطلبات ${served} · أطول سلسلة ${bestStreak}`;
  const cardLine=()=>`جبت ${score} نقطة · عدد الطلبات ${served}<br>أطول سلسلة ${bestStreak}`;
  const finish=()=>{
    over=true;
    justBest=score>beforeBest;
    if(justBest){best=score;store.set('grbest',best)}
    hud();
    const m=$('#gm');if(m)m.style.display='none';
    const p=$('#gend');
    if(p){
      p.hidden=false;
      const sc=$('#gsc');if(sc)sc.innerHTML=cardLine();
      const rc=$('#grec');if(rc)rc.textContent=justBest?`رقم جديد: ${best} نقطة`:(best?`أحسن نتيجة: ${best} نقطة`:'لسه مفيش نتيجة مسجلة');
    }
    beep(160,.4,'sawtooth');buzz(80);
  };
  const lose=(t,it)=>{
    lives--;strk=0;hud();beep(170,.25);buzz(60);flash=14;flashC='rgba(255,40,40,A)';say(t);
    const s=SL[it.s];for(let i=0;i<10;i++)fx.push({x:s.x+s.w/2,y:s.y+s.h/2,vx:rr(-4,4),vy:rr(-5,0),t:16,c:'#555'});
    it.done=14;it.bad=1;
    if(lives<=0)finish();
  };
  const serve=(it)=>{
    const t=it.t;let p=0,col='#ffd23a';
    if(t<0.4){lose('لسه نيّة',it);return}
    if(t<0.55){p=1;col='#cfcfcf';say('لسه شوية +1');strk=0}
    else if(t<0.62||t>0.74&&t<=0.8){p=3;strk++;say('مستوية +'+(3+Math.min(3,strk-1)))}
    else if(t<=0.74){p=5;col='#7dff9a';strk++;say('تمام التمام +'+(5+Math.min(3,strk-1)))}
    else{p=1;col='#cfcfcf';say('زودت شوية +1');strk=0}
    if(strk>1&&p>=3)p+=Math.min(3,strk-1);
    if(strk>bestStreak)bestStreak=strk;
    score+=p;served++;hud();beep(p>=5?1100:800,.06);
    const s=SL[it.s];
    pops.push({x:s.x+s.w/2,y:s.y+70,txt:'+'+p,col:col,t:30});
    for(let i=0;i<10;i++)fx.push({x:s.x+s.w/2,y:s.y+s.h/2,vx:rr(-4,4),vy:rr(-6,-1),t:18,c:'#ffd23a'});
    it.done=14;
  };
  const step=()=>{
    tk++;
    for(const f of fx){f.x+=f.vx;f.y+=f.vy;f.vy+=0.25;f.t--}
    fx=fx.filter(f=>f.t>0);
    for(const p of pops){p.y-=0.7;p.t--}
    pops=pops.filter(p=>p.t>0);
    if(flash>0)flash--;if(msgT>0)msgT--;
    if(over)return;
    for(const it of items){
      if(it.done>0){it.done--;if(it.done===0)it.done=-1;continue}
      if(it.done<0)continue;
      it.t+=it.sp*(flare>0?2:1);
      if(it.t>=1){it.t=1;lose('اتحرقت',it)}
    }
    items=items.filter(it=>it.done>=0);
    if(score>=15){if(flare>0)flare--;else{fnext--;if(fnext<=0){flare=190;fnext=800+Math.floor(rr(500));beep(260,.15)}}}
    spawnT--;
    if(spawnT<=0){
      const free=SL.map((s,i)=>i).filter(i=>!items.some(it=>it.s===i&&it.done>=0));
      if(free.length)items.push(mk(free[Math.floor(rr(free.length))]));
      spawnT=Math.round(rr(50,90)*(1-Math.min(0.45,score/150)));
    }
    if(score!==lastHud){lastHud=score;hud()}
  };
  const tap=(x,y)=>{
    if(over)return;
    for(const it of items){
      if(it.done)continue;const s=SL[it.s];
      if(x>=s.x&&x<=s.x+s.w&&y>=s.y&&y<=s.y+s.h){serve(it);return}
    }
  };
  cv.addEventListener('pointerdown',e=>{
    const r=cv.getBoundingClientRect();
    tap((e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height);
    if(e&&e.preventDefault)e.preventDefault()});
  const reset=()=>{
    items=[];score=0;lives=3;over=false;fx=[];pops=[];spawnT=30;served=0;strk=0;bestStreak=0;flare=0;fnext=900;flash=0;msgT=0;msg='';tk=0;lastHud=-1;
    beforeBest=Number(store.get('grbest',0))||0;best=beforeBest;justBest=false;
    const p=$('#gend');if(p)p.hidden=true;
    const m=$('#gm');if(m){m.style.display='';m.textContent='دوس على اللحمة لما تبقى في المنطقة الخضرا'}
    hud();paint();
  };
  listen($('#gagain'),'click',reset);
  listen($('#gshare'),'click',()=>{if(over)shareResult('grill','لعبة الشواية · '+scoreLine())});
  let loopOn=true;
  window.__gr=()=>({score:()=>score,lives:()=>lives,over:()=>over,served:()=>served,streak:()=>strk,bestStreak:()=>bestStreak,best:()=>best,before:()=>beforeBest,flare:()=>flare,setScore:n=>{score=n;hud()},reset:()=>reset(),
    items:()=>items.filter(i=>!i.done).map(i=>({s:i.s,t:i.t,x:SL[i.s].x+SL[i.s].w/2,y:SL[i.s].y+SL[i.s].h/2})),
    slots:()=>SL.map(s=>({x:s.x,y:s.y,w:s.w,h:s.h})),
    step:n=>{for(let i=0;i<n;i++)step();paint()},
    pilot:n=>{let k=0;while(k<n&&!over){step();k++;for(const it of items){if(!it.done&&it.t>=0.63&&it.t<0.72){serve(it)}}}paint()},
    die:()=>{lives=1;let it=items.find(i=>!i.done);if(!it){it=mk(0);it.t=0.999;items.push(it)}it.t=0.999},
    card:()=>{const p=$('#gend');return p&&!p.hidden?p.textContent:''},
    render:()=>paint(),off:()=>{loopOn=false}});
  reset();
  every(16,()=>{if(!loopOn)return;step();paint()});
});
