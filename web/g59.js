/* ===== شد الحبل ===== */
add('tug','شد الحبل','🪢','ألعاب سرعة','دوس أسرع من خصمك وشد الحبل ناحيتك',el=>{
  const LIM=12,W=300,H=250;
  const plTap=n=>n===0?'ولا دوسة':n===1?'دوسة واحدة':n===2?'دوستين':n<=10?n+' دوسات':n+' دوسة';
  const plWin=n=>n===0?'ولا انتصار':n===1?'انتصار واحد':n===2?'انتصارين':n<=10?n+' انتصارات':n+' انتصار';
  const plSec=n=>n===1?'ثانية واحدة':n===2?'ثانيتين':n<=10?n+' ثواني':n+' ثانية';
  const fmtSec=s=>{const n=Math.round(s);if(n<=0)return 'أقل من ثانية';return plSec(n)};
  const menu=()=>{el.innerHTML=`<div class="panel" style="text-align:center">اختار نوع اللعب</div><div style="display:grid;gap:8px"><button class="btn" data-m="bot1">ضد الكمبيوتر (سهل)</button><button class="btn" data-m="bot2">ضد الكمبيوتر (صعب)</button><button class="btn alt" data-m="two">لاعبين على نفس الموبايل</button></div>`;$$('[data-m]',el).forEach(b=>listen(b,'click',()=>play(b.dataset.m)))};
  const play=mode=>{let pos=0,over=false,go=false,tk=0,lp=0,rp=0,shake=0,dust=[],win=0,taps=0,taps2=0,t0=0,secs=0,stopL=null,stopA=null,cardInfo=null;
    el.innerHTML=`<div id="tgcard" class="panel pop" style="display:none"></div><div class="panel" style="text-align:center;padding:7px 8px" id="tm">جهّز نفسك...</div><div class="panel" style="text-align:center;padding:5px 8px;font-size:12.5px" id="tgh"></div><canvas id="cv" width="${W}" height="${H}" style="width:100%;max-width:340px;display:block;margin:0 auto;background:#0b1020;border-radius:12px;touch-action:none"></canvas><div dir="ltr" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:8px"><button class="btn" id="pa" style="height:104px;font-size:19px;background:linear-gradient(#3d95ff,#1358ad);box-shadow:0 4px 0 #0c3f7d">${mode==='two'?'لاعب ١':'دوس هنا!'}</button><button class="btn" id="pb" style="height:104px;font-size:19px;background:linear-gradient(#ff5f5f,#b81f1f);box-shadow:0 4px 0 #7d1212${mode==='two'?'':';opacity:.4;filter:grayscale(.7)'}" ${mode==='two'?'':'disabled'}>${mode==='two'?'لاعب ٢':'الكمبيوتر'}</button></div><p class="muted" style="text-align:center">دوس بسرعة أكتر من الخصم عشان تسحب الحبل ناحيتك</p>`;
    const cv=$('#cv',el),g=cv.getContext('2d');
    const hud=()=>{const e=$('#tgh',el);if(!e)return;
      const t=go&&!over?((performance.now()-t0)/1000):secs;
      e.innerHTML=mode==='two'?('دوسات لاعب ١ <b>'+taps+'</b> · لاعب ٢ <b>'+taps2+'</b> · الوقت <b>'+t.toFixed(1)+'</b> ثانية'):('دوساتك <b>'+taps+'</b> · الوقت <b>'+t.toFixed(1)+'</b> ثانية')};
    const bgC=document.createElement('canvas');bgC.width=W;bgC.height=H;
    (()=>{const b=bgC.getContext('2d');const sky=b.createLinearGradient(0,0,0,H*.6);sky.addColorStop(0,'#101a3e');sky.addColorStop(.6,'#3b2a63');sky.addColorStop(1,'#8a4a6b');b.fillStyle=sky;b.fillRect(0,0,W,H*.62);
      b.fillStyle='#20183c';b.beginPath();b.moveTo(0,110);b.quadraticCurveTo(60,86,130,108);b.quadraticCurveTo(200,84,300,110);b.lineTo(300,H*.62);b.lineTo(0,H*.62);b.fill();
      const fl=b.createRadialGradient(W*.2,10,4,W*.2,10,90);fl.addColorStop(0,'rgba(200,225,255,.22)');fl.addColorStop(1,'rgba(200,225,255,0)');b.fillStyle=fl;b.fillRect(0,0,W,H*.5);
      const fl2=b.createRadialGradient(W*.8,10,4,W*.8,10,90);fl2.addColorStop(0,'rgba(200,225,255,.22)');fl2.addColorStop(1,'rgba(200,225,255,0)');b.fillStyle=fl2;b.fillRect(0,0,W,H*.5);
      const gr=b.createLinearGradient(0,H*.6,0,H);gr.addColorStop(0,'#2f6b3a');gr.addColorStop(.35,'#22522c');gr.addColorStop(1,'#14331b');b.fillStyle=gr;b.fillRect(0,H*.6,W,H*.4);
      b.strokeStyle='rgba(255,255,255,.16)';b.lineWidth=2;for(let i=0;i<9;i++){b.beginPath();b.moveTo(i*36+10,H*.62);b.lineTo(i*36-14,H);b.stroke()}
      b.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<7;i++){b.beginPath();b.ellipse(22+i*46,H*.9,16,5,0,0,6.283);b.fill()}})();
    const figure=(x,y,col,dir,lean,foot)=>{
      g.save();g.translate(x,y);g.rotate(lean*.12*dir);
      g.strokeStyle=col;g.lineCap='round';
      g.lineWidth=7;g.beginPath();g.moveTo(0,-1);g.lineTo(0,16);g.stroke();
      g.lineWidth=4;g.beginPath();g.moveTo(0,15);g.lineTo(-7+foot*2,29);g.moveTo(0,15);g.lineTo(7-foot*2,29);g.stroke();
      g.lineWidth=3.6;g.beginPath();g.moveTo(0,4);g.lineTo(-dir*11,1);g.stroke();
      g.fillStyle=col;g.beginPath();g.arc(0,-5,5.6,0,6.283);g.fill();
      g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(dir*1.6,-5,1.6,0,6.283);g.fill();
      g.restore()};
    const draw=()=>{g.save();if(shake>0)g.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake*.6);g.clearRect(0,0,W,H);g.drawImage(bgC,0,0);
      const shift=pos/LIM*22,ry=H*.66,leanL=lp>0?-1:0,leanR=rp>0?1:0,foot=Math.sin(tk*.35)*1.6;
      const bf=78-shift*0.45,rf=222-shift*1.25;
      for(let i=0;i<3;i++){figure(bf-i*20,ry+(i===1?4:0),'#5aa9ff',-1,leanL+(pos<0?-0.4:0),foot)}
      for(let i=0;i<3;i++){figure(rf+i*20,ry+(i===1?4:0),'#ff7b7b',1,leanR+(pos>0?0.4:0),foot)}
      g.strokeStyle='#c8a165';g.lineWidth=3.4;g.beginPath();g.moveTo(bf-4,ry-2);g.quadraticCurveTo(W/2-pos/LIM*8,ry+8-Math.abs(pos)/LIM*3,rf+4,ry-2);g.stroke();
      g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=1.2;g.beginPath();g.moveTo(bf-4,ry-3.6);g.quadraticCurveTo(W/2-pos/LIM*8,ry+6.4-Math.abs(pos)/LIM*3,rf+4,ry-3.6);g.stroke();
      const fx=W/2-pos/LIM*44;
      g.fillStyle='#ff5252';g.beginPath();g.moveTo(fx,ry+3);g.lineTo(fx,ry-24);g.lineTo(fx+19,ry-16);g.lineTo(fx,ry-9);g.closePath();g.fill();
      g.fillStyle='rgba(255,255,255,.55)';g.fillRect(fx-1.4,ry-24,2.8,26);g.fillStyle='#ffd54a';g.beginPath();g.arc(fx,ry-24,2.4,0,6.283);g.fill();
      g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=1.5;g.setLineDash([4,5]);g.beginPath();g.moveTo(W/2,H*.55);g.lineTo(W/2,H*.82);g.stroke();g.setLineDash([]);
      dust.forEach(d=>{g.globalAlpha=Math.max(0,d.l/18);g.fillStyle='rgba(220,200,150,.75)';g.beginPath();g.arc(d.x,d.y,d.r,0,6.283);g.fill()});g.globalAlpha=1;
      const bw=W-40,bx=20,by=H-18;g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.roundRect?g.roundRect(bx,by,bw,9,4.5):g.rect(bx,by,bw,9);g.fill();
      g.fillStyle='rgba(255,255,255,.15)';g.fillRect(bx+bw/2-1,by-2,2,13);
      const mx=bx+bw/2-pos/LIM*(bw/2-6);const mg=g.createLinearGradient(bx,0,bx+bw,0);mg.addColorStop(0,'#3d95ff');mg.addColorStop(.5,'#ffe680');mg.addColorStop(1,'#ff5f5f');g.fillStyle=mg;
      const cxm=bx+bw/2,fw=Math.max(2,Math.abs(mx-cxm));g.beginPath();g.roundRect?g.roundRect(Math.min(mx,cxm),by,fw,9,4.5):g.rect(Math.min(mx,cxm),by,fw,9);g.fill();
      g.fillStyle='#fff';g.beginPath();g.arc(mx,by+4.5,5.5,0,6.283);g.fill();g.fillStyle='#ffd54a';g.beginPath();g.arc(mx,by+4.5,3.2,0,6.283);g.fill();
      g.restore()};
    const showCard=w=>{
      const c=$('#tgcard',el);if(!c)return;
      const two=mode==='two';
      const t=two?(w>0?'اللاعب ١ كسب':'اللاعب ٢ كسب'):(w>0?'كسبت!':'الكمبيوتر كسب');
      const tcol=two?'#ffd54a':(w>0?'#69f0ae':'#ff8a80');
      const l1=two?('شدّ الحبل ناحية '+(w>0?'اللاعب ١':'اللاعب ٢')):(w>0?'شدّيت الحبل ناحيتك':'الكمبيوتر شدّ الحبل ناحيته');
      const l2=two?('دوسات لاعب ١: '+plTap(taps)):('دوساتك: '+plTap(taps));
      const l3=two?('دوسات لاعب ٢: '+plTap(taps2)):('خلصت في '+fmtSec(secs));
      const l4=two?('الماتش خلص في '+fmtSec(secs)):('أحسن سلسلة عندك: '+plWin(store.get('tgbest',0)));
      cardInfo={t:t,l1:l1,l2:l2,l3:l3,l4:l4,s:l1+' · '+l2+' · '+l3+' · '+l4};
      c.style.display='';
      c.style.textAlign='center';c.style.padding='12px 8px';
      c.innerHTML='<div style="font-size:20px;font-weight:800;color:'+tcol+'">'+t+'</div>'
        +'<div style="font-size:15px;margin-top:6px">'+l1+'</div>'
        +'<div style="font-size:13.5px;margin-top:3px">'+l2+'</div>'
        +'<div style="font-size:13.5px;margin-top:2px">'+l3+'</div>'
        +'<div style="font-size:12.5px;color:#bda9ff;margin-top:3px">'+l4+'</div>'
        +'<div style="display:flex;gap:8px;margin-top:12px">'
        +'<button class="btn" id="tgA" style="flex:1 1 0;white-space:nowrap;font-size:15px;padding:11px">العب تاني</button>'
        +'<button class="btn alt" id="tgSh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:11px">شارك نتيجتك</button>'
        +'</div>';
      const a=$('#tgA',el);if(a)a.onclick=menu;
      const sh=$('#tgSh',el);if(sh)sh.onclick=()=>shareResult('tug','شد الحبل · '+cardInfo.s);
      try{c.scrollIntoView({block:'center'})}catch(e){}
    };
    const end=w=>{over=true;win=w;
      if(go)secs=(performance.now()-t0)/1000;
      if(mode!=='two'&&w>0){const s=store.get('tgstreak',0)+1;store.set('tgstreak',s);if(s>store.get('tgbest',0))store.set('tgbest',s);store.set('tgwins',store.get('tgwins',0)+1)}
      else if(mode!=='two'){store.set('tgstreak',0)}
      showCard(w);
      const tm=$('#tm',el);if(tm)tm.textContent='خلصت!';
      hud();beep(w>0?900:200,.2);
      if(stopL)stopL();if(stopA)stopA();};
    const pull=d=>{if(over||!go)return;pos+=d;
      if(d>0){taps++;lp=7;for(let i=0;i<3;i++)dust.push({x:60+Math.random()*30,y:H*.72+Math.random()*10,r:1.5+Math.random()*2.5,l:18})}
      else{taps2++;rp=7;for(let i=0;i<3;i++)dust.push({x:W-60-Math.random()*30,y:H*.72+Math.random()*10,r:1.5+Math.random()*2.5,l:18})}
      beep(d>0?600:500,.02);if(pos>=LIM)end(1);else if(pos<=-LIM)end(-1)};
    const dn=(id,f)=>listen($(id,el),'pointerdown',e=>{e.preventDefault();f()});dn('#pa',()=>pull(1));if(mode==='two')dn('#pb',()=>pull(-1));
    stopL=every(16,()=>{if(!cv.isConnected){if(stopL)stopL();if(stopA)stopA();return}
      tk++;if(lp>0)lp--;if(rp>0)rp--;if(shake>0)shake--;dust.forEach(d=>{d.x+=(Math.random()-.5)*1.2;d.y-=.5;d.l--});dust=dust.filter(d=>d.l>0);draw();if(tk%8===0)hud()});
    let c=3;const tm0=$('#tm',el);if(tm0)tm0.textContent='٣...';
    const cd=every(700,()=>{if(!cv.isConnected){cd();return}
      c--;if(c>0){const e=$('#tm',el);if(e)e.textContent=['','١...','٢...'][c]}else{cd();go=true;t0=performance.now();const e=$('#tm',el);if(e)e.textContent='يلا! دوس دوس دوس!';hud();
        if(mode!=='two'){const rate=mode==='bot1'?4.2:6.5;stopA=every(60,()=>{if(over||!cv.isConnected){if(stopA)stopA();return}if(Math.random()<rate*.06)pull(-1)})}}});
    window.__tg=()=>({pos:()=>pos,over:()=>over,go:()=>go,pull,taps:()=>taps,taps2:()=>taps2,secs:()=>secs,win:()=>win,mode:()=>mode,
      info:()=>cardInfo,end:w=>end(w),toMenu:()=>menu(),best:()=>store.get('tgbest',0),streak:()=>store.get('tgstreak',0),wins:()=>store.get('tgwins',0),
      card:()=>{const e=$('#tgcard',el);return !!(e&&e.style.display!=='none')},
      cardText:()=>{const e=$('#tgcard',el);return e?e.textContent.replace(/\s+/g,' ').trim():''}});
    hud();draw()};
  menu();
});
