/* ===== عبور النهر (ألغاز) ===== */
add('river','عبور النهر','🛶','ألعاب ذكاء','وصّل الكل للضفة التانية من غير ما حد يتأذي',el=>{
  const P=[
   {name:"الذئب والخروف والكرنب",cap:2,items:[['🧑‍🌾','مزارع',0],['🐺','ذئب',1],['🐑','خروف',2],['🥬','كرنب',3]],man:0,
    bad:s=>{const f=s[0];const side=i=>s[i];return (side(1)===side(2)&&f!==side(1))||(side(2)===side(3)&&f!==side(2))},desc:'المزارع بيعدّي ومعاه واحد بس (أو لوحده) في المركب. الذئب بياكل الخروف، والخروف بياكل الكرنب لو اتسابوا لوحدهم.'},
   {name:'٣ تجار و٣ لصوص',cap:2,items:[['👳','تاجر',0],['👳','تاجر',1],['👳','تاجر',2],['🥷','حرامي',3],['🥷','حرامي',4],['🥷','حرامي',5]],man:-1,
    bad:s=>{for(const b of[0,1]){const m=[0,1,2].filter(i=>s[i]===b).length,t=[3,4,5].filter(i=>s[i]===b).length;if(m>0&&t>m)return true}return false},desc:'المركب بتشيل لحد ٢ والمركب لازم يكون فيها حد يجدّف. لو اللصوص بقوا أكتر من التجار على أي ضفة (وفيها تجار) بياخدوا منهم الفلوس!'}];
  const KIND={'مزارع':'farmer','ذئب':'wolf','خروف':'sheep','كرنب':'cabbage','تاجر':'merchant','حرامي':'thief'};
  const W=330,H=300,K=2;
  const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  const ell=(c,x,y,rx,ry)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill()};
  const menu=()=>{el.innerHTML='<div class="panel" style="text-align:center">اختار لغز</div><div style="display:grid;gap:8px">'+P.map((p,i)=>'<button class="btn '+(i?'alt':'')+'" data-p="'+i+'">'+p.name+(store.get('riv'+i,0)?' ✅ ('+store.get('riv'+i)+(store.get('riv'+i)===1?' حركة':' حركات')+')':'')+'</button>').join('')+'</div>';
    $$('[data-p]',el).forEach(b=>listen(b,'click',()=>play(+b.dataset.p)))};
  const drawChar=(c,kind,x,y)=>{
    c.save();c.translate(x,y);c.scale(1.25,1.25);
    c.fillStyle='rgba(0,0,0,.22)';ell(c,0,19,13,4);
    if(kind==='farmer'){
      c.fillStyle='#2f4f7a';c.fillRect(-7,4,5,13);c.fillRect(2,4,5,13);
      c.fillStyle='#2f6fb5';rr(c,-9,-3,18,13,4);c.fill();
      c.fillStyle='#e8b98d';c.beginPath();c.arc(0,-9,6,0,7);c.fill();
      c.fillStyle='#d9a94f';ell(c,0,-13,11,3.2);
      c.fillStyle='#e8c169';ell(c,0,-16,6,4);
    }else if(kind==='wolf'){
      c.fillStyle='#6b7280';c.fillRect(-7,6,4,12);c.fillRect(3,6,4,12);
      c.fillStyle='#7b8492';ell(c,0,3,11,8);
      c.fillStyle='#6b7280';c.beginPath();c.arc(0,-8,7,0,7);c.fill();
      c.beginPath();c.moveTo(-7,-11);c.lineTo(-3,-17);c.lineTo(-1,-11);c.closePath();c.fill();
      c.beginPath();c.moveTo(7,-11);c.lineTo(3,-17);c.lineTo(1,-11);c.closePath();c.fill();
      c.fillStyle='#9ca3af';ell(c,0,-4,5,3.4);
      c.fillStyle='#1f2937';c.beginPath();c.arc(0,-6.5,1.4,0,7);c.fill();
      c.fillStyle='#fef3c7';c.beginPath();c.arc(-3,-9.5,1.5,0,7);c.arc(3,-9.5,1.5,0,7);c.fill();
      c.fillStyle='#111827';c.beginPath();c.arc(-3,-9.5,.8,0,7);c.arc(3,-9.5,.8,0,7);c.fill();
    }else if(kind==='sheep'){
      c.fillStyle='#3f4652';c.fillRect(-6,7,4,11);c.fillRect(2,7,4,11);
      c.fillStyle='#f7f7f2';ell(c,0,3,10,8);ell(c,-6,-3,6,6);ell(c,5,-3,6,6);ell(c,0,-6,7,6);
      c.fillStyle='#4b5563';ell(c,-8,-5,4.6,5);
      c.fillStyle='#111827';c.beginPath();c.arc(-9.5,-6,1,0,7);c.arc(-6.5,-6,1,0,7);c.fill();
    }else if(kind==='cabbage'){
      c.fillStyle='#2f7d32';ell(c,0,4,12,10);
      c.fillStyle='#3f9a45';ell(c,-4,1,7,7);ell(c,4,1,7,7);
      c.fillStyle='#5cb85c';ell(c,0,-1,6,6.5);
      c.strokeStyle='#2f7d32';c.lineWidth=1;
      c.beginPath();c.moveTo(0,-6);c.lineTo(0,7);c.moveTo(-5,-2);c.lineTo(5,-2);c.stroke();
      c.fillStyle='#8fd18f';c.beginPath();c.arc(-2,-3,1.4,0,7);c.fill();
    }else if(kind==='merchant'){
      c.fillStyle='#7a5230';c.fillRect(-8,4,6,13);c.fillRect(2,4,6,13);
      c.fillStyle='#a9743f';rr(c,-9,-3,18,12,4);c.fill();
      c.fillStyle='#e8b98d';c.beginPath();c.arc(0,-9,6,0,7);c.fill();
      c.fillStyle='#f2f2ea';ell(c,0,-13,10,4);ell(c,0,-16,5.5,4);
      c.fillStyle='#111827';c.beginPath();c.arc(-2.2,-9,1,0,7);c.arc(2.2,-9,1,0,7);c.fill();
    }else{
      c.fillStyle='#1f2937';c.fillRect(-7,4,5,13);c.fillRect(2,4,5,13);
      c.fillStyle='#374151';rr(c,-9,-3,18,12,4);c.fill();
      c.fillStyle='#e8b98d';c.beginPath();c.arc(0,-9,6,0,7);c.fill();
      c.fillStyle='#111827';rr(c,-6.5,-11,13,4.5,2);c.fill();
      c.fillStyle='#111827';ell(c,0,-14,6.5,3.5);
    }
    c.restore();
  };
  const play=pi=>{
    const Pz=P[pi];
    let s=Pz.items.map(()=>0),boat=0,load=[],moves=0,msg='',fail=false,won=false,bx=130,anim=0,cv=null,ctx=null;
    const isBad=st=>Pz.bad(st);
    const positions=()=>{const pos={},cnt={0:0,1:0};
      s.forEach((sd,i)=>{if(load.indexOf(i)>=0)return;const n=cnt[sd]++;pos[i]={x:(sd?252:30)+(n%2)*46,y:108+Math.floor(n/2)*52}});
      load.forEach((i,j)=>{pos[i]={x:bx-22+j*44,y:237}});
      return pos;
    };
    const paint=()=>{
      if(!ctx)return;
      ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W*K,H*K);ctx.setTransform(K,0,0,K,0,0);
      let g=ctx.createLinearGradient(0,0,0,80);g.addColorStop(0,'#7fbde8');g.addColorStop(1,'#d8ecf7');
      ctx.fillStyle=g;ctx.fillRect(0,0,W,80);
      ctx.beginPath();ctx.arc(288,24,15,0,7);ctx.fillStyle='#ffe9a8';ctx.fill();
      ctx.beginPath();ctx.arc(288,24,9,0,7);ctx.fillStyle='#fff8dc';ctx.fill();
      ctx.beginPath();ctx.moveTo(0,84);ctx.quadraticCurveTo(56,50,118,80);ctx.quadraticCurveTo(176,48,246,78);ctx.quadraticCurveTo(292,58,330,78);ctx.lineTo(330,92);ctx.lineTo(0,92);ctx.closePath();
      ctx.fillStyle='#7aa95c';ctx.fill();
      g=ctx.createLinearGradient(0,84,0,H);g.addColorStop(0,'#3f8fd0');g.addColorStop(1,'#1b5c93');
      ctx.fillStyle=g;ctx.fillRect(100,84,130,H-84);
      ctx.strokeStyle='rgba(255,255,255,.20)';ctx.lineWidth=2;
      for(let r=0;r<8;r++){const y=98+r*24;ctx.beginPath();
        for(let x=100;x<=230;x+=6){const yy=y+Math.sin((x+r*11)/16)*2.4;if(x===100)ctx.moveTo(x,yy);else ctx.lineTo(x,yy)}
        ctx.stroke()}
      ctx.fillStyle='#7cb342';ctx.fillRect(0,84,100,H-84);ctx.fillRect(230,84,100,H-84);
      ctx.fillStyle='#d9c68d';ctx.fillRect(88,84,12,H-84);ctx.fillRect(230,84,11,H-84);
      ctx.strokeStyle='rgba(46,94,26,.45)';ctx.lineWidth=1.4;
      for(let i=0;i<46;i++){const gx=(i*29)%86,gy=96+((i*53)%190);
        if(gx<86){ctx.beginPath();ctx.moveTo(gx,gy);ctx.lineTo(gx+2,gy-6);ctx.stroke()}}
      for(let i=0;i<46;i++){const gx=234+((i*31)%92),gy=96+((i*47)%190);
        ctx.beginPath();ctx.moveTo(gx,gy);ctx.lineTo(gx+2,gy-6);ctx.stroke()}
      const by=262;
      ctx.beginPath();ctx.moveTo(bx-38,by-8);ctx.lineTo(bx+38,by-8);
      ctx.quadraticCurveTo(bx+30,by+16,bx,by+16);ctx.quadraticCurveTo(bx-30,by+16,bx-38,by-8);ctx.closePath();
      const bg=ctx.createLinearGradient(0,by-8,0,by+16);bg.addColorStop(0,'#c08a4e');bg.addColorStop(1,'#7a4f26');
      ctx.fillStyle=bg;ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#5b3a1a';ctx.stroke();
      ctx.beginPath();ctx.ellipse(bx,by-8,33,5.5,0,0,7);ctx.fillStyle='#8d5f31';ctx.fill();
      ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=1;
      ctx.beginPath();ctx.moveTo(bx-24,by-3);ctx.lineTo(bx+24,by-3);ctx.moveTo(bx-16,by+4);ctx.lineTo(bx+16,by+4);ctx.stroke();
      ctx.strokeStyle='#6b4a24';ctx.lineWidth=3;ctx.lineCap='round';
      ctx.beginPath();ctx.moveTo(bx+30,by-10);ctx.lineTo(bx+48,by+14);ctx.stroke();
      const pos=positions();
      Pz.items.forEach((it,i)=>{const p=pos[i];if(!p)return;drawChar(ctx,KIND[it[1]]||'farmer',p.x,p.y)});
      if(anim>0){ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(bx,by+20);ctx.lineTo(bx-14,by+20);ctx.stroke()}
    };
    const sync=()=>{
      const m=$('#mvn',el);if(m)m.textContent=moves;
      const box=$('#rvm',el);if(box)box.textContent=msg;
      const gob=$('#go',el);if(gob)gob.style.display=(won||fail)?'none':'';
      const wbox=$('#rvw',el);
      if(wbox)wbox.innerHTML=(won||fail)?'<div class="panel pop" style="text-align:center;padding:8px"><div class="big '+(won?'good':'bad')+'">'+(won?'برافو! '+moves+(moves===1?' حركة':' حركات'):'مش تمام')+'</div><div class="muted">'+(won?'أقل حركة عندك: '+(store.get('riv'+pi,0)||moves):'جرّب تاني، الترتيب هو الحل')+'</div></div>':'';
      paint();
    };
    const apply=()=>{
      load.forEach(i=>s[i]=1-boat);boat=1-boat;load=[];moves++;beep(400,.05);
      if(pi===1){const dangerous=(()=>{for(const b of[0,1]){const m=[0,1,2].filter(i=>s[i]===b).length,t=[3,4,5].filter(i=>s[i]===b).length;if(m>0&&t>m)return true}return false})();
        if(dangerous){fail=true;msg='اللصوص بقوا أكتر من التجار وخدوا الفلوس';beep(200,.3)}}
      else{if(isBad(s)){fail=true;msg='حصلت مشكلة! حد اتاكل';beep(200,.3)}}
      if(!fail&&s.every(x=>x===1)){won=true;msg='عدّيت الكل في '+moves+(moves===1?' حركة':' حركات')+'!';const b=store.get('riv'+pi,0);if(!b||moves<b)store.set('riv'+pi,moves);beep(900,.3)}
      sync();
    };
    const cross=()=>{
      if(anim>0||won||fail)return;
      const drivers=Pz.man>=0?load.indexOf(Pz.man)>=0:load.length>0;
      if(!drivers){msg=Pz.man>=0?'المزارع لازم يكون في المركب':'لازم حد يجدّف في المركب';sync();return}
      const from=bx,to=boat?130:200;anim=1;let f=0;
      const step=()=>{f++;bx=from+(to-from)*(f/14);paint();
        if(f<14)later(16,step);else{bx=to;anim=0;apply()}};
      later(16,step);
    };
    const hit=(p,rect)=>p.x>=rect.x&&p.x<=rect.x+rect.w&&p.y>=rect.y&&p.y<=rect.y+rect.h;
    const onTap=ev=>{
      if(!cv||anim>0||won||fail)return;
      const r=cv.getBoundingClientRect();
      const p={x:(ev.clientX-r.left)/r.width*W,y:(ev.clientY-r.top)/r.height*H};
      if(hit(p,{x:bx-42,y:252,w:84,h:32})){cross();return}
      const pos=positions();
      for(let i=0;i<Pz.items.length;i++){
        const q=pos[i];if(!q)continue;
        if(hit(p,{x:q.x-21,y:q.y-26,w:42,h:50})){
          const at=load.indexOf(i);
          if(at>=0){load.splice(at,1);msg=''}
          else if(s[i]!==boat){return}
          else if(load.length>=Pz.cap){msg='المركب مليانة';sync();return}
          else{load.push(i);msg=''}
          sync();return;
        }
      }
    };
    el.innerHTML='<div class="panel row" style="justify-content:space-around"><span>'+Pz.name+'</span><span>حركات <b class="gold big" id="mvn">0</b></span></div>'+
      '<canvas id="rvc" width="660" height="600" style="width:100%;max-width:340px;display:block;margin:6px auto;border-radius:16px"></canvas>'+
      '<div class="panel" id="rvm" style="text-align:center;min-height:22px"></div>'+
      '<div id="rvw"></div>'+
      '<div class="row" style="justify-content:center;gap:8px"><button class="btn" id="go">عدّي</button><button class="btn alt" id="rs">من الأول</button><button class="btn alt" id="bk">رجوع</button></div>'+
      '<p class="muted" style="text-align:center">'+Pz.desc+'</p>';
    cv=$('#rvc',el);ctx=cv?cv.getContext('2d'):null;
    if(cv)cv.addEventListener('click',onTap);
    listen($('#go'),'click',cross);
    listen($('#rs'),'click',()=>play(pi));
    listen($('#bk'),'click',menu);
    window.__rv=()=>({s:()=>s,boat:()=>boat,moves:()=>moves,won:()=>won,fail:()=>fail,load:()=>load.slice(),anim:()=>anim,msg:()=>msg,
      move:ids=>{if(anim>0||won||fail)return;load=ids.slice();cross()},
      charPos:i=>{const pos=positions(),q=pos[i];if(!q||!cv)return null;const r=cv.getBoundingClientRect();
        return {x:r.left+q.x/W*r.width,y:r.top+q.y/H*r.height}},
      boatPos:()=>{if(!cv)return null;const r=cv.getBoundingClientRect();
        return {x:r.left+bx/W*r.width,y:r.top+262/H*r.height}}});
    sync();
  };
  menu();
});
