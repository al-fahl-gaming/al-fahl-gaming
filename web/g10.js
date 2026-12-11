/* ===== أبراج هانوي ===== */
add('hanoi','أبراج هانوي','🗼','ألعاب ذكاء','انقل القرص كله للعمود التالت',el=>{
  let n=4;
  const start=()=>{
    let pg=[Array.from({length:n},(_,i)=>n-i),[],[]],sel=-1,mv=0,won=false,conf=[];
    const discH=Math.max(15,Math.min(26,Math.floor(170/n)));
    const pegH=n*discH+26,Hh=pegH+46,CW=336,baseY=Hh-26;
    const cw=CW/3,maxW=cw-18,minW=cw*0.34;
    let cv,g;

    el.innerHTML=`<div class="panel" style="padding:10px 12px">
        <div class="muted" style="display:flex;justify-content:space-between;gap:6px"><span>حركات: <b class="gold" id="hmv">0</b></span><span>الأقل: <b class="gold">${2**n-1}</b></span><span>أفضل: <b class="gold" id="hb">${store.get('hnb'+n,0)||'—'}</b></span></div>
        <div class="muted" id="hh" style="margin-top:4px;font-size:13px">دوس على عمود تاخد القرص اللي فوقه، وبعدين العمود اللي عايز تحطه فيه</div></div>
      <div style="display:flex;justify-content:center;margin:8px 0"><canvas id="hn" width="${CW}" height="${Hh}" style="max-width:100%;touch-action:manipulation;border-radius:16px;box-shadow:0 8px 20px rgba(0,0,0,.45)"></canvas></div>
      <div class="row" style="justify-content:center;gap:6px;flex-wrap:nowrap"><button class="btn sm alt" data-n="-1" style="flex:1;min-width:0">− قرص</button><b class="big gold" style="flex:0 0 34px;text-align:center">${n}</b><button class="btn sm alt" data-n="1" style="flex:1;min-width:0">+ قرص</button><button class="btn sm" id="rs" style="flex:1;min-width:0;font-size:13px;padding:9px 4px">من الأول</button></div>`;
    cv=$('#hn');g=cv.getContext('2d');
    const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};

    const paint=()=>{
      const bg=g.createLinearGradient(0,0,0,Hh);
      bg.addColorStop(0,'#1e1740');bg.addColorStop(1,'#110d26');
      g.fillStyle=bg;g.fillRect(0,0,CW,Hh);
      g.fillStyle='rgba(255,255,255,.07)';
      for(let i=0;i<26;i++){g.beginPath();g.arc((i*89)%CW,(i*47)%(Hh*0.75),1.2,0,7);g.fill()}
      for(let i=0;i<3;i++){
        const cx=cw*(i+.5);
        if(sel===i){
          const gl=g.createLinearGradient(0,baseY-pegH,0,baseY);
          gl.addColorStop(0,'rgba(255,213,74,0)');gl.addColorStop(1,'rgba(255,213,74,.16)');
          g.fillStyle=gl;rr(cx-cw/2+7,baseY-pegH-6,cw-14,pegH+6,12);g.fill();
          g.strokeStyle='rgba(255,213,74,.55)';g.lineWidth=2;rr(cx-cw/2+7,baseY-pegH-6,cw-14,pegH+6,12);g.stroke();
        }
        const pgr=g.createLinearGradient(cx-6,0,cx+6,0);
        pgr.addColorStop(0,'#d3ab74');pgr.addColorStop(.35,'#a87c46');pgr.addColorStop(1,'#63431f');
        g.fillStyle=pgr;rr(cx-6,baseY-pegH,12,pegH+4,6);g.fill();
        g.fillStyle='rgba(255,255,255,.28)';rr(cx-4,baseY-pegH+4,3,pegH-6,1.5);g.fill();
        g.fillStyle='rgba(0,0,0,.25)';rr(cx+3,baseY-pegH+4,2,pegH-6,1);g.fill();
      }
      const bgr=g.createLinearGradient(0,baseY,0,baseY+20);
      bgr.addColorStop(0,'#a3733f');bgr.addColorStop(.45,'#7a5228');bgr.addColorStop(1,'#432a12');
      g.fillStyle=bgr;rr(6,baseY,CW-12,20,9);g.fill();
      g.fillStyle='rgba(255,255,255,.18)';rr(9,baseY+1.5,CW-18,3.5,2);g.fill();
      g.fillStyle='rgba(0,0,0,.3)';rr(9,baseY+16,CW-18,3,2);g.fill();
      for(let i=0;i<3;i++){
        const stack=pg[i],cx=cw*(i+.5);
        stack.forEach((d,k)=>{
          const w=minW+(d-1)*(maxW-minW)/Math.max(1,n-1);
          const top=k===stack.length-1;
          const lift=(sel===i&&top)?9:0;
          const y=baseY-(k+1)*discH-lift;
          g.fillStyle='rgba(0,0,0,.4)';rr(cx-w/2+2,y+3,w,discH-3,7);g.fill();
          const hue=(d*47)%360;
          const dg=g.createLinearGradient(0,y,0,y+discH-3);
          dg.addColorStop(0,`hsl(${hue},82%,70%)`);dg.addColorStop(.5,`hsl(${hue},74%,55%)`);dg.addColorStop(1,`hsl(${hue},66%,37%)`);
          g.fillStyle=dg;rr(cx-w/2,y,w,discH-3,7);g.fill();
          g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=1.5;rr(cx-w/2,y,w,discH-3,7);g.stroke();
          g.fillStyle='rgba(255,255,255,.42)';rr(cx-w/2+4,y+2,w-8,3,1.5);g.fill();
          g.fillStyle='rgba(0,0,0,.5)';g.font=`bold ${Math.max(9,Math.round(discH*0.52))}px sans-serif`;g.textAlign='center';g.textBaseline='middle';
          g.fillText(String(d),cx,y+(discH-3)/2+1);
        });
      }
      if(won){
        g.fillStyle='rgba(10,6,26,.45)';g.fillRect(0,0,CW,Hh);
        g.textAlign='center';g.textBaseline='middle';
        g.font=`${Math.round(discH*1.6)}px sans-serif`;g.fillText('🏆',CW/2,Hh/2-18);
        g.fillStyle='#ffd54a';g.font='bold 15px sans-serif';g.fillText('خلصتها!',CW/2,Hh/2+18);
        conf.forEach(c=>{g.globalAlpha=Math.max(0,c.life);g.fillStyle=c.c;g.fillRect(c.x,c.y,4,7)});g.globalAlpha=1;
      }
    };
    const hud=()=>{
      const p=$('#hmv');if(p)p.textContent=mv;
      const h=$('#hh');
      if(h)h.textContent=won?`كسبت في ${mv} حركة · الأقل الممكن ${2**n-1}${mv===2**n-1?' · مثالي 🌟':''}`:(sel<0?'دوس على عمود تاخد القرص اللي فوقه، وبعدين العمود اللي عايز تحطه فيه':'القرص في إيدك، اختار العمود اللي تحبه');
    };
    const boom=()=>{conf=[];for(let i=0;i<80;i++)conf.push({x:Math.random()*CW,y:-Math.random()*Hh*.7,vy:1.8+Math.random()*2.8,vx:(Math.random()-.5)*1.5,c:['#ffd54a','#66bb6a','#4fc3f7','#ff8a65','#ba68c8'][i%5],life:1})};
    const anim=()=>{if(!conf.length)return;conf.forEach(c=>{c.y+=c.vy;c.x+=c.vx;c.life-=.011});conf=conf.filter(c=>c.life>0&&c.y<Hh);paint();if(conf.length)requestAnimationFrame(anim)};
    const plMv=k=>k===0?'ولا حركة':k===1?'حركة واحدة':k===2?'حركتين':(k<=10?k+' حركات':k+' حركة');
    const plDisc=k=>k===1?'قرص واحد':k===2?'قرصين':(k<=10?k+' أقراص':k+' قرص');
    let lastLine='';
    const win=()=>{
      const minM=2**n-1;
      const prev=+(store.get('hnb'+n,0)||0);
      const rec=(!prev||mv<prev);
      const bst=rec?mv:prev;
      if(rec)store.set('hnb'+n,mv);
      const hb=$('#hb');if(hb)hb.textContent=bst;
      const perfect=mv===minM;
      const title=rec?'رقم قياسي جديد!':'خلصت الجولة';
      const l1='خلّصت '+plDisc(n)+' في '+plMv(mv);
      const l2='الأقل الممكن: '+plMv(minM);
      const l3='أحسن نتيجة عندك: '+plMv(bst);
      const extra=Math.max(0,mv-minM);
      const l4=perfect?'ده الحل المثالي 🌟':('زيادة '+plMv(extra)+' على الأقل الممكن');
      lastLine='أبراج هانوي · '+title+' · '+l1;
      const oldc=$('#hnC');if(oldc)oldc.remove();
      el.insertAdjacentHTML('afterbegin',`<div class="panel" id="hnC" style="text-align:center;padding:12px 10px;margin:0 0 8px">
        <div class="big good" id="hnT" style="font-size:17px">${title}</div>
        <div class="muted" id="hnL" style="font-size:12.5px;margin-top:5px;line-height:1.75">${l1}<br>${l2}<br>${l3}<br>${l4}</div>
        <div style="display:flex;gap:8px;margin-top:10px">
          <button class="btn" id="hnw" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>
          <button class="btn alt" id="hnsh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button>
        </div></div>`);
      const wb=$('#hnw');if(wb)wb.onclick=()=>start();
      const sb=$('#hnsh');if(sb)sb.onclick=()=>shareResult('hanoi',lastLine);
      const c1=$('#hn');if(c1)c1.style.display='none';
      const rowb=el.querySelector('.row');if(rowb)rowb.style.display='none';
      el.querySelectorAll('.panel').forEach(x=>{if(x.id!=='hnC')x.style.display='none'});
    };
    const pick=i=>{
      if(won)return;
      if(sel<0){if(pg[i].length){sel=i;beep(600,.04)}}
      else if(sel===i){sel=-1;beep(300,.04)}
      else{const d=pg[sel][pg[sel].length-1],t=pg[i][pg[i].length-1];
        if(!t||d<t){pg[i].push(pg[sel].pop());mv++;sel=-1;beep(480,.05);
          if(pg[2].length===n){won=true;beep(900,.2);boom();anim();win()}}
        else{beep(180,.12);sel=-1}}
      hud();paint();
    };
    cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect();const x=(e.clientX-r.left)/r.width*CW;pick(Math.max(0,Math.min(2,Math.floor(x/cw))))});
    el.querySelectorAll('button[data-n]').forEach(b=>b.onclick=()=>{n=Math.max(3,Math.min(7,n+ +b.dataset.n));start()});
    $('#rs').onclick=start;
    window.__hn={pick,moves:()=>mv,n:()=>n,done:()=>won,pegs:()=>pg.map(p=>[...p]),setN:v=>{n=v;start()},reset:start};
    window.__hnx={st:()=>({n,mv,won,sel,card:!!$('#hnC'),share:!!$('#hnsh'),pegs:pg.map(p=>[...p]),min:2**n-1,best:+(store.get('hnb'+n,0)||0),hint:($('#hh')||{}).textContent||''}),
      pick:i=>pick(i),setN:v=>{n=v;start()},reset:start,
      card:()=>!!$('#hnC'),
      cardText:()=>{const c=$('#hnC');return c?c.innerText:''},
      cardFirst:()=>{const c=$('#hnC');return !!(c&&c.parentElement&&c.parentElement.firstElementChild===c)},
      line:()=>lastLine,
      storedBest:()=>+(store.get('hnb'+n,0)||0),
      finishNow:k=>{if(typeof k==='number')mv=k;pg=[[],[],[...Array.from({length:n},(_,i)=>n-i)]];won=true;win();return true}};
    hud();paint();
  };
  start();
});
/* ===== سودوكو صغير ===== */
add('sudoku4','سودوكو صغير','🔲','ألعاب ذكاء','املا الشبكة ٤×٤ من ١ لـ ٤',el=>{
  const mk=()=>{let g=[[1,2,3,4],[3,4,1,2],[2,1,4,3],[4,3,2,1]];const dg=shuffle([1,2,3,4]);g=g.map(r=>r.map(v=>dg[v-1]));
    const sw=(a,i,j)=>{[a[i],a[j]]=[a[j],a[i]]};if(rand(2))sw(g,0,1);if(rand(2))sw(g,2,3);if(rand(2)){sw(g,0,2);sw(g,1,3)}
    if(rand(2))g.forEach(r=>sw(r,0,1));if(rand(2))g.forEach(r=>sw(r,2,3));if(rand(2))g.forEach(r=>{sw(r,0,2);sw(r,1,3)});return g};
  const W=330,GP=10,CS=(W-GP*2)/4;
  const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  const start=()=>{const sol=mk();const cur=sol.map(r=>[...r]);const fixed=sol.map(r=>r.map(()=>true));
    shuffle([...Array(16).keys()]).slice(0,8).forEach(k=>{cur[k>>2][k&3]=0;fixed[k>>2][k&3]=false});let sel=-1,ctx=null;
    const bad=(r,c)=>{const v=cur[r][c];if(!v)return false;for(let i=0;i<4;i++){if(i!==c&&cur[r][i]===v)return true;if(i!==r&&cur[i][c]===v)return true}const br=r&2,bc=c&2;for(let i=br;i<br+2;i++)for(let j=bc;j<bc+2;j++)if((i!==r||j!==c)&&cur[i][j]===v)return true;return false};
    const cx=c=>GP+c*CS+CS/2,cy=r=>GP+r*CS+CS/2;
    const paint=()=>{
      const cv=$('#skc',el);if(!cv)return;ctx=cv.getContext('2d');
      const H=GP*2+4*CS;
      cv.width=W*2;cv.height=H*2;
      ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,W,H);
      const bg=ctx.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#1b1440');bg.addColorStop(1,'#120d2b');
      rr(ctx,0,0,W,H,18);ctx.fillStyle=bg;ctx.fill();
      ctx.lineWidth=1.6;ctx.strokeStyle='rgba(255,213,79,.28)';rr(ctx,4,4,W-8,H-8,15);ctx.stroke();
      for(let r=0;r<4;r++)for(let c=0;c<4;c++){
        const x=GP+c*CS+1.5,y=GP+r*CS+1.5,w=CS-3,h=CS-3,k=r*4+c;
        const isB=bad(r,c),isSel=sel===k;
        const g=ctx.createLinearGradient(x,y,x,y+h);
        if(isB){g.addColorStop(0,'#5a1424');g.addColorStop(1,'#3a0d18')}
        else if(fixed[r][c]){g.addColorStop(0,'#2e2358');g.addColorStop(1,'#221a44')}
        else{g.addColorStop(0,'#241b4a');g.addColorStop(1,'#1a1436')}
        rr(ctx,x,y,w,h,9);ctx.fillStyle=g;ctx.fill();
        ctx.lineWidth=isSel?2.8:1;ctx.strokeStyle=isSel?'#ffd54a':(isB?'rgba(255,107,107,.6)':'rgba(255,255,255,.10)');ctx.stroke();
        if(isSel){ctx.lineWidth=1.2;ctx.strokeStyle='rgba(255,213,79,.4)';rr(ctx,x-3,y-3,w+6,h+6,11);ctx.stroke()}
      }
      /* خطوط المربعات ٢×٢ */
      ctx.strokeStyle='rgba(255,213,79,.35)';ctx.lineWidth=2.4;
      ctx.beginPath();ctx.moveTo(GP+2*CS,GP+4);ctx.lineTo(GP+2*CS,GP+4*CS-4);ctx.stroke();
      ctx.beginPath();ctx.moveTo(GP+4,GP+2*CS);ctx.lineTo(GP+4*CS-4,GP+2*CS);ctx.stroke();
      /* الأرقام */
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='ltr';
      for(let r=0;r<4;r++)for(let c=0;c<4;c++){
        const v=cur[r][c];if(!v)continue;
        ctx.font='bold '+Math.round(CS*0.46)+'px system-ui,-apple-system,sans-serif';
        ctx.fillStyle=bad(r,c)?'#ff6b6b':(fixed[r][c]?'#ffd54f':'#ffffff');
        if(fixed[r][c]){ctx.save();ctx.shadowColor='rgba(255,213,79,.55)';ctx.shadowBlur=8}
        ctx.fillText(String(v),cx(c),cy(r)+1);
        if(fixed[r][c])ctx.restore();
      }
      ctx.textAlign='left';ctx.textBaseline='alphabetic';
    };
    const draw=()=>{const full=cur.every(r=>r.every(v=>v));const win=full&&cur.every((r,i)=>r.every((v,j)=>!bad(i,j)));
      el.innerHTML=`<div class="panel"><div class="muted">كل صف وعمود ومربع ٢×٢ لازم فيهم 1 و2 و3 و4 من غير تكرار</div>${win?'<div class="big good">برافو</div>':''}</div>
      <canvas id="skc" style="width:100%;max-width:340px;display:block;margin:0 auto;border-radius:18px"></canvas>
      <div class="row" style="margin-top:10px">${[1,2,3,4].map(x=>`<button class="btn sm" data-v="${x}" style="flex:1 1 0;min-width:0;padding:8px;font-size:16px">${x}</button>`).join('')}<button class="btn sm alt" data-v="0" style="flex:1 1 0;min-width:0;padding:8px;font-size:14px">مسح</button></div>
      <button class="btn alt" id="nw">لغز جديد</button>`;
      const cv=$('#skc',el);
      if(cv)cv.addEventListener('click',ev=>{
        const b=cv.getBoundingClientRect();
        const x=(ev.clientX-b.left)/b.width*W,y=(ev.clientY-b.top)/b.height*(GP*2+4*CS);
        const c=Math.floor((x-GP)/CS),r=Math.floor((y-GP)/CS);
        if(r<0||r>3||c<0||c>3)return;
        const k=r*4+c;if(fixed[r][c]){beep(240,.05);return}
        sel=k;beep(520,.03);draw();
      });
      $$('button[data-v]',el).forEach(b=>b.onclick=()=>{if(sel<0)return;cur[sel>>2][sel&3]=+b.dataset.v;beep(+b.dataset.v?640:380,.04);draw()});
      $('#nw',el).onclick=start;
      paint();
    };
    window.__sdk=()=>({cur,fixed,sol,bad,sel:()=>sel,
      cellPos:k=>{const cv=$('#skc',el);if(!cv)return null;const b=cv.getBoundingClientRect();
        return {x:b.left+cx(k&3)/W*b.width,y:b.top+cy(k>>2)/(GP*2+4*CS)*b.height}},
      canvas:()=>$('#skc',el)});
    draw()};
  start();
});

