/* ===== بلوكات (املا الصفوف) ===== */
add('blocks','بلوكات','🟦','ألعاب ذكاء','حط القطع في الشبكة وامسح الصفوف والأعمدة',el=>{
  const N=8;
  const SH=[[[0,0]],[[0,0],[0,1]],[[0,0],[1,0]],[[0,0],[0,1],[0,2]],[[0,0],[1,0],[2,0]],[[0,0],[0,1],[0,2],[0,3]],[[0,0],[1,0],[2,0],[3,0]],[[0,0],[0,1],[1,0],[1,1]],[[0,0],[0,1],[0,2],[1,0],[1,1],[1,2],[2,0],[2,1],[2,2]],[[0,0],[1,0],[1,1]],[[0,0],[0,1],[1,0]],[[0,0],[0,1],[1,1]],[[0,1],[1,0],[1,1]],[[0,0],[1,0],[2,0],[2,1],[2,2]],[[0,0],[0,1],[0,2],[1,0],[2,0]],[[0,0],[0,1],[0,2],[1,2],[2,2]],[[0,2],[1,2],[2,0],[2,1],[2,2]],[[0,0],[0,1],[0,2],[0,3],[0,4]],[[0,0],[0,1],[1,0],[1,1],[2,0],[2,1]]];
  const COL=['#e53935','#1e88e5','#43a047','#fb8c00','#8e24aa','#00acc1','#fdd835'];
  const fits=(g,s,r,c)=>s.every(([dr,dc])=>{const y=r+dr,x=c+dc;return y>=0&&y<N&&x>=0&&x<N&&!g[y*N+x]});
  const canAny=(g,s)=>{for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(fits(g,s,r,c))return true;return false};
  const plS=n=>n===0?'ولا صف':n===1?'صف واحد':n===2?'صفين':(n<=10?n+' صفوف':n+' صف');
  const plM=n=>n===0?'ولا مرة':n===1?'مرة واحدة':n===2?'مرتين':(n<=10?n+' مرات':n+' مرة');
  const start=()=>{
    let g=Array(N*N).fill(0),score=0,sel=-1,over=false,combo=0,hover=null,flashes=[];
    let lines=0,maxCombo=0,cardShown=false,cardInfo=null;
    const newSet=()=>Array.from({length:3},()=>({s:SH[Math.floor(Math.random()*SH.length)],col:COL[Math.floor(Math.random()*COL.length)]}));
    let tray=newSet();
    const BW=336,PAD=7,CELL=(BW-PAD*2)/N,TW=336,TH=92,TC=15,SLOT=TW/3;
    el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 4px;font-size:12px;text-align:center;padding:8px 6px">
      <span style="white-space:nowrap">نقاط <b class="gold" id="bks" style="font-size:16px">0</b></span>
      <span style="white-space:nowrap">مسحت <b id="bkl" style="font-size:16px">0</b></span>
      <span style="white-space:nowrap">أحسن <b class="gold" id="bkb" style="font-size:16px">${store.get('blkbest',0)}</b></span></div>
      <div style="display:flex;justify-content:center;margin-top:6px"><canvas id="bk" width="${BW}" height="${BW}" style="max-width:100%;border-radius:16px;touch-action:none;box-shadow:0 8px 20px rgba(0,0,0,.45)"></canvas></div>
      <div style="display:flex;justify-content:center;margin-top:10px"><canvas id="bt" width="${TW}" height="${TH}" style="max-width:100%;border-radius:14px;touch-action:none;background:#171130;box-shadow:0 4px 12px rgba(0,0,0,.35)"></canvas></div>
      <p class="muted" style="text-align:center" id="bkh">اختار قطعة من تحت وبعدين دوس على الشبكة. المربع اللي تدوس عليه هو الركن العلوي الشمال للقطعة.</p>
      <div id="bko"></div>`;
    const cv=$('#bk'),c=cv.getContext('2d'),tv=$('#bt'),t=tv.getContext('2d');
    const rr=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
    const rr2=(x,y,w,h,r)=>{t.beginPath();t.moveTo(x+r,y);t.arcTo(x+w,y,x+w,y+h,r);t.arcTo(x+w,y+h,x,y+h,r);t.arcTo(x,y+h,x,y,r);t.arcTo(x,y,x+w,y,r);t.closePath()};
    const cellX=i=>PAD+(i%N)*CELL, cellY=i=>PAD+Math.floor(i/N)*CELL;
    const blk=(x,y,s,col,a)=>{c.globalAlpha=a===undefined?1:a;
      c.fillStyle=col;rr(x+1.5,y+1.5,s-3,s-3,7);c.fill();
      const gr=c.createLinearGradient(x,y,x,y+s);
      gr.addColorStop(0,'rgba(255,255,255,.45)');gr.addColorStop(.45,'rgba(255,255,255,.07)');gr.addColorStop(1,'rgba(0,0,0,.3)');
      c.fillStyle=gr;rr(x+1.5,y+1.5,s-3,s-3,7);c.fill();
      c.strokeStyle='rgba(0,0,0,.32)';c.lineWidth=1.5;rr(x+1.5,y+1.5,s-3,s-3,7);c.stroke();
      c.fillStyle='rgba(255,255,255,.45)';rr(x+5,y+4,s-10,3,1.5);c.fill();
      c.globalAlpha=1};
    const empty=(x,y,s)=>{c.fillStyle='#241b46';rr(x+2,y+2,s-4,s-4,7);c.fill();
      c.strokeStyle='rgba(255,255,255,.045)';c.lineWidth=1;rr(x+2,y+2,s-4,s-4,7);c.stroke()};
    const prevCells=()=>{const o=new Set();if(hover&&sel>=0&&tray[sel]){const[r,cc]=hover;if(fits(g,tray[sel].s,r,cc))tray[sel].s.forEach(([dr,dc])=>o.add((r+dr)*N+cc+dc))}return o};
    const willClear=()=>{const set=prevCells();if(!set.size)return new Set();const tmp=g.slice();set.forEach(i=>tmp[i]='#fff');const out=new Set();
      for(let i=0;i<N;i++){if([...Array(N).keys()].every(k=>tmp[i*N+k]))for(let k=0;k<N;k++)out.add(i*N+k);
        if([...Array(N).keys()].every(k=>tmp[k*N+i]))for(let k=0;k<N;k++)out.add(k*N+i)}return out};
    const paint=()=>{
      const bg=c.createLinearGradient(0,0,0,BW);bg.addColorStop(0,'#1a1438');bg.addColorStop(1,'#120e2a');
      c.fillStyle=bg;rr(0,0,BW,BW,16);c.fill();
      c.strokeStyle='#3a2f68';c.lineWidth=2;rr(1,1,BW-2,BW-2,15);c.stroke();
      const pv=prevCells(),cl=willClear();
      for(let i=0;i<N*N;i++){const x=cellX(i),y=cellY(i);
        if(g[i])blk(x,y,CELL,g[i]);
        else if(pv.has(i)){blk(x,y,CELL,'#a78bfa',cl.has(i)?.9:.62)}
        else empty(x,y,CELL);
        if(cl.has(i)&&g[i]){c.fillStyle='rgba(255,213,74,.28)';rr(x+2,y+2,CELL-4,CELL-4,7);c.fill()}
      }
      flashes.forEach(f=>{f.cells.forEach(i=>{c.fillStyle=`rgba(255,255,255,${.75*f.t})`;rr(cellX(i)+2,cellY(i)+2,CELL-4,CELL-4,7);c.fill()})});
      if(over){c.fillStyle='rgba(10,6,26,.62)';rr(0,0,BW,BW,16);c.fill()}
    };
    const paintTray=()=>{
      t.clearRect(0,0,TW,TH);
      tray.forEach((p,i)=>{const sx=i*SLOT, cx0=sx+SLOT/2;
        if(sel===i){t.fillStyle='rgba(255,213,74,.14)';rr2(sx+6,4,SLOT-12,TH-10,12);t.fill();
          t.strokeStyle='#ffd54a';t.lineWidth=2;rr2(sx+6,4,SLOT-12,TH-10,12);t.stroke()}
        if(!p){t.fillStyle='#241b46';rr2(cx0-14,TH/2-14,28,28,7);t.fill();return}
        const h=Math.max(...p.s.map(v=>v[0]))+1,w=Math.max(...p.s.map(v=>v[1]))+1;
        const ox=cx0-w*TC/2, oy=TH/2-h*TC/2-(sel===i?3:0);
        p.s.forEach(([dr,dc])=>{
          const x=ox+dc*TC,y=oy+dr*TC;
          t.fillStyle=p.col;rr2(x+1,y+1,TC-2,TC-2,4);t.fill();
          const gr=t.createLinearGradient(x,y,x,y+TC);
          gr.addColorStop(0,'rgba(255,255,255,.42)');gr.addColorStop(1,'rgba(0,0,0,.28)');
          t.fillStyle=gr;rr2(x+1,y+1,TC-2,TC-2,4);t.fill();
        });
      });
    };
    const hud=()=>{const s=$('#bks');if(s)s.textContent=score;const b=$('#bkb');if(b)b.textContent=Math.max(score,store.get('blkbest',0));const l=$('#bkl');if(l)l.textContent=lines};
    const clearLines=()=>{const rows=[],cols=[];for(let i=0;i<N;i++){if([...Array(N).keys()].every(k=>g[i*N+k]))rows.push(i);if([...Array(N).keys()].every(k=>g[k*N+i]))cols.push(i)}
      const kill=new Set();rows.forEach(r=>{for(let k=0;k<N;k++)kill.add(r*N+k)});cols.forEach(cc=>{for(let r=0;r<N;r++)kill.add(r*N+cc)});kill.forEach(i=>g[i]=0);return {n:rows.length+cols.length,kill}};
    const showCard=()=>{
      const old=$('#bkCard');if(old)old.remove();
      const d=document.createElement('div');
      d.id='bkCard';d.className='panel';
      d.style.cssText='margin:0 0 8px;text-align:center;padding:10px 8px';
      d.innerHTML='<div class="gold" style="font-size:17px;font-weight:700">'+cardInfo.t+'</div>'
        +'<div style="font-size:14px;margin-top:4px">'+cardInfo.l+'</div>'
        +'<div style="font-size:12.5px;color:#bda9ff;margin-top:2px">'+cardInfo.r+'</div>'
        +'<div style="font-size:11.5px;color:#9aa6c8;margin-top:4px">'+cardInfo.st+'</div>'
        +'<div style="display:flex;gap:8px;margin-top:9px">'
        +'<button class="btn" id="bkNw" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">العب تاني</button>'
        +'<button class="btn alt" id="bkSh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">شارك نتيجتك</button>'
        +'</div>';
      el.insertBefore(d,el.firstChild);
      const nw=$('#bkNw');if(nw)nw.onclick=()=>{d.remove();start()};
      const sh=$('#bkSh');if(sh)sh.onclick=()=>shareResult('blocks','بلوكات · '+cardInfo.s);
    };

    const place=(idx,r,cc)=>{const p=tray[idx];if(!p||!fits(g,p.s,r,cc))return false;
      p.s.forEach(([dr,dc])=>g[(r+dr)*N+cc+dc]=p.col);score+=p.s.length;
      const {n,kill}=clearLines();
      if(n){combo++;if(combo>maxCombo)maxCombo=combo;lines+=n;score+=n*10*n+combo*5;beep(700+n*100,.1);flashes.push({cells:[...kill],t:1});flash()}
      else{combo=0;beep(400,.04)}
      tray[idx]=null;sel=-1;hover=null;if(tray.every(x=>!x))tray=newSet();
      if(!tray.some(p=>p&&canAny(g,p.s))){over=true;
        const prev=store.get('blkbest',0)||0;let line;
        if(score>prev){store.set('blkbest',score);line=prev?('رقم جديد! كان '+prev):'أول نتيجة ليك'}
        else line='أحسن نتيجة ليك: '+prev;
        cardShown=true;
        cardInfo={t:'مفيش مكان خلاص!',l:'نقاطك: '+score,r:line,st:'مسحت '+plS(lines)+' · أعلى كومبو '+plM(maxCombo),s:score+' نقطة · '+plS(lines)};
        showCard();
      }
      hud();paint();paintTray();return true};
    const flash=()=>{if(!flashes.length)return;flashes.forEach(f=>f.t-=.09);flashes=flashes.filter(f=>f.t>0);paint();if(flashes.length)requestAnimationFrame(flash)};
    cv.addEventListener('pointerdown',e=>{if(over||sel<0)return;const b=cv.getBoundingClientRect();
      const x=(e.clientX-b.left)/b.width*BW,y=(e.clientY-b.top)/b.height*BW;
      const r=Math.floor((y-PAD)/CELL),cc=Math.floor((x-PAD)/CELL);
      if(r<0||cc<0||r>=N||cc>=N)return;hover=[r,cc];
      if(!place(sel,r,cc)){beep(200,.05);paint()}});
    cv.addEventListener('pointermove',e=>{if(over||sel<0)return;const b=cv.getBoundingClientRect();
      const x=(e.clientX-b.left)/b.width*BW,y=(e.clientY-b.top)/b.height*BW;
      const r=Math.floor((y-PAD)/CELL),cc=Math.floor((x-PAD)/CELL);
      if(r<0||cc<0||r>=N||cc>=N){if(hover){hover=null;paint()}return}
      if(!hover||hover[0]!==r||hover[1]!==cc){hover=[r,cc];paint()}});
    cv.addEventListener('pointerleave',()=>{if(hover){hover=null;paint()}});
    tv.addEventListener('pointerdown',e=>{if(over)return;const b=tv.getBoundingClientRect();
      const x=(e.clientX-b.left)/b.width*TW;const i=Math.max(0,Math.min(2,Math.floor(x/SLOT)));
      if(!tray[i])return;sel=(sel===i?-1:i);hover=null;beep(560,.03);paintTray();paint()});
    window.__bk=()=>({g:()=>g,tray:()=>tray,place,over:()=>over,score:()=>score,lines:()=>lines,maxCombo:()=>maxCombo,card:()=>cardShown?((document.getElementById('bkCard')||{}).textContent||''):'',fits:(i,r,cc)=>!!tray[i]&&fits(g,tray[i].s,r,cc),canAny:()=>tray.some(p=>p&&canAny(g,p.s)),select:i=>{sel=i;paintTray();paint()},setHover:(r,cc)=>{hover=[r,cc];paint()},prev:()=>[...prevCells()],clears:()=>[...willClear()],paint,start});
    hud();paint();paintTray();
  };
  start();
});
