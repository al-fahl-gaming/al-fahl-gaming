/* ===== المتاهة ===== */
add('maze','المتاهة','🌀','ألعاب ذكاء','وصّل للخروج وكل مستوى أكبر',el=>{
  const SZ=300;
  const STYLE=`<style>
#mzroot{max-width:320px;margin:0 auto}
#mzroot *{box-sizing:border-box}
#mzroot .hud{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));text-align:center;font-size:12.5px;padding:8px 6px;border-radius:16px;background:#ffffff0d;border:1px solid #ffffff14;margin-bottom:6px;color:#cfc6ff}
#mzroot .hud b{display:block;font-size:18px;color:#ffd54a;font-weight:800;line-height:1.35}
#mzroot canvas{display:block;width:100%;max-width:288px;height:auto;margin:0 auto;border-radius:14px;background:#0d0620;box-shadow:0 8px 20px #0007;touch-action:none}
#mzroot .pad{display:grid;grid-template-columns:repeat(3,56px);grid-template-rows:repeat(3,38px);gap:6px;justify-content:center;direction:ltr;margin-top:8px}
#mzroot .pad button{border:0;border-radius:13px;background:#2c2058;color:#ffd54a;font-size:18px;font-weight:800;font-family:inherit;cursor:pointer;box-shadow:0 4px 0 #0006;touch-action:none;user-select:none;line-height:1}
#mzroot .pad button:active{transform:translateY(3px);box-shadow:0 1px 0 #0006}
#mzroot .pad .sp{background:transparent;box-shadow:none}
#mzroot .row2{display:flex;gap:8px;margin-top:8px}
#mzroot .row2 button{flex:1 1 0;min-width:0;white-space:nowrap;font-size:13px;margin:0;height:40px;padding:0 6px;line-height:1.1}
#mzroot .tip{text-align:center;font-size:11.5px;opacity:.65;margin-top:6px}
#mzroot .stars{font-size:28px;letter-spacing:6px;line-height:1.15}
#mzroot .stars i{font-style:normal;color:#ffffff22}
#mzroot .stars i.on{color:#ffd54a;text-shadow:0 0 10px #ffd54a66}
</style>`;
  let lvl=Math.max(1,Math.min(30,store.get('mzlvl',1)||1));
  const start=()=>{
    const ok=alive();
    const n=Math.min(6+lvl*2,18), cell=SZ/n;
    const DX=[0,1,0,-1],DY=[-1,0,1,0];
    el.innerHTML=STYLE+`<div id="mzroot">
      <div class="hud"><div>مستوى<b id="mzl">${lvl}</b></div><div>خطوات<b id="mzs">0</b></div><div>أقصر طريق<b id="mzp">—</b></div></div>
      <canvas id="mzcv" width="${SZ}" height="${SZ}"></canvas>
      <div class="pad" id="mzpad"><span class="sp"></span><button data-d="0">▲</button><span class="sp"></span><button data-d="3">◀</button><span class="sp"></span><button data-d="1">▶</button><span class="sp"></span><button data-d="2">▼</button><span class="sp"></span></div>
      <div class="row2" id="mzrow"><button class="btn alt sm" id="mzh">تلميح</button><button class="btn alt sm" id="mzu">تراجع</button></div>
    </div>`;
    const cv=$('#mzcv',el),g=cv.getContext('2d');
    // ---- maze generation (perfect maze, DFS carve) ----
    const w=Array.from({length:n},()=>Array.from({length:n},()=>[1,1,1,1]));
    const seen=Array.from({length:n},()=>Array(n).fill(0));
    const st=[[0,0]];seen[0][0]=1;
    while(st.length){
      const cur=st[st.length-1],x=cur[0],y=cur[1];
      const nb=[0,1,2,3].filter(d=>{const a=x+DX[d],b=y+DY[d];return a>=0&&b>=0&&a<n&&b<n&&!seen[b][a]});
      if(!nb.length){st.pop();continue}
      const d=nb[Math.floor(Math.random()*nb.length)],a=x+DX[d],b=y+DY[d];
      w[y][x][d]=0;w[b][a][(d+2)%4]=0;seen[b][a]=1;st.push([a,b]);
    }
    const bfs=(sx,sy)=>{
      const prev=Array.from({length:n},()=>Array(n).fill(null));
      const dq=[[sx,sy]];prev[sy][sx]=[-1,-1];
      while(dq.length){
        const c=dq.shift(),x=c[0],y=c[1];
        if(x===n-1&&y===n-1)break;
        for(let d=0;d<4;d++){
          if(w[y][x][d])continue;
          const a=x+DX[d],b=y+DY[d];
          if(a<0||b<0||a>=n||b>=n||prev[b][a])continue;
          prev[b][a]=[x,y];dq.push([a,b]);
        }
      }
      const path=[];let c=[n-1,n-1];
      while(c&&c[0]>=0){path.push(c);c=prev[c[1]][c[0]]}
      return path.reverse();
    };
    let px=0,py=0,steps=0,done=false,hint=null,hintStop=null,trail=[[0,0]];
    let shareLine='';
    const par=bfs(0,0).length-1;
    $('#mzp',el).textContent=par;
    const rr=(x,y,ww,hh,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+ww,y,x+ww,y+hh,r);g.arcTo(x+ww,y+hh,x,y+hh,r);g.arcTo(x,y+hh,x,y,r);g.arcTo(x,y,x+ww,y,r);g.closePath()};
    const draw=()=>{
      g.fillStyle='#0d0620';g.fillRect(0,0,SZ,SZ);
      for(let y=0;y<n;y++)for(let x=0;x<n;x++)if((x+y)%2===0){g.fillStyle='#ffffff07';g.fillRect(x*cell,y*cell,cell,cell)}
      trail.forEach((c,i)=>{if(i===trail.length-1)return;g.fillStyle='rgba(130,120,230,.40)';g.beginPath();g.arc(c[0]*cell+cell/2,c[1]*cell+cell/2,Math.max(1.4,cell*.09),0,7);g.fill()});
      if(hint&&hint.length){
        g.strokeStyle='rgba(79,195,247,.8)';g.lineWidth=Math.max(2,cell*.15);g.lineCap='round';g.lineJoin='round';g.setLineDash([cell*.32,cell*.28]);
        g.beginPath();hint.forEach((c,i)=>{const X=c[0]*cell+cell/2,Y=c[1]*cell+cell/2;i?g.lineTo(X,Y):g.moveTo(X,Y)});g.stroke();g.setLineDash([]);
      }
      g.shadowColor='#43a047';g.shadowBlur=Math.max(6,cell*.4);
      g.fillStyle='#43a047';rr((n-1)*cell+cell*.2,(n-1)*cell+cell*.2,cell*.6,cell*.6,cell*.14);g.fill();
      g.shadowBlur=0;
      g.strokeStyle='#7c5cf0';g.lineWidth=Math.max(2,cell*.17);g.lineCap='round';
      g.shadowColor='#7c4dff';g.shadowBlur=Math.max(3,cell*.18);
      g.beginPath();
      for(let y=0;y<n;y++)for(let x=0;x<n;x++){
        const c=w[y][x],X=x*cell,Y=y*cell;
        if(c[0]){g.moveTo(X,Y);g.lineTo(X+cell,Y)}
        if(c[1]){g.moveTo(X+cell,Y);g.lineTo(X+cell,Y+cell)}
        if(c[2]){g.moveTo(X,Y+cell);g.lineTo(X+cell,Y+cell)}
        if(c[3]){g.moveTo(X,Y);g.lineTo(X,Y+cell)}
      }
      g.stroke();g.shadowBlur=0;
      const cx=px*cell+cell/2,cy=py*cell+cell/2,r=Math.max(3,cell*.29);
      g.shadowColor='#ff9100';g.shadowBlur=Math.max(8,cell*.5);
      g.fillStyle='#ff9100';g.beginPath();g.arc(cx,cy,r,0,7);g.fill();
      g.shadowBlur=0;
      g.fillStyle='#ffd9a8';g.beginPath();g.arc(cx-r*.32,cy-r*.32,r*.34,0,7);g.fill();
    };
    const stopHint=()=>{if(hintStop){hintStop();hintStop=null}hint=null};
    const plLvl=n=>n===0?'ولا مستوى':n===1?'مستوى واحد':n===2?'مستويين':(n<=10?n+' مستويات':n+' مستوى');
    const plStep=n=>n===0?'ولا خطوة':n===1?'خطوة واحدة':n===2?'خطوتين':(n<=10?n+' خطوات':n+' خطوة');
    const plStar=n=>n===0?'ولا نجمة':n===1?'نجمة واحدة':n===2?'نجمتين':(n<=10?n+' نجوم':n+' نجمة');
    const winNow=()=>{
      if(done)return;done=true;stopHint();
      const stars=steps<=par?3:steps<=par+Math.max(2,Math.ceil(par*.2))?2:1;
      const prev=store.get('mzb_'+lvl,0)||0;
      const rec=!prev||steps<prev;
      if(rec)store.set('mzb_'+lvl,steps);
      const prevBest=store.get('mzmax',1)||1;
      store.set('mzmax',Math.max(prevBest,lvl));
      const best=Math.max(prevBest,lvl);
      beep(900,.2);buzz&&buzz(60);
      const pad=$('#mzpad',el),rw=$('#mzrow',el);
      if(pad)pad.style.display='none';
      if(rw)rw.style.display='none';
      const title=rec?'أسرع طريق ليك!':'خلصت المستوى';
      const l1='مشيت '+plStep(steps);
      const l2='أقصر طريق: '+plStep(par)+(steps>par?' · زيادة '+plStep(steps-par):'');
      const l3='أحسن مستوى وصلته: '+plLvl(best);
      shareLine='المتاهة · '+title+' · '+l1+' · '+l2+' · '+plStar(stars);
      const root=$('#mzroot',el);
      if(root)root.insertAdjacentHTML('afterbegin',`<div class="panel" id="mzCard" style="text-align:center;margin:0 0 8px;padding:12px 10px">
        <div class="stars">${[0,1,2].map(i=>`<i class="${i<stars?'on':''}">★</i>`).join('')}</div>
        <div class="big good" id="mzCt" style="font-size:17px;margin-top:4px">${title}</div>
        <div class="muted" id="mzCl" style="font-size:12.5px;margin-top:4px;line-height:1.75">${l1}<br>${l2}<br>${l3}</div>
        <div style="display:flex;gap:8px;margin-top:10px">
          <button class="btn" id="mzNext" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">${lvl>=30?'العب تاني':'المستوى اللي جاي'}</button>
          <button class="btn alt" id="mzSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button>
        </div>
      </div>`);
      const nx=$('#mzNext',el);
      if(nx)nx.onclick=()=>{lvl=Math.min(30,lvl+1);store.set('mzlvl',lvl);start()};
      const sh=$('#mzSh',el);
      if(sh)sh.onclick=()=>{try{shareResult('maze',shareLine)}catch(_){}};
    };
    const mv=d=>{
      if(done||w[py][px][d])return;
      px+=DX[d];py+=DY[d];steps++;trail.push([px,py]);
      stopHint();
      beep(420,.02);
      const s=$('#mzs',el);if(s)s.textContent=steps;
      draw();
      if(px===n-1&&py===n-1)winNow();
    };
    const undo=()=>{
      if(done||trail.length<2)return false;
      trail.pop();
      const last=trail[trail.length-1];
      px=last[0];py=last[1];steps=Math.max(0,steps-1);
      stopHint();
      beep(320,.03);
      const s=$('#mzs',el);if(s)s.textContent=steps;
      draw();return true;
    };
    el.querySelectorAll('button[data-d]').forEach(b=>listen(b,'click',()=>mv(+b.dataset.d)));
    listen(document,'keydown',e=>{const m={ArrowUp:0,ArrowRight:1,ArrowDown:2,ArrowLeft:3}[e.key];if(m!==undefined){e.preventDefault();mv(m)}});
    let tx=0,ty=0;
    listen(cv,'touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
    listen(cv,'touchend',e=>{const t=e.changedTouches[0],dx=t.clientX-tx,dy=t.clientY-ty;if(Math.max(Math.abs(dx),Math.abs(dy))<18)return;mv(Math.abs(dx)>Math.abs(dy)?(dx>0?1:3):(dy>0?2:0))});
    const hb=$('#mzh',el);if(hb)hb.onclick=()=>{stopHint();hint=bfs(px,py);draw();hintStop=later(2200,()=>{hint=null;hintStop=null;if(!done)draw()})};
    const ub=$('#mzu',el);if(ub)ub.onclick=()=>undo();
    window.__mz=()=>({
      n,lvl,w,mv,done:()=>done,par:()=>par,
      solve:()=>bfs(px,py),path:()=>trail.map(c=>c.slice()),
      hintLen:()=>bfs(px,py).length-1,
      trail:()=>trail.length,px:()=>px,py:()=>py,steps:()=>steps,
      undo,hint:()=>{hint=bfs(px,py);draw();return hint.length},
      hintOn:()=>!!hint,stopHint,
      best:()=>store.get('mzb_'+lvl,0)||0,
      stars:()=>{const s=steps<=par?3:steps<=par+Math.max(2,Math.ceil(par*.2))?2:1;return s},
      won:()=>!!$('#mzCard',el),
      card:()=>{const c=$('#mzCard',el);return c?c.innerText:''},
      cardFirst:()=>{const c=$('#mzCard',el);return !!(c&&c.parentElement&&c.parentElement.firstElementChild===c)},
      share:()=>shareLine,
      bestLvl:()=>store.get('mzmax',1)||1,
      canvas:()=>{const c=$('#mzcv',el);if(!c)return null;const d=c.getContext('2d').getImageData(0,0,SZ,SZ).data;const s=new Set();for(let i=0;i<d.length;i+=4*29)s.add(d[i]+','+d[i+1]+','+d[i+2]);return {w:c.width,h:c.height,colors:s.size}},
      padDirs:()=>[...el.querySelectorAll('button[data-d]')].map(b=>+b.dataset.d),
      hud:()=>({lvl:$('#mzl',el)?$('#mzl',el).textContent:null,steps:$('#mzs',el)?$('#mzs',el).textContent:null,par:$('#mzp',el)?$('#mzp',el).textContent:null})
    });
    draw();
  };
  start();
});
