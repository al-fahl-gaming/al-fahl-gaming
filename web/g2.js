/* ===== 4 في صف ===== */
add('c4','أربعة في صف','🔴','ألعاب ذكاء','Connect 4',el=>{
  if(!document.getElementById('c4css')){
    const st=document.createElement('style');st.id='c4css';st.textContent=`
    .c4bar{text-align:center;padding:10px 12px;border-radius:16px;background:linear-gradient(160deg,#ffffff1c,#ffffff08);border:1px solid #ffffff1f;box-shadow:0 5px 16px #0006;font-size:14.5px;color:#e8ddff;min-height:22px;line-height:1.4}
    .c4menu{display:flex;flex-direction:column;gap:9px;margin-top:10px}
    .c4menu button{border:0;border-radius:15px;padding:15px;font-size:15.5px;font-weight:800;font-family:inherit;color:#1a0d00;background:linear-gradient(90deg,#ffd54a,#ff9100);box-shadow:0 4px 0 #b36200}
    .c4menu button.alt{background:#ffffff1f;color:#fff;box-shadow:0 4px 0 #0005}
    .c4menu button:active{transform:translateY(3px);box-shadow:0 1px 0 #0005}
    .c4btns{display:flex;flex-wrap:nowrap;gap:6px;justify-content:center;margin:10px 0 2px}
    .c4btns button{flex:1 1 0;min-width:0;white-space:nowrap;border:0;border-radius:12px;padding:11px 4px;font-size:13px;font-weight:800;font-family:inherit;color:#fff;background:#ffffff1f;box-shadow:0 3px 0 #0005}
    .c4btns button:active{transform:translateY(2px);box-shadow:0 1px 0 #0005}
    #c4c{display:block;margin:10px auto 0;border-radius:16px;touch-action:manipulation;box-shadow:0 12px 28px #000b}
    `;document.head.appendChild(st)}
  const R=6,C=7;
  el.innerHTML=`<div class="panel"><div class="big">اختار الوضع</div><div class="muted">وصّل ٤ قطع في صف واحد</div></div><div class="c4menu"><button data-m="pce">ضد الموبايل (سهل) 🙂</button><button data-m="pc">ضد الموبايل (صعب) 🤖</button><button class="alt" data-m="fr">ضد صاحبي 👫</button></div>`;
  $$('button[data-m]',el).forEach(b=>listen(b,'click',()=>play(b.dataset.m)));
  function play(mode){
    let g,t,win,anim=null,cv=null,c=null,BS=332,frame=15,cell=43,DPR=1,onR=null,winLine=null;
    const reset=()=>{g=Array.from({length:R},()=>Array(C).fill(0));t=1;win=0;anim=null;winLine=null};
    const drop=(gr,col,p)=>{for(let r=R-1;r>=0;r--)if(!gr[r][col]){gr[r][col]=p;return r}return -1};
    const chk=(gr,p)=>{for(let r=0;r<R;r++)for(let col=0;col<C;col++)for(const [dr,dc] of [[0,1],[1,0],[1,1],[1,-1]]){let k=0;for(;k<4;k++){const rr=r+dr*k,cc=col+dc*k;if(rr<0||rr>=R||cc<0||cc>=C||gr[rr][cc]!==p)break}if(k===4)return true}return false};
    const line=(gr,p)=>{for(let r=0;r<R;r++)for(let col=0;col<C;col++)for(const [dr,dc] of [[0,1],[1,0],[1,1],[1,-1]]){const a=[];for(let k=0;k<4;k++){const rr=r+dr*k,cc=col+dc*k;if(rr<0||rr>=R||cc<0||cc>=C||gr[rr][cc]!==p)break;a.push([rr,cc])}if(a.length===4)return a}return null};
    const evalB=gr=>{let s=0;const W=a=>{let x=0,y=0,e=0;for(const v of a){if(v===2)x++;else if(v===1)y++;else e++}if(x&&y)return 0;if(x===4)return 1000;if(y===4)return -1000;if(x===3&&e===1)return 12;if(x===2&&e===2)return 3;if(y===3&&e===1)return -14;if(y===2&&e===2)return -3;return 0};
      for(let r=0;r<R;r++)if(gr[r][3]===2)s+=3;for(let r=0;r<R;r++)for(let col=0;col<C;col++)for(const[dr,dc]of[[0,1],[1,0],[1,1],[1,-1]]){const a=[];for(let k=0;k<4;k++){const rr=r+dr*k,cc=col+dc*k;if(rr<0||rr>=R||cc<0||cc>=C)break;a.push(gr[rr][cc])}if(a.length===4)s+=W(a)}return s};
    const order=[3,2,4,1,5,0,6];
    const mm=(gr,d,al,be,p)=>{if(chk(gr,2))return 100000+d;if(chk(gr,1))return -100000-d;const cols=order.filter(col=>!gr[0][col]);if(!cols.length)return 0;if(d===0)return evalB(gr);
      if(p===2){let b=-1e9;for(const col of cols){drop(gr,col,2);const v=mm(gr,d-1,al,be,1);for(let r=0;r<R;r++)if(gr[r][col]){gr[r][col]=0;break}b=Math.max(b,v);al=Math.max(al,b);if(al>=be)break}return b}
      else{let b=1e9;for(const col of cols){drop(gr,col,1);const v=mm(gr,d-1,al,be,2);for(let r=0;r<R;r++)if(gr[r][col]){gr[r][col]=0;break}b=Math.min(b,v);be=Math.min(be,b);if(al>=be)break}return b}};
    const ai=()=>{const cols=order.filter(col=>!g[0][col]);if(!cols.length)return;let best=-1e9,ch=cols[0];const h=g.map(r=>[...r]);
      if(mode==='pce'&&Math.random()<.4){mv(cols[Math.floor(Math.random()*cols.length)]);return}
      for(const col of cols){drop(h,col,2);const v=mm(h,mode==='pce'?2:5,-1e9,1e9,1)+Math.random()*.5;for(let r=0;r<R;r++)if(h[r][col]){h[r][col]=0;break}if(v>best){best=v;ch=col}}
      mv(ch)};
    const rr=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
    const measure=()=>{const host=cv.parentElement,pw=host?host.clientWidth:0;BS=Math.max(258,Math.min(400,Math.round(pw||332)));frame=Math.round(BS*0.045);cell=(BS-frame*2)/C;DPR=Math.min(3,window.devicePixelRatio||1)};
    const cxy=(r,col)=>({x:frame+col*cell+cell/2,y:frame+r*cell+cell/2});
    const disc=(x,y,rad,p,glow)=>{
      c.save();
      if(glow){c.shadowColor=p===1?'rgba(255,82,82,.95)':'rgba(255,213,74,.95)';c.shadowBlur=16}
      else{c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=6;c.shadowOffsetY=2}
      const g1=c.createRadialGradient(x-rad*0.35,y-rad*0.4,rad*0.12,x,y,rad*1.05);
      if(p===1){g1.addColorStop(0,'#ff9a8f');g1.addColorStop(.45,'#f4433a');g1.addColorStop(1,'#9e1c14')}
      else{g1.addColorStop(0,'#fff3b0');g1.addColorStop(.45,'#ffc933');g1.addColorStop(1,'#b97900')}
      c.beginPath();c.arc(x,y,rad,0,Math.PI*2);c.fillStyle=g1;c.fill();c.restore();
      c.beginPath();c.arc(x,y,rad,0,Math.PI*2);c.strokeStyle=p===1?'rgba(255,255,255,.28)':'rgba(255,255,255,.35)';c.lineWidth=Math.max(1,rad*0.10);c.stroke();
      c.beginPath();c.arc(x-rad*0.30,y-rad*0.34,rad*0.30,0,Math.PI*2);c.fillStyle='rgba(255,255,255,.42)';c.fill();
    };
    const paint=()=>{
      if(!cv||!cv.isConnected)return;
      measure();
      const H=frame*2+cell*R;
      const S=Math.round(BS*DPR),SH=Math.round(H*DPR);
      if(cv.width!==S||cv.height!==SH){cv.width=S;cv.height=SH}
      cv.style.width=BS+'px';cv.style.height=H+'px';
      c.setTransform(DPR,0,0,DPR,0,0);
      c.clearRect(0,0,BS,H);
      const fg=c.createLinearGradient(0,0,BS,H);
      fg.addColorStop(0,'#2b4bb0');fg.addColorStop(.45,'#16307d');fg.addColorStop(1,'#0d1f55');
      rr(0,0,BS,H,BS*0.05);c.fillStyle=fg;c.fill();
      const gl=c.createLinearGradient(0,0,0,H);gl.addColorStop(0,'rgba(255,255,255,.16)');gl.addColorStop(.25,'rgba(255,255,255,0)');
      rr(0,0,BS,H,BS*0.05);c.fillStyle=gl;c.fill();
      const rad=cell*0.40;
      for(let r=0;r<R;r++)for(let col=0;col<C;col++){
        const {x,y}=cxy(r,col);
        c.beginPath();c.arc(x,y,rad*1.02,0,Math.PI*2);c.fillStyle='#0a1436';c.fill();
        c.beginPath();c.arc(x,y-rad*0.06,rad,0,Math.PI*2);c.fillStyle='#08102a';c.fill();
        c.beginPath();c.arc(x,y+rad*0.10,rad*0.98,0,Math.PI*2);c.fillStyle='rgba(255,255,255,.06)';c.fill();
      }
      const glowSet=new Set((winLine||[]).map(([r,col])=>r*C+col));
      for(let r=0;r<R;r++)for(let col=0;col<C;col++){
        const p=g[r][col];if(!p)continue;
        if(anim&&anim.r===r&&anim.col===col)continue;
        const {x,y}=cxy(r,col);
        disc(x,y,rad*0.94,p,glowSet.has(r*C+col));
      }
      if(anim){
        const e=anim.f/anim.n,ee=e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2;
        const {x,y}=cxy(anim.r,anim.col);
        const y0=frame-cell*0.9;
        disc(x,y0+(y-y0)*ee,rad*0.94,anim.p,false);
      }
      if(winLine){c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=Math.max(2,rad*0.16);
        for(const [r,col] of winLine){const {x,y}=cxy(r,col);c.beginPath();c.arc(x,y,rad*0.94,0,Math.PI*2);c.stroke()}}
      const bar=$('#c4msg');
      if(bar)bar.innerHTML=win?(win===3?'تعادل 🤝':'فاز '+(win===1?'🔴 الأحمر':'🟡 الأصفر')+' 🎉'):('الدور على '+(t===1?'🔴 الأحمر':'🟡 الأصفر'));
    };
    const step=a=>{if(!anim||anim!==a)return;a.f++;if(a.f>=a.n){anim=null;paint();return}paint();later(16,()=>step(a))};
    const mv=col=>{
      if(win)return;
      const r=drop(g,col,t);if(r<0)return;
      beep(450,.07);
      const a={col,r,p:t,f:0,n:9};anim=a;step(a);
      const wl=line(g,t);
      if(wl){win=t;winLine=wl}
      else if(g[0].every(x=>x))win=3;
      else t=t===1?2:1;
      if(win)beep(900,.25);
      paint();
      if(!win&&mode!=='fr'&&t===2)later(420,ai);
    };
    const onTap=e=>{
      if(!cv)return;const r0=cv.getBoundingClientRect();
      const x=(e.clientX-r0.left)*(BS/Math.max(1,r0.width));
      const col=Math.floor((x-frame)/cell);
      if(col<0||col>=C)return;
      if(mode!=='fr'&&t===2&&!win)return;
      mv(col);
    };
    const build=()=>{
      el.innerHTML=`<div class="c4bar" id="c4msg"></div><div><canvas id="c4c"></canvas></div>
        <div class="c4btns"><button id="c4r">لعبة جديدة</button><button id="c4m">الوضع</button></div>`;
      cv=$('#c4c');c=cv.getContext('2d');
      cv.addEventListener('click',onTap);
      listen($('#c4r'),'click',()=>{reset();paint()});
      listen($('#c4m'),'click',()=>openGame('c4'));
      if(onR)window.removeEventListener('resize',onR);
      onR=()=>paint();window.addEventListener('resize',onR);
      if(typeof onLeave==='function')onLeave(()=>{if(onR)window.removeEventListener('resize',onR)});
    };
    reset();build();paint();
    window.__c4=()=>({g:()=>g,t:()=>t,win:()=>win,mv,paint,mode:()=>mode,anim:()=>!!anim,
      cols:()=>order.filter(col=>!g[0][col]),
      line:()=>winLine});
  }
});

