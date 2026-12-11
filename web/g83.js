/* ===== سباق الدراجات (Tron) ===== */
add('tron','سباق الدراجات','🏍️','ألعاب أركيد','سيب خط ورا دراجتك وخلّي البوت يخبط فيه',el=>{
  const N=24,C=12,S=N*C;
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>(AR[+c]===undefined?c:AR[+c])).join('');
  const D=[[0,-1],[1,0],[0,1],[-1,0]];
  const start=()=>{let wins=store.get('tronw',0),loss=store.get('tronl',0),fastBest=store.get('trfast',0)||0;
    const run=()=>{const grid=Array.from({length:N},()=>Array(N).fill(0));let p={x:5,y:12,d:1},b={x:18,y:12,d:3},nd=1,over=false,spd=Math.max(70,150-wins*8);
      let t0=Date.now(),secs=0,frozen=false,prevFast=fastBest,rec=false,ended=false;
      grid[p.y][p.x]=1;grid[b.y][b.x]=2;
      el.innerHTML=`<div id="trEnd" style="display:none"></div><div class="panel row" style="justify-content:space-around"><span>فوزك <b class="gold big" id="trw">${ar(wins)}</b></span><span>خسارتك <b class="gold big" id="trl">${ar(loss)}</b></span><span>أسرع فوز <b class="gold big" id="trf">${fastBest?ar(fastBest):'—'}</b></span></div><canvas id="cv" width="${S}" height="${S}" style="width:100%;max-width:288px;display:block;margin:0 auto;background:#03010d;border-radius:14px;touch-action:none;box-shadow:0 8px 22px #00000066"></canvas><div dir="ltr" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;max-width:240px;margin:8px auto"><span></span><button class="btn" data-d="0">▲</button><span></span><button class="btn" data-d="3">◀</button><button class="btn alt" data-d="2">▼</button><button class="btn" data-d="1">▶</button></div><p class="muted" style="text-align:center">أنت الأزرق. خلّي البوت الأحمر يخبط. بتبقى أسرع كل ما تكسب. الأسهم وسحب الصباع شغالين.</p>`;
      const cv=$('#cv'),g=cv.getContext('2d');
      const free=(x,y)=>x>=0&&y>=0&&x<N&&y<N&&!grid[y][x];
      const turn=d=>{if(over)return;if(d!==(p.d+2)%4)nd=d};
      $$('[data-d]',el).forEach(bt=>listen(bt,'pointerdown',e=>{e.preventDefault();turn(+bt.dataset.d)}));
      listen(document,'keydown',e=>{const m={ArrowUp:0,ArrowRight:1,ArrowDown:2,ArrowLeft:3}[e.key];if(m!==undefined){e.preventDefault();turn(m)}});
      let sx=0,sy=0;listen(cv,'pointerdown',e=>{sx=e.clientX;sy=e.clientY});listen(cv,'pointerup',e=>{const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<15)return;turn(Math.abs(dx)>Math.abs(dy)?(dx>0?1:3):(dy>0?2:0))});
      const space=(x,y)=>{const seen=new Set([x+','+y]),q=[[x,y]];let n=0;while(q.length&&n<60){const[a,c]=q.shift();n++;for(const[dx,dy]of D){const u=a+dx,v=c+dy,k=u+','+v;if(free(u,v)&&!seen.has(k)){seen.add(k);q.push([u,v])}}}return n};
      const botMove=()=>{let best=-1,bd=b.d;const opts=[b.d,(b.d+1)%4,(b.d+3)%4];for(const d of opts){const x=b.x+D[d][0],y=b.y+D[d][1];if(!free(x,y))continue;grid[y][x]=3;let s=space(x,y);grid[y][x]=0;if(d===b.d)s+=3;if(Math.random()<.04&&d!==b.d)s+=8;if(s>best){best=s;bd=d}}b.d=bd};
      let t=0,parts=[],shk=0,flash=0,overGlow=0;
      const boom=(cx,cy,col)=>{for(let i=0;i<26;i++){const a=Math.random()*6.283,v=.8+Math.random()*3.2;parts.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:24+Math.random()*14,c:col})}shk=10;flash=7};
      const bike=(cx,cy,d,col)=>{g.save();g.translate(cx,cy);g.rotate(d*Math.PI/2);
        g.shadowColor=col;g.shadowBlur=14;g.fillStyle=col;
        g.beginPath();g.moveTo(0,-6.5);g.lineTo(5,5);g.lineTo(0,2.5);g.lineTo(-5,5);g.closePath();g.fill();
        g.shadowBlur=0;g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(0,-1.5,1.6,0,6.283);g.fill();
        g.restore()};
      const draw=()=>{
        const bg=g.createRadialGradient(S/2,S/2,20,S/2,S/2,S*.8);bg.addColorStop(0,'#0a0726');bg.addColorStop(1,'#03010d');g.fillStyle=bg;g.fillRect(0,0,S,S);
        g.strokeStyle='rgba(80,140,255,.10)';g.lineWidth=1;
        for(let i=1;i<N;i++){g.beginPath();g.moveTo(i*C,0);g.lineTo(i*C,S);g.stroke();g.beginPath();g.moveTo(0,i*C);g.lineTo(S,i*C);g.stroke()}
        g.save();if(shk>.4)g.translate((Math.random()-.5)*shk,(Math.random()-.5)*shk);
        g.lineCap='round';
        const segs=[],dots=[];
        for(let y=0;y<N;y++)for(let x=0;x<N;x++){const v=grid[y][x];if(!v||v===3)continue;let nb=0;
          if(x+1<N&&grid[y][x+1]===v){segs.push([x,y,x+1,y,v]);nb++}
          if(y+1<N&&grid[y+1][x]===v){segs.push([x,y,x,y+1,v]);nb++}
          if(x-1>=0&&grid[y][x-1]===v)nb++;
          if(y-1>=0&&grid[y-1][x]===v)nb++;
          if(!nb)dots.push([x,y,v])}
        segs.forEach(([x1,y1,x2,y2,v])=>{const col=v===1?'#29e0ff':'#ff4d7d';
          g.shadowColor=col;g.shadowBlur=10;g.strokeStyle=col;g.lineWidth=C*.66;
          g.beginPath();g.moveTo(x1*C+C/2,y1*C+C/2);g.lineTo(x2*C+C/2,y2*C+C/2);g.stroke()});
        segs.forEach(([x1,y1,x2,y2,v])=>{g.shadowBlur=0;g.strokeStyle=v===1?'rgba(220,250,255,.55)':'rgba(255,225,235,.5)';g.lineWidth=C*.2;
          g.beginPath();g.moveTo(x1*C+C/2,y1*C+C/2);g.lineTo(x2*C+C/2,y2*C+C/2);g.stroke()});
        dots.forEach(([x,y,v])=>{const col=v===1?'#29e0ff':'#ff4d7d';g.shadowColor=col;g.shadowBlur=10;g.fillStyle=col;g.beginPath();g.arc(x*C+C/2,y*C+C/2,C*.33,0,6.283);g.fill();g.shadowBlur=0});
        if(!over){bike(p.x*C+C/2,p.y*C+C/2,p.d,'#29e0ff');bike(b.x*C+C/2,b.y*C+C/2,b.d,'#ff4d7d')}
        g.strokeStyle='rgba(41,224,255,.35)';g.lineWidth=2;g.shadowColor='#29e0ff';g.shadowBlur=12;g.beginPath();if(g.roundRect)g.roundRect(1,1,S-2,S-2,10);else g.rect(1,1,S-2,S-2);g.stroke();g.shadowBlur=0;
        parts.forEach(q=>{q.x+=q.vx;q.y+=q.vy;q.vx*=.97;q.vy*=.97;q.l--;g.globalAlpha=Math.max(0,q.l/22);g.fillStyle=q.c;g.fillRect(q.x,q.y,2.4,2.4)});g.globalAlpha=1;parts=parts.filter(q=>q.l>0);
        if(flash>0){g.fillStyle=`rgba(255,220,180,${flash/30})`;g.fillRect(0,0,S,S);flash--}
        if(shk>.4)shk*=.88;
        g.restore()};
      const shareLine=()=>'لعبت «سباق الدراجات» مع البوت 🏍️\n'+(ended?(rec?'كسبت في '+ar(secs)+' ثانية — أسرع فوز لحد دلوقتي':'النتيجة: '+ar(wins)+' فوز · '+ar(loss)+' خسارة'):('فوزك '+ar(wins)+' · خسارتك '+ar(loss)));
      const end=(res)=>{if(ended)return;ended=true;over=true;stopL();try{stopD()}catch(e){}overGlow=18;
        secs=Math.max(1,Math.round((Date.now()-t0)/1000));
        if(res===1){wins++;store.set('tronw',wins);beep(900,.3);boom(b.x*C+C/2,b.y*C+C/2,'#ff4d7d')}
        else if(res===2){loss++;store.set('tronl',loss);beep(130,.4);boom(p.x*C+C/2,p.y*C+C/2,'#29e0ff')}
        else{beep(300,.3);boom(p.x*C+C/2,p.y*C+C/2,'#ffd54a')}
        rec=res===1&&(prevFast===0||secs<prevFast);
        if(rec){fastBest=secs;store.set('trfast',secs)}
        const w=$('#trw'),l2=$('#trl'),f=$('#trf');
        if(w)w.textContent=ar(wins);if(l2)l2.textContent=ar(loss);if(f)f.textContent=ar(fastBest);
        const pn=$('#trEnd');
        if(pn){
          pn.style.display='block';
          pn.innerHTML='<div class="panel pop" style="text-align:center;padding:14px">'+
            '<div class="big '+(res===1?'good':res===2?'bad':'')+'">'+(res===1?'كسبت!':res===2?'خسرت':'تعادل')+'</div>'+
            '<div style="margin-top:6px;font-size:15px">فوزك <b class="gold">'+ar(wins)+'</b> · خسارتك <b class="gold">'+ar(loss)+'</b></div>'+
            '<div class="muted" style="margin-top:4px">المباراة خلصت في '+ar(secs)+' ثانية</div>'+
            '<div class="muted" style="margin-top:2px">'+(rec?'🏆 أسرع فوز لحد دلوقتي':(prevFast>0?('أسرع فوز قبل كده: '+ar(prevFast)+' ثانية'):(res===1?'أول فوز ليك':'لسه مفيش فوز — جرّب تاني')))+'</div>'+
            '<div class="row" style="gap:8px;margin-top:10px"><button class="btn" id="nw" style="flex:1 1 0;white-space:nowrap;font-size:14px">جولة جديدة</button>'+
            '<button class="btn alt" id="trSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button></div></div>';
          const nb=$('#nw');if(nb)nb.onclick=()=>run();
          const sb=$('#trSh');if(sb)sb.onclick=()=>shareResult('tron',shareLine());
          try{pn.scrollIntoView({block:'center'})}catch(e){}
        }
        draw()};
      const step=()=>{if(over)return;p.d=nd;botMove();const px=p.x+D[p.d][0],py=p.y+D[p.d][1],bx=b.x+D[b.d][0],by=b.y+D[b.d][1];
        let pd=!free(px,py),bd=!free(bx,by);if(px===bx&&py===by){pd=bd=true}
        if(!pd){p.x=px;p.y=py;grid[py][px]=1}if(!bd){b.x=bx;b.y=by;grid[by][bx]=2}
        if(pd&&bd)end(0);else if(pd)end(2);else if(bd)end(1)};
      const stopL=every(spd,()=>{if(frozen)return;step()});
      const stopD=every(16,()=>{if(frozen)return;t+=.016;draw()});
      window.__tr=()=>({grid,p,b,turn,over:()=>over,step,secs:()=>secs,wins:()=>wins,loss:()=>loss,fastBest:()=>fastBest,rec:()=>rec,
        forceEnd:r=>{end(r);return ended},
        setPos:(px,py,bx,by,pd2,bd2)=>{p.x=px;p.y=py;if(pd2!=null)p.d=pd2;b.x=bx;b.y=by;if(bd2!=null)b.d=bd2;grid[py][px]=1;grid[by][bx]=2},
        freeze:v=>{frozen=!!v},
        card:()=>{const c=$('#trEnd');return !!c&&c.style.display!=='none'},
        cardText:()=>{const c=$('#trEnd');return c?c.textContent:''},
        cardFirst:()=>{const c=$('#trEnd');return !!c&&el.firstElementChild===c},
        hasShare:()=>!!$('#trSh'),
        share:()=>{const b2=$('#trSh');if(b2)b2.click();return true},
        shareLine:()=>shareLine(),
        restart:()=>{run();return true},
        hud:()=>{const a=$('#trw'),b3=$('#trl'),c2=$('#trf');return (a?a.textContent:'')+'/'+(b3?b3.textContent:'')+'/'+(c2?c2.textContent:'')},
        render:()=>draw()});
      draw()};
    run()};
  start();
});
