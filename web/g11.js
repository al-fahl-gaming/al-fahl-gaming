/* ===== نيم (Nim) ضد بوت ===== */
add('nim','نيم','🪵','ألعاب ذكاء','آخر واحد ياخد عود يكسب — ٣ مستويات للبوت وزرار مساعدة يوريك الحركة الصح',el=>{
  const LVN={easy:'سهل',mid:'عادي',hard:'صعب'};
  let lv=store.get('nimlv','mid');if(!LVN[lv])lv='mid';
  const R0=store.get('nimrec',null)||{};
  const REC={w:R0.w||0,l:R0.l||0,streak:R0.streak||0,best:R0.best||0};
  let P=[3,5,7],turn=1,busy=false,over=0,hint=null,note='',auto=true;
  const msg=()=>{if(over===1)return 'كسبت! خدت آخر عود';if(over===-1)return 'البوت خد آخر عود';if(note)return note;return turn===1?'دورك: دوس على أي عود عشان تاخده هو واللي بعده':'البوت بيفكر...'};
  const optimal=()=>{
    const x=P[0]^P[1]^P[2];
    if(x){for(let i=0;i<3;i++){const t=P[i]^x;if(t<P[i])return {i,t}}}
    let bi=0;for(let i=1;i<3;i++){if(P[i]>P[bi])bi=i}
    return P[bi]?{i:bi,t:P[bi]-1}:null;
  };
  const draw=()=>{
    el.innerHTML=`<div class="row">${['easy','mid','hard'].map(k=>`<button class="tab ${lv===k?'on':''}" data-lv="${k}">${LVN[k]}</button>`).join('')}</div>
    <div class="panel row" style="justify-content:space-around;font-size:14px"><span class="good">فوز <b>${REC.w}</b></span><span class="bad">خسارة <b>${REC.l}</b></span><span class="gold">سلسلة <b>${REC.streak}</b></span><span>الأفضل <b>${REC.best}</b></span></div>
    <div class="panel" id="nmsg" style="text-align:center;min-height:44px;display:flex;align-items:center;justify-content:center">${msg()}</div>
    <div class="nm">${P.map((n,i)=>`<div class="nr"><span class="muted" style="font-size:12px;min-width:46px;display:inline-block">صف ${i+1} · ${n}</span>${Array.from({length:n},(_,k)=>`<button class="st" data-r="${i}" data-k="${k}"${(hint&&hint.i===i&&k===hint.t)?' style="outline:3px solid #ffd93d;outline-offset:2px"':''}></button>`).join('')||'<span class="muted" style="font-size:12px">خلص</span>'}</div>`).join('')}</div>
    ${over?'':'<div class="row" style="margin-top:8px"><button class="btn sm" id="nw" style="flex:1 1 0;white-space:nowrap">لعبة جديدة</button><button class="btn sm alt" id="nh" style="flex:1 1 0;white-space:nowrap">مساعدة</button></div>'}
    <div id="nres"></div>`;
    $$('[data-lv]',el).forEach(b=>b.onclick=()=>{lv=b.dataset.lv;store.set('nimlv',lv);draw()});
    const nwB=$('#nw');if(nwB)nwB.onclick=()=>{P=[3,5,7];turn=1;over=0;busy=false;hint=null;note='';draw()};
    const nhB=$('#nh');if(nhB)nhB.onclick=doHint;
    $$('.st',el).forEach(b=>b.onclick=()=>take(+b.dataset.r,+b.dataset.k));
    if(over){
      const w=over===1;
      const box=$('#nres');
      if(box)box.innerHTML='<div class="panel" style="text-align:center;border:1px solid '+(w?'#4dff8766':'#ff8a8a66')+'"><div class="big '+(w?'good':'bad')+'">'+(w?'كسبت الجولة':'البوت كسب الجولة')+'</div><div class="muted">فوز '+REC.w+' · خسارة '+REC.l+' · أطول سلسلة '+REC.best+'</div><div class="row" style="margin-top:9px"><button class="btn sm" id="ag" style="flex:1 1 0;white-space:nowrap">لعبة جديدة</button><button class="btn sm" id="sh" style="flex:1 1 0;white-space:nowrap">شارك</button></div></div>';
      const ag=$('#ag');if(ag)ag.onclick=()=>{P=[3,5,7];turn=1;over=0;busy=false;hint=null;note='';draw()};
      const sh=$('#sh');if(sh)sh.onclick=()=>shareResult('nim','كسبت البوت في «نيم» على الفحل جيمنج — سلسلة '+REC.streak);
      later(60,()=>{if(box&&box.scrollIntoView)box.scrollIntoView({block:'center'})});
    }
  };
  const finish=who=>{
    over=who;turn=0;
    if(who===1){REC.w++;REC.streak++;if(REC.streak>REC.best)REC.best=REC.streak;beep(900,.25)}
    else{REC.l++;REC.streak=0;beep(200,.3)}
    store.set('nimrec',REC);
    draw();
  };
  const botMove=()=>{
    if(over||turn!==-1)return false;
    const rnd=lv==='easy'?0.45:(lv==='mid'?0.85:1);
    let mv=null;
    if(Math.random()<rnd)mv=optimal();
    if(!mv){const cand=[0,1,2].filter(j=>P[j]);if(!cand.length)return false;const i=pick(cand);mv={i,t:rand(P[i])}}
    P[mv.i]=mv.t;beep(350,.05);note='';hint=null;
    if(P.every(v=>!v)){finish(-1);return true}
    turn=1;draw();return true;
  };
  const take=(r,k)=>{
    if(busy||over||turn!==1)return false;
    if(k<0||k>=P[r])return false;
    P[r]=k;beep(500,.05);hint=null;note='';
    if(P.every(v=>!v)){finish(1);return true}
    turn=-1;draw();
    if(auto){busy=true;later(700,()=>{busy=false;if(alive())botMove()})}
    return true;
  };
  const hintMove=()=>{
    if(over||turn!==1)return null;
    const x=P[0]^P[1]^P[2];
    if(!x)return null;
    for(let i=0;i<3;i++){const t=P[i]^x;if(t<P[i])return {i,t}}
    return null;
  };
  const doHint=()=>{
    if(over)return;
    const m=hintMove();
    hint=m;
    if(m)note='خد من صف '+(m.i+1)+' لحد ما يفضل '+m.t+' عود — كده تسيب للبوت وضع خسران';
    else note='مفيش حركة مضمونة دلوقتي — خد أي عود وحاول تصلّح الوضع';
    beep(m?600:300,.07);
    draw();
  };
  draw();
  window.__nim=()=>({piles:()=>P.slice(),turn:()=>turn,over:()=>over,lv:()=>lv,rec:()=>({w:REC.w,l:REC.l,streak:REC.streak,best:REC.best}),
    take,bot:botMove,hintMove,doHint,hint:()=>hint,note:()=>note,optimal,
    setAuto:(v)=>{auto=!!v},auto:()=>auto,
    setPiles:(a)=>{P=[a[0],a[1],a[2]];turn=1;over=0;busy=false;hint=null;note='';draw()},
    res:()=>{const r=$('#nres');return r?r.textContent.trim():''},
    msg:()=>{const m=$('#nmsg');return m?m.textContent.trim():''}});
});

