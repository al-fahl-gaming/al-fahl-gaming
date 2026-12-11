/* ===== ملاكمة الحلبة ===== */
add('boxing','ملاكمة الحلبة','🥊','ألعاب سرعة','اضرب في الوقت اللي الخصم فيه مفتوح، واتقي لما جوانتي الخصم يلمع أحمر — اللي طاقته تخلص الأول يخسر',el=>{
  const W=640,H=660,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const GY=H-64,FOOT=GY;
  let best=store.get('bxwin',0)||0;
  let php=100,bhp=100,state='play',timeLeft=60,
      pPunch=0,bPunch=0,bTele=0,bStun=0,pBlock=0,pHit=0,bHit=0,
      botTimer=1.2,parts=[],pops=[],msg='',msgT=0,shake=0,won=false,
      clock=Date.now(),loopOn=true,taken=0,dealt=0;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>طاقتك <b class="gold" id="bxp" style="font-size:19px">100</b></span>
    <span>الوقت <b id="bxt" style="font-size:19px">60</b></span>
    <span>الخصم <b class="gold" id="bxb" style="font-size:19px">100</b></span></div>
  <div class="row"><canvas id="bxcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#160b12;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="row" style="gap:8px"><button class="btn" id="bxb2" style="flex:1 1 0;white-space:nowrap">اتقي 🛡</button><button class="btn" id="bxpp" style="flex:1 1 0;white-space:nowrap">اضرب 🥊</button><button class="btn alt" id="bxr" style="flex:1 1 0;white-space:nowrap">من الأول</button></div>`;
  const cv=$('#bxcv',el),g=cv.getContext('2d');
  const upd=()=>{const a=$('#bxp',el);if(a)a.textContent=Math.max(0,Math.round(php));
    const b=$('#bxb',el);if(b)b.textContent=Math.max(0,Math.round(bhp));
    const c=$('#bxt',el);if(c)c.textContent=Math.max(0,Math.ceil(timeLeft));};

  const reset=()=>{php=100;bhp=100;state='play';timeLeft=60;pPunch=0;bPunch=0;bTele=0;bStun=0;
    pBlock=0;pHit=0;bHit=0;botTimer=1.2;parts=[];pops=[];msg='';msgT=0;shake=0;won=false;taken=0;dealt=0;upd()};

  const fx=(x,y,col,n)=>{for(let i=0;i<n;i++)parts.push({x,y,vx:rr(-3.4,3.4),vy:rr(-4,-.4),r:rr(2,4.6),life:1,col})};

  const punch=()=>{
    if(state!=='play'||pPunch>0)return;
    pPunch=0.26;
    if(bStun>0){bhp-=14;dealt+=14;fx(452,FOOT-150,'#ffd166',16);
      pops.push({x:452,y:FOOT-190,txt:'ضربة قاضية',life:1,col:'#ffd166',sz:24});beep(760,.07);shake=1}
    else if(bPunch>0||Math.random()<0.3){bhp-=2;dealt+=2;fx(452,FOOT-140,'#8ec9ff',6);
      pops.push({x:452,y:FOOT-186,txt:'اتصدت',life:1,col:'#8ec9ff',sz:22});beep(240,.05)}
    else{const d=rr(8,12);bhp-=d;dealt+=d;bHit=0.3;fx(452,FOOT-150,'#ff8a65',14);
      pops.push({x:452,y:FOOT-190,txt:'-'+Math.round(d),life:1,col:'#ff8a65',sz:26});beep(520,.06);shake=0.7}
    if(bhp<=0){bhp=0;end(true)}
    upd();
  };

  const block=()=>{if(state!=='play')return;pBlock=0.34;beep(300,.04)};

  const end=(win)=>{
    if(state==='over')return;
    state='over';won=win;
    if(win){best++;store.set('bxwin',best)}
    upd();
  };

  /* ---------- الرسم ---------- */
  const boxer=(x,dir,shirt,skin,gloveA,gloveB,isYou)=>{
    const bob=Math.sin(Date.now()/260+(isYou?0:1.6))*3;
    const lean=isYou?pPunch:0;
    const hurt=isYou?pHit:bHit;
    const gx=x+(isYou?lean*70:-lean*70)*dir;
    g.save();
    g.translate(gx,FOOT+bob);
    g.scale(1.28,1.28);
    if(hurt>0)g.rotate(Math.sin(hurt*40)*0.06);
    // ظل
    g.fillStyle='rgba(0,0,0,.30)';g.beginPath();g.ellipse(0,2,46,8,0,0,TAU);g.fill();
    // رجلين
    g.strokeStyle='#22303f';g.lineWidth=13;g.lineCap='round';
    g.beginPath();g.moveTo(-14,-34);g.lineTo(-20,-2);g.stroke();
    g.beginPath();g.moveTo(14,-34);g.lineTo(22,-2);g.stroke();
    g.fillStyle='#f4f6fa';g.beginPath();g.ellipse(-22,-2,12,6,0,0,TAU);g.fill();
    g.beginPath();g.ellipse(24,-2,12,6,0,0,TAU);g.fill();
    // شورت
    g.fillStyle=shirt;g.beginPath();
    if(g.roundRect)g.roundRect(-24,-76,48,44,10);else g.rect(-24,-76,48,44);
    g.fill();
    g.fillStyle='rgba(255,255,255,.25)';g.fillRect(-24,-76,48,6);
    // جسم
    const bg=g.createLinearGradient(0,-140,0,-70);
    bg.addColorStop(0,skin[0]);bg.addColorStop(1,skin[1]);
    g.fillStyle=bg;g.beginPath();
    if(g.roundRect)g.roundRect(-26,-146,52,76,16);else g.rect(-26,-146,52,76);
    g.fill();
    // راس
    const hx=0,hy=-176;
    g.fillStyle=skin[1];g.beginPath();g.arc(hx,hy,30,0,TAU);g.fill();
    const hg=g.createRadialGradient(hx-8,hy-10,4,hx,hy,32);
    hg.addColorStop(0,skin[0]);hg.addColorStop(1,skin[1]);
    g.fillStyle=hg;g.beginPath();g.arc(hx,hy,29,0,TAU);g.fill();
    // شعر
    g.fillStyle=skin[2];g.beginPath();g.arc(hx,hy-4,27,Math.PI*1.05,Math.PI*1.95);g.fill();
    // عين
    g.fillStyle='#fff';g.beginPath();g.arc(hx+dir*9,hy-2,6,0,TAU);g.fill();
    g.fillStyle='#1b2430';g.beginPath();g.arc(hx+dir*10.5,hy-2,2.8,0,TAU);g.fill();
    if(isYou?pHit>0:bHit>0){g.strokeStyle='#ff5252';g.lineWidth=2;
      g.beginPath();g.moveTo(hx+dir*4,hy+12);g.lineTo(hx+dir*12,hy+16);g.stroke()}
    else{g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=2;g.beginPath();g.arc(hx+dir*4,hy+10,6,0,Math.PI);g.stroke()}
    // جوانتي
    const gl=(ox,oy,ext,col)=>{
      const px=ox+dir*ext;
      const gr=g.createRadialGradient(px-4,oy-4,2,px,oy,17);
      gr.addColorStop(0,col[0]);gr.addColorStop(1,col[1]);
      g.fillStyle=gr;g.beginPath();g.arc(px,oy,16,0,TAU);g.fill();
      g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=2;g.stroke();
    };
    const pExt=isYou?pPunch*260:bPunch*260;
    // دراع خلفي
    g.strokeStyle=skin[1];g.lineWidth=11;
    g.beginPath();g.moveTo(-dir*10,-140);g.lineTo(-dir*26,-120);g.stroke();
    gl(-dir*26,-120,0,gloveB);
    // دراع أمامي
    g.strokeStyle=skin[1];g.lineWidth=12;
    g.beginPath();g.moveTo(dir*14,-142);g.lineTo(dir*(26+pExt),-140-pExt*0.1);g.stroke();
    gl(dir*26,-140,pExt,gloveA);
    g.restore();
  };

  const draw=()=>{
    g.save();
    if(shake>0){g.translate(rr(-5,5)*shake,rr(-5,5)*shake)}
    // هالة
    const bg=g.createRadialGradient(W/2,200,60,W/2,200,560);
    bg.addColorStop(0,'#3a1220');bg.addColorStop(.55,'#1e0a14');bg.addColorStop(1,'#0d0509');
    g.fillStyle=bg;g.fillRect(-8,-8,W+16,H+16);
    // جمهور
    for(let r=0;r<7;r++){
      for(let c=0;c<27;c++){
        const x=c*24+(r%2?12:0)+((r*7+c*3)%9)-4;
        const y=30+r*24+((c*5+r*3)%7)-3;
        g.fillStyle=['#2a2030','#3a2b3a','#4a3646','#231a26'][(r+c)%4];
        g.beginPath();g.arc(x,y,5,0,TAU);g.fill();
        g.fillStyle='rgba(255,255,255,.05)';g.beginPath();g.arc(x-1,y-1,2,0,TAU);g.fill();
      }
    }
    // كشاف
    g.fillStyle='rgba(255,235,200,.07)';
    g.beginPath();g.moveTo(W/2,0);g.lineTo(W/2-230,FOOT);g.lineTo(W/2+230,FOOT);g.closePath();g.fill();
    // حلقة
    const mat=g.createLinearGradient(0,FOOT-150,0,FOOT);
    mat.addColorStop(0,'#2b2f4a');mat.addColorStop(1,'#1a1d2e');
    g.fillStyle=mat;g.fillRect(40,FOOT-150,W-80,150);
    g.fillStyle='rgba(255,255,255,.06)';g.fillRect(40,FOOT-150,W-80,10);
    // حبال
    for(let i=0;i<3;i++){
      const y=FOOT-140+i*46;
      g.strokeStyle=i===1?'#ff5252':'#e6e9f2';g.lineWidth=5;
      g.beginPath();g.moveTo(30,y);g.lineTo(W-30,y);g.stroke();
      g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=1;g.beginPath();g.moveTo(30,y+3);g.lineTo(W-30,y+3);g.stroke();
    }
    // أعمدة
    for(const x of [30,W-30]){
      g.fillStyle='#c8cddd';g.beginPath();
      if(g.roundRect)g.roundRect(x-9,FOOT-160,18,166,6);else g.rect(x-9,FOOT-160,18,166);
      g.fill();
    }
    // أرضية
    g.fillStyle='#12141f';g.fillRect(0,FOOT,W,H-FOOT);

    boxer(190,1,'#2f7fd6',['#ffd9b0','#e8b98a','#3a2a1d'],['#2f7fd6','#1b4f8c'],['#2a6cb8','#173f70'],true);
    boxer(452,-1,'#d64545',['#f7c9a3','#d99b76','#241a12'],['#ff7a5c','#c02f2f'],['#d65454','#9b2222'],false);

    // تلميع الخصم قبل الضربة
    if(bTele>0&&state==='play'){
      const a=0.35+0.35*Math.sin(Date.now()/70);
      g.fillStyle='rgba(255,60,60,'+a+')';g.beginPath();g.arc(452-26,FOOT-140,24,0,TAU);g.fill();
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.fillStyle='rgba(255,120,120,'+(a+0.3)+')';g.font='bold 22px system-ui,-apple-system,sans-serif';
      g.fillText('!',452,FOOT-200);
    }
    // درع اللاعب
    if(pBlock>0){
      g.strokeStyle='rgba(140,200,255,.85)';g.lineWidth=5;
      g.beginPath();g.arc(190,FOOT-110,72,Math.PI*0.55,Math.PI*1.45);g.stroke();
      g.fillStyle='rgba(140,200,255,.12)';g.beginPath();g.arc(190,FOOT-110,72,0,TAU);g.fill();
    }

    for(const p of parts){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;
      g.beginPath();g.arc(p.x,p.y,p.r,0,TAU);g.fill()}
    g.globalAlpha=1;
    for(const p of pops){g.globalAlpha=Math.max(0,p.life);g.fillStyle=p.col;
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.font='bold '+p.sz+'px system-ui,-apple-system,sans-serif';
      g.fillText(p.txt,p.x,p.y);g.globalAlpha=1}
    g.globalAlpha=1;
    g.restore();

    // شرايط الطاقة
    const bar=(x,y,w,val,col,flip)=>{
      g.fillStyle='rgba(0,0,0,.5)';g.beginPath();
      if(g.roundRect)g.roundRect(x,y,w,20,10);else g.rect(x,y,w,20);
      g.fill();
      const ww=Math.max(0,w*val/100);
      g.fillStyle=col;g.beginPath();
      if(flip){if(g.roundRect)g.roundRect(x+w-ww,y,ww,20,10);else g.rect(x+w-ww,y,ww,20)}
      else{if(g.roundRect)g.roundRect(x,y,ww,20,10);else g.rect(x,y,ww,20)}
      g.fill();
      g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=1.5;
      g.beginPath();if(g.roundRect)g.roundRect(x,y,w,20,10);else g.rect(x,y,w,20);g.stroke();
    };
    bar(28,24,252,php,'#4fc3f7',true);
    bar(W-280,24,252,bhp,'#ff5252',false);
    g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
    g.fillStyle='#cfd8e6';g.font='bold 15px system-ui,-apple-system,sans-serif';
    g.fillText('أنت',152,60);g.fillText('الخصم',W-152,60);

    if(msgT>0){
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.globalAlpha=Math.min(1,msgT*2);
      g.fillStyle='#ffd166';g.font='bold 44px system-ui,-apple-system,sans-serif';
      g.fillText(msg,W/2,H/2-40);g.globalAlpha=1;
    }

    if(state==='over'){
      g.fillStyle='rgba(8,6,10,.80)';g.fillRect(0,0,W,H);
      g.fillStyle='rgba(28,14,20,.97)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-186,H/2-168,372,336,26);else g.rect(W/2-186,H/2-168,372,336);
      g.fill();
      g.strokeStyle='rgba(255,209,102,.35)';g.lineWidth=2;g.stroke();
      g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
      g.fillStyle='#fff';g.font='bold 32px system-ui,-apple-system,sans-serif';
      g.fillText(won?'كسبت الماتش':'خسرت الماتش',W/2,H/2-108);
      g.fillStyle='#ffd166';g.font='bold 34px system-ui,-apple-system,sans-serif';
      g.fillText('أنت '+Math.max(0,Math.round(php))+' · الخصم '+Math.max(0,Math.round(bhp)),W/2,H/2-42);
      g.fillStyle='#cfd8e6';g.font='bold 19px system-ui,-apple-system,sans-serif';
      g.fillText('ضربت '+Math.round(dealt)+' · خدت '+Math.round(taken),W/2,H/2+8);
      g.fillStyle='#8ef0a8';g.fillText('كسبت قبل كده '+best+' مرة',W/2,H/2+42);
      const tw=g.measureText('تاني').width+58;
      g.fillStyle='rgba(255,255,255,.94)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-tw/2,H/2+78,tw,52,26);else g.rect(W/2-tw/2,H/2+78,tw,52);
      g.fill();
      g.fillStyle='#241016';g.font='bold 28px system-ui,-apple-system,sans-serif';g.fillText('تاني',W/2,H/2+105);
    }
  };

  /* ---------- المنطق ---------- */
  const step=(dt)=>{
    if(!loopOn)return;
    for(const p of parts){p.x+=p.vx*dt*60;p.y+=p.vy*dt*60;p.vy+=0.2*dt*60;p.life-=dt*1.4}
    parts=parts.filter(p=>p.life>0);
    for(const p of pops){p.y-=34*dt;p.life-=dt*1.2}
    pops=pops.filter(p=>p.life>0);
    if(shake>0)shake=Math.max(0,shake-dt*4);
    if(msgT>0)msgT=Math.max(0,msgT-dt);
    if(pPunch>0)pPunch=Math.max(0,pPunch-dt);
    if(bPunch>0)bPunch=Math.max(0,bPunch-dt);
    if(bStun>0)bStun=Math.max(0,bStun-dt);
    if(pBlock>0)pBlock=Math.max(0,pBlock-dt);
    if(pHit>0)pHit=Math.max(0,pHit-dt);
    if(bHit>0)bHit=Math.max(0,bHit-dt);
    if(state!=='play')return;

    timeLeft-=dt;
    if(timeLeft<=0){timeLeft=0;end(php>bhp||(php===bhp&&dealt>taken));return}

    // الخصم
    if(bTele>0){
      bTele-=dt;
      if(bTele<=0){
        bPunch=0.26;
        if(pBlock>0){bStun=0.6;fx(452,FOOT-150,'#8ec9ff',10);
          pops.push({x:300,y:FOOT-200,txt:'اتقيتها',life:1,col:'#8ec9ff',sz:24});beep(320,.06)}
        else{const d=rr(7,12);php-=d;taken+=d;pHit=0.3;fx(190,FOOT-150,'#ff5252',14);
          pops.push({x:190,y:FOOT-200,txt:'-'+Math.round(d),life:1,col:'#ff5252',sz:26});beep(180,.07);shake=1}
        botTimer=rr(1.0,1.8);
        if(php<=0){php=0;end(false);return}
        upd();
      }
    }else if(bPunch<=0&&bStun<=0){
      botTimer-=dt;
      if(botTimer<=0){bTele=0.55;botTimer=99}
    }
    upd();
  };

  const pb=$('#bxpp',el);if(pb)pb.addEventListener('click',punch);
  const bb=$('#bxb2',el);if(bb)bb.addEventListener('click',block);
  const rb=$('#bxr',el);if(rb)rb.addEventListener('click',reset);

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-clock)/1000);clock=nn;step(dt);draw()});

  window.__bx={state:()=>state,hp:()=>php,bhp:()=>bhp,time:()=>timeLeft,best:()=>best,
    dealt:()=>dealt,taken:()=>taken,tele:()=>bTele,punch,block,
    setTele:(v)=>{bTele=v},setBotTimer:(v)=>{botTimer=v},setHp:(p,b)=>{php=p;bhp=b},
    step:(k)=>{const o=loopOn;loopOn=true;for(let i=0;i<(k||1);i++)step(1/60);loopOn=o},
    reset,render:draw,off:()=>{loopOn=false},run:()=>{loopOn=true;clock=Date.now()}};
});