/* ===== حجر ورقة مقص ===== */
add('rps','حجر ورقة مقص','✊','ألعاب ذكاء','ماتش من 3 جولات، والكمبيوتر بيحاول يتعلم حركاتك',el=>{
  const W=640,H=680,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
    let best=store.get('rpsbest',0)||0;
  const TARGET=3;
  let pw=0,al=0,dr=0,streak=0,state='idle',pick=-1,opp=-1,res='',t0=0,gt=0,forceOpp=-1,loopOn=true,last=Date.now();
  let hist=[],results=[],read=0,lastRead=false,matchOver=false,lastPred=-1;
  el.innerHTML=`<div class="panel row" id="rhud" style="justify-content:space-around;gap:2px;font-size:14px;padding:8px 6px"></div>
  <div class="muted" id="rtgt" style="font-size:11.5px;text-align:center;margin:-2px 0 6px">أول واحد يكسب 3 جولات ياخد الماتش</div>
  <div class="row"><canvas id="rc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#241a45;border-radius:14px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas></div>
  <div id="rbtns" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:10px"><button class="btn sm" id="r0">حجر</button><button class="btn sm" id="r1">ورقة</button><button class="btn sm" id="r2">مقص</button></div>
  <div id="rend" style="margin-top:8px"></div>`;
const cv=$('#rc'),g=cv.getContext('2d');
  const hand=(kind,x,y,sc,rot)=>{
    g.save();g.translate(x,y);g.rotate(rot||0);g.scale(sc,sc);
    const sk=g.createLinearGradient(0,-70,0,70);sk.addColorStop(0,'#ffe3c2');sk.addColorStop(1,'#e5a06e');
    g.fillStyle=sk;g.strokeStyle='rgba(140,85,50,.5)';g.lineWidth=2.5;g.lineJoin='round';
    const rr2=(a,b,ww,hh,r)=>{g.beginPath();if(g.roundRect)g.roundRect(a,b,ww,hh,r);else g.rect(a,b,ww,hh);g.fill();g.stroke()};
    rr2(-22,40,44,34,12);
    if(kind===1){
      rr2(-34,-10,68,58,16);
      rr2(-32,-70,15,64,7);
      rr2(-14,-78,15,72,7);
      rr2(4,-74,15,68,7);
      rr2(22,-64,15,58,7);
      g.save();g.translate(-34,-2);g.rotate(-0.55);rr2(0,-8,15,56,7);g.restore();
    }else if(kind===2){
      rr2(-34,-6,68,56,16);
      g.save();g.translate(-13,-8);g.rotate(-0.30);rr2(-6,-74,16,76,8);g.restore();
      g.save();g.translate(6,-8);g.rotate(0.30);rr2(-10,-74,16,76,8);g.restore();
      rr2(14,0,22,26,10);
      g.save();g.translate(-26,10);g.rotate(-0.35);rr2(0,0,40,16,8);g.restore();
    }else{
      rr2(-36,-16,72,64,20);
      for(let i=0;i<4;i++){g.beginPath();g.arc(-25+i*17,-18,11,0,TAU);g.fill();g.stroke()}
      g.save();g.translate(-30,4);g.rotate(-0.28);rr2(0,0,46,18,9);g.restore();
      g.strokeStyle='rgba(150,95,60,.32)';g.lineWidth=2;
      g.beginPath();g.moveTo(-16,-2);g.lineTo(-16,20);g.stroke();
      g.beginPath();g.moveTo(6,-2);g.lineTo(6,20);g.stroke();
    }
    g.restore();
  };
  const pill=(x,y,txt,col,bg,size)=>{
    g.direction='rtl';
    g.font='bold '+(size||26)+'px system-ui,-apple-system,sans-serif';
    g.textAlign='center';g.textBaseline='middle';
    const tw=g.measureText(txt).width;
    g.fillStyle=bg;g.beginPath();
    const px=x-tw/2-18,py=y-(size||26)*0.78,pw=tw+36,ph=(size||26)*1.56;
    if(g.roundRect)g.roundRect(px,py,pw,ph,ph/2);else g.rect(px,py,pw,ph);
    g.fill();
    g.fillStyle=col;g.fillText(txt,x,y+2);
  };
  const counter=v=>(v+1)%3;
  const predict=()=>{
    if(!hist.length)return Math.floor(Math.random()*3);
    const rec=hist.slice(-6),sc=[0,0,0];
    rec.forEach(v=>{sc[v]+=1});
    const lm=hist[hist.length-1],lr=results[results.length-1];
    if(lr==='w')sc[lm]+=2.0;
    else if(lr==='l')sc[counter(lm)]+=1.6;
    let bv=-1,bi=0;
    for(let v=0;v<3;v++){if(sc[v]>bv){bv=sc[v];bi=v}}
    return bi;
  };
  const aiFor=()=>forceOpp>=0?forceOpp:counter(predict());
  const pips=(x,y,n,col)=>{
    for(let i=0;i<TARGET;i++){
      g.beginPath();g.arc(x+i*20,y,7,0,TAU);
      g.fillStyle=i<n?col:'rgba(255,255,255,.16)';g.fill();
    }
  };
  const draw=()=>{
    const bg=g.createRadialGradient(W/2,H/2,40,W/2,H/2,H*.75);bg.addColorStop(0,'#3a2b6b');bg.addColorStop(1,'#1b1436');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    g.strokeStyle='rgba(255,255,255,.10)';g.lineWidth=2;g.setLineDash([12,12]);g.beginPath();g.moveTo(40,H/2);g.lineTo(W-40,H/2);g.stroke();g.setLineDash([]);
    const glow=(x,y,c)=>{const gr=g.createRadialGradient(x,y,10,x,y,150);gr.addColorStop(0,c);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,150,0,TAU);g.fill()};
    glow(W/2,175,'rgba(120,180,255,.30)');
    glow(W/2,H-175,'rgba(255,210,90,.26)');
    const shakeAmt=(state==='shake')?Math.sin(gt*38)*0.16:0;
    const bounce=(state==='shake')?Math.sin(gt*38)*5:0;
    const pop=(state==='done')?1+0.14*Math.sin(Math.min(1,(gt-t0-0.95)/0.3)*Math.PI):1;
    const oy=210,my=H-205;
    if(state==='done'&&opp>=0)hand(opp,W/2,oy+bounce,1.22*pop,shakeAmt);
    else if(state==='shake')hand(0,W/2,oy+bounce,1.15,shakeAmt);
    else pill(W/2,oy,'؟','#cbb6ff','rgba(255,255,255,.10)',58);
    if(state==='done'&&pick>=0)hand(pick,W/2,my+bounce,1.22*pop,shakeAmt);
    else if(state==='shake')hand(0,W/2,my+bounce,1.15,-shakeAmt);
    else pill(W/2,my,'اختار','#ffe08a','rgba(255,255,255,.10)',28);
    if(state==='shake'){
      const n=Math.max(1,3-Math.floor((gt-t0)/0.32));
      const k=1-(((gt-t0)%0.32)/0.32)*0.25;
      g.save();g.globalAlpha=.9;
      pill(W/2,H/2,''+n,'#1b1436','rgba(255,224,138,.95)',Math.round(44*k));
      g.restore();
    }else if(state==='done'){
      const map={win:['كسبت الجولة','#0b3d1f','rgba(126,231,135,.95)'],lose:['خسرت الجولة','#4a0f12','rgba(255,120,120,.95)'],draw:['تعادل','#3a2f05','rgba(255,224,138,.95)']};
      const m2=map[res]||map.draw;
      const lbl=m2[0]+(lastRead?' · توقّع حركتك':'');
      pill(W/2,H/2,lbl,m2[1],m2[2],lastRead?22:28);
    }
    pill(W/2,40,'الكمبيوتر','#cdd7ff','rgba(255,255,255,.07)',18);
    pill(W/2,606,'إنت','#ffe08a','rgba(255,255,255,.07)',18);
    pips(W/2-20,74,al,'#ff9a9a');
    pips(W/2-20,632,pw,'#7ee787');
    const rs=results.slice(-8),n=rs.length;
    for(let i=0;i<n;i++){
      g.beginPath();g.arc(W/2-(n-1)*13+i*26,H-16,7,0,TAU);
      g.fillStyle=rs[i]==='w'?'#7ee787':(rs[i]==='l'?'#ff8a8a':'rgba(255,255,255,.30)');g.fill();
    }
  };
  const syncHud=()=>{
    const h2=$('#rhud');if(!h2)return;
    h2.innerHTML=`<span class="good">إنت <b class="big">${pw}</b></span><span class="bad">الموبايل <b class="big">${al}</b></span><span>تعادل <b class="big">${dr}</b></span><span class="gold">سلسلة <b class="big">${streak}</b></span>`;
  };
  const endCard=()=>{
    const won=pw>TARGET-1;
    const bt=$('#rbtns');if(bt)bt.style.display='none';
    const el2=$('#rend');
    if(el2)el2.innerHTML=`<div class="panel" style="text-align:center;padding:14px 12px;background:linear-gradient(160deg,#2a1f4d,#171029);border:1px solid #ffffff1a">
      <div class="big" style="color:${won?'#7ee787':'#ff8a8a'}">${won?'كسبت الماتش':'خسرت الماتش'}</div>
      <div class="muted" style="font-size:13px;margin-top:4px">إنت ${pw} · الموبايل ${al} · تعادل ${dr}</div>
      <div class="muted" style="font-size:12.5px;margin-top:6px">أطول سلسلة ${best} · الكمبيوتر توقّع حركتك ${read} مرة</div>
      <button class="btn" id="ragain" style="margin-top:10px">ماتش تاني</button></div>`;
    const ag=$('#ragain');if(ag)ag.onclick=reset;
  };
  const choose=(i)=>{
    if(state==='shake'||matchOver)return;
    pick=i;
    lastPred=predict();
    opp=aiFor();
    state='shake';t0=gt;res='';beep(420,.06);
  };
  const settle=()=>{
    state='done';
    hist.push(pick);if(hist.length>12)hist.shift();
    let r;
    if(pick===opp){dr++;r='d';res='draw';beep(360,.09)}
    else if(counter(opp)===pick){pw++;streak++;r='w';res='win';beep(720,.10);if(streak>best){best=streak;store.set('rpsbest',best)}}
    else{al++;streak=0;r='l';res='lose';beep(200,.16)}
    results.push(r);if(results.length>10)results.shift();
    lastRead=(lastPred===pick);
    if(lastRead)read++;
    if(pw>=TARGET||al>=TARGET){matchOver=true;endCard()}
    syncHud();draw();
  };
  const reset=()=>{
    pw=0;al=0;dr=0;streak=0;state='idle';pick=-1;opp=-1;res='';hist=[];results=[];read=0;lastRead=false;matchOver=false;lastPred=-1;
    const bt=$('#rbtns');if(bt)bt.style.display='';
    const el2=$('#rend');if(el2)el2.innerHTML='';
    syncHud();draw();
  };
  [0,1,2].forEach(i=>{const b=$('#r'+i);if(b)b.onclick=()=>choose(i)});
  const step=(dt)=>{
    if(!loopOn)return;
    gt+=dt;
    if(state==='shake'&&gt-t0>=0.95)settle();
    draw();
  };
  syncHud();
  draw();
  every(16,()=>{const n=Date.now();const dt=Math.min(.05,(n-last)/1000);last=n;step(dt)});
  window.__rps={
    state:()=>state,pick:()=>pick,opp:()=>opp,res:()=>res,round:()=>results.length,
    score:()=>({pw:pw,al:al,dr:dr,streak:streak,best:best}),read:()=>read,lastRead:()=>lastRead,
    matchOver:()=>matchOver,target:()=>TARGET,hist:()=>hist.slice(),predict,aiFor,
    choose,render:draw,step:(n)=>{for(let i=0;i<(n||1);i++)step(1/60)},off:()=>{loopOn=false},run:()=>{loopOn=true;last=Date.now()},
    force:(i)=>{forceOpp=i},setHist:(a)=>{hist=a.slice();results=[];syncHud();draw()},reset,box:()=>el
  };
});

/* ===== نرد ===== */
add('dice','النرد','⚄','ألعاب حظ','يا نصيب: ٥ نرد و٣ رميات في الجولة، حافظ على النرد اللي عاجبك واختار خانة تحسبها',el=>{
  const W=640,H=330,TAU=6.2831853;
  const PIPS={1:[[1,1]],2:[[0,0],[2,2]],3:[[0,0],[1,1],[2,2]],4:[[0,0],[2,0],[0,2],[2,2]],5:[[0,0],[2,0],[1,1],[0,2],[2,2]],6:[[0,0],[2,0],[0,1],[2,1],[0,2],[2,2]]};
  const cnt=(a,v)=>a.filter(x=>x===v).length;
  const sum=a=>a.reduce((s,v)=>s+v,0);
  const CATS=[
    {k:'n1',t:'آس',s:d=>cnt(d,1)},
    {k:'n2',t:'اتنين',s:d=>cnt(d,2)*2},
    {k:'n3',t:'تلاتة',s:d=>cnt(d,3)*3},
    {k:'n4',t:'أربعة',s:d=>cnt(d,4)*4},
    {k:'n5',t:'خمسة',s:d=>cnt(d,5)*5},
    {k:'n6',t:'ستة',s:d=>cnt(d,6)*6},
    {k:'pair',t:'زوج',s:d=>{for(let v=6;v>=1;v--)if(cnt(d,v)>=2)return v*2;return 0}},
    {k:'t3',t:'تلاتة زي بعض',s:d=>{for(let v=6;v>=1;v--)if(cnt(d,v)>=3)return sum(d);return 0}},
    {k:'t4',t:'أربعة زي بعض',s:d=>{for(let v=6;v>=1;v--)if(cnt(d,v)>=4)return sum(d);return 0}},
    {k:'fh',t:'فل هاوس',s:d=>{const c=[1,2,3,4,5,6].map(v=>cnt(d,v)).sort((a,b)=>b-a);return (c[0]>=3&&c[1]>=2)||c[0]>=5?25:0}},
    {k:'st',t:'سلسلة',s:d=>{const u=Array.from(new Set(d)).sort((a,b)=>a-b);let run=1,best2=1;for(let i=1;i<u.length;i++){if(u[i]===u[i-1]+1){run++;best2=Math.max(best2,run)}else run=1}return best2>=4?30:0}},
    {k:'yz',t:'يا نصيب',s:d=>d.length===5&&cnt(d,d[0])===5?50:0}
  ];
  const NCAT=CATS.length;
  let bestInit=store.get('dicebest',0)||0,best=bestInit;
  let mode=store.get('dicemode','s')==='f'?'f':'s';
  let fn=(function(){const k=+store.get('dicen',2);return [1,2,3,4].includes(k)?k:2})();
  let dice=[1,2,3,4,5],held=[false,false,false,false,false],rolls=3,round=1,scores={},used={},phase='play',state='idle',msg='',newRec=false,t0=0,gt=0,shuf=0,loopOn=true,last=Date.now();
  const view=()=>mode==='s'?dice.slice(0,5):dice.slice(0,fn);
  const total=()=>CATS.reduce((s,c)=>s+(used[c.k]?scores[c.k]:0),0);
  const pot=c=>CATS.find(x=>x.k===c).s(view());
  const resetRound=()=>{rolls=3;held=held.map(()=>false);msg=''};
  el.innerHTML=`<div class="row" dir="ltr" style="justify-content:center;gap:6px;margin-bottom:6px"><button class="tab ${mode==='s'?'on':''}" data-m="s">شوط يا نصيب</button><button class="tab ${mode==='f'?'on':''}" data-m="f">ارمي حر</button></div>
  <div class="panel row" id="dzhud" style="justify-content:space-around;gap:4px;font-size:13.5px;padding:8px 6px"></div>
  <div class="row" id="dzcvrow"><canvas id="dz" width="${W}" height="${H}" style="width:100%;max-width:420px;display:block;margin:0 auto;background:#0d3b2e;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div id="dzctl" style="margin-top:8px"></div>
  <div id="dzsheet" style="margin-top:8px"></div>`;
  const cv=$('#dz'),g=cv.getContext('2d');
  const die=(x,y,s,rot,v,alpha,on)=>{
    g.save();g.translate(x,y);g.rotate(rot||0);g.scale(s/100,s/100);g.globalAlpha=alpha===undefined?1:alpha;
    if(on){g.shadowColor='#ffd93d';g.shadowBlur=26}
    g.fillStyle='rgba(0,0,0,.30)';g.beginPath();
    if(g.roundRect)g.roundRect(-45,-41,100,100,20);else g.rect(-45,-41,100,100);
    g.fill();g.shadowBlur=0;
    const edge=g.createLinearGradient(-50,-50,50,50);edge.addColorStop(0,'#e6e6e6');edge.addColorStop(1,'#b6b6b6');
    g.fillStyle=edge;g.beginPath();
    if(g.roundRect)g.roundRect(-50,-50,100,100,20);else g.rect(-50,-50,100,100);
    g.fill();
    const face=g.createLinearGradient(-50,-50,50,50);face.addColorStop(0,'#ffffff');face.addColorStop(1,'#eef1f4');
    g.fillStyle=face;g.beginPath();
    if(g.roundRect)g.roundRect(-46,-46,92,92,17);else g.rect(-46,-46,92,92);
    g.fill();
    if(on){g.strokeStyle='#ffd93d';g.lineWidth=6;g.beginPath();
      if(g.roundRect)g.roundRect(-50,-50,100,100,20);else g.rect(-50,-50,100,100);
      g.stroke()}
    for(const p of PIPS[v]){const px=-28+p[0]*28,py=-28+p[1]*28;
      g.fillStyle='#1b1f27';g.beginPath();g.arc(px,py,9,0,TAU);g.fill();
      g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.arc(px-2.5,py-2.5,2.6,0,TAU);g.fill();
    }
    g.restore();
  };
  const pill=(x,y,txt,col,bg,size)=>{
    g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
    g.font='bold '+(size||26)+'px system-ui,-apple-system,sans-serif';
    const tw=g.measureText(txt).width;
    const pw=tw+40,ph=(size||26)*1.7;
    g.fillStyle=bg;g.beginPath();
    if(g.roundRect)g.roundRect(x-pw/2,y-ph/2,pw,ph,ph/2);else g.rect(x-pw/2,y-ph/2,pw,ph);
    g.fill();
    g.fillStyle=col;g.fillText(txt,x,y+2);
  };
  const layout=()=>{
    const n=mode==='s'?5:fn;
    const S=n<=2?150:(n===3?130:(n===4?118:96));
    const gap=n<=2?40:(n===3?26:(n===4?16:12));
    const tw=n*S+(n-1)*gap;
    const x0=(W-tw)/2+S/2;
    return {n:n,S:S,gap:gap,x0:x0,cy:118};
  };
  const draw=()=>{
    const bg=g.createRadialGradient(W/2,H/2,60,W/2,H/2,H*.9);
    bg.addColorStop(0,'#12513c');bg.addColorStop(1,'#082a20');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    g.strokeStyle='rgba(255,213,74,.22)';g.lineWidth=3;
    g.beginPath();if(g.roundRect)g.roundRect(14,14,W-28,H-28,22);else g.rect(14,14,W-28,H-28);g.stroke();
    const L=layout();
    for(let i=0;i<L.n;i++){
      const x=L.x0+i*(L.S+L.gap);
      const rolling=state==='roll'&&(mode==='f'||!held[i]);
      const rot=rolling?Math.sin(gt*16+i*2)*0.35:0;
      const y=L.cy+(rolling?Math.sin(gt*13+i)*10:0)-(mode==='s'&&held[i]&&state!=='roll'?7:0);
      die(x,y,L.S*(rolling?1:1),rot,dice[i],1,mode==='s'&&held[i]&&state!=='roll');
    }
    if(mode==='s'){
      const left=Math.max(0,rolls);
      if(state==='roll')pill(W/2,H-58,'بترمي...','#cfe9ff','rgba(255,255,255,.10)',26);
      else if(phase==='end')pill(W/2,H-58,'خلص الشوط','#ffe08a','rgba(255,255,255,.10)',26);
      else if(left>0)pill(W/2,H-58,'باقي '+left+' رميات · دوس على النرد تحتفظ بيه','#ffe08a','rgba(255,255,255,.10)',21);
      else pill(W/2,H-58,'مفيش رميات · اختار خانة تحت','#0d2b20','rgba(255,213,74,.95)',22);
    }else{
      if(state==='roll')pill(W/2,H-58,'بترمي...','#cfe9ff','rgba(255,255,255,.10)',26);
      else pill(W/2,H-58,'المجموع '+sum(view()),'#0d2b20','rgba(255,213,74,.95)',30);
    }
    pill(W/2,36,mode==='s'?('الجولة '+Math.min(round,NCAT)+' من '+NCAT):('ارمي حر · '+fn+' نرد'),'#cfe9ff','rgba(255,255,255,.09)',20);
  };
  const syncHud=()=>{
    $('#dzhud').innerHTML=mode==='s'
      ?`<span>مجموعك <b class="big">${total()}</b></span><span>الجولة <b class="big">${Math.min(round,NCAT)}</b></span><span class="gold">أحسن <b class="big">${best||'—'}</b></span>`
      :`<span>مجموع الرمية <b class="big">${sum(view())}</b></span><span class="muted">دوس ارمي براحتك</span>`;
  };
  const syncCtl=()=>{
    if(mode==='s'){
      const can=rolls>0&&phase==='play';
      $('#dzctl').innerHTML=`<button class="btn" id="dzroll" ${can?'':'disabled'} style="${can?'':'opacity:.45'}">${rolls>0?('ارمي'+(rolls<3?' الباقي':'')):'مفيش رميات'}</button>`;
    }else{
      $('#dzctl').innerHTML=`<div class="row" dir="ltr" style="justify-content:center;gap:6px;margin-bottom:8px">${[1,2,3,4].map(k=>`<button class="tab ${k===fn?'on':''}" data-n="${k}">${k} نرد</button>`).join('')}</div><button class="btn" id="dzroll">ارمي النرد</button>`;
      $$('[data-n]',el).forEach(b=>b.onclick=()=>{fn=+b.dataset.n;store.set('dicen',fn);dice=Array.from({length:5},()=>dice[0]||1);syncCtl();draw()});
    }
    const rb=$('#dzroll');if(rb)rb.onclick=roll;
  };
  const syncSheet=()=>{
    if(mode!=='s'){$('#dzsheet').innerHTML='';return}
    if(phase==='end'){$('#dzsheet').innerHTML=endCard();const again=$('#dzagain');if(again)again.onclick=()=>openGame('dice');return}
    const d=view();
    $('#dzsheet').innerHTML='<div class="muted" style="font-size:12px;margin-bottom:6px">اختار خانة تحسبها</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">'+
      CATS.map(c=>{
        const done=!!used[c.k];
        const p=done?scores[c.k]:c.s(d);
        const box=done?'background:#ffffff08;border:1px solid #ffffff14;color:#8b93a7':'background:#ffffff12;border:1px solid #ffd93d55;color:#f2f5ff';
        return `<button data-c="${c.k}" ${done?'disabled':''} style="display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:12.5px;font-weight:800;padding:10px;border-radius:12px;font-family:inherit;${box}"><span>${c.t}</span><b style="font-size:14px;color:${done?'#9ee6a8':(p>0?'#ffd93d':'#6b7385')}">${done?p:(p>0?p:'—')}</b></button>`;
      }).join('')+'</div>';
    $$('[data-c]',el).forEach(b=>b.onclick=()=>pick(b.dataset.c));
  };
  const endCard=()=>{
    const tot=total();
    const rows=CATS.map(c=>`<span class="muted" style="font-size:12px">${c.t} <b>${scores[c.k]||0}</b></span>`).join('');
    return `<div class="panel" style="text-align:center;padding:14px 12px;background:linear-gradient(160deg,#2a1f4d,#171029);border:1px solid #ffffff1a">
      <div class="muted" style="font-size:14px">خلص الشوط</div>
      <div class="big" style="font-size:52px;color:#ffd93d;line-height:1.1">${tot}</div>
      ${newRec?'<div style="color:#4dff87;font-weight:800">رقم قياسي جديد</div>':'<div class="muted" style="font-size:12.5px">أحسن شوط ليك: '+bestInit+'</div>'}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 10px;margin:10px 0 4px;text-align:right">${rows}</div>
      <button class="btn" id="dzagain" style="margin-top:6px">العب تاني</button></div>`;
  };
  const sync=()=>{
    const over=mode==='s'&&phase==='end';
    const row=$('#dzcvrow'),ctl=$('#dzctl');
    if(row)row.style.display=over?'none':'';
    if(ctl)ctl.style.display=over?'none':'';
    syncHud();syncCtl();syncSheet();draw();
  };
  const roll=()=>{
    if(state==='roll')return;
    if(mode==='s'&&(rolls<=0||phase!=='play'))return;
    state='roll';t0=gt;shuf=0;beep(320,.05);
    if(mode==='s'){for(let i=0;i<5;i++)if(!held[i])dice[i]=1+Math.floor(Math.random()*6)}
    else{for(let i=0;i<fn;i++)dice[i]=1+Math.floor(Math.random()*6)}
  };
  const pick=k=>{
    if(mode!=='s'||phase!=='play'||state==='roll'||used[k])return;
    scores[k]=pot(k);used[k]=true;round++;
    if(round>NCAT){
      phase='end';state='idle';
      const tot=total();
      if(tot>best){best=tot;newRec=true;store.set('dicebest',tot)}
      beep(680,.12);sync();return;
    }
    resetRound();beep(420,.06);sync();
  };
  const tap=e=>{
    if(mode!=='s'||state==='roll')return;
    const r=cv.getBoundingClientRect();
    const x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
    const L=layout();
    for(let i=0;i<L.n;i++){
      const cx=L.x0+i*(L.S+L.gap);
      if(Math.abs(x-cx)<=L.S*0.58&&Math.abs(y-L.cy)<=L.S*0.58){held[i]=!held[i];beep(held[i]?520:300,.04);sync();break}
    }
  };
  cv.addEventListener('pointerdown',tap);
  $$('[data-m]',el).forEach(b=>b.onclick=()=>{mode=b.dataset.m;store.set('dicemode',mode);state='idle';if(mode==='f')resetRound();sync()});
  const step=(dt)=>{
    if(!loopOn)return;
    gt+=dt;
    if(state==='roll'){
      shuf+=dt;
      if(shuf>0.075){
        shuf=0;
        if(mode==='s'){for(let i=0;i<5;i++)if(!held[i])dice[i]=1+Math.floor(Math.random()*6)}
        else{for(let i=0;i<fn;i++)dice[i]=1+Math.floor(Math.random()*6)}
        beep(300+Math.random()*140,.02);
      }
      if(gt-t0>=0.8){
        state='idle';
        if(mode==='s'&&phase==='play'){rolls=Math.max(0,rolls-1);if(rolls===0)msg='مفيش رميات'}
        beep(560,.10);buzz(40);sync();
      }
    }
    draw();
  };
  sync();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-last)/1000);last=nn;step(dt)});
  window.__dz={
    mode:()=>mode,setMode:m=>{mode=m;state='idle';sync()},
    dice:()=>view(),held:()=>held.slice(),rolls:()=>rolls,round:()=>round,
    scores:()=>Object.assign({},scores),used:()=>Object.keys(used),phase:()=>phase,state:()=>state,
    pot:k=>pot(k),pick,roll,setDice:(a,h)=>{for(let i=0;i<5;i++)dice[i]=a[i]!==undefined?a[i]:dice[i];if(h)held=h.map(v=>!!v);sync()},
    setRolls:r=>{rolls=r;sync()},total,best:()=>best,bestInit:()=>bestInit,newRec:()=>newRec,
    fn:()=>fn,setFn:k=>{fn=k;sync()},
    render:draw,step:k=>{for(let i=0;i<(k||1);i++)step(1/60)},off:()=>{loopOn=false},run:()=>{loopOn=true;last=Date.now()},
    box:()=>el
  };
});

