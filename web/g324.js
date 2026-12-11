/* ===== سوليتير الهرم ===== */
add('pyrsol','سوليتير الهرم','🃏','ألعاب كوتشينة','هرم من ٢٨ كارت. شيل كروت الهرم اللي مش مغطية، أي كارتين مجموعهم ١٣ (A=١، J=١١، Q=١٢) والملك (K) بيتشال لوحده. الكارت اللي فوق الكومة تقدر تجوزه مع أي كارت مكشوف. الهدف تفضّي الهرم كله',el=>{
  const W=332,H=316,CW=44,CH=56,OV=28,SY=246;
  const SU=[['♠',0],['♥',1],['♦',1],['♣',0]];
  const RK=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
  let PY=[],WASTE=[],STOCK=[],hist=[],sel=null,msg='',phase='play',solved=0;
  let best=store.get('pyBest',0);

  const mkDeck=()=>{
    const d=[];
    for(let s=0;s<4;s++)for(let v=1;v<=13;v++)d.push({v,s,g:false});
    for(let i=d.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[d[i],d[j]]=[d[j],d[i]]}
    return d;
  };

  const deal=()=>{
    const d=mkDeck();
    PY=[];
    for(let r=0;r<7;r++){
      const row=[];
      for(let c=0;c<=r;c++)row.push(d.pop());
      PY.push(row);
    }
    STOCK=d;WASTE=[];hist=[];sel=null;phase='play';
    msg='اختار كارت مكشوف من الهرم، أو اسحب من الكومة';
  };

  const exposed=(r,c)=>{
    const card=PY[r][c];
    if(!card||card.g)return false;
    if(r===6)return true;
    return PY[r+1][c].g&&PY[r+1][c+1].g;
  };
  const left=()=>PY.reduce((a,row)=>a+row.filter(c=>!c.g).length,0);
  const top=()=>WASTE.length?WASTE[WASTE.length-1]:null;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
      <span style="white-space:nowrap">فاضل <b class="gold" id="pyLeft" style="font-size:18px">28</b></span>
      <span style="white-space:nowrap">حلّيت <b id="pyS" style="font-size:18px">0</b></span>
      <span style="white-space:nowrap">أحسن <b id="pyB" style="font-size:18px">${best||'—'}</b></span></div>
    <div style="display:flex;justify-content:center;margin-top:8px"><canvas id="pyCv" width="${W}" height="${H}" style="width:100%;max-width:${W}px;height:auto;display:block;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:manipulation"></canvas></div>
    <div class="panel" style="text-align:center;font-size:14px;margin-top:8px;min-height:22px" id="pyM">—</div>
    <div class="row" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;max-width:332px;margin:8px auto 0">
      <button class="btn alt" id="pyN" style="font-size:14px;padding:11px">لعبة جديدة</button>
      <button class="btn alt" id="pyU" style="font-size:14px;padding:11px">تراجع</button>
      <button class="btn alt" id="pyD" style="font-size:14px;padding:11px">اسحب كارت</button></div>`;
  const cv=$('#pyCv'),c2=cv.getContext('2d');
  const rrect=(x,y,w,h,r)=>{c2.beginPath();c2.moveTo(x+r,y);c2.arcTo(x+w,y,x+w,y+h,r);c2.arcTo(x+w,y+h,x,y+h,r);c2.arcTo(x,y+h,x,y,r);c2.arcTo(x,y,x+w,y,r);c2.closePath()};

  const cardXY=(r,c)=>{
    const rowW=(r+1)*CW+r*2;
    const x0=(W-rowW)/2;
    return {x:x0+c*(CW+2),y:8+r*OV};
  };
  const drawCard=(x,y,card,up,hi)=>{
    c2.fillStyle=up?'#f7f4ea':'#2b2f52';
    rrect(x,y,CW,CH,6);c2.fill();
    c2.strokeStyle=hi?'#ffd54a':(up?'#00000033':'#ffffff22');
    c2.lineWidth=hi?2.6:1.2;rrect(x,y,CW,CH,6);c2.stroke();
    if(!up)return;
    const red=SU[card.s][1]===1;
    c2.fillStyle=red?'#c62828':'#1a1a1a';
    c2.textAlign='left';c2.textBaseline='top';c2.direction='ltr';
    c2.font='bold 14px system-ui,sans-serif';
    c2.fillText(RK[card.v-1],x+5,y+4);
    c2.font='13px system-ui,sans-serif';
    c2.fillText(SU[card.s][0],x+5,y+21);
    c2.textAlign='center';c2.textBaseline='middle';
    c2.font='bold 20px system-ui,sans-serif';
    c2.fillText(SU[card.s][0],x+CW/2,y+CH-16);
  };

  const paint=()=>{
    c2.clearRect(0,0,W,H);
    const bg=c2.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#123a2c');bg.addColorStop(1,'#0b2018');
    c2.fillStyle=bg;rrect(0,0,W,H,18);c2.fill();
    c2.strokeStyle='rgba(255,255,255,.07)';c2.lineWidth=2;rrect(1,1,W-2,H-2,18);c2.stroke();
    for(let r=0;r<7;r++)for(let c=0;c<=r;c++){
      const card=PY[r][c];
      if(card.g)continue;
      const p=cardXY(r,c);
      const hi=sel&&sel.t==='py'&&sel.r===r&&sel.c===c;
      drawCard(p.x,p.y,card,exposed(r,c),hi);
    }
    const sy=SY,sx=16;
    c2.fillStyle='#2b2f52';rrect(sx,sy,CW,CH,6);c2.fill();
    c2.strokeStyle='#ffffff33';c2.lineWidth=1.2;rrect(sx,sy,CW,CH,6);c2.stroke();
    c2.fillStyle='#ffd54a';c2.textAlign='center';c2.textBaseline='middle';c2.direction='ltr';
    c2.font='bold 20px system-ui,sans-serif';
    c2.fillText(String(STOCK.length),sx+CW/2,sy+CH/2-4);
    c2.font='11px system-ui,sans-serif';c2.fillStyle='#ffffff99';
    c2.fillText('الكومة',sx+CW/2,sy+CH-13);
    const wx=W-16-CW-4;
    if(top()){
      const hi=sel&&sel.t==='w';
      drawCard(wx,sy,top(),true,hi);
    }else{
      c2.strokeStyle='#ffffff2a';c2.lineWidth=1.4;c2.setLineDash([6,5]);
      rrect(wx,sy,CW,CH,6);c2.stroke();c2.setLineDash([]);
      c2.fillStyle='#ffffff55';c2.font='11px system-ui,sans-serif';c2.textAlign='center';c2.textBaseline='middle';
      c2.fillText('المقلوب',wx+CW/2,sy+CH/2);
    }
    $('#pyLeft').textContent=left();
    $('#pyS').textContent=solved;
    $('#pyB').textContent=best||'—';
    if(phase==='end'){
      $('#pyM').innerHTML='برافو! فضّيت الهرم 🎉<br><button class="btn" id="pyAgain" style="margin-top:10px;font-size:16px;padding:12px 22px">لعبة جديدة</button>';
      const b=$('#pyAgain');if(b)b.onclick=()=>newGame();
    }else if(phase==='stuck'){
      $('#pyM').innerHTML='خلصت الكروت ومش قادر تكمل<br><button class="btn" id="pyAgain" style="margin-top:10px;font-size:16px;padding:12px 22px">لعبة جديدة</button>';
      const b=$('#pyAgain');if(b)b.onclick=()=>newGame();
    }else $('#pyM').textContent=msg;
  };

  const checkWin=()=>{
    if(left()===0){
      solved++;
      if(solved>best){best=solved;store.set('pyBest',best)}
      phase='end';msg='فضّيت الهرم!';
      return true;
    }
    if(!STOCK.length&&left()>0){
      let any=false;
      for(let r=0;r<7&&!any;r++)for(let c=0;c<=r&&!any;c++){
        const card=PY[r][c];
        if(card.g||!exposed(r,c))continue;
        if(card.v===13)any=true;
        else if(top()&&card.v+top().v===13)any=true;
      }
      if(!any){phase='stuck';msg='خلصت الكروت ومش قادر تكمل'}
    }
    return false;
  };

  const removeCard=(r,c)=>{PY[r][c].g=true};

  const tapPy=(r,c)=>{
    if(phase!=='play')return false;
    const card=PY[r][c];
    if(!card||card.g){msg='الكارت ده اتشال';paint();return false}
    if(!exposed(r,c)){msg='الكارت ده مغطي — شيل اللي تحته الأول';paint();return false}
    if(sel&&sel.t==='w'){
      const w=top();
      if(w&&w.v+card.v===13){
        hist.push({t:'pw',r,c});
        WASTE.pop();removeCard(r,c);sel=null;msg='اتشالوا مع بعض';
        checkWin();paint();return true;
      }
      sel=null;msg='مجموعهم مش ١٣';paint();return false;
    }
    if(sel&&sel.t==='py'){
      const a=PY[sel.r][sel.c];
      if(sel.r===r&&sel.c===c){sel=null;msg='شيلت الاختيار';paint();return false}
      if(a.v+card.v===13){
        hist.push({t:'pp',r1:sel.r,c1:sel.c,r2:r,c2:c});
        removeCard(sel.r,sel.c);removeCard(r,c);sel=null;msg='اتشالوا مع بعض';
        checkWin();paint();return true;
      }
      sel={t:'py',r,c};msg='مجموعهم مش ١٣ — اخترت كارت تاني';paint();return false;
    }
    if(card.v===13){
      hist.push({t:'pk',r,c});
      removeCard(r,c);sel=null;msg='الملك اتشال لوحده';
      checkWin();paint();return true;
    }
    sel={t:'py',r,c};msg='اختار كارت تاني مجموعهم ١٣';paint();return true;
  };

  const tapWaste=()=>{
    if(phase!=='play')return false;
    if(!top()){msg='الكومة فاضية';paint();return false}
    if(sel&&sel.t==='py'){sel=null;msg='شيلت الاختيار';paint();return false}
    sel=sel&&sel.t==='w'?null:{t:'w'};
    msg=sel?'اختار كارت من الهرم مجموعه ١٣':'شيلت الاختيار';
    paint();return true;
  };

  const drawStock=()=>{
    if(phase!=='play')return false;
    if(!STOCK.length){msg='مفيش كروت في الكومة';paint();return false}
    WASTE.push(STOCK.pop());hist.push({t:'d'});
    sel=null;msg='سحبت كارت — تقدر تجوزه مع كارت مكشوف';
    checkWin();paint();return true;
  };

  const undo=()=>{
    if(phase==='end')return false;
    const h=hist.pop();
    if(!h){msg='مفيش حاجة أرجعها';paint();return false}
    if(h.t==='pp'){PY[h.r1][h.c1].g=false;PY[h.r2][h.c2].g=false;msg='رجعت الكارتين'}
    else if(h.t==='pk'){PY[h.r][h.c].g=false;msg='رجعت الملك'}
    else if(h.t==='pw'){PY[h.r][h.c].g=false;STOCK.push(WASTE.pop());msg='رجعت الكارتين'}
    else if(h.t==='d'){STOCK.push(WASTE.pop());msg='رجعت الكارت للكومة'}
    if(phase==='stuck')phase='play';
    sel=null;paint();return true;
  };

  const newGame=()=>{deal();paint();return true};

  cv.addEventListener('pointerdown',e=>{
    const rc=cv.getBoundingClientRect();
    const x=(e.clientX-rc.left)*(W/rc.width),y=(e.clientY-rc.top)*(H/rc.height);
    const sy=SY;
    if(y>=sy&&y<=sy+CH){
      if(x>=16&&x<=16+CW){drawStock();return}
      if(x>=W-16-CW-4&&x<=W-16-4){tapWaste();return}
    }
    for(let r=6;r>=0;r--)for(let c=r;c>=0;c--){
      const card=PY[r][c];
      if(card.g)continue;
      const p=cardXY(r,c);
      if(x>=p.x&&x<=p.x+CW&&y>=p.y&&y<=p.y+CH){tapPy(r,c);return}
    }
  });
  $('#pyN').onclick=()=>newGame();
  $('#pyU').onclick=()=>undo();
  $('#pyD').onclick=()=>drawStock();

  el.__py={st:()=>({PY:PY.map(row=>row.map(c=>({v:c.v,s:c.s,g:c.g}))),WASTE:WASTE.map(c=>({v:c.v,s:c.s})),STOCK:STOCK.map(c=>({v:c.v,s:c.s})),sel,msg,phase,solved,best,hist:hist.length,left:left()}),
    tapPy:(r,c)=>tapPy(r,c),
    tapWaste:()=>tapWaste(),
    draw:()=>drawStock(),
    undo:()=>undo(),
    exposed:(r,c)=>exposed(r,c),
    newG:()=>newGame(),
    clear:()=>{for(let r=0;r<7;r++)for(let c=0;c<=r;c++)PY[r][c].g=true;checkWin();paint();return phase},
    solvePairs:()=>{let g=0;
      while(left()>0&&g++<400){
        let did=false;
        for(let r=6;r>=0&&!did;r--)for(let c=r;c>=0&&!did;c--){
          const a=PY[r][c];
          if(a.g||!exposed(r,c))continue;
          if(a.v===13){hist.push({t:'pk',r,c});removeCard(r,c);did=true;break}
          for(let r2=0;r2<7&&!did;r2++)for(let c2=0;c2<=r2&&!did;c2++){
            const b=PY[r2][c2];
            if(b.g||(r2===r&&c2===c)||!exposed(r2,c2))continue;
            if(a.v+b.v===13){hist.push({t:'pp',r1:r,c1:c,r2,c2});removeCard(r,c);removeCard(r2,c2);did=true}
          }
        }
        if(!did)break;
      }
      checkWin();paint();return left()===0}};

  deal();paint();
});
