/* ===== الانزلاق على الجليد ===== */
add('ice','الانزلاق على الجليد','🧊','ألعاب ذكاء','انزلق لحد ما تخبط وروح للهدف بأقل حركات',el=>{
  const N=7,DR=[[-1,0],[1,0],[0,-1],[0,1]];
  const plH=n=>n===0?'ولا حركة':n===1?'حركة واحدة':n===2?'حركتين':(n<=10?n+' حركات':n+' حركة');
  const plG=n=>n===0?'ولا لغز':n===1?'لغز واحد':n===2?'لغزين':(n<=10?n+' ألغاز':n+' لغز');
  const start=()=>{
    const slide=(rocks,p,d)=>{let r=Math.floor(p/N),c=p%N;for(;;){const rr=r+DR[d][0],cc=c+DR[d][1];if(rr<0||cc<0||rr>=N||cc>=N||rocks.has(rr*N+cc))break;r=rr;c=cc}return r*N+c};
    const bfs=(rocks,s,t)=>{const dist=new Map([[s,0]]),q=[s];while(q.length){const p=q.shift();for(let d=0;d<4;d++){const n=slide(rocks,p,d);if(!dist.has(n)){dist.set(n,dist.get(p)+1);q.push(n)}}}return dist.has(t)?dist.get(t):-1};
    let rocks,S,T,min;for(let k=0;k<20000;k++){rocks=new Set();const cnt=9+Math.floor(Math.random()*5);while(rocks.size<cnt)rocks.add(Math.floor(Math.random()*N*N));S=Math.floor(Math.random()*N*N);T=Math.floor(Math.random()*N*N);if(rocks.has(S)||rocks.has(T)||S===T)continue;min=bfs(rocks,S,T);if(min>=4&&min<=8)break}
    let pos=S,moves=0,won=false,trail=[S],anim=null,cardShown=false,cardInfo=null;
    const SZ=340,PAD=8,GAP=3,CELL=(SZ-PAD*2-GAP*(N-1))/N;
    el.innerHTML=`<div class="panel row" style="justify-content:space-around"><span>حركات <b class="gold big" id="icm">0</b></span><span>أقل عدد <b class="gold big">${min}</b></span></div><div style="display:flex;justify-content:center"><canvas id="iccv" width="${SZ}" height="${SZ}" style="width:100%;max-width:${SZ}px;height:auto;display:block;border-radius:16px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas></div><div id="icw" style="margin-top:8px"></div><div dir="ltr" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;max-width:240px;margin:10px auto"><span></span><button class="btn" data-d="0">▲</button><span></span><button class="btn" data-d="2">◀</button><button class="btn alt" data-d="1">▼</button><button class="btn" data-d="3">▶</button></div><div class="row" style="justify-content:center;gap:6px"><button class="btn alt" id="rs">من الأول</button><button class="btn" id="nw">لغز جديد</button></div>`;
    const cv=$('#iccv'),c2=cv.getContext('2d');
    const rr=(x,y,w,h,r)=>{c2.beginPath();c2.moveTo(x+r,y);c2.arcTo(x+w,y,x+w,y+h,r);c2.arcTo(x+w,y+h,x,y+h,r);c2.arcTo(x,y+h,x,y,r);c2.arcTo(x,y,x+w,y,r);c2.closePath()};
    const xy=i=>[PAD+(i%N)*(CELL+GAP),PAD+Math.floor(i/N)*(CELL+GAP)];
    const ctr=i=>{const p=xy(i);return [p[0]+CELL/2,p[1]+CELL/2]};
    const rock=(x,y)=>{
      const g2=c2.createRadialGradient(x+CELL*0.35,y+CELL*0.3,CELL*0.1,x+CELL*0.5,y+CELL*0.55,CELL*0.6);
      g2.addColorStop(0,'#8b9aa3');g2.addColorStop(1,'#3d4a52');
      c2.fillStyle=g2;c2.beginPath();
      c2.moveTo(x+CELL*0.18,y+CELL*0.72);
      c2.quadraticCurveTo(x+CELL*0.10,y+CELL*0.38,x+CELL*0.34,y+CELL*0.26);
      c2.quadraticCurveTo(x+CELL*0.58,y+CELL*0.12,x+CELL*0.76,y+CELL*0.34);
      c2.quadraticCurveTo(x+CELL*0.94,y+CELL*0.56,x+CELL*0.80,y+CELL*0.76);
      c2.quadraticCurveTo(x+CELL*0.50,y+CELL*0.88,x+CELL*0.18,y+CELL*0.72);
      c2.closePath();c2.fill();
      c2.strokeStyle='rgba(255,255,255,.35)';c2.lineWidth=1.4;c2.stroke();
      c2.fillStyle='rgba(255,255,255,.22)';c2.beginPath();c2.ellipse(x+CELL*0.36,y+CELL*0.34,CELL*0.12,CELL*0.07,-0.5,0,7);c2.fill();
    };
    const fish=(x,y)=>{
      c2.save();
      c2.fillStyle='rgba(255,159,67,.22)';c2.beginPath();c2.arc(x+CELL/2,y+CELL/2,CELL*0.44,0,7);c2.fill();
      c2.fillStyle='#ff9f43';c2.beginPath();
      c2.ellipse(x+CELL*0.46,y+CELL*0.5,CELL*0.24,CELL*0.16,0,0,7);c2.fill();
      c2.beginPath();
      c2.moveTo(x+CELL*0.68,y+CELL*0.5);
      c2.lineTo(x+CELL*0.84,y+CELL*0.34);
      c2.lineTo(x+CELL*0.84,y+CELL*0.66);
      c2.closePath();c2.fill();
      c2.fillStyle='#7a3d00';c2.beginPath();c2.arc(x+CELL*0.32,y+CELL*0.45,CELL*0.045,0,7);c2.fill();
      c2.strokeStyle='rgba(255,255,255,.7)';c2.lineWidth=1.2;
      c2.beginPath();c2.moveTo(x+CELL*0.44,y+CELL*0.36);c2.lineTo(x+CELL*0.44,y+CELL*0.64);c2.stroke();
      c2.restore();
    };
    const penguin=(cx,cy,s)=>{
      c2.save();c2.translate(cx,cy);
      c2.fillStyle='rgba(0,0,0,.35)';c2.beginPath();c2.ellipse(0,s*0.44,s*0.3,s*0.1,0,0,7);c2.fill();
      const bg2=c2.createLinearGradient(0,-s*0.45,0,s*0.45);bg2.addColorStop(0,'#2b3140');bg2.addColorStop(1,'#12151d');
      c2.fillStyle=bg2;c2.beginPath();c2.ellipse(0,0,s*0.30,s*0.44,0,0,7);c2.fill();
      c2.fillStyle='#f4f7fb';c2.beginPath();c2.ellipse(0,s*0.06,s*0.20,s*0.30,0,0,7);c2.fill();
      c2.fillStyle='#2b3140';c2.beginPath();c2.ellipse(0,-s*0.28,s*0.22,s*0.16,0,0,7);c2.fill();
      c2.fillStyle='#ffb020';c2.beginPath();
      c2.moveTo(-s*0.06,-s*0.24);c2.lineTo(s*0.06,-s*0.24);c2.lineTo(0,-s*0.14);c2.closePath();c2.fill();
      c2.fillStyle='#ffffff';c2.beginPath();c2.arc(-s*0.075,-s*0.31,s*0.045,0,7);c2.fill();
      c2.beginPath();c2.arc(s*0.075,-s*0.31,s*0.045,0,7);c2.fill();
      c2.fillStyle='#12151d';c2.beginPath();c2.arc(-s*0.075,-s*0.31,s*0.022,0,7);c2.fill();
      c2.beginPath();c2.arc(s*0.075,-s*0.31,s*0.022,0,7);c2.fill();
      c2.fillStyle='#ffb020';
      c2.beginPath();c2.ellipse(-s*0.12,s*0.44,s*0.09,s*0.04,0,0,7);c2.fill();
      c2.beginPath();c2.ellipse(s*0.12,s*0.44,s*0.09,s*0.04,0,0,7);c2.fill();
      c2.restore();
    };
    const paint=()=>{
      c2.clearRect(0,0,SZ,SZ);
      const bg=c2.createLinearGradient(0,0,SZ,SZ);bg.addColorStop(0,'#0e3556');bg.addColorStop(1,'#061726');
      c2.fillStyle=bg;rr(0,0,SZ,SZ,16);c2.fill();
      c2.strokeStyle='rgba(140,220,255,.25)';c2.lineWidth=2;rr(1,1,SZ-2,SZ-2,15);c2.stroke();
      for(let i=0;i<N*N;i++){
        const p=xy(i);
        const g2=c2.createLinearGradient(p[0],p[1],p[0]+CELL,p[1]+CELL);
        if(rocks.has(i)){g2.addColorStop(0,'#243642');g2.addColorStop(1,'#16242e')}
        else{g2.addColorStop(0,'#e8f6ff');g2.addColorStop(1,'#b9dcf2')}
        c2.fillStyle=g2;rr(p[0],p[1],CELL,CELL,CELL*0.16);c2.fill();
        if(!rocks.has(i)){
          c2.fillStyle='rgba(255,255,255,.32)';
          c2.beginPath();c2.moveTo(p[0]+CELL*0.18,p[1]+CELL*0.52);c2.lineTo(p[0]+CELL*0.52,p[1]+CELL*0.18);c2.lineTo(p[0]+CELL*0.60,p[1]+CELL*0.26);c2.lineTo(p[0]+CELL*0.26,p[1]+CELL*0.60);c2.closePath();c2.fill();
        }
      }
      if(trail.length>1){
        c2.strokeStyle='rgba(41,182,246,.85)';c2.lineWidth=3;c2.setLineDash([5,4]);c2.lineJoin='round';
        c2.beginPath();
        trail.forEach((k,i)=>{const c=ctr(k);i?c2.lineTo(c[0],c[1]):c2.moveTo(c[0],c[1])});
        c2.stroke();c2.setLineDash([]);
      }
      for(let i=0;i<N*N;i++){const p=xy(i);if(rocks.has(i)){rock(p[0],p[1])}}
      {const p=xy(T);fish(p[0],p[1])}
      const cur=anim?anim.t:1;
      const a=anim?ctr(anim.from):ctr(pos), b=anim?ctr(anim.to):ctr(pos);
      const cx=a[0]+(b[0]-a[0])*cur, cy=a[1]+(b[1]-a[1])*cur;
      if(!won){c2.fillStyle='rgba(41,182,246,.28)';c2.beginPath();c2.arc(cx,cy,CELL*0.42,0,7);c2.fill()}
      penguin(cx,cy,CELL*0.86);
      if(won){
        c2.strokeStyle='rgba(255,213,74,.9)';c2.lineWidth=4;rr(2,2,SZ-4,SZ-4,15);c2.stroke();
      }
    };
    const showCard=()=>{
      if(cardShown)return;
      cardShown=true;
      const old=$('#icCard',el);if(old)old.remove();
      const solved=+(store.get('icesolved',0)||0)+1;store.set('icesolved',solved);
      const extra=moves-min;
      cardInfo={t:'وصلت للسمكة!',l:plH(moves)+' · أقل عدد '+plH(min),
        r:extra===0?'لعبت زي الحل الأمثل بالظبط':'زيادة '+plH(extra)+' عن أقل عدد',
        c:solved===1?'أول لغز تحله':'حليت '+plG(solved)+' لحد دلوقتي',
        s:'وصلت للسمكة في '+plH(moves)};
      const d=document.createElement('div');
      d.id='icCard';d.className='panel';
      d.style.cssText='margin:0 0 8px;text-align:center;padding:10px 8px';
      d.innerHTML='<div class="gold" style="font-size:17px;font-weight:700">'+cardInfo.t+'</div>'
        +'<div style="font-size:14px;margin-top:4px">'+cardInfo.l+'</div>'
        +'<div style="font-size:12.5px;color:#bda9ff;margin-top:2px">'+cardInfo.r+'</div>'
        +'<div style="font-size:11.5px;color:#9aa6c8;margin-top:4px">'+cardInfo.c+'</div>'
        +'<div style="display:flex;gap:8px;margin-top:9px">'
        +'<button class="btn" id="icNw" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">لغز جديد</button>'
        +'<button class="btn alt" id="icSh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">شارك نتيجتك</button>'
        +'</div>';
      el.insertBefore(d,el.firstChild);
      const nw=$('#icNw',el);if(nw)nw.onclick=()=>{start()};
      const sh=$('#icSh',el);if(sh)sh.onclick=()=>shareResult('ice','الانزلاق على الجليد · '+cardInfo.s);
    };
    const sync=()=>{
      const m=$('#icm');if(m)m.textContent=moves;
      const w=$('#icw');
      if(w)w.innerHTML=(won||cardShown)?'':'<p class="muted" style="text-align:center;margin:0">البطريق بينزلق لحد ما يخبط في صخرة أو حيطة. وصّله للسمكة وخلّيه يقف عليها.</p>';
    };
    const finish=()=>{won=pos===T;if(won){beep(900,.3);showCard()}sync();paint()};
    const go=d=>{
      if(won||anim)return;
      const n=slide(rocks,pos,d);
      if(n===pos)return;
      moves++;trail.push(n);beep(380+d*40,.05);
      const from=pos;pos=n;
      anim={from,to:n,t:0};
      let f=0;
      const step=()=>{f++;anim.t=Math.min(f/8,1);paint();
        if(f<8)later(16,step);else{anim=null;finish()}};
      step();
    };
    cv.addEventListener('click',()=>{});
    $$('[data-d]',el).forEach(b=>listen(b,'click',()=>go(+b.dataset.d)));
    $('#rs').onclick=()=>{pos=S;moves=0;trail=[S];won=false;anim=null;cardShown=false;const cd=$('#icCard',el);if(cd)cd.remove();sync();paint()};
    $('#nw').onclick=()=>start();
    listen(document,'keydown',e=>{const m={ArrowUp:0,ArrowDown:1,ArrowLeft:2,ArrowRight:3}[e.key];if(m!==undefined){e.preventDefault();go(m)}});
    let sx=0,sy=0,down=false;
    listen(cv,'pointerdown',e=>{down=true;sx=e.clientX;sy=e.clientY});
    listen(cv,'pointerup',e=>{if(!down)return;down=false;const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;go(Math.abs(dx)>Math.abs(dy)?(dx>0?3:2):(dy>0?1:0))});
    window.__ic=()=>({rocks,S,T,min,pos:()=>pos,go,won:()=>won,moves:()=>moves,anim:()=>!!anim,slide:(p,d)=>slide(rocks,p,d),canvas:()=>cv.width,cell:i=>ctr(i),restart:()=>{pos=S;moves=0;trail=[S];won=false;anim=null;cardShown=false;const cd=$('#icCard',el);if(cd)cd.remove();sync();paint()},card:()=>cardShown?((document.getElementById('icCard')||{}).textContent||''):'',solved:()=>+(store.get('icesolved',0)||0),win:()=>{pos=T;moves=min;finish()}});
    sync();paint();
  };
  start();
});
