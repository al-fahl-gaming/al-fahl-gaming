/* ===== بريك أوت (الطوب) ===== */
add('breakout','كسّر الطوب','🧱','ألعاب أركيد','حرّك المضرب واكسر كل الطوب',el=>{
  const W=320,H=420;let lvl=1,carry=0,carryL=3,maxlvl=store.get('bomaxlvl',1)||1,paused=false;
  const PAL=['#ff6b6b','#ffa94d','#ffd43b','#69db7c','#4dabf7','#b197fc','#f783ac','#63e6be'];
  const start=()=>{el.innerHTML=`<div class="panel row" style="justify-content:space-around"><span>نقاط <b class="gold big" id="bs">0</b></span><span>أرواح <b class="gold big" id="bl">3</b></span><span>مستوى <b class="gold big">${lvl}</b></span><span>أفضل <b class="gold">${store.get('bobest',0)}</b></span></div><canvas id="cv" width="${W}" height="${H}" style="width:100%;max-width:320px;display:block;margin:0 auto;border-radius:14px;touch-action:none;box-shadow:0 8px 22px #00000066"></canvas><p class="muted" style="text-align:center;margin-bottom:4px">حرّك بإيدك أو بأسهم الكيبورد · أعلى مستوى <b class="gold" id="bomx">${maxlvl}</b></p><div class="row" style="justify-content:center;gap:8px;margin-top:0"><button class="btn alt sm" id="bop">وقفة</button></div>`;
    const cv=$('#cv'),g=cv.getContext('2d');const R=Math.min(8,4+lvl),C=8,bw=W/C,bh=18;let bricks=[];for(let r=0;r<R;r++)for(let c=0;c<C;c++)bricks.push({x:c*bw,y:50+r*bh,a:1,h:r<2?2:1,c1:PAL[r%8],c2:PAL[r%8]});
    let px=W/2,pw=70,bx=W/2,by=H-50,vx=3,vy=-4,score=carry,lives=carryL,run=false,done=false,parts=[],trail=[],shk=0,lastLine='',loopH=null;
    const stars=[];for(let i=0;i<34;i++)stars.push({x:Math.random()*W,y:Math.random()*H,r:.6+Math.random()*1.3,a:.15+Math.random()*.5});
    const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
    const spark=(x,y,col,n)=>{for(let i=0;i<n;i++){const a=Math.random()*6.28,sp=.8+Math.random()*2.6;parts.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-1,l:20+Math.random()*10,l0:30,r:1.3+Math.random()*2,c:col})}};
    const setX=e=>{const rc=cv.getBoundingClientRect();const t=e.touches?e.touches[0]:e;px=Math.max(pw/2,Math.min(W-pw/2,(t.clientX-rc.left)*W/rc.width));run=true;e.preventDefault&&e.preventDefault()};
    listen(cv,'pointermove',setX);listen(cv,'touchmove',setX,{passive:false});listen(cv,'pointerdown',()=>{run=true});
    const togglePause=()=>{if(done)return false;paused=!paused;const b=$('#bop');if(b)b.textContent=paused?'استمرار':'وقفة';beep(paused?420:640,.06);
      if(paused){g.save();g.fillStyle='rgba(4,2,14,.62)';g.fillRect(0,0,W,H);g.fillStyle='#9fe8ff';g.font='bold 22px system-ui,sans-serif';g.textAlign='center';g.fillText('وقفة',W/2,H/2-4);g.font='13px system-ui,sans-serif';g.fillStyle='#cfe6ff';g.fillText('دوس «استمرار» تكمل',W/2,H/2+20);g.restore()}
      return true};
    const pbtn=$('#bop');if(pbtn)listen(pbtn,'click',()=>togglePause());
    listen(document,'keydown',e=>{if(done||paused)return;const d=e.key==='ArrowLeft'?-26:(e.key==='ArrowRight'?26:0);if(d){e.preventDefault();px=Math.max(pw/2,Math.min(W-pw/2,px+d));run=true}});
    window.__bo=()=>({win:()=>end(true),lvl:()=>lvl,maxlvl:()=>maxlvl,paused:()=>paused,pause:togglePause,rows:R,carry:()=>carry,px,bx,by,vx,vy,score,lives,done,left:bricks.filter(b=>b.a).length,setPx:v=>{px=v;run=true},parts:()=>parts.length,
      card:()=>!!$('#boCard'),cardText:()=>{const c=$('#boCard');return c?c.innerText:''},
      cardFirst:()=>{const c=$('#boCard');return !!(c&&c.parentElement&&c.parentElement.firstElementChild===c)},
      line:()=>lastLine,share:()=>{const b=$('#boSh');if(b){b.click();return true}return false},
      finishNow:(sc,w)=>{if(typeof sc==='number')score=sc;done=false;end(!!w);return true},
      storedBest:()=>+(store.get('bobest',0)||0)});
    const plPt=n=>n===0?'ولا نقطة':n===1?'نقطة واحدة':n===2?'نقطتين':(n<=10?n+' نقط':n+' نقطة');
    const plLvl=n=>n===1?'مستوى واحد':n===2?'مستويين':(n<=10?n+' مستويات':n+' مستوى');
    const end=win=>{
      if(done)return;
      done=true;run=false;
      if(loopH){loopH();loopH=null}
      const bestStored=+(store.get('bobest',0)||0);
      const rec=score>bestStored;
      if(rec)store.set('bobest',score);
      if(win){carry=score;carryL=Math.min(5,lives+1);lvl++;if(lvl>maxlvl){maxlvl=lvl;store.set('bomaxlvl',maxlvl)}}else{lvl=1;carry=0;carryL=3}
      const title=rec?'رقم قياسي جديد!':(win?'كسبت المستوى!':'خلصت الجولة');
      const l1=win?('جمعت '+plPt(score)+' وكسرت كل طوب المستوى'):('جمعت '+plPt(score));
      const l2='أحسن نتيجة عندك: '+plPt(Math.max(bestStored,score));
      const l3='أعلى مستوى وصلت له: '+plLvl(Math.max(maxlvl,lvl));
      const l4=win?'خدت حياة زيادة ❤️':'الأرواح خلصت';
      lastLine='كسّر الطوب · '+title+' · '+l1;
      const oldc=$('#boCard');if(oldc)oldc.remove();
      el.insertAdjacentHTML('afterbegin',`<div class="panel" id="boCard" style="text-align:center;margin:0 0 8px;padding:12px 10px">
        <div class="big good" id="boT" style="font-size:17px">${title}</div>
        <div class="muted" id="boL" style="font-size:12.5px;margin-top:5px;line-height:1.75">${l1}<br>${l2}<br>${l3}<br>${l4}</div>
        <div style="display:flex;gap:8px;margin-top:10px">
          <button class="btn" id="boA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">${win?'المستوى التاني':'العب تاني'}</button>
          <button class="btn alt" id="boSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button>
        </div></div>`);
      const c1=$('#cv');if(c1)c1.style.display='none';
      const pb=$('#bop');if(pb){pb.style.display='none';if(pb.parentElement)pb.parentElement.style.display='none'}
      el.querySelectorAll('.panel.row,p.muted').forEach(e=>{e.style.display='none'});
      const a=$('#boA');if(a)a.onclick=start;
      const sh=$('#boSh');if(sh)sh.onclick=()=>shareResult('breakout',lastLine);
    };
    loopH=every(16,()=>{if(done||paused)return;
      if(run){bx+=vx;by+=vy;if(bx<4||bx>W-4){vx=-vx;bx=Math.max(4,Math.min(W-4,bx))}if(by<4){vy=Math.abs(vy);by=4}
        if(vy>0&&by>=H-30&&by<=H-18&&bx>=px-pw/2-4&&bx<=px+pw/2+4){vy=-Math.abs(vy);vx=Math.max(-6,Math.min(6,(bx-px)/pw*10));beep(500,.04);spark(bx,H-28,'#ffe082',3)}
        for(const b of bricks)if(b.a&&bx>b.x&&bx<b.x+bw&&by>b.y&&by<b.y+bh){b.h--;if(b.h<=0)b.a=0;vy=-vy;score+=b.a?5:10;beep(b.a?500:700,.04);spark(bx,by,b.c1,b.a?4:9);if(!b.a)shk=Math.min(6,shk+2);{const sp=Math.min(1.8,1+score/500),m=Math.hypot(vx,vy)||1,t=4.6*sp;vx=vx/m*t;vy=vy/m*t}break}
        if(by>H){lives--;beep(200,.2);run=false;bx=px;by=H-50;vx=3;vy=-4;trail=[];shk=10;if(lives<=0){end(false)}}
        if(!bricks.some(b=>b.a))end(true)}
      else{bx=px}
      const bg=g.createLinearGradient(0,0,0,H);
      bg.addColorStop(0,'#1c1248');bg.addColorStop(.55,'#120a2a');bg.addColorStop(1,'#080516');
      g.fillStyle=bg;g.fillRect(0,0,W,H);
      g.save();
      if(shk>0){g.translate((Math.random()-.5)*shk,(Math.random()-.5)*shk);shk*=.86;if(shk<.5)shk=0}
      stars.forEach(s=>{g.fillStyle='rgba(200,220,255,'+s.a+')';g.beginPath();g.arc(s.x,s.y,s.r,0,7);g.fill()});
      bricks.forEach(b=>{if(!b.a)return;
        const gr=g.createLinearGradient(0,b.y,0,b.y+bh);
        gr.addColorStop(0,b.c1);gr.addColorStop(1,'rgba(0,0,0,.55)');
        g.fillStyle=gr;rr(b.x+1.5,b.y+1.5,bw-3,bh-3,4.5);g.fill();
        g.strokeStyle='#00000066';g.lineWidth=1;g.stroke();
        g.fillStyle='#ffffff40';rr(b.x+3.5,b.y+3,bw-7,3.6,1.8);g.fill();
        if(b.h===1){g.strokeStyle='#ffffff66';g.lineWidth=1.1;g.beginPath();g.moveTo(b.x+bw*.46,b.y+3);g.lineTo(b.x+bw*.53,b.y+bh/2);g.lineTo(b.x+bw*.47,b.y+bh-3);g.stroke()}
      });
      const py=H-30;
      g.save();g.shadowColor='#ffd54a';g.shadowBlur=14;
      const pg=g.createLinearGradient(0,py,0,py+10);
      pg.addColorStop(0,'#fff8cf');pg.addColorStop(.45,'#ffd54a');pg.addColorStop(1,'#d99a00');
      g.fillStyle=pg;rr(px-pw/2,py,pw,10,5);g.fill();g.restore();
      g.fillStyle='#ffffff88';rr(px-pw/2+4,py+1.6,pw-8,2.4,1.2);g.fill();
      trail.push([bx,by]);if(trail.length>9)trail.shift();
      trail.forEach((p,i)=>{const a=(i+1)/trail.length*.32;g.fillStyle='rgba(150,225,255,'+a.toFixed(2)+')';g.beginPath();g.arc(p[0],p[1],5.5*(i+1)/trail.length,0,7);g.fill()});
      g.save();g.shadowColor='#7fd7ff';g.shadowBlur=16;
      const bgr=g.createRadialGradient(bx-2,by-2,.8,bx,by,6);
      bgr.addColorStop(0,'#ffffff');bgr.addColorStop(.55,'#d6f2ff');bgr.addColorStop(1,'#5fc4ff');
      g.fillStyle=bgr;g.beginPath();g.arc(bx,by,5.5,0,7);g.fill();g.restore();
      for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.x+=q.vx;q.y+=q.vy;q.vy+=.16;q.l--;if(q.l<=0){parts.splice(i,1);continue}
        g.globalAlpha=Math.max(0,q.l/q.l0);g.fillStyle=q.c;g.beginPath();g.arc(q.x,q.y,q.r,0,7);g.fill();g.globalAlpha=1}
      g.restore();
      $('#bs').textContent=score;$('#bl').textContent=lives});};
  start();
});

