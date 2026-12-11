/* ===== بينجو ===== */
add('bingo','بينجو','🔔','ألعاب حظ','الأرقام بتتنادى، علّم على كارتك، وكمّل صف أو عمود',el=>{
  const ok=alive();
  const start=()=>{
    const W=332,PAD=10,GAP=4,TW=(W-PAD*2-GAP*4)/5,HY=96,CH=34;
    const H=HY+CH+5*(TW+GAP)+8;
    const LETTERS=['B','I','N','G','O'];
    const RANGES=[[1,15],[16,30],[31,45],[46,60],[61,75]];
    const colNums=RANGES.map(([lo,hi])=>{const pool=[];for(let n=lo;n<=hi;n++)pool.push(n);return shuffle(pool).slice(0,5)});
    const vals=Array.from({length:5},(_,r)=>Array.from({length:5},(_,c)=>colNums[c][r]));
    vals[2][2]=0;
    let marked=Array.from({length:5},()=>Array(5).fill(false));
    marked[2][2]=true;
    const deck=shuffle(Array.from({length:75},(_,i)=>i+1));
    let idx=0,calls=0,last=null,won=false,lost=false,winLine=null,pop=null,shake=null,tLeft=2600;
    const called=new Set();
    const MODE=store.get('bgomode','line')==='full'?'full':'line';
    const bestKey=MODE==='full'?'bgofull':'bgobest';
    const best=store.get(bestKey,0);
    const modeWord=()=>MODE==='full'?'كارت كامل':'بينجو';
    el.innerHTML=`<div id="bgcard" class="panel pop" style="display:none"></div>`+
      `<div class="row" style="justify-content:center;margin-bottom:8px"><button class="tab ${MODE==='line'?'on':''}" data-bm="line">خط واحد</button><button class="tab ${MODE==='full'?'on':''}" data-bm="full">كارت كامل</button></div>`+
      `<div class="panel" style="padding:9px 10px;text-align:center"><div id="bgm" style="min-height:22px;font-size:15px;color:#e8e2ff">استنى النداء وعلّم على الرقم في كارتك</div>`+
      `<div class="muted" id="bgbes" style="font-size:12px">أقل نداءات ${MODE==='full'?'لكارت كامل':'لبينجو (خط)'}: <b class="gold">${best||'لسه'}</b></div>`+
      `<div id="bgprog" style="margin-top:7px;height:5px;background:#ffffff1a;border-radius:3px;overflow:hidden"><i id="bgpi" style="display:block;height:100%;width:100%;background:linear-gradient(90deg,#ffd54a,#e8a200)"></i></div></div>`+
      `<div style="display:flex;justify-content:center"><canvas id="bgcv" width="${W}" height="${Math.round(H)}" style="width:100%;max-width:${W}px;height:auto;display:block;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:manipulation"></canvas></div>`+
      `<div id="bgstrip" style="margin-top:10px;text-align:center;min-height:26px"></div>`+
      `<button class="btn alt" id="bgn" style="margin-top:10px">كارت جديد</button>`;
    const cv=$('#bgcv'),c2=cv.getContext('2d');
    const rr=(x,y,w,h,r)=>{c2.beginPath();c2.moveTo(x+r,y);c2.arcTo(x+w,y,x+w,y+h,r);c2.arcTo(x+w,y+h,x,y+h,r);c2.arcTo(x,y+h,x,y,r);c2.arcTo(x,y,x+w,y,r);c2.closePath()};
    const cx=c=>PAD+c*(TW+GAP), cy=r=>HY+CH+r*(TW+GAP);
    const popS=(r,c)=>{if(!pop||pop.r!==r||pop.c!==c)return 1;return 1+0.16*Math.sin(Math.PI*pop.f/5)};
    const shakeX=(r,c)=>{if(!shake||shake.r!==r||shake.c!==c)return 0;return Math.sin(shake.f*1.7)*4*(1-shake.f/6)};
    const paint=()=>{
      c2.clearRect(0,0,W,H);
      const bg=c2.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#241c48');bg.addColorStop(1,'#120f27');c2.fillStyle=bg;rr(0,0,W,H,18);c2.fill();
      c2.strokeStyle='rgba(255,255,255,.07)';c2.lineWidth=2;rr(1,1,W-2,H-2,18);c2.stroke();
      c2.fillStyle='rgba(255,255,255,.06)';rr(PAD,10,W-PAD*2,74,14);c2.fill();
      const bx=PAD+42,by=47,br=28;
      const ball=c2.createRadialGradient(bx-br*0.35,by-br*0.4,br*0.12,bx,by,br);
      ball.addColorStop(0,'#fff3b0');ball.addColorStop(.5,'#e8b923');ball.addColorStop(1,'#a8760a');
      c2.fillStyle=ball;c2.beginPath();c2.arc(bx,by,br,0,7);c2.fill();
      c2.strokeStyle='#8a5e08';c2.lineWidth=2;c2.stroke();
      c2.fillStyle='rgba(255,255,255,.32)';c2.beginPath();c2.ellipse(bx-br*0.32,by-br*0.38,br*0.3,br*0.16,-0.6,0,7);c2.fill();
      c2.textAlign='center';c2.textBaseline='middle';
      if(last){
        c2.fillStyle='#5a3d05';c2.font='bold 15px system-ui,sans-serif';c2.direction='ltr';c2.fillText(LETTERS[Math.floor((last-1)/15)],bx,by-12);
        c2.fillStyle='#3d2903';c2.font='bold 24px system-ui,sans-serif';c2.fillText(String(last),bx,by+8);
      }else{
        c2.fillStyle='#5a3d05';c2.font='bold 22px system-ui,sans-serif';c2.direction='ltr';c2.fillText('?',bx,by+1);
      }
      c2.textAlign='right';c2.direction='rtl';c2.fillStyle='#f0eaff';c2.font='bold 15px system-ui,sans-serif';
      c2.fillText(won?'بينجو':(lost?'خلص النداء':'آخر نداء'),W-PAD-12,28);
      c2.fillStyle='#b9aee0';c2.font='bold 13px system-ui,sans-serif';
      c2.fillText('نداء '+calls+' من 75',W-PAD-12,50);
      c2.fillStyle='#8f86b8';c2.font='11px system-ui,sans-serif';
      const mc=marked.reduce((a,row)=>a+row.filter(Boolean).length,0);
      c2.fillText('علّمت '+mc+' من 25',W-PAD-12,68);
      for(let c=0;c<5;c++){c2.fillStyle='#ffd54a';c2.font='bold 17px system-ui,sans-serif';c2.textAlign='center';c2.direction='ltr';c2.fillText(LETTERS[c],cx(c)+TW/2,HY+CH/2)}
      for(let r=0;r<5;r++)for(let c=0;c<5;c++){
        const v=vals[r][c],on=marked[r][c],isFree=(r===2&&c===2);
        const x=cx(c)+shakeX(r,c),y=cy(r),s=popS(r,c);
        c2.save();if(s!==1){const mx=x+TW/2,my=y+TW/2;c2.translate(mx,my);c2.scale(s,s);c2.translate(-mx,-my)}
        if(on){
          const g2=c2.createLinearGradient(x,y,x,y+TW);
          if(isFree){g2.addColorStop(0,'#f2d47c');g2.addColorStop(1,'#dc9c00')}
          else{g2.addColorStop(0,'#4caf50');g2.addColorStop(1,'#1f6b36')}
          c2.fillStyle=g2;rr(x,y,TW,TW,TW*0.18);c2.fill();
          c2.fillStyle='rgba(255,255,255,.18)';rr(x+TW*0.1,y+TW*0.08,TW*0.8,TW*0.22,TW*0.1);c2.fill();
        }else{
          c2.fillStyle='rgba(255,255,255,.07)';rr(x,y,TW,TW,TW*0.18);c2.fill();
          const hint=called.has(v);
          c2.strokeStyle=hint?'rgba(255,213,74,.85)':'rgba(255,255,255,.16)';c2.lineWidth=hint?2.5:1.5;rr(x+1,y+1,TW-2,TW-2,TW*0.18);c2.stroke();
        }
        c2.textAlign='center';c2.textBaseline='middle';c2.direction='ltr';
        if(isFree){c2.fillStyle=on?'#4a3300':'#cfc7e6';c2.font='bold 12px system-ui,sans-serif';c2.direction='rtl';c2.fillText('مجاني',x+TW/2,y+TW/2)}
        else{c2.fillStyle=on?'#ffffff':'#f0eaff';c2.font='bold '+Math.round(TW*0.42)+'px system-ui,sans-serif';c2.fillText(String(v),x+TW/2,y+TW/2+1)}
        c2.restore();
      }
      if(winLine){
        c2.strokeStyle='rgba(255,213,74,.95)';c2.lineWidth=3;c2.shadowColor='#ffd54a';c2.shadowBlur=14;
        winLine.forEach(([r,c])=>{rr(cx(c)+1.5,cy(r)+1.5,TW-3,TW-3,TW*0.18);c2.stroke()});
        c2.shadowBlur=0;
      }
    };
    const lines=[];
    for(let r=0;r<5;r++)lines.push([[r,0],[r,1],[r,2],[r,3],[r,4]]);
    for(let c=0;c<5;c++)lines.push([[0,c],[1,c],[2,c],[3,c],[4,c]]);
    lines.push([[0,0],[1,1],[2,2],[3,3],[4,4]]);
    lines.push([[0,4],[1,3],[2,2],[3,1],[4,0]]);
    const foundLine=()=>lines.find(L=>L.every(([r,c])=>marked[r][c]))||null;
    const fullHouse=()=>marked.every(row=>row.every(Boolean));
    const isWin=()=>MODE==='full'?fullHouse():!!foundLine();
    const strip=()=>{
      const e=$('#bgstrip');if(!e)return;
      const list=[...called].filter(v=>v>=1).reverse().slice(0,12);
      const leftN=Math.max(0,75-idx);
      const head='<div style="font-size:11px;opacity:.65;margin-bottom:3px">آخر النداءات · فاضل <b class="gold">'+leftN+'</b> رقم في السحب</div>';
      if(!list.length){e.innerHTML=head+'<span class="muted" style="font-size:12px">لسه مفيش نداءات</span>';return}
      e.innerHTML=head+list.map(v=>'<span style="display:inline-block;background:#ffffff14;border:1px solid #ffffff1f;border-radius:8px;padding:2px 7px;margin:2px;font-size:12px;direction:ltr">'+LETTERS[Math.floor((v-1)/15)]+v+'</span>').join('');
    };
    const msg=t=>{$('#bgm').innerHTML=t};
    const endCard=(kind)=>{
      const ce=$('#bgcard');if(!ce)return;
      const nowBest=store.get(bestKey,0);
      const title=kind==='win'?modeWord():'خلصت النداءات';
      const sub=kind==='win'?('في '+calls+' نداء'):('مقدرتش تكمّل '+(MODE==='full'?'الكارت':'خط')+' في 75 نداء');
      ce.style.display='block';
      ce.innerHTML=`<div id="bgcardin" style="padding:12px;text-align:center">
        <div style="font-size:22px;font-weight:800">${title}</div>
        <div style="font-size:13px;opacity:.88;margin-top:4px">${sub}</div>
        <div style="font-size:12px;opacity:.8;margin-top:6px">أقل نداءات ${MODE==='full'?'لكارت كامل':'لبينجو'}: <b class="gold">${nowBest||'لسه'}</b></div>
        <div style="display:flex;gap:8px;margin-top:10px"><button class="btn" id="bnw2" style="flex:1 1 0;white-space:nowrap;font-size:13px">كارت جديد</button><button class="btn alt" id="bmw" style="flex:1 1 0;white-space:nowrap;font-size:13px">الوضع التاني</button></div>
      </div>`;
      const nb=$('#bnw2');if(nb)nb.onclick=()=>openGame('bingo');
      const mb=$('#bmw');if(mb)mb.onclick=()=>{store.set('bgomode',MODE==='full'?'line':'full');openGame('bingo')};
      try{ce.scrollIntoView({block:'center'})}catch(e){}
    };
    const win=()=>{won=true;calls=Math.max(calls,1);winLine=MODE==='full'?null:foundLine();
      const prev=store.get(bestKey,0);
      const nb=!prev||calls<prev;
      if(nb)store.set(bestKey,calls);
      msg('<b class="good">'+modeWord()+' في '+calls+' نداء'+(nb?' — رقم قياسي':'')+'</b>');
      const be=$('#bgbes');if(be)be.innerHTML='أقل نداءات '+(MODE==='full'?'لكارت كامل':'لبينجو (خط)')+': <b class="gold">'+(store.get(bestKey,0)||'لسه')+'</b>';
      beep(950,.25);if(MODE==='full')setTimeout(()=>beep(1200,.2),160);paint();strip();endCard('win')};
    const tapCell=(r,c)=>{
      if(won||lost||r<0||r>4||c<0||c>4)return false;
      if(r===2&&c===2)return false;
      if(marked[r][c])return false;
      const v=vals[r][c];
      if(!called.has(v)){
        shake={r,c,f:0};let f=0;
        const st=()=>{shake.f=f;paint();f++;if(f<=6)later(16,st);else{shake=null;paint()}};st();
        beep(220,.06);return false;
      }
      marked[r][c]=true;beep(680,.06);
      pop={r,c,f:0};let f=0;
      const st=()=>{pop.f=f;paint();f++;if(f<=5)later(16,st);else{pop=null;paint();if(isWin())win()}};st();
      return true;
    };
    const nextBall=()=>{
      if(won||lost)return null;
      if(idx>=deck.length){lost=true;msg('<b class="bad">خلصت النداءات من غير ما تكمّل</b>');strip();paint();endCard('out');return null}
      const v=deck[idx++];called.add(v);last=v;calls=idx;tLeft=2600;beep(520,.05);paint();strip();return v;
    };
    const bar=()=>{if(won||lost||!el.isConnected)return;
      tLeft-=100;if(tLeft<0)tLeft=0;
      const e=$('#bgpi');if(e)e.style.width=Math.max(0,Math.round(tLeft/2600*100))+'%';
      later(100,bar)};
    cv.addEventListener('click',e=>{const q=cv.getBoundingClientRect();
      const x=(e.clientX-q.left)*(W/q.width),y=(e.clientY-q.top)*(H/q.height);
      const c=Math.floor((x-PAD)/(TW+GAP)),r=Math.floor((y-HY-CH)/(TW+GAP));
      tapCell(r,c)});
    $$('[data-bm]',el).forEach(b=>b.onclick=()=>{store.set('bgomode',b.dataset.bm);openGame('bingo')});
    $('#bgn').onclick=()=>openGame('bingo');
    every(2600,()=>{if(ok())nextBall()});
    window.__bg=()=>({vals:()=>vals,marked:()=>marked,called:()=>[...called],last:()=>last,calls:()=>calls,win:()=>won,lost:()=>lost,draw:nextBall,mark:tapCell,mode:()=>MODE,bestKey,isWin,
      card:()=>!!$('#bgcardin'),prog:()=>{const e=$('#bgpi');return e?e.style.width:''},left:()=>Math.max(0,75-idx),
      setCalled:a=>{a.forEach(v=>called.add(v));paint();strip()},canvas:()=>cv.width,line:()=>winLine});
    paint();strip();bar();
  };
  start();
});