/* ===== عملة ===== */
add('coin','صورة ولا كتابة','🪙','ألعاب حظ','اختار صورة ولا كتابة قبل كل قلب — 10 قلبات والسلسلة بتزوّد نقطك',el=>{
  const W=340,H=270,CX=170,R=72,TOTAL=10;
  let mode=store.get('coinmode','c')==='f'?'f':'c';
  let heads=0,tails=0,hist=[],flipping=false,pending=null,state={f:0,k:8,face:'h',sy:0,sx:1};
  let choice=-1,round=0,points=0,streak=0,bestStreak=0,correct=0,phase='call',gain=0;
  const bestInit=store.get('coinbest',0)||0;
  let best=bestInit,newRec=false;
  el.innerHTML=`<div class="panel row" id="chud" style="justify-content:space-around;gap:4px;font-size:13.5px;padding:8px 6px"></div>
  <div id="cbody">
    <div style="display:flex;justify-content:center"><canvas id="ccv" width="${W}" height="${H}" style="width:100%;max-width:340px;height:auto;display:block"></canvas></div>
    <div class="huge gold" id="r" style="text-align:center;min-height:46px;font-size:26px"></div>
    <div id="cbtns" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:2px"></div>
    <div class="muted" id="chl" style="text-align:center;font-size:12px;margin:8px 0 2px">آخر القلبات</div>
    <div id="chs" style="text-align:center;min-height:22px"></div>
  </div>
  <div id="cend" style="margin-top:8px"></div>`;
  const cv=$('#ccv'),g=cv.getContext('2d');
  const crown=(q,x,y,sc,col)=>{q.fillStyle=col;q.beginPath();q.moveTo(x-30*sc,y+18*sc);q.lineTo(x-34*sc,y-14*sc);q.lineTo(x-16*sc,y+2*sc);q.lineTo(x,y-22*sc);q.lineTo(x+16*sc,y+2*sc);q.lineTo(x+34*sc,y-14*sc);q.lineTo(x+30*sc,y+18*sc);q.closePath();q.fill();q.fillRect(x-30*sc,y+22*sc,60*sc,8*sc);[[-34,-14],[0,-22],[34,-14]].forEach(p=>{q.beginPath();q.arc(x+p[0]*sc,y+p[1]*sc,4*sc,0,7);q.fill()})};
  const face=(q,kind)=>{const gr=q.createRadialGradient(-R*0.3,-R*0.35,R*0.1,0,0,R);gr.addColorStop(0,'#fff0a8');gr.addColorStop(0.5,'#e8b923');gr.addColorStop(1,'#a8760a');
    q.fillStyle=gr;q.beginPath();q.arc(0,0,R,0,7);q.fill();q.strokeStyle='#8a5e08';q.lineWidth=4;q.stroke();
    q.strokeStyle='rgba(120,80,5,.6)';q.lineWidth=2;q.beginPath();q.arc(0,0,R-9,0,7);q.stroke();
    for(let i=0;i<48;i++){const a=i/48*Math.PI*2;q.beginPath();q.moveTo(Math.cos(a)*(R-3),Math.sin(a)*(R-3));q.lineTo(Math.cos(a)*(R-7),Math.sin(a)*(R-7));q.stroke()}
    q.fillStyle='rgba(110,70,0,.85)';q.textAlign='center';q.textBaseline='middle';q.direction='rtl';
    if(kind==='h'){crown(q,0,-8,1,'rgba(110,70,0,.85)');q.font='bold 17px sans-serif';q.fillText('صورة',0,42)}
    else{q.font='bold 46px sans-serif';q.direction='ltr';q.fillText('10',0,-6);q.font='bold 17px sans-serif';q.direction='rtl';q.fillText('كتابة',0,40);
      q.strokeStyle='rgba(110,70,0,.7)';q.lineWidth=3;[-1,1].forEach(sd=>{for(let i=0;i<5;i++){const a=0.5+i*0.32;q.beginPath();q.ellipse(sd*(R-20)*Math.cos(a-0.9)*0.9,(R-20)*Math.sin(a-0.9)*0.9+18,5,2.5,sd*0.8,0,7);q.stroke()}})}
    q.fillStyle='rgba(255,255,255,.3)';q.beginPath();q.ellipse(-R*0.35,-R*0.45,R*0.3,R*0.12,-0.6,0,7);q.fill()};
  const paint=()=>{g.clearRect(0,0,W,H);const bgp=g.createLinearGradient(0,0,0,H);bgp.addColorStop(0,'#1d1440');bgp.addColorStop(1,'#0c0a22');g.fillStyle=bgp;g.beginPath();
    if(g.roundRect)g.roundRect(0,0,W,H,16);else g.rect(0,0,W,H);g.fill();
    const up=state.sy,y=170-up,sx=state.sx;
    g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(CX,H-28,R*(0.9-up/400),10*(0.9-up/400),0,0,7);g.fill();
    g.save();g.translate(CX,y);const ax=Math.abs(sx);
    g.fillStyle='#7a5206';g.beginPath();g.ellipse(Math.sign(sx||1)*-6*(1-ax),0,Math.max(ax*R,2),R,0,0,7);g.fill();
    g.scale(Math.max(ax,0.02),1);face(g,state.face);g.restore()};
  const dots=()=>{const hs=hist.slice(-10);
    $('#chl').style.display=hs.length?'block':'none';
    $('#chs').innerHTML=hs.map(function(o){
      const col=mode==='c'?(o.ok?'#7ee787':'#ff8a8a'):(o.h?'#e8b923':'#c98f5a');
      return '<span style="display:inline-block;width:15px;height:15px;border-radius:50%;margin:0 3px;background:'+col+';box-shadow:0 2px 6px #00000055"></span>';
    }).join('')};
  const syncHud=()=>{
    const h2=$('#chud');if(!h2)return;
    h2.innerHTML=mode==='c'
      ?'<span>نقطك <b class="big">'+points+'</b></span><span class="gold">سلسلة <b class="big">'+streak+'</b></span><span>صح <b class="big">'+correct+'</b></span><span>الجولة <b class="big">'+Math.min(round+1,TOTAL)+'</b></span>'
      :'<span>صورة <b class="big">'+heads+'</b></span><span>كتابة <b class="big">'+tails+'</b></span><span class="gold">آخر <b class="big">'+(hist.length?(hist[hist.length-1].h?'صورة':'كتابة'):'—')+'</b></span>';
  };
  const syncCtl=()=>{
    const box=$('#cbtns');if(!box)return;
    if(mode==='c'){
      box.innerHTML='<button class="btn" id="cp">صورة</button><button class="btn alt" id="ct2">كتابة</button>';
      const a=$('#cp'),b=$('#ct2');
      if(a)a.disabled=flipping||phase!=='call';
      if(b)b.disabled=flipping||phase!=='call';
      if(a)a.onclick=()=>call(0);
      if(b)b.onclick=()=>call(1);
    }else{
      box.innerHTML='<button class="btn" id="cf" style="grid-column:1/3">اقلب العملة</button><button class="btn alt" id="crs" style="grid-column:1/3;margin-top:2px">تصفير</button>';
      const f=$('#cf'),r=$('#crs');
      if(f){f.disabled=flipping;f.onclick=()=>flip()}
      if(r)r.onclick=()=>{if(flipping)return;heads=0;tails=0;hist=[];$('#r').textContent='';sync();beep(520,.08)};
    }
  };
  const endCard=()=>{
    const body=$('#cbody');if(body)body.style.display='none';
    const e2=$('#cend');
    if(e2)e2.innerHTML='<div class="panel" style="text-align:center;padding:14px 12px;background:linear-gradient(160deg,#2a1f4d,#171029);border:1px solid #ffffff1a">'+
      '<div class="muted" style="font-size:14px">خلص الشوط</div>'+
      '<div class="big" style="font-size:52px;color:#ffd93d;line-height:1.1">'+points+'</div>'+
      (newRec?'<div style="color:#4dff87;font-weight:800">رقم قياسي جديد</div>':'<div class="muted" style="font-size:12.5px">أحسن شوط ليك: '+bestInit+'</div>')+
      '<div class="muted" style="font-size:13px;margin-top:6px">توقعت صح '+correct+' من '+TOTAL+' · أطول سلسلة '+bestStreak+'</div>'+
      '<button class="btn" id="cagain" style="margin-top:10px">العب تاني</button></div>';
    const ag=$('#cagain');if(ag)ag.onclick=()=>openGame('coin');
  };
  const sync=()=>{syncHud();syncCtl();dots();};
  const settle=()=>{
    if(!pending)return;
    const p=pending;pending=null;flipping=false;state.sx=1;state.sy=0;paint();beep(700,.2);p();
  };
  const flip=(forced,onDone)=>{
    if(flipping)return;
    const h=forced!==undefined?forced:Math.random()<0.5;
    flipping=true;pending=onDone||function(){resolve(h)};$('#r').textContent='';syncCtl();
    const N=52,half=h?8:9;let f=0;beep(400,.05);
    const step=()=>{
      if(!flipping)return;
      f++;const t=f/N,e=1-Math.pow(1-t,2);const th=Math.PI*half*e;const c=Math.cos(th);
      state.sx=c;state.face=c>=0?'h':'t';state.sy=Math.sin(Math.PI*Math.min(1,t*1.05))*78*(1-t*0.12);
      if(f>=N){state.sx=1;state.face=h?'h':'t';state.sy=0;settle();return}
      paint();later(16,step)
    };
    step();
  };
  const resolve=(h)=>{
    round++;
    if(h)heads++;else tails++;
    let ok=false;
    if(mode==='c'){
      ok=(choice===0&&h)||(choice===1&&!h);
      if(ok){correct++;streak++;gain=1+Math.min(streak-1,2);points+=gain;if(streak>bestStreak)bestStreak=streak}
      else{streak=0;gain=0}
      $('#r').innerHTML=ok?('صح <span style="color:#7ee787">+'+gain+'</span>'):'<span style="color:#ff8a8a">غلط</span>';
    }else{
      $('#r').textContent=h?'صورة':'كتابة';
    }
    hist.push({h:!!h,ok:ok});
    if(mode==='c'&&round>=TOTAL){
      phase='end';
      if(points>best){best=points;newRec=true;store.set('coinbest',points)}
      sync();endCard();return;
    }
    sync();
  };
  const callWith=(k,h)=>{
    if(mode!=='c'||flipping||phase!=='call')return;
    choice=k;
    flip(h,()=>resolve(h));
  };
  const call=(k)=>callWith(k,Math.random()<0.5);
  const setMode=(m)=>{
    if(flipping)return;
    mode=m;store.set('coinmode',m);
    const body=$('#cbody'),e2=$('#cend');
    if(body)body.style.display='';
    if(e2)e2.innerHTML='';
    $$('[data-m]',el).forEach(b=>b.classList.toggle('on',b.dataset.m===m));
    sync();paint();
  };
  const menu=()=>{
    el.insertAdjacentHTML('afterbegin','<div class="row" style="justify-content:center;gap:6px;margin-bottom:6px"><button class="tab '+(mode==='c'?'on':'')+'" data-m="c">شوط 10 قلبات</button><button class="tab '+(mode==='f'?'on':'')+'" data-m="f">اقلب حر</button></div>');
    $$('[data-m]',el).forEach(b=>b.onclick=()=>setMode(b.dataset.m));
  };
  menu();
  state.sx=1;paint();sync();
  window.__coin={
    mode:()=>mode,setMode:setMode,call:call,callWith:callWith,flip:flip,finish:settle,
    points:()=>points,streak:()=>streak,bestStreak:()=>bestStreak,round:()=>round,total:()=>TOTAL,
    correct:()=>correct,phase:()=>phase,choice:()=>choice,best:()=>best,bestInit:()=>bestInit,newRec:()=>newRec,
    heads:()=>heads,tails:()=>tails,busy:()=>flipping,hist:()=>hist.slice(),gain:()=>gain,
    box:()=>el,paint:paint,render:paint
  };
});

