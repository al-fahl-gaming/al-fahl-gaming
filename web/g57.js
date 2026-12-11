/* ===== روليت (فلوس وهمية) ===== */
add('roulette','روليت','🎰','ألعاب حظ','راهن بفلوس وهمية على اللون أو الرقم',el=>{
  const RED=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36];
  const col=n=>n===0?'green':RED.includes(n)?'red':'black';
  const ORD=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26];
  const W=320,CX=160,CY=160,R=150,SEG=Math.PI*2/37;
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>(AR[+c]===undefined?c:AR[+c])).join('');
  const pa=n=>ORD.indexOf(n)*SEG-Math.PI/2;
  const mkWheel=()=>{const c=document.createElement('canvas');c.width=W;c.height=W;const g=c.getContext('2d');
    let gr=g.createRadialGradient(CX,CY,R*0.5,CX,CY,R);gr.addColorStop(0,'#5d3a1a');gr.addColorStop(1,'#2e1a08');g.fillStyle=gr;g.beginPath();g.arc(CX,CY,R,0,7);g.fill();
    g.strokeStyle='#d4af37';g.lineWidth=4;g.beginPath();g.arc(CX,CY,R-2,0,7);g.stroke();
    ORD.forEach((n,i)=>{const a0=i*SEG-Math.PI/2-SEG/2,a1=a0+SEG;g.beginPath();g.moveTo(CX+Math.cos(a0)*R*0.5,CY+Math.sin(a0)*R*0.5);g.arc(CX,CY,R*0.88,a0,a1);g.arc(CX,CY,R*0.5,a1,a0,true);g.closePath();
      g.fillStyle=n===0?'#1b8f3c':RED.includes(n)?'#c62828':'#1a1a1a';g.fill();g.strokeStyle='#d4af37';g.lineWidth=1;g.stroke();
      const am=a0+SEG/2;g.save();g.translate(CX+Math.cos(am)*R*0.77,CY+Math.sin(am)*R*0.77);g.rotate(am+Math.PI/2);g.fillStyle='#fff';g.font='bold 12px sans-serif';g.textAlign='center';g.textBaseline='middle';g.direction='ltr';g.fillText(ar(n),0,0);g.restore()});
    gr=g.createRadialGradient(CX-8,CY-8,2,CX,CY,R*0.5);gr.addColorStop(0,'#f5d76e');gr.addColorStop(1,'#8a6d1a');g.fillStyle=gr;g.beginPath();g.arc(CX,CY,R*0.46,0,7);g.fill();
    g.strokeStyle='#5a4510';g.lineWidth=3;for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4;g.beginPath();g.moveTo(CX,CY);g.lineTo(CX+Math.cos(a)*R*0.4,CY+Math.sin(a)*R*0.4);g.stroke()}
    g.fillStyle='#f5d76e';g.beginPath();g.arc(CX,CY,12,0,7);g.fill();return c};
  const start=()=>{let bank=store.get('rlbank',1000);if(bank<10)bank=1000;let bet=50,sel=null,spinning=false,last=[];
    let spins=0,net=0,streak=0,maxStreak=0,lastNet=0,lastN=null,hasResult=false;
    let prevBest=0,rec=false;
    try{prevBest=+(localStorage.getItem('fg_rlbest')||0)||0}catch(e){prevBest=0}
    el.innerHTML='<div id="rlEnd" style="display:none"></div><div style="display:flex;justify-content:center"><canvas id="rwc" width="320" height="320" style="width:100%;max-width:320px;height:auto;display:block"></canvas></div><div id="rui"></div>';
    const cv=$('#rwc',el),cx=cv.getContext('2d'),WH=mkWheel();let wa=0,ball=null;
    const paint=()=>{cx.clearRect(0,0,W,W);cx.save();cx.translate(CX,CY);cx.rotate(wa);cx.translate(-CX,-CY);cx.drawImage(WH,0,0);cx.restore();
      cx.strokeStyle='rgba(212,175,55,.9)';cx.lineWidth=3;cx.beginPath();cx.arc(CX,CY,R*0.9,0,7);cx.stroke();
      if(ball){const x=CX+Math.cos(ball.a)*ball.r,y=CY+Math.sin(ball.a)*ball.r;cx.fillStyle='rgba(0,0,0,.35)';cx.beginPath();cx.arc(x+2,y+3,6,0,7);cx.fill();
        const g=cx.createRadialGradient(x-2,y-2,1,x,y,7);g.addColorStop(0,'#fff');g.addColorStop(1,'#bbb');cx.fillStyle=g;cx.beginPath();cx.arc(x,y,6,0,7);cx.fill()}
      cx.fillStyle='#f5d76e';cx.beginPath();cx.moveTo(CX-8,2);cx.lineTo(CX+8,2);cx.lineTo(CX,16);cx.closePath();cx.fill()};
    paint();every(60,()=>{if(!spinning){wa+=0.004;if(ball)ball.a+=0.004;paint()}});
    const types=[['red','أحمر (يدفع الضعف)'],['black','أسود (يدفع الضعف)'],['odd','فردي (يدفع الضعف)'],['even','زوجي (يدفع الضعف)'],['low','من ١ لـ ١٨ (يدفع الضعف)'],['high','من ١٩ لـ ٣٦ (يدفع الضعف)'],['n','رقم محدد (يدفع ٣٦ ضعف)']];
    const draw=()=>{
      const u=$('#rui',el);if(!u)return;
      u.innerHTML=`<div class="panel row" style="justify-content:space-around;gap:4px;flex-wrap:wrap"><span>رصيدك <b class="gold big" id="rb">${ar(bank)}</b></span><span>الرهان <b class="gold big" id="rbt">${ar(bet)}</b></span><span>صافي الجلسة <b class="gold big" id="rnet">${net<0?'−'+ar(-net):ar(net)}</b></span></div>
      <div class="panel" style="text-align:center;font-size:30px;min-height:70px" id="rr">ضع رهانك</div>
      <div class="row" style="justify-content:center;flex-wrap:wrap;gap:6px">${[10,50,100,250].map(v=>`<button class="btn ${v===bet?'':'alt'}" style="flex:1 1 0;white-space:nowrap;padding:10px 4px" data-b="${v}">${ar(v)}</button>`).join('')}</div>
      <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-top:8px">${types.map(t=>`<button class="btn ${sel&&sel.k===t[0]?'':'alt'}" data-t="${t[0]}" style="font-size:13px;white-space:nowrap">${t[1]}</button>`).join('')}</div>
      ${sel&&sel.k==='n'?`<div style="display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:3px;margin-top:8px">${Array.from({length:37},(_,i)=>`<button class="btn ${sel.n===i?'':'alt'}" style="padding:6px 0" data-n="${i}">${ar(i)}</button>`).join('')}</div>`:''}
      <div class="row" style="justify-content:center;margin-top:8px"><button class="btn" id="sp">لف العجلة 🎡</button></div>
      <p class="muted" style="text-align:center">آخر الأرقام: ${last.map(ar).join(' · ')||'—'}</p><p class="muted" style="text-align:center">فلوس وهمية للتسلية بس، مفيش أي فلوس حقيقية.</p>`;
      $$('[data-b]',$('#rui',el)).forEach(b=>listen(b,'click',()=>{if(!spinning){bet=+b.dataset.b;draw()}}));
      $$('[data-t]',$('#rui',el)).forEach(b=>listen(b,'click',()=>{if(!spinning){sel={k:b.dataset.t,n:sel&&sel.n};draw()}}));
      $$('[data-n]',$('#rui',el)).forEach(b=>listen(b,'click',()=>{if(!spinning){sel={k:'n',n:+b.dataset.n};draw()}}));
      listen($('#sp'),'click',()=>spin());
    };
    const win=(n)=>{if(!sel)return 0;const k=sel.k;if(k==='n')return sel.n===n?36:0;if(n===0)return 0;
      return (k==='red'&&col(n)==='red')||(k==='black'&&col(n)==='black')||(k==='odd'&&n%2)||(k==='even'&&n%2===0)||(k==='low'&&n<=18)||(k==='high'&&n>=19)?2:0};
    const recLine=()=>rec?'🏆 رقم جديد':(prevBest>0?('مش رقم جديد — أكبر ربح قبل كده: '+ar(prevBest)):'لسه مفيش رقم — جرّب تاني');
    const shareLine=()=>'لعبت «روليت» 🎰\nرصيدي '+ar(bank)+' · صافي الجلسة '+(net<0?'−'+ar(-net):ar(net))+
      ' · أكبر ربح في لفة '+ar(prevBest)+(rec?'\n🏆 رقم جديد':'');
    const card=()=>{
      const box=$('#rlEnd',el);if(!box)return;
      box.style.display='block';
      const c=lastN==null?'#ddd':(col(lastN)==='red'?'#ef5350':col(lastN)==='green'?'#66bb6a':'#e6e6e6');
      const res=lastNet>0?('كسبت <b class="gold">'+ar(lastNet)+'</b> نقطة'):(lastNet<0?('خسرت <b class="gold">'+ar(-lastNet)+'</b> نقطة'):'ولا كسبت ولا خسرت');
      box.innerHTML='<div class="panel" style="padding:14px;text-align:center;margin-bottom:10px">'+
        '<div style="font-size:40px;font-weight:800;line-height:1.1;color:'+c+'">'+ar(lastN==null?0:lastN)+'</div>'+
        '<div style="margin-top:4px;font-size:15px">'+res+'</div>'+
        '<div class="muted" style="margin-top:4px">صافي الجلسة: <b class="gold">'+(net<0?'−'+ar(-net):ar(net))+'</b> · لفّات: <b class="gold">'+ar(spins)+'</b></div>'+
        '<div class="muted" style="margin-top:2px">أكبر ربح في لفة: <b class="gold">'+ar(prevBest)+'</b></div>'+
        '<div class="muted" style="margin-top:2px">أطول سلسلة كسب: <b class="gold">'+ar(maxStreak)+'</b></div>'+
        '<div class="muted" style="margin-top:2px">'+recLine()+'</div>'+
        '<div class="row" style="gap:8px;margin-top:10px">'+
          '<button class="btn" id="rlAg" style="flex:1 1 0;white-space:nowrap;font-size:14px">لف تاني</button>'+
          '<button class="btn alt" id="rlSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
        '</div></div>';
      const a=$('#rlAg',el);if(a)a.onclick=()=>spin();
      const s=$('#rlSh',el);if(s)s.onclick=()=>shareResult('roulette',shareLine());
    };
    const hideCard=()=>{const b=$('#rlEnd',el);if(b){b.style.display='none';b.innerHTML=''}};
    const settle=(n)=>{
      if(!sel||(sel.k==='n'&&sel.n==null))return false;
      if(bet>bank)return false;
      bank-=bet;
      const m=win(n),gain=bet*m,delta=gain-bet;
      bank+=gain;store.set('rlbank',bank);
      spins++;net+=delta;lastNet=delta;lastN=n;
      if(m>0){streak++;if(streak>maxStreak)maxStreak=streak}else{streak=0}
      if(delta>prevBest){prevBest=delta;rec=true;try{localStorage.setItem('fg_rlbest',String(delta))}catch(e){}}else{rec=false}
      last.unshift(n);last=last.slice(0,8);
      if(bank<10){bank=1000;store.set('rlbank',1000)}
      hasResult=true;
      draw();
      const rr=$('#rr',el);
      if(rr)rr.innerHTML='<b style="color:'+(col(n)==='red'?'#ef5350':col(n)==='green'?'#66bb6a':'#ddd')+'">'+ar(n)+'</b>';
      card();
      return true;
    };
    const spin=(force)=>{
      if(spinning)return false;
      if(!sel||(sel.k==='n'&&sel.n==null)){$('#rr').textContent='اختار رهان الأول';return false}
      if(bet>bank){$('#rr').textContent='رصيدك مش كفاية';return false}
      hideCard();
      spinning=true;beep(300,.03);
      const n=(force==null||force<0||force>36)?Math.floor(Math.random()*37):force;
      const F=170,turns=5+Math.random()*2,wa0=wa,wsp=0.05;let f=0;
      const step=()=>{f++;const t=f/F,e=1-Math.pow(1-t,3);wa=wa0+wsp*f*(1-t*0.7);
        const rel=pa(n)+(1-e)*turns*Math.PI*2;ball={a:wa+rel,r:t<0.55?R*0.82:R*0.82-(R*0.82-R*0.62)*Math.min(1,(t-0.55)/0.3)+(t>0.85&&t<0.95?Math.sin((t-0.85)*60)*3:0)};
        paint();if(f%12===0)beep(260+f,.02);
        if(f<F){later(16,step)}else{ball={a:wa+pa(n),r:R*0.62};paint();spinning=false;settle(n)}};
      step();
      return true;
    };
    window.__rl=()=>({bank:()=>bank,sel:v=>{sel=v},getSel:()=>sel,bet:()=>bet,setBet:v=>{bet=v;draw()},
      spin,settle,ball:()=>ball,wa:()=>wa,last:()=>last,busy:()=>spinning,win,
      spins:()=>spins,net:()=>net,streak:()=>streak,maxStreak:()=>maxStreak,best:()=>prevBest,rec:()=>rec,lastNet:()=>lastNet,
      card:()=>{const b=$('#rlEnd',el);return !!b&&b.style.display!=='none'},
      cardText:()=>{const b=$('#rlEnd',el);return b?b.textContent:''},
      cardFirst:()=>{const b=$('#rlEnd',el);return !!b&&el.firstElementChild===b},
      hasShare:()=>!!$('#rlSh',el),
      share:()=>{const b=$('#rlSh',el);if(b)b.click();return true},
      shareLine:()=>shareLine(),recLine:()=>recLine(),
      restart:()=>{start();return true},
      hud:()=>{const a=$('#rb',el),b=$('#rbt',el),c=$('#rnet',el);return (a?a.textContent:'-')+'|'+(b?b.textContent:'-')+'|'+(c?c.textContent:'-')},
      render:()=>{paint();draw()},
      canvas:()=>$('#rwc',el)});
    draw()};
  start();
});
