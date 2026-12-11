/* ===== العدّاء (3 حارات) ===== */
add('runner','العدّاء','🏃','ألعاب أركيد','غيّر الحارة وتفادى الصخور وجمّع العملات — عندك ٣ قلوب',el=>{
  const W=300,H=420;
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>(AR[+c]===undefined?c:AR[+c])).join('');
  const start=()=>{
    el.innerHTML=`<div id="rnEnd" style="display:none"></div><div class="panel row" style="justify-content:space-around;align-items:center"><span>نتيجة <b class="gold big" id="rd">٠</b></span><span>عملات <b class="gold big" id="rc">٠</b></span><span>قلوب <b class="big" id="rh" style="color:#ff6b6b;letter-spacing:1px">♥♥♥</b></span><span>أحسن <b class="gold" id="rb">٠</b></span></div><div class="row"><canvas id="cv" width="${W}" height="${H}" style="background:#1b1033;border-radius:8px"></canvas></div><div class="row" style="justify-content:center;gap:10px;margin-top:8px;direction:ltr"><button class="btn sm" id="l">⬅️</button><button class="btn sm" id="pa">⏸ وقف</button><button class="btn sm" id="r">➡️</button></div>`;
    const cv=$('#cv'),g=cv.getContext('2d');let lane=1,obs=[],coins=0,dist=0,t=0,done=false,sp=4,off=0,hearts=3,inv=0,paused=false,frozen=false;
    let prevBest=0,bestDist=0,prevBestDist=0,rec=false,recDist=false,sc=0,dm=0;
    try{prevBest=+(store.get('runbest',0)||0);prevBestDist=+(localStorage.getItem('fg_rundist')||0)||0}catch(e){prevBest=0;prevBestDist=0}
    bestDist=prevBestDist;
    const mv=d=>{if(!done&&!paused)lane=Math.max(0,Math.min(2,lane+d))};
    listen($('#l'),'click',()=>mv(-1));listen($('#r'),'click',()=>mv(1));
    listen(document,'keydown',e=>{if(e.key==='ArrowLeft')mv(-1);if(e.key==='ArrowRight')mv(1)});
    listen($('#pa'),'click',()=>{if(done)return;paused=!paused;$('#pa').textContent=paused?'▶️ كمّل':'⏸ وقف'});
    let tx;listen(cv,'touchstart',e=>{tx=e.touches[0].clientX},{passive:true});listen(cv,'touchend',e=>{const dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>20)mv(dx>0?1:-1);else{const r=cv.getBoundingClientRect();mv(e.changedTouches[0].clientX<r.left+r.width/2?-1:1)}});
    const X=l=>W/6+l*W/3;
    const spawn=()=>{const l=Math.floor(Math.random()*3);{const r=Math.random();if(r<.7)obs.push({l,y:-30,k:'o'});else if(r<.94)obs.push({l,y:-30,k:'c'});else obs.push({l,y:-30,k:'g'})}if(Math.random()<.25){const l2=(l+1+Math.floor(Math.random()*2))%3;obs.push({l:l2,y:-30,k:'o'})}};
    const heartsTxt=()=>'♥'.repeat(hearts)+'♡'.repeat(3-hearts);
    const hud=()=>{const a=$('#rd');if(a)a.textContent=ar(Math.floor(dist)+coins*5);const b=$('#rc');if(b)b.textContent=ar(coins);const c=$('#rh');if(c)c.textContent=heartsTxt();const d2=$('#rb');if(d2)d2.textContent=ar(Math.max(prevBest,sc))};
    const recLine=()=>rec?'🏆 رقم جديد':(prevBest>0?('أحسن نتيجة قبل كده: '+ar(prevBest)):'لسه مفيش رقم — جرّب تاني');
    const shareLine=()=>'لعبت «العدّاء» 🏃\nالنتيجة '+ar(sc)+' · مسافة '+ar(dm)+' م · عملات '+ar(coins)+
      ' · أطول مسافة '+ar(bestDist)+' م'+(rec?'\n🏆 رقم جديد':'');
    const card=()=>{
      const box=$('#rnEnd');if(!box)return;
      box.style.display='block';
      box.innerHTML='<div class="panel" style="padding:14px;text-align:center;margin-bottom:10px">'+
        '<div class="big bad">خلصت القلوب</div>'+
        '<div style="margin-top:6px;font-size:15px">النتيجة <b class="gold">'+ar(sc)+'</b> نقطة</div>'+
        '<div class="muted" style="margin-top:4px">مسافة <b class="gold">'+ar(dm)+'</b> م</div>'+'<div class="muted" style="margin-top:2px">عملات <b class="gold">'+ar(coins)+'</b> · كل عملة بـ٥ نقط</div>'+
        '<div class="muted" style="margin-top:2px">أطول مسافة: <b class="gold">'+ar(bestDist)+'</b> م</div>'+
        '<div class="muted" style="margin-top:2px">'+recLine()+'</div>'+
        '<div class="row" style="gap:8px;margin-top:10px">'+
          '<button class="btn" id="rnAg" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'+
          '<button class="btn alt" id="rnSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
        '</div></div>';
      const a=$('#rnAg');if(a)a.onclick=()=>start();
      const s=$('#rnSh');if(s)s.onclick=()=>shareResult('runner',shareLine());
      try{window.scrollTo(0,0)}catch(e){}
    };
    const over=()=>{
      if(done)return;
      done=true;
      if(stopLoop)stopLoop();
      dm=Math.floor(dist);sc=dm+coins*5;
      if(sc>prevBest){rec=true;try{store.set('runbest',sc)}catch(e){}}else{rec=false}
      if(dm>prevBestDist){recDist=true;bestDist=dm;try{localStorage.setItem('fg_rundist',String(dm))}catch(e){}}else{recDist=false}
      beep(200,.3);hud();card();
    };
    const hit=()=>{if(inv>0||done)return;hearts--;inv=48;beep(240,.12);hud();if(hearts<=0)over()};
    // ---- drawn art (no emoji glyphs on canvas: they render as boxes on many phones) ----
    const runner=(x,y)=>{
      const sw=Math.sin(t/70);
      g.save();g.translate(x,y);
      g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(0,26,15,5,0,0,7);g.fill();
      g.strokeStyle='#1de9b6';g.lineWidth=5;g.lineCap='round';
      g.beginPath();g.moveTo(-2,10);g.lineTo(-2+sw*8,24);g.stroke();
      g.beginPath();g.moveTo(2,10);g.lineTo(2-sw*8,24);g.stroke();
      const bg=g.createLinearGradient(0,-10,0,14);bg.addColorStop(0,'#66ffcc');bg.addColorStop(1,'#00a884');
      g.fillStyle=bg;g.beginPath();g.roundRect?g.roundRect(-9,-12,18,26,7):g.rect(-9,-12,18,26);g.fill();
      g.strokeStyle='#0b3d33';g.lineWidth=1.6;g.stroke();
      g.strokeStyle='#ffd7a8';g.lineWidth=4;
      g.beginPath();g.moveTo(-7,-4);g.lineTo(-13,-4-sw*7);g.stroke();
      g.beginPath();g.moveTo(7,-4);g.lineTo(13,-4+sw*7);g.stroke();
      g.fillStyle='#ffd7a8';g.beginPath();g.arc(0,-19,8,0,7);g.fill();
      g.fillStyle='#2b1a12';g.beginPath();g.arc(0,-23,8,Math.PI,0);g.fill();
      g.fillStyle='#111';g.beginPath();g.arc(3,-19,1.4,0,7);g.fill();
      if(inv>0&&Math.floor(inv/4)%2===0){g.strokeStyle='#ffeb3b';g.lineWidth=2;g.beginPath();g.arc(0,0,22,0,7);g.stroke()}
      g.restore()};
    const rock=(x,y)=>{
      g.save();g.translate(x,y);
      g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(0,13,13,4,0,0,7);g.fill();
      const rg=g.createLinearGradient(-12,-12,12,12);rg.addColorStop(0,'#b0bec5');rg.addColorStop(.55,'#78909c');rg.addColorStop(1,'#37474f');
      g.fillStyle=rg;g.beginPath();g.moveTo(-12,8);g.lineTo(-7,-11);g.lineTo(5,-13);g.lineTo(13,2);g.lineTo(7,11);g.closePath();g.fill();
      g.strokeStyle='#263238';g.lineWidth=1.4;g.stroke();
      g.fillStyle='#ffffff44';g.beginPath();g.moveTo(-5,-7);g.lineTo(3,-9);g.lineTo(-1,-1);g.closePath();g.fill();
      g.restore()};
    const coin=(x,y)=>{
      const pu=1+.08*Math.sin(t/160);g.save();g.translate(x,y);g.scale(pu,pu);
      g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(0,12,8,3,0,0,7);g.fill();
      const cg=g.createRadialGradient(-3,-4,1,0,0,12);cg.addColorStop(0,'#fff9c4');cg.addColorStop(.55,'#ffca28');cg.addColorStop(1,'#f57f17');
      g.fillStyle=cg;g.beginPath();g.arc(0,0,11,0,7);g.fill();
      g.strokeStyle='#8d6e00';g.lineWidth=1.6;g.beginPath();g.arc(0,0,11,0,7);g.stroke();
      g.strokeStyle='#8d6e00';g.lineWidth=2;g.beginPath();g.moveTo(0,-5);g.lineTo(0,5);g.stroke();
      g.restore()};
    const gem=(x,y)=>{
      const pu=1+.1*Math.sin(t/140);g.save();g.translate(x,y);g.scale(pu,pu);
      g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(0,13,9,3,0,0,7);g.fill();
      const dg=g.createLinearGradient(-10,-12,10,12);dg.addColorStop(0,'#b2ebf2');dg.addColorStop(.5,'#26c6da');dg.addColorStop(1,'#006064');
      g.fillStyle=dg;g.beginPath();g.moveTo(0,-13);g.lineTo(11,-2);g.lineTo(0,13);g.lineTo(-11,-2);g.closePath();g.fill();
      g.strokeStyle='#004d40';g.lineWidth=1.5;g.stroke();
      g.fillStyle='#ffffff66';g.beginPath();g.moveTo(0,-9);g.lineTo(5,-2);g.lineTo(0,2);g.closePath();g.fill();
      g.restore()};
    const paint=()=>{
      g.clearRect(0,0,W,H);g.strokeStyle='#ffffff30';g.setLineDash([14,14]);g.lineDashOffset=-off;for(const x of[W/3,2*W/3]){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke()}g.setLineDash([]);
      obs.forEach(o=>{if(o.k==='o')rock(X(o.l),o.y);else if(o.k==='g')gem(X(o.l),o.y);else coin(X(o.l),o.y)});
      runner(X(lane),H-50);
    };
    window.__rn=()=>({push:o=>obs.push(o),lane,obs:obs.map(o=>({...o})),done,dist,coins,mv,hearts:()=>hearts,inv:()=>inv,paused:()=>paused,hit,
      finish:()=>{over();return true},
      setDist:n=>{dist=n},setCoins:n=>{coins=n},clearInv:()=>{inv=0},setHearts:n=>{hearts=n;hud()},
      laneOf:()=>lane,
      score:()=>sc,distNow:()=>dm,best:()=>prevBest,rec:()=>rec,bestDist:()=>bestDist,recDist:()=>recDist,
      card:()=>{const b=$('#rnEnd');return !!b&&b.style.display!=='none'},
      cardText:()=>{const b=$('#rnEnd');return b?b.textContent:''},
      cardFirst:()=>{const b=$('#rnEnd');return !!b&&el.firstElementChild===b},
      hasShare:()=>!!$('#rnSh'),
      share:()=>{const b=$('#rnSh');if(b)b.click();return true},
      shareLine:()=>shareLine(),recLine:()=>recLine(),
      restart:()=>{start();return true},
      freeze:v=>{frozen=!!v},
      hud:()=>{const a=$('#rd'),b=$('#rc'),c=$('#rb');return (a?a.textContent:'-')+'|'+(b?b.textContent:'-')+'|'+(c?c.textContent:'-')},
      render:()=>{paint();hud()},
      canvas:()=>$('#cv')});
    const stopLoop=every(16,()=>{if(done||paused||frozen)return;t+=16;sp=4+t/6000;dist+=sp/20;off=(off+sp)%40;if(t%(Math.max(260,700-t/60)|0)<16)spawn();
      if(inv>0)inv--;
      obs.forEach(o=>o.y+=sp);for(const o of obs){if(o.l===lane&&o.y>H-90&&o.y<H-40){if(o.k==='o'){o.y=999;hit();if(done)return}else{o.y=999;coins+=o.k==='g'?5:1;beep(o.k==='g'?1200:900,.04)}}}obs=obs.filter(o=>o.y<H+40);
      paint();hud()});
    hud();
  };
  start();
});
