/* ===== ماكينة الفواكه (فلوس وهمية) ===== */
add('slots','ماكينة الفواكه','🍒','ألعاب حظ','لف ٣ بكرات وطابق الرموز بفلوس وهمية',el=>{
  const SY=['🍒','🍋','🍉','🔔','⭐','7️⃣'];const W=[30,25,20,12,8,5];const PAY={'🍒':5,'🍋':8,'🍉':12,'🔔':20,'⭐':40,'7️⃣':100};
  const NAMES={'🍒':'كرز','🍋':'ليمون','🍉':'بطيخ','🔔':'جرس','⭐':'نجمة','7️⃣':'سبعة'};
  const rnd=()=>{let r=Math.random()*100;for(let i=0;i<6;i++){r-=W[i];if(r<0)return SY[i]}return SY[0]};
  const calc=(a,b,c,bet)=>{if(a===b&&b===c)return bet*PAY[a];if(a===b||b===c||a===c){const x=a===b||a===c?a:b;return x==='🍒'?bet*2:bet}return 0};
  const CW=360,CH=238,RW=96,CELL=104,RX=[26,132,238],CYY=119;
  const start=()=>{
    let bank=store.get('slbank',500);if(bank<10)bank=500;
    let best=+(store.get('slbest',0)||0);
    let bet=10,spin=false,r=['🍒','🍋','🍉'],tk=0,win=false,winIdx=[],ban=null,auto=false,spins=0,forceNext=null,reels=null;
    el.innerHTML=`<div class="panel row" style="justify-content:space-around;padding:8px 6px"><span style="font-size:13px;color:#cfc6ff">رصيدك <b class="gold big" id="slb">${bank}</b></span><span style="font-size:13px;color:#cfc6ff">الرهان <b class="gold big" id="slt">${bet}</b></span><span style="font-size:13px;color:#cfc6ff">أفضل كسب <b class="gold big" id="slw">${best}</b></span></div>
      <div style="position:relative;width:100%;max-width:336px;margin:0 auto;aspect-ratio:${CW}/${CH}"><canvas id="slcv" width="${CW}" height="${CH}" style="position:absolute;inset:0;width:100%;height:100%;border-radius:18px;box-shadow:0 10px 26px #00000066"></canvas></div>
      <p id="slm" style="text-align:center;min-height:20px;margin:8px 0 0;font-size:14px;color:#ffd54a;font-weight:700">دوس «لف» وجرّب حظك</p>
      <div class="row" id="sltab" style="justify-content:center;gap:5px;flex-wrap:wrap;margin-top:6px;font-size:11px">${SY.map(k=>`<span data-s="${k}" style="padding:3px 6px;border-radius:9px;background:#ffffff12;color:#cfc6ff;white-space:nowrap">${NAMES[k]} x${PAY[k]}</span>`).join('')}</div>
      <div class="row" style="justify-content:center;gap:6px;flex-wrap:nowrap;margin-top:6px">${[10,25,50,100].map(v=>`<button class="btn sm ${v===bet?'':'alt'}" data-b="${v}" style="flex:1 1 0;white-space:nowrap;min-width:0">${v}</button>`).join('')}</div>
      <div class="row" style="justify-content:center;gap:8px;margin-top:6px"><button class="btn" id="sp" style="font-size:19px;flex:1 1 0">لف</button><button class="btn sm alt" id="au" style="flex:1 1 0;white-space:nowrap">لف تلقائي</button></div>
      <p class="muted" style="text-align:center;font-size:12px;margin-top:8px">فلوس وهمية للتسلية بس · اتنين متشابهين بيرجّعوا الرهان</p>`;
    const cv=$('#slcv'),g=cv.getContext('2d');
    const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
    const sym=(k,x,y,sc)=>{g.save();g.translate(x,y);if(sc&&sc!==1)g.scale(sc,sc);
      if(k===0){g.strokeStyle='#4e7a2e';g.lineWidth=3;g.beginPath();g.moveTo(-14,10);g.quadraticCurveTo(-8,-22,6,-30);g.moveTo(14,10);g.quadraticCurveTo(10,-22,6,-30);g.stroke();
        for(const s of[-1,1]){const gr=g.createRadialGradient(s*14-5,10,2,s*14,16,17);gr.addColorStop(0,'#ff8a80');gr.addColorStop(1,'#b71c1c');g.fillStyle=gr;g.beginPath();g.arc(s*14,16,16,0,7);g.fill()}g.fillStyle='#4caf50';g.beginPath();g.ellipse(14,-26,12,5,-.4,0,7);g.fill()}
      else if(k===1){const gr=g.createLinearGradient(-30,0,30,0);gr.addColorStop(0,'#fff59d');gr.addColorStop(.6,'#fdd835');gr.addColorStop(1,'#f9a825');g.fillStyle=gr;g.beginPath();g.ellipse(0,0,32,23,-.2,0,7);g.fill();g.fillStyle='#f57f17';g.beginPath();g.ellipse(31,-4,5,6,0,0,7);g.ellipse(-31,4,5,6,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.ellipse(-8,-9,12,5,-.3,0,7);g.fill()}
      else if(k===2){g.fillStyle='#2e7d32';g.beginPath();g.arc(0,-8,34,0,Math.PI);g.fill();g.fillStyle='#e8f5e9';g.beginPath();g.arc(0,-8,30,0,Math.PI);g.fill();const gr=g.createLinearGradient(0,-8,0,22);gr.addColorStop(0,'#ff6b81');gr.addColorStop(1,'#d81b3f');g.fillStyle=gr;g.beginPath();g.arc(0,-8,26,0,Math.PI);g.fill();g.fillStyle='#2b1a24';for(let i=-2;i<=2;i++){g.beginPath();g.ellipse(i*10,6+Math.abs(i)*3,2.2,3.6,0,0,7);g.fill()}}
      else if(k===3){const gr=g.createLinearGradient(-26,0,26,0);gr.addColorStop(0,'#ffd54f');gr.addColorStop(.5,'#fff3a0');gr.addColorStop(1,'#f9a825');g.fillStyle=gr;g.beginPath();g.moveTo(-8,-30);g.quadraticCurveTo(-28,-24,-30,18);g.lineTo(-34,24);g.lineTo(34,24);g.lineTo(30,18);g.quadraticCurveTo(28,-24,8,-30);g.closePath();g.fill();g.fillStyle='#e0a100';g.beginPath();g.arc(0,30,7,0,7);g.fill();g.fillStyle='#e0a100';g.fillRect(-4,-38,8,10)}
      else if(k===4){const gr=g.createRadialGradient(-6,-8,3,0,0,36);gr.addColorStop(0,'#fff59d');gr.addColorStop(1,'#ff9800');g.fillStyle=gr;g.strokeStyle='#e65100';g.lineWidth=2.5;g.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,rr2=i%2?15:36;g.lineTo(Math.cos(a)*rr2,Math.sin(a)*rr2)}g.closePath();g.fill();g.stroke()}
      else{g.font='900 74px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.direction='ltr';g.lineWidth=7;g.strokeStyle='#5d0000';g.strokeText('7',0,4);const gr=g.createLinearGradient(0,-36,0,40);gr.addColorStop(0,'#ff8a80');gr.addColorStop(1,'#d50000');g.fillStyle=gr;g.fillText('7',0,4)}
      g.restore()};
    const mkReel=(i,from,fin,T)=>{const s=[];for(let n=0;n<=T+2;n++)s.push(Math.floor(Math.random()*6));s[0]=SY.indexOf(from);s[T]=SY.indexOf(fin);return{s,p:0,T,done:true,i}};
    reels=r.map((v,i)=>mkReel(i,v,v,0));
    const paint=()=>{tk++;
      const bg=g.createLinearGradient(0,0,0,CH);bg.addColorStop(0,'#7a1030');bg.addColorStop(1,'#3a0618');g.fillStyle=bg;g.fillRect(0,0,CW,CH);
      for(let i=0;i<18;i++){const on=win?(tk+i)%6<3:(spin?(tk>>2)%2===i%2:i%3===0);g.fillStyle=on?'#ffe066':'#6b5320';g.beginPath();g.arc(14+i*(CW-28)/17,11,4.5,0,7);g.fill();g.beginPath();g.arc(14+i*(CW-28)/17,CH-11,4.5,0,7);g.fill()}
      g.fillStyle='#d4a63a';rr(12,20,CW-24,CH-40,14);g.fill();g.fillStyle='#1b0a10';rr(18,26,CW-36,CH-52,10);g.fill();
      reels.forEach((rl,i)=>{const x=RX[i];
        if(winIdx.indexOf(i)>=0){g.save();g.shadowColor='#ffd54a';g.shadowBlur=22;g.fillStyle='rgba(255,213,74,.5)';rr(x-3,CYY-CELL*.62-3,RW+6,CELL*1.24+6,10);g.fill();g.restore()}
        g.save();g.beginPath();rr(x,CYY-CELL*.62,RW,CELL*1.24,8);g.clip();
        const wg=g.createLinearGradient(0,CYY-CELL*.62,0,CYY+CELL*.62);wg.addColorStop(0,'#cfc8c0');wg.addColorStop(.5,'#fffdf8');wg.addColorStop(1,'#cfc8c0');g.fillStyle=wg;g.fillRect(x,CYY-CELL*.7,RW,CELL*1.4);
        const p=rl.p,pop=(win&&winIdx.indexOf(i)>=0)?1+0.09*Math.sin(tk*.35):1;
        for(let n=Math.floor(p)-1;n<=Math.floor(p)+2;n++){if(n<0)continue;const k=rl.s[Math.min(n,rl.s.length-1)];const y=CYY+(p-n)*CELL;sym(k,x+RW/2,y,(n===Math.round(p)&&rl.done)?pop:1)}
        const sh=g.createLinearGradient(0,CYY-CELL*.62,0,CYY+CELL*.62);sh.addColorStop(0,'rgba(0,0,0,.45)');sh.addColorStop(.28,'rgba(0,0,0,0)');sh.addColorStop(.72,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.45)');g.fillStyle=sh;g.fillRect(x,CYY-CELL*.7,RW,CELL*1.4);g.restore()});
      g.strokeStyle=win&&tk%10<5?'#ffe066':'rgba(255,60,60,.75)';g.lineWidth=win?4:2.5;g.beginPath();g.moveTo(22,CYY);g.lineTo(CW-22,CYY);g.stroke();
      if(ban&&ban.t>0){const k=Math.min(1,(72-ban.t)/9);g.save();g.globalAlpha=Math.min(1,ban.t/12);g.translate(CW/2,48);const sc=.72+.28*k+Math.sin(tk*.35)*.015;g.scale(sc,sc);
        g.shadowColor='#000';g.shadowBlur=14;g.fillStyle='#ffe066';rr(-CW*.44,-25,CW*.88,50,14);g.fill();g.shadowBlur=0;
        g.strokeStyle='#b8860b';g.lineWidth=3;g.stroke();
        g.fillStyle='#5d0000';g.font='900 23px system-ui,-apple-system,sans-serif';g.textAlign='center';g.textBaseline='middle';g.direction='rtl';
        g.fillText(ban.txt,0,ban.sub?-6:0);
        if(ban.sub){g.font='700 13px system-ui,sans-serif';g.fillStyle='#7a2a00';g.fillText(ban.sub,0,14)}
        g.restore();if(--ban.t<=0)ban=null}};
    const setMsg=t=>{$('#slm').textContent=t};
    const markTab=k=>{$$('[data-s]',el).forEach(s=>{const on=s.dataset.s===k;s.style.background=on?'#ffd54a':'';s.style.color=on?'#3a1000':'';s.style.fontWeight=on?'800':''})};
    $$('[data-b]',el).forEach(b=>listen(b,'click',()=>{if(spin)return;bet=+b.dataset.b;$('#slt').textContent=bet;$$('[data-b]',el).forEach(x=>x.classList.toggle('alt',+x.dataset.b!==bet))}));
    const go=()=>{if(spin)return;if(bet>bank){setMsg('رصيدك مش كفاية للرهان ده');auto=false;autoBtn();return}
      spin=true;win=false;winIdx=[];bank-=bet;$('#slb').textContent=bank;setMsg('');markTab(null);
      const fin=forceNext?forceNext.slice():[rnd(),rnd(),rnd()];forceNext=null;const prev=r.slice();
      reels=[0,1,2].map(i=>mkReel(i,prev[i],fin[i],16+i*9));reels.forEach(x=>x.done=false);
      const tick=()=>{let alive=0;reels.forEach(x=>{if(x.done)return;const rem=x.T-x.p;x.p+=Math.max(.06,Math.min(.62,rem*.22));if(x.T-x.p<.015){x.p=x.T;x.done=true;beep(520+x.i*120,.06)}else alive++});
        if(tk%3===0)beep(260+tk%5*20,.015);
        if(alive){later(16,tick)}else{
          r=fin;spins++;const gain=calc(fin[0],fin[1],fin[2],bet);bank+=gain;spin=false;win=gain>bet;
          const wS=(fin[0]===fin[1]&&fin[1]===fin[2])?fin[0]:(fin[0]===fin[1]||fin[0]===fin[2]?fin[0]:fin[1]);
          if(win){winIdx=(fin[0]===fin[1]&&fin[1]===fin[2])?[0,1,2]:[0,1,2].filter(i=>fin[i]===wS);markTab(wS);beep(900,.15);beep(1200,.2)}else winIdx=[];
          if(gain>=bet*20){confetti();SFX.play('win')}
          if(gain>best){best=gain;store.set('slbest',best);$('#slw').textContent=best}
          const sub=gain>bet?`صافي الربح ${gain-bet}`:gain===bet?'رجع رهانك':'خسارة';
          if(gain>0)ban={txt:`كسبت ${gain}`,sub,t:72};
          setMsg(gain>bet?`كسبت ${gain} · صافي ${gain-bet}`:gain===bet?'رجع رهانك':'خسرت، جرّب تاني');
          if(bank<10){bank=500;setMsg('خلص رصيدك، رجعنا لـ 500');beep(300,.12)}
          store.set('slbank',bank);$('#slb').textContent=bank;
          if(auto&&bank>=bet)later(800,()=>{if(auto&&!spin)go()});
        }};
      tick()};
    const autoBtn=()=>{const b=$('#au',el);b.textContent=auto?'إيقاف التلقائي':'لف تلقائي';b.classList.toggle('alt',!auto)};
    listen($('#sp',el),'click',go);
    listen($('#au',el),'click',()=>{auto=!auto;autoBtn();if(auto&&!spin)go()});
    every(16,paint);
    window.__sl=()=>({go,bank:()=>bank,calc,busy:()=>spin,r:()=>r,spins:()=>spins,best:()=>best,
      setBet:v=>{bet=v;$('#slt').textContent=v},bet:()=>bet,force:v=>{forceNext=v},auto:v=>auto,
      toggleAuto:()=>{auto=!auto;autoBtn();if(auto&&!spin)go()},banner:()=>ban?{txt:ban.txt,sub:ban.sub,t:ban.t}:null,hold:v=>{if(ban)ban.t=Math.max(ban.t,v||72)},
      winIdx:()=>winIdx.slice(),hud:()=>({b:$('#slb',el).textContent,t:$('#slt',el).textContent,w:$('#slw',el).textContent}),
      msg:()=>$('#slm',el).textContent,restart:start,
      canvasRect:()=>{const q=cv.getBoundingClientRect();return{top:Math.round(q.top),bottom:Math.round(q.bottom),width:Math.round(q.width)}},
      msgRect:()=>{const m=$('#slm',el);if(!m)return null;const q=m.getBoundingClientRect();return{top:Math.round(q.top),bottom:Math.round(q.bottom)}},
      btnRect:()=>{const b=$('#sp',el);if(!b)return null;const q=b.getBoundingClientRect();return{top:Math.round(q.top),bottom:Math.round(q.bottom)}}});
  };
  start();
});