/* ===== خمن الرقم ===== */
add('guess','خمن الرقم','🔢','ألعاب ذكاء','خمّن الرقم في عدد محاولات محدود (٣ مستويات) — كل خمين بيقولك قرّبت ولا بعدت وبيضيّق المدى',el=>{
  const LVN={easy:'سهل',mid:'عادي',hard:'صعب'};
  const CFG={easy:{mx:50,tries:7},mid:{mx:100,tries:8},hard:{mx:1000,tries:10}};
  let lv=store.get('gslvl','mid');if(!CFG[lv])lv='mid';
  const key='gsbest_'+lv;
  let best=+store.get(key,0)||0,bestInit=best;
  let n=0,tries=0,left=0,lo=1,hi=0,done=false,won=false,last=-1,heat='',hist=[];
  let cv=null,c=null,W=640,H=200,DPR=1;
  const rr=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  const start=()=>{
    const cfg=CFG[lv];
    n=1+rand(cfg.mx);lo=1;hi=cfg.mx;tries=0;left=cfg.tries;done=false;won=false;last=-1;heat='';hist=[];
    best=+store.get(key,0)||0;bestInit=best;
    paint();sync();
  };
  const sync=()=>{
    const a=$('#gsleft');if(a)a.textContent=left;
    const b=$('#gsrng');if(b)b.textContent=lo+' - '+hi;
    const d=$('#gsbest');if(d)d.textContent=best?best+' محاولة':'—';
    const e=$('#gsheat');if(e)e.textContent=heat;
    const f=$('#gsin');if(f)f.disabled=done;
    const g2=$('#gsbtn');if(g2)g2.disabled=done;
  };
  const paint=()=>{
    if(!cv||!cv.isConnected)return;
    const S=Math.round(W*DPR);
    if(cv.width!==S){cv.width=S;cv.height=Math.round(H*DPR)}
    c.setTransform(DPR,0,0,DPR,0,0);c.clearRect(0,0,W,H);
    const bg=c.createLinearGradient(0,0,W,H);
    bg.addColorStop(0,'#1b2a4e');bg.addColorStop(1,'#101a2f');
    rr(0,0,W,H,22);c.fillStyle=bg;c.fill();
    const mx=CFG[lv].mx,pad=34,by=H*0.56,bw=W-2*pad,bh=26;
    c.fillStyle='rgba(255,255,255,.10)';rr(pad,by,bw,bh,bh/2);c.fill();
    const x0=pad+((lo-1)/mx)*bw,x1=pad+((hi)/mx)*bw;
    const gg=c.createLinearGradient(x0,0,x1,0);
    gg.addColorStop(0,'#ffd54a');gg.addColorStop(1,'#ffb300');
    rr(x0,by,Math.max(4,x1-x0),bh,bh/2);c.fillStyle=gg;c.fill();
    hist.forEach(h=>{
      const x=pad+(h/mx)*bw;
      c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=1.5;
      c.beginPath();c.moveTo(x,by-6);c.lineTo(x,by+bh+6);c.stroke();
    });
    if(last>0){
      const x=pad+(last/mx)*bw;
      c.fillStyle='#7ec8ff';c.beginPath();c.arc(x,by-16,6,0,7);c.fill();
    }
    c.textAlign='center';c.textBaseline='middle';
    c.fillStyle='#8fa8e8';c.font='bold 18px system-ui,Arial';
    c.direction='rtl';
    c.fillText('المدى اللي فاضل',W/2,by-44);
    c.direction='ltr';c.fillStyle='#eaf0ff';c.font='bold 20px system-ui,Arial';
    c.fillText(String(lo),pad,by+bh+26);c.fillText(String(hi),W-pad,by+bh+26);
  };
  const endGame=(win)=>{
    done=true;won=win;
    if(win){if(!bestInit||tries<bestInit){best=tries;store.set(key,tries)}}
    const e2=$('#gsend');
    const rec=win&&(!bestInit||tries<bestInit);
    let mid='';
    if(win){mid=rec?'<div style="color:#4dff87;font-weight:800">رقم قياسي جديد</div>':'<div class="muted" style="font-size:12.5px">أفضل نتيجة: '+(bestInit||best)+' محاولة</div>'}
    else{mid='<div class="muted" style="font-size:12.5px">الرقم كان فوق</div>'}
    if(e2)e2.innerHTML='<div class="panel" style="text-align:center;padding:14px 12px;background:linear-gradient(160deg,#2a1f4d,#171029);border:1px solid #ffffff1a">'+
      '<div class="muted" style="font-size:14px">'+(win?'كسبت':'خلصت المحاولات')+'</div>'+
      '<div class="big" style="font-size:44px;color:#ffd54a;line-height:1.1">'+(win?('بـ '+tries+' محاولة'):String(n))+'</div>'+
      mid+
      '<button class="btn" id="gsagain" style="margin-top:10px">العب تاني</button></div>';
    const ag=$('#gsagain');if(ag)ag.onclick=()=>start();
    sync();paint();
  };
  const guess=(v)=>{
    if(done)return {err:'done'};
    v=Math.floor(+v);
    if(!v||v<1||v>CFG[lv].mx)return {err:'range'};
    tries++;left--;last=v;hist.push(v);
    const d=Math.abs(v-n);
    if(d===0){heat='جبتها';endGame(true);return {win:true,tries:tries}}
    if(v<n){lo=Math.max(lo,v+1)}else{hi=Math.min(hi,v-1)}
    const span=Math.max(1,hi-lo+1);
    heat=d<=Math.max(1,Math.round(span*0.06))?'قرّبت جداً':(d<=Math.max(2,Math.round(span*0.2))?'قرّبت':'بعيد');
    beep(v<n?520:420,.05);
    paint();sync();
    if(left<=0){endGame(false);return {lose:true,n:n}}
    return {tries:tries,left:left,heat:heat,lo:lo,hi:hi,dir:v<n?'up':'down'};
  };
  const build=()=>{
    el.innerHTML=`<div class="row">${[['easy','سهل 1-50'],['mid','عادي 1-100'],['hard','صعب 1-1000']].map(([k,x])=>`<button class="tab ${lv===k?'on':''}" data-lv="${k}">${x}</button>`).join('')}</div>
      <div class="panel row" style="justify-content:space-around;gap:2px;font-size:12.5px;padding:8px 4px"><span>فاضل <b id="gsleft">0</b></span><span>المدى <b id="gsrng">1 - 100</b></span><span>الأفضل <b id="gsbest" class="gold">—</b></span></div>
      <canvas id="gc"></canvas>
      <div class="panel" style="text-align:center">
        <div class="muted" style="font-size:12.5px;margin-bottom:6px">خمّن رقم من 1 لـ <b id="gsmx">${CFG[lv].mx}</b> · <b id="gsheat" style="color:#ffd54a"></b></div>
        <div class="row" style="gap:8px;justify-content:center">
          <input id="gsin" type="number" inputmode="numeric" min="1" max="${CFG[lv].mx}" placeholder="رقم" style="flex:1 1 0;min-width:90px;padding:12px;border-radius:12px;border:1px solid #ffffff26;background:#0f1830;color:#eaf0ff;font-size:17px;text-align:center">
          <button class="btn" id="gsbtn" style="flex:1 1 0;white-space:nowrap">خمّن</button>
        </div>
      </div>
      <div id="gsend"></div>`;
    cv=$('#gc');c=cv.getContext('2d');DPR=Math.min(3,window.devicePixelRatio||1);
    const send=()=>{const i=$('#gsin');if(!i)return;guess(i.value);i.value='';i.focus()};
    $('#gsbtn').onclick=send;
    $('#gsin').onkeydown=e=>{if(e.key==='Enter')send()};
    $$('[data-lv]',el).forEach(b=>b.onclick=()=>{store.set('gslvl',b.dataset.lv);openGame('guess')});
    start();
  };
  window.__gs={n:()=>n,mx:()=>CFG[lv].mx,lv:()=>lv,tries:()=>tries,left:()=>left,lo:()=>lo,hi:()=>hi,
    done:()=>done,won:()=>won,heat:()=>heat,best:()=>best,bestInit:()=>bestInit,guess:guess,
    start:start,paint:paint,hist:()=>hist.slice(),box:()=>el};
  build();
});


