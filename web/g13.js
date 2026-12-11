/* ===== داما (دامة) ضد بوت ===== */
add('dama','داما','⚪','ألعاب ذكاء','دامة قطري · الأكل إجباري · إنت الأبيض',el=>{
  const ok=alive();
  const inb=(r,c)=>r>=0&&r<8&&c>=0&&c<8;
  const dirs=(v)=>Math.abs(v)===2?[[1,1],[1,-1],[-1,1],[-1,-1]]:(v>0?[[-1,1],[-1,-1]]:[[1,1],[1,-1]]);
  const stepsOf=(b,r,c)=>{const v=b[r][c],o=[];for(const[dr,dc]of dirs(v)){const a=r+dr,d=c+dc;if(inb(a,d)&&!b[a][d])o.push({r:a,c:d,cap:null})}return o};
  const jumpsOf=(b,r,c)=>{const v=b[r][c],o=[];for(const[dr,dc]of dirs(v)){const a=r+dr,d=c+dc,a2=r+2*dr,d2=c+2*dc;if(inb(a2,d2)&&b[a][d]&&Math.sign(b[a][d])===-Math.sign(v)&&!b[a2][d2])o.push({r:a2,c:d2,cap:[a,d]})}return o};
  const allMoves=(b,p)=>{const J=[],S=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++)if(b[r][c]&&Math.sign(b[r][c])===p){jumpsOf(b,r,c).forEach(m=>J.push({fr:r,fc:c,...m}));stepsOf(b,r,c).forEach(m=>S.push({fr:r,fc:c,...m}))}return J.length?J:S};
  let lvl=store.get('dmlvl','hard');
  const DREC=()=>{const r=store.get('dmrec',{w:0,l:0});return (r&&typeof r==='object')?{w:r.w||0,l:r.l||0}:{w:0,l:0}};
  const menu=()=>{const r=DREC();
    el.innerHTML=`<div class="panel" style="text-align:center;padding:12px 10px"><div class="big">داما</div><div class="muted" style="font-size:12.5px;margin-top:4px">دامة قطري · الأكل إجباري · اللي ياخد قطع الخصم كلها يكسب</div></div>`+
      `<button class="btn" data-m="easy">ضد البوت (سهل)</button>`+
      `<button class="btn" data-m="hard">ضد البوت (صعب)</button>`+
      `<button class="btn alt" data-m="fr">ضد صاحبك</button>`+
      `<div class="panel" style="margin-top:10px;padding:10px 12px;font-size:13px"><div class="row" style="justify-content:space-between"><span class="muted">سجلك ضد البوت</span><b>${r.w} كسبت · ${r.l} خسرت</b></div></div>`;
    $$('[data-m]',el).forEach(btn=>btn.onclick=()=>{const m=btn.dataset.m;if(m!=='fr'){lvl=m;store.set('dmlvl',m)}start(m)});
  };
  const start=(mode)=>{const two=mode==='fr',meName=two?'الأبيض (١)':'إنت',opName=two?'الأسود (٢)':'البوت',rec=DREC(),saved={v:false};
    const b=Array.from({length:8},()=>Array(8).fill(0));for(let r=0;r<8;r++)for(let c=0;c<8;c++)if((r+c)%2===1){if(r<3)b[r][c]=-1;else if(r>4)b[r][c]=1}
    let sel=null,chain=null,turn=1,over=0,busy=false,msg='دور '+meName,lastMv=null,anim=null,crownAt=null,hist=[];
    const BW=336,F=8,SQ=(BW-F*2)/8;
    el.innerHTML=`<div id="dcard" class="panel pop" style="display:none"></div>`+
      `<div class="row" style="flex-wrap:nowrap;gap:6px">${two?'<button class="tab on" id="dmo" style="flex:1;min-width:0">ضد صاحبك</button>':`<button class="tab ${lvl==='easy'?'on':''}" id="lz" style="flex:1;min-width:0">سهل</button><button class="tab ${lvl==='hard'?'on':''}" id="lh" style="flex:1;min-width:0">صعب</button>`}</div>`+
      `<div class="panel row" style="justify-content:space-around;padding:6px 10px"><span>${meName} <b class="gold big" id="dma">12</b></span><span>${opName} <b class="gold big" id="dmb">12</b></span></div>`+
      `<div class="muted" style="text-align:center;font-size:12px;margin-top:4px">${two?'دور اللاعبين بالتناوب · الأكل إجباري':'ضد البوت · سجلك: <b class="gold">'+rec.w+'</b> كسبت · <b>'+rec.l+'</b> خسرت'}</div>`+
      `<div style="display:flex;justify-content:center;margin-top:6px"><canvas id="dmc" width="${BW}" height="${BW}" style="max-width:100%;border-radius:14px;touch-action:none;box-shadow:0 10px 24px rgba(0,0,0,.5)"></canvas></div>`+
      `<div class="panel" style="padding:6px 10px;text-align:center" id="dms"><b>${msg}</b></div>`+
      `<div class="row" style="margin-top:8px;gap:6px"><button class="btn sm alt" id="dun" style="flex:1 1 0;white-space:nowrap">تراجع</button><button class="btn sm alt" id="nw" style="flex:1 1 0;white-space:nowrap">لعبة جديدة</button><button class="btn sm alt" id="dmm" style="flex:1 1 0;white-space:nowrap">الوضع</button></div>`;
    const cv=$('#dmc'),c=cv.getContext('2d');
    const cnt=()=>{let a=0,k=0;b.forEach(r=>r.forEach(v=>{if(v>0)a++;else if(v<0)k++}));return[a,k]};
    const rr=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
    const bg=document.createElement('canvas');bg.width=BW;bg.height=BW;const bc=bg.getContext('2d');
    (function(){const g0=bc.createLinearGradient(0,0,BW,BW);g0.addColorStop(0,'#5a3a1c');g0.addColorStop(.5,'#7a5028');g0.addColorStop(1,'#40280f');
      bc.fillStyle=g0;bc.fillRect(0,0,BW,BW);
      for(let r=0;r<8;r++)for(let cc=0;cc<8;cc++){const x=F+cc*SQ,y=F+r*SQ,light=(r+cc)%2===0;
        const g=bc.createLinearGradient(x,y,x+SQ,y+SQ);
        if(light){g.addColorStop(0,'#f0dcb2');g.addColorStop(1,'#dcc596')}else{g.addColorStop(0,'#96603a');g.addColorStop(1,'#7a4a2a')}
        bc.fillStyle=g;bc.fillRect(x,y,SQ,SQ);
        bc.fillStyle='rgba(255,255,255,.18)';bc.fillRect(x,y,SQ,1.5);
        bc.fillStyle='rgba(0,0,0,.16)';bc.fillRect(x,y+SQ-1.5,SQ,1.5);bc.fillRect(x+SQ-1.5,y,1.5,SQ)}
      const vg=bc.createRadialGradient(BW/2,BW/2,BW*.28,BW/2,BW/2,BW*.72);
      vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.32)');bc.fillStyle=vg;bc.fillRect(0,0,BW,BW);
      bc.fillStyle='rgba(255,255,255,.10)';bc.fillRect(0,0,BW,1.5);
      bc.strokeStyle='rgba(0,0,0,.35)';bc.lineWidth=2;bc.strokeRect(F-1,F-1,BW-F*2+2,BW-F*2+2)})();
    const crown=(cx,cy,s)=>{c.fillStyle='#ffd54a';c.beginPath();
      c.moveTo(cx-s,cy+s*.5);c.lineTo(cx-s,cy-s*.3);c.lineTo(cx-s*.45,cy+s*.08);c.lineTo(cx,cy-s*.55);c.lineTo(cx+s*.45,cy+s*.08);c.lineTo(cx+s,cy-s*.3);c.lineTo(cx+s,cy+s*.5);c.closePath();c.fill();
      c.strokeStyle='rgba(90,60,0,.55)';c.lineWidth=1;c.stroke()};
    const discAt=(cx,cy,v,rad,alpha)=>{const R=rad||SQ*.37;
      c.save();if(alpha!=null)c.globalAlpha=alpha;
      c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(cx+1.5,cy+3,R*.95,R*.8,0,0,7);c.fill();
      const gr=c.createRadialGradient(cx-R*.35,cy-R*.4,R*.15,cx,cy,R*1.15);
      if(v>0){gr.addColorStop(0,'#fffdf6');gr.addColorStop(.55,'#efe6d4');gr.addColorStop(1,'#b7a889')}
      else{gr.addColorStop(0,'#6b6b7d');gr.addColorStop(.55,'#33333f');gr.addColorStop(1,'#101018')}
      c.fillStyle=gr;c.beginPath();c.arc(cx,cy,R,0,7);c.fill();
      c.strokeStyle=v>0?'#9c8a68':'#000';c.lineWidth=1.5;c.beginPath();c.arc(cx,cy,R,0,7);c.stroke();
      c.strokeStyle=v>0?'rgba(255,255,255,.6)':'rgba(255,255,255,.22)';c.lineWidth=1;c.beginPath();c.arc(cx,cy,R*.72,0,7);c.stroke();
      c.fillStyle=v>0?'rgba(255,255,255,.5)':'rgba(255,255,255,.25)';c.beginPath();c.arc(cx-R*.3,cy-R*.32,R*.22,0,7);c.fill();
      if(Math.abs(v)===2)crown(cx,cy,R*.62);
      c.restore()};
    const disc=(r,cc,v,rad,alpha)=>discAt(F+cc*SQ+SQ/2,F+r*SQ+SQ/2,v,rad,alpha);
    const paint=()=>{
      c.clearRect(0,0,BW,BW);c.drawImage(bg,0,0);
      if(lastMv){[[lastMv.fr,lastMv.fc],[lastMv.r,lastMv.c]].forEach(([r,cc])=>{c.fillStyle='rgba(120,200,255,.20)';c.fillRect(F+cc*SQ,F+r*SQ,SQ,SQ)})}
      const ms=!over&&(turn===1||two)?allMoves(b,turn):[];
      const tgt=sel?ms.filter(m=>m.fr===sel[0]&&m.fc===sel[1]):[];
      const srcs=new Set(ms.map(m=>m.fr*8+m.fc));
      if(!over&&(turn===1||two))srcs.forEach(i=>{const r=Math.floor(i/8),cc=i%8;if(!sel||sel[0]!==r||sel[1]!==cc){c.fillStyle='rgba(255,213,74,.15)';rr(F+cc*SQ+2,F+r*SQ+2,SQ-4,SQ-4,5);c.fill()}});
      if(sel){const x=F+sel[1]*SQ,y=F+sel[0]*SQ;c.strokeStyle='#ffd54a';c.lineWidth=3;rr(x+1.5,y+1.5,SQ-3,SQ-3,6);c.stroke();
        c.shadowColor='#ffd54a';c.shadowBlur=12;c.stroke();c.shadowBlur=0}
      for(let r=0;r<8;r++)for(let cc=0;cc<8;cc++){
        if(anim&&r===anim.r&&cc===anim.c)continue;
        if(b[r][cc])disc(r,cc,b[r][cc])}
      if(crownAt&&b[crownAt.r]&&b[crownAt.c]){const cx=F+crownAt.c*SQ+SQ/2,cy=F+crownAt.r*SQ+SQ/2;
        c.strokeStyle='rgba(255,213,74,.85)';c.lineWidth=2.5;c.beginPath();c.arc(cx,cy,SQ*.44,0,7);c.stroke()}
      tgt.forEach(m=>{const cx=F+m.c*SQ+SQ/2,cy=F+m.r*SQ+SQ/2;
        c.fillStyle=m.cap?'rgba(255,120,120,.85)':'rgba(255,213,74,.85)';c.beginPath();c.arc(cx,cy,7,0,7);c.fill();
        c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1.5;c.stroke()});
      if(anim){const p=anim.p;
        const x0=F+anim.fc*SQ+SQ/2,y0=F+anim.fr*SQ+SQ/2,x1=F+anim.c*SQ+SQ/2,y1=F+anim.r*SQ+SQ/2;
        const lift=Math.sin(Math.PI*p)*SQ*.28;
        const cx=x0+(x1-x0)*p, cy=y0+(y1-y0)*p-lift;
        c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.ellipse(cx+2,y1+SQ*.16,SQ*.30,SQ*.16,0,0,7);c.fill();
        discAt(cx,cy,anim.v,SQ*.37*(1+0.08*Math.sin(Math.PI*p)));
        if(anim.cap){c.save();c.globalAlpha=Math.max(0,1-p*1.2);
          disc(anim.cap.r,anim.cap.c,anim.cap.v,SQ*.37*(1-p*.5));c.restore()}
      }
    };
    const hud=()=>{const k=cnt();const a=$('#dma'),bb=$('#dmb');if(a)a.textContent=k[0];if(bb)bb.textContent=k[1];
      const ub=$('#dun');if(ub){ub.disabled=!hist.length||!!over||busy;ub.style.opacity=(hist.length&&!over&&!busy)?'1':'.45'}
      const m=$('#dms');if(m)m.innerHTML=`<b class="${over===1?'good':over===-1?'bad':''}">${msg}</b>`};
    const render=()=>{hud();paint()};
    const snap=()=>hist.push({b:b.map(r=>[...r]),turn,lastMv:lastMv?{...lastMv}:null});
    const apply=m=>{const v=b[m.fr][m.fc];b[m.fr][m.fc]=0;b[m.r][m.c]=v;if(m.cap)b[m.cap[0]][m.cap[1]]=0;
      let king=false;if(v===1&&m.r===0){b[m.r][m.c]=2;king=true}if(v===-1&&m.r===7){b[m.r][m.c]=-2;king=true}
      lastMv=m;crownAt=king?{r:m.r,c:m.c}:null;return {v,king}};
    const animate=(m,v)=>new Promise(res=>{anim={fr:m.fr,fc:m.fc,r:m.r,c:m.c,v,cap:m.cap?{r:m.cap[0],c:m.cap[1],v:-Math.sign(v)}:null,p:0};
      const N=10;let f=0;const step=()=>{f++;anim.p=f/N;paint();if(f<N)later(16,step);else{anim=null;paint();res()}};step()});
    const checkEnd=()=>{const k=cnt();if(!k[1]||(!allMoves(b,-1).length&&turn===-1)){over=1;return true}if(!k[0]||(!allMoves(b,1).length&&turn===1)){over=-1;return true}return false};
    const endCard=()=>{const c2=$('#dcard');if(!c2)return;const r=DREC();
      const t=over===1?(two?meName+' كسب':'كسبت'):(two?opName+' كسب':'البوت كسب');
      c2.style.display='block';
      c2.innerHTML=`<div id="dcardin" style="padding:14px 12px;text-align:center">
        <div style="font-size:22px;font-weight:800;margin-bottom:8px">${t}</div>
        <div style="display:flex;gap:6px;justify-content:center;font-size:12px;opacity:.92"><span>كسبت <b class="gold">${r.w}</b></span><span>خسرت <b class="gold">${r.l}</b></span></div>
        <div class="row" style="margin-top:10px"><button class="btn alt" id="nw2" style="flex:1 1 0;white-space:nowrap">من الأول</button><button class="btn alt" id="m2" style="flex:1 1 0;white-space:nowrap">تغيير الوضع</button></div>
      </div>`;
      const nb=$('#nw2');if(nb)nb.onclick=()=>start(mode);
      const m2=$('#m2');if(m2)m2.onclick=menu;
      try{c2.scrollIntoView({block:'center'})}catch(e){}};
    const finishIfOver=()=>{if(!checkEnd())return false;
      if(!two&&!saved.v){saved.v=true;const r2=DREC();if(over===1)r2.w++;else r2.l++;store.set('dmrec',r2);try{beep(over===1?900:260,.22)}catch(e){}}
      msg=over===1?(two?meName+' كسب':'كسبت'):(two?opName+' كسب':'البوت كسب');
      sel=null;chain=null;render();endCard();return true};
    const bot=async()=>{turn=-1;msg='البوت بيفكر ...';render();await sleep(700);if(!ok())return;let ch=null;
      while(ok()){let ms=allMoves(b,-1);if(ch)ms=ms.filter(m=>m.fr===ch[0]&&m.fc===ch[1]&&m.cap);if(!ms.length)break;
        const sc=m=>{let s0=(m.cap?10:0)+(m.r===7?4:0)+Math.random()*(lvl==='easy'?7:.6)+m.r*.3+((m.c===0||m.c===7)?1:0);const nb=b.map(r=>[...r]);const v=nb[m.fr][m.fc];nb[m.fr][m.fc]=0;nb[m.r][m.c]=(v===-1&&m.r===7)?-2:v;if(m.cap)nb[m.cap[0]][m.cap[1]]=0;const w=allMoves(nb,1).filter(x=>x.cap);const ks=lvl==='easy'?.25:1;if(w.some(x=>x.cap[0]===m.r&&x.cap[1]===m.c))s0-=(Math.abs(v)===2?12:9)*ks;else if(w.length)s0-=3*ks;return s0};
        const m=ms.sort((a,cc)=>sc(cc)-sc(a))[0];const wasJ=!!m.cap;const ap=apply(m);beep(350,.06);await animate(m,ap.v);
        if(!ok())return;
        if(wasJ&&!ap.king&&jumpsOf(b,m.r,m.c).length){ch=[m.r,m.c];await sleep(320);if(!ok())return;continue}break}
      turn=1;if(finishIfOver())return;const mm=allMoves(b,1);msg='دور '+meName+(mm[0]&&mm[0].cap?' · الأكل إجباري':'');render()};
    const click=async(r,cc)=>{if(busy||over)return;if(!two&&turn!==1)return;
      const ms=allMoves(b,turn);const tgt=sel?ms.filter(m=>m.fr===sel[0]&&m.fc===sel[1]):[];
      const srcs=new Set(ms.map(m=>m.fr*8+m.fc));
      const t=tgt.find(m=>m.r===r&&m.c===cc);
      if(t){busy=true;if(!chain)snap();const wasJ=!!t.cap;const ap=apply(t);beep(500,.06);await animate(t,ap.v);
        if(!ok()){busy=false;return}
        if(wasJ&&!ap.king&&jumpsOf(b,t.r,t.c).length){sel=[t.r,t.c];chain=sel;msg='كمّل الأكل بنفس القطعة';busy=false;render();return}
        sel=null;chain=null;
        if(finishIfOver()){busy=false;return}
        if(two){turn=-turn;const mm2=allMoves(b,turn);msg='دور '+(turn===1?meName:opName)+(mm2[0]&&mm2[0].cap?' · الأكل إجباري':'');busy=false;render();return}
        await bot();busy=false;render();return}
      if(chain)return;if(srcs.has(r*8+cc)){sel=[r,cc];beep(600,.03);paint()}};
    const undo=()=>{if(!hist.length||busy||over)return;const s=hist.pop();
      for(let i=0;i<8;i++)for(let j=0;j<8;j++)b[i][j]=s.b[i][j];
      turn=s.turn;lastMv=s.lastMv;sel=null;chain=null;crownAt=null;
      msg='دور '+(turn===1?meName:opName);render()};
    cv.addEventListener('pointerdown',e=>{const b2=cv.getBoundingClientRect();
      const x=(e.clientX-b2.left)/b2.width*BW,y=(e.clientY-b2.top)/b2.height*BW;
      const cc=Math.floor((x-F)/SQ),r=Math.floor((y-F)/SQ);
      if(r<0||cc<0||r>7||cc>7)return;click(r,cc)});
    $('#nw').onclick=()=>start(mode);$('#dmm').onclick=menu;$('#dun').onclick=()=>undo();
    const lz=$('#lz'),lh=$('#lh');if(lz)lz.onclick=()=>{lvl='easy';store.set('dmlvl',lvl);start('easy')};if(lh)lh.onclick=()=>{lvl='hard';store.set('dmlvl',lvl);start('hard')};
    window.__dm={click,board:()=>b,sel:()=>sel,over:()=>over,turn:()=>turn,busy:()=>busy,moves:()=>allMoves(b,turn),
      restart:()=>start(mode),setLvl:v=>{lvl=v},two,mode,rec:DREC,menu,msg:()=>msg,cnt,hist:()=>hist.length,
      undo,card:()=>!!$('#dcardin'),set:x=>{x.forEach((row,r)=>row.forEach((v,c)=>b[r][c]=v));paint()}};
    render()};
  menu();
});

