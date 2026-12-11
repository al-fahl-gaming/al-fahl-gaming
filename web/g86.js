/* ===== لغز الجرادل ===== */
add('jugs','لغز الجرادل','🪣','ألعاب ذكاء','قيس الكمية المطلوبة بجردلين من غير مقياس',el=>{
  const LV=[[3,5,4],[5,7,6],[4,9,6],[3,8,7],[5,8,2],[7,11,5],[6,13,8],[5,13,9],[7,12,9],[9,14,11]];
  const plM=n=>n===0?'ولا حركة':n===1?'حركة واحدة':n===2?'حركتين':(n<=10?n+' حركات':n+' حركة');
  const bfs=(A,B,T)=>{const seen=new Set(['0,0']),q=[[0,0,0]];while(q.length){const[a,b,d]=q.shift();if(a===T||b===T)return d;const nx=[[A,b],[a,B],[0,b],[a,0]];const t1=Math.min(a,B-b);nx.push([a-t1,b+t1]);const t2=Math.min(b,A-a);nx.push([a+t2,b-t2]);for(const s of nx){const k=s.join();if(!seen.has(k)){seen.add(k);q.push([s[0],s[1],d+1])}}}return -1};
  const start=(li=Math.min(store.get('jugl',0),LV.length-1))=>{
    const[A,B,T]=LV[li];const min=bfs(A,B,T);
    let a=0,b=0,moves=0,won=false,anim=null,hist=[],cardShown=false,cardInfo=null;
    const SZ=340,SH=240,BASE=206,PADX=14,MC=Math.max(A,B);
    el.innerHTML=`<div class="panel row" style="justify-content:space-around"><span>مستوى <b class="gold big">${li+1}</b>/${LV.length}</span><span>حركات <b class="gold big" id="jgm">0</b></span><span>أقل عدد <b class="gold big">${min}</b></span></div><div class="panel" style="text-align:center">المطلوب <b class="gold big">${T}</b> لتر في أي جردل</div><div style="display:flex;justify-content:center"><canvas id="jgcv" width="${SZ}" height="${SH}" style="width:100%;max-width:${SZ}px;height:auto;display:block;border-radius:16px;box-shadow:0 10px 26px #00000066;touch-action:manipulation"></canvas></div><div id="jgw" style="margin-top:8px;min-height:20px;text-align:center;font-size:13px"></div><div dir="ltr" style="display:grid;grid-template-columns:1fr 1fr;gap:6px;max-width:320px;margin:8px auto"><button class="btn" data-m="fa">املا ${A}</button><button class="btn" data-m="fb">املا ${B}</button><button class="btn alt" data-m="ea">فضّي ${A}</button><button class="btn alt" data-m="eb">فضّي ${B}</button><button class="btn" data-m="ab">صب ${A} ← ${B}</button><button class="btn" data-m="ba">صب ${B} ← ${A}</button></div><div class="row" style="justify-content:center;gap:6px;flex-wrap:nowrap"><button class="btn alt" id="rs" style="flex:1 1 0;min-width:0;white-space:nowrap;font-size:12.5px;padding:11px 2px">من الأول</button><button class="btn alt" id="un" style="flex:1 1 0;min-width:0;white-space:nowrap;font-size:12.5px;padding:11px 2px" disabled>تراجع</button><button class="btn alt" id="jh" style="flex:1 1 0;min-width:0;white-space:nowrap;font-size:12.5px;padding:11px 2px">تلميح</button>${li<LV.length-1?'<button class="btn" id="nx" style="flex:1 1 0;min-width:0;white-space:nowrap;font-size:12.5px;padding:11px 2px">التالي</button>':''}</div>`;
    const cv=$('#jgcv'),c2=cv.getContext('2d');
    const rr=(x,y,w,h,r)=>{c2.beginPath();c2.moveTo(x+r,y);c2.arcTo(x+w,y,x+w,y+h,r);c2.arcTo(x+w,y+h,x,y+h,r);c2.arcTo(x,y+h,x,y,r);c2.arcTo(x,y,x+w,y,r);c2.closePath()};
    const hpx=c=>34+c*(158/MC);
    const jw=c=>c>9?66:58;
    const X1=()=>PADX+jw(A)/2+18, X2=()=>SZ-PADX-jw(B)/2-18;
    const drawJug=(cx,cap,val)=>{
      const w=jw(cap),h=hpx(cap),x=cx-w/2,y=BASE-h;
      c2.fillStyle='rgba(0,0,0,.35)';rr(x+2,BASE-2,w,10,6);c2.fill();
      c2.fillStyle='rgba(150,205,245,.10)';rr(x,y,w,h,10);c2.fill();
      const lvl=Math.max(0,Math.min(1,val/cap));
      if(lvl>0.001){
        const wh=h*lvl, wy=BASE-wh;
        const g2=c2.createLinearGradient(0,wy,0,BASE);
        g2.addColorStop(0,'#5fd0f7');g2.addColorStop(1,'#0277bd');
        c2.save();rr(x+1,y+1,w-2,h-2,9);c2.clip();
        c2.fillStyle=g2;c2.fillRect(x,wy,w,wh);
        c2.fillStyle='rgba(255,255,255,.35)';
        c2.beginPath();
        c2.moveTo(x,wy+1.5);
        for(let i=0;i<=8;i++){const xx=x+w*i/8;c2.lineTo(xx,wy+1.5+Math.sin(i*1.1)*1.8)}
        c2.lineTo(x+w,wy+7);c2.lineTo(x,wy+7);c2.closePath();c2.fill();
        c2.fillStyle='rgba(255,255,255,.14)';c2.fillRect(x+w*0.14,wy+4,w*0.10,wh-6);
        c2.restore();
      }
      c2.strokeStyle='#8fc7ee';c2.lineWidth=3;rr(x,y,w,h,10);c2.stroke();
      c2.strokeStyle='#cfeaff';c2.lineWidth=4;c2.beginPath();c2.moveTo(x-3,y);c2.lineTo(x+w+3,y);c2.stroke();
      c2.strokeStyle='rgba(210,238,255,.55)';c2.lineWidth=1.6;
      const tk=Math.max(1,Math.ceil(cap/10));for(let i=tk;i<cap;i+=tk){const ty=BASE-h*(i/cap);c2.beginPath();c2.moveTo(x+w-13,ty);c2.lineTo(x+w-4,ty);c2.stroke()}
      c2.textAlign='center';c2.textBaseline='middle';c2.direction='ltr';
      c2.fillStyle='#ffffff';c2.font='bold 18px system-ui,sans-serif';
      c2.fillText(String(Math.round(val)),cx,BASE-16);
      c2.fillStyle='#b9d8ee';c2.font='bold 12px system-ui,sans-serif';
      c2.fillText('/ '+cap,cx,BASE+18);
    };
    const stream=(x0,y0,x1,y1,t)=>{
      const mx=(x0+x1)/2,my=Math.min(y0,y1)-26;
      c2.strokeStyle='rgba(95,208,247,'+(0.85*(1-t*0.5)).toFixed(2)+')';c2.lineWidth=6;c2.lineCap='round';
      c2.beginPath();c2.moveTo(x0,y0);c2.quadraticCurveTo(mx,my,x1,y1);c2.stroke();
      c2.strokeStyle='rgba(255,255,255,.55)';c2.lineWidth=2;
      c2.beginPath();c2.moveTo(x0,y0);c2.quadraticCurveTo(mx,my,x1,y1);c2.stroke();
    };
    const paint=()=>{
      c2.clearRect(0,0,SZ,SH);
      const bg=c2.createLinearGradient(0,0,0,SH);bg.addColorStop(0,'#122a44');bg.addColorStop(1,'#071322');
      c2.fillStyle=bg;rr(0,0,SZ,SH,16);c2.fill();
      c2.strokeStyle=won?'rgba(255,213,74,.9)':'rgba(140,200,255,.25)';c2.lineWidth=won?4:2;rr(1,1,SZ-2,SH-2,15);c2.stroke();
      c2.fillStyle='rgba(255,255,255,.05)';c2.fillRect(0,BASE+6,SZ,SH-BASE-6);
      const da=anim?anim.da:a, db=anim?anim.db:b;
      if(anim&&anim.kind==='pour'&&anim.t<0.62){
        const fromX=anim.from==='a'?X1()+jw(A)/2-6:X2()-jw(B)/2+6;
        const toX=anim.from==='a'?X2()-jw(B)/2+4:X1()+jw(A)/2-4;
        stream(fromX,BASE-hpx(anim.from==='a'?A:B)*0.86,toX,BASE-hpx(anim.from==='a'?B:A)*0.62,anim.t);
      }
      drawJug(X1(),A,da);
      drawJug(X2(),B,db);
    };
    const showCard=()=>{
      if(cardShown)return;
      cardShown=true;
      const old=$('#jgCard',el);if(old)old.remove();
      const l=moves===0?'من غير أي حركة':'خلصته في '+plM(moves);
      const r=moves===min?'أقل عدد ممكن!':'أقل عدد: '+plM(min);
      const last=li>=LV.length-1;
      cardInfo={t:'تمام! خلصت المستوى '+(li+1),l:l,r:r,s:'المستوى '+(li+1)+' · '+l};
      const d=document.createElement('div');
      d.id='jgCard';d.className='panel';
      d.style.cssText='margin:0 0 8px;text-align:center;padding:10px 8px';
      d.innerHTML='<div class="gold" style="font-size:17px;font-weight:700">'+cardInfo.t+'</div>'
        +'<div style="font-size:14px;margin-top:4px">'+cardInfo.l+'</div>'
        +'<div style="font-size:12.5px;color:#bda9ff;margin-top:2px">'+cardInfo.r+'</div>'
        +'<div style="display:flex;gap:8px;margin-top:9px">'
        +'<button class="btn" id="jgNw" style="flex:1 1 0;white-space:nowrap;font-size:13.5px;padding:10px">'+(last?'العب تاني':'اللي بعده')+'</button>'
        +'<button class="btn alt" id="jgSh" style="flex:1 1 0;white-space:nowrap;font-size:13.5px;padding:10px">شارك نتيجتك</button>'
        +'</div>';
      el.insertBefore(d,el.firstChild);
      const nw=$('#jgNw',el);if(nw)nw.onclick=()=>{if(last){start(li)}else{store.set('jugl',li+1);start(li+1)}};
      const sh=$('#jgSh',el);if(sh)sh.onclick=()=>shareResult('jugs','لغز الجرادل · '+cardInfo.s);
    };
    const sync=()=>{
      const m=$('#jgm');if(m)m.textContent=moves;
      const u=$('#un');if(u){const off=!hist.length||won||!!anim;u.disabled=off;u.style.opacity=off?0.45:1}
      const w=$('#jgw');
      if(w)w.innerHTML='';
      if(won)showCard();
    };
    const animate=(kind,from,pa,pb,na,nb)=>{
      anim={kind,from,da:pa,db:pb,t:0};
      let f=0;
      const step=()=>{f++;anim.t=Math.min(f/10,1);
        const e=1-Math.pow(1-anim.t,2);
        anim.da=pa+(na-pa)*e;anim.db=pb+(nb-pb)*e;
        paint();
        if(f<10)later(16,step);else{anim=null;paint();sync()}};
      step();
    };
    const mv=m=>{
      if(won||anim)return;
      const pa=a,pb=b;
      if(m==='fa')a=A;if(m==='fb')b=B;if(m==='ea')a=0;if(m==='eb')b=0;
      if(m==='ab'){const t=Math.min(a,B-b);a-=t;b+=t}
      if(m==='ba'){const t=Math.min(b,A-a);b-=t;a+=t}
      if(a===pa&&b===pb)return;
      hist.push([pa,pb]);moves++;beep(450,.04);
      const kind=(m==='ab'||m==='ba')?'pour':'fill';
      const from=m==='ab'?'a':m==='ba'?'b':null;
      animate(kind,from,pa,pb,a,b);
      if(a===T||b===T){won=true;beep(900,.25)}
    };
    const bfsMove=(a0,b0)=>{if(a0===T||b0===T)return null;const seen=new Set([a0+','+b0]),q=[[a0,b0,null]];let head=0;
      while(head<q.length){const [x,y,first]=q[head++];if(x===T||y===T)return first;
        const nx=[];
        if(x<A)nx.push(['fa',A,y]);if(y<B)nx.push(['fb',x,B]);
        if(x>0)nx.push(['ea',0,y]);if(y>0)nx.push(['eb',x,0]);
        const t1=Math.min(x,B-y);if(t1>0)nx.push(['ab',x-t1,y+t1]);
        const t2=Math.min(y,A-x);if(t2>0)nx.push(['ba',x+t2,y-t2]);
        for(const [act,nx2,ny2] of nx){const kk=nx2+','+ny2;if(seen.has(kk))continue;seen.add(kk);q.push([nx2,ny2,first||act])}}
      return null};
    const hintAct=()=>{if(won||anim)return null;const act=bfsMove(a,b),w=$('#jgw');
      if(!act){if(w)w.innerHTML='<b class="bad">مفيش حل من الوضع ده — دوس «من الأول»</b>';return null}
      const bt=el.querySelector('[data-m="'+act+'"]');
      if(bt){bt.style.boxShadow='0 0 0 3px #ffd166, 0 4px 0 #0005';later(2600,()=>{if(bt)bt.style.boxShadow=''})}
      if(w)w.innerHTML='الحركة الجاية: <b class="gold">'+(bt?bt.textContent.trim():act)+'</b>';
      beep(760,.05);return act};
    const undo=()=>{if(!hist.length||won||anim)return;const [pa,pb]=hist.pop();a=pa;b=pb;moves=Math.max(0,moves-1);beep(320,.03);sync();paint()};
    const unB=$('#un');if(unB)unB.onclick=undo;
    const jhB=$('#jh');if(jhB)jhB.onclick=hintAct;
    $$('[data-m]',el).forEach(x=>listen(x,'click',()=>mv(x.dataset.m)));
    $('#rs').onclick=()=>start(li);
    if($('#nx'))$('#nx').onclick=()=>{store.set('jugl',li+1);start(li+1)};
    window.__jg=()=>({A,B,T,min,mv,undo,hint:hintAct,bfsMove,won:()=>won,moves:()=>moves,hist:()=>hist.length,unOff:()=>{const u=$('#un');return !u||u.disabled},LV,bfs,vals:()=>[a,b],anim:()=>!!anim,canvas:()=>cv.width,card:()=>cardShown?((document.getElementById('jgCard')||{}).textContent||''):'',
      set:(x,y)=>{a=x;b=y;won=(a===T||b===T);sync();paint()}});
    sync();paint();
  };
  start();
});
