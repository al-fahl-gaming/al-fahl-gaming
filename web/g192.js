/* ===== حلقة التوقيت ===== */
add('ringfit','حلقة التوقيت','⭕','ألعاب سرعة','الحلقة بتصغر، دوس في اللحظة اللي بتلزق فيها في الدايرة',el=>{
  const ok=alive();
  const W=640,H=800,TAU=6.283185;
  let dx=0,dy=0,cx=320,cy=380,tr=62,rad=260,sp=2.6,score=0,lives=3,over=false,fx=[],flash=0,flashC='',msg='',msgT=0,hold=0,res='',col=0,perf=0,strk=0;
  let best=store.get('rfbest',0)||0,maxStrk=0,bestAtStart=best,card=false;
  const COL=['#ff5a6a','#4aa3ff','#ffd23a','#5ee08a','#c77dff'];
  el.innerHTML=`<div class="panel row" style="justify-content:space-between;gap:4px"><span style="white-space:nowrap">نتيجة <b class="gold" id="rs" style="font-size:19px">0</b></span><span style="white-space:nowrap">محاولات <b id="rl" style="font-size:17px">3</b></span><span style="white-space:nowrap">أحسن <b class="gold" id="rb" style="font-size:17px">${best||0}</b></span><span style="white-space:nowrap">أطول سلسلة <b id="rk" style="font-size:17px">0</b></span></div><canvas id="rc" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas><div class="panel" id="rm" style="text-align:center;font-size:14px;margin-top:8px">دوس لما الحلقة تلزق في الدايرة بالظبط</div><div id="rend" style="display:none"></div>`;
  const cv=$('#rc'),g=cv.getContext('2d');
  const hud=()=>{const x=$('#rs');if(x)x.textContent=score;const y=$('#rl');if(y)y.textContent=lives;const z=$('#rb');if(z)z.textContent=best||0;const k=$('#rk');if(k)k.textContent=maxStrk};
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;
  (()=>{
    const b=bg.getContext('2d');
    const gr=b.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#24124a');gr.addColorStop(1,'#0b0820');
    b.fillStyle=gr;b.fillRect(0,0,W,H);
    for(let i=0;i<90;i++){b.fillStyle='rgba(255,255,255,'+(0.15+Math.random()*0.5)+')';const s=Math.random()*2+0.6;b.fillRect(Math.random()*W,Math.random()*H,s,s)}
  })();
  const nextRound=()=>{
    cx=225+Math.random()*190;cy=330+Math.random()*220;
    tr=Math.max(34,64-score*0.7);rad=tr+110+Math.random()*30;col=Math.floor(Math.random()*5);
    sp=Math.min(6.2,2.6+score*0.09);hold=0;dx=0;dy=0;if(score>=15){const a=Math.random()*TAU,m=Math.min(2.2,0.8+(score-15)*0.05);dx=Math.cos(a)*m;dy=Math.sin(a)*m}
  };
  const init=()=>{score=0;lives=3;over=false;fx=[];strk=0;perf=0;maxStrk=0;card=false;bestAtStart=best;const c=$('#rfEnd');if(c)c.remove();nextRound();hud()};
  const paint=()=>{
    g.drawImage(bg,0,0);
    g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.arc(cx,cy,tr,0,TAU);g.fill();
    g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.arc(cx,cy,tr,0,TAU);g.stroke();
    if(!hold){
      g.strokeStyle=COL[col];g.lineWidth=14;g.beginPath();g.arc(cx,cy,Math.max(4,rad),0,TAU);g.stroke();
      g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=3;g.beginPath();g.arc(cx,cy,Math.max(4,rad)+4,0,TAU);g.stroke();
    }else{
      g.strokeStyle=res==='ok'?'#5ee08a':'#ff5a6a';g.lineWidth=14;g.beginPath();g.arc(cx,cy,Math.max(4,rad),0,TAU);g.stroke();
    }
    for(const f of fx){g.globalAlpha=Math.min(1,f.t/10);g.fillStyle=f.c;g.fillRect(f.x,f.y,6,6)}
    g.globalAlpha=1;
    if(flash>0){g.fillStyle=flashC.replace('A',String(flash/16*0.3));g.fillRect(0,0,W,H)}
    g.fillStyle='rgba(255,255,255,.9)';g.font='bold 56px system-ui';g.textAlign='center';g.fillText(String(score),320,90);
    if(strk>1){g.fillStyle='#ffd23a';g.font='bold 26px system-ui';g.fillText('x'+strk,320,130)}
    if(msgT>0){g.fillStyle='#ffd23a';g.font='bold 34px system-ui';g.fillText(msg,320,740)}
  };
  const finish=()=>{
    over=true;
    const rec=score>bestAtStart;
    if(score>best){best=score;store.set('rfbest',best)}
    hud();
    const m=$('#rm');if(m)m.style.display='none';
    const old=$('#rfEnd');if(old)old.remove();
    const recLine=rec?'🏆 رقم جديد':(bestAtStart>0?('لسه مش أحسن من '+bestAtStart):'لسه مفيش رقم');
    el.insertAdjacentHTML('afterbegin','<div id="rfEnd" class="panel" style="text-align:center;margin-bottom:8px">'+
      '<div style="font-size:19px;font-weight:800">الدور خلص</div>'+
      '<div style="font-size:15px;opacity:.9;margin-top:4px">نتيجتك <b class="gold">'+score+'</b> — ظبطت '+perf+' مرة</div>'+
      '<div style="font-size:13px;opacity:.8;margin-top:2px">أطول سلسلة '+maxStrk+' · أحسن نتيجة '+best+'</div>'+
      '<div style="font-size:14px;font-weight:800;margin-top:6px">'+recLine+'</div>'+
      '<button class="btn" id="rr" style="margin-top:10px;width:100%">العب تاني</button>'+
      '<button class="btn alt" id="rrsh" style="margin-top:8px;width:100%">شارك نتيجتك</button></div>');
    card=true;
    const b=$('#rr');if(b)b.onclick=()=>openGame('ringfit');
    const sh=$('#rrsh');if(sh)sh.onclick=()=>{try{shareResult('ringfit','جبت '+score+' نقطة وظبطت '+perf+' مرة في «حلقة التوقيت» ⭕')}catch(e){}};
  };
  const burst=c=>{for(let i=0;i<14;i++){const a=Math.random()*TAU;fx.push({x:cx+Math.cos(a)*tr,y:cy+Math.sin(a)*tr,vx:Math.cos(a)*4,vy:Math.sin(a)*4-2,t:18,c})}};
  const judge=(err)=>{
    if(err<10){score+=3+Math.min(3,strk);perf++;strk++;if(strk>maxStrk)maxStrk=strk;msg='ظبط تمام +'+(3+Math.min(3,strk-1));msgT=36;res='ok';beep(1100,.07);burst('#ffd23a');flash=8;flashC='rgba(80,220,120,A)'}
    else if(err<24){score+=1;strk=0;msg='كويس +1';msgT=30;res='ok';beep(760,.06);burst('#6bd4ff');flash=6;flashC='rgba(80,160,255,A)'}
    else{lives--;strk=0;msg='بعيد';msgT=30;res='bad';beep(170,.25);buzz(60);flash=16;flashC='rgba(255,40,40,A)'}
    hud();hold=26;
    if(lives<=0)finish();
  };
  const step=()=>{
    for(const f of fx){f.x+=f.vx;f.y+=f.vy;f.vy+=0.2;f.t--}
    fx=fx.filter(f=>f.t>0);
    if(flash>0)flash--;if(msgT>0)msgT--;
    if(over)return;
    if(hold){hold--;if(hold===0)nextRound();return}
    rad-=sp;
    if(dx||dy){cx+=dx;cy+=dy;if(cx<200||cx>440)dx=-dx;if(cy<300||cy>560)dy=-dy}
    if(rad<tr-26){judge(99)}
  };
  const tap=()=>{if(over||hold)return;judge(Math.abs(rad-tr))};
  cv.addEventListener('pointerdown',e=>{tap();if(e&&e.preventDefault)e.preventDefault()});
  let loopOn=true;
  window.__rf=()=>({score:()=>score,lives:()=>lives,over:()=>over,strk:()=>strk,moving:()=>!!(dx||dy),rad:()=>rad,tr:()=>tr,
    step:n=>{for(let i=0;i<n;i++)step();paint()},
    aim:()=>{rad=tr+sp*0.4},
    pilot:n=>{let k=0;while(k<n&&!over){step();k++;if(!hold&&Math.abs(rad-tr)<sp*0.6)tap()}paint()},
    render:()=>paint(),off:()=>{loopOn=false}});
  window.__rfx={
    st:()=>({score,lives,over,strk,maxStrk,perf,rad:Math.round(rad),tr,best,bestAtStart,card,
      stored:(()=>{try{return store.get('rfbest',0)}catch(e){return -1}})()}),
    off:()=>{loopOn=false},
    setRad:v=>{rad=v;paint();return rad},
    tap:()=>{tap();paint();return true},
    step:n=>{for(let i=0;i<n;i++)step();paint()},
    reset:()=>{init();paint()},
    dismiss:()=>{const c=$('#rfEnd');if(c)c.remove();card=false;return true},
    cardText:()=>{const c=$('#rfEnd');return c?c.textContent:''},
    share:()=>{const b=$('#rrsh');if(b){b.click();return true}return false}};
  init();paint();
  every(16,()=>{if(!loopOn)return;step();paint()});
});
