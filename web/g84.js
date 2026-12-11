/* ===== مدفعية ===== */
add('cannon','مدفعية','💥','ألعاب أركيد','اضرب مدفع البوت قبل ما يضربك مع الهوا والتل',el=>{
  const W=320,H=240;
  const start=()=>{let wins=store.get('canw',0),loss=store.get('canl',0);
    const run=()=>{const hill={x:150+Math.random()*20,h:40+Math.random()*60};const gy=x=>H-24-Math.max(0,hill.h*(1-Math.abs(x-hill.x)/40));const wind=Math.round((Math.random()*2-1)*10)/10;
      const me={x:30,hp:3},bot={x:290,hp:3};let turn=0,flying=false,over=false,ang=45,pow=60,msg='دورك';const err=Math.max(2,14-wins*2);
      el.innerHTML=`<div class="panel row" style="justify-content:space-around"><span>فوزك <b class="gold big">${wins}</b></span><span>خسارتك <b class="gold big">${loss}</b></span><span>الهوا <b class="gold big" dir="ltr">${wind>0?'→':wind<0?'←':'•'} ${Math.abs(wind)}</b></span></div><canvas id="cv" width="${W}" height="${H}" style="width:100%;max-width:320px;display:block;margin:0 auto;background:#0b1d3a;border-radius:14px;touch-action:none;box-shadow:0 8px 22px #00000066"></canvas>
      <div class="panel">الزاوية <b id="av" class="gold">${ang}</b>° <input type="range" id="ar" min="10" max="85" value="${ang}" style="width:100%"> القوة <b id="pv" class="gold">${pow}</b> <input type="range" id="pr" min="20" max="100" value="${pow}" style="width:100%"><button class="btn" id="fire" style="width:100%">🔥 اضرب</button></div><p class="muted" style="text-align:center" id="mg">${msg}</p>`;
      const cv=$('#cv'),g=cv.getContext('2d');let shot=null;
      let trail=[],booms=[],craters=[],shk=0,flash=0,recoil=[0,0],t=0;
      const stars=Array.from({length:46},()=>({x:Math.random()*W,y:Math.random()*H*.55,r:.6+Math.random()*1.1,p:Math.random()*6.28}));
      const ridge=(base,amp,ph,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=6)g.lineTo(x,base+Math.sin(x*.021+ph)*amp+Math.sin(x*.008+ph*2)*amp*.7);g.lineTo(W,H);g.closePath();g.fill()};
      const heart=(x,y,s,filled)=>{g.beginPath();g.moveTo(x,y+s*.35);g.bezierCurveTo(x-s,y-s*.3,x-s*.5,y-s,x,y-s*.45);g.bezierCurveTo(x+s*.5,y-s,x+s,y-s*.3,x,y+s*.35);g.closePath();g.fillStyle=filled?'#ef5350':'rgba(255,255,255,.14)';g.fill();g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1;g.stroke()};
      const cannon=(x,y,a,side,hp)=>{const r=side===0?-a*Math.PI/180:Math.PI+a*Math.PI/180;
        g.save();g.translate(x,y);
        g.fillStyle='rgba(0,0,0,.30)';g.beginPath();g.ellipse(0,1,17,5,0,0,6.283);g.fill();
        g.save();g.rotate(r);g.translate(side===0?-recoil[0]:recoil[1],0);
        const bg=g.createLinearGradient(0,-4,0,4);bg.addColorStop(0,'#90a4ae');bg.addColorStop(.5,'#455a64');bg.addColorStop(1,'#263238');
        g.fillStyle=bg;g.beginPath();if(g.roundRect)g.roundRect(side===0?-6:-26,-4.5,32,9,3);else g.rect(side===0?-6:-26,-4.5,32,9);g.fill();
        g.fillStyle='#37474f';g.beginPath();if(g.roundRect)g.roundRect(side===0?20:-26,-5.5,7,11,2);else g.rect(side===0?20:-26,-5.5,7,11);g.fill();
        g.restore();
        g.fillStyle='#546e7a';g.beginPath();g.moveTo(-11,0);g.lineTo(11,0);g.lineTo(8,-9);g.lineTo(-8,-9);g.closePath();g.fill();
        g.fillStyle='#37474f';g.beginPath();g.arc(0,2,7.5,0,6.283);g.fill();
        g.fillStyle='#78909c';g.beginPath();g.arc(0,2,4.4,0,6.283);g.fill();
        g.strokeStyle='#263238';g.lineWidth=1.2;for(let i=0;i<4;i++){const an=Math.PI/2*i+.4;g.beginPath();g.moveTo(Math.cos(an)*2,2+Math.sin(an)*2);g.lineTo(Math.cos(an)*7,2+Math.sin(an)*7);g.stroke()}
        for(let i=0;i<3;i++)heart(-17+i*17,-30,7,i<hp);
        g.restore()};
      const draw=()=>{t+=.03;
        const sky=g.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#0a1730');sky.addColorStop(.55,'#2a1c46');sky.addColorStop(1,'#4a2a3e');
        g.fillStyle=sky;g.fillRect(0,0,W,H);
        stars.forEach(s=>{g.globalAlpha=.35+.45*Math.sin(t*2+s.p);g.fillStyle='#fff';g.fillRect(s.x,s.y,s.r,s.r)});g.globalAlpha=1;
        const mg=g.createRadialGradient(258,36,4,258,36,30);mg.addColorStop(0,'rgba(255,245,200,.85)');mg.addColorStop(.35,'rgba(255,245,200,.18)');mg.addColorStop(1,'rgba(255,245,200,0)');g.fillStyle=mg;g.beginPath();g.arc(258,36,30,0,6.283);g.fill();
        g.fillStyle='#fdf6d8';g.beginPath();g.arc(258,36,13,0,6.283);g.fill();
        g.fillStyle='rgba(200,190,150,.55)';g.beginPath();g.arc(253,32,3,0,6.283);g.fill();g.beginPath();g.arc(262,41,2.2,0,6.283);g.fill();
        ridge(H*.62,16,1.2,'#1b2440');ridge(H*.72,12,2.6,'#16203a');
        g.save();if(shk>.4)g.translate((Math.random()-.5)*shk,(Math.random()-.5)*shk);
        g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=3)g.lineTo(x,gy(x));g.lineTo(W,H);g.closePath();
        const dg=g.createLinearGradient(0,H*.5,0,H);dg.addColorStop(0,'#4e6b2f');dg.addColorStop(.18,'#3c5326');dg.addColorStop(.6,'#33281a');dg.addColorStop(1,'#241a10');g.fillStyle=dg;g.fill();
        g.strokeStyle='#6ea33c';g.lineWidth=3.2;g.beginPath();for(let x=0;x<=W;x+=3){const y=gy(x);x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
        g.strokeStyle='rgba(150,220,90,.45)';g.lineWidth=1;g.beginPath();for(let x=0;x<=W;x+=3){const y=gy(x)-2.4;x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
        craters.forEach(c=>{g.fillStyle='rgba(20,14,8,.55)';g.beginPath();g.ellipse(c.x,c.y,9,3.4,0,0,6.283);g.fill()});
        const flag=(x,y,dir)=>{g.strokeStyle='#90a4ae';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-26);g.stroke();const wv=Math.sin(t*6)*2;const len=6+Math.abs(wind)*5;
          g.fillStyle='#ffb300';g.beginPath();g.moveTo(x,y-26);g.lineTo(x+dir*len,y-23+wv);g.lineTo(x,y-17);g.closePath();g.fill()};
        flag(14,gy(14),wind>=0?1:-1);flag(W-14,gy(W-14),wind>=0?1:-1);
        cannon(me.x,gy(me.x),ang,0,me.hp);cannon(bot.x,gy(bot.x),ang,1,bot.hp);
        if(!flying&&!over&&turn===0){const r=ang*Math.PI/180;let x=me.x+Math.cos(r)*24,y=gy(me.x)-14-Math.sin(r)*24,vx=Math.cos(r)*pow/18,vy=-Math.sin(r)*pow/18;
          for(let i=0;i<90;i++){vx+=wind*.004;vy+=.09;x+=vx;y+=vy;if(i%3===0){g.globalAlpha=.5-i*.004;g.fillStyle='#fff59d';g.beginPath();g.arc(x,y,2.1,0,6.283);g.fill()}if(y>=gy(x)||x>W)break}g.globalAlpha=1}
        if(shot){trail.forEach((p,i)=>{g.globalAlpha=(i/trail.length)*.45;g.fillStyle='#cfd8dc';g.beginPath();g.arc(p.x,p.y,2.4,0,6.283);g.fill()});g.globalAlpha=1;
          g.shadowColor='#ffd54a';g.shadowBlur=12;g.fillStyle='#ffe082';g.beginPath();g.arc(shot.x,shot.y,3.4,0,6.283);g.fill();g.shadowBlur=0;
          g.fillStyle='#fff';g.beginPath();g.arc(shot.x-1,shot.y-1,1.3,0,6.283);g.fill()}
        booms.forEach(b=>{const k=b.l/b.l0;g.globalAlpha=k;
          const fg=g.createRadialGradient(b.x,b.y,1,b.x,b.y,20*(1-k)+6);fg.addColorStop(0,'#fff8e1');fg.addColorStop(.4,'#ffb300');fg.addColorStop(.75,'#e64a19');fg.addColorStop(1,'rgba(120,40,0,0)');
          g.fillStyle=fg;g.beginPath();g.arc(b.x,b.y,20*(1-k)+6,0,6.283);g.fill();
          b.deb.forEach(d=>{g.fillStyle=d.c;g.fillRect(d.x,d.y,2.4,2.4)});g.globalAlpha=1});
        if(flash>0){g.fillStyle=`rgba(255,220,140,${flash/26})`;g.fillRect(0,0,W,H)}
        g.restore()};
      const boom=(x,y)=>{const deb=[];for(let i=0;i<20;i++){const a=Math.random()*6.283,v=1+Math.random()*3.4;deb.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1,c:['#ffd54a','#ff7043','#e53935','#ffffff'][i%4]})}
        booms.push({x,y,l:26,l0:26,deb});shk=12;flash=9;craters.push({x,y:gy(x)});beep(160,.22)};
      const launch=(who,a,p)=>{const dir=who===0?1:-1,r=a*Math.PI/180,x0=who===0?me.x:bot.x;shot={who,x:x0,y:gy(x0)-14,vx:dir*Math.cos(r)*p/18,vy:-Math.sin(r)*p/18};trail=[];flying=true;recoil[who]=6;flash=4;beep(220,.12)};
      const sim=(a,p,who)=>{const dir=who===0?1:-1,r=a*Math.PI/180;const x0=who===0?me.x:bot.x;let x=x0,y=gy(x0)-14,vx=dir*Math.cos(r)*p/18,vy=-Math.sin(r)*p/18;for(let i=0;i<600;i++){vx+=wind*.004;vy+=.09;x+=vx;y+=vy;if(y>=gy(x)||x<0||x>W)return x}return x};
      const hit=(who,x,y)=>{const t2=who===0?bot:me;return Math.abs(x-t2.x)<14&&Math.abs(y-(gy(t2.x)-10))<16};
      const finish=(res)=>{over=true;if(res===1){wins++;store.set('canw',wins);beep(900,.3)}else{loss++;store.set('canl',loss);beep(130,.4)}$('#mg').innerHTML=`<span class="big ${res===1?'good':'bad'}">${res===1?'كسبت! 🎉':'خسرت 😅'}</span>`;el.insertAdjacentHTML('beforeend','<button class="btn" id="nw">جولة جديدة</button>');$('#nw').onclick=run};
      const botTurn=()=>{let best=null,bd=1e9;for(let a=20;a<=80;a+=2)for(let p=30;p<=100;p+=2){const x=sim(a,p,1),d=Math.abs(x-me.x);if(d<bd){bd=d;best=[a,p]}}
        $('#mg').textContent='البوت بيصوّب...';later(900,()=>launch(1,best[0]+(Math.random()*2-1)*err/2,best[1]+(Math.random()*2-1)*err*1.2))};
      const stop=every(16,()=>{t+=.016;
        if(recoil[0]>0)recoil[0]*=.85;if(recoil[1]>0)recoil[1]*=.85;if(shk>.4)shk*=.9;if(flash>0)flash--;
        booms.forEach(b=>{b.l--;b.deb.forEach(d=>{d.x+=d.vx;d.y+=d.vy;d.vy+=.16;d.vx*=.99})});booms=booms.filter(b=>b.l>0);
        if(!flying||over){draw();return}const s=shot;s.vx+=wind*.004;s.vy+=.09;s.x+=s.vx;s.y+=s.vy;
        trail.push({x:s.x,y:s.y});if(trail.length>14)trail.shift();
        if(hit(s.who,s.x,s.y)){const t2=s.who===0?bot:me;t2.hp--;boom(s.x,s.y);flying=false;shot=null;draw();if(t2.hp<=0){stop();return finish(s.who===0?1:2)}$('#mg').textContent=s.who===0?'صبته! 🎯':'اتصبت!';turn=1-s.who;if(turn===1)botTurn();else $('#mg').textContent+=' دورك';return}
        if(s.y>=gy(s.x)||s.x<-10||s.x>W+10){boom(Math.max(4,Math.min(W-4,s.x)),gy(Math.max(4,Math.min(W-4,s.x))));flying=false;shot=null;$('#mg').textContent=s.who===0?'ماجتش، دور البوت':'البوت فوّت، دورك';turn=1-s.who;draw();if(turn===1)botTurn()}else draw()});
      $('#ar').oninput=e=>{ang=+e.target.value;$('#av').textContent=ang};$('#pr').oninput=e=>{pow=+e.target.value;$('#pv').textContent=pow};
      $('#fire').onclick=()=>{if(turn!==0||flying||over)return;launch(0,ang,pow)};
      window.__cn=()=>({me,bot,wind,sim,fire:(a,p)=>{ang=a;pow=p;$('#fire').click()},state:()=>({turn,flying,over,mh:me.hp,bh:bot.hp})});draw()};
    run()};
  start();
});
