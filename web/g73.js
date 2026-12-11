/* ===== الميزان (لغز الكورة الأتقل) ===== */
add('balance','لغز الميزان','⚖️','ألعاب ذكاء','لاقي الكورة الأتقل بأقل عدد وزنات',el=>{
  const MODES=[{n:9,w:2,name:'9 كور · وزنتين'},{n:27,w:3,name:'27 كورة · 3 وزنات'},{n:12,w:3,name:'12 كورة · 3 وزنات (الشاذة أتقل أو أخف)',odd:1}];
  const wz=n=>n===0?'ولا وزنة':(n===1?'وزنة واحدة':(n===2?'وزنتين':(n<=10?n+' وزنات':n+' وزنة')));
  const recOf=i=>{const b=store.get('blb'+i,null);return (b===null||b===undefined)?'لسه محلّيتهاش':('أقل وزنات ليك: '+wz(b))};
  const menu=()=>{el.innerHTML=`<div class="panel" style="text-align:center">كورة واحدة بس مختلفة في الوزن. استخدم الميزان عدد محدود من المرات عشان تعرف مين هي.</div><div style="display:grid;gap:8px">${MODES.map((m,i)=>`<button class="btn ${i?'alt':''}" data-m="${i}" style="line-height:1.5">${m.name}<br><span style="font-size:11.5px;opacity:.8">${recOf(i)}</span></button>`).join('')}</div>`;$$('[data-m]',el).forEach(b=>listen(b,'click',()=>play(+b.dataset.m)))};
  const play=mi=>{
    const M=MODES[mi],N=M.n,bkey='blb'+mi;
    let best=store.get(bkey,null);if(best===undefined)best=null;let prevBest=best;
    const odd=Math.floor(Math.random()*N),heavy=M.odd?Math.random()<.5:true;
    let used=0,side=Array(N).fill(0),res='',done=false,hist=[],ang=0,angT=0,shown=null;
    const SZ=340,SH=214,PX=170,PY=60,BL=124,STR=34;
    el.innerHTML=`<div class="panel row" style="justify-content:space-around"><span>${M.name.split('·')[0]}</span><span>الوزنات المتبقية <b class="gold big" id="blw">${M.w-used}</b></span></div><div style="display:flex;justify-content:center"><canvas id="blcv" width="${SZ}" height="${SH}" style="width:100%;max-width:${SZ}px;height:auto;display:block;border-radius:16px;box-shadow:0 10px 26px #00000066;touch-action:manipulation"></canvas></div><div class="panel" style="text-align:center;font-size:15px" id="bls">يسار 0 · يمين 0</div><div id="blg" dir="ltr" style="display:grid;grid-template-columns:repeat(${N>12?9:6},minmax(0,1fr));gap:4px"></div><p class="muted" style="text-align:center;margin:6px 0">دوس على الكورة: مرة = يسار، مرتين = يمين، 3 مرات = دي اللي إنت مخمّنها، 4 مرات تتشال.</p><div class="row" style="justify-content:center;gap:8px"><button class="btn" id="wg" style="flex:1 1 0;white-space:nowrap">وزّن</button><button class="btn alt" id="cl" style="flex:1 1 0;white-space:nowrap">امسح الاختيار</button></div><div class="panel" style="text-align:center;min-height:22px" id="blr">${res}</div><div class="muted" id="blh" style="font-size:13px"></div><div id="blend"></div>`;
    const cv=$('#blcv'),c2=cv.getContext('2d');
    const rr=(x,y,w,h,r)=>{c2.beginPath();c2.moveTo(x+r,y);c2.arcTo(x+w,y,x+w,y+h,r);c2.arcTo(x+w,y+h,x,y+h,r);c2.arcTo(x,y+h,x,y,r);c2.arcTo(x,y,x+w,y,r);c2.closePath()};
    const ball=(x,y,r,col)=>{
      const g2=c2.createRadialGradient(x-r*0.35,y-r*0.35,r*0.15,x,y,r);
      g2.addColorStop(0,'#ffffff');g2.addColorStop(.35,col[0]);g2.addColorStop(1,col[1]);
      c2.fillStyle=g2;c2.beginPath();c2.arc(x,y,r,0,7);c2.fill();
      c2.strokeStyle='rgba(0,0,0,.35)';c2.lineWidth=1;c2.stroke();
    };
    const pan=(cx,cy,count,col)=>{
      c2.strokeStyle='rgba(230,240,255,.55)';c2.lineWidth=1.6;
      c2.beginPath();c2.moveTo(cx-30,cy-STR+2);c2.lineTo(cx,cy);c2.moveTo(cx+30,cy-STR+2);c2.lineTo(cx,cy);c2.stroke();
      const g2=c2.createLinearGradient(cx-42,cy,cx+42,cy+16);
      g2.addColorStop(0,'#c9a24a');g2.addColorStop(.5,'#ffe08a');g2.addColorStop(1,'#a97f2c');
      c2.fillStyle=g2;c2.beginPath();
      c2.moveTo(cx-42,cy-4);c2.quadraticCurveTo(cx,cy+20,cx+42,cy-4);
      c2.lineTo(cx+38,cy-9);c2.quadraticCurveTo(cx,cy+12,cx-38,cy-9);c2.closePath();c2.fill();
      c2.strokeStyle='rgba(120,86,20,.8)';c2.lineWidth=1.2;c2.stroke();
      const per=5,rad=5.6,gap=13;
      for(let k=0;k<count;k++){
        const row=Math.floor(k/per),inRow=k%per,cnt=Math.min(per,count-row*per);
        const x=cx-(cnt-1)*gap/2+inRow*gap, y=cy-12-row*12;
        ball(x,y,rad,col);
      }
      c2.textAlign='center';c2.textBaseline='middle';c2.direction='ltr';
      c2.fillStyle='#ffe9a8';c2.font='bold 14px system-ui,sans-serif';
      c2.fillText(String(count),cx,cy+26);
    };
    const paint=()=>{
      c2.clearRect(0,0,SZ,SH);
      const bg=c2.createLinearGradient(0,0,0,SH);bg.addColorStop(0,'#2a2350');bg.addColorStop(1,'#140f2b');
      c2.fillStyle=bg;rr(0,0,SZ,SH,16);c2.fill();
      c2.strokeStyle=done?'rgba(255,213,74,.85)':'rgba(160,140,255,.28)';c2.lineWidth=done?4:2;rr(1,1,SZ-2,SH-2,15);c2.stroke();
      c2.fillStyle='rgba(255,255,255,.05)';c2.beginPath();c2.ellipse(PX,SH-26,96,14,0,0,7);c2.fill();
      const bgold=c2.createLinearGradient(PX-26,PY,PX+26,SH-24);
      bgold.addColorStop(0,'#ffe08a');bgold.addColorStop(1,'#9a7420');
      c2.fillStyle=bgold;
      c2.beginPath();c2.moveTo(PX-13,PY+6);c2.lineTo(PX+13,PY+6);c2.lineTo(PX+22,SH-30);c2.lineTo(PX-22,SH-30);c2.closePath();c2.fill();
      rr(PX-40,SH-32,80,12,6);c2.fill();
      const lc=shown?shown.l:side.filter(x=>x===1).length, rc=shown?shown.r:side.filter(x=>x===2).length;
      const ca=Math.cos(ang),sa=Math.sin(ang);
      const ex=x=>[PX+x*ca,PY+x*sa];
      const [lx,ly]=ex(-BL),[rx,ry]=ex(BL);
      c2.save();c2.translate(PX,PY);c2.rotate(ang);
      const beam=c2.createLinearGradient(-BL,0,BL,0);
      beam.addColorStop(0,'#b8912f');beam.addColorStop(.5,'#ffe08a');beam.addColorStop(1,'#b8912f');
      c2.fillStyle=beam;rr(-BL,-5,BL*2,10,5);c2.fill();
      c2.fillStyle='#fff2c4';c2.beginPath();c2.arc(-BL,0,5,0,7);c2.fill();c2.beginPath();c2.arc(BL,0,5,0,7);c2.fill();
      c2.restore();
      c2.fillStyle='#ffe9a8';c2.beginPath();c2.arc(PX,PY,7,0,7);c2.fill();
      c2.strokeStyle='rgba(120,86,20,.9)';c2.lineWidth=1.5;c2.stroke();
      pan(lx,ly+STR,lc,['#4f9cf0','#0d47a1']);
      pan(rx,ry+STR,rc,['#ff7b6b','#b71c1c']);
    };
    const animTilt=(target)=>{
      const from=ang;angT=target;let f=0;
      const step=()=>{f++;const t=Math.min(f/12,1),e=1-Math.pow(1-t,2);
        ang=from+(target-from)*e;paint();
        if(f<12)later(16,step);else{ang=target;paint()}};
      step();
    };
    const draw=()=>{
      const L=shown?shown.l:side.filter(x=>x===1).length,R=shown?shown.r:side.filter(x=>x===2).length;
      const grid=$('#blg');
      if(grid)grid.innerHTML=side.map((s,i)=>`<button class="btn ${s?'':'alt'}" data-i="${i}" style="padding:6px 0;font-size:15px;${s===1?'background:#1565c0':s===2?'background:#c62828':s===3?'background:#f9a825':''}">${i+1}</button>`).join('');
      $$('[data-i]',el).forEach(b=>listen(b,'click',()=>{const i=+b.dataset.i;if(done)return;side[i]=(side[i]+1)%4;ang=0;angT=0;shown=null;paint();draw()}));
      const s=$('#bls');if(s)s.textContent='يسار '+L+' · يمين '+R;
      const w=$('#blw');if(w)w.textContent=M.w-used;
      const r=$('#blr');if(r){r.innerHTML=res;r.style.display=res?'':'none'}
      const h=$('#blh');if(h)h.innerHTML=hist.map((x,k)=>'وزنة '+(k+1)+': '+x).join('<br>');
      const wg=$('#wg');if(wg){wg.disabled=done||used>=M.w;wg.style.opacity=(done||used>=M.w)?.45:1;wg.onclick=weigh}
      const cl=$('#cl');if(cl)cl.onclick=()=>{side=side.map(x=>x===3?3:0);ang=0;angT=0;shown=null;paint();draw()};
      const end=$('#blend');
      if(end)end.innerHTML=done?'':'<div class="row" style="justify-content:center"><button class="btn alt" id="ans" style="flex:1 1 0;white-space:nowrap" '+(side.filter(x=>x===3).length===1?'':'disabled')+'>دي هي!</button></div>';
      if($('#ans'))$('#ans').onclick=guess;
      paint();
    };
    const weigh=()=>{
      if(done)return;
      const l=side.map((s,i)=>s===1?i:-1).filter(x=>x>=0),r=side.map((s,i)=>s===2?i:-1).filter(x=>x>=0);
      if(!l.length||l.length!==r.length){res='لازم نفس العدد على الناحيتين (ومش فاضيين)';draw();return}
      used++;
      let w=0;const f=heavy?1:-1;
      if(l.includes(odd))w=f;else if(r.includes(odd))w=-f;
      res=w===0?'الميزان متعادل':w>0?'الشمال أتقل':'اليمين أتقل';
      hist.push(l.map(x=>x+1).join(',')+' ضد '+r.map(x=>x+1).join(',')+' ← '+res);
      shown={l:l.length,r:r.length};
      side=side.map(()=>0);
      beep(500,.1);
      draw();
      animTilt(w>0?-0.13:w<0?0.13:0);
    };
    const guess=()=>{
      const g=side.findIndex(x=>x===3);done=true;
      const ok=g===odd;
      const ansTxt='الكورة الصح كانت رقم '+(odd+1)+(M.odd?(heavy?' (أتقل)':' (أخف)'):'');
      res=ok?'برافو!':'للأسف';
      let justBest=false;
      if(ok&&(best===null||used<best)){prevBest=best;best=used;store.set(bkey,best);justBest=true}
      beep(ok?900:200,.2);
      const recLine=!ok?'لسه من غير رقم — جرّب تاني':(prevBest===null?'أول نتيجة ليك':(justBest?('رقم جديد! كان '+wz(prevBest)):('أقل وزنات ليك: '+wz(best))));
      const p=document.createElement('div');
      p.className='panel pop';p.id='blcard';p.style.cssText='text-align:center;margin-bottom:9px;padding:13px';
      p.innerHTML='<div class="big '+(ok?'good':'bad')+'">'+(ok?'برافو!':'للأسف')+'</div>'+
        '<div class="muted" style="font-size:13px;margin-top:5px">'+ansTxt+'</div>'+
        '<div class="muted" style="font-size:12.5px;margin-top:3px">'+(used===0?'من غير ولا وزنة':(used>=M.w?('استخدمت كل الوزنات ('+wz(M.w)+')'):('استخدمت '+wz(used)+' من أصل '+wz(M.w))))+'</div>'+
        '<div class="gold" style="font-size:12.5px;margin-top:4px;font-weight:700">'+recLine+'</div>'+
        '<div class="row" style="gap:8px;margin-top:9px">'+
          '<button class="btn" id="blnw" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'+
          '<button class="btn alt" id="blsh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
        '</div>';
      el.insertBefore(p,el.firstChild);
      const nb=$('#blnw');if(nb)nb.onclick=menu;
      const sb=$('#blsh');if(sb)sb.onclick=()=>shareResult('balance',M.name.split('·')[0].trim()+' · '+(ok?('حلّيتها في '+wz(used)):'ما حلّيتهاش'));
      draw();
    };
    window.__bl=()=>({odd,heavy,weigh:(l,r)=>{side=side.map(()=>0);l.forEach(i=>side[i]=1);r.forEach(i=>side[i]=2);weigh()},pick:i=>{side=side.map((x,k)=>k===i?3:0);draw();guess()},used:()=>used,res:()=>res,done:()=>done,angle:()=>ang,side:()=>side.slice(),canvas:()=>cv.width});
    draw();
  };
  menu();
});
