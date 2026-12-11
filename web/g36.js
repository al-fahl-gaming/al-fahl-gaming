/* ===== شطرنج (ضد البوت) ===== */
add('chess','شطرنج','♟️','ألعاب ذكاء','إنت الأبيض ضد بوت بيفكر حركتين قدام',el=>{
  const ok=alive();
  const white=c=>c&&c===c.toUpperCase();
  const inb=(r,c)=>r>=0&&r<8&&c>=0&&c<8;
  const init=()=>['rnbqkbnr','pppppppp','........','........','........','........','PPPPPPPP','RNBQKBNR'].map(r=>[...r].map(x=>x==='.'?'':x));
  const VAL={p:100,n:320,b:330,r:500,q:900,k:0};
  const BASE='<path d="M9 39h27v-3c0-2-2-3-4-3H13c-2 0-4 1-4 3z"/>';
  const SRC={
    p:'<circle cx="22.5" cy="13" r="5.5"/><path d="M17 21c0 4-3 6-3 10h17c0-4-3-6-3-10z"/>'+BASE,
    r:'<path d="M12 10h4v3h4v-3h5v3h4v-3h4v8H12z"/><path d="M14 18h17l-1 14H15z"/><path d="M11 33h23v3H11z"/>'+BASE,
    n:'<path d="M13 35c0-8 2-12 6-15-2-1-4-1-5 1l-3-1c1-4 5-8 10-9l1-3 3 2c6 1 10 6 10 14v11z"/><circle cx="23" cy="14" r="1.4" class="eye"/>',
    b:'<circle cx="22.5" cy="9" r="3"/><path d="M22.5 12c-6 4-9 9-8 14 1 3 3 4 3 7h11c0-3 2-4 3-7 1-5-2-10-9-14z"/><path d="M22.5 16v7M19 19.5h7" class="slit"/>'+BASE,
    q:'<circle cx="10" cy="14" r="2.6"/><circle cx="17" cy="10" r="2.6"/><circle cx="22.5" cy="8" r="2.6"/><circle cx="28" cy="10" r="2.6"/><circle cx="35" cy="14" r="2.6"/><path d="M9 17l5 14h17l5-14-7 8-3-11-3.5 11-3.5-11z"/><path d="M12 31h21v3H12z"/>'+BASE,
    k:'<path d="M20.5 5h4v3h3v4h-3v3h-4v-3h-3V8h3z"/><path d="M14 33c-3-6 0-12 8.5-12S31 27 31 33z"/><path d="M12 24c0-5 5-6 10.5-4C28 18 33 19 33 24c0 3-2 5-4 6H16c-2-1-4-3-4-6z"/>'+BASE};
  const parse=s=>{const out=[];const re=/<(path|circle)\b([^>]*?)\/?>/g;let m;
    while((m=re.exec(s))){const at=m[2];const cls=(at.match(/class="([^"]+)"/)||[])[1];
      if(m[1]==='path'){const d=(at.match(/d="([^"]+)"/)||[])[1];if(d)out.push({p:new Path2D(d),cls})}
      else{const cx=+(at.match(/cx="([^"]+)"/)||[0,0])[1],cy=+(at.match(/cy="([^"]+)"/)||[0,0])[1],r=+(at.match(/r="([^"]+)"/)||[0,0])[1];
        const p=new Path2D();p.arc(cx,cy,r,0,Math.PI*2);out.push({p,cls})}}
    return out};
  const P={};Object.keys(SRC).forEach(k=>P[k]=parse(SRC[k]));
  const pseudo=(b,r,c)=>{const p=b[r][c],w=white(p),t=p.toLowerCase(),out=[];const add=(a,d)=>{if(!inb(a,d))return false;const q=b[a][d];if(!q){out.push([r,c,a,d]);return true}if(white(q)!==w)out.push([r,c,a,d]);return false};
    if(t==='p'){const dir=w?-1:1,st=w?6:1;if(inb(r+dir,c)&&!b[r+dir][c]){out.push([r,c,r+dir,c]);if(r===st&&!b[r+2*dir][c])out.push([r,c,r+2*dir,c])}for(const dc of[-1,1]){const a=r+dir,d=c+dc;if(inb(a,d)&&b[a][d]&&white(b[a][d])!==w)out.push([r,c,a,d])}}
    else if(t==='n'){for(const[dr,dc]of[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]])add(r+dr,c+dc)}
    else if(t==='k'){for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++)if(dr||dc)add(r+dr,c+dc)}
    else{const ds=t==='r'?[[1,0],[-1,0],[0,1],[0,-1]]:t==='b'?[[1,1],[1,-1],[-1,1],[-1,-1]]:[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];for(const[dr,dc]of ds){let a=r+dr,d=c+dc;while(inb(a,d)){const q=b[a][d];if(!q)out.push([r,c,a,d]);else{if(white(q)!==w)out.push([r,c,a,d]);break}a+=dr;d+=dc}}}
    return out};
  const attacked=(b,r,c,byWhite)=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++){const p=b[i][j];if(p&&white(p)===byWhite){const t=p.toLowerCase();if(t==='p'){const dir=byWhite?-1:1;if(i+dir===r&&Math.abs(j-c)===1)return true}else if(pseudo(b,i,j).some(m=>m[2]===r&&m[3]===c))return true}}return false};
  const doMove=(b,m)=>{const nb=b.map(x=>[...x]);let p=nb[m[0]][m[1]];nb[m[0]][m[1]]='';if((p==='P'&&m[2]===0)||(p==='p'&&m[2]===7))p=white(p)?'Q':'q';nb[m[2]][m[3]]=p;return nb};
  const kingPos=(b,w)=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++)if(b[i][j]===(w?'K':'k'))return[i,j];return null};
  const inCheck=(b,w)=>{const k=kingPos(b,w);return k?attacked(b,k[0],k[1],!w):true};
  const legal=(b,w)=>{const out=[];for(let i=0;i<8;i++)for(let j=0;j<8;j++){const p=b[i][j];if(p&&white(p)===w)for(const m of pseudo(b,i,j)){if(!inCheck(doMove(b,m),w))out.push(m)}}return out};
  const evalB=b=>{let s=0;for(let i=0;i<8;i++)for(let j=0;j<8;j++){const p=b[i][j];if(!p)continue;const t=p.toLowerCase();let v=VAL[t];const cen=3.5-Math.abs(j-3.5)+3.5-Math.abs(i-3.5);v+=(t==='k'?0:cen*3);if(t==='p')v+=(white(p)?(6-i):(i-1))*6;s+=white(p)?v:-v}return s};
  const search=(b,d,al,be,w)=>{const ms=legal(b,w);if(!ms.length)return inCheck(b,w)?(w?-99999-d:99999+d):0;if(d===0)return evalB(b);
    ms.sort((x,y)=>(b[y[2]][y[3]]?VAL[b[y[2]][y[3]].toLowerCase()]:0)-(b[x[2]][x[3]]?VAL[b[x[2]][x[3]].toLowerCase()]:0));
    if(w){let best=-1e9;for(const m of ms){best=Math.max(best,search(doMove(b,m),d-1,al,be,false));al=Math.max(al,best);if(al>=be)break}return best}
    let best=1e9;for(const m of ms){best=Math.min(best,search(doMove(b,m),d-1,al,be,true));be=Math.min(be,best);if(al>=be)break}return best};
  if(!document.getElementById('chcss')){
    const st=document.createElement('style');st.id='chcss';st.textContent=`
    .chbar{text-align:center;padding:10px 12px;border-radius:16px;background:linear-gradient(160deg,#ffffff1c,#ffffff08);border:1px solid #ffffff1f;box-shadow:0 5px 16px #0006;font-size:14.5px;color:#e8ddff;min-height:22px;line-height:1.4}
    .chbtns{display:flex;flex-wrap:nowrap;gap:6px;justify-content:center;margin:10px 0 2px}
    .chbtns .cbtn{flex:1 1 0;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border:0;border-radius:12px;padding:11px 6px;font-size:13px;font-weight:800;color:#fff;background:#ffffff1f;box-shadow:0 3px 0 #0005;font-family:inherit}
    .chbtns .cbtn:active{transform:translateY(2px);box-shadow:0 1px 0 #0005}
    .chbtns .cbtn.gold{background:linear-gradient(90deg,#ffd54a,#ff9100);color:#1a0d00;box-shadow:0 3px 0 #b36200}
    #chc{display:block;margin:10px auto 0;border-radius:14px;touch-action:manipulation;box-shadow:0 12px 28px #000b}
    `;document.head.appendChild(st)}
  let LV=1,onR=null;const LVN=['سهل','عادي','صعب'];
  const start=()=>{
    let b=init(),turn=true,sel=null,over='',busy=false,last=null,msg='دورك (الأبيض)',anim=null,hist=[];
    let cv=null,c=null,BS=332,frame=15,CELL=37,DPR=1;
    const status=()=>{const ms=legal(b,turn);if(!ms.length){over=inCheck(b,turn)?(turn?'كش مات! البوت كسب 😅':'كش مات! كسبت 🏆'):'تعادل (ستالميت) 🤝'}else if(inCheck(b,turn))msg=turn?'كش! دورك':'كش على البوت'};
    const rr=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
    const measure=()=>{const host=cv.parentElement,pw=host?host.clientWidth:0;BS=Math.max(258,Math.min(400,Math.round(pw||332)));frame=Math.round(BS*0.052);CELL=(BS-frame*2)/8;DPR=Math.min(3,window.devicePixelRatio||1)};
    const cxy=(r,cc)=>({x:frame+cc*CELL+CELL/2,y:frame+r*CELL+CELL/2});
    const drawPiece=(p,cx,cy,size)=>{
      const w=white(p),t=p.toLowerCase(),sc=size/45;
      c.save();c.translate(cx-size/2,cy-size/2);c.scale(sc,sc);
      const g=c.createLinearGradient(0,0,45,45);
      if(w){g.addColorStop(0,'#ffffff');g.addColorStop(.55,'#f2f5f7');g.addColorStop(1,'#a9b6bf')}
      else{g.addColorStop(0,'#5b6a75');g.addColorStop(.5,'#2b3942');g.addColorStop(1,'#0e1720')}
      const line=w?'#2f3d45':'#cfd8dc';
      c.lineJoin='round';c.lineCap='round';
      for(const part of P[t]){
        if(part.cls==='eye'){c.fillStyle=line;c.fill(part.p);continue}
        if(part.cls==='slit'){c.strokeStyle=line;c.lineWidth=1.6;c.stroke(part.p);continue}
        c.fillStyle=g;c.fill(part.p);
        c.strokeStyle=line;c.lineWidth=1.1;c.stroke(part.p);
      }
      c.restore();
    };
    const paint=()=>{
      if(!cv||!cv.isConnected)return;
      measure();
      const S=Math.round(BS*DPR);
      if(cv.width!==S||cv.height!==S){cv.width=S;cv.height=S}
      cv.style.width=BS+'px';cv.style.height=BS+'px';
      c.setTransform(DPR,0,0,DPR,0,0);
      c.clearRect(0,0,BS,BS);
      const fg=c.createLinearGradient(0,0,BS,BS);
      fg.addColorStop(0,'#5a3820');fg.addColorStop(.45,'#331c10');fg.addColorStop(1,'#5a3820');
      rr(0,0,BS,BS,BS*0.028);c.fillStyle=fg;c.fill();
      const bw=BS-frame*2;
      const lg=sel&&turn&&!over?legal(b,true).filter(m=>m[0]===sel[0]&&m[1]===sel[1]):[];
      const kp=inCheck(b,turn)?kingPos(b,turn):null;
      for(let r=0;r<8;r++)for(let cc=0;cc<8;cc++){
        const x=frame+cc*CELL,y=frame+r*CELL,dark=(r+cc)%2;
        const sg=c.createLinearGradient(x,y,x+CELL,y+CELL);
        if(dark){sg.addColorStop(0,'#a97f52');sg.addColorStop(1,'#8a6238')}
        else{sg.addColorStop(0,'#f6e6c4');sg.addColorStop(1,'#e3cfa4')}
        c.fillStyle=sg;c.fillRect(x,y,CELL,CELL);
        c.strokeStyle=dark?'rgba(255,255,255,.06)':'rgba(255,255,255,.35)';
        c.lineWidth=1;c.beginPath();c.moveTo(x+.5,y+CELL-.5);c.lineTo(x+.5,y+.5);c.lineTo(x+CELL-.5,y+.5);c.stroke();
        if(last&&((last[0]===r&&last[1]===cc)||(last[2]===r&&last[3]===cc))){c.fillStyle='rgba(255,213,74,.34)';c.fillRect(x,y,CELL,CELL)}
        if(sel&&sel[0]===r&&sel[1]===cc){c.fillStyle='rgba(255,213,74,.45)';c.fillRect(x,y,CELL,CELL);
          c.strokeStyle='#ffca28';c.lineWidth=2.4;c.strokeRect(x+1.2,y+1.2,CELL-2.4,CELL-2.4)}
        if(kp&&kp[0]===r&&kp[1]===cc){const rg=c.createRadialGradient(x+CELL/2,y+CELL/2,1,x+CELL/2,y+CELL/2,CELL*0.72);
          rg.addColorStop(0,'rgba(244,67,54,.75)');rg.addColorStop(1,'rgba(244,67,54,0)');c.fillStyle=rg;c.fillRect(x,y,CELL,CELL)}
      }
      for(const m of lg){
        const {x,y}=cxy(m[2],m[3]);
        if(b[m[2]][m[3]]){c.strokeStyle='rgba(105,240,174,.95)';c.lineWidth=Math.max(2.2,CELL*0.075);
          c.beginPath();c.arc(x,y,CELL*0.40,0,Math.PI*2);c.stroke()}
        else{c.fillStyle='rgba(67,160,71,.62)';c.beginPath();c.arc(x,y,CELL*0.185,0,Math.PI*2);c.fill();
          c.strokeStyle='rgba(105,240,174,.5)';c.lineWidth=1.4;c.beginPath();c.arc(x,y,CELL*0.30,0,Math.PI*2);c.stroke()}
      }
      for(let r=0;r<8;r++)for(let cc=0;cc<8;cc++){
        const p=b[r][cc];if(!p)continue;
        if(anim&&anim.to[0]===r&&anim.to[1]===cc)continue;
        const {x,y}=cxy(r,cc);
        c.fillStyle='rgba(0,0,0,.20)';c.beginPath();c.ellipse(x,y+CELL*0.33,CELL*0.27,CELL*0.085,0,0,Math.PI*2);c.fill();
        drawPiece(p,x,y,CELL*1.0);
      }
      if(anim){
        const e=anim.f/anim.n,ee=e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2;
        const a=cxy(anim.from[0],anim.from[1]),bb=cxy(anim.to[0],anim.to[1]);
        const x=a.x+(bb.x-a.x)*ee,y=a.y+(bb.y-a.y)*ee;
        c.fillStyle='rgba(0,0,0,.20)';c.beginPath();c.ellipse(x,y+CELL*0.33,CELL*0.27,CELL*0.085,0,0,Math.PI*2);c.fill();
        drawPiece(anim.pc,x,y,CELL*1.0);
      }
      c.fillStyle='rgba(255,213,74,.62)';c.textAlign='center';c.textBaseline='middle';
      c.font=`700 ${Math.round(frame*0.66)}px "Segoe UI",system-ui,Arial`;
      for(let r=0;r<8;r++)c.fillText(String(8-r),frame*0.5,frame+r*CELL+CELL/2);
      for(let cc=0;cc<8;cc++)c.fillText('abcdefgh'[cc],frame+cc*CELL+CELL/2,BS-frame*0.5);
      c.strokeStyle='rgba(255,213,74,.35)';c.lineWidth=1.5;c.strokeRect(frame-0.75,frame-0.75,bw+1.5,bw+1.5);
      const mm=$('#chmsg');if(mm)mm.innerHTML=over?`<b class="big gold">${over}</b>`:msg;
    };
    const step=()=>{if(!anim)return;anim.f++;if(anim.f>=anim.n){anim=null;paint();return}paint();later(16,step)};
    const runAnim=mv=>{anim={from:[mv[0],mv[1]],to:[mv[2],mv[3]],pc:b[mv[2]][mv[3]],f:0,n:8};step()};
    const dp=()=>{const n=b.flat().filter(x=>x).length;return LV===0?1:LV===1?2:(n<=14?3:2)};
    const botMove=()=>{if(!ok()||over)return;const ms=legal(b,false);if(!ms.length){status();busy=false;paint();return}let best=1e9,bm=ms[0];for(const m of ms){const v=search(doMove(b,m),dp(),-1e9,1e9,true)+Math.random()*[40,4,1][LV];if(v<best){best=v;bm=m}}
      b=doMove(b,bm);last=bm;beep(350,.05);turn=true;msg='دورك (الأبيض)';status();busy=false;runAnim(bm)};
    const click=(r,cc)=>{if(over||busy||!turn)return;const p=b[r][cc];const lg=sel?legal(b,true).filter(m=>m[0]===sel[0]&&m[1]===sel[1]):[];const mv=lg.find(m=>m[2]===r&&m[3]===cc);
      if(mv){hist.push({b:b.map(r=>[...r]),last,turn,over,msg});if(hist.length>30)hist.shift();b=doMove(b,mv);last=mv;sel=null;beep(500,.05);turn=false;msg='البوت بيفكر...';status();runAnim(mv);if(!over){busy=true;later(420,botMove)}return}
      if(p&&white(p)){sel=[r,cc];beep(640,.03)}else sel=null;paint()};
    const undo=()=>{
      if(busy||!hist.length)return false;
      const h=hist.pop();
      b=h.b.map(r=>[...r]);last=h.last;turn=h.turn;over=h.over;msg=h.msg||'دورك (الأبيض)';
      sel=null;anim=null;busy=false;
      status();paint();
      try{beep(380,.05)}catch(e){}
      return true;
    };
    const onTap=e=>{if(!cv)return;const r0=cv.getBoundingClientRect();
      const x=(e.clientX-r0.left)*(BS/Math.max(1,r0.width)),y=(e.clientY-r0.top)*(BS/Math.max(1,r0.height));
      const cc=Math.floor((x-frame)/CELL),r=Math.floor((y-frame)/CELL);
      if(r<0||r>7||cc<0||cc>7)return;click(r,cc)};
    const onResize=()=>paint();
    el.innerHTML=`<div class="chbar" id="chmsg">دورك (الأبيض)</div>
      <div><canvas id="chc"></canvas></div>
      <div class="chbtns"><button class="cbtn" id="chU">تراجع</button><button class="cbtn" id="nw">لعبة جديدة</button><button class="cbtn gold" id="lv">المستوى: ${LVN[LV]}</button></div>`;
    cv=$('#chc');c=cv.getContext('2d');
    cv.addEventListener('click',onTap);
    if(onR)window.removeEventListener('resize',onR);
    onR=onResize;window.addEventListener('resize',onR);
    if(typeof onLeave==='function')onLeave(()=>{if(onR)window.removeEventListener('resize',onR)});
    $('#chU').onclick=()=>undo();
    $('#nw').onclick=()=>start();
    $('#lv').onclick=()=>{LV=(LV+1)%3;start()};
    status();paint();
    window.__ch=()=>({setLV:v=>{LV=v},b:()=>b,click,over:()=>over,turn:()=>turn,legal:()=>legal(b,true),busy:()=>busy,anim:()=>!!anim,paint,
      load:rows=>{b=rows.map(r=>[...r].map(x=>x==='.'?'':x));turn=true;sel=null;over='';last=null;busy=false;anim=null;msg='دورك (الأبيض)';hist=[];status();paint();return true},
      undo,histN:()=>hist.length,msg:()=>msg,
      count:()=>b.flat().filter(x=>x).length});
  };
  start();
});
