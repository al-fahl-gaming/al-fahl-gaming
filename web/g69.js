/* ===== بوكر 5 كروت ضد الكمبيوتر ===== */
add('poker','بوكر (5 كروت)','🃏','ألعاب كوتشينة','بدّل كروتك مرة واحدة واغلب إيد الكمبيوتر',el=>{
  const SU=['♠','♥','♦','♣'],RK=['2','3','4','5','6','7','8','9','10','J','Q','K','A'];
  const NAME=['كارت عالي','زوج','زوجين','تلاتة','تتابع','فلاش','فول هاوس','أربعة','تتابع فلاش'];
  const evalH=h=>{const r=h.map(c=>c.r).sort((a,b)=>b-a),fl=h.every(c=>c.s===h[0].s);const cnt={};r.forEach(x=>cnt[x]=(cnt[x]||0)+1);
    const g=Object.entries(cnt).map(([k,v])=>[v,+k]).sort((a,b)=>b[0]-a[0]||b[1]-a[1]);let st=new Set(r).size===5&&r[0]-r[4]===4;let hi=r[0];if(!st&&new Set(r).size===5&&r.join()==='12,3,2,1,0'){st=true;hi=3}
    let cat=0;if(st&&fl)cat=8;else if(g[0][0]===4)cat=7;else if(g[0][0]===3&&g[1][0]===2)cat=6;else if(fl)cat=5;else if(st)cat=4;else if(g[0][0]===3)cat=3;else if(g[0][0]===2&&g[1][0]===2)cat=2;else if(g[0][0]===2)cat=1;
    const key=st?[hi]:g.map(x=>x[1]);return[cat,...key]};
  const cmp=(a,b)=>{for(let i=0;i<Math.max(a.length,b.length);i++){const d=(a[i]||0)-(b[i]||0);if(d)return d>0?1:-1}return 0};
  const deck=()=>{const d=[];for(let s=0;s<4;s++)for(let r=0;r<13;r++)d.push({s:SU[s],r,red:s===1||s===2});for(let i=d.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[d[i],d[j]]=[d[j],d[i]]}return d};
  const botKeep=h=>{const e=evalH(h);
    if(e[0]>=4)return h.map(()=>true);
    const cnt={};h.forEach(c=>cnt[c.r]=(cnt[c.r]||0)+1);
    if(e[0]>=2)return h.map(c=>cnt[c.r]>=2);
    if(e[0]===1){const pr=Object.keys(cnt).find(k=>cnt[k]>=2);return h.map(c=>String(c.r)===pr)}
    const sc={};h.forEach(c=>sc[c.s]=(sc[c.s]||0)+1);
    const fs=Object.keys(sc).find(k=>sc[k]>=4);
    if(fs)return h.map(c=>c.s===fs);
    const rs=[...new Set(h.map(c=>c.r))].sort((a,b)=>a-b);
    for(let i=0;i+3<rs.length;i++){if(rs[i+3]-rs[i]<=4){const keep=rs.slice(i,i+4);return h.map(c=>keep.indexOf(c.r)>=0)}}
    const hi=Math.max(...h.map(c=>c.r));
    return h.map(c=>c.r===hi)};
  const W=330,H=272,K=2,CW=54,CH=78,GAP=6,X0=(W-(CW*5+GAP*4))/2;
  const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  let bestCat=0;
  const start=()=>{const w=store.get('pkw',0),l=store.get('pkl',0);bestCat=Number(store.get('pkbest',0))||0;round(w,l)};
  const round=(w,l)=>{
    let d=deck(),me=d.splice(0,5),bot=d.splice(0,5),held=[0,0,0,0,0],phase='draw',res='',flip=0;
    let cv=null,ctx=null,rects=[];
    const cardX=i=>X0+i*(CW+GAP);
    const paint=()=>{
      if(!ctx)return;
      ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W*K,H*K);ctx.setTransform(K,0,0,K,0,0);
      const felt=ctx.createRadialGradient(W/2,H*0.4,30,W/2,H/2,W*0.8);
      felt.addColorStop(0,'#1f7a4d');felt.addColorStop(1,'#0c3d26');
      rr(ctx,0,0,W,H,16);ctx.fillStyle=felt;ctx.fill();
      ctx.lineWidth=2;ctx.strokeStyle='rgba(255,213,79,.35)';rr(ctx,5,5,W-10,H-10,13);ctx.stroke();
      ctx.direction='rtl';ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.font='bold 12px system-ui,-apple-system,sans-serif';ctx.fillStyle='rgba(255,255,255,.62)';
      ctx.fillText('الكمبيوتر',W/2,16);
      ctx.fillText('إيدك',W/2,150);
      ctx.textBaseline='alphabetic';
      ctx.globalAlpha=.13;ctx.font='22px system-ui,-apple-system,sans-serif';ctx.fillStyle='#ffd54f';
      ctx.fillText('♠ ♥ ♦ ♣',W/2,126);ctx.globalAlpha=1;
      const showBot=(phase==='end'&&flip>=6);
      const sc=phase==='end'&&flip<12?Math.abs(Math.cos(Math.PI*flip/12)):1;
      for(let i=0;i<5;i++){
        const x=cardX(i),y=26;
        if(showBot){
          ctx.save();ctx.translate(x+CW/2,y+CH/2);ctx.scale(Math.max(0.04,sc),1);ctx.translate(-(x+CW/2),-(y+CH/2));
          drawFace(x,y,bot[i],false);
          ctx.restore();
        }else{
          ctx.save();ctx.translate(x+CW/2,y+CH/2);ctx.scale(Math.max(0.04,sc),1);ctx.translate(-(x+CW/2),-(y+CH/2));
          drawBack(x,y);
          ctx.restore();
        }
      }
      rects=[];
      for(let i=0;i<5;i++){
        const h=(phase==='end'?0:held[i]),x=cardX(i),y=178-(h?9:0);
        if(h){ctx.save();ctx.shadowColor='#ffd54f';ctx.shadowBlur=12;rr(ctx,x-2,y-2,CW+4,CH+4,10);ctx.fillStyle='rgba(255,213,79,.25)';ctx.fill();ctx.restore()}
        drawFace(x,y,me[i],h);
        rects.push({x:x,y:y,w:CW,h:CH});
      }
    };
    const drawFace=(x,y,card,hl)=>{
      rr(ctx,x+2,y+3,CW,CH,8);ctx.fillStyle='rgba(0,0,0,.35)';ctx.fill();
      const g2=ctx.createLinearGradient(x,y,x,y+CH);g2.addColorStop(0,'#ffffff');g2.addColorStop(1,'#e8e4f5');
      rr(ctx,x,y,CW,CH,8);ctx.fillStyle=g2;ctx.fill();
      ctx.lineWidth=hl?2.6:1.4;ctx.strokeStyle=hl?'#ffd54f':'rgba(0,0,0,.25)';ctx.stroke();
      const col=card.red?'#e53935':'#1f2937';
      ctx.direction='ltr';ctx.textAlign='left';ctx.textBaseline='top';
      ctx.font='bold 15px system-ui,-apple-system,sans-serif';ctx.fillStyle=col;
      ctx.fillText(RK[card.r],x+5,y+4);
      ctx.font='13px system-ui,-apple-system,sans-serif';
      ctx.fillText(card.s,x+5,y+21);
      ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.font='26px system-ui,-apple-system,sans-serif';
      ctx.globalAlpha=.92;ctx.fillText(card.s,x+CW/2,y+CH*0.62);ctx.globalAlpha=1;
      ctx.textBaseline='alphabetic';
    };
    const drawBack=(x,y)=>{
      rr(ctx,x+2,y+3,CW,CH,8);ctx.fillStyle='rgba(0,0,0,.35)';ctx.fill();
      const g2=ctx.createLinearGradient(x,y,x+CW,y+CH);g2.addColorStop(0,'#4527a0');g2.addColorStop(1,'#1a0b3d');
      rr(ctx,x,y,CW,CH,8);ctx.fillStyle=g2;ctx.fill();
      ctx.save();rr(ctx,x,y,CW,CH,8);ctx.clip();
      ctx.strokeStyle='rgba(255,255,255,.14)';ctx.lineWidth=1.4;
      for(let k=-CH;k<CW;k+=9){ctx.beginPath();ctx.moveTo(x+k,y);ctx.lineTo(x+k+CH,y+CH);ctx.stroke();
        ctx.beginPath();ctx.moveTo(x+k+CH,y);ctx.lineTo(x+k,y+CH);ctx.stroke()}
      ctx.restore();
      ctx.lineWidth=1.8;ctx.strokeStyle='rgba(255,213,79,.75)';rr(ctx,x,y,CW,CH,8);ctx.stroke();
      rr(ctx,x+5,y+5,CW-10,CH-10,5);ctx.lineWidth=1;ctx.strokeStyle='rgba(255,213,79,.35)';ctx.stroke();
    };
    const sync=()=>{
      const st=$('#pks',el);
      if(st)st.innerHTML=phase==='end'?(res+' · <b class="gold">'+NAME[evalH(me)[0]]+'</b> ضد <b class="gold">'+NAME[evalH(bot)[0]]+'</b>'):'إيدك <b class="gold">'+NAME[evalH(me)[0]]+'</b> · دوس على الكروت اللي عايز تحتفظ بيها';
      const hb=$('#pkh',el);
      if(hb)hb.innerHTML='فزت <b class="gold big">'+w+'</b> · خسرت <b class="gold big">'+l+'</b><br><span style="font-size:12px;opacity:.8">أحسن إيد: <b>'+NAME[bestCat]+'</b></span>';
      const bt=$('#pkb',el);
      if(bt)bt.innerHTML=phase==='end'?'<button class="btn" id="nx" style="width:100%">إيد جديدة</button>':'<button class="btn" id="dr" style="width:100%">بدّل واكشف</button>';
      const dr=$('#dr',el);if(dr)dr.onclick=swap;
      const nx=$('#nx',el);if(nx)nx.onclick=()=>round(w,l);
      const shb=$('#pksh',el);if(shb)shb.onclick=()=>shareResult('poker','بوكر · فزت '+w+' وخسرت '+l+' · أحسن إيد '+NAME[bestCat]);
      paint();
    };
    const swap=()=>{
      if(phase==='end')return;
      me=me.map((c,i)=>held[i]?c:d.shift());
      const k=botKeep(bot);bot=bot.map((c,i)=>k[i]?c:d.shift());
      const myCat=evalH(me)[0];if(myCat>bestCat){bestCat=myCat;store.set('pkbest',bestCat)}
      const r=cmp(evalH(me),evalH(bot));
      if(r>0){w++;res='كسبت';beep(900,.2)}else if(r<0){l++;res='الكمبيوتر كسب';beep(200,.2)}else res='تعادل';
      store.set('pkw',w);store.set('pkl',l);
      phase='end';flip=0;
      const tick=()=>{flip++;paint();if(flip<12)later(16,tick);else sync()};
      later(16,tick);
    };
    el.innerHTML='<div class="panel row" style="justify-content:space-around" id="pkh"></div>'+
      '<canvas id="pkc" width="660" height="544" style="width:100%;max-width:340px;display:block;margin:6px auto;border-radius:16px"></canvas>'+
      '<p class="muted" style="text-align:center" id="pks"></p>'+
      '<div id="pkb"></div><div id="pksh" style="margin-top:8px"><button class="btn alt" style="width:100%">شارك نتيجتك</button></div>'+
      '<p class="muted" style="text-align:center;font-size:12px">الترتيب من الأقوى: تتابع فلاش، أربعة، فول هاوس، فلاش، تتابع، تلاتة، زوجين، زوج، كارت عالي</p>';
    cv=$('#pkc',el);ctx=cv?cv.getContext('2d'):null;
    if(cv)cv.addEventListener('click',ev=>{
      if(phase==='end')return;
      const b=cv.getBoundingClientRect();
      const x=(ev.clientX-b.left)/b.width*W,y=(ev.clientY-b.top)/b.height*H;
      for(let i=0;i<rects.length;i++){const r=rects[i];
        if(x>=r.x-3&&x<=r.x+r.w+3&&y>=r.y-12&&y<=r.y+r.h+3){held[i]^=1;beep(500,.03);paint();return}}
    });
    window.__pk=()=>({evalH,cmp,me:()=>me,bot:()=>bot,swap,phase:()=>phase,held:()=>held.slice(),botKeep:hh=>botKeep(hh),bestCat:()=>bestCat,wl:()=>({w,l}),
      mk:(s)=>s.split(' ').map(x=>({r:RK.indexOf(x.slice(0,-1)),s:x.slice(-1)})),
      cardPos:i=>{if(!cv)return null;const b=cv.getBoundingClientRect();
        return {x:b.left+(cardX(i)+CW/2)/W*b.width,y:b.top+(178+CH/2)/H*b.height}},
      canvas:()=>cv});
    sync();
  };
  start();
});
