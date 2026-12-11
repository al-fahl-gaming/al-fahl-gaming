/* ===== لعبة البلبل ===== */
add('balbal','لعبة البلبل','🌪️','ألعاب مهارة','بلبلين في حلبة واحدة — دوس «ادفع» تزقّ بلبلك ناحية التاني، واللي طاقته تخلص الأول بيخسر الجولة',el=>{
  const W=640,H=480,TAU=6.2831853,CX=320,CY=296,R=174,TR=44;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('balbest',0)||0;
  const plJ=n=>n===0?'ولا جولة':n===1?'جولة واحدة':n===2?'جولتين':(n<=10?n+' جولات':n+' جولة');
  let wait=0,hits=0;
  let p,q,phase='fight',wins=0,losses=0,cd=0,aiT=1,roundMsg='',sparks=[],rounds=0,paused=false,msg='دوس «ادفع» تزقّ بلبلك ناحية الخصم' ,shake=0,cardShown=false,cardInfo=null;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>كسبت <b class="gold" id="blw" style="font-size:19px">0</b></span>
    <span>خسرت <b class="gold" id="bll" style="font-size:19px">0</b></span>
    <span>أحسن <b id="blb" style="font-size:19px">${best}</b></span></div>
  <div class="row"><canvas id="blc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#1a1424;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div class="row" style="display:flex;gap:10px;max-width:400px;margin:8px auto 0">
    <button class="btn" id="blgo" style="flex:1.5;font-size:20px;padding:14px">💥 ادفع</button>
    <button class="btn alt" id="blrs" style="flex:1;font-size:17px;padding:14px">من جديد</button></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="blh">${msg}</div>`;
  const cv=$('#blc',el),g=cv.getContext('2d');

  const upd=()=>{
    const a=$('#blw',el);if(a)a.textContent=wins;
    const b=$('#bll',el);if(b)b.textContent=losses;
    const c=$('#blb',el);if(c)c.textContent=best;
    const d=$('#blh',el);if(d)d.textContent=msg;
  };

  const showCard=prevBest=>{
    if(cardShown)return;
    cardShown=true;
    const old=$('#blCard',el);if(old)old.remove();
    const won=wins>=3;
    const line='كسبت '+plJ(wins)+' وخسرت '+plJ(losses);
    cardInfo={t:won?'كسبت الماتش!':'خسرت الماتش',l:line,
      r:(won&&wins>prevBest)?(prevBest?('رقم جديد! كان '+plJ(prevBest)):'أول ماتش تكسبه'):('أفضل ماتش ليك: '+plJ(prevBest)),
      s:line};
    const d=document.createElement('div');
    d.id='blCard';d.className='panel';
    d.style.cssText='margin:0 0 8px;text-align:center;padding:10px 8px';
    d.innerHTML='<div class="gold" style="font-size:17px;font-weight:700">'+cardInfo.t+'</div>'
      +'<div style="font-size:14px;margin-top:4px">'+cardInfo.l+'</div>'
      +'<div style="font-size:12.5px;color:#bda9ff;margin-top:2px">'+cardInfo.r+'</div>'
      +'<div style="display:flex;gap:8px;margin-top:9px">'
      +'<button class="btn" id="blNw" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">العب تاني</button>'
      +'<button class="btn alt" id="blSh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">شارك نتيجتك</button>'
      +'</div>';
    el.insertBefore(d,el.firstChild);
    const nw=$('#blNw',el);if(nw)nw.onclick=()=>{reset()};
    const sh=$('#blSh',el);if(sh)sh.onclick=()=>shareResult('balbal','لعبة البلبل · '+cardInfo.s);
  };
  const newRound=()=>{
    p={x:CX-95,y:CY,vx:0,vy:0,e:100,rot:0};
    q={x:CX+95,y:CY,vx:0,vy:0,e:100,rot:0};
    phase='fight';cd=0;aiT=1.1;sparks=[];roundMsg='';shake=0;hits=0;
    msg=rounds===0?'دوس «ادفع» تزقّ بلبلك ناحية الخصم':'الجولة '+rounds;
    upd();
  };
  const reset=()=>{wins=0;losses=0;rounds=0;cardShown=false;const cd=$('#blCard',el);if(cd)cd.remove();newRound();draw()};

  const boost=(who)=>{
    const a=who==='p'?p:q, b=who==='p'?q:p;
    const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1;
    const pw=who==='p'?300:rr(240,330);
    a.vx+=dx/d*pw; a.vy+=dy/d*pw;
    a.e-=who==='p'?7:6;
    if(who==='p'){cd=.22}
    else{aiT=Math.max(.45,rr(.85,1.6)-wins*.12)}
  };

  const endRound=(playerWon)=>{
    phase='over';rounds++;
    const prevBest=best;
    if(playerWon){wins++;msg='كسبت الجولة! '+wins+' — '+losses}
    else{losses++;msg='خسرت الجولة — '+wins+' — '+losses}
    roundMsg=playerWon?'كسبت':'خسرت';
    if(wins>=3){if(wins>best){best=wins;store.set('balbest',best)}msg='';showCard(prevBest)}
    else if(losses>=3){msg='';showCard(prevBest)}
    upd();
  };

  const collide=()=>{
    const dx=q.x-p.x,dy=q.y-p.y;let d=Math.hypot(dx,dy);
    if(d>=TR*2||d===0)return;
    const nx=dx/d,ny=dy/d,ov=TR*2-d;
    p.x-=nx*ov/2;p.y-=ny*ov/2;q.x+=nx*ov/2;q.y+=ny*ov/2;
    const rvx=q.vx-p.vx,rvy=q.vy-p.vy,vn=rvx*nx+rvy*ny;
    if(vn>0)return;
    const imp=-vn*1.05;
    p.vx-=nx*imp;p.vy-=ny*imp;q.vx+=nx*imp;q.vy+=ny*imp;
    // energy decides who wins the shove
    const diff=(p.e-q.e)/100;
    p.vx+=nx*imp*diff*.7;p.vy+=ny*imp*diff*.7;
    q.vx-=nx*imp*diff*.7;q.vy-=ny*imp*diff*.7;
    hits++;
    for(let i=0;i<10;i++)sparks.push({x:(p.x+q.x)/2,y:(p.y+q.y)/2,vx:rr(-160,160),vy:rr(-160,160),a:1});
    shake=1;
  };

  const wall=(a)=>{
    const dx=a.x-CX,dy=a.y-CY,d=Math.hypot(dx,dy),lim=R-TR;
    if(d<=lim)return;
    const nx=dx/d,ny=dy/d;
    a.x=CX+nx*lim;a.y=CY+ny*lim;
    const vn=a.vx*nx+a.vy*ny;
    if(vn>0){
      a.vx-=2*vn*nx;a.vy-=2*vn*ny;
      a.vx*=.86;a.vy*=.86;
      if(Math.abs(vn)>300)a.e-=5;
      for(let i=0;i<6;i++)sparks.push({x:a.x,y:a.y,vx:rr(-90,90),vy:rr(-90,90),a:1});
    }
  };

  const step=dt=>{
    if(paused||phase!=='fight')return;
    cd=Math.max(0,cd-dt);
    aiT-=dt;
    if(aiT<=0&&q.e>12)boost('q');
    const drag=Math.pow(.34,dt);
    for(const a of [p,q]){
      a.vx*=drag;a.vy*=drag;
      a.x+=a.vx*dt;a.y+=a.vy*dt;
      a.rot+=dt*(6+a.e*.05);
      a.e=Math.max(0,a.e-3.4*dt);
      wall(a);
    }
    collide();
    for(const s of sparks){s.x+=s.vx*dt;s.y+=s.vy*dt;s.a-=dt*1.8}
    sparks=sparks.filter(s=>s.a>0);
    if(shake>0)shake=Math.max(0,shake-dt*3);
    if(p.e<=0&&q.e<=0)endRound(p.e>=q.e);
    else if(q.e<=0)endRound(true);
    else if(p.e<=0)endRound(false);
  };

  const drawTop=(a,col,col2,isP)=>{
    const sp=Math.abs(a.vx)+Math.abs(a.vy);
    g.save();g.translate(a.x,a.y);
    g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(4,7,TR,TR*.42,0,0,TAU);g.fill();
    // body
    const grd=g.createRadialGradient(-8,-10,4,0,0,TR);
    grd.addColorStop(0,col2);grd.addColorStop(1,col);
    g.fillStyle=grd;g.beginPath();g.ellipse(0,0,TR,TR*.92,0,0,TAU);g.fill();
    g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=2;g.stroke();
    // spinning spokes
    for(let i=0;i<6;i++){
      const ang=a.rot+i*TAU/6;
      g.strokeStyle=i%2?'rgba(255,255,255,.75)':'rgba(20,20,40,.35)';
      g.lineWidth=3;
      g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(ang)*TR*.82,Math.sin(ang)*TR*.5);g.stroke();
    }
    g.fillStyle='#fff8e0';g.beginPath();g.arc(0,0,5,0,TAU);g.fill();
    // speed halo
    if(sp>120){g.strokeStyle='rgba(255,255,255,'+Math.min(.4,sp/1400)+')';g.lineWidth=3;g.beginPath();g.ellipse(0,0,TR+6,TR*.92+6,0,0,TAU);g.stroke()}
    if(isP){g.strokeStyle='rgba(255,216,107,.9)';g.lineWidth=3;g.beginPath();g.ellipse(0,0,TR+11,TR*.92+11,0,0,TAU);g.stroke()}
    g.restore();
  };

  const draw=()=>{
    g.fillStyle='#1a1424';g.fillRect(0,0,W,H);
    const fl=g.createRadialGradient(CX,CY,60,CX,CY,R+70);
    fl.addColorStop(0,'#3a2b46');fl.addColorStop(1,'#150f1c');
    g.fillStyle=fl;g.fillRect(0,0,W,H);
    // arena
    g.beginPath();g.arc(CX,CY,R,0,TAU);
    const ar=g.createRadialGradient(CX-60,CY-70,40,CX,CY,R);
    ar.addColorStop(0,'#6c4f3a');ar.addColorStop(.65,'#543c2c');ar.addColorStop(1,'#3d2a1f');
    g.fillStyle=ar;g.fill();
    g.strokeStyle='#c9a86a';g.lineWidth=8;g.stroke();
    g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=2;
    for(let i=1;i<=3;i++){g.beginPath();g.arc(CX,CY,R*i/3.2,0,TAU);g.stroke()}
    g.beginPath();g.arc(CX,CY,26,0,TAU);g.fillStyle='rgba(201,168,106,.35)';g.fill();
    // sparks
    for(const s of sparks){g.fillStyle='rgba(255,225,140,'+Math.max(0,s.a)+')';g.beginPath();g.arc(s.x,s.y,3*s.a+1,0,TAU);g.fill()}
    drawTop(q,'#b83a3a','#ff8a6a',false);
    drawTop(p,'#2f6fbf','#8fd0ff',true);
    // energy bars
    const bar=(x,y,w,val,col,rtl)=>{
      g.fillStyle='rgba(0,0,0,.5)';g.beginPath();g.roundRect?g.roundRect(x,y,w,24,8):g.rect(x,y,w,24);g.fill();
      g.fillStyle=col;
      const fw=Math.max(0,Math.min(1,val/100))*w;
      if(fw>1){g.beginPath();g.roundRect?g.roundRect(rtl?x+w-fw:x,y,fw,24,8):g.rect(rtl?x+w-fw:x,y,fw,24);g.fill()}
      g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=2;
      g.beginPath();g.roundRect?g.roundRect(x,y,w,24,8):g.rect(x,y,w,24);g.stroke();
    };
    bar(16,16,286,p.e,'#4fa8ff',false);
    bar(338,16,286,q.e,'#ff6b5e',true);
    g.font='bold 19px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';
    g.fillStyle='#bcd9ff';g.fillText('إنت',159,58);g.fillStyle='#ffc9c0';g.fillText('الخصم',481,58);
    if(phase==='over'&&!cardShown){
      g.fillStyle='rgba(10,8,16,.78)';g.fillRect(0,H/2-56,W,112);
      g.fillStyle=roundMsg==='كسبت'?'#7dffa6':'#ff8a7a';g.font='bold 40px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';
      g.fillText(roundMsg,W/2,H/2-12);
      g.fillStyle='#eaf3ff';g.font='bold 19px system-ui,sans-serif';
      g.fillText(wins+' — '+losses,W/2,H/2+30);
    }
  };

  const go=$('#blgo',el);
  go.addEventListener('pointerdown',e=>{
    e.preventDefault();
    if(phase!=='fight'){if(wins>=3||losses>=3)reset();return}
    if(cd>0)return;
    boost('p');upd();
  });
  $('#blrs',el).addEventListener('click',()=>{reset()});

  const tick=dt=>{
    step(dt);
    if(paused)return;
    if(phase==='over'&&wins<3&&losses<3){wait+=dt;if(wait>1.4){wait=0;newRound()}}
    else if(phase!=='over')wait=0;
  };
  every(40,()=>{tick(.02);tick(.02);upd();draw()});

  window.__baldbg=()=>({p:{x:p.x,y:p.y,vx:p.vx,vy:p.vy,e:p.e},q:{x:q.x,y:q.y,vx:q.vx,vy:q.vy,e:q.e},phase,wins,losses,rounds,best,cd,hits});
  window.__balboost=()=>{if(phase==='fight'&&cd<=0)boost('p')};
  window.__balstep=n=>{for(let i=0;i<(n||1);i++){tick(.02);tick(.02)}draw()};
  window.__balenergy=(a,b)=>{p.e=a;q.e=b};
  window.__balset=(px,py,px2,py2)=>{p.x=px;p.y=py;q.x=px2;q.y=py2};
  window.__balreset=()=>reset();
  window.__balpause=v=>{paused=!!v};
  window.__balcard=()=>cardShown?((document.getElementById('blCard')||{}).textContent||''):'';
  window.__balend=w=>{if(phase!=='fight')return false;endRound(!!w);return true};

  newRound();draw();
});