/* ===== ذاكرة ===== */
add('memory','لعبة الذاكرة','🧠','ألعاب ذكاء','لاقي الأزواج (٤ مستويات) لوحدك أو اتحدى صاحبك على نفس الموبايل',el=>{
  const lv=store.get('memlvl','mid');
  const NP={easy:6,mid:8,hard:12,expert:15}[lv]||8, COLS=lv==='expert'?6:4;
  const best=store.get('membest_'+lv,0),bt=store.get('memtime_'+lv,0);
  let t0=0,fin=false;
  const SYM=['star','heart','moon','bolt','ring','tri','cross','drop','flower','arrow','sq','dia','pent','hex','wave','bar'];
  const COL=['#ffd54a','#ff6b81','#8ab4ff','#7ee787','#c792ea','#ffab6b','#4dd0e1','#f78fb3','#ffe082','#a5d6a7','#b39ddb','#ff8a65','#ffd6a5','#b5e48c','#ffc6ff','#9bf6ff'];
  const kinds=shuffle(SYM.map((q,i)=>({s:q,c:COL[i]}))).slice(0,NP);
  const cards=shuffle([...kinds,...kinds]);
  let open=[],found=0,moves=0,lock=false,peek=0;
  const PKN={easy:1,mid:2,hard:2,expert:3}[lv]||2;
  let peeks=PKN,peeksUsed=0;
  let duel=!!store.get('memduel',0),sc=[0,0],turn=0;
  const done=new Set();
  let cv=null,c=null,BW=332,BH=320,cardW=72,cardH=86,gap=7,DPR=1,ap=1,animOn=false;
  const anim={};
  const rr=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  const glyph=(k,cx,cy,r,col)=>{
    c.save();c.translate(cx,cy);c.fillStyle=col;c.strokeStyle=col;
    if(k==='star'){c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*0.46:r;c.lineTo(Math.cos(a)*q,Math.sin(a)*q)}c.closePath();c.fill()}
    else if(k==='heart'){c.beginPath();c.moveTo(0,r*0.78);c.bezierCurveTo(-r*1.32,r*0.05,-r*0.72,-r*0.98,0,-r*0.34);c.bezierCurveTo(r*0.72,-r*0.98,r*1.32,r*0.05,0,r*0.78);c.fill()}
    else if(k==='moon'){c.beginPath();c.arc(0,0,r*0.92,Math.PI*0.42,Math.PI*1.58);c.arc(r*0.52,0,r*0.78,Math.PI*1.58,Math.PI*0.42,true);c.closePath();c.fill()}
    else if(k==='bolt'){c.beginPath();c.moveTo(r*0.18,-r);c.lineTo(-r*0.52,r*0.12);c.lineTo(-r*0.02,r*0.12);c.lineTo(-r*0.22,r);c.lineTo(r*0.56,-r*0.14);c.lineTo(r*0.06,-r*0.14);c.closePath();c.fill()}
    else if(k==='ring'){c.beginPath();c.arc(0,0,r*0.7,0,7);c.lineWidth=r*0.4;c.stroke()}
    else if(k==='tri'){c.beginPath();c.moveTo(0,-r*0.92);c.lineTo(r*0.95,r*0.72);c.lineTo(-r*0.95,r*0.72);c.closePath();c.fill()}
    else if(k==='cross'){rr(-r*0.26,-r*0.92,r*0.52,r*1.84,r*0.14);c.fill();rr(-r*0.92,-r*0.26,r*1.84,r*0.52,r*0.14);c.fill()}
    else if(k==='drop'){c.beginPath();c.moveTo(0,-r);c.bezierCurveTo(r*0.92,-r*0.08,r*0.62,r*0.92,0,r*0.92);c.bezierCurveTo(-r*0.62,r*0.92,-r*0.92,-r*0.08,0,-r);c.fill()}
    else if(k==='flower'){for(let i=0;i<6;i++){const a=i*Math.PI/3;c.beginPath();c.arc(Math.cos(a)*r*0.56,Math.sin(a)*r*0.56,r*0.36,0,7);c.fill()}c.fillStyle='#ffffff88';c.beginPath();c.arc(0,0,r*0.3,0,7);c.fill()}
    else if(k==='arrow'){c.beginPath();c.moveTo(0,-r*0.86);c.lineTo(r*0.82,r*0.16);c.lineTo(r*0.34,r*0.16);c.lineTo(r*0.34,r*0.86);c.lineTo(-r*0.34,r*0.86);c.lineTo(-r*0.34,r*0.16);c.lineTo(-r*0.82,r*0.16);c.closePath();c.fill()}
    else if(k==='sq'){rr(-r*0.74,-r*0.74,r*1.48,r*1.48,r*0.3);c.fill()}
    else if(k==='pent'){c.beginPath();for(let i=0;i<5;i++){const a=-Math.PI/2+i*2*Math.PI/5;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fill()}
    else if(k==='hex'){c.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3;c.lineTo(Math.cos(a)*r*0.95,Math.sin(a)*r*0.95)}c.closePath();c.fill()}
    else if(k==='wave'){c.lineWidth=Math.max(2,r*0.26);c.beginPath();for(let s2=-1;s2<=1;s2++){c.moveTo(-r*0.8,s2*r*0.5);c.quadraticCurveTo(0,s2*r*0.5-r*0.34,r*0.8,s2*r*0.5)}c.stroke()}
    else if(k==='bar'){const bw=r*0.32;c.fillRect(-r*0.78,-r*0.92,bw,r*1.84);c.fillRect(-bw/2,-r*0.38,bw,r*1.3);c.fillRect(r*0.78-bw,r*0.12,bw,r*0.8)}
    else{c.beginPath();c.moveTo(0,-r);c.lineTo(r*0.8,0);c.lineTo(0,r);c.lineTo(-r*0.8,0);c.closePath();c.fill()}
    c.restore();
  };
  const measure=()=>{const host=cv.parentElement,pw=host?host.clientWidth:0;BW=Math.max(260,Math.min(400,Math.round(pw||332)));
    gap=Math.max(5,Math.round(BW*0.022));cardW=(BW-(COLS+1)*gap)/COLS;cardH=cardW*1.2;
    const rows=cards.length/COLS;BH=rows*cardH+(rows+1)*gap;DPR=Math.min(3,window.devicePixelRatio||1)};
  const paint=()=>{
    if(!cv||!cv.isConnected)return;
    measure();
    const W=Math.round(BW*DPR),Hh=Math.round(BH*DPR);
    if(cv.width!==W||cv.height!==Hh){cv.width=W;cv.height=Hh}
    cv.style.width=BW+'px';cv.style.height=BH+'px';
    c.setTransform(DPR,0,0,DPR,0,0);c.clearRect(0,0,BW,BH);
    const bg=c.createLinearGradient(0,0,BW,BH);
    bg.addColorStop(0,'#1a2748');bg.addColorStop(.5,'#111a30');bg.addColorStop(1,'#16233f');
    rr(0,0,BW,BH,12);c.fillStyle=bg;c.fill();
    if(fin){c.save();c.shadowColor='rgba(255,213,74,.7)';c.shadowBlur=16;rr(1,1,BW-2,BH-2,12);c.strokeStyle='#ffd54a';c.lineWidth=2.5;c.stroke();c.restore()}
    cards.forEach((cd,i)=>{
      const j=i%COLS,r=Math.floor(i/COLS);
      const x=gap+j*(cardW+gap),y=gap+r*(cardH+gap);
      const up=open.includes(i)||done.has(i)||(peek&&Date.now()<peek);
      const an=anim[i],sc2=an?0.84+0.16*ap:1;
      const w=cardW*sc2,h=cardH*sc2,x0=x+(cardW-w)/2,y0=y+(cardH-h)/2;
      const rad=Math.max(5,cardW*0.14);
      c.save();
      c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=6;c.shadowOffsetY=2;
      rr(x0,y0,w,h,rad);
      if(up){
        const g=c.createLinearGradient(x0,y0,x0+w,y0+h);
        if(done.has(i)){g.addColorStop(0,'#f8fbf4');g.addColorStop(1,'#e2efd8')}
        else{g.addColorStop(0,'#fffdf4');g.addColorStop(.6,'#f6efdb');g.addColorStop(1,'#e6dcc2')}
        c.fillStyle=g;c.fill();c.restore();
        rr(x0,y0,w,h,rad);
        c.strokeStyle=done.has(i)?'#3fbf6a':'rgba(120,100,60,.55)';c.lineWidth=done.has(i)?2.2:1;c.stroke();
        glyph(cd.s,x0+w/2,y0+h/2,Math.min(w,h)*0.3,cd.c);
        if(done.has(i)){const cx=x0+w*0.79,cy=y0+h*0.15,s2=Math.min(w,h)*0.11;c.save();c.beginPath();c.moveTo(cx-s2,cy);c.lineTo(cx-s2*0.22,cy+s2*0.72);c.lineTo(cx+s2,cy-s2*0.68);c.strokeStyle='#3fbf6a';c.lineWidth=Math.max(2,s2*0.6);c.lineCap='round';c.lineJoin='round';c.stroke();c.restore()}
        if(an&&an.t==='match'){c.save();c.globalAlpha=0.55*(1-ap);rr(x0-2,y0-2,w+4,h+4,rad+2);c.strokeStyle='#7dffa8';c.lineWidth=3;c.stroke();c.restore()}
      }else{
        const g=c.createLinearGradient(x0,y0,x0+w,y0+h);
        g.addColorStop(0,'#2b4a86');g.addColorStop(.55,'#1d3564');g.addColorStop(1,'#2a4a86');
        c.fillStyle=g;c.fill();c.restore();
        rr(x0,y0,w,h,rad);c.strokeStyle='rgba(255,213,74,.55)';c.lineWidth=1.4;c.stroke();
        rr(x0+w*0.12,y0+h*0.09,w*0.76,h*0.82,rad*0.7);c.strokeStyle='rgba(255,255,255,.14)';c.lineWidth=1;c.stroke();
        c.save();c.globalAlpha=0.5;glyph('dia',x0+w/2,y0+h/2,Math.min(w,h)*0.16,'#ffd54a');c.restore();
      }
    });
    const hh=$('#mmh');if(hh)hh.textContent=(peek&&Date.now()<peek)?'👀 بص على الكروت كويس…':'';
    const el2=$('#mmr');
    if(el2&&fin&&!duel)el2.textContent='🎉 خلصت في '+moves+' حركة و'+Math.round((Date.now()-t0)/1000)+' ثانية'+(peeksUsed?' · استخدمت '+peeksUsed+' بصّة':' · من غير ولا بصّة')+' · جولة جديدة';
  };
  const tick=()=>{ap=Math.min(1,ap+0.22);paint();if(ap<1)later(16,tick);else{animOn=false;for(const k in anim)delete anim[k];paint()}};
  const pulse=(i,t)=>{anim[i]={t};ap=0;if(!animOn){animOn=true;later(16,tick)}};
  const upd=()=>{const a=$('#p1s'),b=$('#p2s'),t=$('#turnT');if(a)a.textContent=sc[0];if(b)b.textContent=sc[1];if(t)t.textContent='دور '+(turn===0?'لاعب ١':'لاعب ٢')};
  const tap=(i)=>{
    if(lock||fin||(peek&&Date.now()<peek)||open.includes(i)||done.has(i))return;
    if(!t0)t0=Date.now();
    open.push(i);beep(520,.05);pulse(i,'flip');
    if(open.length===2){
      moves++;const mv=$('#mv');if(mv)mv.textContent=moves;
      const [a,b]=open;
      if(cards[a].s===cards[b].s){
        done.add(a);done.add(b);found++;open=[];beep(820,.12);pulse(a,'match');pulse(b,'match');
        if(duel){sc[turn]++;upd()}
        const fd=$('#fd');if(fd)fd.textContent=found;
        if(found===NP){fin=true;const sec=Math.max(1,Math.round((Date.now()-t0)/1000));
          if(!bt||sec<bt)store.set('memtime_'+lv,sec);
          const nb=!best||moves<best;if(nb)store.set('membest_'+lv,moves);if(nb){const be=$('#mmb');if(be)be.textContent='الأفضل: '+moves}
          beep(1050,.2);later(160,()=>beep(1300,.2));
          if(duel){const wq=sc[0]===sc[1]?-1:(sc[0]>sc[1]?0:1);
            el.insertAdjacentHTML('beforeend',`<div class="panel pop" style="text-align:center"><div class="big good">${wq<0?'تعادل '+sc[0]+' - '+sc[1]:(wq===0?'لاعب ١':'لاعب ٢')+' كسب '+sc[0]+' - '+sc[1]}</div><div style="margin-top:6px;font-size:14px;opacity:.9">خلصت الكروت كلها · ${moves} حركة</div><div class="row" style="gap:8px;margin-top:12px"><button class="btn" id="dvA" style="flex:1 1 0">ماتش تاني</button><button class="btn alt" id="dvM" style="flex:1 1 0">لعبة عادية</button></div></div>`);
            $('#dvA').onclick=()=>openGame('memory');$('#dvM').onclick=()=>{store.set('memduel',0);openGame('memory')};
            later(60,()=>{const dc=$('#dvA');if(dc&&dc.scrollIntoView)dc.scrollIntoView({block:'center'})})}}
      }else{
        if(duel){turn=1-turn;upd()}
        lock=true;later(760,()=>{open=[];lock=false;paint()});
      }
    }
    paint();
  };
  const build=()=>{
    el.innerHTML=`<div class="row">${[['easy','سهل 🙂'],['mid','عادي 😎'],['hard','صعب 🔥'],['expert','خبير']].map(([k,n])=>`<button class="tab ${lv===k?'on':''}" data-lv="${k}">${n}</button>`).join('')}<button class="tab ${duel?'on':''}" id="dvt">ضد صاحبك</button></div>
      <div class="panel row" style="justify-content:space-around"><span>الحركات: <b id="mv">0</b></span><span>الأزواج: <b id="fd">0</b>/${NP}</span><span class="gold" id="mmb">الأفضل: ${best||'—'}</span></div>
      ${duel?`<div class="panel row" style="justify-content:space-around;font-size:15px"><span>لاعب ١ <b class="gold" id="p1s">0</b></span><span id="turnT" style="font-size:13px;opacity:.9">دور لاعب ١</span><span>لاعب ٢ <b class="gold" id="p2s">0</b></span></div>`:''}
      <div class="muted" style="text-align:center">⏱ الوقت: <b id="tm">0</b> ث · أحسن وقت: ${bt||'—'}${bt?' ث':''}</div>
      <div class="muted" id="mmh" style="text-align:center;font-size:12px;min-height:16px;color:#ffd54a"></div>
      ${duel?'':`<div class="row" style="gap:8px"><button class="btn" id="pkb" style="flex:1 1 0">👀 بص على الكروت · فاضل <span dir="ltr" id="pkn">${PKN}</span> (<span dir="ltr">+2</span> حركة)</button></div>`}
      <div><canvas id="mmc"></canvas></div>
      <button class="btn alt" id="mmr">من الأول</button>`;
    cv=$('#mmc');c=cv.getContext('2d');
    cv.addEventListener('click',e=>{
      const r0=cv.getBoundingClientRect();
      const px=(e.clientX-r0.left)*(BW/Math.max(1,r0.width)),py=(e.clientY-r0.top)*(BH/Math.max(1,r0.height));
      const j=Math.floor((px-gap)/(cardW+gap)),r=Math.floor((py-gap)/(cardH+gap));
      if(j<0||j>=COLS||r<0)return;
      const i=r*COLS+j;if(i<0||i>=cards.length)return;
      const x=gap+j*(cardW+gap),y=gap+r*(cardH+gap);
      if(px<x||px>x+cardW||py<y||py>y+cardH)return;
      tap(i);
    });
    $('#mmr').onclick=()=>openGame('memory');
    $$('[data-lv]',el).forEach(b=>b.onclick=()=>{store.set('memlvl',b.dataset.lv);openGame('memory')});
    $('#dvt').onclick=()=>{store.set('memduel',duel?0:1);openGame('memory')};
    const pkb=$('#pkb');
    if(pkb)pkb.onclick=()=>{
      if(fin||duel||peeks<=0)return;
      if(peek&&Date.now()<peek)return;
      peeks--;peeksUsed++;moves+=2;
      const mv=$('#mv');if(mv)mv.textContent=moves;
      const pn=$('#pkn');if(pn)pn.textContent=peeks;
      if(peeks<=0){pkb.disabled=true;pkb.style.opacity='.45'}
      peek=Date.now()+1300;beep(660,.08);paint();
      later(1350,()=>{peek=0;paint()});
    };
    peek=Date.now()+1600;
    paint();
    later(1700,()=>{peek=0;paint()});
  };
  every(500,()=>{if(t0&&!fin){const tm=$('#tm');if(tm)tm.textContent=Math.round((Date.now()-t0)/1000)}});
  window.__mm=()=>({cards,NP,peeks:()=>peeks,peeksUsed:()=>peeksUsed,PKN,peek:()=>peek,tap,paint,duel:()=>duel,sc:()=>sc.slice(),turn:()=>turn,open:()=>open.slice(),found:()=>found,moves:()=>moves,fin:()=>fin,lock:()=>lock,done:()=>Array.from(done),BW:()=>BW,BH:()=>BH,cardAt:i=>({x:gap+(i%COLS)*(cardW+gap),y:gap+Math.floor(i/COLS)*(cardH+gap),w:cardW,h:cardH})});
  build();
});

