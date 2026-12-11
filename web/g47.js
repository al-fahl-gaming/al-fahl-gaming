/* ===== سوكوبان (زقّ الصناديق) ===== */
add('sokoban','زقّ الصناديق','📦','ألعاب ذكاء','زقّ كل الصناديق على العلامات من غير ما تتسدّ',el=>{
  const LV=[["#####","#@$.#","#####"],["######","#    #","# $$ #","#@ ..#","######"],["#######","#.  . #","#  $$ #","# @   #","#######"],["########","#  #   #","# $ $ .#","#@ ## .#","#      #","########"],["#######","#  .  #","# $$$ #","#.@.. #","#     #","#######"],["#######", "# .   #", "# $$# #", "#.$ @ #", "#  .  #", "#######"],["#######", "#  .  #", "# $$$ #", "#. @ .#", "#     #", "#######"],["#########", "#   #   #", "# $ $ . #", "#@  # . #", "#   #   #", "#########"],["#######", "#.    #", "#.$$# #", "# @ $ #", "#  .  #", "#######"],["#######", "#  #  #", "# $.$ #", "# .@. #", "# $.$ #", "#  #  #", "#######"]];
  let lvl=Math.min(LV.length-1,+(localStorage.getItem('fg_soko')||0));
  const start=()=>{
    const rows=LV[lvl],H=rows.length,W=Math.max(...rows.map(r=>r.length));
    const Z=Math.max(24,Math.min(42,Math.floor(336/W)));
    el.innerHTML=`<div class="panel" style="text-align:center" id="sm"></div>
      <div style="display:flex;justify-content:center;gap:6px;margin:8px 0 6px">${LV.map((_,i)=>`<span style="width:${i===lvl?18:7}px;height:7px;border-radius:4px;background:${i===lvl?'#ffd54a':(i<lvl?'#66bb6a':'#3b2f63')};display:inline-block;transition:.2s"></span>`).join('')}</div>
      <div class="row"><canvas id="cv" width="${W*Z}" height="${H*Z}" style="max-width:100%;touch-action:none;border-radius:14px;box-shadow:0 6px 18px rgba(0,0,0,.45)"></canvas></div>
      <div class="row" dir="ltr" style="justify-content:center;gap:6px"><button class="btn sm" id="bl" style="flex:1">←</button><button class="btn sm" id="bu" style="flex:1">↑</button><button class="btn sm" id="bd" style="flex:1">↓</button><button class="btn sm" id="br" style="flex:1">→</button></div>
      <div class="row" style="justify-content:center;gap:6px;flex-wrap:nowrap"><button class="btn sm alt" id="un" style="flex:1;min-width:0;font-size:12px;padding:9px 2px">↩ تراجع</button><button class="btn sm alt" id="rs" style="flex:1;min-width:0;font-size:12px;padding:9px 2px">من الأول</button><button class="btn sm alt" id="pv" style="flex:1;min-width:0;font-size:12px;padding:9px 2px">⏮</button><button class="btn sm alt" id="nx" style="flex:1;min-width:0;font-size:12px;padding:9px 2px">⏭</button></div>`;
    const cv=$('#cv'),g=cv.getContext('2d');
    const wall=[],goal=[];let box=new Set,p=0;
    rows.forEach((r,y)=>{wall.push([]);goal.push([]);for(let x=0;x<W;x++){const c=r[x]||' ';wall[y][x]=c==='#';goal[y][x]=c==='.'||c==='+'||c==='*';if(c==='$'||c==='*')box.add(y*W+x);if(c==='@'||c==='+')p=y*W+x}});
    let hist=[],moves=0,won=false,confetti=[];

    const done=()=>[...box].every(b=>goal[Math.floor(b/W)][b%W]);
    const msg=()=>{$('#sm').textContent=won?`خلصت المرحلة ${lvl+1} 🎉 في ${moves} حركة`:`مرحلة ${lvl+1}/${LV.length} · حركات ${moves}`;
      const nx=$('#nx');if(nx)nx.style.opacity=(won||lvl<+(localStorage.getItem('fg_soko')||0))?'1':'.45'};

    const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};

    const floor=(x,y)=>{
      g.fillStyle=((x+y)%2)?'#241d47':'#2a2152';
      g.fillRect(x*Z,y*Z,Z,Z);
      g.fillStyle='rgba(255,255,255,.03)';
      g.fillRect(x*Z+2,y*Z+2,Z-4,Z-4);
    };
    const brick=(x,y)=>{
      const X=x*Z,Y=y*Z;
      g.fillStyle='#4b3a7d';g.fillRect(X,Y,Z,Z);
      g.fillStyle='#6a55a8';g.fillRect(X+1,Y+1,Z-2,Z*0.34);
      g.fillStyle='#3a2c62';g.fillRect(X+1,Y+Z*0.34,Z-2,2);
      g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1;
      g.beginPath();g.moveTo(X,Y+Z*0.66);g.lineTo(X+Z,Y+Z*0.66);g.moveTo(X+Z*0.5,Y+Z*0.34);g.lineTo(X+Z*0.5,Y+Z*0.66);g.moveTo(X+Z*0.25,Y+Z*0.66);g.lineTo(X+Z*0.25,Y+Z);g.moveTo(X+Z*0.75,Y+Z*0.66);g.lineTo(X+Z*0.75,Y+Z);g.stroke();
      g.fillStyle='rgba(255,255,255,.12)';g.fillRect(X+1,Y+1,Z-2,2);
    };
    const goalTile=(x,y)=>{
      const cx=x*Z+Z/2,cy=y*Z+Z/2;
      const gr=g.createRadialGradient(cx,cy,1,cx,cy,Z*0.42);
      gr.addColorStop(0,'rgba(102,187,106,.55)');gr.addColorStop(1,'rgba(102,187,106,0)');
      g.fillStyle=gr;g.beginPath();g.arc(cx,cy,Z*0.42,0,7);g.fill();
      g.strokeStyle='#66bb6a';g.lineWidth=2.5;g.beginPath();g.arc(cx,cy,Z*0.2,0,7);g.stroke();
      g.fillStyle='#a5e8a8';g.beginPath();g.arc(cx,cy,Z*0.07,0,7);g.fill();
    };
    const crate=(x,y,on)=>{
      const X=x*Z+3,Y=y*Z+3,S=Z-6;
      g.fillStyle='rgba(0,0,0,.28)';rr(X+1.5,Y+3,S,S,5);g.fill();
      const gr=g.createLinearGradient(X,Y,X+S,Y+S);
      if(on){gr.addColorStop(0,'#5fd07a');gr.addColorStop(1,'#2e9c4e')}
      else{gr.addColorStop(0,'#c98a4b');gr.addColorStop(.55,'#b0763a');gr.addColorStop(1,'#8a5628')}
      g.fillStyle=gr;rr(X,Y,S,S,5);g.fill();
      g.strokeStyle=on?'#1f7a38':'#5d3a17';g.lineWidth=2;rr(X,Y,S,S,5);g.stroke();
      g.strokeStyle=on?'rgba(255,255,255,.35)':'rgba(93,58,23,.55)';g.lineWidth=1.6;
      g.beginPath();g.moveTo(X+3,Y+S*0.32);g.lineTo(X+S-3,Y+S*0.32);g.moveTo(X+3,Y+S*0.68);g.lineTo(X+S-3,Y+S*0.68);g.stroke();
      g.strokeStyle=on?'rgba(255,255,255,.45)':'rgba(255,235,200,.35)';g.lineWidth=2;
      g.beginPath();g.moveTo(X+4,Y+4);g.lineTo(X+S-4,Y+S-4);g.stroke();
      g.fillStyle=on?'#ffffff':'#e8c79a';
      [[5,5],[S-7,5],[5,S-7],[S-7,S-7]].forEach(([a,b])=>{g.beginPath();g.arc(X+a,Y+b,1.6,0,7);g.fill()});
      if(on){g.strokeStyle='#eaffe9';g.lineWidth=3;g.beginPath();g.moveTo(X+S*0.28,Y+S*0.52);g.lineTo(X+S*0.45,Y+S*0.7);g.lineTo(X+S*0.75,Y+S*0.33);g.stroke()}
      g.fillStyle='rgba(255,255,255,.22)';rr(X+2,Y+2,S-4,4,2);g.fill();
    };
    const hero=(x,y)=>{
      const cx=x*Z+Z/2,cy=y*Z+Z/2,R=Z*0.34;
      g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(cx,cy+R*0.95,R*0.95,R*0.34,0,0,7);g.fill();
      const gr=g.createRadialGradient(cx-R*0.35,cy-R*0.4,R*0.15,cx,cy,R*1.15);
      gr.addColorStop(0,'#fff2a8');gr.addColorStop(.5,'#ffd54a');gr.addColorStop(1,'#e0a800');
      g.fillStyle=gr;g.beginPath();g.arc(cx,cy,R,0,7);g.fill();
      g.strokeStyle='#8a6a00';g.lineWidth=2;g.beginPath();g.arc(cx,cy,R,0,7);g.stroke();
      g.fillStyle='#2b2100';
      g.beginPath();g.arc(cx-R*0.32,cy-R*0.18,R*0.16,0,7);g.fill();
      g.beginPath();g.arc(cx+R*0.32,cy-R*0.18,R*0.16,0,7);g.fill();
      g.strokeStyle='#2b2100';g.lineWidth=2;g.beginPath();g.arc(cx,cy+R*0.12,R*0.4,0.25,Math.PI-0.25);g.stroke();
      g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.arc(cx-R*0.42,cy-R*0.45,R*0.16,0,7);g.fill();
    };
    const stars=()=>{
      for(let y=0;y<H;y++)for(let x=0;x<W;x++){
        if(wall[y][x])continue;
        const c=rows[y][x];
        if(c===undefined||c===' ')continue;
        g.fillStyle='rgba(255,255,255,.05)';
        g.beginPath();g.arc(x*Z+Z*0.2,y*Z+Z*0.25,1.2,0,7);g.fill();
      }
    };

    const draw=()=>{
      g.clearRect(0,0,W*Z,H*Z);
      const bg=g.createLinearGradient(0,0,0,H*Z);
      bg.addColorStop(0,'#1e1740');bg.addColorStop(1,'#14102c');
      g.fillStyle=bg;g.fillRect(0,0,W*Z,H*Z);
      for(let y=0;y<H;y++)for(let x=0;x<W;x++){
        const c=rows[y][x];
        if(wall[y][x]){brick(x,y);continue}
        if(c!==undefined&&c!==' ')floor(x,y);
      }
      stars();
      for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(goal[y][x])goalTile(x,y);
      for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(box.has(y*W+x))crate(x,y,goal[y][x]);
      hero(p%W,Math.floor(p/W));
      if(won){
        g.fillStyle='rgba(10,6,26,.55)';g.fillRect(0,0,W*Z,H*Z);
        g.textAlign='center';g.textBaseline='middle';
        g.font=`${Math.round(Z*1.5)}px sans-serif`;g.fillText('🏆',W*Z/2,H*Z/2-Z*0.35);
        g.font=`bold ${Math.round(Z*0.52)}px sans-serif`;g.fillStyle='#ffd54a';
        g.fillText(`المرحلة ${lvl+1} خلصت`,W*Z/2,H*Z/2+Z*0.75);
        confetti.forEach(c=>{g.globalAlpha=Math.max(0,c.life);g.fillStyle=c.c;g.fillRect(c.x,c.y,4,7)});
        g.globalAlpha=1;
      }
    };

    const boom=()=>{confetti=[];for(let i=0;i<70;i++)confetti.push({x:Math.random()*W*Z,y:-Math.random()*H*Z*0.6,vy:1.6+Math.random()*2.6,vx:(Math.random()-.5)*1.4,c:['#ffd54a','#66bb6a','#4fc3f7','#ff8a65','#ba68c8'][i%5],life:1});};
    const anim=()=>{if(!confetti.length)return;confetti.forEach(c=>{c.y+=c.vy;c.x+=c.vx;c.life-=0.012});confetti=confetti.filter(c=>c.life>0&&c.y<H*Z);draw();if(confetti.length)requestAnimationFrame(anim)};

    const mv=(dx,dy)=>{if(won)return;const x=p%W,y=Math.floor(p/W),nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=W||ny>=H||wall[ny][nx])return;const t=ny*W+nx;const save={p,box:new Set(box),moves};
      if(box.has(t)){const bx=nx+dx,by=ny+dy;if(bx<0||by<0||bx>=W||by>=H||wall[by][bx]||box.has(by*W+bx))return;box.delete(t);box.add(by*W+bx)}
      hist.push(save);p=t;moves++;beep(400,.02);
      if(done()){won=true;beep(900,.2);boom();anim();if(lvl+1>+(localStorage.getItem('fg_soko')||0))localStorage.setItem('fg_soko',Math.min(lvl+1,LV.length-1))}
      msg();draw()};
    listen($('#bl'),'click',()=>mv(-1,0));listen($('#br'),'click',()=>mv(1,0));listen($('#bu'),'click',()=>mv(0,-1));listen($('#bd'),'click',()=>mv(0,1));
    listen($('#un'),'click',()=>{const s=hist.pop();if(s&&!won){p=s.p;box=s.box;moves=s.moves;msg();draw()}});
    listen($('#rs'),'click',start);listen($('#pv'),'click',()=>{if(lvl>0){lvl--;start()}});listen($('#nx'),'click',()=>{if(lvl<LV.length-1&&(won||lvl<+(localStorage.getItem('fg_soko')||0))){lvl++;start()}});
    listen(document,'keydown',e=>{const k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(k){e.preventDefault();mv(...k)}});
    let sx,sy;listen(cv,'touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
    listen(cv,'touchend',e=>{const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<20)return;Math.abs(dx)>Math.abs(dy)?mv(dx>0?1:-1,0):mv(0,dy>0?1:-1)});
    window.__sk=()=>({mv,won:()=>won,moves:()=>moves,box:()=>[...box],p:()=>p,W,H,lvl:()=>lvl,setLvl:v=>{lvl=v},restart:start});
    msg();draw();
  };
  start();
});
