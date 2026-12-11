/* ===== سبعات ===== */
add('sevens','سبعات','🃏','ألعاب كوتشينة','لعبة السبعات ضد ٢ كمبيوتر: ابدأ بالسبعة وكمّل الورق لفوق وتحت، وأول واحد يخلّص ورقه يكسب',el=>{
  const SU=['♠','♥','♦','♣'],RK=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
  const deal=()=>{const d=[];for(let s=0;s<4;s++)for(let r=1;r<=13;r++)d.push({s,r});for(let i=d.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[d[i],d[j]]=[d[j],d[i]]}
    const h=[[],[],[]];d.forEach((c,i)=>h[i%3].push(c));return h};
  const can=(lay,c)=>lay[c.s].lo===null?c.r===7:(c.r===lay[c.s].lo-1||c.r===lay[c.s].hi+1);
  const put=(lay,c)=>{const L=lay[c.s];if(L.lo===null){L.lo=L.hi=7}else if(c.r<L.lo)L.lo=c.r;else L.hi=c.r};
  const newLay=()=>[0,1,2,3].map(()=>({lo:null,hi:null}));
  const nm=p=>p===0?'أنت':'الكمبيوتر '+p;

  const W=330,BP=8,SUITX=24,CW=21,CH=30,CG=1.6,HW=34,HH=46,HG=4,HPR=8;
  const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  const start=()=>{let hands=deal(),lay=newLay(),over=false,turn=0,wins=store.get('svwins',0),busy=false;
    let lp=null,passStreak=0;
    const anyMove=()=>hands.some(h=>h.some(c=>can(lay,c)));
    let st=hands.findIndex(h=>h.some(c=>c.s===2&&c.r===7));hands[st]=hands[st].filter(c=>!(c.s===2&&c.r===7));put(lay,{s:2,r:7});
    el.innerHTML=`<div id="vcard" class="panel pop" style="display:none"></div><div class="panel row" style="justify-content:space-around"><span>كروتك <b class="gold big" id="v0">0</b></span><span>كمبيوتر ١ <b id="v1" class="big">0</b></span><span>كمبيوتر ٢ <b id="v2" class="big">0</b></span><span>انتصارات <b class="good big" id="vw2">${wins}</b></span></div>
      <canvas id="svc" style="width:100%;max-width:340px;display:block;margin:0 auto;border-radius:16px"></canvas>
      <div class="panel" id="vm" style="text-align:center;min-height:22px"></div>
      <div id="vbtn"></div>`;
    let ctx=null,hRects=[];
    const boardH=BP*2+4*CH+3*2;
    const handRows=n=>Math.max(1,Math.ceil(n/HPR));
    const paint=()=>{
      const cv=$('#svc',el);if(!cv)return;ctx=cv.getContext('2d');
      const my=hands[0],rows=handRows(my.length),handH=22+rows*HH+(rows-1)*HG+8;
      const H=boardH+handH+10;
      cv.width=W*2;cv.height=H*2;
      ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,W,H);
      /* ترابيزة خضرا */
      const felt=ctx.createRadialGradient(W/2,boardH*0.4,20,W/2,boardH*0.6,W*0.9);
      felt.addColorStop(0,'#1f7a4d');felt.addColorStop(1,'#0c3d26');
      rr(ctx,0,0,W,boardH,16);ctx.fillStyle=felt;ctx.fill();
      ctx.lineWidth=2;ctx.strokeStyle='rgba(255,213,79,.30)';rr(ctx,5,5,W-10,boardH-10,12);ctx.stroke();
      /* الصفوف الأربعة */
      for(let s=0;s<4;s++){
        const y=BP+s*(CH+2),L=lay[s],red=(s===1||s===2);
        ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='ltr';
        ctx.font='bold 15px system-ui,-apple-system,sans-serif';
        ctx.fillStyle=red?'#ff8a80':'#ffffff';
        ctx.fillText(SU[s],12,y+CH/2);
        for(let r=1;r<=13;r++){
          const x=SUITX+(r-1)*(CW+CG);
          const on=L.lo!==null&&r>=L.lo&&r<=L.hi;
          if(on){
            const g=ctx.createLinearGradient(x,y,x,y+CH);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#e6e1f4');
            rr(ctx,x,y,CW,CH,4);ctx.fillStyle=g;ctx.fill();
            ctx.lineWidth=1;ctx.strokeStyle='rgba(0,0,0,.22)';ctx.stroke();
            ctx.font='bold 10px system-ui,-apple-system,sans-serif';
            ctx.fillStyle=red?'#c62828':'#1f2937';ctx.textAlign='center';
            ctx.fillText(RK[r-1],x+CW/2,y+CH*0.42);
            ctx.font='9px system-ui,-apple-system,sans-serif';
            ctx.fillText(SU[s],x+CW/2,y+CH*0.74);
          }else{
            rr(ctx,x,y,CW,CH,4);ctx.fillStyle='rgba(0,0,0,.22)';ctx.fill();
            ctx.lineWidth=1;ctx.strokeStyle='rgba(255,255,255,.10)';ctx.stroke();
            if(r===7&&L.lo===null){
              ctx.lineWidth=1.6;ctx.strokeStyle='rgba(255,213,79,.85)';
              rr(ctx,x+1,y+1,CW-2,CH-2,4);ctx.stroke();
              ctx.font='bold 9px system-ui,-apple-system,sans-serif';ctx.fillStyle='rgba(255,213,79,.9)';
              ctx.textAlign='center';ctx.fillText('7',x+CW/2,y+CH/2);
            }
          }
        }
      }
      if(lp){const ly=BP+lp.s*(CH+2),lx=SUITX+(lp.r-1)*(CW+CG);
        ctx.save();ctx.strokeStyle='rgba(255,213,79,.95)';ctx.lineWidth=2.4;ctx.shadowColor='#ffd54a';ctx.shadowBlur=10;
        rr(ctx,lx-1,ly-1,CW+2,CH+2,5);ctx.stroke();ctx.restore()}
      /* إيدك */
      const y0=boardH+10;
      rr(ctx,0,y0,W,H-y0,14);ctx.fillStyle='#1b1638';ctx.fill();
      ctx.lineWidth=turn===0&&!over?2:1.2;
      ctx.strokeStyle=turn===0&&!over?'rgba(255,213,79,.85)':'rgba(255,213,79,.22)';ctx.stroke();
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';
      ctx.font='12px system-ui,-apple-system,sans-serif';ctx.fillStyle='rgba(255,255,255,.60)';
      ctx.fillText('إيدك ('+my.length+')',W/2,y0+12);
      ctx.direction='ltr';ctx.textAlign='left';
      hRects=[];
      for(let i=0;i<my.length;i++){
        const row=Math.floor(i/HPR),cnt=Math.min(HPR,my.length-row*HPR);
        const tw=cnt*HW+(cnt-1)*HG,x=(W-tw)/2+(i-row*HPR)*(HW+HG);
        const y=y0+22+row*(HH+HG);
        const c=my[i],ok=turn===0&&!over&&can(lay,c),red=(c.s===1||c.s===2);
        drawCard(x,y,HW,HH,c,ok,red);
        hRects.push({x:x,y:y,w:HW,h:HH,ok:ok});
      }
    };
    const drawCard=(x,y,w,h,c,ok,red)=>{
      ctx.save();
      if(!ok)ctx.globalAlpha=.42;
      rr(ctx,x+1.5,y+2.5,w,h,5);ctx.fillStyle='rgba(0,0,0,.35)';ctx.fill();
      const g=ctx.createLinearGradient(x,y,x,y+h);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#e8e4f5');
      rr(ctx,x,y,w,h,5);ctx.fillStyle=g;ctx.fill();
      ctx.lineWidth=ok?2.4:1.2;ctx.strokeStyle=ok?'#ffd54a':'rgba(0,0,0,.28)';ctx.stroke();
      ctx.fillStyle=red?'#e53935':'#1f2937';
      ctx.textAlign='left';ctx.textBaseline='top';
      ctx.font='bold 13px system-ui,-apple-system,sans-serif';
      ctx.fillText(RK[c.r-1],x+3,y+2);
      ctx.font='11px system-ui,-apple-system,sans-serif';
      ctx.fillText(SU[c.s],x+3,y+17);
      ctx.textAlign='right';ctx.textBaseline='bottom';ctx.globalAlpha=ok?0.95:0.5;
      ctx.font='16px system-ui,-apple-system,sans-serif';
      ctx.fillText(SU[c.s],x+w-3,y+h-2);
      ctx.restore();
      ctx.globalAlpha=1;
    };
    const cnt=()=>{[0,1,2].forEach(p=>{const e=$('#v'+p,el);if(e)e.textContent=hands[p].length})};
    const refresh=()=>{hands[0]=hands[0].slice().sort((a,b)=>a.s-b.s||a.r-b.r);cnt();paint()};
    const wp=n=>n===1?' ورقة':(n>=3&&n<=10?' ورقات':' ورقة');
    const endCard=p=>{
      const ce=$('#vcard',el);if(!ce)return;
      const title=p===0?'كسبت!':(p===-1?'مفيش حد قدر يكمّل':nm(p)+' كسب');
      const sub=p===0?'خلصت ورقك كله':((p===-1?'فضل معاك ':'خلّص ورقه الأول · فضل معاك ')+hands[0].length+wp(hands[0].length));
      ce.style.display='block';
      ce.innerHTML=`<div id="vcardin" style="padding:12px;text-align:center">
        <div style="font-size:22px;font-weight:800" class="${p===0?'good':'bad'}">${title}</div>
        <div style="font-size:13px;opacity:.88;margin-top:4px">${sub}</div>
        <div style="font-size:12px;opacity:.8;margin-top:6px">انتصاراتك: <b class="gold">${wins}</b></div>
        <button class="btn" id="vnw2" style="margin-top:10px;width:100%">من الأول</button>
      </div>`;
      const nb=$('#vnw2',el);if(nb)nb.onclick=()=>start();
      try{ce.scrollIntoView({block:'center'})}catch(e){}
    };
    const finish=p=>{over=true;if(p===0){wins++;store.set('svwins',wins);const e=$('#vw2',el);if(e)e.textContent=wins}
      refresh();$('#vm',el).innerHTML=p===0?'<b class="good">كسبت! خلّصت ورقك</b>':`<b class="bad">${nm(p)} خلّص ورقه الأول</b>`;
      endCard(p)};
    const next=()=>{busy=false;turn=(turn+1)%3;go()};
    const go=()=>{if(over)return;refresh();if(turn===0){const mv=hands[0].filter(c=>can(lay,c));if(!mv.length){if(!anyMove()){$('#vm',el).textContent='مفيش حد قدر يكمّل';return finish(-1)}$('#vm',el).textContent='مفيش ورقة تنفع، دورك عدّى';later(1100,next)}else $('#vm',el).textContent='دورك: العب ورقة مضيئة';return}
      later(900,()=>{if(over)return;const mv=hands[turn].filter(c=>can(lay,c));if(!mv.length){if(!anyMove()){$('#vm',el).textContent='مفيش حد قدر يكمّل';return finish(-1)}$('#vm',el).textContent=nm(turn)+' عدّى';return later(500,next)}
        const sc=c=>hands[turn].some(x=>x.s===c.s&&Math.abs(x.r-c.r)===1)?1:0;mv.sort((a,b)=>sc(b)-sc(a)||Math.random()-.5);const c=mv[0];hands[turn]=hands[turn].filter(x=>x!==c);put(lay,c);lp={s:c.s,r:c.r};passStreak=0;
        $('#vm',el).textContent=`${nm(turn)} لعب ${RK[c.r-1]}${SU[c.s]}`;if(!hands[turn].length)return finish(turn);refresh();later(600,next)})};
    const mine=i=>{if(over||turn!==0||busy)return;const c=hands[0][i];if(!c||!can(lay,c))return;busy=true;hands[0].splice(i,1);put(lay,c);lp={s:c.s,r:c.r};passStreak=0;beep(700,.04);if(!hands[0].length)return finish(0);refresh();later(400,next)};
    const cv=$('#svc',el);
    if(cv)cv.addEventListener('click',ev=>{
      if(over||turn!==0)return;
      const b=cv.getBoundingClientRect();
      const x=(ev.clientX-b.left)/b.width*W,y=(ev.clientY-b.top)/b.height*(cv.height/2);
      for(let i=0;i<hRects.length;i++){const q=hRects[i];
        if(x>=q.x-2&&x<=q.x+q.w+2&&y>=q.y-2&&y<=q.y+q.h+2){if(q.ok)mine(i);else beep(220,.06);return}}
    });
    turn=st;
    if(st===0){$('#vm',el).textContent='معاك ٧♦ ولعبتها، والدور على اللي بعدك';turn=0}
    if(st===0){refresh();later(900,next)}else{$('#vm',el).textContent=nm(st)+' لعب ٧♦';turn=st;refresh();later(900,next)}
    window.__sv=()=>({hands:()=>hands,lay:()=>lay,over:()=>over,turn:()=>turn,mine,deal,can,put,newLay,
      handPos:i=>{const cv2=$('#svc',el);if(!cv2||!hRects[i])return null;const b=cv2.getBoundingClientRect();
        return {x:b.left+(hRects[i].x+hRects[i].w/2)/W*b.width,y:b.top+(hRects[i].y+hRects[i].h/2)/(cv2.height/2)*b.height}},
      playable:()=>hands[0].map((c,i)=>can(lay,c)?i:-1).filter(i=>i>=0),
      canvas:()=>$('#svc',el),
      card:()=>!!$('#vcardin',el),
      last:()=>lp,
      SIM:()=>{const h=deal(),l=newLay();const st2=h.findIndex(x=>x.some(c=>c.s===2&&c.r===7));h[st2]=h[st2].filter(c=>!(c.s===2&&c.r===7));put(l,{s:2,r:7});let t=(st2+1)%3,passes=0,moves=0,illegal=0;
      while(passes<3&&moves<500){const mv=h[t].filter(c=>can(l,c));if(!mv.length){passes++}else{passes=0;const c=mv[Math.floor(Math.random()*mv.length)];if(!can(l,c))illegal++;h[t]=h[t].filter(x=>x!==c);put(l,c);moves++;if(!h[t].length)return {winner:t,moves,illegal,rem:h.map(x=>x.length)}}t=(t+1)%3}return {winner:-1,moves,illegal}}});
  };
  start();
});