/* ===== سرعة رد الفعل ===== */
add('reaction','سرعة رد الفعل','⚡','ألعاب سرعة','اقيس سرعتك لوحدك (5 محاولات) أو اتحدى صاحبك على نفس الموبايل — أول واحد يدوس لما يبقى أخضر',el=>{
  const TOT=5,WIN=3;
  let mode='menu',st='idle',t0=0,tm=null,res=[],fs=0,sc=[0,0],rn=0,gen=0;
  const getB=()=>store.get('rxbest',9999),getA=()=>store.get('rxavg',9999);
  const hist=()=>{const h=store.get('rxhist',[]);return Array.isArray(h)?h:[]};
  const pushHist=(v)=>{const h=hist().slice(-7);h.push(v);store.set('rxhist',h);return h};

  const menu=()=>{
    gen++;mode='menu';st='idle';if(tm){clearTimeout(tm);tm=null}
    el.innerHTML=`<div class="panel" style="text-align:center">
        <div class="big gold">اختار الوضع</div>
        <div style="margin-top:6px;font-size:14px;opacity:.9">أسرع واحدة: ${getB()<9999?getB()+' ms':'—'} · أحسن متوسط: ${getA()<9999?getA()+' ms':'—'}</div>
        <div style="margin-top:6px;font-size:13px;opacity:.75" dir="ltr">${hist().length?hist().slice(-3).join(' · ')+' ms':'لسه مفيش جلسات'}</div>
      </div>
      <div class="panel" style="text-align:center">
        <button class="btn" id="solo">لوحدي · 5 محاولات</button>
        <button class="btn alt" id="duel" style="margin-top:8px">ضد صاحبك · أول 3 جولات</button>
      </div>
      <div class="panel" style="text-align:center;font-size:14px;line-height:1.9">استنى لما الشاشة تبقى خضرا وبعدين دوس بأسرع ما تقدر.<br>لو دوست بدري، الجولة بتتحسب على اللي ضدك.</div>`;
    $('#solo').onclick=()=>solo();
    $('#duel').onclick=()=>duel();
  };

  const solo=()=>{
    gen++;const g=gen;mode='solo';st='idle';res=[];fs=0;
    el.innerHTML=`<div id="pa"><div class="panel muted" id="inf" style="text-align:center"></div>
      <button id="bx" class="card" style="width:100%;height:260px;font-size:24px;font-weight:800;background:#2b1760;color:#fff">اضغط للبدء</button>
      <button class="btn alt" id="bkm" style="margin-top:10px;width:100%">رجوع للأوضاع</button></div>`;
    const box=$('#bx');
    const info=()=>{const b=getB(),a=getA();$('#inf').innerHTML=`المحاولة ${Math.min(res.length+1,TOT)}/${TOT} · أسرع واحدة: ${b<9999?b+' ms':'—'} · أحسن متوسط: ${a<9999?a+' ms':'—'}${fs?' · بدري: '+fs:''}<br><span dir="ltr">${res.map(x=>x+' ms').join(' · ')}</span>`};
    const paint=(bg,txt)=>{box.style.background=bg;box.innerHTML=txt};
    const finish=()=>{
      st='done';
      const avg=Math.round(res.reduce((a,b)=>a+b,0)/TOT),fastest=Math.min.apply(null,res);
      const prevA=getA(),prevB=getB();
      let recA=false,recB=false;
      if(prevA>=9999)store.set('rxavg',avg);
      else if(avg<prevA){recA=true;store.set('rxavg',avg)}
      if(prevB>=9999)store.set('rxbest',fastest);
      else if(fastest<prevB){recB=true;store.set('rxbest',fastest)}
      const rank=avg<220?'صاروخ ⚡':avg<300?'سريع جدًا':avg<400?'كويس':'محتاج تمرين';
      const H=hist(),prev=H.length?H[H.length-1]:null;
      const trend=prev===null?'أول جلسة ليك · اتعوّد وكرر':(prev>avg?('أسرع من آخر جلسة بـ '+(prev-avg)+' ms'):(prev<avg?('أبطأ من آخر جلسة بـ '+(avg-prev)+' ms'):'زي آخر جلسة بالظبط'));
      const hh=pushHist(avg);
      const mxr=Math.max.apply(null,res)||1;
      const bars=res.map(r=>'<div style="width:18px;height:'+Math.round(10+(1-r/mxr)*54)+'px;background:linear-gradient(180deg,#ffd54a,#ff9f1a);border-radius:6px"></div>').join('');
      info();
      const pa=$('#pa');if(pa)pa.style.display='none';
      el.insertAdjacentHTML('beforeend',`<div class="panel pop" style="text-align:center">
        <div class="big good">متوسطك <span dir="ltr">${avg} ms</span></div>
        <div style="margin-top:6px">${rank}${recA?' · رقم قياسي جديد':''}</div>
        <div style="margin-top:4px;font-size:14px;opacity:.9">أسرع واحدة: ${fastest} ms${recB?' · رقم قياسي جديد':''}${fs?' · دوست بدري '+fs+' مرة':''}</div>
        <div style="margin-top:4px;font-size:14px;opacity:.85" dir="ltr">${res.join(' · ')} ms</div>
        <div style="margin-top:8px;font-size:13.5px;color:#ffd54a;font-weight:700">${trend}</div>
        <div style="display:flex;align-items:flex-end;justify-content:center;gap:6px;height:66px;margin-top:8px">${bars}</div>
        <div style="font-size:11.5px;opacity:.6">كل عمود محاولة · الأعلى أسرع</div>
        <div style="margin-top:4px;font-size:12px;opacity:.7" dir="ltr">${hh.slice(-4).join(' · ')} ms</div>
        <div class="row" style="gap:8px;margin-top:14px"><button class="btn" id="ag" style="flex:1 1 0">العب تاني</button><button class="btn alt" id="sh" style="flex:1 1 0">شارك</button></div>
        <button class="btn alt" id="mn" style="margin-top:8px;width:100%">تغيير الوضع</button>
      </div>`);
      $('#ag').onclick=()=>solo();
      $('#mn').onclick=menu;
      $('#sh').onclick=()=>shareResult('reaction','متوسط رد فعلي '+avg+' ms ('+rank.replace(' ⚡','')+') في «سرعة رد الفعل» على الفحل جيمنج');
    };
    const arm=()=>{
      if(g!==gen)return;
      st='wait';paint('#c62828','استنى الأخضر...');
      tm=setTimeout(()=>{if(g!==gen)return;st='go';t0=performance.now();paint('#2e9e5a','دوس!!');beep(900,.1)},1200+Math.random()*2400);
      onLeave(()=>clearTimeout(tm));
    };
    box.onclick=()=>{
      if(g!==gen||st==='done')return;
      if(st==='idle'){if(res.length>=TOT){res=[];fs=0;info()}arm();return}
      if(st==='wait'){clearTimeout(tm);tm=null;st='idle';fs++;beep(200,.12);info();paint('#6a1b9a','بدري أوي · اضغط تاني (مش هتتحسب)');return}
      const ms=Math.round(performance.now()-t0);st='idle';res.push(ms);beep(700,.05);
      if(res.length>=TOT)finish();
      else{info();paint('#1565c0',ms+' ms<br><small>اضغط للمحاولة الجاية</small>')}
    };
    $('#bkm').onclick=menu;
    info();
  };

  const duel=()=>{
    gen++;const g=gen;mode='duel';sc=[0,0];rn=0;st='idle';
    el.innerHTML=`<div id="pa">
      <div class="panel row" style="justify-content:space-around"><span>لاعب ١ <b class="gold big" id="s1">0</b></span><span>لاعب ٢ <b class="gold big" id="s2">0</b></span></div>
      <div class="panel muted" id="inf" style="text-align:center;font-size:14px">أول واحد يوصل ${WIN} جولات ياخد الماتش</div>
      <button id="p1" class="card" style="width:100%;height:140px;font-size:21px;font-weight:800;background:#2b1760;color:#fff;border-top:5px solid #ffd54a">لاعب ١ — استنى...</button>
      <button id="p2" class="card" style="width:100%;height:140px;font-size:21px;font-weight:800;background:#12324f;color:#fff;margin-top:8px;border-top:5px solid #4fc3f7">لاعب ٢ — استنى...</button>
      <button class="btn alt" id="bkm" style="margin-top:10px;width:100%">رجوع للأوضاع</button>
    </div>`;
    const setScore=()=>{$('#s1').textContent=sc[0];$('#s2').textContent=sc[1]};
    const msg=t=>{$('#inf').textContent=t};
    const reset=(txt)=>{const a=$('#p1'),b=$('#p2');a.style.background='#2b1760';b.style.background='#12324f';a.innerHTML='لاعب ١ — '+txt;b.innerHTML='لاعب ٢ — '+txt};
    const finishMatch=who=>{
      st='over';
      const pa=$('#pa');if(pa)pa.style.display='none';
      el.insertAdjacentHTML('beforeend',`<div class="panel pop" style="text-align:center">
        <div class="big good">${who===0?'لاعب ١':'لاعب ٢'} كسب الماتش <span dir="ltr" style="display:inline-block">${sc[0]} - ${sc[1]}</span></div>
        <div style="margin-top:6px;font-size:14px;opacity:.9">أول واحد يوصل ${WIN} جولات</div>
        <div class="row" style="gap:8px;margin-top:14px"><button class="btn" id="ag" style="flex:1 1 0">ماتش تاني</button><button class="btn alt" id="sh" style="flex:1 1 0">شارك</button></div>
        <button class="btn alt" id="mn" style="margin-top:8px;width:100%">تغيير الوضع</button>
      </div>`);
      $('#ag').onclick=()=>duel();
      $('#mn').onclick=menu;
      $('#sh').onclick=()=>shareResult('reaction','ماتش سرعة رد الفعل خلص '+sc[0]+' - '+sc[1]+' على الفحل جيمنج');
    };
    const arm=()=>{
      if(g!==gen)return;
      st='wait';rn++;reset('استنى...');msg('الجولة '+rn+' · استنوا الأخضر');
      tm=setTimeout(()=>{if(g!==gen)return;st='go';t0=performance.now();
        $('#p1').style.background='#2e9e5a';$('#p2').style.background='#2e9e5a';
        $('#p1').innerHTML='لاعب ١ دوس!!';$('#p2').innerHTML='لاعب ٢ دوس!!';beep(900,.1)},1200+Math.random()*2400);
      onLeave(()=>clearTimeout(tm));
    };
    const award=(who,early)=>{
      st='round';
      sc[who]++;setScore();
      const ms=early?0:Math.round(performance.now()-t0);
      msg((who===0?'لاعب ١':'لاعب ٢')+' خد الجولة'+(early?' (اللي ضدك دوست بدري)':ms?' في '+ms+' ms':''));
      if(sc[who]>=WIN){finishMatch(who);return}
      later(1100,()=>{if(g!==gen)return;arm()});
    };
    const tap=i=>{
      if(g!==gen||st==='over'||st==='round')return;
      if(st==='wait'){if(tm){clearTimeout(tm);tm=null}beep(200,.12);award(1-i,true);return}
      if(st==='go')award(i,false);
    };
    $('#p1').onclick=()=>tap(0);
    $('#p2').onclick=()=>tap(1);
    $('#bkm').onclick=menu;
    arm();
  };

  window.__rx=()=>({mode:()=>mode,st:()=>st,res:()=>res,fs:()=>fs,sc:()=>sc,rounds:()=>rn,menu,solo,duel,
    hist:()=>hist(),
    forceGo:(d)=>{if(st==='done')return false;clearTimeout(tm);tm=null;st='go';t0=performance.now()-(d||120);const b=$('#bx');if(b)b.click();return true},
    tap:()=>{const b=$('#bx');if(b)b.click()}});
  menu();
});

/* ===== سرعة الضغط ===== */
add('tap','سرعة الضغط','👆','ألعاب سرعة','اضغط أكتر في ٥ أو ١٠ أو ٣٠ ثانية',el=>{
  const W=640,H=720,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const D=+store.get('tapdur',10);
  const key='tapbest'+(D===10?'':'_'+D);
  const RC=+store.get('tapriv',4)||0;
  let rv=0,rivWin=null;
  let best=store.get(key,0)||0;
  let n=0,state='idle',t0=0,gt=0,pulse=0,waves=[],parts=[],loopOn=true,last=Date.now(),cps=0,times=[];
  el.innerHTML=`<div class="row" dir="ltr" style="justify-content:center;gap:6px;margin-bottom:6px">${[5,10,30].map(k=>`<button class="tab ${D===k?'on':''}" data-d="${k}">${k} ثانية</button>`).join('')}</div>
  <div class="row" dir="rtl" style="justify-content:center;gap:6px;margin-bottom:6px">${[[0,'بدون خصم'],[4,'خصم 4/ث'],[6,'خصم 6/ث'],[8,'خصم 8/ث']].map(([k,nm])=>`<button class="tab ${RC===k?'on':''}" data-r="${k}" style="font-size:12px;padding:6px 10px">${nm}</button>`).join('')}</div>
  <div class="panel row" style="justify-content:space-around;gap:4px;font-size:13px"><span>الوقت <b class="big" id="tt">${D}</b></span><span>الضغطات <b class="gold big" id="tn">0</b></span><span class="gold">الأفضل <b class="big" id="tb">${best}</b></span></div>
  <div class="panel" id="race" style="padding:8px 10px;margin-top:8px">
    <div style="display:flex;align-items:center;gap:6px;font-size:12px;margin-bottom:5px"><span style="width:42px">إنت</span><div style="flex:1;height:10px;border-radius:6px;background:#ffffff1a;overflow:hidden"><div id="rb1" style="height:100%;width:0;background:linear-gradient(90deg,#ffd54a,#ffb300)"></div></div><b id="rn1" style="width:32px;text-align:left">0</b></div>
    <div style="display:flex;align-items:center;gap:6px;font-size:12px"><span style="width:42px">الخصم</span><div style="flex:1;height:10px;border-radius:6px;background:#ffffff1a;overflow:hidden"><div id="rb2" style="height:100%;width:0;background:linear-gradient(90deg,#ff6b81,#c2185b)"></div></div><b id="rn2" style="width:32px;text-align:left">0</b></div>
  </div>
  <div class="row"><canvas id="tc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#10182e;border-radius:14px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px">دوس على الدايرة بأسرع ما تقدر · كل ما تسرّع النغمة بتعلى</div>`;
  const cv=$('#tc'),g=cv.getContext('2d');
  $$('.tab[data-d]',el).forEach(b=>b.onclick=()=>{store.set('tapdur',+b.dataset.d);openGame('tap')});
  $$('.tab[data-r]',el).forEach(b=>b.onclick=()=>{store.set('tapriv',+b.dataset.r);openGame('tap')});
  const race=()=>{
    const rn1=$('#rn1'),rn2=$('#rn2'),rb1=$('#rb1'),rb2=$('#rb2');
    const rr2=Math.round(rv),mx=Math.max(1,n,rr2);
    if(rn1)rn1.textContent=n;if(rn2)rn2.textContent=rr2;
    if(rb1)rb1.style.width=Math.round(n/mx*100)+'%';
    if(rb2)rb2.style.width=Math.round(rr2/mx*100)+'%';
  };
  const CX=W/2,CY=H/2,R=228;
  const pt=e=>{if(e&&e.cancelable)e.preventDefault();
    if(state==='done'){reset();return}
    if(state==='idle'){state='run';t0=gt;n=0;times=[];cps=0;rv=0;rivWin=null;$('#tn').textContent='0';race()}
    if(state==='run'){
      n++;times.push(gt);if(times.length>12)times.shift();
      const span=times.length>1?(times[times.length-1]-times[0]):0;
      cps=span>0.05?(times.length-1)/span:0;
      $('#tn').textContent=n;
      pulse=1;waves.push({r:R*0.82,a:1});
      beep(Math.min(1400,300+n*9),.025);buzz(8);
      for(let i=0;i<5;i++){const a=rr(TAU),v=rr(80,240);parts.push({x:CX+Math.cos(a)*R*0.6,y:CY+Math.sin(a)*R*0.6,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:rr(10,20),c:'#ffd54a',s:rr(1.5,3)})}
    }
  };
  cv.addEventListener('pointerdown',pt,{passive:false});
  cv.addEventListener('touchstart',pt,{passive:false});
  const reset=()=>{
    state='idle';n=0;cps=0;times=[];waves=[];parts=[];pulse=0;gt=0;t0=0;rv=0;rivWin=null;last=Date.now();
    $('#tn').textContent='0';$('#tt').textContent=D;$('#tb').textContent=best;if($('#race'))race();
    const e2=el.querySelector('#tend');if(e2)e2.remove();
  };
  const finish=()=>{
    state='done';beep(280,.35);$('#tt').textContent='0';
    const rec=n>best;if(rec){best=n;store.set(key,best);$('#tb').textContent=best}
    const per=(n/D).toFixed(1);
    const rvT=Math.round(rv);
    rivWin=RC>0?(n>rvT?1:(n===rvT?0:-1)):null;
    const riv=RC>0?('<div class="muted" style="font-size:13px;margin-top:4px">'+(rivWin===1?'كسبت الخصم ':rivWin===0?'تعادل مع الخصم':'الخصم كسبك ')+'· إنت '+n+' والخصم '+rvT+'</div>'):'';
    el.insertAdjacentHTML('beforeend',`<div class="panel pop" id="tend" style="text-align:center"><div class="big ${rec?'gold':'bad'}">${n} ضغطة · ${per} في الثانية${rec?' 🏆 رقم قياسي':''}</div>${riv}<button class="btn" id="tw" style="margin-top:8px">العب تاني</button></div>`);
    $('#tw').onclick=()=>reset();
  };
  const draw=()=>{
    const bg=g.createRadialGradient(CX,CY-60,60,CX,CY,H*.8);
    bg.addColorStop(0,'#1c2a4d');bg.addColorStop(1,'#0a1020');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    const left=state==='run'?Math.max(0,D-(gt-t0)):D;
    const frac=left/D;
    for(const w2 of waves){g.strokeStyle='rgba(255,213,74,'+(0.5*w2.a).toFixed(3)+')';g.lineWidth=6;g.beginPath();g.arc(CX,CY,w2.r,0,TAU);g.stroke()}
    g.strokeStyle='rgba(255,255,255,.10)';g.lineWidth=20;g.beginPath();g.arc(CX,CY,R+34,0,TAU);g.stroke();
    const tg=g.createLinearGradient(0,CY-R,0,CY+R);tg.addColorStop(0,'#7ee787');tg.addColorStop(.6,'#ffd54a');tg.addColorStop(1,'#ff7043');
    g.strokeStyle=tg;g.lineWidth=20;g.lineCap='round';
    g.beginPath();g.arc(CX,CY,R+34,-Math.PI/2,-Math.PI/2+TAU*frac);g.stroke();
    const sc=1+0.05*pulse;
    g.save();g.translate(CX,CY);g.scale(sc,sc);
    const padg=g.createRadialGradient(-40,-70,20,0,0,R);
    padg.addColorStop(0,'#3b4f86');padg.addColorStop(.7,'#22305a');padg.addColorStop(1,'#141d36');
    g.fillStyle=padg;g.beginPath();g.arc(0,0,R,0,TAU);g.fill();
    g.strokeStyle='rgba(255,255,255,.16)';g.lineWidth=3;g.beginPath();g.arc(0,0,R-2,0,TAU);g.stroke();
    g.strokeStyle='rgba(255,255,255,.07)';g.lineWidth=2;
    for(let i=1;i<=3;i++){g.beginPath();g.arc(0,0,R-i*46,0,TAU);g.stroke()}
    g.fillStyle='rgba(255,255,255,.05)';g.beginPath();g.ellipse(0,-R*0.55,R*0.62,R*0.24,0,0,TAU);g.fill();
    g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
    if(state==='idle'){
      g.fillStyle='#ffe08a';g.font='bold 64px system-ui,-apple-system,sans-serif';
      g.fillText('دوس',0,-30);
      g.fillStyle='#a9c1ff';g.font='bold 34px system-ui,-apple-system,sans-serif';
      g.fillText('للبدء',0,40);
    }else{
      g.direction='ltr';
      g.fillStyle='#ffffff';g.font='bold 132px system-ui,-apple-system,sans-serif';
      g.fillText(''+n,0,-16);
      g.fillStyle='#ffd54a';g.font='bold 40px system-ui,-apple-system,sans-serif';
      g.fillText(cps.toFixed(1),0,96);
      g.direction='rtl';
      g.fillStyle='#8fa8e8';g.font='bold 24px system-ui,-apple-system,sans-serif';
      g.fillText('في الثانية',0,140);
    }
    g.restore();
    for(const p of parts){g.globalAlpha=Math.max(0,Math.min(1,p.l/20));g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,p.s,0,TAU);g.fill()}
    g.globalAlpha=1;
  };
  const step=(dt)=>{
    if(!loopOn)return;
    gt+=dt;
    if(state==='run'&&gt-t0>=D){finish()}
    if(state==='run'){$('#tt').textContent=Math.ceil(Math.max(0,D-(gt-t0)));if(RC>0){rv+=RC*dt;race()}}
    pulse=Math.max(0,pulse-dt*6);
    for(const w2 of waves){w2.r+=520*dt;w2.a-=dt*2.2}
    waves=waves.filter(w2=>w2.a>0);
    for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.94;p.vy*=.94;p.l-=dt*50}
    parts=parts.filter(p=>p.l>0);
    draw();
  };
  reset();
  every(16,()=>{const nn=Date.now();const dt=Math.min(.05,(nn-last)/1000);last=nn;step(dt)});
  window.__tp={n:()=>n,D,state:()=>state,cps:()=>cps,tap:()=>pt({cancelable:false}),step:(k)=>{for(let i=0;i<(k||1);i++)step(1/60)},render:draw,off:()=>{loopOn=false},run:()=>{loopOn=true;last=Date.now()},reset,finish,
    rc:()=>RC,rival:()=>+rv.toFixed(2),rivWin:()=>rivWin,tapN:(k)=>{for(let i=0;i<(k||1);i++)pt({cancelable:false});return n},box:()=>el};
});

