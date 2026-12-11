/* ===== تتريس ===== */
add('tetris','تتريس','▦','ألعاب أركيد','رتّب القطع وامسح الصفوف',el=>{
  const W=10,H=18,CS=24;
  const SH=[[[1,1,1,1]],[[1,1],[1,1]],[[0,1,0],[1,1,1]],[[1,0,0],[1,1,1]],[[0,0,1],[1,1,1]],[[0,1,1],[1,1,0]],[[1,1,0],[0,1,1]]];
  const COL=['#4fc3f7','#ffd54a','#ba68c8','#5c6bc0','#ff9800','#66bb6a','#ef5350'];
  const start=()=>{
    el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 10px;font-size:13px;text-align:center;padding:8px 6px"><span>نقاط <b class="gold" id="ts" style="font-size:19px">0</b></span><span>صفوف <b class="gold" id="tl" style="font-size:19px">0</b></span><span>مستوى <b class="gold" id="tv" style="font-size:19px">1</b></span><span>أحسن <b id="tbest" style="font-size:19px">${store.get('tetbest',0)}</b></span></div>
    <div class="row" style="justify-content:center;gap:8px;align-items:flex-start;flex-wrap:nowrap"><canvas id="cv" width="${W*CS}" height="${H*CS}" style="width:100%;max-width:232px;display:block;touch-action:none;border-radius:12px;box-shadow:0 10px 30px #00000077,inset 0 0 0 1px #ffffff22"></canvas><div class="panel" style="padding:6px;margin:0;font-size:12px;text-align:center">التالية<br><canvas id="nx" width="56" height="56" style="width:56px;height:56px"></canvas></div></div>
    <div class="row" style="justify-content:center;gap:6px;margin-top:10px;direction:ltr;flex-wrap:nowrap"><button class="btn" id="l" style="width:auto;flex:1;padding:14px 0;margin:0">⬅️</button><button class="btn" id="r2" style="width:auto;flex:1;padding:14px 0;margin:0">لفّ</button><button class="btn" id="d" style="width:auto;flex:1;padding:14px 0;margin:0">⬇️</button><button class="btn" id="hd" style="width:auto;flex:1;padding:14px 0;margin:0">نزّل</button><button class="btn" id="rr" style="width:auto;flex:1;padding:14px 0;margin:0">➡️</button></div>
    <div class="row" style="justify-content:center;gap:8px;margin-top:8px;flex-wrap:nowrap;direction:rtl"><button class="btn" id="hl" style="flex:1;padding:12px 0;margin:0;font-size:14px">احفظ القطعة</button><div class="panel" style="padding:4px;margin:0;display:flex;align-items:center"><canvas id="hv" width="46" height="46" style="width:46px;height:46px;display:block"></canvas></div><button class="btn" id="ps" style="flex:1;padding:12px 0;margin:0;font-size:14px">وقفة</button></div>
    <div class="panel" style="text-align:center;font-size:13px">على اللوحة: اسحب يمين وشمال تحرّك القطعة · دوس لفّ · اسحب لتحت بسرعة نزّلها</div>`;
    const bd=Array.from({length:H},()=>Array(W).fill(0));let cur,score=0,lines=0,done=false,acc=0,nextK=Math.floor(Math.random()*7),fx=[],flash=0,banner=null,holdK=null,canHold=true,paused=false;const nxg=$('#nx').getContext('2d');const cv=$('#cv'),g=cv.getContext('2d');const hvc=$('#hv'),hvg=hvc?hvc.getContext('2d'):null;
    const spawn=()=>{const k=nextK;nextK=Math.floor(Math.random()*7);cur={k,m:SH[k].map(r=>[...r]),x:Math.floor((W-SH[k][0].length)/2),y:0};if(hit(cur.m,cur.x,cur.y))over()};
    const hit=(m,x,y)=>{for(let r=0;r<m.length;r++)for(let c=0;c<m[0].length;c++)if(m[r][c]){const a=x+c,b=y+r;if(a<0||a>=W||b>=H||(b>=0&&bd[b][a]))return true}return false};
    const rot=m=>m[0].map((_,c)=>m.map(r=>r[c]).reverse());
    const over=()=>{done=true;const b=Math.max(score,store.get('tetbest',0));store.set('tetbest',b);beep(200,.3);el.insertAdjacentHTML('beforeend',`<div class="panel pop"><div class="big bad">خلصت! نقاطك ${score}</div></div><button class="btn" id="tn">العب تاني</button>`);listen($('#tn'),'click',start)};
    const lock=()=>{canHold=true;cur.m.forEach((row,r)=>row.forEach((v,c)=>{if(v&&cur.y+r>=0)bd[cur.y+r][cur.x+c]=cur.k+1}));let n=0;for(let r=H-1;r>=0;r--){if(bd[r].every(v=>v)){for(let q=0;q<26;q++)fx.push({x:Math.random()*W*CS,y:r*CS+Math.random()*CS,vx:(Math.random()-.5)*6,vy:-Math.random()*4,l:20,c:COL[Math.floor(Math.random()*7)]});bd.splice(r,1);bd.unshift(Array(W).fill(0));n++;r++}}
      if(n){flash=n;score+=[0,100,300,500,800][n];lines+=n;$('#tv').textContent=1+Math.floor(lines/5);banner={txt:n>=4?'تتريس!':n===3?'تلاتة مع بعض':n===2?'خطين مع بعض':'خط كامل',sub:'+'+[0,100,300,500,800][n],life:1};beep(800,.1)}else beep(300,.03);$('#ts').textContent=score;$('#tl').textContent=lines;spawn()};
    const hold=()=>{
      if(done||paused||!canHold)return;
      const k=cur.k;
      if(holdK===null){holdK=k;spawn()}
      else{const t=holdK;holdK=k;cur={k:t,m:SH[t].map(r=>[...r]),x:Math.floor((W-SH[t][0].length)/2),y:0};if(hit(cur.m,cur.x,cur.y)){over();return}}
      canHold=false;beep(520,.05);draw();
    };
    const pause=()=>{
      if(done)return;
      paused=!paused;beep(paused?420:640,.06);
      const b=$('#ps');if(b)b.textContent=paused?'استمرار':'وقفة';
      draw();
    };
    const mv=dx=>{if(done)return;if(!hit(cur.m,cur.x+dx,cur.y))cur.x+=dx;draw()};
    const dn=()=>{if(done)return;if(!hit(cur.m,cur.x,cur.y+1))cur.y++;else lock();draw()};
    const hd=()=>{if(done)return;let k=0;while(!hit(cur.m,cur.x,cur.y+1)){cur.y++;k++}score+=2*k;lock();draw()};
    const rt=()=>{if(done)return;const m=rot(cur.m);for(const k of[0,-1,1,-2,2])if(!hit(m,cur.x+k,cur.y)){cur.m=m;cur.x+=k;break}draw()};
    const shade=(h,a)=>{const n=parseInt(h.slice(1),16);const f=t=>Math.max(0,Math.min(255,Math.round(t+a)));return `rgb(${f(n>>16)},${f((n>>8)&255)},${f(n&255)})`};
    const rr2=(c2,x,y,w2,h2,r)=>{c2.beginPath();if(c2.roundRect)c2.roundRect(x,y,w2,h2,r);else c2.rect(x,y,w2,h2)};
    const blk=(c2,x,y,col,sz,al)=>{
      c2.globalAlpha=al||1;
      const r=Math.max(2,Math.round(sz*0.2));
      c2.save();c2.shadowColor=col;c2.shadowBlur=sz*0.4;
      const gr=c2.createLinearGradient(x,y,x+sz,y+sz);
      gr.addColorStop(0,shade(col,75));gr.addColorStop(.5,col);gr.addColorStop(1,shade(col,-65));
      c2.fillStyle=gr;rr2(c2,x+1.5,y+1.5,sz-3,sz-3,r);c2.fill();c2.restore();
      c2.fillStyle='rgba(255,255,255,.5)';rr2(c2,x+3.5,y+3.5,sz-7,Math.max(2,sz*0.16),r*0.7);c2.fill();
      c2.fillStyle='rgba(0,0,0,.25)';rr2(c2,x+3.5,y+sz-Math.max(3,sz*0.24),sz-7,Math.max(2,sz*0.15),r*0.7);c2.fill();
      c2.globalAlpha=1;
    };
    const draw=()=>{
      const bg=g.createLinearGradient(0,0,0,H*CS);bg.addColorStop(0,'#1b0f45');bg.addColorStop(.6,'#120833');bg.addColorStop(1,'#08031c');
      g.fillStyle=bg;g.fillRect(0,0,W*CS,H*CS);
      // شبكة
      g.strokeStyle='rgba(255,255,255,.055)';g.lineWidth=1;
      for(let c=1;c<W;c++){g.beginPath();g.moveTo(c*CS+.5,0);g.lineTo(c*CS+.5,H*CS);g.stroke()}
      for(let r=1;r<H;r++){g.beginPath();g.moveTo(0,r*CS+.5);g.lineTo(W*CS,r*CS+.5);g.stroke()}
      // هالة فوق
      const halo=g.createRadialGradient(W*CS/2,-40,20,W*CS/2,-40,H*CS*0.9);
      halo.addColorStop(0,'rgba(120,90,255,.22)');halo.addColorStop(1,'rgba(120,90,255,0)');
      g.fillStyle=halo;g.fillRect(0,0,W*CS,H*CS);
      bd.forEach((row,r)=>row.forEach((v,c)=>{if(v)blk(g,c*CS,r*CS,COL[v-1],CS)}));
      if(cur&&!done){
        let gy=cur.y;while(!hit(cur.m,cur.x,gy+1))gy++;
        cur.m.forEach((row,r)=>row.forEach((v,c)=>{if(v&&gy!==cur.y){
          g.strokeStyle=COL[cur.k];g.globalAlpha=.5;g.lineWidth=2;g.setLineDash([5,4]);
          rr2(g,(cur.x+c)*CS+2.5,(gy+r)*CS+2.5,CS-5,CS-5,5);g.stroke();g.setLineDash([]);g.globalAlpha=1}}));
        cur.m.forEach((row,r)=>row.forEach((v,c)=>{if(v)blk(g,(cur.x+c)*CS,(cur.y+r)*CS,COL[cur.k],CS)}));
      }
      if(flash>0){g.fillStyle='rgba(255,255,255,'+(flash*.09)+')';g.fillRect(0,0,W*CS,H*CS)}
      fx.forEach(p=>{g.globalAlpha=Math.max(0,p.l/20);g.fillStyle=p.c;g.fillRect(p.x,p.y,4,4)});g.globalAlpha=1;
      // لافتة الخطوط
      if(banner){
        g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
        const a=Math.min(1,banner.life*1.6);
        g.globalAlpha=a;
        const pw=Math.min(W*CS-24,190),ph=64,px=(W*CS-pw)/2,py=H*CS/2-40;
        g.fillStyle='rgba(8,4,26,.82)';rr2(g,px,py,pw,ph,16);g.fill();
        g.strokeStyle='#ffd54a';g.lineWidth=2;rr2(g,px+1,py+1,pw-2,ph-2,15);g.stroke();
        g.fillStyle='#ffd54a';g.font='bold 24px system-ui,-apple-system,sans-serif';
        g.fillText(banner.txt,W*CS/2,py+26);
        g.fillStyle='#fff';g.font='bold 18px system-ui,-apple-system,sans-serif';
        g.direction='ltr';g.fillText(banner.sub,W*CS/2,py+48);g.direction='rtl';
        g.globalAlpha=1;
      }
      if(hvg){
        hvg.clearRect(0,0,46,46);
        if(holdK!==null){const hm=SH[holdK],hs=11,hox=(46-hm[0].length*hs)/2,hoy=(46-hm.length*hs)/2;hm.forEach((row,r)=>row.forEach((v,c)=>{if(v)blk(hvg,hox+c*hs,hoy+r*hs,COL[holdK],hs)}))}
        else{hvg.fillStyle='rgba(255,255,255,.18)';hvg.font='bold 20px system-ui,-apple-system,sans-serif';hvg.textAlign='center';hvg.textBaseline='middle';hvg.fillText('–',23,24)}
      }
      if(paused){
        g.fillStyle='rgba(6,3,20,.74)';g.fillRect(0,0,W*CS,H*CS);
        g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
        g.fillStyle='#ffd54a';g.font='bold 24px system-ui,-apple-system,sans-serif';g.fillText('متوقف',W*CS/2,H*CS/2-14);
        g.fillStyle='#fff';g.font='bold 15px system-ui,-apple-system,sans-serif';g.fillText('دوس استمرار',W*CS/2,H*CS/2+18);
        g.direction='ltr';
      }
      nxg.clearRect(0,0,56,56);const nm=SH[nextK],ns=14,ox=(56-nm[0].length*ns)/2,oy=(56-nm.length*ns)/2;nm.forEach((row,r)=>row.forEach((v,c)=>{if(v)blk(nxg,ox+c*ns,oy+r*ns,COL[nextK],ns)}));
    };
    listen($('#hl'),'click',hold);listen($('#ps'),'click',pause);listen($('#l'),'click',()=>mv(-1));listen($('#rr'),'click',()=>mv(1));listen($('#d'),'click',dn);listen($('#hd'),'click',hd);listen($('#r2'),'click',rt);
    listen(document,'keydown',e=>{if(e.key==='ArrowLeft')mv(-1);else if(e.key==='ArrowRight')mv(1);else if(e.key==='ArrowDown'){e.preventDefault();dn()}else if(e.key===' '){e.preventDefault();hd()}else if(e.key==='ArrowUp'){e.preventDefault();rt()}else if(e.key==='c'||e.key==='C'){hold()}else if(e.key==='p'||e.key==='P'){pause()}});
    // لمس على اللوحة
    let pd=null;
    const rel=(e)=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W*CS/r.width,(e.clientY-r.top)*H*CS/r.height]};
    cv.addEventListener('pointerdown',e=>{
      if(e.cancelable)e.preventDefault();
      if(done)return;
      const q=rel(e);pd={x:q[0],y:q[1],t:Date.now(),moved:false};
      try{cv.setPointerCapture(e.pointerId)}catch(err){}
    });
    cv.addEventListener('pointermove',e=>{
      if(!pd||done)return;
      if(e.cancelable)e.preventDefault();
      const q=rel(e);
      const step=Math.round((q[0]-pd.x)/CS);
      if(step){const dir=step>0?1:-1;for(let i=0;i<Math.abs(step);i++)if(!hit(cur.m,cur.x+dir,cur.y))cur.x+=dir;pd.x+=step*CS;pd.moved=true;draw()}
      const dstep=Math.floor((q[1]-pd.y)/CS);
      if(dstep>0){for(let i=0;i<dstep;i++){if(!hit(cur.m,cur.x,cur.y+1))cur.y++;else break}pd.y+=dstep*CS;pd.moved=true;draw()}
    });
    const up=(e)=>{
      if(!pd)return;
      const r=cv.getBoundingClientRect();
      const dy=(e.clientY-r.top)*H*CS/r.height-pd.y;
      const dt=Date.now()-pd.t;
      if(dy>CS*2&&dt<320)hd();
      else if(!pd.moved&&dt<280)rt();
      pd=null;
    };
    cv.addEventListener('pointerup',up);
    cv.addEventListener('pointercancel',()=>{pd=null});
    window.__tt=()=>({bd,get cur(){return cur},nextK:()=>nextK,fx:()=>fx.length,score:()=>score,lines:()=>lines,done:()=>done,mv,dn,rt,hd,banner:()=>banner,holdK:()=>holdK,canHold:()=>canHold,paused:()=>paused,hold,pause,curK:()=>cur&&cur.k,curY:()=>cur&&cur.y});
    spawn();draw();
    every(30,()=>{if(fx.length||flash>0||banner){fx.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.3;p.l--});fx=fx.filter(p=>p.l>0);if(flash>0)flash=Math.max(0,flash-.5);if(banner){banner.life-=0.055;if(banner.life<=0)banner=null}draw()}});
    every(50,()=>{if(done||paused)return;acc+=50;if(acc>=Math.max(120,700-lines*25)){acc=0;dn()}});
  };
  start();
});