/* ===== غمر الألوان ===== */
add('flood','غمر الألوان','🌊','ألعاب ذكاء','لوّن الشبكة كلها بلون واحد',el=>{
  const C=['#e53935','#fdd835','#43a047','#1e88e5','#8e24aa','#fb8c00'],S=10,MAX=20;
  const start=()=>{const g=Array.from({length:S},()=>Array.from({length:S},()=>rand(6)));let mv=0,an=[],won=false,lost=false,tk=0;
    const flood=c=>{const o=g[0][0];if(o===c)return false;const st=[[0,0]],seen=new Set(['0,0']);an=[];while(st.length){const[i,j]=st.pop();g[i][j]=c;an.push([i,j,0]);for(const[di,dj]of[[1,0],[-1,0],[0,1],[0,-1]]){const a=i+di,b=j+dj;if(a<0||b<0||a>=S||b>=S||seen.has(a+','+b)||g[a][b]!==o)continue;seen.add(a+','+b);st.push([a,b])}}return true};
    el.innerHTML=`<div class="panel"><div class="muted">لوّن من الركن اللي فوق ناحية الشمال عشان الشبكة كلها تبقى لون واحد في ${MAX} حركة</div><b id="flm" class="gold">0 / ${MAX}</b></div><canvas id="cv" width="300" height="300" style="width:100%;max-width:320px;display:block;margin:0 auto;background:#0d0a1e;border-radius:12px;touch-action:none"></canvas><div class="row" id="cbr" style="justify-content:center;gap:6px;flex-wrap:wrap;margin-top:8px">${C.map((c,i)=>`<button class="cb" data-c="${i}" style="width:42px;height:42px;border-radius:50%;border:3px solid rgba(255,255,255,.45);background:${c};box-shadow:0 3px 0 rgba(0,0,0,.4),inset 0 -3px 6px rgba(0,0,0,.35),inset 0 3px 6px rgba(255,255,255,.35)"></button>`).join('')}</div><button class="btn alt" id="nw">لعبة جديدة</button>`;
    const cv=$('#cv'),g2=cv.getContext('2d'),CS=300/S;
    const state=()=>{const win=g.every(r=>r.every(v=>v===g[0][0])),lose=!win&&mv>=MAX;return{win,lose}};
    const label=()=>{const{win,lose}=state();won=win;lost=lose;const m=$('#flm');if(m){m.className=win?'good':lose?'bad':'gold';m.textContent=win?('كسبت! 🎉 في '+mv+' حركة'):lose?'خسرت 😅':mv+' من '+MAX}};
    const draw=()=>{g2.clearRect(0,0,300,300);const bg=g2.createLinearGradient(0,0,300,300);bg.addColorStop(0,'#150f2e');bg.addColorStop(1,'#0a0718');g2.fillStyle=bg;g2.fillRect(0,0,300,300);
      for(let i=0;i<S;i++)for(let j=0;j<S;j++){const a=an.find(x=>x[0]===i&&x[1]===j);const sc=a?1-Math.min(.45,a[2]/12):1;
        const x=j*CS+2,y=i*CS+2,w=CS-4,h=CS-4,cx=x+w/2,cy=y+h/2;g2.save();g2.translate(cx,cy);g2.scale(sc,sc);g2.translate(-cx,-cy);
        const col=C[g[i][j]];const gr=g2.createLinearGradient(x,y,x,y+h);gr.addColorStop(0,'rgba(255,255,255,.45)');gr.addColorStop(.18,col);gr.addColorStop(1,'rgba(0,0,0,.35)');
        g2.fillStyle=col;g2.beginPath();g2.roundRect?g2.roundRect(x,y,w,h,6):g2.rect(x,y,w,h);g2.fill();
        g2.fillStyle=gr;g2.beginPath();g2.roundRect?g2.roundRect(x,y,w,h,6):g2.rect(x,y,w,h);g2.fill();
        g2.fillStyle='rgba(255,255,255,.22)';g2.beginPath();g2.roundRect?g2.roundRect(x+2,y+2,w-4,h*.32,4):g2.rect(x+2,y+2,w-4,h*.32);g2.fill();
        g2.restore()}
      const cur=g[0][0],seenR=new Set(['0,0']),stR=[[0,0]],reg=[];
      while(stR.length){const[i,j]=stR.pop();reg.push([i,j]);for(const[di,dj]of[[1,0],[-1,0],[0,1],[0,-1]]){const a=i+di,b=j+dj;if(a<0||b<0||a>=S||b>=S||seenR.has(a+','+b)||g[a][b]!==cur)continue;seenR.add(a+','+b);stR.push([a,b])}}
      g2.strokeStyle='rgba(255,255,255,.9)';g2.lineWidth=2.6;g2.shadowColor='rgba(255,255,255,.6)';g2.shadowBlur=9;g2.beginPath();
      reg.forEach(([i,j])=>{const x=j*CS,y=i*CS;if(!seenR.has((i-1)+','+j)){g2.moveTo(x,y);g2.lineTo(x+CS,y)}if(!seenR.has((i+1)+','+j)){g2.moveTo(x,y+CS);g2.lineTo(x+CS,y+CS)}if(!seenR.has(i+','+(j-1))){g2.moveTo(x,y);g2.lineTo(x,y+CS)}if(!seenR.has(i+','+(j+1))){g2.moveTo(x+CS,y);g2.lineTo(x+CS,y+CS)}});
      g2.stroke();g2.shadowBlur=0;
      g2.strokeStyle='rgba(255,255,255,.35)';g2.lineWidth=1.4;g2.setLineDash([5,4]);g2.strokeRect(1,1,298,298);g2.setLineDash([]);
      g2.strokeStyle='rgba(255,255,255,.55)';g2.lineWidth=1.6;g2.setLineDash([5,4]);g2.strokeRect(1,1,298,298);g2.setLineDash([])};
    const refresh=()=>{$$('.cb',el).forEach(b=>{b.disabled=won||lost;b.style.opacity=won||lost?'.35':'1'});label()};
    const act=c=>{if(won||lost)return;if(flood(c)){mv++;beep(500,.04)}label();refresh();draw()};
    $$('.cb',el).forEach(b=>b.onclick=()=>act(+b.dataset.c));
    $('#nw').onclick=start;
    every(16,()=>{tk++;an.forEach(a=>a[2]++);an=an.filter(a=>a[2]<12);draw()});
    window.__fl=()=>({g:()=>g.map(r=>r.slice()),flood:act,mv:()=>mv,over:()=>{const s=state();return s.win||s.lose},win:()=>state().win});
    label();refresh();draw()};
  start();
});

