/* ===== توازن الميزان ===== */
add('seesaw','توازن الكورة','⚖️','ألعاب سرعة','دوس شمال أو يمين عشان تميل اللوح وتخلي الكورة متوازنة وتجمع النجوم',el=>{
  const ok=alive();
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>(AR[+c]===undefined?c:AR[+c])).join('');
  const W=640,H=800,TAU=6.283185,CX=320,CY=470,HL=250;
  let gust=0,gdir=0,gnext=420,a=0,av=0,p=0,pv=0,score=0,tk=0,over=false,fx=[],star=null,stars=0,flash=0,flashC='',msg='',msgT=0,dist=0,nextD=140,started=false,tilt=0;
  let best=store.get('ssbest',0)||0,prevBest=best,rec=false,secs=0,t0=0,frozen=false;
  el.innerHTML=`<div id="ssEnd" style="display:none"></div><div class="panel row" style="justify-content:space-between;gap:4px"><span style="white-space:nowrap">نتيجة <b class="gold" id="ts" style="font-size:19px">٠</b></span><span style="white-space:nowrap">نجوم <b id="tt" style="font-size:17px">٠</b></span><span style="white-space:nowrap">أحسن <b class="gold" id="tb" style="font-size:17px">${ar(best||0)}</b></span></div><canvas id="tc" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas><div class="panel" id="tm" style="text-align:center;font-size:14px;margin-top:8px">دوس على الشمال أو اليمين عشان تميل اللوح وماتخليش الكورة تقع</div>`;
  const cv=$('#tc'),g=cv.getContext('2d');
  const hud=()=>{const x=$('#ts');if(x)x.textContent=ar(score);const y=$('#tt');if(y)y.textContent=ar(stars);const z=$('#tb');if(z)z.textContent=ar(best||0)};
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;
  (()=>{
    const b=bg.getContext('2d');
    const gr=b.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#3a2d6b');gr.addColorStop(1,'#12102a');
    b.fillStyle=gr;b.fillRect(0,0,W,H);
    for(let i=0;i<80;i++){b.fillStyle='rgba(255,255,255,'+(0.15+Math.random()*0.5)+')';const s=Math.random()*2+0.6;b.fillRect(Math.random()*W,Math.random()*H,s,s)}
    b.fillStyle='#6b5a3a';b.beginPath();b.moveTo(CX-50,CY+130);b.lineTo(CX+50,CY+130);b.lineTo(CX,CY+8);b.closePath();b.fill();
    b.fillStyle='#4a3d28';b.fillRect(CX-130,CY+130,260,24);
  })();
  const init=()=>{a=0;av=0;p=0;pv=0;score=0;over=false;fx=[];star=null;stars=0;dist=0;nextD=140;started=false;tilt=0;gust=0;gdir=0;gnext=420;secs=0;t0=0;rec=false;prevBest=store.get('ssbest',0)||0;best=prevBest;hud()};
  const paint=()=>{
    g.drawImage(bg,0,0);
    g.save();g.translate(CX,CY);g.rotate(a);
    g.fillStyle='#c9a35a';g.fillRect(-HL,-12,HL*2,24);
    g.fillStyle='#e8c97a';g.fillRect(-HL,-12,HL*2,9);
    g.fillStyle='#d6204a';g.fillRect(-HL-4,-18,10,36);g.fillRect(HL-6,-18,10,36);
    if(star){g.fillStyle='#ffd23a';g.strokeStyle='#b8860b';g.lineWidth=2;g.beginPath();for(let i=0;i<10;i++){const rd=i%2?9:20;const an=i*0.6283-1.5708;g.lineTo(star.x*HL+Math.cos(an)*rd,-46+Math.sin(an)*rd)}g.closePath();g.fill();g.stroke()}
    const bx=p*HL;
    const gg=g.createRadialGradient(bx-6,-40,2,bx,-34,24);gg.addColorStop(0,'#fff');gg.addColorStop(0.3,'#6bd4ff');gg.addColorStop(1,'#1b5fd0');
    g.fillStyle=gg;g.beginPath();g.arc(bx,-34,22,0,TAU);g.fill();
    g.strokeStyle='#fff';g.lineWidth=3;g.stroke();
    g.restore();
    for(const f of fx){g.globalAlpha=Math.min(1,f.t/10);g.fillStyle=f.c;g.fillRect(f.x,f.y,6,6)}
    g.globalAlpha=1;
    if(flash>0){g.fillStyle=flashC.replace('A',String(flash/16*0.3));g.fillRect(0,0,W,H)}
    g.save();g.direction='ltr';
    g.fillStyle='rgba(255,255,255,.9)';g.font='bold 62px system-ui';g.textAlign='center';g.fillText(ar(score),CX,110);
    if(msgT>0){g.fillStyle='#ffd23a';g.font='bold 32px system-ui';g.fillText(msg,CX,160)}
    g.restore();
    if(gust>0&&(gust%16)<10){g.fillStyle='rgba(255,90,90,.9)';g.font='bold 30px system-ui';g.textAlign='center';g.fillText('ريح جاية',CX,215);g.beginPath();const sx=CX+gdir*110;g.moveTo(sx,250);g.lineTo(sx+gdir*50,275);g.lineTo(sx,300);g.closePath();g.fill()}
    g.fillStyle='rgba(255,255,255,.18)';g.font='bold 64px system-ui';g.beginPath();g.moveTo(40,720);g.lineTo(90,690);g.lineTo(90,750);g.closePath();g.fill();g.beginPath();g.moveTo(600,720);g.lineTo(550,690);g.lineTo(550,750);g.closePath();g.fill();
  };
  const shareLine=()=>'صمدت '+ar(secs)+' ثانية في «توازن الكورة» ⚖️\nنتيجة '+ar(score)+' · نجوم '+ar(stars)+(rec?' · رقم جديد':'');
  const finish=()=>{
    over=true;
    if(t0)secs=Math.max(1,Math.round((Date.now()-t0)/1000));
    if(score>prevBest){best=score;rec=true;store.set('ssbest',best)}else{rec=false}
    hud();beep(150,.35);buzz(90);flash=16;flashC='rgba(255,40,40,A)';
    const m=$('#tm');if(m)m.style.display='none';
    const pn=$('#ssEnd');
    if(pn){
      pn.style.display='block';
      pn.innerHTML='<div class="panel pop" style="text-align:center;padding:14px">'+
        '<div class="big good">الكورة وقعت</div>'+
        '<div style="margin-top:6px;font-size:15px">نتيجة <b class="gold">'+ar(score)+'</b> · نجوم <b class="gold">'+ar(stars)+'</b></div>'+
        '<div class="muted" style="margin-top:4px">صمدت '+ar(secs)+' ثانية</div>'+
        '<div class="muted" style="margin-top:2px">'+(rec?'🏆 رقم جديد':(prevBest>0?('أحسن نتيجة قبل كده: '+ar(prevBest)):'لسه مفيش رقم — جرّب تاني'))+'</div>'+
        '<div class="row" style="gap:8px;margin-top:10px"><button class="btn" id="tr" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'+
        '<button class="btn alt" id="ssSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button></div></div>';
      const b=$('#tr');if(b)b.onclick=()=>reset();
      const s2=$('#ssSh');if(s2)s2.onclick=()=>shareResult('seesaw',shareLine());
    }
  };
  const step=()=>{
    tk++;
    for(const f of fx){f.x+=f.vx;f.y+=f.vy;f.vy+=0.25;f.t--}
    fx=fx.filter(f=>f.t>0);
    if(flash>0)flash--;if(msgT>0)msgT--;
    if(over)return;
    if(!started)return;
    if(t0)secs=Math.max(1,Math.round((Date.now()-t0)/1000));
    const lvl=Math.min(1,score/60);
    if(score>=10){gnext--;if(gnext<=0&&!gust){gdir=Math.random()<0.5?-1:1;gust=55}if(gust){gust--;if(gust===0){av+=gdir*(0.014+0.008*lvl);gnext=360+Math.floor(Math.random()*240);beep(220,.1)}}}
    if(tk%90===0)av+=(Math.random()<0.5?-1:1)*(0.004+0.006*lvl);
    av*=0.985;a+=av;
    if(a>0.5){a=0.5;av=0}if(a<-0.5){a=-0.5;av=0}
    pv+=Math.sin(a)*0.0045+(-pv)*0.004;p+=pv;
    if(Math.abs(p)>1.02){finish();return}
    if(tk%30===0){score++;hud()}
    if(!star&&tk>60&&tk%120===0)star={x:(Math.random()*1.4-0.7)};
    if(star&&Math.abs(p-star.x)<0.1){stars++;score+=5;hud();msg='نجمة (5 نقط)';msgT=30;beep(1000,.06);for(let i=0;i<10;i++)fx.push({x:CX+star.x*HL,y:CY-60,vx:(Math.random()-.5)*7,vy:-Math.random()*6,t:18,c:'#ffd23a'});star=null}
  };
  const push=d=>{if(over)return;if(!started&&!t0)t0=Date.now();started=true;av+=d*0.016;beep(300,.02)};
  const reset=()=>{
    const pn=$('#ssEnd');if(pn){pn.style.display='none';pn.innerHTML=''}
    const m=$('#tm');if(m)m.style.display='';
    tk=0;init();paint();
  };
  cv.addEventListener('pointerdown',e=>{
    const r=cv.getBoundingClientRect();const x=(e.clientX-r.left)/r.width;
    push(x<0.5?-1:1);if(e&&e.preventDefault)e.preventDefault()});
  let loopOn=true;
  window.__ss=()=>({score:()=>score,stars:()=>stars,over:()=>over,p:()=>p,a:()=>a,started:()=>started,gust:()=>gust,
    secs:()=>secs,best:()=>prevBest,rec:()=>rec,
    step:n=>{for(let i=0;i<n;i++)step();paint()},
    pilot:n=>{let k=0;if(!t0)t0=Date.now();started=true;while(k<n&&!over){
      const target=-(p*1.6+pv*40)*0.02;
      if(av<target-0.004)push(1);else if(av>target+0.004)push(-1);
      step();k++}paint()},
    left:()=>{p=-1.1;step()},
    render:()=>paint(),
    fall:()=>{if(!t0)t0=Date.now()-3000;started=true;p=1.05;step();paint()},
    setSecs:v=>{secs=v;t0=0},
    card:()=>{const c=$('#ssEnd');return !!c&&c.style.display!=='none'},
    cardText:()=>{const c=$('#ssEnd');return c?c.textContent:''},
    cardFirst:()=>{const c=$('#ssEnd');return !!c&&el.firstElementChild===c},
    hasShare:()=>!!$('#ssSh'),
    share:()=>{const b=$('#ssSh');if(b)b.click();return true},
    shareLine:()=>shareLine(),
    restart:()=>{reset();return true},
    hud:()=>{const x=$('#ts'),y=$('#tt'),z=$('#tb');return (x?x.textContent:'')+'/'+(y?y.textContent:'')+'/'+(z?z.textContent:'')},
    freeze:b=>{frozen=!!b;if(b)loopOn=false;else loopOn=true},
    off:()=>{loopOn=false}});
  init();paint();
  every(16,()=>{if(!loopOn||frozen)return;step();paint()});
});
