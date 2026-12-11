/* ===== تطابق ٣ (Match-3) ===== */
add('match3','تطابق ٣','🍬','ألعاب ذكاء','بدّل جوهرتين جنب بعض عشان تعمل صف ٣ أو أكتر',el=>{
  const W=320,H=322,N=7,CS=42,BX=(W-N*CS)/2,BY=10,TC=6;
  const plPts=n=>n===0?'ولا نقطة':n===1?'نقطة واحدة':n===2?'نقطتين':n<=10?n+' نقاط':n+' نقطة';
  const plMove=n=>n===0?'ولا حركة':n===1?'حركة واحدة':n===2?'حركتين':n<=10?n+' حركات':n+' حركة';
  const plCombo=n=>n<=0?'ولا واحدة':'×'+n;
  const start=()=>{el.innerHTML=`<div class="panel row" style="justify-content:space-around"><span>نقاط <b class="gold big" id="ms">0</b></span><span>حركات <b class="gold big" id="mm">20</b></span><span>أحسن <b class="gold big" id="mb2">${store.get('m3best',0)}</b></span></div><canvas id="cv" width="${W}" height="${H}" style="width:100%;max-width:320px;display:block;margin:0 auto;background:#0d1024;border-radius:16px;touch-action:none;box-shadow:0 8px 22px #00000066"></canvas><p class="muted" style="text-align:center" id="mx">دوس على جوهرة وبعدين على اللي جنبها عشان تبدّلهم. لازم تعمل صف ٣ على الأقل — ولو مش شايف حركة دوس «تلميح».</p><div class="row" style="justify-content:center;gap:8px;margin-top:2px"><button class="btn sm alt" id="mh">تلميح</button></div>`;
    const cv=$('#cv'),g=cv.getContext('2d');
    let grid=[],sel=null,score=0,left=20,busy=false,t=0,parts=[],ghosts=[],pops=[],shake=0,combo=0,bestCombo=0,cardInfo=null,done=false,wait=0,hint=null,hintT=0,dcheck=0;
    const COL=[['#ff5252','#b71c1c'],['#42a5f5','#0d47a1'],['#66bb6a','#1b5e20'],['#ffd54a','#f9a825'],['#ab47bc','#4a148c'],['#26c6da','#006064']];
    const rnd=()=>Math.floor(Math.random()*TC);
    const idx=(r,c)=>r>=0&&r<N&&c>=0&&c<N;
    const findM=()=>{const s=new Set();
      for(let r=0;r<N;r++){let c=0;while(c<N){const ty=grid[r][c].t;let k=c;while(k<N&&grid[r][k].t===ty)k++;if(ty!=null&&k-c>=3)for(let i=c;i<k;i++)s.add(r*N+i);c=k}}
      for(let c=0;c<N;c++){let r=0;while(r<N){const ty=grid[r][c].t;let k=r;while(k<N&&grid[k][c].t===ty)k++;if(ty!=null&&k-r>=3)for(let i=r;i<k;i++)s.add(i*N+c);r=k}}
      return s};
    const init=()=>{grid=[];for(let r=0;r<N;r++){grid.push([]);for(let c=0;c<N;c++){let ty,gd=0;do{ty=rnd();gd++}while(gd<40&&((c>=2&&grid[r][c-1].t===ty&&grid[r][c-2].t===ty)||(r>=2&&grid[r-1][c].t===ty&&grid[r-2][c].t===ty)));grid[r].push({t:ty,off:0})}}};
    const hasMove=()=>{for(let r=0;r<N;r++)for(let c=0;c<N;c++)for(const[dr,dc]of[[0,1],[1,0]]){const r2=r+dr,c2=c+dc;if(!idx(r2,c2))continue;const a=grid[r][c].t,b2=grid[r2][c2].t;grid[r][c].t=b2;grid[r2][c2].t=a;const ok=findM().size>0;grid[r][c].t=a;grid[r2][c2].t=b2;if(ok)return true}return false};
    const reshuffle=()=>{let gd=0;do{init()}while((findM().size>0||!hasMove())&&gd++<40)};
    const drop=()=>{for(let c=0;c<N;c++){let w=N-1;
      for(let r=N-1;r>=0;r--){if(grid[r][c].t!=null){if(w!==r){grid[w][c].t=grid[r][c].t;grid[w][c].off=grid[r][c].off-(w-r)*CS;grid[r][c].t=null}w--}}
      for(let r=w;r>=0;r--){grid[r][c].t=rnd();grid[r][c].off=-((w-r+1)*CS)}}};
    const burst=(r,c,ty)=>{const cx=BX+c*CS+CS/2,cy=BY+r*CS+CS/2;for(let i=0;i<10;i++){const a=Math.random()*6.283,v=.7+Math.random()*2.8;parts.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:24,c:COL[ty][0]})}};
    const upd=()=>{$('#ms').textContent=score;$('#mm').textContent=Math.max(0,left)};
    const showCard=rec=>{
      const o=$('#m3Card',el);if(o)o.remove();
      const t=rec?'رقم قياسي جديد!':'خلصت الحركات';
      const tcol=rec?'#69f0ae':'#ffd54a';
      const used=20-Math.max(0,left);
      const l1='جمعت '+plPts(score)+' في '+plMove(used);
      const l2='أطول كومبو: '+plCombo(bestCombo);
      const l3='أحسن نتيجة عندك: '+plPts(store.get('m3best',0));
      cardInfo={t:t,l1:l1,l2:l2,l3:l3,s:l1+' · '+l2+' · '+l3};
      const d=document.createElement('div');
      d.id='m3Card';d.className='panel';
      d.style.cssText='margin:0 0 8px;text-align:center;padding:12px 8px';
      d.innerHTML='<div style="font-size:20px;font-weight:800;color:'+tcol+'">'+t+'</div>'
        +'<div style="font-size:15px;margin-top:6px">'+l1+'</div>'
        +'<div style="font-size:13.5px;margin-top:3px">'+l2+'</div>'
        +'<div style="font-size:12.5px;color:#bda9ff;margin-top:3px">'+l3+'</div>'
        +'<div style="display:flex;gap:8px;margin-top:12px">'
        +'<button class="btn" id="m3A" style="flex:1 1 0;white-space:nowrap;font-size:15px;padding:11px">العب تاني</button>'
        +'<button class="btn alt" id="m3Sh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:11px">شارك نتيجتك</button>'
        +'</div>';
      el.insertBefore(d,el.firstChild);
      const a=$('#m3A',el);if(a)a.onclick=start;
      const sh=$('#m3Sh',el);if(sh)sh.onclick=()=>shareResult('match3','تطابق ٣ · '+cardInfo.s);
    };
    const endGame=()=>{done=true;const prev=store.get('m3best',0);const rec=score>prev;const best=Math.max(score,prev);store.set('m3best',best);$('#mb2').textContent=best;
      showCard(rec);beep(800,.25)};
    const step=()=>{if(wait>0){wait--;return}
      const m=findM();if(!m.size){busy=false;combo=0;if(left<=0)endGame();return}
      combo++;if(combo>bestCombo)bestCombo=combo;const gain=m.size*10*combo;score+=gain;
      m.forEach(i=>{const r=Math.floor(i/N),c=i%N;ghosts.push({r,c,t:grid[r][c].t,l:16});burst(r,c,grid[r][c].t);grid[r][c].t=null});
      pops.push({x:W/2,y:BY+N*CS/2,txt:(combo>1?'×'+combo+' ':'')+'+'+gain,l:44});
      drop();upd();beep(520+combo*90,.05);shake=Math.min(7,3+combo);wait=13};
    const findMove=()=>{for(let r=0;r<N;r++)for(let c=0;c<N;c++)for(const[dr,dc]of[[0,1],[1,0]]){const r2=r+dr,c2=c+dc;if(!idx(r2,c2))continue;const a=grid[r][c].t,b2=grid[r2][c2].t;grid[r][c].t=b2;grid[r2][c2].t=a;const ok=findM().size>0;grid[r][c].t=a;grid[r2][c2].t=b2;if(ok)return[r,c,r2,c2]}return null};
    const hintNow=()=>{if(done||busy||left<=0)return null;const mv=findMove();if(!mv){reshuffle();upd();pops.push({x:W/2,y:BY+N*CS/2,txt:'مفيش حركة — خلطنا',l:60});beep(300,.06);return 'reshuffle'}hint=mv;hintT=170;beep(760,.05);return mv};
    const trySwap=(a,b)=>{if(busy||done||left<=0)return;hint=null;const[r1,c1]=a,[r2,c2]=b;const tmp=grid[r1][c1].t;grid[r1][c1].t=grid[r2][c2].t;grid[r2][c2].t=tmp;
      if(findM().size){left--;upd();busy=true;wait=5;sel=null;beep(620,.04)}else{const t2=grid[r1][c1].t;grid[r1][c1].t=grid[r2][c2].t;grid[r2][c2].t=t2;shake=5;sel=null;beep(180,.05)}};
    const gem=(ty,cx,cy,s,al)=>{const[c1,c2]=COL[ty];g.save();g.globalAlpha=al;g.translate(cx,cy);
      const gr=g.createRadialGradient(-s*.3,-s*.35,s*.1,0,0,s);gr.addColorStop(0,'#ffffff');gr.addColorStop(.26,c1);gr.addColorStop(1,c2);
      g.fillStyle=gr;g.strokeStyle='rgba(0,0,0,.38)';g.lineWidth=1.4;g.beginPath();
      if(ty===0){g.arc(0,0,s,0,6.283)}
      else if(ty===1){const q=s*.86;if(g.roundRect)g.roundRect(-q,-q,q*2,q*2,8);else g.rect(-q,-q,q*2,q*2)}
      else if(ty===2){g.moveTo(0,-s);g.lineTo(s,0);g.lineTo(0,s);g.lineTo(-s,0);g.closePath()}
      else if(ty===3){for(let i=0;i<6;i++){const a=Math.PI/3*i-Math.PI/2,x=Math.cos(a)*s,y=Math.sin(a)*s;i?g.lineTo(x,y):g.moveTo(x,y)}g.closePath()}
      else if(ty===4){for(let i=0;i<10;i++){const a=Math.PI/5*i-Math.PI/2,rr=i%2?s*.46:s;const x=Math.cos(a)*rr,y=Math.sin(a)*rr;i?g.lineTo(x,y):g.moveTo(x,y)}g.closePath()}
      else {g.ellipse(0,0,s*.8,s,0,0,6.283)}
      g.fill();g.stroke();
      g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.ellipse(-s*.3,-s*.38,s*.26,s*.16,-.6,0,6.283);g.fill();
      g.restore()};
    const cellAt=(x,y)=>{const c=Math.floor((x-BX)/CS),r=Math.floor((y-BY)/CS);return idx(r,c)?[r,c]:null};
    listen(cv,'pointerdown',e=>{if(busy||done||left<=0)return;e.preventDefault();const rc=cv.getBoundingClientRect();const p=cellAt((e.clientX-rc.left)*W/rc.width,(e.clientY-rc.top)*H/rc.height);if(!p)return;
      if(sel&&((Math.abs(sel[0]-p[0])+Math.abs(sel[1]-p[1]))===1)){trySwap(sel,p)}else sel=(sel&&sel[0]===p[0]&&sel[1]===p[1])?null:p});
    const draw=()=>{t+=.03;
      const bgr=g.createLinearGradient(0,0,0,H);bgr.addColorStop(0,'#0e1330');bgr.addColorStop(.5,'#151b3e');bgr.addColorStop(1,'#0a0e22');g.fillStyle=bgr;g.fillRect(0,0,W,H);
      g.save();if(shake>.4)g.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);
      g.fillStyle='rgba(255,255,255,.05)';g.beginPath();if(g.roundRect)g.roundRect(BX-4,BY-4,CS*N+8,CS*N+8,16);else g.rect(BX-4,BY-4,CS*N+8,CS*N+8);g.fill();
      g.strokeStyle='rgba(255,255,255,.06)';g.lineWidth=1;
      for(let i=1;i<N;i++){g.beginPath();g.moveTo(BX+i*CS,BY);g.lineTo(BX+i*CS,BY+CS*N);g.stroke();g.beginPath();g.moveTo(BX,BY+i*CS);g.lineTo(BX+CS*N,BY+i*CS);g.stroke()}
      ghosts.forEach(q=>{gem(q.t,BX+q.c*CS+CS/2,BY+q.r*CS+CS/2,CS*.36*Math.max(.2,q.l/16),q.l/16)});ghosts.forEach(q=>q.l--);ghosts=ghosts.filter(q=>q.l>0);
      for(let r=0;r<N;r++)for(let c=0;c<N;c++){const o=grid[r][c];if(o.t==null)continue;if(o.off<-0.5)o.off=o.off*.72;else o.off=0;
        const cx=BX+c*CS+CS/2,cy=BY+r*CS+CS/2+o.off;gem(o.t,cx,cy,CS*.37,1);
        if(sel&&sel[0]===r&&sel[1]===c){g.strokeStyle=`rgba(255,255,255,${.5+.4*Math.sin(t*7)})`;g.lineWidth=2.4;g.beginPath();g.arc(cx,cy,CS*.46,0,6.283);g.stroke()}}
      if(hint){const al=.55+.35*Math.sin(t*6);g.save();g.shadowColor='#ffd54a';g.shadowBlur=10;for(const k of [0,2]){const hr=hint[k],hc=hint[k+1];g.fillStyle=`rgba(255,213,74,.20)`;g.beginPath();if(g.roundRect)g.roundRect(BX+hc*CS+2,BY+hr*CS+2,CS-4,CS-4,10);else g.rect(BX+hc*CS+2,BY+hr*CS+2,CS-4,CS-4);g.fill();g.strokeStyle=`rgba(255,213,74,${al})`;g.lineWidth=3.4;g.setLineDash([6,4]);g.stroke()}g.restore();g.setLineDash([])}
      parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.07;p.l--;g.globalAlpha=Math.max(0,p.l/18);g.fillStyle=p.c;g.fillRect(p.x,p.y,2.6,2.6)});g.globalAlpha=1;parts=parts.filter(p=>p.l>0);
      pops.forEach(p=>{p.l--;p.y-=1.1;g.globalAlpha=Math.min(1,p.l/20);g.fillStyle='#ffd54a';g.font='bold 18px sans-serif';g.textAlign='center';g.fillText(p.txt,p.x,p.y)});g.globalAlpha=1;pops=pops.filter(p=>p.l>0);
      if(shake>.4)shake*=.86;
      g.restore()};
    const stop=every(16,()=>{if(!done&&busy)step();if(hintT>0){hintT--;if(!hintT)hint=null}
      if(!done&&!busy&&left>0&&++dcheck>36){dcheck=0;if(!findMove()){reshuffle();upd();pops.push({x:W/2,y:BY+N*CS/2,txt:'مفيش حركة — خلطنا',l:60});beep(300,.06)}}
      draw()});
    window.__m3=()=>({grid:()=>grid.map(row=>row.map(o=>o.t)),matches:()=>findM().size,score:()=>score,left:()=>left,busy:()=>busy,done:()=>done,swap:(r1,c1,r2,c2)=>trySwap([r1,c1],[r2,c2]),hasMove,
      swapFind:()=>findMove(),hint:()=>hint,hintT:()=>hintT,hintNow,findMove,
      setGrid:(g)=>{for(let r=0;r<N;r++)for(let c=0;c<N;c++){grid[r][c].t=g[r][c];grid[r][c].off=0}upd()},
      hintSet:(mv,n)=>{hint=mv||findMove();hintT=n||170;return hint},
      card:()=>{const c=$('#m3Card',el);return c?c.textContent:''},info:()=>cardInfo,best:()=>store.get('m3best',0),bestCombo:()=>bestCombo,
      end:()=>{left=0;done=true;endGame()}});
    const bh=$('#mh');if(bh)bh.onclick=()=>hintNow();
    reshuffle();upd();};
  start();
});
