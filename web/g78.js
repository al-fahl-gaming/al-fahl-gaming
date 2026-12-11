/* ===== هبوط على القمر ===== */
add('lander','هبوط على القمر','🚀','ألعاب أركيد','انزل بالمركبة بهدوء على المنصة',el=>{
  const W=300,H=400;
  const start=()=>{let lvl=store.get('landlvl',1);let score=0;const go=()=>run();
    const run=()=>{el.innerHTML=`<div class="panel row" style="justify-content:space-around"><span>مرحلة <b class="gold big">${lvl}</b></span><span>وقود <b class="gold big" id="lf">100</b></span><span>سرعة <b class="gold big" id="lv">0</b></span></div><canvas id="cv" width="${W}" height="${H}" style="width:100%;max-width:300px;display:block;margin:0 auto;background:#050014;border-radius:16px;touch-action:none;box-shadow:0 8px 22px #00000066"></canvas><div class="row" dir="ltr" style="justify-content:center;gap:8px;margin-top:6px"><button class="btn alt" id="tl" style="width:28%">◀</button><button class="btn" id="tu" style="width:36%">🔥 دفع</button><button class="btn alt" id="tr" style="width:28%">▶</button></div><p class="muted" style="text-align:center">انزل على المنصة الخضرا بسرعة بطيئة (أقل من ٢.٥). الأسهم في الكيبورد شغالة برضو.</p>`;
      const cv=$('#cv'),g=cv.getContext('2d');const padW=Math.max(46,90-lvl*8);const padX=30+Math.random()*(W-60-padW);
      const ter=[];for(let x=0;x<=W;x+=10){ter.push(H-30-Math.sin(x*.05+lvl)*14-Math.random()*10)}for(let x=0;x<=W;x+=10){if(x>=padX&&x<=padX+padW)ter[x/10]=H-40}
      const gy=H-40;let x=40+Math.random()*(W-80),y=30,vx=(Math.random()-.5)*lvl*.6,vy=0,fuel=100,done=false,key={l:0,r:0,u:0};const grav=.022+lvl*.002;
      const hold=(id,k)=>{const b=$(id);listen(b,'pointerdown',e=>{e.preventDefault();key[k]=1});listen(b,'pointerup',()=>key[k]=0);listen(b,'pointerleave',()=>key[k]=0)};hold('#tl','l');hold('#tr','r');hold('#tu','u');
      listen(document,'keydown',e=>{if(e.key==='ArrowLeft')key.l=1;if(e.key==='ArrowRight')key.r=1;if(e.key==='ArrowUp'||e.key===' ')key.u=1});listen(document,'keyup',e=>{if(e.key==='ArrowLeft')key.l=0;if(e.key==='ArrowRight')key.r=0;if(e.key==='ArrowUp'||e.key===' ')key.u=0});
      const stars=Array.from({length:52},()=>({x:Math.random()*W,y:Math.random()*H*.85,r:.5+Math.random()*1.2,p:Math.random()*6.28}));
      const craters=Array.from({length:9},()=>({x:Math.random()*W,y:H-24-Math.random()*22,r:4+Math.random()*9}));
      let flame=[],dust=[],shk=0,flash=0,t=0,winFx=0;
      const end=(win,msg)=>{done=true;beep(win?900:150,.4);if(win){score+=Math.round(fuel)+lvl*50;lvl++;store.set('landlvl',lvl);winFx=16;for(let i=0;i<26;i++){const a=Math.random()*6.283,v=.6+Math.random()*2.6;dust.push({x,y:y+12,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.5,l:26,c:'#cfd8dc'})}}else{shk=14;flash=8;for(let i=0;i<34;i++){const a=Math.random()*6.283,v=1+Math.random()*3.6;dust.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1,l:30,c:['#ffd54a','#ff7043','#ffffff'][i%3]})}lvl=Math.max(1,lvl)}
        el.insertAdjacentHTML('beforeend',`<div class="panel pop"><div class="big ${win?'good':'bad'}">${msg}</div></div><button class="btn" id="nx">${win?'المرحلة الجاية':'حاول تاني'}</button>`);$('#nx').onclick=run};
      window.__ln=()=>({pos:()=>({x,y,vx,vy,fuel}),done:()=>done,key,padX,padW,lvl:()=>lvl,ter});
      const draw=()=>{t+=.03;
        const sp=g.createLinearGradient(0,0,0,H);sp.addColorStop(0,'#03000f');sp.addColorStop(.55,'#0b0730');sp.addColorStop(1,'#120a2a');g.fillStyle=sp;g.fillRect(0,0,W,H);
        stars.forEach(s=>{g.globalAlpha=.35+.5*Math.sin(t*1.6+s.p);g.fillStyle='#fff';g.fillRect(s.x,s.y,s.r,s.r)});g.globalAlpha=1;
        /* earth */
        const eg=g.createRadialGradient(232,54,6,232,54,40);eg.addColorStop(0,'rgba(80,160,255,.55)');eg.addColorStop(1,'rgba(80,160,255,0)');g.fillStyle=eg;g.beginPath();g.arc(232,54,40,0,6.283);g.fill();
        const eb=g.createRadialGradient(226,46,4,232,54,20);eb.addColorStop(0,'#64b5f6');eb.addColorStop(.65,'#1e88e5');eb.addColorStop(1,'#0d47a1');g.fillStyle=eb;g.beginPath();g.arc(232,54,19,0,6.283);g.fill();
        g.fillStyle='rgba(102,187,106,.75)';g.beginPath();g.ellipse(228,50,7,4,-.5,0,6.283);g.fill();g.beginPath();g.ellipse(238,60,5,3,.4,0,6.283);g.fill();
        g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(226,48,9,3,-.6,0,6.283);g.fill();
        g.save();if(shk>.4)g.translate((Math.random()-.5)*shk,(Math.random()-.5)*shk);
        /* terrain */
        g.beginPath();g.moveTo(0,H);for(let i=0;i<ter.length;i++)g.lineTo(i*10,ter[i]);g.lineTo(W,H);g.closePath();
        const tg=g.createLinearGradient(0,H-60,0,H);tg.addColorStop(0,'#b0b7c3');tg.addColorStop(.35,'#8e97a6');tg.addColorStop(1,'#4a5160');g.fillStyle=tg;g.fill();
        g.strokeStyle='#e8eef5';g.lineWidth=1.6;g.beginPath();for(let i=0;i<ter.length;i++){const yy=ter[i];i?g.lineTo(i*10,yy):g.moveTo(i*10,yy)}g.stroke();
        craters.forEach(c=>{g.fillStyle='rgba(60,66,80,.45)';g.beginPath();g.ellipse(c.x,c.y,c.r,c.r*.55,0,0,6.283);g.fill();g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=1;g.beginPath();g.ellipse(c.x,c.y-1,c.r,c.r*.55,0,Math.PI,6.283);g.stroke()});
        /* pad */
        g.fillStyle='#1b5e20';g.fillRect(padX,gy,padW,4);
        const pg=g.createLinearGradient(padX,gy-14,padX,gy);pg.addColorStop(0,'rgba(102,187,106,0)');pg.addColorStop(1,'rgba(102,187,106,.35)');g.fillStyle=pg;g.fillRect(padX,gy-14,padW,14);
        g.fillStyle='#66bb6a';g.fillRect(padX,gy-2,padW,2);
        for(let i=0;i<2;i++){const lx=padX+4+i*(padW-8);const on=Math.sin(t*5+i*3)>0;g.fillStyle=on?'#a5d6a7':'#2e7d32';g.beginPath();g.arc(lx,gy-5,2.2,0,6.283);g.fill()}
        /* dust */
        dust.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.l--;g.globalAlpha=Math.max(0,p.l/22);g.fillStyle=p.c;g.fillRect(p.x,p.y,2.4,2.4)});g.globalAlpha=1;dust=dust.filter(p=>p.l>0);
        /* lander */
        const pushing=key.u&&fuel>0&&!done;
        g.save();g.translate(x,y);
        if(pushing){for(let i=0;i<2;i++)flame.push({x:x+(Math.random()-.5)*5,y:y+9,vx:(Math.random()-.5)*.6,vy:1.6+Math.random()*1.6,l:14})}
        if(key.l&&fuel>0&&!done)flame.push({x:x+7,y:y-2,vx:1.2,vy:.3,l:8});if(key.r&&fuel>0&&!done)flame.push({x:x-7,y:y-2,vx:-1.2,vy:.3,l:8});
        g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(0,13,11,3,0,0,6.283);g.fill();
        g.strokeStyle='#9aa4b2';g.lineWidth=2;g.beginPath();g.moveTo(-8,4);g.lineTo(-11,12);g.moveTo(8,4);g.lineTo(11,12);g.moveTo(-4,5);g.lineTo(-4,12);g.moveTo(4,5);g.lineTo(4,12);g.stroke();
        g.fillStyle='#546e7a';g.beginPath();g.ellipse(-11,12,3.4,1.4,0,0,6.283);g.fill();g.beginPath();g.ellipse(11,12,3.4,1.4,0,0,6.283);g.fill();
        const body=g.createLinearGradient(-9,-11,9,6);body.addColorStop(0,'#eceff1');body.addColorStop(.5,'#cfd8dc');body.addColorStop(1,'#90a4ae');g.fillStyle=body;
        g.beginPath();g.moveTo(-7,-10);g.lineTo(7,-10);g.lineTo(9,-4);g.lineTo(9,4);g.lineTo(-9,4);g.lineTo(-9,-4);g.closePath();g.fill();
        g.strokeStyle='rgba(38,50,56,.55)';g.lineWidth=1;g.stroke();
        g.fillStyle='#ffca28';g.fillRect(-9,-1,18,2);
        g.fillStyle='#4fc3f7';g.beginPath();g.arc(0,-5,3.2,0,6.283);g.fill();
        g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.arc(-1,-6,1.2,0,6.283);g.fill();
        g.fillStyle='#37474f';g.fillRect(-4,4,8,3);
        g.restore();
        flame.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.l--;g.globalAlpha=Math.max(0,p.l/14);g.fillStyle=p.l>8?'#fff59d':'#ff8a65';g.beginPath();g.arc(p.x,p.y,2.6*p.l/14+1,0,6.283);g.fill()});g.globalAlpha=1;flame=flame.filter(p=>p.l>0);
        /* hud */
        g.fillStyle='rgba(6,10,20,.62)';g.beginPath();if(g.roundRect)g.roundRect(8,8,104,16,8);else g.rect(8,8,104,16);g.fill();
        g.fillStyle='rgba(255,255,255,.14)';g.beginPath();if(g.roundRect)g.roundRect(11,11,98,10,5);else g.rect(11,11,98,10);g.fill();
        const fg=g.createLinearGradient(11,0,109,0);fg.addColorStop(0,'#ef5350');fg.addColorStop(.5,'#ffd54a');fg.addColorStop(1,'#66bb6a');g.fillStyle=fg;g.beginPath();if(g.roundRect)g.roundRect(11,11,Math.max(2,98*Math.max(0,fuel)/100),10,5);else g.rect(11,11,Math.max(2,98*Math.max(0,fuel)/100),10);g.fill();
        g.fillStyle='#e0e6ea';g.font='bold 9px sans-serif';g.textAlign='right';g.fillText('وقود',106,34);
        const spd=Math.hypot(vx,vy);const sc=spd<1.2?'#66bb6a':spd<2.5?'#ffd54a':'#ef5350';
        g.fillStyle='rgba(6,10,20,.62)';g.beginPath();if(g.roundRect)g.roundRect(W-64,8,56,16,8);else g.rect(W-64,8,56,16);g.fill();
        g.fillStyle=sc;g.font='bold 11px sans-serif';g.textAlign='center';g.fillText(spd.toFixed(1)+' م/ث',W-36,20);
        if(winFx>0){g.fillStyle=`rgba(102,187,106,${winFx/40})`;g.fillRect(0,0,W,H);winFx--}
        if(flash>0){g.fillStyle=`rgba(255,200,120,${flash/22})`;g.fillRect(0,0,W,H);flash--}
        g.restore()};
      every(16,()=>{t+=.016;if(shk>.4)shk*=.9;if(!done){if(key.u&&fuel>0){vy-=.07;fuel-=.12;}if(key.l&&fuel>0){vx-=.025;fuel-=.04}if(key.r&&fuel>0){vx+=.025;fuel-=.04}vy+=grav;x+=vx;y+=vy;if(x<5||x>W-5){vx=-vx*.5;x=Math.max(5,Math.min(W-5,x))}if(y<8){y=8;vy=Math.max(0,vy)}
        const idx=Math.max(0,Math.min(ter.length-1,Math.round(x/10)));const ground=ter[idx];if(y+10>=ground){const onPad=x>=padX&&x<=padX+padW;const sp=Math.hypot(vx,vy);if(onPad&&vy<2.5&&Math.abs(vx)<1.5){end(true,`هبطت بسلام! 🎉 +${Math.round(fuel)+lvl*50} نقطة`)}else end(false,onPad?'سرعتك كانت عالية 💥':'وقعت برا المنصة 💥');y=ground-10}
        $('#lf').textContent=Math.max(0,Math.round(fuel));$('#lv').textContent=(Math.round(vy*10)/10)}
        draw()})};
    run()};
  start();
});
