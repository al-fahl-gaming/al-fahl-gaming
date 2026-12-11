/* ===== حرب السفن (Battleship) ===== */
add('ships','حرب السفن','🚢','ألعاب ذكاء','اغرق أسطول الكمبيوتر قبل ما يغرق أسطولك',el=>{
  const N=8,SZ=[4,3,3,2,2];
  const start=()=>{
    const place=()=>{const g=Array.from({length:N},()=>Array(N).fill(0));const ships=[];SZ.forEach((s,id)=>{for(;;){const h=Math.random()<.5,r=Math.floor(Math.random()*N),c=Math.floor(Math.random()*N);const cells=[];let okk=true;for(let i=0;i<s;i++){const rr=h?r:r+i,cc=h?c+i:c;if(rr>=N||cc>=N||g[rr][cc]){okk=false;break}cells.push([rr,cc])}if(okk){cells.forEach(([a,b])=>g[a][b]=id+1);ships.push({cells,hit:0});break}}});return{g,ships}};
    const me=place(),ai=place();const shotsMe=Array.from({length:N},()=>Array(N).fill(0)),shotsAi=Array.from({length:N},()=>Array(N).fill(0));
    let turn=1,over=false,msg='دورك: اضرب خانة في بحر العدو',myShots=0,aiShots=0,cardInfo=null;
    const plD=n=>n===0?'ولا ضربة':n===1?'ضربة واحدة':n===2?'ضربتين':(n<=10?n+' ضربات':n+' ضربة');
    const plM=n=>n===0?'ولا مرة':n===1?'مرة واحدة':n===2?'مرتين':(n<=10?n+' مرات':n+' مرة');
    const hunt=[];
    const sunkAll=p=>p.ships.every(s=>s.hit===s.cells.length);
    const sunkCount=p=>p.ships.filter(s=>s.hit===s.cells.length).length;
    const fire=(p,sh,r,c)=>{if(sh[r][c])return null;const id=p.g[r][c];if(!id){sh[r][c]=1;return{k:'miss',n:0}}sh[r][c]=2;const s=p.ships[id-1];s.hit++;return s.hit===s.cells.length?{k:'sunk',n:s.cells.length}:{k:'hit',n:0}};
    el.innerHTML='<div id="shcard" class="panel pop" style="display:none"></div>'
      +'<div class="panel" style="text-align:center;padding:8px 6px" id="shhud"><div style="font-size:12.5px">سفن العدو الفاضلة <b id="shleft">5</b> من 5</div><div id="shpips" style="display:flex;gap:5px;justify-content:center;margin:5px 0 4px"></div><div style="font-size:12.5px">ضرباتك <b id="shmy">0</b> · ضربات الكمبيوتر <b id="shai">0</b></div></div>'
      +'<div class="panel" style="text-align:center;padding:7px 8px"><span id="shm"></span></div>'
      +'<div class="muted" style="text-align:center">بحر العدو (اضرب هنا)</div><div style="display:flex;justify-content:center"><canvas id="ecv" width="320" height="320" style="width:100%;max-width:320px;height:auto;display:block;touch-action:manipulation"></canvas></div>'
      +'<div class="muted" style="text-align:center;margin-top:8px">أسطولك</div><div style="display:flex;justify-content:center"><canvas id="mcv" width="200" height="200" style="width:100%;max-width:200px;height:auto;display:block"></canvas></div>'
      +'<div class="row" style="justify-content:center;margin-top:8px"><button class="btn sm" id="nw">لعبة جديدة</button></div>';
    const ec=$('#ecv',el),mc=$('#mcv',el),eg=ec.getContext('2d'),mg=mc.getContext('2d');let fx=null;
    const sea=(sz)=>{const o=document.createElement('canvas');o.width=o.height=sz;const g=o.getContext('2d');const gr=g.createLinearGradient(0,0,0,sz);gr.addColorStop(0,'#1976d2');gr.addColorStop(1,'#0a3d7a');g.fillStyle=gr;g.fillRect(0,0,sz,sz);
      g.strokeStyle='rgba(255,255,255,.08)';g.lineWidth=1.5;for(let y=6;y<sz;y+=12){g.beginPath();for(let x=0;x<=sz;x+=6)g.lineTo(x,y+Math.sin(x*0.15+y)*2);g.stroke()}
      const cs=sz/N;g.strokeStyle='rgba(255,255,255,.28)';g.lineWidth=1;for(let i=0;i<=N;i++){g.beginPath();g.moveTo(i*cs,0);g.lineTo(i*cs,sz);g.stroke();g.beginPath();g.moveTo(0,i*cs);g.lineTo(sz,i*cs);g.stroke()}return o};
    const BE=sea(320),BM=sea(200);
    const hull=(g,cells,cs,col)=>{const r0=Math.min(...cells.map(x=>x[0])),r1=Math.max(...cells.map(x=>x[0])),c0=Math.min(...cells.map(x=>x[1])),c1=Math.max(...cells.map(x=>x[1]));
      const x=c0*cs+cs*0.1,y=r0*cs+cs*0.15,w=(c1-c0+1)*cs-cs*0.2,h=(r1-r0+1)*cs-cs*0.3;const hz=r1===r0;
      const X=hz?x:c0*cs+cs*0.18,Y=hz?r0*cs+cs*0.18:r0*cs+cs*0.1,W=hz?w:(1)*cs-cs*0.36,H=hz?cs-cs*0.36:(r1-r0+1)*cs-cs*0.2;
      g.save();g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.roundRect(X+2,Y+3,W,H,Math.min(W,H)*0.45);g.fill();
      const gr=hz?g.createLinearGradient(0,Y,0,Y+H):g.createLinearGradient(X,0,X+W,0);gr.addColorStop(0,col[0]);gr.addColorStop(1,col[1]);g.fillStyle=gr;g.beginPath();g.roundRect(X,Y,W,H,Math.min(W,H)*0.45);g.fill();
      g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=1.2;g.stroke();
      g.fillStyle='rgba(255,255,255,.35)';const cn=hz?[X+W*0.35,Y+H/2]:[X+W/2,Y+H*0.35];g.beginPath();g.arc(cn[0],cn[1],Math.min(W,H)*0.2,0,7);g.fill();g.restore()};
    const flame=(g,x,y,cs)=>{const gr=g.createRadialGradient(x,y,1,x,y,cs*0.42);gr.addColorStop(0,'#fff59d');gr.addColorStop(0.4,'#ff9800');gr.addColorStop(1,'rgba(211,47,47,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,cs*0.42,0,7);g.fill();g.fillStyle='#b71c1c';g.beginPath();g.arc(x,y,cs*0.1,0,7);g.fill()};
    const missM=(g,x,y,cs)=>{g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=1.5;g.beginPath();g.arc(x,y,cs*0.18,0,7);g.stroke();g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.arc(x,y,cs*0.07,0,7);g.fill()};
    const board=(g,bg,sz,p,sh,own)=>{const cs=sz/N;g.clearRect(0,0,sz,sz);g.drawImage(bg,0,0);
      p.ships.forEach(s=>{if(own||s.hit===s.cells.length)hull(g,s.cells,cs,own?['#cfd8dc','#78909c']:['#455a64','#263238'])});
      for(let r=0;r<N;r++)for(let c=0;c<N;c++){const v=sh[r][c];if(!v)continue;const x=c*cs+cs/2,y=r*cs+cs/2;if(v===2)flame(g,x,y,cs);else missM(g,x,y,cs)}
      if(fx&&fx.own===own){const t=fx.f/14,x=fx.c*cs+cs/2,y=fx.r*cs+cs/2;g.strokeStyle=fx.k==='miss'?'rgba(255,255,255,'+(1-t)+')':'rgba(255,200,60,'+(1-t)+')';g.lineWidth=3*(1-t)+0.5;g.beginPath();g.arc(x,y,cs*(0.2+t*0.9),0,7);g.stroke()}};
    const paint=()=>{board(eg,BE,320,ai,shotsMe,false);board(mg,BM,200,me,shotsAi,true)};
    const flash=(r,c,k,own)=>{fx={r,c,k,own,f:0};const st=()=>{if(!fx)return;fx.f++;if(fx.f>=14){fx=null;paint();return}paint();later(16,st)};later(16,st)};
    const hud=()=>{const l=$('#shleft',el),m=$('#shmy',el),a=$('#shai',el),pp=$('#shpips',el);
      if(l)l.textContent=5-sunkCount(ai);
      if(m)m.textContent=myShots;
      if(a)a.textContent=aiShots;
      if(pp)pp.innerHTML=ai.ships.map(s=>{const dead=s.hit===s.cells.length;return '<span class="shp" style="width:15px;height:15px;border-radius:50%;border:1.5px solid '+(dead?'rgba(255,255,255,.18)':'#ffd54a')+';background:'+(dead?'rgba(255,255,255,.06)':'rgba(255,213,74,.35)')+'"></span>'}).join('')};
    const draw=()=>{const e=$('#shm',el);if(e)e.textContent=msg;paint();hud()};
    const endGame=(win)=>{over=true;turn=0;
      const best0=store.get('shbest',0);let best=best0;
      if(win&&(!best0||myShots<best0)){best=myShots;store.set('shbest',myShots)}
      const w0=+(store.get('shwin',0)||0),l0=+(store.get('shloss',0)||0);
      const w=w0+(win?1:0),l=l0+(win?0:1);
      try{store.set('shwin',w);store.set('shloss',l)}catch(e){}
      const c=$('#shcard',el);if(!c){draw();return}
      const l1=win?('غرقت أسطول العدو كله في '+plD(myShots)):'الكمبيوتر غرق أسطولك';
      const l2='ضرباتك '+myShots+' · ضربات الكمبيوتر '+aiShots;
      const l3=win?('أقل ضربات لك: '+best):('غرقت من سفنك '+sunkCount(me)+' من 5');
      const l4='حصيلتك: كسبت '+plM(w)+' وخسرت '+plM(l);
      cardInfo={t:win?'كسبت!':'خسرت',l1:l1,l2:l2,l3:l3,l4:l4,s:l1+' · '+l2+' · '+l3+' · '+l4};
      c.className='panel pop';
      c.style.display='';
      c.style.cssText='margin:0 0 8px;text-align:center;padding:12px 8px';
      c.innerHTML='<div style="font-size:20px;font-weight:800;color:'+(win?'#69f0ae':'#ff8a80')+'">'+cardInfo.t+'</div>'
        +'<div style="font-size:15px;margin-top:6px">'+l1+'</div>'
        +'<div style="font-size:13.5px;margin-top:3px">'+l2+'</div>'
        +'<div style="font-size:12.5px;color:#bda9ff;margin-top:3px">'+l3+'</div>'
        +'<div style="font-size:12.5px;color:#bda9ff;margin-top:2px">'+l4+'</div>'
        +'<div style="display:flex;gap:8px;margin-top:12px">'
        +'<button class="btn" id="shnw" style="flex:1 1 0;white-space:nowrap;font-size:15px;padding:11px">العب تاني</button>'
        +'<button class="btn alt" id="shsh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:11px">شارك نتيجتك</button>'
        +'</div>';
      const nb=$('#shnw',el);if(nb)nb.onclick=()=>start();
      const sb=$('#shsh',el);if(sb)sb.onclick=()=>shareResult('ships','حرب السفن · '+cardInfo.s);
      draw();
      try{c.scrollIntoView({block:'center'})}catch(e){}};
    listen(ec,'click',e=>{const k=ec.getBoundingClientRect();const x=(e.clientX-k.left)*320/k.width,y=(e.clientY-k.top)*320/k.height;const c=Math.floor(x/40),r=Math.floor(y/40);if(r>=0&&c>=0&&r<N&&c<N)tapE(r,c)});
    listen($('#nw'),'click',start);
    const tapE=(r,c)=>{if(over||turn!==1)return;const res=fire(ai,shotsMe,r,c);if(!res)return;
      myShots++;beep(res.k==='miss'?250:700,.08);
      msg=res.k==='miss'?'ماء':(res.k==='sunk'?('غرقت سفينة '+res.n+' خانات!'):'إصابة!');
      flash(r,c,res.k,false);
      if(sunkAll(ai)){endGame(true);return}
      turn=0;draw();later(700,aiMove)};
    const aiMove=()=>{if(over)return;let r,c;while(hunt.length){[r,c]=hunt.pop();if(!shotsAi[r][c])break;r=-1}
      if(r===undefined||r<0||shotsAi[r][c]){const opts=[];for(let a=0;a<N;a++)for(let b=0;b<N;b++)if(!shotsAi[a][b]&&(a+b)%2===0)opts.push([a,b]);if(!opts.length)for(let a=0;a<N;a++)for(let b=0;b<N;b++)if(!shotsAi[a][b])opts.push([a,b]);[r,c]=opts[Math.floor(Math.random()*opts.length)]}
      const res=fire(me,shotsAi,r,c);if(!res){turn=1;draw();return}
      aiShots++;flash(r,c,res.k,true);
      if(res.k==='hit'){for(const[dr,dc]of[[1,0],[-1,0],[0,1],[0,-1]]){const a=r+dr,b=c+dc;if(a>=0&&b>=0&&a<N&&b<N&&!shotsAi[a][b])hunt.push([a,b])}}if(res.k==='sunk')hunt.length=0;
      if(sunkAll(me)){endGame(false);return}
      msg=(res.k==='miss'?'الكمبيوتر ضرب وفوّت':'الكمبيوتر أصاب سفينتك!')+' · دورك';turn=1;draw()};
    window.__sh=()=>({ai,me,shotsMe,shotsAi,tapE,over:()=>over,turn:()=>turn,msg:()=>msg,
      myShots:()=>myShots,aiShots:()=>aiShots,sunkEnemy:()=>sunkCount(ai),sunkMine:()=>sunkCount(me),
      total:()=>ai.ships.reduce((a,s)=>a+s.cells.length,0),end:endGame,
      card:()=>{const c=$('#shcard',el);return !!(c&&c.style.display!=='none')},
      cardText:()=>{const c=$('#shcard',el);return c?c.textContent.replace(/\s+/g,' ').trim():''},
      tally:()=>[+(store.get('shwin',0)||0),+(store.get('shloss',0)||0)]});
    draw();
  };
  start();
});
