/* ===== نفخ البالون ===== */
add('inflate','نفخ البالون','🎈','ألعاب مهارة','دوس واستمر عشان تنفخ البالون وسيب قبل ما يفرقع، كل ما يكبر النقط تزيد',el=>{
  const ok=alive();
  const W=640,H=800,TAU=6.283185,BX=320,BY=470,N=6;
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>(AR[+c]===undefined?c:AR[+c])).join('');
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let s=0.08,pop=0.6,st='idle',round=1,score=0,total=0,tk=0,fx=[],msg='',msgT=0,rest=0,over=false,flash=0,flashC='',col=0,fly=0,got=0,pops=0,maxGot=0;
  let best=store.get('infbest',0)||0,prevBest=best,rec=false,frozen=false;
  const COL=['#ff4d6d','#4aa3ff','#ffd23a','#5ee08a','#c77dff','#ff9a3c'];
  el.innerHTML=`<div id="inEnd" style="display:none"></div><div class="panel row" style="justify-content:space-between;gap:4px"><span style="white-space:nowrap">نقط <b class="gold" id="is" style="font-size:19px">٠</b></span><span style="white-space:nowrap">بالون <b id="ir" style="font-size:17px">١/${ar(N)}</b></span><span style="white-space:nowrap">أحسن <b class="gold" id="ib" style="font-size:17px">${ar(best||0)}</b></span></div><canvas id="ic" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none;user-select:none"></canvas><div class="panel" id="im" style="text-align:center;font-size:14px;margin-top:8px">دوس واستمر عشان تنفخ، وسيب قبل ما يفرقع</div>`;
  const cv=$('#ic'),g=cv.getContext('2d');
  const hud=()=>{const x=$('#is');if(x)x.textContent=ar(score);const y=$('#ir');if(y)y.textContent=ar(Math.min(round,N))+'/'+ar(N);const z=$('#ib');if(z)z.textContent=ar(best||0)};
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;
  (()=>{
    const b=bg.getContext('2d');
    const gr=b.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#7fd3ff');gr.addColorStop(1,'#e8f7ff');
    b.fillStyle=gr;b.fillRect(0,0,W,H);
    b.fillStyle='rgba(255,255,255,.8)';for(const [x,y,r] of [[110,140,32],[150,134,26],[500,220,34],[540,212,24],[90,620,28],[560,650,30]]){b.beginPath();b.arc(x,y,r,0,TAU);b.fill()}
    b.fillStyle='#6bbf59';b.fillRect(0,740,W,H);
    b.fillStyle='#b8c4d6';b.fillRect(BX-34,BY+170,68,70);b.fillRect(BX-48,BY+160,96,14);
  })();
  const isG=()=>round%3===0;
  const newB=()=>{s=0.08;pop=isG()?rr(0.32,0.85):rr(0.32,0.98);st='idle';col=(col+1)%COL.length;fly=0};
  const init=()=>{round=1;score=0;over=false;fx=[];pops=0;maxGot=0;rec=false;prevBest=store.get('infbest',0)||0;best=prevBest;newB();hud()};
  const rad=()=>40+s*150;
  const paint=()=>{
    g.drawImage(bg,0,0);
    if(st!=='burst'&&st!=='gone'){
      const r=rad();let x=BX,y=BY-fly;
      if(st==='hold'&&s>pop-0.12){x+=Math.sin(tk*1.4)*(2+(s-(pop-0.12))*40)}
      g.save();g.translate(x,y);
      g.strokeStyle='rgba(60,60,60,.6)';g.lineWidth=3;g.beginPath();g.moveTo(0,r*1.12);g.quadraticCurveTo(10,r*1.12+40,0,r*1.12+80);g.stroke();
      const gg=g.createRadialGradient(-r*0.3,-r*0.3,r*0.1,0,0,r*1.1);gg.addColorStop(0,'#fff');gg.addColorStop(0.25,COL[col]);gg.addColorStop(1,'#00000055');
      g.fillStyle=isG()?'#ffd23a':COL[col];g.beginPath();g.ellipse(0,0,r*0.9,r*1.08,0,0,TAU);g.fill();
      g.fillStyle=gg;g.globalAlpha=.55;g.beginPath();g.ellipse(0,0,r*0.9,r*1.08,0,0,TAU);g.fill();g.globalAlpha=1;
      g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.ellipse(-r*0.35,-r*0.4,r*0.14,r*0.24,-0.5,0,TAU);g.fill();
      g.fillStyle=COL[col];g.beginPath();g.moveTo(-8,r*1.08);g.lineTo(8,r*1.08);g.lineTo(0,r*1.08+14);g.closePath();g.fill();
      g.restore();
    }
    for(const f of fx){g.globalAlpha=Math.min(1,f.t/10);g.fillStyle=f.c;g.fillRect(f.x,f.y,f.z||7,f.z||7)}
    g.globalAlpha=1;
    if(flash>0){g.fillStyle=flashC.replace('A',String(flash/14*0.5));g.fillRect(0,0,W,H)}
    g.save();g.direction='ltr';g.textAlign='center';
    g.fillStyle='rgba(30,50,90,.9)';g.font='bold 54px system-ui';g.fillText(ar(pts()),BX,90);
    g.restore();
    g.fillStyle='rgba(30,50,90,.5)';g.font='bold 22px system-ui';g.textAlign='center';g.fillText(isG()?'بالون ذهبي: النقط x2':'النقط لو سيبت دلوقتي',BX,122);
    if(msgT>0){g.save();g.direction='ltr';g.textAlign='center';g.fillStyle='#d6204a';g.font='bold 40px system-ui';g.fillText(msg,BX,700);g.restore()}
  };
  const pts=()=>Math.max(1,Math.round(s*100*(s*100)/30))*(isG()?2:1);
  const shareLine=()=>'لعبت «نفخ البالون» 🎈\nجمعت '+ar(score)+' نقطة وفرقعت '+ar(pops)+' بالون · أحسن بالونة '+ar(maxGot)+' نقطة'+(rec?'\n🏆 رقم جديد':'');
  const finish=()=>{
    over=true;
    if(score>prevBest){best=score;rec=true;store.set('infbest',best)}else{rec=false}
    hud();
    const m=$('#im');if(m)m.style.display='none';
    const p=$('#inEnd');
    if(p){
      p.style.display='block';
      p.innerHTML='<div class="panel pop" style="text-align:center;padding:14px">'+
        '<div class="big good">خلصت البالونات</div>'+
        '<div style="margin-top:6px;font-size:15px">جمعت <b class="gold">'+ar(score)+'</b> نقطة · فرقعت <b class="gold">'+ar(pops)+'</b> بالون</div>'+
        '<div class="muted" style="margin-top:4px">أحسن بالونة: <b class="gold">'+ar(maxGot)+'</b> نقطة</div>'+
        '<div class="muted" style="margin-top:2px">'+(rec?'🏆 رقم جديد':(prevBest>0?('أحسن نتيجة قبل كده: '+ar(prevBest)):'لسه مفيش رقم — جرّب تاني'))+'</div>'+
        '<div class="row" style="gap:8px;margin-top:10px"><button class="btn" id="inAgain" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'+
        '<button class="btn alt" id="inSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button></div></div>';
      const b=$('#inAgain');if(b)b.onclick=()=>reset();
      const s2=$('#inSh');if(s2)s2.onclick=()=>shareResult('inflate',shareLine());
      try{p.scrollIntoView({block:'center'})}catch(e){}
    }
  };
  const advance=()=>{round++;hud();if(round>N)finish();else newB()};
  const down=()=>{if(over||st!=='idle')return;st='hold'};
  const up=()=>{
    if(st!=='hold')return;
    got=pts();score+=got;if(got>maxGot)maxGot=got;hud();st='gone';fly=0;rest=36;msg='+'+ar(got);msgT=36;beep(600+Math.min(600,got*8),.08);flash=0;
    for(let i=0;i<10;i++)fx.push({x:BX+rr(-40,40),y:BY-rr(0,80),vx:rr(-2,2),vy:rr(-5,-1),t:20,c:'#ffd23a'});
  };
  const step=()=>{
    tk++;
    for(const f of fx){f.x+=f.vx;f.y+=f.vy;f.vy+=0.25;f.t--}
    fx=fx.filter(f=>f.t>0);
    if(flash>0)flash--;if(msgT>0)msgT--;
    if(over)return;
    if(st==='hold'){
      s+=0.0065;
      if(s>=pop){
        st='burst';pops++;rest=34;beep(150,.3);buzz(90);flash=14;flashC='rgba(255,255,255,A)';msg='فرقع!';msgT=34;
        const r=rad();for(let i=0;i<30;i++){const a=rr(TAU);fx.push({x:BX,y:BY,vx:Math.cos(a)*rr(3,9),vy:Math.sin(a)*rr(3,9),t:24,c:COL[col],z:9})}
      }
    }else if(st==='gone'){
      fly+=14;rest--;if(rest<=0)advance();
    }else if(st==='burst'){
      rest--;if(rest<=0)advance();
    }
  };
  const reset=()=>{
    const p=$('#inEnd');if(p){p.style.display='none';p.innerHTML=''}
    const m=$('#im');if(m)m.style.display='';
    tk=0;init();paint();
  };
  const onUp=()=>up();
  cv.addEventListener('pointerdown',e=>{down();if(e&&e.preventDefault)e.preventDefault()});
  cv.addEventListener('pointerup',onUp);cv.addEventListener('pointercancel',onUp);cv.addEventListener('pointerleave',onUp);
  let loopOn=true;
  window.__inf=()=>({score:()=>score,round:()=>round,over:()=>over,st:()=>st,s:()=>s,pop:()=>pop,pops:()=>pops,isG:()=>isG(),pts:()=>pts(),
    maxGot:()=>maxGot,best:()=>prevBest,rec:()=>rec,
    step:n=>{for(let i=0;i<n;i++)step();paint()},
    inflateTo:t=>{let k=0;while(st==='hold'&&s<t&&k<2000){step();k++}paint()},
    pilot:()=>{let k=0;while(!over&&k<20000){if(st==='idle')down();if(st==='hold'&&s>=Math.min(0.62,pop-0.08))up();step();k++}paint()},
    setScore:n=>{score=n;hud()},
    card:()=>{const c=$('#inEnd');return !!c&&c.style.display!=='none'},
    cardText:()=>{const c=$('#inEnd');return c?c.textContent:''},
    cardFirst:()=>{const c=$('#inEnd');return !!c&&el.firstElementChild===c},
    hasShare:()=>!!$('#inSh'),
    share:()=>{const b=$('#inSh');if(b)b.click();return true},
    shareLine:()=>shareLine(),
    restart:()=>{reset();return true},
    hud:()=>{const a=$('#is'),b=$('#ir'),c=$('#ib');return (a?a.textContent:'')+'/'+(b?b.textContent:'')+'/'+(c?c.textContent:'')},
    freeze:v=>{frozen=!!v;if(v)loopOn=false;else loopOn=true},
    render:()=>paint(),off:()=>{loopOn=false}});
  init();paint();
  every(16,()=>{if(!loopOn||frozen)return;step();paint()});
});
