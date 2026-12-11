/* ===== أونو ===== */
add('uno','أونو','🎴','ألعاب كوتشينة','لعبة الأونو الكلاسيكية: نفس اللون أو نفس الرقم، وكروت +٢ وتخطّي ووايلد — إنت و٣ بوتات',el=>{
  const COL={r:'#e53935',y:'#fdd835',g:'#43a047',b:'#1e88e5'};
  const CN={r:'أحمر',y:'أصفر',g:'أخضر',b:'أزرق'};
  const NP=4,NM=['إنت','سيف','ريان','هادي'];
  let best=store.get('unobest',0);
  let deck,hands,disc,cur,turn,dir,over,won,winner,msg,turns,pickWild,handRects,drawnThisTurn;
  const ok=alive();
  const W=640,H=660;
  const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  const mkDeck=()=>{const d=[];['r','y','g','b'].forEach(c=>{d.push({c:c,v:'0'});for(let n=1;n<=9;n++){d.push({c:c,v:String(n)});d.push({c:c,v:String(n)})}['skip','rev','d2'].forEach(v=>{d.push({c:c,v:v});d.push({c:c,v:v})})});for(let i=0;i<4;i++){d.push({c:'w',v:'wild'});d.push({c:'w',v:'wd4'})}return shuffle(d)};
  const label=c=>c.c==='w'?(c.v==='wd4'?'وايلد +٤':'وايلد'):(c.v==='skip'?'تخطّي':c.v==='rev'?'عكس':c.v==='d2'?'+٢':c.v);
  el.innerHTML=`<div id="ucard" class="panel pop" style="display:none"></div><div class="panel row" style="justify-content:space-between"><span>كروتك <b class="gold big" id="un">7</b></span><span>اللون <b class="big" id="uc" style="color:#e53935">أحمر</b></span><span>أحسن <b class="gold" id="ub2">${best||'—'}</b></span></div><div class="panel" id="um" style="text-align:center">دورك!</div><canvas id="uc2" width="${W}" height="${H}" style="width:100%;max-width:340px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:manipulation"></canvas><div id="up" dir="ltr" style="display:none;gap:8px;margin-top:8px"><button class="btn" data-c="r" style="background:linear-gradient(#ef5350,#b71c1c)">أحمر</button><button class="btn" data-c="y" style="background:linear-gradient(#ffd54a,#c8a01a);color:#20180a">أصفر</button><button class="btn" data-c="g" style="background:linear-gradient(#66bb6a,#1b5e20)">أخضر</button><button class="btn" data-c="b" style="background:linear-gradient(#42a5f5,#0d47a1)">أزرق</button></div><button class="btn alt" id="ud">اسحب كارت</button>`;
  const cv=$('#uc2'),g=cv.getContext('2d');
  const drawCardShape=(ctx,card,x,y,w,h,face,glow,bare)=>{
    const r=Math.min(w,h)*0.15;
    ctx.save();
    ctx.direction='ltr';
    if(glow){ctx.shadowColor='#ffd93d';ctx.shadowBlur=16}
    if(face){
      const base=card.c==='w'?'#161d33':COL[card.c];
      ctx.fillStyle=base;rr(ctx,x,y,w,h,r);ctx.fill();ctx.shadowBlur=0;
      ctx.strokeStyle='rgba(255,255,255,.92)';ctx.lineWidth=Math.max(3,w*0.035);rr(ctx,x,y,w,h,r);ctx.stroke();
      const ex=x+w/2,ey=y+h/2,erx=w*0.34,ery=h*0.32;
      ctx.fillStyle='#fffdf6';ctx.beginPath();ctx.ellipse(ex,ey,erx,ery,0,0,7);ctx.fill();
      if(card.c==='w'){
        const q=[['r',-1,-1],['y',1,-1],['g',-1,1],['b',1,1]];
        ctx.save();ctx.beginPath();ctx.ellipse(ex,ey,erx,ery,0,0,7);ctx.clip();
        q.forEach(qq=>{ctx.fillStyle=COL[qq[0]];ctx.fillRect(ex+(qq[1]<0?-erx:0),ey+(qq[2]<0?-ery:0),erx,ery)});
        ctx.restore();
        ctx.fillStyle='#161d33';ctx.font='bold '+Math.round(h*0.19)+'px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
        if(card.v==='wd4')ctx.fillText('+4',ex,ey);
        ctx.strokeStyle='#fffdf6';ctx.lineWidth=Math.max(3,w*0.03);ctx.beginPath();ctx.ellipse(ex,ey,erx,ery,0,0,7);ctx.stroke();
      }else{
        const col=COL[card.c];
        if(card.v==='skip'||card.v==='rev'){
          ctx.strokeStyle=col;ctx.lineWidth=Math.max(4,w*0.05);ctx.lineCap='round';
          if(card.v==='skip'){
            ctx.beginPath();ctx.arc(ex,ey,w*0.15,0,7);ctx.stroke();
            const d=w*0.11;ctx.beginPath();ctx.moveTo(ex-d,ey-d);ctx.lineTo(ex+d,ey+d);ctx.stroke();
          }else{
            const R=w*0.16;
            ctx.beginPath();ctx.arc(ex,ey,R,Math.PI*0.15,Math.PI*0.95);ctx.stroke();
            ctx.beginPath();ctx.arc(ex,ey,R,Math.PI*1.15,Math.PI*1.95);ctx.stroke();
            ctx.fillStyle=col;
            ctx.beginPath();ctx.moveTo(ex-R*0.98,ey-R*0.22);ctx.lineTo(ex-R*0.55,ey-R*0.62);ctx.lineTo(ex-R*0.42,ey-R*0.12);ctx.closePath();ctx.fill();
            ctx.beginPath();ctx.moveTo(ex+R*0.98,ey+R*0.22);ctx.lineTo(ex+R*0.55,ey+R*0.62);ctx.lineTo(ex+R*0.42,ey+R*0.12);ctx.closePath();ctx.fill();
          }
        }else{
          ctx.fillStyle=col;ctx.font='bold '+Math.round(h*0.30)+'px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
          ctx.fillText(card.v==='d2'?'+2':card.v,ex,ey+h*0.02);
        }
        ctx.fillStyle=col;ctx.font='bold '+Math.round(h*0.11)+'px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
        const sm=card.v==='d2'?'+2':(card.v==='skip'?'S':card.v==='rev'?'R':card.v);
        ctx.fillText(sm,x+w*0.16,y+h*0.13);
        ctx.fillText(sm,x+w*0.84,y+h*0.87);
      }
    }else{
      ctx.fillStyle='#111a30';rr(ctx,x,y,w,h,r);ctx.fill();
      ctx.strokeStyle='rgba(212,167,44,.75)';ctx.lineWidth=Math.max(2,w*0.03);rr(ctx,x,y,w,h,r);ctx.stroke();
      const ex=x+w/2,ey=y+h/2;
      if(!bare){
        ctx.strokeStyle='rgba(212,167,44,.45)';ctx.lineWidth=2;
        ctx.beginPath();ctx.ellipse(ex,ey,w*0.34,h*0.32,0,0,7);ctx.stroke();
        ctx.save();ctx.translate(ex,ey);ctx.rotate(-0.5);
        ctx.fillStyle='#d4a72c';ctx.font='bold '+Math.round(h*0.17)+'px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
        ctx.fillText('UNO',0,0);ctx.restore();
      }
    }
    ctx.restore();
    if(glow){ctx.save();ctx.strokeStyle='#ffd93d';ctx.lineWidth=Math.max(3,w*0.045);rr(ctx,x-1,y-1,w+2,h+2,r+1);ctx.stroke();ctx.restore()}
  };
  const paint=()=>{
    g.clearRect(0,0,W,H);
    const bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#14203f');bg.addColorStop(1,'#070c18');
    g.fillStyle=bg;rr(g,0,0,W,H,26);g.fill();
    const fg=g.createRadialGradient(W/2,H*0.45,40,W/2,H*0.45,W*0.7);
    fg.addColorStop(0,'rgba(46,120,72,.30)');fg.addColorStop(1,'rgba(10,30,20,0)');
    g.fillStyle=fg;rr(g,0,0,W,H,26);g.fill();
    /* الخصوم */
    for(let s=1;s<NP;s++){
      const cx=W*(0.8-0.3*(s-1)),h=hands[s],bn=Math.min(h.length,6),bw=48,bh=66,st=22;
      const tw=bw+(bn-1)*st,x0=cx-tw/2;
      const act=(turn===s&&!over);
      for(let i=0;i<bn;i++)drawCardShape(g,null,x0+i*st,26,bw,bh,false,false,i<bn-1);
      if(act){g.save();g.strokeStyle='rgba(255,217,61,.85)';g.lineWidth=3;rr(g,x0-7,19,tw+14,bh+14,15);g.stroke();g.restore()}
      g.textAlign='center';g.textBaseline='middle';g.direction='rtl';
      g.font='bold 21px system-ui,sans-serif';g.fillStyle=act?'#ffd93d':'rgba(255,255,255,.62)';
      g.fillText(NM[s]+' · '+h.length,cx,116);
      g.direction='ltr';g.textAlign='left';g.textBaseline='alphabetic';
    }
    /* الكومة والطاولة */
    const cw=140,ch=196,py=170;
    pileRects={draw:{x:W/2-cw-14,y:py,w:cw,h:ch},disc:{x:W/2+14,y:py,w:cw,h:ch}};
    drawCardShape(g,null,pileRects.draw.x,pileRects.draw.y,cw,ch,false,false);
    g.fillStyle='rgba(255,255,255,.75)';g.font='bold 26px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';
    g.fillText(String(deck.length),pileRects.draw.x+cw/2,pileRects.draw.y+ch/2);
    const tp=disc[disc.length-1];
    if(tp)drawCardShape(g,tp,pileRects.disc.x,pileRects.disc.y,cw,ch,true,true);
    if(!over){
      g.save();g.shadowColor=COL[cur]||'#fff';g.shadowBlur=18;g.fillStyle=COL[cur]||'#888';
      g.beginPath();g.arc(pileRects.disc.x+cw/2,pileRects.disc.y+ch+32,17,0,7);g.fill();g.restore();
      g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=3;g.beginPath();g.arc(pileRects.disc.x+cw/2,pileRects.disc.y+ch+32,17,0,7);g.stroke();
    }
    /* كروتك */
    const me=hands[0],n=Math.max(me.length,1);
    const cw2=Math.min(132,Math.floor((W-40-(n-1)*10)/n));
    const ch2=cw2*1.4,total=n*cw2+(n-1)*10;
    const hx=W/2-total/2,hy=H-ch2-46;
    handRects=[];
    me.forEach((c,i)=>{
      const x=hx+i*(cw2+10);
      handRects.push({x:x,y:hy,w:cw2,h:ch2,i:i});
      const playable=(turn===0&&!over&&canPlay(c));
      drawCardShape(g,c,x,hy,cw2,ch2,true,playable);
    });
    g.textAlign='center';g.textBaseline='middle';g.direction='rtl';
    g.fillStyle='rgba(255,255,255,.58)';g.font='bold 20px system-ui,sans-serif';
    g.fillText('كروتك · '+me.length,W/2,hy+ch2+24);
    g.direction='ltr';g.textAlign='left';g.textBaseline='alphabetic';
    if(over){
      g.fillStyle='rgba(4,8,16,.34)';rr(g,0,0,W,H,26);g.fill();
    }
  };
  const endCard=()=>{
    const ce=$('#ucard');if(!ce)return;
    const title=won?'كسبت!':NM[winner]+' كسب';
    const sub=won?('خلصت كروتك في '+turns+' دور'):('خلص كروته الأول');
    ce.style.display='block';
    ce.innerHTML=`<div id="ucardin" style="padding:12px;text-align:center">
      <div style="font-size:22px;font-weight:800" class="${won?'good':'bad'}">${title}</div>
      <div style="font-size:13px;opacity:.88;margin-top:4px">${sub}</div>
      <div style="font-size:12px;opacity:.8;margin-top:6px">أحسن نتيجة: <b class="gold">${best?(best+' دور'):'لسه'}</b></div>
      <button class="btn" id="unw2" style="margin-top:10px;width:100%">من الأول</button>
    </div>`;
    const nb=$('#unw2');if(nb)nb.onclick=()=>openGame('uno');
    try{ce.scrollIntoView({block:'center'})}catch(e){}
  };
  const canPlay=c=>c.c==='w'||c.c===cur||c.v===disc[disc.length-1].v;
  const bestColor=h=>{const cnt={r:0,y:0,g:0,b:0};h.forEach(c=>{if(cnt[c.c]!==undefined)cnt[c.c]++});return Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0]};
  const reshuffle=()=>{if(deck.length)return;const t=disc.pop();deck=shuffle(disc.map(c=>({c:c.c,v:c.v})));disc=[t]};
  const take=s=>{reshuffle();if(!deck.length)return null;const c=deck.pop();hands[s].push(c);return c};
  const step=(s,k)=>{let n=s;for(let i=0;i<k;i++)n=(n+dir+NP)%NP;return n};
  const hud=()=>{const a=$('#un');if(a)a.textContent=hands[0].length;const u=$('#uc');if(u){u.textContent=CN[cur]||'—';u.style.color=COL[cur]||'#fff'}
    const b2=$('#ub2');if(b2)b2.textContent=best||'—';
    const d=$('#ud');if(d)d.textContent=drawnThisTurn?'عدّي الدور':'اسحب كارت'};
  const draw=()=>{hud();const m=$('#um');if(m)m.textContent=msg;paint()};
  const advance=nx=>{
    turn=nx;drawnThisTurn=false;pickWild=null;
    const p=$('#up');if(p)p.style.display='none';
    if(turn===0)msg='دورك!';
    draw();
    if(turn!==0&&!over)later(760,()=>botTurn(turn));
  };
  const botTurn=s=>{
    if(over||!ok()||turn!==s)return;
    const h=hands[s];
    const idx=h.findIndex(canPlay);
    if(idx<0){
      const c=take(s);
      msg=NM[s]+' سحب كارت';draw();
      if(c&&canPlay(c))later(700,()=>botPlay(s,hands[s].length-1));
      else later(650,()=>advance(step(s,1)));
      return;
    }
    later(700,()=>botPlay(s,idx));
  };
  const botPlay=(s,idx)=>{
    if(over||!ok()||turn!==s)return;
    const h=hands[s];const c=h.splice(idx,1)[0];
    if(!c)return;
    if(c.c==='w')cur=bestColor(h);else cur=c.c;
    disc.push(c);beep(420,.06);
    let skipN=0;
    if(c.v==='d2'){const t=step(s,1);take(t);take(t);skipN=1}
    if(c.v==='wd4'){const t=step(s,1);for(let i=0;i<4;i++)take(t);skipN=1}
    if(c.v==='skip')skipN=1;
    if(c.v==='rev')dir=-dir;
    msg=NM[s]+' لعب '+label(c)+(c.c==='w'?' ('+CN[cur]+')':'')+(skipN?' — اللي بعده اتخطّى':'');
    if(h.length===0){over=true;won=false;winner=s;msg=NM[s]+' كسب';beep(200,.3);draw();endCard();return}
    advance(step(s,1+skipN));
  };
  const commitMine=(idx,c)=>{
    hands[0].splice(idx,1);
    if(c.c!=='w')cur=c.c;
    disc.push(c);beep(640,.06);
    let skipN=0;
    if(c.v==='d2'){const t=step(0,1);take(t);take(t);skipN=1}
    if(c.v==='wd4'){const t=step(0,1);for(let i=0;i<4;i++)take(t);skipN=1}
    if(c.v==='skip')skipN=1;
    if(c.v==='rev')dir=-dir;
    turns++;
    if(hands[0].length===0){over=true;won=true;winner=0;if(!best||turns<best){best=turns;store.set('unobest',best)}msg='كسبت!';beep(900,.3);draw();endCard();return}
    msg='لعبت '+label(c)+(c.c==='w'?' ('+CN[cur]+')':'')+(skipN?' — اللي بعده اتخطّى':'');
    advance(step(0,1+skipN));
  };
  const tapHand=i=>{
    if(over||turn!==0||i<0||!hands[0][i])return;
    const c=hands[0][i];
    if(!canPlay(c)){msg='الكارت ده مش ينفع — لازم نفس اللون أو نفس الرقم';beep(180,.12);draw();return}
    if(c.c==='w'){pickWild=i;const p=$('#up');if(p){p.style.display='flex';p.style.gap='8px'}msg='اختار اللون';draw();return}
    commitMine(i,c);
  };
  cv.addEventListener('click',e=>{
    const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
    if(over)return;
    if(handRects){for(const rc of handRects){if(x>=rc.x&&x<=rc.x+rc.w&&y>=rc.y&&y<=rc.y+rc.h){tapHand(rc.i);return}}}
  });
  $$('[data-c]',el).forEach(b=>b.onclick=()=>{
    if(pickWild===null||pickWild===undefined)return;
    const i=pickWild;pickWild=null;const p=$('#up');if(p)p.style.display='none';
    const c=hands[0][i];if(!c)return;cur=b.dataset.c;commitMine(i,c);
  });
  $('#ud').onclick=()=>{
    if(over||turn!==0)return;
    if(drawnThisTurn){advance(step(0,1));return}
    const c=take(0);turns++;
    if(!c){msg='مفيش كروت';draw();advance(step(0,1));return}
    if(canPlay(c)){drawnThisTurn=true;msg='سحبت '+label(c)+' — العبها أو دوس «عدّي الدور»';draw()}
    else{msg='سحبت '+label(c)+' — مش ينفع';draw();advance(step(0,1))}
  };
  const init=()=>{
    deck=mkDeck();hands=[[],[],[],[]];disc=[];turn=0;dir=1;over=false;won=false;winner=0;turns=0;msg='دورك!';pickWild=null;handRects=[];drawnThisTurn=false;
    for(let i=0;i<7;i++)for(let s=0;s<NP;s++)hands[s].push(deck.pop());
    let first=deck.pop();
    while(first.c==='w'){deck.unshift(first);first=deck.pop()}
    disc.push(first);cur=first.c;
    draw();
  };
  window.__uno=()=>({hands:()=>hands.map(h=>h.length),me:()=>hands[0],top:()=>disc[disc.length-1],cur:()=>cur,turn:()=>turn,dir:()=>dir,over:()=>over,won:()=>won,winner:()=>winner,msg:()=>msg,turns:()=>turns,canPlay:i=>canPlay(hands[0][i]),tap:tapHand,draw:()=>$('#ud').click(),pick:i=>{const p=$('#up');if(p){p.style.display='flex'}tapHand(i)},choose:col=>{const b=$('[data-c="'+col+'"]');if(b)b.click()},deck:()=>deck.length,card:()=>!!$('#ucardin'),endCard});
  init();
});
