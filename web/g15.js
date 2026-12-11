/* ===== سوليتير (Klondike، سحب كارت واحد) ===== */
add('solitaire','سوليتير','🃏','ألعاب كوتشينة','لوحدك · رتّب الكروت للأساس',el=>{
  const V=c=>c.r===14?1:c.r, RED=c=>c.s===1||c.s===2;
  const SYS='"Segoe UI",system-ui,Arial', SYM='"Segoe UI Symbol","Apple Symbols",system-ui';
  if(!document.getElementById('solcss')){
    const st=document.createElement('style');st.id='solcss';st.textContent=`
    .solbar{display:flex;gap:8px;align-items:center;justify-content:space-between;padding:9px 12px;border-radius:16px;background:linear-gradient(160deg,#ffffff1c,#ffffff08);border:1px solid #ffffff1f;box-shadow:0 5px 16px #0006}
    .solbar span{font-size:13px;color:#d5c9f2;white-space:nowrap}
    .solbar b{color:#ffd54a;font-size:15px}
    .solbtns{display:flex;flex-wrap:nowrap;gap:6px;justify-content:center;margin:8px 0 2px}
    .solbtns .sbtn{flex:1 1 0;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border:0;border-radius:12px;padding:10px 6px;font-size:12.5px;font-weight:800;color:#fff;background:#ffffff1f;box-shadow:0 3px 0 #0005;font-family:inherit}
    .solbtns .sbtn:active{transform:translateY(2px);box-shadow:0 1px 0 #0005}
    .solbtns .sbtn.gold{background:linear-gradient(90deg,#ffd54a,#ff9100);color:#1a0d00;box-shadow:0 3px 0 #b36200}
    .solwin{margin:10px 0 0;text-align:center;font-size:20px;font-weight:800;color:#ffd54a;text-shadow:0 2px 12px #ff910099}
    .solhint{text-align:center;font-size:12.5px;color:#b7abda;margin:10px 0 0;line-height:1.5}
    #scv{display:block;margin:6px auto 0;border-radius:16px;touch-action:manipulation;box-shadow:0 10px 26px #000a}
    `;document.head.appendChild(st)}
  const start=()=>{
    let tab=[],stock=[],waste=[],fd=[[],[],[],[]],sel=null,mv=0,undoStack=[],announced=false;
    let cv=null,c=null,W=340,H=200,DPR=1,gap=4,cw=44,ch=63,bodyTop=76,downOff=8,upOff=19,hits=[];
    const total=()=>stock.length+waste.length+fd.reduce((a,f)=>a+f.length,0)+tab.reduce((a,t)=>a+t.length,0);
    const fOK=(cd,fi)=>{const f=fd[fi];if(!f)return false;return f.length?(f[0].s===cd.s&&V(cd)===V(f[f.length-1])+1):V(cd)===1};
    const fIdx=cd=>{const k=fd.findIndex(f=>f.length&&f[0].s===cd.s);return k>=0?k:fd.findIndex(f=>!f.length)};
    const tOK=(cd,col)=>{const t=tab[col];if(!t.length)return V(cd)===13;const top=t[t.length-1].c;return RED(top)!==RED(cd)&&V(top)===V(cd)+1};
    const got=()=>{if(!sel)return null;if(sel.t==='w')return waste.length?[waste[waste.length-1]]:null;const t=tab[sel.col];return t[sel.i]&&t[sel.i].up?t.slice(sel.i).map(x=>x.c):null};
    const isWin=()=>fd.every(f=>f.length===13);
    const snap=()=>({stock:[...stock],waste:[...waste],fd:fd.map(f=>[...f]),tab:tab.map(t=>t.map(x=>({c:x.c,up:x.up}))) });
    const push=()=>{undoStack.push(snap());if(undoStack.length>60)undoStack.shift()};
    const undo=()=>{const s=undoStack.pop();if(!s)return false;stock=s.stock;waste=s.waste;fd=s.fd;tab=s.tab;sel=null;mv=Math.max(0,mv-1);announced=false;beep(300,.05);paint();return true};
    const remove=()=>{if(sel.t==='w')waste.pop();else{tab[sel.col].splice(sel.i);const t=tab[sel.col];if(t.length&&!t[t.length-1].up){t[t.length-1].up=true;beep(880,.05)}}};
    const toF=(cards,fi)=>{if(!cards||cards.length!==1)return false;const cd=cards[0];const k=(fi==null)?fIdx(cd):fi;if(k<0||!fOK(cd,k))return false;push();remove();fd[k].push(cd);mv++;beep(700,.06);return true};
    const toT=(cards,col)=>{if(!cards)return false;if(sel.t==='t'&&sel.col===col)return false;if(!tOK(cards[0],col))return false;push();remove();cards.forEach(cd=>tab[col].push({c:cd,up:true}));mv++;beep(500,.05);return true};
    const auto=()=>{let moved=true,n=0;while(moved&&n<90){moved=false;n++;const cands=[];if(waste.length)cands.push({t:'w'});tab.forEach((t,col)=>{if(t.length&&t[t.length-1].up)cands.push({t:'t',col,i:t.length-1})});for(const cd of cands){sel=cd;const g=got();if(g&&toF(g)){moved=true;break}}}sel=null;paint();return n};
    const deal=()=>{const d=mkDeck();tab=[];for(let i=0;i<7;i++){const col=[];for(let j=0;j<=i;j++)col.push({c:d.pop(),up:j===i});tab.push(col)}stock=d;waste=[];fd=[[],[],[],[]];sel=null;mv=0;undoStack=[];announced=false};
    const rr=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
    let pad=5;
    const measure=()=>{const host=cv.parentElement,pw=host?host.clientWidth:0;W=Math.max(276,Math.min(440,Math.round(pw||332)));gap=Math.max(3,Math.round(W*0.011));pad=Math.max(4,Math.round(W*0.016));cw=(W-pad*2-gap*6)/7;ch=cw*1.42;downOff=ch*0.13;upOff=ch*0.30;bodyTop=ch+gap*2+2;DPR=Math.min(3,window.devicePixelRatio||1)};
    const slotX=i=>pad+i*(cw+gap);
    const slot=(x,y,label,hint)=>{
      c.setLineDash([5,4]);c.lineWidth=hint?2:1.5;c.strokeStyle=hint?'rgba(105,240,174,.8)':'rgba(255,255,255,.26)';
      rr(x+1,y+1,cw-2,ch-2,cw*0.12);c.stroke();c.setLineDash([]);
      if(label){c.fillStyle=hint?'rgba(105,240,174,.85)':'rgba(255,255,255,.20)';c.font=`${cw*0.46}px ${SYM}`;c.textAlign='center';c.textBaseline='middle';c.fillText(label,x+cw/2,y+ch/2+1)}};
    const drawBack=(x,y)=>{
      c.save();c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=5;c.shadowOffsetY=2;
      rr(x,y,cw,ch,cw*0.12);c.fillStyle='#f2efe4';c.fill();c.restore();
      const p=Math.max(2,cw*0.055);
      rr(x+p,y+p,cw-p*2,ch-p*2,cw*0.09);
      const g=c.createLinearGradient(x,y,x+cw,y+ch);g.addColorStop(0,'#2f66b3');g.addColorStop(.5,'#1b3f78');g.addColorStop(1,'#112a52');
      c.fillStyle=g;c.fill();
      c.save();c.clip();
      c.strokeStyle='rgba(255,255,255,.15)';c.lineWidth=1;
      for(let k=-ch;k<cw+ch;k+=6){c.beginPath();c.moveTo(x+k,y);c.lineTo(x+k-ch,y+ch);c.stroke();c.beginPath();c.moveTo(x+k,y);c.lineTo(x+k+ch,y+ch);c.stroke()}
      c.restore();
      c.strokeStyle='rgba(255,213,74,.7)';c.lineWidth=1.2;rr(x+p,y+p,cw-p*2,ch-p*2,cw*0.09);c.stroke();
      const mx=x+cw/2,my=y+ch/2,r=cw*0.15;
      c.fillStyle='rgba(255,213,74,.92)';c.beginPath();c.moveTo(mx,my-r);c.lineTo(mx+r*0.82,my);c.lineTo(mx,my+r);c.lineTo(mx-r*0.82,my);c.closePath();c.fill();
    };
    const drawFace=(cd,x,y,glow,gold)=>{
      c.save();
      if(glow){c.shadowColor='rgba(255,213,74,1)';c.shadowBlur=14}
      else if(gold){c.shadowColor='rgba(255,193,7,.95)';c.shadowBlur=10}
      else{c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=5;c.shadowOffsetY=2}
      rr(x,y,cw,ch,cw*0.12);c.fillStyle='#fbfaf5';c.fill();c.restore();
      const sg=c.createLinearGradient(x,y,x+cw*0.9,y+ch);
      sg.addColorStop(0,'rgba(255,255,255,.95)');sg.addColorStop(.5,'rgba(240,238,229,0)');sg.addColorStop(1,'rgba(0,0,0,.07)');
      rr(x,y,cw,ch,cw*0.12);c.fillStyle=sg;c.fill();
      c.strokeStyle=glow?'rgba(255,213,74,.95)':gold?'rgba(255,193,7,.9)':'rgba(0,0,0,.26)';
      c.lineWidth=(glow||gold)?1.6:1;rr(x,y,cw,ch,cw*0.12);c.stroke();
      const red=RED(cd),col=red?'#cf2f2f':'#20262e',rk=RK(cd.r),suit=SUITS[cd.s];
      c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;
      c.font=`800 ${cw*0.33}px ${SYS}`;c.fillText(rk,x+cw*0.215,y+ch*0.165);
      c.font=`${cw*0.26}px ${SYM}`;c.fillText(suit,x+cw*0.215,y+ch*0.35);
      if(cd.r>=11){
        const pw=cw*0.46,ph=ch*0.32;
        rr(x+(cw-pw)/2+cw*0.02,y+ch*0.55-ph/2,pw,ph,pw*0.2);
        c.fillStyle=red?'rgba(207,47,47,.12)':'rgba(32,38,46,.09)';c.fill();
        c.strokeStyle=col;c.lineWidth=1;c.stroke();
        c.fillStyle=col;c.font=`800 ${ph*0.66}px ${SYS}`;c.fillText(rk,x+cw*0.52,y+ch*0.55+0.5);
      }else{
        c.globalAlpha=0.94;c.font=`${cw*(cd.r===14?0.54:0.46)}px ${SYM}`;c.fillText(suit,x+cw*0.52,y+ch*0.56+1);c.globalAlpha=1;
      }
    };
    const paint=()=>{
      if(!cv||!cv.isConnected)return;
      measure();
      const colH=t=>t.reduce((a,x,i)=>a+(i===t.length-1?ch:(x.up?upOff:downOff)),0);
      const need=Math.max(ch,...tab.map(colH));
      H=Math.round(bodyTop+need+6);
      const pw=Math.round(W*DPR),ph2=Math.round(H*DPR);
      if(cv.width!==pw||cv.height!==ph2){cv.width=pw;cv.height=ph2}
      cv.style.width=W+'px';cv.style.height=H+'px';
      c.setTransform(DPR,0,0,DPR,0,0);
      c.clearRect(0,0,W,H);
      const bg=c.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#0e4034');bg.addColorStop(.5,'#14604a');bg.addColorStop(1,'#082a22');
      rr(0,0,W,H,16);c.fillStyle=bg;c.fill();
      const vg=c.createRadialGradient(W*.5,H*.1,8,W*.5,H*.45,W*1.15);
      vg.addColorStop(0,'rgba(255,255,255,.11)');vg.addColorStop(1,'rgba(0,0,0,.34)');
      rr(0,0,W,H,16);c.fillStyle=vg;c.fill();
      c.fillStyle='rgba(255,255,255,.035)';
      for(let i=0;i<80;i++){const px=((i*97)%1000)/1000*W,py=((i*61)%1000)/1000*H;c.beginPath();c.arc(px,py,1.1,0,7);c.fill()}
      if(isWin()){for(let i=0;i<70;i++){const px=((i*137)%997)/997*W,py=((i*233)%991)/991*H;c.fillStyle=['#ffd54a','#ff7043','#66bb6a','#42a5f5','#ec407a'][i%5];c.globalAlpha=.9;c.fillRect(px,py,3,5);c.globalAlpha=1}}
      hits=[];
      const g=sel?got():null;
      if(stock.length){
        const layers=Math.min(3,Math.ceil(stock.length/9));
        for(let k=layers-1;k>=0;k--)drawBack(slotX(0)+k*2.4,k*2.4);
      }else slot(slotX(0),0,'↺',false);
      hits.push({kind:'stock',x:slotX(0),y:0,w:cw,h:ch});
      const nw=Math.min(3,waste.length);
      for(let k=0;k<nw;k++){const cd=waste[waste.length-nw+k];drawFace(cd,slotX(1)+k*cw*0.28,0,!!(sel&&sel.t==='w'&&k===nw-1),false)}
      if(nw)hits.push({kind:'waste',x:slotX(1)+(nw-1)*cw*0.28,y:0,w:cw,h:ch});
      for(let i=0;i<4;i++){
        const x=slotX(3+i),f=fd[i],can=!!(g&&g.length===1&&fOK(g[0],i));
        slot(x,0,f.length?'':SUITS[i],can);
        if(f.length)drawFace(f[f.length-1],x,0,false,isWin());
        hits.push({kind:'found',f:i,x,y:0,w:cw,h:ch});
      }
      for(let col=0;col<7;col++){
        const t=tab[col],x=slotX(col);
        let y=bodyTop;
        const can=!!(g&&g.length&&tOK(g[0],col));
        if(!t.length){slot(x,y,'',can);hits.push({kind:'col',col,i:-1,x,y,w:cw,h:ch})}
        else for(let i=0;i<t.length;i++){
          const isLast=i===t.length-1;
          const inSel=!!(sel&&sel.t==='t'&&sel.col===col&&i>=sel.i);
          if(t[i].up)drawFace(t[i].c,x,y,inSel,false);else drawBack(x,y);
          const vis=isLast?ch:Math.min(ch,(t[i].up?upOff:downOff));
          hits.push({kind:'col',col,i,x,y,w:cw,h:vis});
          y+=vis;
        }
        if(can&&t.length){
          const ly=bodyTop+t.slice(0,-1).reduce((a,q)=>a+(q.up?upOff:downOff),0);
          c.setLineDash([5,4]);c.lineWidth=2;c.strokeStyle='rgba(105,240,174,.8)';
          rr(x+1,ly+1,cw-2,ch-2,cw*0.12);c.stroke();c.setLineDash([]);
        }
      }
      const mvn=$('#mvn'),cnt=$('#cnt'),wtag=$('#wtag'),wmsg=$('#winmsg');
      if(mvn)mvn.textContent=mv;if(cnt)cnt.textContent=total();
      if(wtag)wtag.innerHTML=isWin()?'<b>خلصت 🏆</b>':'';
      if(wmsg)wmsg.innerHTML=isWin()?'<div class="solwin">كسبت! 🎉 رتّبت الكروت كلها</div>':'';
      if(isWin()&&!announced){announced=true;beep(880,.14);later(160,()=>beep(1100,.18))}
    };
    const tap=hit=>{
      if(!hit)return;
      if(hit.kind==='stock'){sel=null;if(stock.length){push();waste.push(stock.pop());beep(420,.04)}else if(waste.length){push();stock=waste.reverse();waste=[];beep(300,.05)}paint();return}
      if(hit.kind==='waste'){
        if(!waste.length)return;
        if(sel&&sel.t==='w'){const gg=got();if(gg)toF(gg);sel=null}
        else{sel={t:'w'};beep(620,.03)}
        paint();return;
      }
      if(hit.kind==='found'){const gg=got();if(gg)toF(gg,hit.f);sel=null;paint();return}
      const col=hit.col,i=hit.i;
      if(i<0){const ge=got();if(ge&&toT(ge,col)){sel=null;paint();return}sel=null;paint();return}
      const cd=tab[col]?tab[col][i]:null;
      if(!cd||!cd.up){sel=null;paint();return}
      const gg=got();
      if(gg&&toT(gg,col)){sel=null;paint();return}
      if(sel&&sel.t==='t'&&sel.col===col&&sel.i===i){if(gg&&toF(gg)){sel=null;paint();return}}
      sel={t:'t',col,i};beep(640,.03);paint();
    };
    const onTap=e=>{
      if(!cv)return;
      const r=cv.getBoundingClientRect();
      const x=(e.clientX-r.left)*(W/Math.max(1,r.width)),y=(e.clientY-r.top)*(H/Math.max(1,r.height));
      for(let k=hits.length-1;k>=0;k--){const h=hits[k];if(x>=h.x&&x<=h.x+h.w&&y>=h.y&&y<=h.y+h.h){tap(h);return}}
    };
    const onResize=()=>paint();
    const build=()=>{
      el.innerHTML=`<div class="solbar"><span>الحركات <b id="mvn">0</b></span><span>الكروت <b id="cnt">52</b></span><span id="wtag"></span></div>
      <div class="solbtns"><button class="sbtn" id="undo">تراجع</button><button class="sbtn gold" id="au">للأساس ↑</button><button class="sbtn" id="nw">لعبة جديدة</button></div>
      <div id="winmsg"></div>
      <div><canvas id="scv"></canvas></div>
      <p class="solhint">دوس على الكارت عشان تختاره، وبعدين دوس على المكان اللي عايز تنزّله فيه.<br>المربعات الخضرا بتوريك الأماكن اللي الكارت ينفع فيها.</p>`;
      cv=$('#scv');c=cv.getContext('2d');
      cv.addEventListener('click',onTap);
      $('#nw').onclick=()=>{deal();paint()};
      $('#au').onclick=auto;
      $('#undo').onclick=undo;
      window.addEventListener('resize',onResize);
      if(typeof onLeave==='function')onLeave(()=>window.removeEventListener('resize',onResize));
    };
    deal();build();paint();
    window.__sol=()=>({
      st:()=>({stock:stock.length,waste:waste.length,fd:fd.map(f=>f.length),tab:tab.map(t=>t.length),ups:tab.map(t=>t.filter(x=>x.up).length),mv,win:isWin(),sel:sel?{...sel}:null,undo:undoStack.length,cards:total()}),
      hits:()=>hits.map(h=>({kind:h.kind,k:h.kind,f:h.f,col:h.col,i:h.i,x:h.x,y:h.y,w:h.w,h:h.h})),
      tap,auto,undo,W:()=>W,H:()=>H,
      testKing:()=>{stock=[];waste=[];fd=[[],[],[],[]];tab=[[],[],[],[],[],[],[]];tab[0]=[{c:{s:0,r:13},up:true}];tab[1]=[{c:{s:1,r:14},up:true}];sel=null;mv=0;undoStack=[];announced=false;paint();return true},
      testWin:()=>{for(let s=0;s<4;s++)fd[s]=Array.from({length:13},(_,k)=>({s,r:k+2}));stock=[];waste=[];tab=[[],[],[],[],[],[],[]];sel=null;mv=77;undoStack=[];announced=false;paint();return isWin()}
    });
  };
  start();
});