/* ===== برج الطوب (Stack) ===== */
add('stack','برج الطوب','🏗️','ألعاب أركيد','وقّف الطوبة فوق اللي قبلها وطلّع البرج',el=>{
  const W=640,H=620,TAU=6.2831853,AXL=120,AXR=520,W0=124,BH=26,BASE=H-96;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let lv=[],cx=AXL,cw=W0,dir=1,sp=170,over=false,floors=0,combo=0,cam=0,gt=0,loopOn=true,last=Date.now(),
      cuts=[],sparks=[],flash=0,shake=0,popT=0,popTxt='',perfect=0;
  let best=store.get('stackbest',0)||0;

  el.innerHTML=`<div class="panel row" style="justify-content:space-around;gap:4px"><span>الطوابق <b class="gold big" id="stf">0</b></span><span class="gold">أحسن <b class="big" id="stb">${best}</b></span><span>دقة <b class="big" id="stp">0</b></span></div>
  <div class="row"><canvas id="stc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0a1220;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <button class="btn" id="std">ثبّت الطوبة</button>
  <div class="panel" style="text-align:center;font-size:13px">دوس على الزرار أو على الشاشة وقت ما الطوبة تيجي فوق اللي قبلها</div>`;
  const cv=$('#stc'),g=cv.getContext('2d');

  const bgc=document.createElement('canvas');bgc.width=W;bgc.height=H;
  (()=>{const b=bgc.getContext('2d');
    const sky=b.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#0a1730');sky.addColorStop(.5,'#16304f');sky.addColorStop(1,'#2b5273');
    b.fillStyle=sky;b.fillRect(0,0,W,H);
    for(let i=0;i<120;i++){b.fillStyle='rgba(255,255,255,'+rr(.15,.85).toFixed(2)+')';b.beginPath();b.arc(rr(0,W),rr(0,H*.55),rr(.5,1.7),0,TAU);b.fill()}
    const mg=b.createRadialGradient(W*.8,H*.16,10,W*.8,H*.16,120);mg.addColorStop(0,'rgba(255,248,214,.9)');mg.addColorStop(.5,'rgba(255,248,214,.25)');mg.addColorStop(1,'rgba(255,248,214,0)');
    b.fillStyle=mg;b.fillRect(0,0,W,H);
    b.fillStyle='#fff8e0';b.beginPath();b.arc(W*.8,H*.16,34,0,TAU);b.fill();
    // مدينة
    let x=0;
    while(x<W){const bw=rr(34,76),bh=rr(70,240);b.fillStyle='rgba(10,24,42,'+rr(.55,.9).toFixed(2)+')';b.fillRect(x,H-160-bh,bw,bh+160);
      for(let wy=H-150-bh;wy<H-170;wy+=16){for(let wx=x+6;wx<x+bw-6;wx+=13){if(Math.random()<.45){b.fillStyle='rgba(255,220,130,'+rr(.25,.8).toFixed(2)+')';b.fillRect(wx,wy,4,6)}}}
      x+=bw+rr(4,14)}
    b.fillStyle='rgba(120,190,255,.08)';b.fillRect(0,H-140,W,140);
  })();

  const upd=()=>{const a=$('#stf',el);if(a)a.textContent=floors;const b=$('#stb',el);if(b)b.textContent=Math.max(best,floors);const c=$('#stp',el);if(c)c.textContent=perfect};

  const reset=()=>{lv=[{x:(AXR+AXL)/2-W0/2,w:W0,hue:200}];cx=AXL;cw=W0;dir=1;sp=170;over=false;floors=0;combo=0;cam=0;cuts=[];sparks=[];flash=0;shake=0;popT=0;perfect=0;upd()};

  const hue=()=>200+lv.length*11;

  const box=(x,y,w,h,hu,top)=>{
    const d=Math.min(26,w*0.16);
    // الوش الأمامي
    const fg=g.createLinearGradient(0,y,0,y+h);fg.addColorStop(0,'hsl('+hu+',62%,58%)');fg.addColorStop(1,'hsl('+hu+',62%,40%)');
    g.fillStyle=fg;g.fillRect(x,y,w,h);
    // الجنب اليمين
    g.fillStyle='hsl('+hu+',52%,34%)';
    g.beginPath();g.moveTo(x+w,y);g.lineTo(x+w+d*0.7,y-d*0.42);g.lineTo(x+w+d*0.7,y+h-d*0.42);g.lineTo(x+w,y+h);g.closePath();g.fill();
    if(top){
      g.fillStyle='hsl('+hu+',68%,72%)';
      g.beginPath();g.moveTo(x,y);g.lineTo(x+w,y);g.lineTo(x+w+d*0.7,y-d*0.42);g.lineTo(x+d*0.7,y-d*0.42);g.closePath();g.fill();
      g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=2;
      g.beginPath();g.moveTo(x,y);g.lineTo(x+w,y);g.stroke();
    }
    g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=1;g.strokeRect(x,y,w,h);
  };

  const draw=()=>{
    g.save();
    if(shake>0)g.translate(rr(-1,1)*shake*5,rr(-1,1)*shake*5);
    g.drawImage(bgc,0,0);
    cam=Math.max(0,(lv.length-6)*BH);
    const base=BASE+cam*0.35;
    for(let i=0;i<lv.length;i++){
      const b=lv[i],y=base-i*BH;
      if(y>H+40||y<-60)continue;
      box(b.x,y,b.w,BH,b.hue||(200+i*11),i===lv.length-1||i>lv.length-4);
    }
    for(const c of cuts){g.save();g.translate(c.x+c.w/2,c.y);g.rotate(c.rot);box(-c.w/2,0,c.w,BH,c.hue,true);g.restore()}
    for(const s of sparks){g.fillStyle=s.col;g.globalAlpha=Math.max(0,s.life);g.beginPath();g.arc(s.x,s.y,s.r,0,TAU);g.fill();g.globalAlpha=1}
    if(!over){
      const y=base-(lv.length)*BH;
      box(cx,y,cw,BH,hue(),true);
      g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=2;g.setLineDash([6,6]);
      g.beginPath();g.moveTo(cx,y-BH*0.42);g.lineTo(cx+cw,y-BH*0.42);g.stroke();g.setLineDash([]);
    }
    if(flash>0){g.fillStyle='rgba(255,235,150,'+(flash*0.35).toFixed(3)+')';g.fillRect(0,0,W,H)}
    g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
    if(popT>0){
      g.font='bold 34px system-ui,-apple-system,sans-serif';
      g.fillStyle='rgba(255,225,120,'+Math.min(1,popT).toFixed(2)+')';
      g.fillText(popTxt,W/2,150);
    }
    if(over){
      g.fillStyle='rgba(8,16,26,.66)';g.fillRect(0,0,W,H);
      g.fillStyle='#fff';g.font='bold 40px system-ui,-apple-system,sans-serif';
      g.fillText('وقعت الطوبة!',W/2,H/2-70);
      g.fillStyle='#ffe08a';g.font='bold 34px system-ui,-apple-system,sans-serif';
      g.fillText('برجك '+floors+' طابق',W/2,H/2-8);
      g.fillStyle='#cfd8e6';g.font='bold 24px system-ui,-apple-system,sans-serif';
      g.fillText('أحسن برج '+Math.max(best,floors),W/2,H/2+44);
      const tw=g.measureText('العب تاني').width+52;
      g.fillStyle='rgba(255,255,255,.93)';g.beginPath();
      if(g.roundRect)g.roundRect(W/2-tw/2,H/2+92,tw,52,26);else g.rect(W/2-tw/2,H/2+92,tw,52);
      g.fill();
      g.fillStyle='#0d2b20';g.font='bold 28px system-ui,-apple-system,sans-serif';
      g.fillText('العب تاني',W/2,H/2+119);
    }
    g.restore();
  };

  const drop=()=>{
    if(over)return;
    const p=lv[lv.length-1];
    const l=Math.max(cx,p.x),r=Math.min(cx+cw,p.x+p.w),ov=r-l;
    if(ov<=2){over=true;shake=1;beep(180,.3);buzz(60);best=Math.max(best,floors);store.set('stackbest',best);upd();draw();return}
    let nx=l,nw=ov,perf=false;
    if(Math.abs(cx-p.x)<=6){nx=p.x;nw=p.w;perf=true}
    // القطعة اللي بتقع
    if(cx<p.x){cuts.push({x:cx,y:BASE+cam*0.35-lv.length*BH,w:p.x-cx,vx:-60,vy:-40,rot:0,rotv:-2.4,hue:hue()})}
    else if(cx+cw>p.x+p.w){cuts.push({x:p.x+p.w,y:BASE+cam*0.35-lv.length*BH,w:cx+cw-(p.x+p.w),vx:60,vy:-40,rot:0,rotv:2.4,hue:hue()})}
    lv.push({x:nx,w:nw,hue:hue()});
    floors++;cw=nw;cx=dir>0?AXL:AXR-nw;
    sp=Math.min(520,170+floors*13);
    if(perf){perfect++;combo++;flash=.8;popTxt=combo>1?'دقة! ×'+combo:'دقة!';popT=1.1;
      for(let i=0;i<14;i++)sparks.push({x:nx+rr(0,nw),y:BASE+cam*0.35-(lv.length-1)*BH+rr(-8,8),vx:rr(-90,90),vy:rr(-180,-40),r:rr(1.5,3.5),life:1,col:'#ffe08a'});
      beep(920,.09);
    }else{combo=0;beep(480,.05)}
    upd();draw();
  };

  const step=(dt)=>{
    if(!loopOn)return;
    gt+=dt;
    if(flash>0)flash=Math.max(0,flash-dt*2);
    if(shake>0)shake=Math.max(0,shake-dt*2.4);
    if(popT>0)popT=Math.max(0,popT-dt*1.1);
    for(const c of cuts){c.x+=c.vx*dt;c.y+=c.vy*dt;c.vy+=1400*dt;c.rot+=c.rotv*dt}
    cuts=cuts.filter(c=>c.y<H+80);
    for(const s of sparks){s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy+=700*dt;s.life-=dt*1.4}
    sparks=sparks.filter(s=>s.life>0);
    if(over)return;
    cx+=dir*sp*dt;
    if(cx+cw>=AXR){cx=AXR-cw;dir=-1}
    if(cx<=AXL){cx=AXL;dir=1}
  };

  cv.addEventListener('pointerdown',e=>{if(e.cancelable)e.preventDefault();if(over){reset();return}drop()});
  $('#std',el).onclick=()=>{if(over){reset();return}drop()};

  reset();draw();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-last)/1000);last=nn;step(dt);draw()});

  window.__st={state:()=>over?'over':'play',floors:()=>floors,x:()=>cx,w:()=>cw,spd:()=>sp,blocks:()=>lv.map(b=>({x:b.x,w:b.w})),
    drop,reset,perfect:()=>perfect,step:(k)=>{for(let i=0;i<(k||1);i++)step(1/60)},render:draw,
    setX:(v)=>{cx=v},off:()=>{loopOn=false},run:()=>{loopOn=true;last=Date.now()}};
});