/* ===== وقّف على 10 ===== */
add('stop10','وقّف على 10','⏱️','ألعاب سرعة','٥ محاولات: وقّف الساعة على الرقم المطلوب (٥ أو ١٠ أو ١٥ ثانية) بأقل فرق',el=>{
  const TG=+store.get('s10tg',10),key='s10best_'+TG,akey='s10avg_'+TG;
  const N=5;
  let t0=0,run=false,id=null,round=0,done=false,errs=[],score=0,hidden=false,cur=0,lastErr=0,lastStopped=false;
  let bestRound=store.get(key,99),bestAvg=store.get(akey,0);
  const pts=e=>Math.max(0,Math.round(100-e*200));
  el.innerHTML=`<div class="row">${[5,10,15].map(k=>`<button class="tab ${TG===k?'on':''}" data-t="${k}">${k} ثواني</button>`).join('')}</div>
  <canvas id="s10c" width="640" height="360" style="width:100%;max-width:340px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 24px #00000055"></canvas>
  <div class="panel" style="text-align:center"><div class="muted">الساعة بتختفي بعد ثانيتين. وقّفها أقرب ما يمكن لـ ${TG}.00</div><div class="huge" id="d">0.00</div><div class="big" id="r"></div><div class="muted" id="rd">المحاولة 0 من ${N} · النقاط 0</div><div class="muted" id="h">أفضل محاولة: ${bestRound<99?bestRound.toFixed(2)+' ث':'—'} · أفضل متوسط: ${bestAvg?bestAvg.toFixed(2)+' ث':'—'}</div><div id="dots" style="display:flex;gap:7px;justify-content:center;margin-top:9px">${'<span style="width:26px;height:8px;border-radius:5px;background:#ffffff22;display:inline-block"></span>'.repeat(N)}</div></div>
  <button class="btn" id="b">ابدأ الجولة</button><div id="res"></div>`;
  $$('[data-t]',el).forEach(b=>b.onclick=()=>{store.set('s10tg',+b.dataset.t);openGame('stop10')});
  const cv=$('#s10c'),g=cv.getContext('2d');
  const W=640,H=360,CX=320,CY=206,R=132,A0=Math.PI*0.75,A1=Math.PI*2.25;
  const MAXS=TG*4/3;
  const ang=s=>A0+(Math.min(MAXS,Math.max(0,s))/MAXS)*(A1-A0);
  const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
  const paint=(sec,stopped)=>{
    g.direction='rtl';
    g.clearRect(0,0,W,H);
    const bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#1d2a52');bg.addColorStop(1,'#0a1022');
    g.fillStyle=bg;rr(0,0,W,H,26);g.fill();
    g.lineCap='round';
    g.lineWidth=16;g.strokeStyle='rgba(255,255,255,.08)';g.beginPath();g.arc(CX,CY,R,A0,A1);g.stroke();
    for(let i=0;i<=TG*2;i++){const a=ang(i*0.5);
      g.strokeStyle=(i%2===0)?'rgba(255,255,255,.30)':'rgba(255,255,255,.14)';g.lineWidth=(i%2===0)?3:2;
      g.beginPath();g.moveTo(CX+Math.cos(a)*(R-24),CY+Math.sin(a)*(R-24));g.lineTo(CX+Math.cos(a)*(R-10),CY+Math.sin(a)*(R-10));g.stroke()}
    const at=ang(TG);
    g.save();g.shadowColor='#ffd93d';g.shadowBlur=16;g.strokeStyle='#ffd93d';g.lineWidth=5;
    g.beginPath();g.moveTo(CX+Math.cos(at)*(R-32),CY+Math.sin(at)*(R-32));g.lineTo(CX+Math.cos(at)*(R+14),CY+Math.sin(at)*(R+14));g.stroke();g.restore();
    g.fillStyle='#ffd93d';g.font='bold 22px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';
    g.fillText(TG+'.00',CX+Math.cos(at)*(R+48),CY+Math.sin(at)*(R+48));
    const show=stopped||sec<2;
    if(show){
      g.strokeStyle='rgba(120,180,255,.85)';g.lineWidth=14;g.beginPath();g.arc(CX,CY,R,A0,ang(sec));g.stroke();
      const a=ang(sec);
      g.strokeStyle='#eaf2ff';g.lineWidth=4;g.beginPath();g.moveTo(CX,CY);g.lineTo(CX+Math.cos(a)*(R-18),CY+Math.sin(a)*(R-18));g.stroke();
      g.fillStyle='#eaf2ff';g.beginPath();g.arc(CX,CY,9,0,7);g.fill();
    }else{
      g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=14;g.beginPath();g.arc(CX,CY,R,A0,ang(MAXS));g.stroke();
    }
    if(stopped){
      const a=ang(sec),b=ang(TG);
      g.strokeStyle=(lastErr<0.1)?'#4dff87':(lastErr<0.3)?'#ffd93d':'#ff8a8a';
      g.lineWidth=10;g.beginPath();g.arc(CX,CY,R-36,Math.min(a,b),Math.max(a,b));g.stroke();
      g.strokeStyle='#ffffff';g.lineWidth=3;
      g.beginPath();g.moveTo(CX+Math.cos(a)*(R-52),CY+Math.sin(a)*(R-52));g.lineTo(CX+Math.cos(a)*(R+6),CY+Math.sin(a)*(R+6));g.stroke();
    }
    g.fillStyle='#8fa3c8';g.font='bold 18px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';
    g.fillText(show?'الوقت':'الساعة اختفت',CX,CY+56);
  };
  paint(0,false);
  const dots=()=>{const d=$('#dots');if(!d)return;const kids=d.children;for(let i=0;i<N;i++){const k=kids[i];if(!k)continue;k.style.background=errs[i]===undefined?'#ffffff22':(errs[i]<0.1?'#4dff87':errs[i]<0.3?'#ffd93d':'#ff8a8a')}};
  const sync=()=>{$('#rd').textContent='المحاولة '+round+' من '+N+' · النقاط '+score;$('#h').textContent='أفضل محاولة: '+(bestRound<99?bestRound.toFixed(2)+' ث':'—')+' · أفضل متوسط: '+(bestAvg?bestAvg.toFixed(2)+' ث':'—');dots()};
  const startRound=()=>{
    if(done)return;
    if(round>=N)return;
    run=true;hidden=false;cur=0;lastStopped=false;round++;
    $('#b').textContent='وقّف!';$('#r').textContent='';$('#res').innerHTML='';
    t0=performance.now();
    clearInterval(id);
    id=setInterval(()=>{const s=(performance.now()-t0)/1000;cur=s;if(s>=2){hidden=true;$('#d').textContent='؟.؟؟'}else{$('#d').textContent=s.toFixed(2)}paint(s,false)},30);
    sync();
  };
  const stopRound=()=>{
    if(!run)return;
    run=false;clearInterval(id);
    const s=(performance.now()-t0)/1000;cur=s;lastStopped=true;
    $('#d').textContent=s.toFixed(2);
    const df=Math.abs(s-TG);lastErr=df;errs.push(df);score+=pts(df);
    if(df<bestRound){bestRound=df;store.set(key,df)}
    const msg=(df<0.05)?'<span class="good">أسطورة</span>':(df<0.3)?'<span class="gold">قريب جدًا</span>':'<span class="bad">فرق '+df.toFixed(2)+' ثانية</span>';
    $('#r').innerHTML=msg+' <span class="muted">(+'+pts(df)+' نقطة)</span>';
    paint(s,true);
    if(round>=N){finish()}else{$('#b').textContent='المحاولة '+(round+1)+' من '+N}
    sync();
  };
  const finish=()=>{
    done=true;
    const avg=errs.reduce((a,b)=>a+b,0)/errs.length;
    const mn=Math.min.apply(null,errs);
    const rec=!bestAvg||avg<bestAvg;
    if(rec){bestAvg=avg;store.set(akey,avg)}
    $('#b').textContent='جولة جديدة';$('#b').onclick=()=>openGame('stop10');
    const card=$('#res');
    card.innerHTML='<div class="panel" style="text-align:center;border:1px solid #4dff8766"><div class="big good">جولة خلصت</div><div>'+score+' من '+(N*100)+' نقطة</div><div class="muted">متوسط الفرق '+avg.toFixed(2)+' ثانية · أحسن محاولة '+mn.toFixed(2)+' ثانية</div><div class="muted">'+(rec?'رقم قياسي جديد في المتوسط':'أفضل متوسط: '+bestAvg.toFixed(2)+' ثانية')+'</div><div class="muted" dir="ltr">'+errs.map(x=>x.toFixed(2)).join(' / ')+'</div><div class="row" style="margin-top:9px"><button class="btn sm" id="ag" style="flex:1 1 0;white-space:nowrap">جولة جديدة</button><button class="btn sm" id="sh" style="flex:1 1 0;white-space:nowrap">شارك</button></div></div>';
    $('#ag').onclick=()=>openGame('stop10');
    $('#sh').onclick=()=>shareResult('stop10','جمعت '+score+' من '+(N*100)+' نقطة في «وقّف على '+TG+'» على الفحل جيمنج');
    later(60,()=>{if(card&&card.scrollIntoView)card.scrollIntoView({block:'center'})});
    sync();
  };
  $('#b').onclick=()=>{if(run)stopRound();else{if(done)return;startRound()}};
  onLeave(()=>clearInterval(id));
  window.__s10=()=>({TG,N:()=>N,round:()=>round,errs:()=>errs.slice(),score:()=>score,done:()=>done,run:()=>run,
    start:startRound,stop:stopRound,setElapsed:(sec)=>{t0=performance.now()-sec*1000},
    elapsed:()=>run?(performance.now()-t0)/1000:cur,hidden:()=>hidden,digits:()=>$('#d').textContent,
    bestRound:()=>bestRound,bestAvg:()=>bestAvg,pts:pts,
    res:()=>($('#res')?$('#res').textContent.trim():''),msg:()=>($('#r')?$('#r').textContent.trim():''),
    canvas:()=>cv.width});
});

/* ===== اللون المختلف ===== */
add('odd','اللون المختلف (مستويات)','🎨','ألعاب سرعة','لاقي المربع المختلف (٣ مستويات): كل إجابة صح بتزوّد السلسلة والوقت، و٣ غلطات بتخلص اللعبة',el=>{
  const L=store.get('oddlvl','mid'),K={easy:1.7,mid:1,hard:.55}[L];
  const key='oddbest'+(L==='mid'?'':'_'+L),keyC='oddcombo'+(L==='mid'?'':'_'+L);
  let best=+store.get(key,0)||0,bestInit=best;
  let bestCombo=+store.get(keyC,0)||0,bestComboInit=bestCombo;
  let lv=1,score=0,combo=0,lives=3,left=30,phase='run',endReason='',stop=null,ended=false;
  let oddI=-1,dfv=0;
  let n=3,hue=200,odd=0,diff=10;
  let cv=null,c=null,BS=332,pad=9,gap=5,cell=90,DPR=1,ap=1,animOn=false,errI=-1,burst=-1;
  const rr=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  const measure=()=>{const host=cv.parentElement,pw=host?host.clientWidth:0;BS=Math.max(258,Math.min(400,Math.round(pw||332)));
    pad=Math.round(BS*0.032);gap=Math.round(BS*0.014);cell=(BS-2*pad-(n-1)*gap)/n;DPR=Math.min(3,window.devicePixelRatio||1)};
  const tx=i=>pad+(i%n)*(cell+gap),ty=i=>pad+Math.floor(i/n)*(cell+gap);
  const paint=()=>{
    if(!cv||!cv.isConnected)return;
    measure();
    const S=Math.round(BS*DPR);
    if(cv.width!==S||cv.height!==S){cv.width=S;cv.height=S}
    cv.style.width=BS+'px';cv.style.height=BS+'px';
    c.setTransform(DPR,0,0,DPR,0,0);c.clearRect(0,0,BS,BS);
    const bg=c.createLinearGradient(0,0,BS,BS);
    bg.addColorStop(0,'#1b2a4e');bg.addColorStop(.5,'#101a2f');bg.addColorStop(1,'#182742');
    rr(0,0,BS,BS,BS*0.028);c.fillStyle=bg;c.fill();
    const sh=errI>=0?Math.sin(ap*Math.PI*6)*(1-ap)*BS*0.012:0;
    c.save();c.translate(sh,0);
    const rad=Math.max(5,cell*0.18);
    const intro=ap<1?0.92+0.08*ap:1,alpha=ap<1?0.55+0.45*ap:1;
    for(let i=0;i<n*n;i++){
      const x=tx(i),y=ty(i);
      const w=cell*intro,h=cell*intro,ox=x+(cell-w)/2,oy=y+(cell-h)/2;
      const light=i===odd?50+diff:50;
      c.save();c.globalAlpha=alpha;
      c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=3;c.shadowOffsetY=1.5;
      rr(ox,oy,w,h,rad);c.fillStyle='hsl('+hue+',68%,'+light+'%)';c.fill();c.restore();
      c.save();c.globalAlpha=alpha;
      rr(ox,oy,w,h,rad);
      const g2=c.createLinearGradient(ox,oy,ox+w,oy+h);
      g2.addColorStop(0,'rgba(255,255,255,.14)');g2.addColorStop(.45,'rgba(255,255,255,0)');g2.addColorStop(1,'rgba(0,0,0,.16)');
      c.fillStyle=g2;c.fill();
      c.strokeStyle='rgba(255,255,255,.10)';c.lineWidth=1;c.stroke();
      if(i===errI&&ap<1){c.strokeStyle='rgba(255,82,82,'+(0.9*(1-ap))+')';c.lineWidth=3;c.stroke()}
      if(i===burst&&ap<1){c.strokeStyle='rgba(255,213,74,'+(0.9*(1-ap))+')';c.lineWidth=3;c.stroke()}
      c.restore();
    }
    c.restore();
    const prog=Math.min(1,lv/14);
    const by=BS-pad*0.4,pw2=BS-2*pad,ph=Math.max(3,BS*0.011);
    rr(pad,by-pad*0.5,pw2,ph,ph/2);c.fillStyle='rgba(255,255,255,.10)';c.fill();
    if(prog>0){rr(pad,by-pad*0.5,Math.max(ph,pw2*prog),ph,ph/2);c.fillStyle='#ffd54a';c.fill()}
  };
  const tick=()=>{ap=Math.min(1,ap+0.16);paint();if(ap<1)later(16,tick);else{animOn=false;errI=-1;burst=-1;paint()}};
  const pulse=(i,kind)=>{if(kind==='err')errI=i;else burst=i;ap=0;if(!animOn){animOn=true;later(16,tick)}};
  const hearts=()=>{
    const h=$('#hs');if(!h)return;
    let s='';
    for(let i=0;i<3;i++)s+='<span style="display:inline-block;width:11px;height:11px;border-radius:50%;margin:0 2px;background:'+(i<lives?'#ff5d5d':'#ffffff26')+'"></span>';
    h.innerHTML=s;
  };
  const hud=()=>{
    const a=$('#t');if(a)a.textContent=Math.max(0,Math.ceil(left));
    const b=$('#s');if(b)b.textContent=score;
    const d=$('#cm');if(d)d.textContent=combo>0?('x'+(1+Math.min(3,Math.floor(combo/3)))):'—';
    const e=$('#bs');if(e)e.textContent=best||'—';
    hearts();
  };
  const round=()=>{
    n=Math.min(8,2+Math.floor(lv/2)+1);
    hue=rand(360);
    diff=Math.max(L==='hard'?2.5:5*Math.min(1,K),(26-lv*1.5)*K);
    odd=rand(n*n);oddI=odd;dfv=diff;errI=-1;burst=-1;
    ap=0;if(!animOn){animOn=true;later(16,tick)}else paint();
  };
  const endCard=()=>{
    const w2=$('#owrap');if(w2)w2.style.display='none';
    const nb=score>bestInit;
    if(score>best){best=score;store.set(key,best)}
    if(combo>bestCombo){bestCombo=combo;store.set(keyC,combo)}
    const e2=$('#oend');
    if(e2)e2.innerHTML='<div class="panel" style="text-align:center;padding:14px 12px;background:linear-gradient(160deg,#2a1f4d,#171029);border:1px solid #ffffff1a">'+
      '<div class="muted" style="font-size:14px">'+(endReason==='lives'?'خلصت القلوب':'خلص الوقت')+'</div>'+
      '<div class="big" style="font-size:48px;color:#ffd54a;line-height:1.1">'+score+'</div>'+
      (nb?'<div style="color:#4dff87;font-weight:800">رقم قياسي جديد</div>':'<div class="muted" style="font-size:12.5px">'+(bestInit>0?('أفضل نتيجة: '+bestInit):'لسه مفيش رقم')+'</div>')+
      '<div class="muted" style="font-size:13px;margin-top:6px">أطول سلسلة '+(combo>bestComboInit?combo:bestComboInit)+' · المستوى '+lv+'</div>'+
      '<button class="btn" id="oagain" style="margin-top:10px">العب تاني</button></div>';
    const ag=$('#oagain');if(ag)ag.onclick=()=>openGame('odd');
  };
  const finish=(reason)=>{
    if(phase!=='run')return;
    phase='end';endReason=reason;ended=true;
    if(stop){stop();stop=null}
    if(combo>bestCombo){bestCombo=combo}
    endCard();
    beep(260,.3);
  };
  const tap=(i)=>{
    if(phase!=='run'||i<0||i>=n*n)return;
    if(i===odd){
      combo++;lv++;
      const pts=1+Math.min(3,Math.floor(combo/3));
      score+=pts;
      if(combo>bestCombo){bestCombo=combo;store.set(keyC,bestCombo)}
      left=Math.min(45,left+0.6);
      beep(700+Math.min(500,combo*20),.05);pulse(i,'ok');hud();round();
    }else{
      combo=0;lives--;score=Math.max(0,score-1);
      beep(200,.15);buzz(100);pulse(i,'err');hud();
      if(lives<=0)finish('lives');
    }
  };
  const build=()=>{
    el.innerHTML=`<div class="row">${[['easy','سهل'],['mid','عادي'],['hard','صعب']].map(([k,nm])=>`<button class="tab ${L===k?'on':''}" data-lv="${k}">${nm}</button>`).join('')}</div>
      <div class="panel row" style="justify-content:space-around;gap:2px;font-size:12.5px;padding:8px 4px"><span>الوقت <b id="t">30</b></span><span>النقاط <b id="s">0</b></span><span>سلسلة <b id="cm">—</b></span><span id="hs"></span></div>
      <div class="muted" style="text-align:center;font-size:12px;margin-bottom:6px">الأفضل <b id="bs" class="gold">${best}</b></div>
      <div id="owrap"><canvas id="odc"></canvas></div>
      <div id="oend"></div>`;
    cv=$('#odc');c=cv.getContext('2d');
    cv.addEventListener('click',e=>{
      const r0=cv.getBoundingClientRect();
      const px=(e.clientX-r0.left)*(BS/Math.max(1,r0.width)),py=(e.clientY-r0.top)*(BS/Math.max(1,r0.height));
      for(let i=0;i<n*n;i++){const x=tx(i),y=ty(i);if(px>=x&&px<=x+cell&&py>=y&&py<=y+cell){tap(i);return}}
    });
    $$('[data-lv]',el).forEach(b=>b.onclick=()=>{store.set('oddlvl',b.dataset.lv);openGame('odd')});
    round();hud();
    stop=every(100,()=>{
      if(phase!=='run')return;
      left-=0.1;
      if(left<=0){left=0;hud();finish('time');return}
      hud();
    });
  };
  window.__odd={odd:()=>oddI,diff:()=>dfv,sc:()=>score,lv:()=>lv,n:()=>n,tap:tap,paint:paint,
    dead:()=>phase!=='run',phase:()=>phase,BS:()=>BS,cell:()=>cell,rect:i=>({x:tx(i),y:ty(i),w:cell,h:cell}),
    combo:()=>combo,lives:()=>lives,left:()=>+left.toFixed(2),best:()=>best,bestInit:()=>bestInit,
    bestCombo:()=>bestCombo,bestComboInit:()=>bestComboInit,reason:()=>endReason,
    tick:(sec)=>{left-=sec;if(left<=0){left=0;finish('time')}hud()},
    hit:()=>{tap(odd);return {score:score,combo:combo,lv:lv,n:n}},
    miss:()=>{const i=(odd+1)%(n*n);tap(i);return {score:score,combo:combo,lives:lives}},
    box:()=>el};
  build();
});


