/* ===== سباق الخيل ===== */
add('horses','سباق الخيل','🏇','ألعاب حظ','راهن بنقط وهمية على حصان وشوف مين هيكسب (من غير فلوس حقيقية)',el=>{
  const H=[{n:'برق',e:'🐎',w:5},{n:'ريح',e:'🏇',w:4},{n:'نسر',e:'🦄',w:3},{n:'ظلّ',e:'🐴',w:2},{n:'صقر',e:'🎠',w:1}];
  const SW=H.reduce((a,h)=>a+h.w,0);
  const mult=h=>Math.round(0.9*SW/h.w*10)/10;
  const R=Math.random;
  const SILK=['#4fc3f7','#ffb74d','#ba68c8','#4db6ac','#e57373'];
  const W=320,CH=250;
  let bal=store.get('hrbal',100);if(bal<10)bal=100;
  const start=()=>{let pick=-1,bet=10,running=false,over=false,P=[0,0,0,0,0],winner=-1,phase=0;
    let lastPay=0,lastWin=-1,lastBet=0,cardShown=false,forceEnd=null;
    const bgC=document.createElement('canvas');bgC.width=W;bgC.height=CH;
    (()=>{const b=bgC.getContext('2d');const sky=b.createLinearGradient(0,0,0,34);sky.addColorStop(0,'#122a52');sky.addColorStop(1,'#2c4a78');b.fillStyle=sky;b.fillRect(0,0,W,34);
      b.fillStyle='#1b3557';for(let i=0;i<W;i+=8){b.fillRect(i,18+Math.sin(i*.3)*3,6,10)}
      for(let i=0;i<5;i++){const y=34+i*42;b.fillStyle=i%2?'#3b2a1c':'#46321f';b.fillRect(0,y,W,42);
        b.fillStyle='rgba(255,255,255,.05)';for(let k=0;k<12;k++)b.fillRect((k*29+i*13)%W,y+6+((k*17)%26),14,2)}
      b.fillStyle='rgba(255,255,255,.14)';for(let i=0;i<5;i++){b.fillRect(0,34+i*42,W,1)}
      for(let i=0;i<5;i++)for(let k=0;k<10;k++){b.fillStyle=(i+k)%2?'#fff':'#111';b.fillRect(W-20,34+i*42+k*4.2,8,4.2);b.fillRect(W-10,34+i*42+k*4.2,8,4.2)}
      b.fillStyle='rgba(0,0,0,.35)';b.fillRect(0,34,10,210)})();
    const draw=(msg)=>{el.innerHTML=`<div class="panel row" style="justify-content:space-around"><span>رصيدك <b class="gold big" id="hb">${bal}</b> نقطة</span><span>أعلى رصيد <b class="gold">${store.get('hrbest',100)}</b></span></div><div class="panel" style="text-align:center;font-size:12px">نقط وهمية للتسلية بس، مفيش فلوس حقيقية 🎮</div><canvas id="cv" width="${W}" height="${CH}" style="width:100%;max-width:340px;display:block;margin:0 auto;background:#14203a;border-radius:12px;touch-action:none"></canvas><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:8px">${H.map((h,i)=>`<button class="btn" data-i="${i}" style="padding:9px 2px;font-size:13px;background:${pick===i?'linear-gradient(#2f8cff,#1565c0)':'#1a1036'};border:2px solid ${pick===i?'#8ecbff':'#5c4a99'};box-shadow:${pick===i?'0 0 10px rgba(80,180,255,.6)':'none'}"><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${SILK[i]};margin-inline-end:4px"></span>${h.n} ×${mult(h)}</button>`).join('')}</div><div class="row" dir="ltr" style="justify-content:center;gap:6px;margin:8px 0">${[10,25,50].map(b=>`<button class="tab ${bet===b?'on':''}" data-b="${b}">رهان ${b}</button>`).join('')}</div><div id="hprev" style="text-align:center;font-size:12.5px;margin:0 0 6px;color:#cfc6ff">${pick>=0?('لو كسبت <b class="good">+'+(Math.round(bet*mult(H[pick]))-bet)+'</b> نقطة · لو خسرت <b class="bad">−'+bet+'</b>'):'اختار حصان عشان تشوف المكسب والخسارة'}</div><div class="panel" id="hm" style="text-align:center;min-height:24px">${msg||'اختار حصان وحجم الرهان وابدأ السباق'}</div><button class="btn" id="hg">🏁 ابدأ السباق</button>`;
      $$('button[data-i]').forEach(b=>b.onclick=()=>{if(!running){pick=+b.dataset.i;draw()}});
      $$('.tab[data-b]').forEach(b=>b.onclick=()=>{if(!running){bet=+b.dataset.b;draw()}});
      $('#hg').onclick=go;const cv=$('#cv');if(cv)paint()};
    const horse=(g,x,y,i,ph)=>{
      const col=SILK[i];g.save();g.translate(x,y);g.scale(.92,.92);
      g.strokeStyle='#33241a';g.lineWidth=2.4;g.lineCap='round';
      [[-6,-1],[-3,1],[3,-1],[6,1]].forEach((l,k)=>{const a=Math.sin(ph+k*1.7)*(running?.6:.25);g.beginPath();g.moveTo(l[0],-3);g.lineTo(l[0]+a*5,7);g.stroke()});
      g.strokeStyle='#2a1c13';g.lineWidth=2.2;g.beginPath();g.moveTo(-10,-4);g.quadraticCurveTo(-16,-2+Math.sin(ph)*2,-15,4);g.stroke();
      const bg=g.createLinearGradient(0,-10,0,6);bg.addColorStop(0,'#b57e57');bg.addColorStop(.55,'#8a5c38');bg.addColorStop(1,'#5d3a20');g.fillStyle=bg;
      g.beginPath();g.ellipse(0,-3,10.5,6,0,0,6.283);g.fill();
      g.beginPath();g.moveTo(6,-7);g.lineTo(11,-14);g.lineTo(15,-13);g.lineTo(10,-3);g.closePath();g.fill();
      g.beginPath();g.ellipse(16,-13.5,3.8,2.7,.25,0,6.283);g.fill();
      g.fillStyle='#2a1c13';g.beginPath();g.moveTo(13,-16);g.lineTo(14,-20);g.lineTo(15.5,-16);g.closePath();g.fill();
      g.strokeStyle='#2a1c13';g.lineWidth=2;g.beginPath();g.moveTo(9,-13);g.lineTo(12,-17);g.stroke();
      g.fillStyle=col;g.beginPath();g.ellipse(1,-12,3.6,4.6,-.25,0,6.283);g.fill();
      g.fillStyle='#ffd9b0';g.beginPath();g.arc(3.4,-17,2.7,0,6.283);g.fill();
      g.fillStyle=col;g.beginPath();g.arc(3.4,-18.6,2.9,Math.PI,0);g.fill();
      g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(4.4,-17.2,1,0,6.283);g.fill();
      g.restore()};
    const paint=()=>{const cv=$('#cv');if(!cv)return;const g=cv.getContext('2d');g.clearRect(0,0,W,CH);g.drawImage(bgC,0,0);
      for(let i=0;i<5;i++){const y=34+i*42+24;const x=18+P[i]*(W-58);
        if(P[i]>0&&P[i]<1){g.fillStyle='rgba(210,180,130,.35)';for(let k=0;k<3;k++){const d=(P[i]*40+k*7)%18;g.beginPath();g.arc(x-16-d,y+8,1.6+k*.5,0,6.283);g.fill()}}
        horse(g,x,y,i,P[i]*22+i);
        if(winner===i&&P[i]>=1){g.fillStyle='#ffd54a';g.font='bold 14px system-ui,sans-serif';g.textAlign='center';g.fillText('🏆',x,y-22);g.textAlign='start'}}
      if(pick>=0){g.strokeStyle='rgba(120,200,255,.5)';g.lineWidth=2;g.strokeRect(0,34+pick*42+1,W-1,40)}};
    const showCard=(pay,win,bet2,lost)=>{
      const net=pay-bet2;
      el.insertAdjacentHTML('afterbegin',
        '<div class="panel pop" id="hrcard" style="text-align:center;padding:12px;margin-bottom:8px">'+
        '<div class="big '+(net>0?'good':net<0?'bad':'gold')+'">'+(net>0?'+'+net:net<0?String(net):'تعادل')+' نقطة</div>'+
        '<div class="muted" style="margin-top:4px">كسب '+H[win].n+' · رهانك '+bet2+' ×'+mult(H[win])+'</div>'+
        '<div class="muted" style="margin-top:2px">رصيدك بقى '+bal+' نقطة'+(lost?' · بدأنا من ١٠٠':'')+'</div>'+
        '<div style="margin-top:4px;font-weight:800">'+(net>0?'🏆 جولة كسبانة':'😅 جولة خسرانة')+'</div>'+
        '<button class="btn" id="hrnw" style="margin-top:10px;width:100%">سباق تاني</button>'+
        '<button class="btn alt" id="hrsh" style="margin-top:8px;width:100%">شارك نتيجتك</button></div>');
      cardShown=true;
      const b=$('#hrnw');if(b)b.onclick=()=>{cardShown=false;draw('اختار حصان وحجم الرهان وابدأ السباق')};
      const sh=$('#hrsh');if(sh)sh.onclick=()=>{try{shareResult('horses','خدت '+(net>0?'+'+net:net)+' نقطة في «سباق الخيل» 🏇')}catch(e){}};
    };
    const go=()=>{if(running)return;if(pick<0){$('#hm').textContent='اختار حصان الأول 👆';return}
      if(bal<bet){$('#hm').textContent='رصيدك مش كفاية للرهان ده، قلّل الرهان';return}
      running=true;bal-=bet;$('#hb').textContent=bal;
      let r=R()*SW,wi=0;for(let i=0;i<H.length;i++){r-=H[i].w;if(r<=0){wi=i;break}}
      const T=H.map((h,i)=>i===wi?5000:5400+R()*1600);P=[0,0,0,0,0];winner=-1;
      const done=()=>{const win=wi;winner=win;const pay=pick===win?Math.round(bet*mult(H[win])):0;bal+=pay;store.set('hrbal',bal);if(bal>store.get('hrbest',100))store.set('hrbest',bal);
        beep(pay?900:200,.2);const msg=pay?`🎉 كسب ${H[win].n}! خدت ${pay} نقطة (ربح ${pay-bet})`:`كسب ${H[win].n} 😅 خسرت ${bet} نقطة`;
        const lost=bal<10;if(lost){bal=100;store.set('hrbal',100)}
        running=false;over=true;lastPay=pay;lastWin=win;lastBet=bet;
        draw(msg+(lost?' · رصيدك خلص، بدأنا من ١٠٠ تاني':''));
        P=P.map((v,i)=>i===win?1:Math.min(v,.96));paint();
        showCard(pay,win,bet,lost)};
      let fin2=false;forceEnd=()=>{if(fin2)return;fin2=true;done()};
      const t0=Date.now();every(16,()=>{if(fin2)return;const el2=Date.now()-t0;
        P=T.map((t,i)=>{const base=Math.min(1,el2/t);const wob=Math.sin(el2/260+i*2)*0.03*(1-base);return Math.max(0,Math.min(1,base+wob))});
        paint();if(el2>=T[wi]+200){fin2=true;done()}});
      window.__hr_w=wi};
    window.__hrx={
      st:()=>({bal,best:store.get('hrbest',100),pick,bet,running,over,winner:lastWin,pay:lastPay,lastBet,
        card:cardShown,mult:H.map(mult),names:H.map(h=>h.n),
        msg:(()=>{const m=$('#hm');return m?m.textContent:''})(),
        prev:(()=>{const p2=$('#hprev');return p2?p2.textContent:''})(),
        cardText:(()=>{const c=$('#hrcard');return c?c.textContent:''})()}),
      pick:i=>{pick=i;draw();return pick},
      setBet:b=>{bet=b;draw();return bet},
      go:()=>{go();return true},
      finishNow:()=>{if(forceEnd){forceEnd();return true}return false},
      dismiss:()=>{const b=$('#hrnw');if(b){b.click();return true}return false},
      share:()=>{const b=$('#hrsh');if(b){b.click();return true}return false},
      cardText:()=>{const c=$('#hrcard');return c?c.textContent:''},
      setBal:v=>{bal=v;draw();return bal}};
    window.__hr=()=>({mult:H.map(mult),bal:()=>bal,pick:()=>pick,setPick:v=>{pick=v;draw()},running:()=>running,go,SW,w:()=>window.__hr_w});
    draw()};
  start();
});