/* ===== ريفرسي (أوثيلو) ضد بوت ===== */
add('reversi','ريفرسي','⚫','ألعاب ذكاء','اقلب قطع الخصم · إنت الأسود',el=>{
  const ok=alive();const D=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
  const flips=(b,r,c,p)=>{if(b[r][c])return[];const out=[];for(const[dr,dc]of D){let i=r+dr,j=c+dc;const t=[];while(i>=0&&i<8&&j>=0&&j<8&&b[i][j]===-p){t.push([i,j]);i+=dr;j+=dc}if(t.length&&i>=0&&i<8&&j>=0&&j<8&&b[i][j]===p)out.push(...t)}return out};
  const moves=(b,p)=>{const m=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++){const f=flips(b,r,c,p);if(f.length)m.push({r,c,f})}return m};
  const W=[[100,-20,10,5,5,10,-20,100],[-20,-50,-2,-2,-2,-2,-50,-20],[10,-2,-1,-1,-1,-1,-2,10],[5,-2,-1,-1,-1,-1,-2,5],[5,-2,-1,-1,-1,-1,-2,5],[10,-2,-1,-1,-1,-1,-2,10],[-20,-50,-2,-2,-2,-2,-50,-20],[100,-20,10,5,5,10,-20,100]];
  const evalR=b=>{let v=0,mb=0;for(let r=0;r<8;r++)for(let c=0;c<8;c++)v+=-b[r][c]*W[r][c];mb=moves(b,-1).length-moves(b,1).length;return v+mb*4};
  const srch=(b,p,d,al,be)=>{const m=moves(b,p);if(d===0)return evalR(b);if(!m.length){const o=moves(b,-p);if(!o.length){let k=0;b.forEach(r=>r.forEach(v=>k+=v));return -k*1000}return srch(b,-p,d-1,al,be)}
    if(p===-1){let best=-1e9;for(const x of m){const nb=b.map(r=>[...r]);nb[x.r][x.c]=-1;x.f.forEach(([i,j])=>nb[i][j]=-1);best=Math.max(best,srch(nb,1,d-1,al,be));al=Math.max(al,best);if(al>=be)break}return best}
    else{let best=1e9;for(const x of m){const nb=b.map(r=>[...r]);nb[x.r][x.c]=1;x.f.forEach(([i,j])=>nb[i][j]=1);best=Math.min(best,srch(nb,-1,d-1,al,be));be=Math.min(be,best);if(al>=be)break}return best}};
  const start=async()=>{
    const b=Array.from({length:8},()=>Array(8).fill(0));b[3][3]=-1;b[4][4]=-1;b[3][4]=1;b[4][3]=1;
    let turn=1,busy=false,msg='دورك (الأسود)',anim=null,last=null,ended=false,over='',hist=[];
    const SZ=292,PAD=14,CELL=(SZ-PAD*2)/8;
    const lv0=store.get('rvlvl','hard');
    el.innerHTML=`<div id="rvcard" class="panel pop" style="display:none"></div>
      <div class="row"><button class="tab ${lv0==='easy'?'on':''}" id="lz">سهل</button><button class="tab ${lv0==='hard'?'on':''}" id="lh">صعب</button></div>
      <div class="panel row" style="justify-content:space-around;padding:6px 10px"><span>إنت (أسود) <b class="gold big" id="rsc1">2</b></span><span>البوت (أبيض) <b class="gold big" id="rsc2">2</b></span></div>
      <div class="panel" style="padding:6px 10px" id="rmsg">${msg}</div>
      <div style="display:flex;justify-content:center"><canvas id="rcv" width="${SZ}" height="${SZ}" style="width:100%;max-width:${SZ}px;height:auto;display:block;border-radius:18px;box-shadow:0 12px 30px #00000066;touch-action:none"></canvas></div>
      <div class="panel" style="padding:6px 10px">
        <div style="display:flex;justify-content:space-between;font-size:11px;opacity:.85"><span>إنت</span><span id="rvempty">فاضي 60</span><span>البوت</span></div>
        <div style="display:flex;height:9px;border-radius:6px;overflow:hidden;background:rgba(255,255,255,.10);margin-top:5px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.35)">
          <div id="rbf" style="width:50%;background:linear-gradient(180deg,#4d4d5c,#0d0d14)"></div>
          <div id="rbw" style="width:50%;background:linear-gradient(180deg,#ffffff,#c6c6d2)"></div>
          <div id="rbe" style="flex:1;background:repeating-linear-gradient(45deg,rgba(255,255,255,.06),rgba(255,255,255,.06) 3px,rgba(255,255,255,0) 3px,rgba(255,255,255,0) 7px)"></div>
        </div>
      </div>
      <div class="row" style="margin-top:8px"><button class="btn alt" id="un" style="flex:1 1 0;white-space:nowrap">تراجع</button><button class="btn alt" id="nw" style="flex:1 1 0;white-space:nowrap">لعبة جديدة</button></div>`;
    const cv=$('#rcv'),c2=cv.getContext('2d');
    const rrect=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
    const cx=c=>PAD+c*CELL+CELL/2, cy=r=>PAD+r*CELL+CELL/2;
    let sd=97531;const rnd=()=>((sd=(sd*1103515245+12345)&0x7fffffff)/0x7fffffff);
    const bg=document.createElement('canvas');bg.width=SZ;bg.height=SZ;const bx=bg.getContext('2d');
    (function(){const w=SZ,h=SZ;
      const g=bx.createLinearGradient(0,0,w,h);g.addColorStop(0,'#7a5432');g.addColorStop(.45,'#4b3220');g.addColorStop(1,'#281a0e');
      bx.fillStyle=g;rrect(bx,0,0,w,h,18);bx.fill();
      bx.save();rrect(bx,0,0,w,h,18);bx.clip();
      for(let i=0;i<110;i++){const y=rnd()*h;bx.strokeStyle='rgba(0,0,0,'+(0.04+rnd()*0.06).toFixed(3)+')';bx.lineWidth=0.6+rnd()*1.4;
        bx.beginPath();bx.moveTo(0,y);bx.bezierCurveTo(w*0.3,y+rnd()*7-3.5,w*0.7,y+rnd()*7-3.5,w,y+rnd()*5-2.5);bx.stroke()}
      bx.restore();
      bx.strokeStyle='rgba(255,220,170,.18)';bx.lineWidth=1.2;rrect(bx,1,1,w-2,h-2,17);bx.stroke();
      const F=PAD-4;
      const felt=bx.createRadialGradient(w*0.42,h*0.34,w*0.05,w*0.5,h*0.5,w*0.8);
      felt.addColorStop(0,'#35a163');felt.addColorStop(.5,'#1d6d3e');felt.addColorStop(1,'#0b3a20');
      bx.fillStyle=felt;rrect(bx,F,F,w-F*2,h-F*2,12);bx.fill();
      bx.save();rrect(bx,F,F,w-F*2,h-F*2,12);bx.clip();
      const vg=bx.createRadialGradient(w/2,h/2,w*0.22,w/2,h/2,w*0.62);
      vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.30)');bx.fillStyle=vg;bx.fillRect(0,0,w,h);
      for(let i=0;i<=8;i++){const p=PAD+i*CELL;
        bx.strokeStyle='rgba(0,0,0,.28)';bx.lineWidth=1;bx.beginPath();bx.moveTo(p,PAD);bx.lineTo(p,h-PAD);bx.stroke();bx.beginPath();bx.moveTo(PAD,p);bx.lineTo(w-PAD,p);bx.stroke();
        bx.strokeStyle='rgba(255,255,255,.07)';bx.beginPath();bx.moveTo(p+1,PAD);bx.lineTo(p+1,h-PAD);bx.stroke();bx.beginPath();bx.moveTo(PAD,p+1);bx.lineTo(w-PAD,p+1);bx.stroke()}
      [[2.5,2.5],[5.5,2.5],[2.5,5.5],[5.5,5.5]].forEach(s=>{const X=PAD+s[0]*CELL,Y=PAD+s[1]*CELL;
        bx.fillStyle='rgba(0,0,0,.32)';bx.beginPath();bx.arc(X,Y,3,0,7);bx.fill();
        bx.fillStyle='rgba(255,255,255,.10)';bx.beginPath();bx.arc(X-0.8,Y-0.8,1.6,0,7);bx.fill()});
      bx.restore();
      bx.strokeStyle='rgba(0,0,0,.35)';bx.lineWidth=2;rrect(bx,F,F,w-F*2,h-F*2,12);bx.stroke()})();
    const cnt=()=>{let k=[0,0];b.forEach(r=>r.forEach(v=>{if(v===1)k[0]++;else if(v===-1)k[1]++}));return k};
    const disc=(x,y,rad,col,sx)=>{if(!col)return;c2.save();c2.translate(x,y);c2.scale(Math.max(sx,0.02),1);
      c2.fillStyle='rgba(0,0,0,.35)';c2.beginPath();c2.ellipse(1.5,3,rad,rad,0,0,7);c2.fill();
      const g2=c2.createRadialGradient(-rad*0.35,-rad*0.4,rad*0.12,0,0,rad);
      if(col===1){g2.addColorStop(0,'#63636f');g2.addColorStop(.55,'#25252d');g2.addColorStop(1,'#08080e')}
      else{g2.addColorStop(0,'#ffffff');g2.addColorStop(.6,'#eef0f6');g2.addColorStop(1,'#bcbcca')}
      c2.fillStyle=g2;c2.beginPath();c2.arc(0,0,rad,0,7);c2.fill();
      c2.strokeStyle=col===1?'rgba(0,0,0,.65)':'rgba(140,140,158,.8)';c2.lineWidth=1.5;c2.stroke();
      c2.fillStyle='rgba(255,255,255,'+(col===1?'.22':'.6')+')';c2.beginPath();c2.ellipse(-rad*0.28,-rad*0.34,rad*0.34,rad*0.2,-0.5,0,7);c2.fill();
      c2.fillStyle='rgba(255,255,255,'+(col===1?'.13':'.4')+')';c2.beginPath();c2.arc(rad*0.3,rad*0.34,rad*0.12,0,7);c2.fill();
      c2.restore()};
    const paint=()=>{
      c2.clearRect(0,0,SZ,SZ);c2.drawImage(bg,0,0);
      const mv=turn===1&&!ended?moves(b,1):[];
      mv.forEach(m=>{c2.fillStyle='rgba(255,213,74,.32)';c2.beginPath();c2.arc(cx(m.c),cy(m.r),CELL*0.17,0,7);c2.fill();
        c2.strokeStyle='rgba(255,213,74,.6)';c2.lineWidth=1.5;c2.stroke()});
      for(let r=0;r<8;r++)for(let c=0;c<8;c++){
        let col=b[r][c],sx=1;
        if(anim){const a=anim.cells.find(x=>x.r===r&&x.c===c);if(a){const p=Math.max(0,Math.min(1,(anim.f-a.delay)/6));
          if(a.from===0){col=a.to;sx=0.55+0.45*p}else{sx=Math.abs(Math.cos(Math.PI*p));col=p<0.5?a.from:a.to}}}
        if(col)disc(cx(c),cy(r),CELL*0.40,col,sx);
      }
      if(last&&!anim){c2.strokeStyle='rgba(255,213,74,.9)';c2.lineWidth=2.5;c2.beginPath();c2.arc(cx(last.c),cy(last.r),CELL*0.45,0,7);c2.stroke()}
    };
    const syncHud=()=>{const k=cnt();const a=$('#rsc1'),c=$('#rsc2');
      if(a)a.textContent=k[0];if(c)c.textContent=k[1];
      const m=$('#rmsg');if(m)m.innerHTML=msg;
      const bf=$('#rbf'),bw=$('#rbw');if(bf)bf.style.width=(k[0]/64*100)+'%';if(bw)bw.style.width=(k[1]/64*100)+'%';
      const em=$('#rvempty');if(em)em.textContent='فاضي '+(64-k[0]-k[1]);
      const ub=$('#un');if(ub){ub.disabled=!hist.length;ub.style.opacity=hist.length?'1':'.45'}};
    const render=()=>{syncHud();paint()};
    const flipAnim=(cells)=>new Promise(res=>{if(!cells.length)return res();anim={cells:cells.map((x,i)=>({...x,delay:i*0.7})),f:0};
      const total=6+cells.length*0.7;let f=0;
      const st=()=>{f++;anim.f=Math.min(f,total);paint();if(f<total)later(16,st);else{anim=null;paint();res()}};st()});
    const finish=()=>{const a=moves(b,1).length,c=moves(b,-1).length;return !a&&!c};
    const wins=()=>{const v=+store.get('rvw',0);return isNaN(v)?0:v};
    const endCard=(txt)=>{const k=cnt();const c=$('#rvcard');if(!c)return;c.style.display='block';
      c.innerHTML=`<div id="rvcardin" style="padding:14px 12px;text-align:center">
        <div style="font-size:22px;font-weight:800;margin-bottom:6px">${txt}</div>
        <div style="font-size:13px;opacity:.92">إنت <b class="gold">${k[0]}</b></div>
        <div style="font-size:13px;opacity:.92">البوت <b class="gold">${k[1]}</b></div>
        <div style="font-size:12px;opacity:.7;margin-top:5px">فوزك ${wins()}</div>
        <button class="btn alt" id="nw2" style="margin-top:10px;flex:1 1 0;white-space:nowrap">من الأول</button>
      </div>`;
      const nb=$('#nw2');if(nb)nb.onclick=()=>openGame('reversi');
      try{c.scrollIntoView({block:'start'})}catch(e){}};
    const settle=()=>{const k=cnt();
      if(k[0]>k[1]){over='كسبت';const n=wins()+1;store.set('rvw',n)}
      else if(k[0]<k[1])over='البوت كسب';else over='تعادل';
      ended=true;msg='خلصت اللعبة';render();endCard(over);beep(660,.12)};
    const bot=async()=>{while(ok()){
        if(finish()){settle();return}
        const m=moves(b,-1);if(!m.length){msg='البوت معندوش حركة، دورك';turn=1;render();return}
        msg='البوت بيفكر ...';turn=-1;render();await sleep(700);if(!ok())return;
        const easy=store.get('rvlvl','hard')==='easy';
        const best=(easy&&Math.random()<.35)?m[Math.floor(Math.random()*m.length)]:m.map(x=>{const nb=b.map(r=>[...r]);nb[x.r][x.c]=-1;x.f.forEach(([i,j])=>nb[i][j]=-1);return{x,s:srch(nb,1,easy?1:3,-1e9,1e9)+Math.random()*(easy?20:1)}}).sort((a,c)=>c.s-a.s)[0].x;
        b[best.r][best.c]=-1;best.f.forEach(([i,j])=>b[i][j]=-1);last={r:best.r,c:best.c};beep(350,.06);
        await flipAnim([{r:best.r,c:best.c,from:0,to:-1},...best.f.map(([i,j])=>({r:i,c:j,from:1,to:-1}))]);
        if(!ok())return;
        if(finish()){settle();return}
        if(moves(b,1).length){turn=1;msg='دورك (الأسود)';render();return}
        msg='معندكش حركة، البوت يلعب تاني';render();await sleep(800)}};
    const snap=()=>hist.push({b:b.map(r=>[...r]),last:last?{...last}:null});
    const click=async(r,c)=>{if(busy||turn!==1||ended)return;const f=flips(b,r,c,1);if(!f.length)return;busy=true;
      snap();b[r][c]=1;f.forEach(([i,j])=>b[i][j]=1);last={r,c};beep(500,.06);
      await flipAnim([{r,c,from:0,to:1},...f.map(([i,j])=>({r:i,c:j,from:-1,to:1}))]);
      if(!ok()){busy=false;return}
      render();turn=-1;await bot();busy=false};
    const undo=()=>{if(!hist.length||busy||anim)return;const s=hist.pop();
      for(let i=0;i<8;i++)for(let j=0;j<8;j++)b[i][j]=s.b[i][j];
      last=s.last;ended=false;over='';turn=1;msg='دورك (الأسود)';
      const c=$('#rvcard');if(c){c.style.display='none';c.innerHTML=''}
      render()};
    cv.addEventListener('click',e=>{const q=cv.getBoundingClientRect();const x=(e.clientX-q.left)*(SZ/q.width),y=(e.clientY-q.top)*(SZ/q.height);
      const c=Math.floor((x-PAD)/CELL),r=Math.floor((y-PAD)/CELL);if(r>=0&&r<8&&c>=0&&c<8)click(r,c)});
    $('#lz').onclick=()=>{store.set('rvlvl','easy');openGame('reversi')};
    $('#lh').onclick=()=>{store.set('rvlvl','hard');openGame('reversi')};
    $('#nw').onclick=()=>openGame('reversi');
    $('#un').onclick=()=>undo();
    window.__rv=()=>({b:()=>b,turn:()=>turn,click,moves:()=>moves(b,1),cnt,busy:()=>busy,anim:()=>!!anim,ended:()=>ended,
      over:()=>over,set:x=>{x.forEach((row,r)=>row.forEach((v,c)=>b[r][c]=v));paint()},hist:()=>hist.length,undo,
      last:()=>last,card:()=>!!$('#rvcardin'),level:()=>store.get('rvlvl','hard'),msg:()=>msg});
    render();
  };
  start();
});
