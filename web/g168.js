/* ===== فقّع البلالين ===== */
add('balloons','فقّع البلالين','🎈','ألعاب سرعة','فقّع البلالين الملونة قبل ما تطلع، وخلّي بالك من القنابل',el=>{
  const W=640,H=760,T=30;
  let gen=0,stopPaint=null;
  const start=()=>{
    const my=++gen;
    if(stopPaint){stopPaint();stopPaint=null}
    const best0=store.get('balbest',0)||0;
    el.innerHTML=`<style>
.bl-hud{justify-content:space-around;padding:5px 6px;margin-bottom:5px}
.bl-hud .big{font-size:20px;line-height:1.2}
.bl-k{font-size:13px;color:#cfc6ff}
.bl-track{height:7px;border-radius:6px;background:rgba(255,255,255,.14);overflow:hidden;margin:0 auto 6px;max-width:400px}
.bl-track>i{display:block;height:100%;width:100%;border-radius:6px;background:linear-gradient(90deg,#69f0ae,#ffd54a)}
.bl-track>i.low{background:linear-gradient(90deg,#ff7043,#ff5252)}
.bl-wrap{position:relative;width:100%;max-width:400px;margin:0 auto;aspect-ratio:640/760}
.bl-wrap>canvas{position:absolute;inset:0;width:100%;height:100%;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:manipulation}
.bl-msg{text-align:center;min-height:18px;margin:6px 0 0;font-size:12px;line-height:1.4}
.bl-end{margin-top:8px}
</style><div class="panel row bl-hud"><span class="bl-k">نقاط <b class="gold big" id="bl-pts">0</b></span><span class="bl-k">وقت <b class="gold big" id="bl-time">${T}</b></span><span class="bl-k">سلسلة <b class="gold big" id="bl-str">0</b></span></div>
<div class="bl-track"><i id="bl-bar"></i></div>
<div class="bl-wrap"><canvas id="blcv" width="${W}" height="${H}"></canvas></div>
<p id="bl-msg" class="muted bl-msg">الذهبية 30 نقطة · الساعة بتزوّد الوقت · القنبلة بتخصم وقت</p>`;
    const cv=$('#blcv'),g=cv.getContext('2d');
    const bgc=document.createElement('canvas');bgc.width=W;bgc.height=H;
    (()=>{const c=bgc.getContext('2d');
      const sky=c.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#2f7fd4');sky.addColorStop(.45,'#7cc0ef');sky.addColorStop(.8,'#bfe6f8');sky.addColorStop(1,'#e8f7ff');
      c.fillStyle=sky;c.fillRect(0,0,W,H);
      const sg=c.createRadialGradient(500,120,10,500,120,155);sg.addColorStop(0,'rgba(255,246,200,.95)');sg.addColorStop(.35,'rgba(255,235,150,.4)');sg.addColorStop(1,'rgba(255,235,150,0)');
      c.fillStyle=sg;c.beginPath();c.arc(500,120,155,0,7);c.fill();
      c.fillStyle='#fff8d6';c.beginPath();c.arc(500,120,46,0,7);c.fill();
      const cloud=(x,y,s,a)=>{c.save();c.globalAlpha=a;c.fillStyle='#fff';c.beginPath();c.arc(x,y,34*s,0,7);c.arc(x+40*s,y-14*s,44*s,0,7);c.arc(x+86*s,y,30*s,0,7);c.arc(x+42*s,y+16*s,34*s,0,7);c.fill();c.restore()};
      cloud(60,175,1,.85);cloud(340,300,1.15,.7);cloud(140,520,.85,.55);cloud(420,655,.95,.45);
      c.fillStyle='#69a94a';c.beginPath();c.moveTo(0,H);c.quadraticCurveTo(140,H-195,330,H-40);c.quadraticCurveTo(480,H-165,640,H-70);c.lineTo(640,H);c.closePath();c.fill();
      c.fillStyle='#548f3c';c.beginPath();c.moveTo(0,H);c.quadraticCurveTo(200,H-125,420,H-30);c.quadraticCurveTo(560,H-115,640,H-30);c.lineTo(640,H);c.closePath();c.fill();
      c.strokeStyle='#3f7a2c';c.lineWidth=3;for(let i=0;i<26;i++){const x=10+i*25,y=H-6-((i*37)%18);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+4,y-14,x+9,y-4);c.stroke()}
    })();
    const COL=['#ef5350','#42a5f5','#66bb6a','#ffca28','#ab47bc','#ff7043','#26a69a'];
    let bs=[],shards=[],rings=[],pops=[],score=0,left=T,over=false,tick=0,acc=0,frz=false,streak=0,maxStreak=0,popped=0,timer=null;
    const hud=()=>{const a=$('#bl-pts'),b=$('#bl-time'),c=$('#bl-str'),bar=$('#bl-bar');
      if(a)a.textContent=score;if(b)b.textContent=Math.max(0,left);if(c)c.textContent=streak;
      if(bar){bar.style.width=Math.max(0,Math.min(100,left/T*100))+'%';bar.className=left<=8?'low':''}};
    const mult=()=>Math.min(5,1+Math.floor(Math.max(0,streak-1)/4));
    const pick=()=>{const r=Math.random();return r<.15?'b':r<.25?'g':r<.31?'c':'n'};
    const spawn=(kind,x)=>{const k=kind||pick();
      const r=k==='g'?34:(k==='c'||k==='b')?40:44+Math.random()*14;
      const b={k,r,x:(x!=null?x:60+Math.random()*(W-120)),y:H+70+r,
        v:k==='g'?3.5+Math.random()*1.5:2.2+Math.random()*2.2+(T-left)*.035,
        col:k==='b'?'#2b2b33':k==='g'?'#ffd54a':k==='c'?'#26c6da':COL[Math.floor(Math.random()*COL.length)],ph:Math.random()*6.28};
      bs.push(b);return b};
    const hit=(x,y)=>{let bi=-1,bd=1e9;
      for(let i=0;i<bs.length;i++){const b=bs[i],d=Math.hypot(x-b.x,y-b.y);if(d<b.r*1.08&&d<bd){bd=d;bi=i}}
      if(bi<0)return false;pop(bi);return true};
    const pop=i=>{const b=bs[i];bs.splice(i,1);
      const cols=b.k==='b'?['#616161','#9e9e9e','#ffb300']:b.k==='g'?['#ffd54a','#fff59d','#ffb300']:b.k==='c'?['#26c6da','#b2ebf2','#ffffff']:[b.col,'#ffffff','rgba(255,255,255,.8)'];
      for(let k=0;k<16;k++){const a=Math.random()*6.283,s=2+Math.random()*6;
        shards.push({x:b.x,y:b.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-1.2,w:5+Math.random()*7,h:3+Math.random()*5,r:Math.random()*6,vr:(Math.random()-.5)*.5,c:cols[k%cols.length],l:34+Math.random()*14})}
      rings.push({x:b.x,y:b.y,r:b.r*.6,l:18,c:b.k==='b'?'#ff8a65':'#ffffff'});
      if(b.k==='b'){left=Math.max(0,left-3);streak=0;beep(120,.22,'square',.12);pops.push({x:b.x,y:b.y,t:'-3 ث',c:'#ff5252',l:34,sz:30})}
      else if(b.k==='c'){left=Math.min(60,left+2);beep(880,.12,'sine',.1);pops.push({x:b.x,y:b.y,t:'+2 ث',c:'#4dd0e1',l:34,sz:30})}
      else{streak++;if(streak>maxStreak)maxStreak=streak;const pts=(b.k==='g'?30:10)*mult();score+=pts;popped++;
        beep(600+Math.min(600,streak*40)+Math.random()*120,.07,'triangle',.09);
        pops.push({x:b.x,y:b.y,t:'+'+pts,c:b.k==='g'?'#ffe082':'#ffffff',l:32,sz:b.k==='g'?34:28})}
      hud();if(left<=0)end()};
    const end=()=>{if(over)return;over=true;if(timer){clearInterval(timer);timer=null}
      const b=Math.max(score,best0);store.set('balbest',b);
      const rec=score>best0&&score>0;
      if(rec){SFX.play('win');confetti()}
      const bestLine=rec?'<p class="muted">رقم قياسي جديد</p>':(b>0?'<p class="muted">أحسن نتيجة '+b+'</p>':'');
      el.insertAdjacentHTML('beforeend',`<div class="panel pop bl-end"><div class="big gold">نقاطك ${score}</div><p class="muted">فقّعت ${popped} بلونة · أطول سلسلة ${maxStreak}</p>${bestLine}<button class="btn" id="bl-again">العب تاني</button></div>`);
      const n=$('#bl-again');if(n)n.onclick=start;
};
    const pt=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
    let lastHit=0;
    const onTap=e=>{if(over)return;const now=Date.now();if(now-lastHit<250)return;lastHit=now;const p=pt(e);hit(p.x,p.y);if(e.cancelable)e.preventDefault()};
    listen(cv,'pointerdown',onTap);
    listen(cv,'click',onTap);
    timer=setInterval(()=>{if(over||frz)return;left=Math.max(0,left-1);hud();if(left<=0)end()},1000);
    onLeave(()=>{if(timer)clearInterval(timer)});
    const drawBalloon=b=>{
      const sway=Math.sin(tick*.03+b.ph)*3;
      g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=2.5;g.beginPath();
      const y0=b.y+b.r+6;g.moveTo(b.x,y0);
      g.quadraticCurveTo(b.x+10+sway,y0+22,b.x-6+sway*1.4,y0+44);g.stroke();
      if(b.k==='b'){
        g.fillStyle='#2b2b33';g.beginPath();g.arc(b.x,b.y,b.r*.92,0,7);g.fill();
        g.fillStyle='rgba(255,255,255,.2)';g.beginPath();g.ellipse(b.x-b.r*.32,b.y-b.r*.36,b.r*.18,b.r*.26,-.5,0,7);g.fill();
        g.fillStyle='#455a64';g.fillRect(b.x-7,b.y-b.r*.92-9,14,10);
        g.strokeStyle='#8d6e63';g.lineWidth=5;g.beginPath();g.moveTo(b.x+6,b.y-b.r*.92-6);g.quadraticCurveTo(b.x+24,b.y-b.r-14,b.x+32,b.y-b.r-6);g.stroke();
        const sp=tick%10<5;
        g.fillStyle=sp?'#fff59d':'#ff7043';g.beginPath();g.arc(b.x+34,b.y-b.r-8,7,0,7);g.fill();
        if(sp){g.fillStyle='rgba(255,183,77,.45)';g.beginPath();g.arc(b.x+34,b.y-b.r-8,13,0,7);g.fill()}
        return;
      }
      g.fillStyle=b.col;g.beginPath();g.moveTo(b.x-6,b.y+b.r*.94);g.lineTo(b.x+6,b.y+b.r*.94);g.lineTo(b.x,b.y+b.r+7);g.closePath();g.fill();
      const gr=g.createRadialGradient(b.x-b.r*.32,b.y-b.r*.38,3,b.x,b.y,b.r*1.2);
      gr.addColorStop(0,'#ffffff');gr.addColorStop(.32,b.col);gr.addColorStop(1,'rgba(0,0,0,.28)');
      g.fillStyle=gr;g.beginPath();g.ellipse(b.x,b.y,b.r*.86,b.r,0,0,7);g.fill();
      g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.ellipse(b.x-b.r*.3,b.y-b.r*.42,6,12,-.45,0,7);g.fill();
      if(b.k==='c'){
        g.fillStyle='rgba(255,255,255,.94)';g.beginPath();g.arc(b.x,b.y,b.r*.44,0,7);g.fill();
        g.strokeStyle='#00838f';g.lineWidth=3;g.beginPath();g.moveTo(b.x,b.y);g.lineTo(b.x,b.y-b.r*.3);g.moveTo(b.x,b.y);g.lineTo(b.x+b.r*.22,b.y+b.r*.12);g.stroke();
      }else if(b.k==='g'){
        g.fillStyle='#fff8e1';g.beginPath();
        for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?b.r*.2:b.r*.46;
          const px=b.x+Math.cos(a)*rr,py=b.y+Math.sin(a)*rr;if(i)g.lineTo(px,py);else g.moveTo(px,py)}
        g.closePath();g.fill();
      }
    };
    hud();
    stopPaint=every(16,()=>{
      if(my!==gen)return;
      tick++;
      if(!over&&!frz){
        acc++;
        const gap=Math.max(12,34-Math.floor((T-left)*.8));
        if(acc>=gap){acc=0;spawn()}
        bs.forEach(b=>{b.y-=b.v;b.x+=Math.sin(tick*.035+b.ph)*.8;if(b.x<40)b.x=40;if(b.x>W-40)b.x=W-40});
        bs=bs.filter(b=>b.y>-100);
      }
      shards.forEach(p=>{p.vy+=.28;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;p.l--});
      shards=shards.filter(p=>p.l>0&&p.y<H+40);
      rings.forEach(r=>{r.r+=5;r.l--});rings=rings.filter(r=>r.l>0);
      pops.forEach(p=>{p.y-=1.5;p.l--});pops=pops.filter(p=>p.l>0);
      g.clearRect(0,0,W,H);g.drawImage(bgc,0,0);
      rings.forEach(r=>{g.globalAlpha=Math.max(0,r.l/18);g.strokeStyle=r.c;g.lineWidth=5;g.beginPath();g.arc(r.x,r.y,r.r,0,7);g.stroke()});g.globalAlpha=1;
      bs.forEach(drawBalloon);
      shards.forEach(p=>{g.save();g.globalAlpha=Math.max(0,Math.min(1,p.l/28));g.translate(p.x,p.y);g.rotate(p.r);g.fillStyle=p.c;g.fillRect(-p.w/2,-p.h/2,p.w,p.h);g.restore()});g.globalAlpha=1;
      g.textAlign='center';g.direction='ltr';
      pops.forEach(p=>{g.globalAlpha=Math.max(0,p.l/32);g.font='bold '+p.sz+'px sans-serif';g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=5;g.strokeText(p.t,p.x,p.y);g.fillStyle=p.c;g.fillText(p.t,p.x,p.y)});g.globalAlpha=1;
    });
    window.__bl=()=>({score:()=>score,time:()=>left,over:()=>over,streak:()=>streak,mult:mult,popped:()=>popped,maxStreak:()=>maxStreak,
      best0:()=>best0,list:()=>bs.map(b=>({x:b.x,y:b.y,r:b.r,k:b.k})),tap:(x,y)=>hit(x,y),
      spawn:(k,x)=>spawn(k,x),setTime:n=>{left=n;hud()},freeze:v=>{frz=!!v},canvas:()=>cv,restart:()=>start(),
      hud:()=>({pts:$('#bl-pts').textContent,time:$('#bl-time').textContent,str:$('#bl-str').textContent}),
      barW:()=>{const b=$('#bl-bar');return b?Math.round(b.getBoundingClientRect().width):-1},
      trackW:()=>{const b=$('#bl-bar');return b&&b.parentElement?Math.round(b.parentElement.getBoundingClientRect().width):-1},
      msgRect:()=>{const m=$('#bl-msg');if(!m)return null;const r=m.getBoundingClientRect();return{top:Math.round(r.top),bottom:Math.round(r.bottom)}},
      canvasRect:()=>{const r=cv.getBoundingClientRect();return{left:r.left,top:r.top,width:r.width,height:r.height}}});
  };
  start();
});
