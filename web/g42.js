/* ===== السلم والثعبان ===== */
add('ladders','السلم والثعبان','🐍','ألعاب حظ','سباق للمربع ١٠٠ ضد البوت، السلم يطلّعك والثعبان ينزّلك',el=>{
  const J={4:25,13:46,27:51,33:49,42:63,50:69,62:81,74:92,88:96,99:41,95:75,89:53,76:36,66:26,56:17,47:8,38:20,22:3};
  const REC=()=>{const r=store.get('ldrec',{w:0,l:0});return (r&&typeof r==='object')?{w:r.w||0,l:r.l||0}:{w:0,l:0}};
  const menu=()=>{const r=REC();
    el.innerHTML=`<div class="panel" style="text-align:center;padding:12px 10px"><div class="big">السلم والثعبان</div><div class="muted" style="font-size:12.5px;margin-top:4px">لازم توصل ١٠٠ بالظبط · اللي يرمي ٦ يلعب تاني</div></div>`+
      `<button class="btn" data-m="bot">ضد البوت</button>`+
      `<button class="btn alt" data-m="fr">ضد صاحبك</button>`+
      `<div class="panel" style="margin-top:10px;padding:10px 12px;font-size:13px"><div class="row" style="justify-content:space-between"><span class="muted">سجلك ضد البوت</span><b>${r.w} كسبت · ${r.l} خسرت</b></div></div>`;
    $$('[data-m]',el).forEach(b=>b.onclick=()=>start(b.dataset.m));
  };
  const start=(mode)=>{const two=mode==='fr',meName=two?'اللاعب الأول':'إنت',opName=two?'اللاعب التاني':'البوت',rec=REC();
    let pos=[0,0],cur=0,dice=0,over='',msg='دور '+meName+': ارمي النرد',busy=false,pop=[0,0];
    const BW=344,F=7,SQ=(BW-F*2)/10;
    el.innerHTML=`<div class="panel" style="text-align:center;padding:8px" id="ldm"><b>${msg}</b></div>
      <div class="muted" style="text-align:center;font-size:12px;margin-top:4px">${two?'ضد صاحبك':'ضد البوت'}${two?'':' · سجلك: <b class="gold">'+rec.w+'</b> كسبت · <b>'+rec.l+'</b> خسرت'}</div>
      <div style="display:flex;justify-content:center;margin-top:6px"><canvas id="ldc" width="${BW}" height="${BW}" style="max-width:100%;border-radius:16px;touch-action:none;box-shadow:0 10px 24px rgba(0,0,0,.5)"></canvas></div>
      <div class="row" style="justify-content:center;gap:10px;margin-top:10px;flex-wrap:nowrap"><canvas id="ldd" width="54" height="54" style="border-radius:10px"></canvas><button class="btn" id="rl" style="flex:1;min-width:0">🎲 ارمي النرد</button><button class="btn sm alt" id="nw" style="flex:0 0 106px;font-size:12px;padding:9px 4px;white-space:nowrap">من الأول</button></div>
      <div style="text-align:center;opacity:.7;font-size:12px;margin-top:6px">سلّم بيطلّع · ثعابين بتنزّل · لازم توصل ١٠٠ بالظبط</div>
      <div style="text-align:center;margin-top:8px"><button class="btn sm alt" id="ldmm">تغيير الوضع</button></div>`;
    const cv=$('#ldc'),c=cv.getContext('2d'),dv=$('#ldd'),dc=dv.getContext('2d');
    const cxy=n=>{const r=Math.floor((n-1)/10),k=(n-1)%10,cc=r%2?9-k:k;return[F+cc*SQ+SQ/2,F+(9-r)*SQ+SQ/2]};
    const rr=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
    const diceFace=(ctx,x,y,s,v)=>{ctx.fillStyle='#fffdf7';ctx.beginPath();
      const r2=s*.18;ctx.moveTo(x+r2,y);ctx.arcTo(x+s,y,x+s,y+s,r2);ctx.arcTo(x+s,y+s,x,y+s,r2);ctx.arcTo(x,y+s,x,y,r2);ctx.arcTo(x,y,x+s,y,r2);ctx.closePath();ctx.fill();
      ctx.strokeStyle='#cfc7b5';ctx.lineWidth=1.5;ctx.stroke();
      const P={1:[[.5,.5]],2:[[.28,.28],[.72,.72]],3:[[.26,.26],[.5,.5],[.74,.74]],4:[[.28,.28],[.72,.28],[.28,.72],[.72,.72]],5:[[.28,.28],[.72,.28],[.5,.5],[.28,.72],[.72,.72]],6:[[.28,.24],[.72,.24],[.28,.5],[.72,.5],[.28,.76],[.72,.76]]}[v]||[];
      ctx.fillStyle='#2b2233';P.forEach(([px,py])=>{ctx.beginPath();ctx.arc(x+s*px,y+s*py,s*.09,0,7);ctx.fill()})};
    const paintDice=()=>{dc.clearRect(0,0,54,54);diceFace(dc,3,3,48,dice||1)};
    const paint=()=>{
      const g0=c.createLinearGradient(0,0,0,BW);g0.addColorStop(0,'#1b2a4d');g0.addColorStop(1,'#101a30');
      c.fillStyle=g0;c.fillRect(0,0,BW,BW);
      for(let r=0;r<10;r++)for(let k=0;k<10;k++){
        const n=r*10+(r%2?10-k:k+1),x=F+k*SQ,y=F+(9-r)*SQ,j=J[n];
        let col=(r+k)%2?'#233a63':'#2d4876';
        if(j)col=j>n?'#2f6b3a':'#7a2a2a';
        c.fillStyle=col;rr(x+1,y+1,SQ-2,SQ-2,3);c.fill();
        c.fillStyle='rgba(255,255,255,.10)';c.fillRect(x+2,y+2,SQ-4,2);
      }
      Object.keys(J).forEach(k=>{const n=+k,e=J[n],a=cxy(n),b=cxy(e);
        if(e>n){
          const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1,nx=-dy/len*5.5,ny=dx/len*5.5;
          c.strokeStyle='#f6b23c';c.lineWidth=3;c.lineCap='round';
          c.beginPath();c.moveTo(a[0]+nx,a[1]+ny);c.lineTo(b[0]+nx,b[1]+ny);c.moveTo(a[0]-nx,a[1]-ny);c.lineTo(b[0]-nx,b[1]-ny);c.stroke();
          const steps=Math.max(2,Math.floor(len/13));
          c.strokeStyle='#c98a1e';c.lineWidth=2.5;
          for(let i=1;i<steps;i++){const t=i/steps,x=a[0]+dx*t,y=a[1]+dy*t;c.beginPath();c.moveTo(x+nx,y+ny);c.lineTo(x-nx,y-ny);c.stroke()}
        }else{
          const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1;
          const sgn=n%2?1:-1,px=-dy/len*len*.22*sgn,py=dx/len*len*.22*sgn;
          c.strokeStyle='#0f0f16';c.lineWidth=9;c.lineCap='round';
          c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo(mx+px,my+py,b[0],b[1]);c.stroke();
          c.strokeStyle='#e0463f';c.lineWidth=6.2;
          c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo(mx+px,my+py,b[0],b[1]);c.stroke();
          c.strokeStyle='rgba(255,160,140,.55)';c.lineWidth=2.5;
          c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo(mx+px,my+py,b[0],b[1]);c.stroke();
          c.fillStyle='#b32b25';c.beginPath();c.arc(a[0],a[1],7.5,0,7);c.fill();
          c.fillStyle='#fff';c.beginPath();c.arc(a[0]-2.6,a[1]-2.2,1.9,0,7);c.arc(a[0]+2.6,a[1]-2.2,1.9,0,7);c.fill();
          c.fillStyle='#111';c.beginPath();c.arc(a[0]-2.6,a[1]-2.2,1,0,7);c.arc(a[0]+2.6,a[1]-2.2,1,0,7);c.fill();
        }
      });
      for(let r=0;r<10;r++)for(let k=0;k<10;k++){
        const n=r*10+(r%2?10-k:k+1),x=F+k*SQ,y=F+(9-r)*SQ;
        c.fillStyle='rgba(255,255,255,.55)';c.font='9px sans-serif';c.textAlign='left';c.textBaseline='top';
        c.fillText(String(n),x+3,y+2.5);
      }
      const tok=(p,ox)=>{const n=pos[p];if(!n)return;const[a,b]=cxy(n);const R=9*(1+pop[p]*.5);
        c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(a+ox+1,b+3.5,R*.9,R*.55,0,0,7);c.fill();
        const gr=c.createRadialGradient(a+ox-R*.35,b-R*.4,R*.2,a+ox,b,R*1.15);
        if(p===0){gr.addColorStop(0,'#9fd4ff');gr.addColorStop(.55,'#3f9bf0');gr.addColorStop(1,'#14508f')}
        else{gr.addColorStop(0,'#ffb0a8');gr.addColorStop(.55,'#ef5350');gr.addColorStop(1,'#8e1f1c')}
        c.fillStyle=gr;c.beginPath();c.arc(a+ox,b,R,0,7);c.fill();
        c.strokeStyle='rgba(0,0,0,.4)';c.lineWidth=1.5;c.stroke();
        c.fillStyle='rgba(255,255,255,.7)';c.beginPath();c.arc(a+ox-R*.3,b-R*.32,R*.25,0,7);c.fill()};
      const same=pos[0]&&pos[0]===pos[1];
      tok(0,same?-6:0);tok(1,same?6:0);
      if(over){c.fillStyle='rgba(8,4,18,.62)';rr(F,F,BW-F*2,BW-F*2,10);c.fill();
        c.textAlign='center';c.textBaseline='middle';c.font='bold 27px sans-serif';
        c.fillStyle=pos[0]===100?'#7ce38b':'#ff8f8f';c.font='bold '+(two?21:27)+'px sans-serif';c.fillText(pos[0]===100?(two?meName+' كسب':'كسبت!'):(two?opName+' كسب':'البوت كسب'),BW/2,BW/2)}
    };
    const hud=()=>{const m=$('#ldm');if(m)m.innerHTML=`<b>${over||msg}</b>`;const rl=$('#rl');if(rl)rl.textContent=dice?'🎲 ارمي ('+dice+')':'🎲 ارمي النرد'};
    const hop=p=>{pop[p]=1;const t0=Date.now();const f=()=>{const k=1-(Date.now()-t0)/260;pop[p]=Math.max(0,k);paint();if(k>0)requestAnimationFrame(f)};f()};
    const roll=()=>{if(busy||over)return;if(!two&&cur!==0)return;go()};
    const go=()=>{busy=true;let spins=0;
      const tick=()=>{dice=1+Math.floor(Math.random()*6);paintDice();if(spins++<7){later(55,tick);return}
        beep(400,.05);const p=cur,who=p?opName:meName;let n=pos[p]+dice;
        if(n>100){msg=`${who} رمى ${dice}: زيادة عن ١٠٠، مفيش حركة`;hud();paint();return later(900,next)}
        pos[p]=n;hop(p);let note='';if(J[n]){note=J[n]>n?' · سلم طلع لـ '+J[n]:' · ثعبان نزل لـ '+J[n];msg=`${who} رمى ${dice} ووصل ${n}${note}`;hud();paint();later(800,()=>{pos[p]=J[n];hop(p);beep(J[n]>n?800:200,.1);hud();paint();after(p,dice)})}
        else{msg=`${who} رمى ${dice} ووصل ${n}`;hud();paint();later(520,()=>after(p,dice))}};
      tick()};
    const after=(p,d)=>{if(pos[p]===100){over=p?(two?opName+' كسب':'البوت كسب 😅'):(two?meName+' كسب':'كسبت! 🏆');
        if(!two){const r2=REC();if(p)r2.l++;else r2.w++;store.set('ldrec',r2)}
        try{beep(p?260:900,.22);if(!p)setTimeout(()=>beep(660,.16),150)}catch(e){}
        hud();paint();return}
      if(d===6){msg=(p?opName:meName)+' رمى ٦، يلعب تاني';hud();if(p&&!two)later(800,()=>{busy=false;go()});else busy=false;return}next()};
    const next=()=>{cur=1-cur;busy=false;if(cur&&!two){msg='دور '+opName+'...';hud();paint();later(800,go)}else{msg='دور '+(cur?opName:meName)+': ارمي النرد';hud();paint()}};
    listen($('#rl'),'click',roll);listen($('#nw'),'click',()=>start(mode));listen($('#ldmm'),'click',menu);
    window.__ld2=()=>({pos:()=>pos,over:()=>over,cur:()=>cur,roll,busy:()=>busy,J,dice:()=>dice,two,mode,rec:REC,menu});
    hud();paint();paintDice();
  };
  menu();
});