/* ===== رتب الأرقام ===== */
add('schulte','رتب الأرقام','🔟','ألعاب سرعة','تحدي 3 جولات: اضغط الأرقام بالترتيب بأسرع وقت (٣×٣ أو ٤×٤ أو ٥×٥)، وكل غلطة بتزوّد ثانية على وقتك',el=>{
  const N=+store.get('schn',4),T=N*N,ROUNDS=3;
  const keyBest='schbest'+(N===4?'':'_'+N);
  const keySess='schsess_'+N;
  const best0=+store.get(keyBest,999)||999;
  let bestRound=best0,bestRoundInit=best0;
  let bestSess=+store.get(keySess,0)||0,bestSessInit=bestSess;
  let ns=shuffle([...Array(T).keys()].map(x=>x+1));
  let nx=1,round=1,missTotal=0,missRound=0,penalty=0,fin=false,stop=null,phase='run';
  let t0=0,r0=0,roundTimes=[],banner='',card=null,finalTotal=0;
  let cv=null,c=null,BS=332,pad=10,g=5,cell=70,DPR=1,ap=1,animOn=false,hitI=-1,errI=-1,glow=0;
  const rr=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  const measure=()=>{const host=cv.parentElement,pw=host?host.clientWidth:0;BS=Math.max(258,Math.min(400,Math.round(pw||332)));
    pad=Math.round(BS*0.032);g=Math.round(BS*0.014);cell=(BS-2*pad-(N-1)*g)/N;DPR=Math.min(3,window.devicePixelRatio||1)};
  const cx=i=>pad+(i%N)*(cell+g),cy=i=>pad+Math.floor(i/N)*(cell+g);
  const now=()=>performance.now();
  const total=()=>fin?finalTotal:(t0?((now()-t0)/1000+penalty):penalty);
  const roundTime=()=>r0?((now()-r0)/1000+missRound*1):0;
  const paint=()=>{
    if(!cv||!cv.isConnected)return;
    measure();
    const S=Math.round(BS*DPR);
    if(cv.width!==S||cv.height!==S){cv.width=S;cv.height=S}
    cv.style.width=BS+'px';cv.style.height=BS+'px';
    c.setTransform(DPR,0,0,DPR,0,0);c.clearRect(0,0,BS,BS);
    const bg=c.createLinearGradient(0,0,BS,BS);
    bg.addColorStop(0,'#1b2a4e');bg.addColorStop(.5,'#101a2f');bg.addColorStop(1,'#182742');
    rr(0,0,BS,BS,BS*0.028);c.fillStyle=bg;c.fill();
    if(glow>0){c.save();c.shadowColor='rgba(255,213,74,.7)';c.shadowBlur=16;rr(1,1,BS-2,BS-2,BS*0.028);c.strokeStyle='#ffd54a';c.lineWidth=2.5;c.stroke();c.restore()}
    const rad=Math.max(6,cell*0.16);
    ns.forEach((v,i)=>{
      const x=cx(i),y=cy(i);
      const doneV=v<nx;
      const isNext=!fin&&v===nx;
      const an=(i===hitI||i===errI)?0.9+0.1*ap:1;
      const w=cell*an,h=cell*an,ox=x+(cell-w)/2,oy=y+(cell-h)/2;
      c.save();
      c.shadowColor=isNext?'rgba(255,213,74,.75)':'rgba(0,0,0,.45)';
      c.shadowBlur=isNext?14:5;c.shadowOffsetY=isNext?0:2;
      rr(ox,oy,w,h,rad);
      const gg=c.createLinearGradient(ox,oy,ox+w,oy+h);
      if(doneV){gg.addColorStop(0,'#1f7a45');gg.addColorStop(1,'#155c34')}
      else if(isNext){gg.addColorStop(0,'#3a4f7d');gg.addColorStop(1,'#22314f')}
      else{gg.addColorStop(0,'#2a3d63');gg.addColorStop(.55,'#1d2b47');gg.addColorStop(1,'#27395c')}
      c.fillStyle=gg;c.fill();c.restore();
      rr(ox,oy,w,h,rad);
      c.strokeStyle=isNext?'#ffd54a':(i===errI&&ap<0.9?'#ff5252':(doneV?'rgba(126,231,135,.55)':'rgba(255,255,255,.12)'));
      c.lineWidth=isNext?2.6:1.2;c.stroke();
      if(!doneV){rr(ox+w*0.1,oy+h*0.08,w*0.8,h*0.3,rad*0.6);c.fillStyle='rgba(255,255,255,.06)';c.fill()}
      c.textAlign='center';c.textBaseline='middle';
      c.font='800 '+Math.round(cell*0.44)+'px "Segoe UI",system-ui,Arial';
      c.fillStyle=doneV?'rgba(255,255,255,.5)':(isNext?'#ffd54a':'#eaf0ff');
      c.fillText(String(v),ox+w/2,oy+h/2+cell*0.02);
    });
    const by=BS-pad*0.55,pw2=BS-2*pad,ph=Math.max(3,BS*0.012);
    rr(pad,by-pad*0.5,pw2,ph,ph/2);c.fillStyle='rgba(255,255,255,.12)';c.fill();
    const frac=Math.min(1,(nx-1)/T);
    if(frac>0){rr(pad,by-pad*0.5,Math.max(ph,pw2*frac),ph,ph/2);c.fillStyle='#ffd54a';c.fill()}
  };
  const tick=()=>{ap=Math.min(1,ap+0.2);paint();if(ap<1)later(16,tick);else{animOn=false;hitI=-1;errI=-1;paint()}};
  const pulse=(i,err)=>{if(err)errI=i;else hitI=i;ap=0;if(!animOn){animOn=true;later(16,tick)}};
  const syncHud=()=>{
    const a=$('#rn');if(a)a.textContent=round+'/'+ROUNDS;
    const b=$('#tm');if(b)b.textContent=total().toFixed(1);
    const d=$('#ms');if(d)d.textContent=missTotal;
    const e=$('#bs');if(e)e.textContent=bestSess?bestSess.toFixed(1)+' ث':'—';
  };
  const setBanner=(s)=>{banner=s;const e=$('#shw');if(e)e.textContent=s};
  const startTimer=()=>{if(!stop)stop=every(100,()=>{const x=$('#tm');if(x)x.textContent=total().toFixed(1)})};
  const endCard=()=>{
    const cw=$('#scw');if(cw)cw.style.display='none';
    const bestR=roundTimes.length?Math.min.apply(null,roundTimes):0;
    const tot=+total().toFixed(1);
    const rec=(bestSessInit===0)||(tot<bestSessInit);
    card={total:tot,misses:missTotal,bestRound:+bestR.toFixed(1),record:rec};
    const e2=$('#send');
    if(e2)e2.innerHTML='<div class="panel" style="text-align:center;padding:14px 12px;background:linear-gradient(160deg,#2a1f4d,#171029);border:1px solid #ffffff1a">'+
      '<div class="muted" style="font-size:14px">خلص التحدي</div>'+
      '<div class="big" style="font-size:46px;color:#ffd54a;line-height:1.1">'+tot+' ث</div>'+
      (rec?'<div style="color:#4dff87;font-weight:800">رقم قياسي جديد</div>':'<div class="muted" style="font-size:12.5px">أحسن تحدي ليك: '+bestSessInit+' ث</div>')+
      '<div class="muted" style="font-size:13px;margin-top:6px">أحسن جولة '+card.bestRound+' ث · غلطات '+missTotal+' · 3 جولات</div>'+
      '<button class="btn" id="sagain" style="margin-top:10px">العب تاني</button></div>';
    const ag=$('#sagain');if(ag)ag.onclick=()=>openGame('schulte');
  };
  const finish=()=>{
    fin=true;phase='end';if(stop){stop();stop=null}
    finalTotal=+(((now()-t0)/1000)+penalty).toFixed(1);
    const tot=finalTotal;
    if(bestSessInit===0||tot<bestSessInit){bestSess=tot;store.set(keySess,tot)}
    glow=1;syncHud();paint();endCard();
    beep(1000,.15);later(140,()=>beep(1300,.18));
  };
  const boardDone=()=>{
    const rt=+roundTime().toFixed(1);
    roundTimes.push(rt);
    if(rt<bestRound){bestRound=rt;store.set(keyBest,rt)}
    beep(900,.08);
    if(round<ROUNDS){
      phase='between';
      setBanner('جولة '+round+' خلصت في '+rt+' ث · استعد للجولة '+(round+1));
      glow=1;paint();
      later(900,()=>{round++;nx=1;missRound=0;ns=shuffle([...Array(T).keys()].map(x=>x+1));r0=now();glow=0;phase='run';setBanner('');syncHud();paint()});
    }else{finish()}
  };
  const tap=(i)=>{
    if(fin||phase!=='run'||i<0||i>=T)return;
    const v=ns[i];
    if(v!==nx){missTotal++;missRound++;penalty+=1;pulse(i,true);buzz(60);syncHud();paint();return}
    if(!t0)t0=now();
    if(!r0)r0=now();
    startTimer();
    pulse(i,false);beep(500+nx*20,.04);nx++;
    syncHud();paint();
    if(nx>T)boardDone();
  };
  const build=()=>{
    el.innerHTML=`<div class="row" dir="ltr">${[3,4,5].map(k=>`<button class="tab ${N===k?'on':''}" data-n="${k}">${k}×${k}</button>`).join('')}</div>
      <div class="panel row" style="justify-content:space-around;gap:2px;font-size:12.5px;padding:8px 4px"><span>جولة <b id="rn" class="gold">1/3</b></span><span>الوقت <b id="tm">0.0</b></span><span>غلط <b id="ms">0</b></span><span>أحسن <b id="bs">${bestSess?bestSess.toFixed(1)+' ث':'—'}</b></span></div>
      <div class="muted" id="shw" style="text-align:center;min-height:20px;color:#ffd54a;font-weight:700;font-size:12.5px"></div>
      <div id="scw"><canvas id="shc"></canvas></div>
      <div id="send"></div>
      <button class="btn alt" id="r">من الأول</button>`;
    cv=$('#shc');c=cv.getContext('2d');
    cv.addEventListener('click',e=>{
      const r0b=cv.getBoundingClientRect();
      const px=(e.clientX-r0b.left)*(BS/Math.max(1,r0b.width)),py=(e.clientY-r0b.top)*(BS/Math.max(1,r0b.height));
      for(let i=0;i<T;i++){const x=cx(i),y=cy(i);if(px>=x&&px<=x+cell&&py>=y&&py<=y+cell){tap(i);return}}
    });
    $('#r').onclick=()=>openGame('schulte');
    $$('[data-n]',el).forEach(b=>b.onclick=()=>{store.set('schn',+b.dataset.n);openGame('schulte')});
    paint();
  };
  window.__sch={N:()=>N,T:()=>T,ns:()=>ns.slice(),round:()=>round,rounds:ROUNDS,next:()=>nx,phase:()=>phase,
    fin:()=>fin,miss:()=>missTotal,missRound:()=>missRound,penalty:()=>penalty,
    total:()=>+total().toFixed(2),roundTime:()=>+roundTime().toFixed(2),roundTimes:()=>roundTimes.slice(),
    bestRound:()=>bestRound,bestRoundInit:()=>bestRoundInit,bestSess:()=>bestSess,bestSessInit:()=>bestSessInit,
    card:()=>card,BS:()=>BS,cell:()=>cell,idxOf:v=>ns.indexOf(v),rect:i=>({x:cx(i),y:cy(i),w:cell,h:cell}),
    tap:tap,step:()=>{const i=ns.indexOf(nx);tap(i);return nx},
    solve:()=>{let guard=0;while(!fin&&phase==='run'&&guard++<400){const i=ns.indexOf(nx);tap(i);if(phase!=='run')break}return {nx:nx,round:round,phase:phase,fin:fin}},
    paint:paint,box:()=>el};
  build();
});

