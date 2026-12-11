/* ===== هوكي الهوا ===== */
add('airhockey','هوكي الهوا','🏒','ألعاب أركيد','سجّل في مرمى البوت، أول واحد لـ 5',el=>{
  const W=640,H=720,GW=200,MR=46,PR=26,MAXV=26,GOAL=5;
  let gen=0,stopPaint=null;
  const start=()=>{
    const my=++gen;
    if(stopPaint){stopPaint();stopPaint=null}
    const lv=store.get('ahlv','mid')||'mid';
    const wins0=store.get('ahw_'+lv,0)||0;
    el.innerHTML=`<style>
.ah-tabs{display:flex;gap:6px;justify-content:center;margin-bottom:6px}
.ah-tabs .tab{flex:1 1 0;white-space:nowrap;font-size:12px;padding:6px 4px}
.ah-board{display:flex;justify-content:space-around;align-items:center;padding:5px 6px;margin-bottom:6px}
.ah-b{font-size:12px;color:#cfc6ff;white-space:nowrap}
.ah-b b{font-size:20px;line-height:1.2;display:block;text-align:center}
.ah-wrap{position:relative;width:100%;max-width:360px;margin:0 auto;aspect-ratio:640/720}
.ah-wrap>canvas{position:absolute;inset:0;width:100%;height:100%;border-radius:14px;box-shadow:0 10px 26px #00000066;touch-action:none;display:block}
.ah-msg{text-align:center;min-height:18px;margin:6px 0 0;font-size:12px;line-height:1.4}
.ah-win{margin-top:8px}
</style>
<div class="ah-tabs">${[['easy','سهل'],['mid','عادي'],['hard','صعب']].map(a=>`<button class="tab ${lv===a[0]?'on':''}" data-lv="${a[0]}">${a[1]}</button>`).join('')}</div>
<div class="panel row ah-board"><span class="ah-b">إنت<b class="gold" id="ah-a">0</b></span><span class="ah-b">انتصاراتك<b class="gold" id="ah-w">${wins0}</b></span><span class="ah-b">البوت<b class="gold" id="ah-b">0</b></span></div>
<div class="ah-wrap"><canvas id="ahcv" width="${W}" height="${H}"></canvas></div>
<p id="ah-msg" class="muted ah-msg">اسحب صباعك في نصك أنت · أول واحد يجيب 5 أهداف يكسب</p>`;
    $$('[data-lv]',el).forEach(b=>b.onclick=()=>{store.set('ahlv',b.dataset.lv);start()});
    const cv=$('#ahcv'),g=cv.getContext('2d');
    const bgc=document.createElement('canvas');bgc.width=W;bgc.height=H;
    (()=>{const c=bgc.getContext('2d');
      c.fillStyle='#081c30';c.fillRect(0,0,W,H);
      const r=38,ice=c.createRadialGradient(W/2,H/2,40,W/2,H/2,W*.8);
      ice.addColorStop(0,'#1f5580');ice.addColorStop(.6,'#153c5b');ice.addColorStop(1,'#0b2740');
      c.fillStyle=ice;c.beginPath();
      c.moveTo(r,0);c.lineTo(W-r,0);c.quadraticCurveTo(W,0,W,r);c.lineTo(W,H-r);c.quadraticCurveTo(W,H,W-r,H);
      c.lineTo(r,H);c.quadraticCurveTo(0,H,0,H-r);c.lineTo(0,r);c.quadraticCurveTo(0,0,r,0);c.closePath();c.fill();
      c.strokeStyle='rgba(255,255,255,.16)';c.lineWidth=4;
      c.beginPath();c.moveTo(0,H/2);c.lineTo(W,H/2);c.stroke();
      c.beginPath();c.arc(W/2,H/2,78,0,7);c.stroke();
      c.fillStyle='rgba(255,255,255,.22)';c.beginPath();c.arc(W/2,H/2,9,0,7);c.fill();
      c.strokeStyle='rgba(255,82,82,.45)';c.beginPath();c.arc(W/2,0,112,0,Math.PI);c.stroke();
      c.strokeStyle='rgba(66,165,245,.45)';c.beginPath();c.arc(W/2,H,112,Math.PI,0);c.stroke();
      c.fillStyle='rgba(255,82,82,.9)';c.fillRect((W-GW)/2,0,GW,9);
      c.fillStyle='rgba(66,165,245,.9)';c.fillRect((W-GW)/2,H-9,GW,9);
      c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=6;
      c.beginPath();c.moveTo(r,3);c.lineTo(W-r,3);c.quadraticCurveTo(W-3,3,W-3,r);c.lineTo(W-3,H-r);
      c.quadraticCurveTo(W-3,H-3,W-r,H-3);c.lineTo(r,H-3);c.quadraticCurveTo(3,H-3,3,H-r);c.lineTo(3,r);
      c.quadraticCurveTo(3,3,r,3);c.closePath();c.stroke();
    })();
    const DIFF={easy:{sp:4.4,err:70,lag:.5},mid:{sp:6.6,err:34,lag:.62},hard:{sp:9.4,err:12,lag:.8}};
    const d=DIFF[lv]||DIFF.mid;
    let me={x:W/2,y:H-MR-50},bot={x:W/2,y:MR+50},pk={x:W/2,y:H/2,vx:0,vy:0};
    let pm={x:me.x,y:me.y},sa=0,sb=0,over=false,pause=45,tick=0,frz=false,flash=null,shake=0;
    const trail=[];
    let rings=[];
    const hudS=()=>{const a=$('#ah-a'),b=$('#ah-b');if(a)a.textContent=sa;if(b)b.textContent=sb};
    const clampMe=()=>{me.x=Math.max(MR,Math.min(W-MR,me.x));me.y=Math.max(H/2+MR*.35,Math.min(H-MR,me.y))};
    const clampBot=()=>{bot.x=Math.max(MR,Math.min(W-MR,bot.x));bot.y=Math.max(MR,Math.min(H/2-MR*.35,bot.y))};
    const ring=(x,y,c)=>{rings.push({x:x,y:y,r:PR,l:14,c:c||'rgba(255,255,255,.8)'})};
    const collide=(m,mvx,mvy)=>{
      const dx=pk.x-m.x,dy=pk.y-m.y,dd=Math.hypot(dx,dy),min=MR+PR;
      if(dd>=min||dd===0)return;
      const nx=dx/dd,ny=dy/dd;
      pk.x=m.x+nx*min;pk.y=m.y+ny*min;
      const rv=(pk.vx-mvx)*nx+(pk.vy-mvy)*ny;
      if(rv<0){
        pk.vx-=2*rv*nx;pk.vy-=2*rv*ny;
        pk.vx+=mvx*.85;pk.vy+=mvy*.85;
        let sp=Math.hypot(pk.vx,pk.vy);
        if(sp<3.4){pk.vx+=nx*3.4;pk.vy+=ny*3.4;sp=Math.hypot(pk.vx,pk.vy)}
        if(sp>MAXV){pk.vx*=MAXV/sp;pk.vy*=MAXV/sp;sp=MAXV}
        ring(pk.x,pk.y,'rgba(255,255,255,.85)');
        beep(300+Math.min(520,sp*15),.05,'triangle',.08);
      }
    };
    const goal=w=>{
      if(over)return;
      if(w==='me'){sa++;flash={t:22,c:'#ffd54a',txt:'هدف!',y:H*.32};beep(660,.1);later(110,()=>beep(880,.16))}
      else{sb++;flash={t:22,c:'#ff8a65',txt:'على مرماك',y:H*.68};beep(240,.2,'sawtooth',.1)}
      hudS();shake=10;
      pk={x:W/2,y:H/2,vx:0,vy:0};trail.length=0;pause=50;
      if(sa>=GOAL||sb>=GOAL)end();
    };
    const walls=()=>{
      const inGoal=pk.x>(W-GW)/2&&pk.x<(W+GW)/2;
      if(pk.x<PR){pk.x=PR;pk.vx=Math.abs(pk.vx);ring(pk.x,pk.y)}
      if(pk.x>W-PR){pk.x=W-PR;pk.vx=-Math.abs(pk.vx);ring(pk.x,pk.y)}
      if(pk.y<PR){
        if(!inGoal){pk.y=PR;pk.vy=Math.abs(pk.vy);ring(pk.x,pk.y)}
        else if(pk.y<-PR*1.3)goal('me');
      }
      if(pk.y>H-PR){
        if(!inGoal){pk.y=H-PR;pk.vy=-Math.abs(pk.vy);ring(pk.x,pk.y)}
        else if(pk.y>H+PR*1.3)goal('bot');
      }
    };
    const end=()=>{
      if(over)return;over=true;
      const won=sa>sb;
      if(won)store.set('ahw_'+lv,(store.get('ahw_'+lv,0)||0)+1);
      const wv=store.get('ahw_'+lv,0)||0;
      const w2=$('#ah-w');if(w2)w2.textContent=wv;
      if(won){SFX.play('win');confetti()}
      el.insertAdjacentHTML('beforeend',`<div class="panel pop ah-win"><div class="big ${won?'good':'bad'}">${won?'كسبت '+sa+' - '+sb:'البوت كسب '+sb+' - '+sa}</div><p class="muted">انتصاراتك في المستوى ده: ${wv}</p><button class="btn" id="ah-again">العب تاني</button></div>`);
      const n=$('#ah-again');if(n)n.onclick=start;
    };
    const pt=e=>{const r=cv.getBoundingClientRect(),t=(e.touches&&e.touches[0])||e;
      return{x:(t.clientX-r.left)*W/r.width,y:(t.clientY-r.top)*H/r.height}};
    const mv=e=>{if(over)return;const p=pt(e);pm={x:p.x,y:p.y};if(e.cancelable)e.preventDefault()};
    listen(cv,'pointermove',mv);
    listen(cv,'pointerdown',mv);
    listen(cv,'touchmove',mv,{passive:false});
    listen(cv,'touchstart',mv,{passive:false});
    const drawMallet=(m,c1,c2)=>{
      const gr=g.createRadialGradient(m.x-MR*.32,m.y-MR*.32,5,m.x,m.y,MR);
      gr.addColorStop(0,c1);gr.addColorStop(.72,c2);gr.addColorStop(1,'rgba(0,0,0,.6)');
      g.fillStyle=gr;g.beginPath();g.arc(m.x,m.y,MR,0,7);g.fill();
      g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=3;g.beginPath();g.arc(m.x,m.y,MR-5,0,7);g.stroke();
      g.fillStyle='rgba(255,255,255,.3)';g.beginPath();g.arc(m.x,m.y,MR*.32,0,7);g.fill();
    };
    stopPaint=every(16,()=>{
      if(my!==gen)return;
      tick++;
      if(!over&&!frz){
        const ox=me.x,oy=me.y;
        me.x+=(pm.x-me.x)*.42;me.y+=(pm.y-me.y)*.42;clampMe();
        const mvx=me.x-ox,mvy=me.y-oy;
        let tx=W/2,ty=H*.16;
        if(pk.y<H*.52||pk.vy<-1){tx=pk.x+Math.sin(tick*.09)*d.err*.35;ty=Math.max(MR,Math.min(H*.42,pk.y-MR*.7))}
        const bx0=bot.x,by0=bot.y,ddx=tx-bot.x,ddy=ty-bot.y,dd=Math.hypot(ddx,ddy);
        if(dd>1){const stp=Math.min(dd,d.sp*d.lag);bot.x+=ddx/dd*stp;bot.y+=ddy/dd*stp}
        clampBot();
        const bvx=bot.x-bx0,bvy=bot.y-by0;
        if(pause>0)pause--;
        else{
          for(let s=0;s<2;s++){
            pk.x+=pk.vx*.5;pk.y+=pk.vy*.5;
            collide(me,mvx*.5,mvy*.5);collide(bot,bvx*.5,bvy*.5);
            walls();
          }
          pk.vx*=.9992;pk.vy*=.9992;
          const spG=Math.hypot(pk.vx,pk.vy);
          if(spG>MAXV){pk.vx*=MAXV/spG;pk.vy*=MAXV/spG}
          const sp0=Math.hypot(pk.vx,pk.vy);
          if(sp0<.18){pk.vx=0;pk.vy=0}
        }
      }
      if(shake>0)shake-=.7;
      if(trail.length>9)trail.shift();
      if(Math.hypot(pk.vx,pk.vy)>6){
        const lt=trail[trail.length-1];
        if(!lt||Math.hypot(pk.x-lt.x,pk.y-lt.y)>17)trail.push({x:pk.x,y:pk.y});
      }
      rings.forEach(r=>{r.r+=4;r.l--});rings=rings.filter(r=>r.l>0);
      g.setTransform(1,0,0,1,0,0);
      g.clearRect(0,0,W,H);
      if(shake>0)g.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);
      g.drawImage(bgc,0,0);
      trail.forEach((t,i)=>{g.globalAlpha=(i+1)/trail.length*.22;g.fillStyle='#ffffff';
        g.beginPath();g.arc(t.x,t.y,PR*(.4+.5*i/trail.length),0,7);g.fill()});
      g.globalAlpha=1;
      rings.forEach(r=>{g.globalAlpha=Math.max(0,r.l/14);g.strokeStyle=r.c;g.lineWidth=3;
        g.beginPath();g.arc(r.x,r.y,r.r,0,7);g.stroke()});
      g.globalAlpha=1;
      drawMallet(bot,'#bbdefb','#1e88e5');
      drawMallet(me,'#ffe082','#ffb300');
      const sp2=Math.hypot(pk.vx,pk.vy);
      if(sp2>10){g.strokeStyle='rgba(255,213,74,'+Math.min(.55,(sp2-10)/26)+')';g.lineWidth=4;
        g.beginPath();g.arc(pk.x,pk.y,PR+6,0,7);g.stroke()}
      g.fillStyle='#1b2027';g.beginPath();g.arc(pk.x,pk.y,PR,0,7);g.fill();
      g.fillStyle='#eef3f8';g.beginPath();g.arc(pk.x,pk.y,PR*.86,0,7);g.fill();
      g.fillStyle='#c5ced8';g.beginPath();g.arc(pk.x,pk.y,PR*.5,0,7);g.fill();
      g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.arc(pk.x-PR*.3,pk.y-PR*.3,PR*.2,0,7);g.fill();
      if(flash){
        flash.t--;
        const al=Math.max(0,flash.t/22);
        g.globalAlpha=al*.32;g.fillStyle=flash.c;g.fillRect(0,0,W,H);
        g.globalAlpha=al;g.font='bold 46px sans-serif';g.textAlign='center';g.direction='rtl';
        g.fillStyle='#081c30';g.fillText(flash.txt,W/2,flash.y);
        g.fillStyle='#ffffff';g.fillText(flash.txt,W/2-2,flash.y-2);
        g.globalAlpha=1;
        if(flash.t<=0)flash=null;
      }
      if(pause>0&&!over&&!frz){
        g.globalAlpha=.85;g.font='bold 26px sans-serif';g.textAlign='center';g.direction='rtl';
        g.fillStyle='#ffd54a';g.fillText('استعد',W/2,H*.58);g.globalAlpha=1;
      }
    });
    window.__ah2=()=>({lv:lv,GOAL:GOAL,W:W,H:H,MR:MR,PR:PR,MAXV:MAXV,
      score:()=>({me:sa,bot:sb}),over:()=>over,pause:()=>pause,
      pk:()=>({x:pk.x,y:pk.y,vx:pk.vx,vy:pk.vy,speed:Math.hypot(pk.vx,pk.vy)}),
      me:()=>({x:me.x,y:me.y}),bot:()=>({x:bot.x,y:bot.y}),
      drag:(x,y)=>{pm={x:x,y:y}},setPuck:(x,y,vx,vy)=>{pk={x:x,y:y,vx:vx,vy:vy};pause=0;trail.length=0},
      freeze:v=>{frz=!!v},canvas:()=>cv,restart:()=>start(),wins:()=>store.get('ahw_'+lv,0)||0,
      hud:()=>({a:$('#ah-a').textContent,b:$('#ah-b').textContent,w:$('#ah-w').textContent}),
      tabs:()=>$$('[data-lv]',el).map(b=>b.dataset.lv+(b.className.indexOf('on')>=0?'*':'')),
      canvasRect:()=>{const r=cv.getBoundingClientRect();return{left:r.left,top:r.top,width:r.width,height:r.height}},
      msgRect:()=>{const m=$('#ah-msg');if(!m)return null;const r=m.getBoundingClientRect();return{top:Math.round(r.top),bottom:Math.round(r.bottom)}}});
  };
  start();
});