/* ===== تفادى (Dodge) ===== */
/* ===== تفادى ===== */
add('dodge','تفادى','☄️','ألعاب أركيد','اهرب من الصخور اللي بتنزل واجمع الدروع والنجوم',el=>{
  const W=640,H=820,TAU=6.283185;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const SY=H-84;
  let px=320,rocks=[],pks=[],fx=[],t=0,done=false,shield=0,slow=0,shake=0,loopOn=true;
  let best=store.get('dodgebest',0)||0;
  el.innerHTML=`<div class="panel row" style="justify-content:space-between;gap:6px"><span style="white-space:nowrap">وقت <b class="gold" id="ds" style="font-size:19px">0</b> ث</span><span id="dsh" style="font-size:14px;white-space:nowrap">الدرع: —</span><span style="white-space:nowrap">أحسن <b class="gold" id="db" style="font-size:17px">${best||0}</b></span></div><canvas id="cv" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas><div class="panel" id="dm" style="text-align:center;font-size:14px;margin-top:8px">حرّك صباعك يمين وشمال. الدرع بيستحمل خبطة واحدة، والنجمة بتبطّي الصخور</div><div id="dend" style="display:none"></div>`;
  const cv=$('#cv'),g=cv.getContext('2d');
  const hud=()=>{const a=$('#ds');if(a)a.textContent=Math.floor(t/1000);const b=$('#dsh');if(b)b.textContent=shield?'الدرع: جاهز':'الدرع: —';const c=$('#db');if(c)c.textContent=best||0};
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;
  (()=>{
    const b=bg.getContext('2d');
    const gr=b.createLinearGradient(0,0,W,H);
    gr.addColorStop(0,'#0a0620');gr.addColorStop(.5,'#170b38');gr.addColorStop(1,'#050310');
    b.fillStyle=gr;b.fillRect(0,0,W,H);
    for(const n of [[130,180,230,'rgba(120,60,220,.18)'],[520,430,270,'rgba(30,140,200,.14)'],[300,720,250,'rgba(200,50,150,.10)']]){
      const rg=b.createRadialGradient(n[0],n[1],10,n[0],n[1],n[2]);
      rg.addColorStop(0,n[3]);rg.addColorStop(1,'rgba(0,0,0,0)');
      b.fillStyle=rg;b.beginPath();b.arc(n[0],n[1],n[2],0,TAU);b.fill();
    }
    for(let i=0;i<190;i++){
      const x=Math.random()*W,y=Math.random()*H,r2=Math.random()<.85?1:1.8;
      b.fillStyle='rgba(255,255,255,'+(0.22+Math.random()*0.72).toFixed(2)+')';
      b.beginPath();b.arc(x,y,r2,0,TAU);b.fill();
    }
    b.save();b.translate(120,150);b.rotate(-0.35);
    b.strokeStyle='rgba(160,190,255,.16)';b.lineWidth=10;b.beginPath();b.ellipse(0,0,104,26,0,0,TAU);b.stroke();
    const pg=b.createRadialGradient(-24,-26,8,0,0,72);
    pg.addColorStop(0,'rgba(150,200,255,.30)');pg.addColorStop(1,'rgba(60,90,180,.10)');
    b.fillStyle=pg;b.beginPath();b.arc(0,0,72,0,TAU);b.fill();
    b.fillStyle='rgba(10,8,30,.55)';b.beginPath();b.arc(26,-8,70,0,TAU);b.fill();
    b.restore();
  })();
  const spawnRock=()=>{
    const big=Math.random()<0.18;
    const r=big?rr(28,38):rr(13,25);
    const n=9,pts=[];
    for(let i=0;i<n;i++)pts.push(0.7+Math.random()*0.44);
    rocks.push({x:rr(r+10,W-r-10),y:-r-14,r:r,vx:rr(-0.6,0.6),vy:2.6+Math.min(6.4,t/4200),rot:rr(TAU),rotv:rr(-0.05,0.05),pts:pts,big:big,
      crat:Array.from({length:3},()=>({a:rr(TAU),d:rr(0.2,0.55),s:rr(0.12,0.26)}))});
  };
  const finish=()=>{
    if(done)return;
    done=true;
    const secs=Math.floor(t/1000);
    if(secs>best){best=secs;store.set('dodgebest',best)}
    hud();beep(180,.3);buzz(90);shake=20;
    for(let i=0;i<26;i++)fx.push({x:px,y:SY,vx:rr(-6,6),vy:rr(-7,1),t:34,c:['#ffd23a','#ff7b7b','#ffffff'][Math.floor(rr(3))]});
    const m=$('#dm');if(m)m.style.display='none';
    const p=$('#dend');
    if(p){
      p.style.display='block';p.className='panel';
      p.innerHTML='<div style="text-align:center;font-size:19px;font-weight:800">اتخبطت!</div><div style="text-align:center;font-size:15px;opacity:.85;margin:4px 0 10px">عشت '+secs+' ثانية'+(secs>=best&&secs>0?' 🏆 رقم قياسي':'')+'</div><button class="btn" id="dn">العب تاني</button>';
      const b=$('#dn');if(b)b.onclick=()=>openGame('dodge');
    }
  };
  const step=()=>{
    t+=16;
    if(shake>0)shake--;
    if(slow>0)slow--;
    const k=slow>0?0.45:1;
    if(Math.random()<0.045+t/140000)spawnRock();
    if(Math.random()<0.0035&&!pks.some(p=>p.k===0))pks.push({x:rr(50,W-50),y:-26,k:0});
    if(Math.random()<0.0022&&!pks.some(p=>p.k===1))pks.push({x:rr(50,W-50),y:-26,k:1});
    for(const r of rocks){
      r.y+=r.vy*k;r.x+=r.vx*k;r.rot+=r.rotv*k;
      if(r.x<r.r){r.x=r.r;r.vx=Math.abs(r.vx)}
      if(r.x>W-r.r){r.x=W-r.r;r.vx=-Math.abs(r.vx)}
    }
    rocks=rocks.filter(r=>r.y<H+70);
    for(const p of pks)p.y+=(2.6+Math.min(6.4,t/4200))*0.92*k;
    pks=pks.filter(p=>{
      if(Math.abs(p.x-px)<36&&Math.abs(p.y-SY)<44){
        if(p.k===0){shield=1;beep(1000,.09)}else{slow=250;beep(1250,.1)}
        for(let i=0;i<10;i++)fx.push({x:p.x,y:p.y,vx:rr(-3,3),vy:rr(-3,3),t:22,c:p.k===0?'#7dd3fc':'#ffd23a'});
        hud();return false;
      }
      return p.y<H+40;
    });
    for(const r of rocks){
      if(Math.abs(r.x-px)<r.r+18&&Math.abs(r.y-SY)<r.r+22){
        if(shield){
          shield=0;hud();beep(420,.12);shake=12;r.y=H+200;
          for(let i=0;i<16;i++)fx.push({x:r.x,y:r.y,vx:rr(-4,4),vy:rr(-4,4),t:24,c:'#7dd3fc'});
          continue;
        }
        finish();return;
      }
    }
    for(const f of fx){f.x+=f.vx;f.y+=f.vy;f.t--}
    fx=fx.filter(f=>f.t>0);
  };
  const drawRock=(r)=>{
    g.save();g.translate(r.x,r.y);g.rotate(r.rot);
    const N=r.pts.length;
    const path=()=>{g.beginPath();for(let i=0;i<N;i++){const a=i/N*TAU,rad=r.r*r.pts[i];const x=Math.cos(a)*rad,y=Math.sin(a)*rad;i?g.lineTo(x,y):g.moveTo(x,y)}g.closePath()};
    path();
    const gr=g.createRadialGradient(-r.r*0.35,-r.r*0.4,r.r*0.1,0,0,r.r*1.15);
    gr.addColorStop(0,'#b89a7e');gr.addColorStop(.55,'#7d5f49');gr.addColorStop(1,'#493327');
    g.fillStyle=gr;g.fill();
    for(let i=0;i<N;i++){
      const a=i/N*TAU,rad=r.r*r.pts[i],a2=(i+1)/N*TAU,rad2=r.r*r.pts[(i+1)%N];
      g.beginPath();g.moveTo(0,0);
      g.lineTo(Math.cos(a)*rad,Math.sin(a)*rad);
      g.lineTo(Math.cos(a2)*rad2,Math.sin(a2)*rad2);
      g.closePath();
      g.fillStyle=i%2?'rgba(255,240,220,.07)':'rgba(20,10,6,.13)';
      g.fill();
    }
    path();
    g.strokeStyle='rgba(24,14,9,.85)';g.lineWidth=2.5;g.stroke();
    for(const c of r.crat){
      const cx=Math.cos(c.a)*r.r*c.d,cy=Math.sin(c.a)*r.r*c.d,cr=r.r*c.s;
      g.fillStyle='rgba(30,18,12,.5)';g.beginPath();g.arc(cx,cy,cr,0,TAU);g.fill();
      g.strokeStyle='rgba(255,235,210,.22)';g.lineWidth=1.5;g.beginPath();g.arc(cx,cy,cr,0.6,2.6);g.stroke();
    }
    g.restore();
  };
  const drawPk=(p)=>{
    g.save();g.translate(p.x,p.y);
    if(p.k===0){
      g.rotate(t*0.0018);
      g.fillStyle='rgba(80,200,255,.22)';g.beginPath();g.arc(0,0,21,0,TAU);g.fill();
      g.fillStyle='#38bdf8';g.beginPath();
      for(let i=0;i<6;i++){const a=i/6*TAU,x=Math.cos(a)*13,y=Math.sin(a)*13;i?g.lineTo(x,y):g.moveTo(x,y)}
      g.closePath();g.fill();
      g.strokeStyle='#bae6fd';g.lineWidth=2.5;g.stroke();
    }else{
      g.rotate(-t*0.0035);
      g.fillStyle='rgba(255,210,60,.2)';g.beginPath();g.arc(0,0,23,0,TAU);g.fill();
      g.fillStyle='#ffd23a';g.beginPath();
      for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,rad=i%2?6.5:16,x=Math.cos(a)*rad,y=Math.sin(a)*rad;i?g.lineTo(x,y):g.moveTo(x,y)}
      g.closePath();g.fill();
      g.strokeStyle='#fff3b0';g.lineWidth=1.5;g.stroke();
    }
    g.restore();
  };
  const ship=()=>{
    const y=SY,fl=6+Math.random()*10;
    const eg=g.createRadialGradient(px,y+38,2,px,y+38,34+fl);
    eg.addColorStop(0,'rgba(150,235,255,.95)');eg.addColorStop(1,'rgba(60,120,255,0)');
    g.fillStyle=eg;g.beginPath();g.arc(px,y+38,34+fl,0,TAU);g.fill();
    g.save();g.translate(px,y);g.scale(1.45,1.45);
    g.fillStyle='#4fc3f7';g.beginPath();g.moveTo(-9,22);g.lineTo(9,22);g.lineTo(0,36+fl*0.8);g.closePath();g.fill();
    g.beginPath();g.moveTo(0,-32);g.lineTo(21,14);g.lineTo(10,23);g.lineTo(-10,23);g.lineTo(-21,14);g.closePath();
    g.fillStyle='#f2f7fc';g.fill();g.strokeStyle='rgba(18,28,48,.65)';g.lineWidth=2;g.stroke();
    g.fillStyle='#a9bdd4';g.beginPath();g.moveTo(0,-32);g.lineTo(21,14);g.lineTo(10,23);g.lineTo(0,18);g.closePath();g.fill();
    g.fillStyle='#2f6fe0';g.beginPath();g.moveTo(0,-18);g.lineTo(7,3);g.lineTo(-7,3);g.closePath();g.fill();
    g.fillStyle='#8fd8ff';g.beginPath();g.moveTo(0,-14);g.lineTo(3,0);g.lineTo(-3,0);g.closePath();g.fill();
    g.fillStyle='#c62828';g.beginPath();g.moveTo(-20,8);g.lineTo(-31,25);g.lineTo(-11,22);g.closePath();g.fill();
    g.beginPath();g.moveTo(20,8);g.lineTo(31,25);g.lineTo(11,22);g.closePath();g.fill();
    g.restore();
    if(shield){
      g.beginPath();
      for(let i=0;i<6;i++){const a=i/6*TAU-Math.PI/2,x=px+Math.cos(a)*44,yy=y+Math.sin(a)*44;i?g.lineTo(x,yy):g.moveTo(x,yy)}
      g.closePath();
      g.fillStyle='rgba(120,220,255,.07)';g.fill();
      g.strokeStyle='rgba(160,240,255,.85)';g.lineWidth=2.5;g.stroke();
    }
  };
  const paint=()=>{
    g.save();
    if(shake>0)g.translate(rr(-shake,shake)*0.5,rr(-shake,shake)*0.5);
    g.drawImage(bg,0,0);
    if(slow>0){
      for(let i=0;i<14;i++){
        const x=(i*97+t*0.6)%W;
        g.fillStyle='rgba(120,200,255,.10)';g.fillRect(x,0,3,H);
      }
    }
    rocks.forEach(drawRock);
    pks.forEach(drawPk);
    if(!done)ship();
    for(const f of fx){g.globalAlpha=Math.min(1,f.t/16);g.fillStyle=f.c;g.beginPath();g.arc(f.x,f.y,3.2,0,TAU);g.fill()}
    g.globalAlpha=1;
    if(slow>0){g.fillStyle='rgba(60,140,255,'+(0.05+0.03*Math.sin(t*0.01)).toFixed(3)+')';g.fillRect(0,0,W,H)}
    g.restore();
  };
  const setX=e=>{
    const rc=cv.getBoundingClientRect();
    const tt=e.touches?e.touches[0]:e;
    px=Math.max(30,Math.min(W-30,(tt.clientX-rc.left)*W/rc.width));
    if(e.preventDefault)e.preventDefault();
  };
  listen(cv,'pointerdown',setX);listen(cv,'pointermove',setX);
  listen(document,'keydown',e=>{if(e.key==='ArrowLeft')px=Math.max(30,px-30);if(e.key==='ArrowRight')px=Math.min(W-30,px+30)});
  window.__dg=()=>({rocks:()=>rocks.map(r=>({x:r.x,y:r.y,r:r.r})),px:()=>px,setPx:v=>{px=v},t:()=>t,done:()=>done,
    shield:()=>shield,slow:()=>slow,pks:()=>pks.map(p=>({x:p.x,y:p.y,k:p.k})),
    addRock:r=>rocks.push(Object.assign({x:320,y:-20,r:18,vx:0,vy:3,rot:0,rotv:0,pts:[1,1,1,1,1,1,1,1,1],big:false,crat:[]},r)),
    addPk:p=>pks.push(p),clear:()=>{rocks=[];pks=[]},
    step:n=>{for(let i=0;i<n;i++){if(done)break;step()}paint()},
    pilot:n=>{let k=0;while(k<n&&!done){step();k++}paint()},
    render:()=>paint(),off:()=>{loopOn=false}});
  paint();
  every(16,()=>{if(!loopOn||done)return;step();paint()});
});
