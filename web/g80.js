/* ===== كرة السلة ===== */
add('hoops','كرة السلة (زاوية وقوة)','🏀','ألعاب أركيد','اضبط الزاوية والقوة وسجّل ١٠ تسديدات',el=>{
  const W=320,H=300,G=.16;
  const plPts=n=>n===0?'ولا نقطة':n===1?'نقطة واحدة':n===2?'نقطتين':n<=10?n+' نقاط':n+' نقطة';
  const plShot=n=>n===0?'ولا تسديدة':n===1?'تسديدة واحدة':n===2?'تسديدتين':n<=10?n+' تسديدات':n+' تسديدة';
  const plRun=n=>n===0?'ولا تسديدة متتالية':n===1?'تسديدة واحدة':n===2?'تسديدتين':n<=10?n+' تسديدات متتالية':n+' تسديدة متتالية';
  const start=()=>{let shots=10,score=0,streak=0,made=0,bestRun=0,cardInfo=null,best=store.get('hoopbest',0),phase=0,ang=0,pow=0,t=0,fl=null,busy=false,msg='';
    let hx=250,hy=130;const newHoop=()=>{hx=200+Math.random()*90;hy=90+Math.random()*80};newHoop();
    el.innerHTML=`<div class="panel row" style="justify-content:space-around"><span>تسديدات <b class="gold big" id="hs">10</b></span><span>نقاط <b class="gold big" id="hp">0</b></span><span>الأفضل <b class="gold big" id="hb">${best}</b></span></div><canvas id="cv" width="${W}" height="${H}" style="width:100%;max-width:320px;display:block;margin:0 auto;background:#0b1220;border-radius:14px;touch-action:none;box-shadow:0 8px 22px #00000066"></canvas><button class="btn" id="sh" style="width:100%;margin-top:6px">اضغط لتثبيت الزاوية</button><p class="muted" style="text-align:center" id="hm">دوس مرتين: مرة تثبّت الزاوية ومرة القوة. الدخول من فوق بيدّي نقطتين، والحلقة بتتغير مكانها.</p>`;
    const cv=$('#cv'),g=cv.getContext('2d'),bx=40,by=H-30,FY=H-46;
    const crowd=[];for(let i=0;i<130;i++)crowd.push({x:Math.random()*W,y:10+Math.random()*38,r:1.3+Math.random()*1.7,c:['#8d6e63','#a1887f','#6d4c41','#bcaaa4','#5d4037','#795548'][i%6],p:Math.random()});
    let netSway=0,sparks=[],rot=0,swish=0,fl_prev=0;
    const vel=()=>{const a=(15+ang*60)*Math.PI/180,v=3.5+pow*6.5;return[Math.cos(a)*v,-Math.sin(a)*v]};
    const showCard=rec=>{
      const o=$('#hpCard',el);if(o)o.remove();
      const t=rec?'رقم قياسي جديد!':'خلصت الجولة';
      const tcol=rec?'#69f0ae':'#ffd54a';
      const l1='سجّلت '+plPts(score)+' من 10 تسديدات';
      const l2='دخلت '+plShot(made)+' من أصل 10';
      const l3='أطول سلسلة: '+plRun(bestRun);
      const l4='أحسن نتيجة عندك: '+plPts(best);
      cardInfo={t:t,l1:l1,l2:l2,l3:l3,l4:l4,s:l1+' · '+l2+' · '+l3+' · '+l4};
      const d=document.createElement('div');
      d.id='hpCard';d.className='panel';
      d.style.cssText='margin:0 0 8px;text-align:center;padding:12px 8px';
      d.innerHTML='<div style="font-size:20px;font-weight:800;color:'+tcol+'">'+t+'</div>'
        +'<div style="font-size:15px;margin-top:6px">'+l1+'</div>'
        +'<div style="font-size:13.5px;margin-top:3px">'+l2+'</div>'
        +'<div style="font-size:13.5px;margin-top:2px">'+l3+'</div>'
        +'<div style="font-size:12.5px;color:#bda9ff;margin-top:3px">'+l4+'</div>'
        +'<div style="display:flex;gap:8px;margin-top:12px">'
        +'<button class="btn" id="hpA" style="flex:1 1 0;white-space:nowrap;font-size:15px;padding:11px">العب تاني</button>'
        +'<button class="btn alt" id="hpSh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:11px">شارك نتيجتك</button>'
        +'</div>';
      el.insertBefore(d,el.firstChild);
      const a=$('#hpA',el);if(a)a.onclick=start;
      const sh=$('#hpSh',el);if(sh)sh.onclick=()=>shareResult('hoops','كرة السلة · '+cardInfo.s);
    };
    const finish=()=>{beep(700,.3);
      const rec=score>best;
      if(score>best){best=score;store.set('hoopbest',best)}
      const hb=$('#hb',el);if(hb)hb.textContent=best;
      showCard(rec);};
    const step=()=>{t+=.03;if(phase===0)ang=(Math.sin(t*3)+1)/2;if(phase===1)pow=(Math.sin(t*3.4)+1)/2;
      if(fl){const prevY=fl.y;fl.vy+=G;fl.x+=fl.vx;fl.y+=fl.vy;fl.r=(fl.r||9);
        for(const rx of[hx-22,hx+22]){const dx=fl.x-rx,dy=fl.y-hy;if(dx*dx+dy*dy<64){const d=Math.sqrt(dx*dx+dy*dy)||1,nx=dx/d,ny=dy/d,dot=fl.vx*nx+fl.vy*ny;if(dot<0){fl.vx=(fl.vx-1.6*dot*nx)*.7;fl.vy=(fl.vy-1.6*dot*ny)*.7;fl.rim=1;netSway=6;beep(220,.05)}}}
        if(fl.vy>0&&prevY<hy&&fl.y>=hy&&Math.abs(fl.x-hx)<18&&!fl.sc){fl.sc=1;const pts=fl.rim?1:2;if(!fl.rim)streak++;else streak=0;made++;if(streak>bestRun)bestRun=streak;const bonus=streak>=3?1:0;score+=pts+bonus;msg=(fl.rim?'دخلت من الحلقة! +1':'سوووش! +2')+(bonus?' 🔥 +1 سلسلة':'');beep(900,.15);netSway=14;swish=10;
          for(let i=0;i<22;i++){const a=Math.random()*6.283,v=.6+Math.random()*2.6;sparks.push({x:fl.x,y:hy+8,vx:Math.cos(a)*v,vy:Math.sin(a)*v-.6,l:24,c:['#ffd54a','#ffb300','#ffffff','#ff7043'][i%4]})}}
        if(fl.y>H-20||fl.x>W+20||fl.x<-20){if(!fl.sc){streak=0;msg='ماجتش'}fl=null;busy=false;shots--;phase=0;pow=0;newHoop();$('#hs').textContent=shots;$('#hp').textContent=score;$('#hm').textContent=msg;$('#sh').textContent='اضغط لتثبيت الزاوية';if(shots<=0){stop();finish()}}}
      netSway*=.88;swish*=.9;sparks.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.09;p.l--});sparks=sparks.filter(p=>p.l>0);
      draw()};
    const ball=(x,y,r,an)=>{g.save();g.translate(x,y);g.rotate(an);
      const bg=g.createRadialGradient(-r*.35,-r*.4,r*.15,0,0,r*1.05);bg.addColorStop(0,'#ffcc80');bg.addColorStop(.55,'#f57c00');bg.addColorStop(1,'#a63c00');
      g.fillStyle=bg;g.beginPath();g.arc(0,0,r,0,6.283);g.fill();
      g.strokeStyle='#3e2723';g.lineWidth=1.3;
      g.beginPath();g.arc(0,0,r-.6,0,6.283);g.stroke();
      g.beginPath();g.moveTo(-r+.6,0);g.lineTo(r-.6,0);g.stroke();
      g.beginPath();g.moveTo(0,-r+.6);g.lineTo(0,r-.6);g.stroke();
      g.beginPath();g.arc(-r*.62,0,r*.78,-1.15,1.15);g.stroke();
      g.beginPath();g.arc(r*.62,0,r*.78,Math.PI-1.15,Math.PI+1.15);g.stroke();
      g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.arc(-r*.32,-r*.36,r*.24,0,6.283);g.fill();
      g.restore()};
    const rr=(x,y,w,h,r)=>{g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);g.fill()};
    const meter=(y,lbl,val,c1,c2)=>{g.fillStyle='#e0e6ea';g.font='bold 9px sans-serif';g.textAlign='right';g.fillText(lbl,106,y+8);
      g.fillStyle='rgba(255,255,255,.14)';rr(12,y,58,8,4);
      const gr=g.createLinearGradient(12,0,70,0);gr.addColorStop(0,c1);gr.addColorStop(1,c2);g.fillStyle=gr;rr(12,y,Math.max(3,58*val),8,4)};
    const draw=()=>{
      const bgr=g.createLinearGradient(0,0,0,H);bgr.addColorStop(0,'#0a1020');bgr.addColorStop(.62,'#16233a');bgr.addColorStop(1,'#0e1728');
      g.fillStyle=bgr;g.fillRect(0,0,W,H);
      /* crowd stands */
      g.fillStyle='#0b1524';g.fillRect(0,0,W,62);
      for(let r=0;r<3;r++){g.fillStyle=`rgba(255,255,255,${.03+r*.015})`;g.fillRect(0,14+r*16,W,14)}
      crowd.forEach(c=>{const b=.5+.5*Math.sin(t*2+c.p*9);g.globalAlpha=.14+b*.18;g.fillStyle=c.c;g.beginPath();g.arc(c.x,c.y,c.r,0,6.283);g.fill()});g.globalAlpha=1;
      g.strokeStyle='rgba(255,255,255,.035)';g.lineWidth=1;for(let i=0;i<7;i++){const y=62+i*14;g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
      g.fillStyle='rgba(255,255,255,.03)';g.beginPath();g.arc(W*.72,150,88,0,6.283);g.fill();
      g.strokeStyle='rgba(255,213,74,.07)';g.lineWidth=3;g.beginPath();g.arc(W*.72,150,88,0,6.283);g.stroke();
      /* spotlight */
      const sp=g.createRadialGradient(hx,hy,10,hx,hy,190);sp.addColorStop(0,'rgba(255,240,200,.20)');sp.addColorStop(.5,'rgba(255,240,200,.07)');sp.addColorStop(1,'rgba(255,240,200,0)');g.fillStyle=sp;g.fillRect(0,0,W,H);
      /* floor */
      const fg=g.createLinearGradient(0,FY,0,H);fg.addColorStop(0,'#b07a3f');fg.addColorStop(.35,'#96622f');fg.addColorStop(1,'#6d4520');
      g.fillStyle=fg;g.fillRect(0,FY,W,H-FY);
      g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=1;for(let i=0;i<10;i++){const y=FY+4+i*5;g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
      g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2;g.beginPath();g.moveTo(0,FY+2);g.lineTo(W,FY+2);g.stroke();
      g.strokeStyle='rgba(255,255,255,.22)';g.beginPath();g.moveTo(0,H-8);g.lineTo(W,H-8);g.stroke();
      /* hoop structure */
      const poleX=hx+40;
      g.fillStyle='#37474f';g.fillRect(poleX-3,FY-118,6,H-8-(FY-118));
      g.fillStyle='#263238';g.fillRect(poleX-9,FY-6,18,8);
      g.fillStyle='#455a64';g.fillRect(hx+18,hy-40,poleX-hx-18,5);g.fillStyle='#546e7a';g.fillRect(hx+18,hy-3,6,6);
      /* backboard */
      g.fillStyle='rgba(0,0,0,.30)';g.fillRect(hx+24,hy-60,12,58);
      const bdg=g.createLinearGradient(hx+20,0,hx+30,0);bdg.addColorStop(0,'#ffffff');bdg.addColorStop(1,'#cfd8dc');g.fillStyle=bdg;g.fillRect(hx+20,hy-64,9,58);
      g.fillStyle='#b0bec5';g.fillRect(hx+29,hy-60,4,52);
      g.strokeStyle='rgba(0,0,0,.28)';g.lineWidth=1;g.strokeRect(hx+20,hy-64,9,58);
      g.strokeStyle='#e64a19';g.lineWidth=2;g.strokeRect(hx+22,hy-34,5,22);
      g.fillStyle='#78909c';g.fillRect(hx+18,hy-6,5,7);
      /* net */
      const sway=Math.sin(t*8)*netSway*.35;
      g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=1;
      for(let i=0;i<6;i++){const px=hx-22+i*8.8;const ex=hx-13+i*5.2+sway*(i/5-.5);g.beginPath();g.moveTo(px,hy);g.quadraticCurveTo(px+(ex-px)*.4,hy+13,ex+sway*.4,hy+26);g.stroke()}
      for(let r=1;r<4;r++){const yy=hy+r*7,sh=1-r*.22;g.beginPath();g.moveTo(hx-22*sh+sway*.2,hy+r*6.5);g.quadraticCurveTo(hx+sway*.4,hy+r*7+3,hx+22*sh+sway*.2,hy+r*6.5);g.stroke()}
      /* rim */
      g.strokeStyle='#ff5722';g.lineWidth=4;g.beginPath();g.ellipse(hx,hy,22,5,0,0,6.283);g.stroke();
      g.strokeStyle='#ff8a65';g.lineWidth=1.4;g.beginPath();g.ellipse(hx,hy-1,22,5,0,Math.PI,6.283);g.stroke();
      /* aim dots */
      if(!fl){const[vx,vy]=vel();let x=bx,y=by,px=vx,py=vy;
        if(phase>=1)for(let i=0;i<16;i++){x+=px*2.2;y+=py*2.2;py+=G*2.2;g.globalAlpha=.55-i*.03;g.fillStyle='#fff';g.beginPath();g.arc(x,y,2.2-i*.06,0,6.283);g.fill()}g.globalAlpha=1;
        g.fillStyle='rgba(255,255,255,.25)';g.beginPath();g.ellipse(bx,by+12,13,4,0,0,6.283);g.fill()}
      /* ball + shadow */
      if(fl){const h=Math.max(0,(H-20-fl.y)/(H-20));g.fillStyle=`rgba(0,0,0,${.28*h})`;g.beginPath();g.ellipse(fl.x,H-18,11*h+3,3.5*h+1,0,0,6.283);g.fill()}
      const b=fl||{x:bx,y:by};ball(b.x,b.y,11,fl?(rot+=.14):0);
      /* sparks */
      sparks.forEach(p=>{g.globalAlpha=Math.min(1,p.l/16);g.fillStyle=p.c;g.fillRect(p.x,p.y,2.4,2.4)});g.globalAlpha=1;
      if(swish>1){g.globalAlpha=swish/10;g.strokeStyle='#fff59d';g.lineWidth=2;g.beginPath();g.arc(hx,hy+10,26-swish,0,6.283);g.stroke();g.globalAlpha=1}
      /* meters */
      g.fillStyle='rgba(6,12,22,.74)';rr(8,8,104,40,9);
      meter(13,'زاوية',ang,'#ffd54a','#ffb300');
      meter(29,'قوة',phase>=1?pow:0,'#ef5350','#ff8a65')};
    const tap=()=>{if(busy)return;if(phase===0){phase=1;$('#sh').textContent='اضغط لتثبيت القوة'}else if(phase===1){phase=2;busy=true;const[vx,vy]=vel();fl={x:bx,y:by,vx,vy,r:11};$('#sh').textContent='...'}};
    $('#sh').onclick=tap;listen(cv,'pointerdown',tap);
    const stop=every(16,step);
    window.__hp=()=>({hx:()=>hx,hy:()=>hy,G,bx,by,tap,fire:(a,p)=>{ang=a;pow=p;phase=2;busy=true;const[vx,vy]=vel();fl={x:bx,y:by,vx,vy,r:11}},state:()=>({phase,shots,score,fl:!!fl,made,bestRun}),
      card:()=>{const c=$('#hpCard',el);return c?c.textContent:''},info:()=>cardInfo,best:()=>best});
    draw()};
  start();
});
