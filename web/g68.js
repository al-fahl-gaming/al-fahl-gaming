/* ===== بولينج ===== */
add('bowling','بولينج','🎳','ألعاب أركيد','اسحب صباعك لفوق عشان ترمي الكورة، ووجّهها ناحية النص',el=>{
  const score=(rolls)=>{let t=0,r=0;const fr=[];for(let f=0;f<10;f++){if(rolls[r]===undefined)break;if(rolls[r]===10){t+=10+(rolls[r+1]||0)+(rolls[r+2]||0);fr.push(t);r++}else{if(rolls[r+1]===undefined)break;const s=rolls[r]+rolls[r+1];t+=s+(s===10?(rolls[r+2]||0):0);fr.push(t);r+=2}}return fr};
  const start=()=>{
    let rolls=[],fr=1,ball=1,phase='aim',over=false,msg='اضغط واسحب لفوق عشان ترمي';
    let standing=Array(10).fill(true),down=Array(10).fill(false),tilt=Array(10).fill(0);
    el.innerHTML=`<div class="panel row" style="justify-content:space-around;padding:8px 6px"><span style="font-size:13px;color:#cfc6ff">دور <b class="gold big" id="bf">1</b>/10</span><span style="font-size:13px;color:#cfc6ff">كورة <b class="gold big" id="bb">1</b></span><span style="font-size:13px;color:#cfc6ff">نتيجة <b class="gold big" id="bs">0</b></span></div>
    <canvas id="cv" width="640" height="820" style="width:100%;max-width:340px;display:block;margin:0 auto;border-radius:18px;touch-action:none;box-shadow:0 10px 26px #00000066"></canvas>
    <div id="bstrip" dir="ltr" style="display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:3px;max-width:340px;margin:8px auto 0"></div>
    <p class="muted" style="text-align:center;min-height:22px;margin:6px 0 0;font-size:13px" id="bm">اضغط واسحب لفوق عشان ترمي</p>`;
    const ok=alive();
    const cv=$('#cv'),g=cv.getContext('2d');
    const W=640,H=820,NEAR_Y=H,FAR_Y=190,HALF=260;
    const sc=t=>1/(1+2.2*t);
    const halfW=t=>HALF*sc(t);
    const PY=t=>NEAR_Y+(FAR_Y-NEAR_Y)*t;
    const PX=(u,t)=>320+u*halfW(t);
    const PIN=[];
    [[0,.865],[-.29,.905],[.29,.905],[-.58,.945],[0,.945],[.58,.945],[-.87,.985],[-.29,.985],[.29,.985],[.87,.985]].forEach(p=>PIN.push({u:p[0],t:p[1]}));
    PIN.forEach(p=>{p.x=PX(p.u,p.t);p.y=PY(p.t);p.h=170*sc(p.t)});
    const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
    const bgl=document.createElement('canvas');bgl.width=W;bgl.height=H;const bc=bgl.getContext('2d');
    let ballT=0,ballU=0,curve=0,spin=0,trail=[],crashes=[],shk=0,power=1,spd=1,drag=null,dirty=true;
    /* ---------- pin & ball art ---------- */
    const pinArt=(x,y,h,rot,alpha)=>{
      g.save();g.translate(x,y);g.rotate(rot||0);g.globalAlpha=alpha===undefined?1:alpha;
      const w=h*.30;
      g.fillStyle='rgba(0,0,0,.26)';g.beginPath();g.ellipse(0,h*.04,w*.62,h*.10,0,0,7);g.fill();
      g.beginPath();
      g.moveTo(-w*.5,0);
      g.bezierCurveTo(-w*.62,-h*.18,-w*.30,-h*.42,-w*.26,-h*.58);
      g.bezierCurveTo(-w*.24,-h*.74,-w*.34,-h*.80,-w*.22,-h*.92);
      g.bezierCurveTo(-w*.10,-h*1.02,w*.10,-h*1.02,w*.22,-h*.92);
      g.bezierCurveTo(w*.34,-h*.80,w*.24,-h*.74,w*.26,-h*.58);
      g.bezierCurveTo(w*.30,-h*.42,w*.62,-h*.18,w*.5,0);
      g.closePath();
      const pg=g.createLinearGradient(-w*.6,-h*.6,w*.6,-h*.4);
      pg.addColorStop(0,'#ffffff');pg.addColorStop(.42,'#f2f5f7');pg.addColorStop(.75,'#cfd8dd');pg.addColorStop(1,'#9aa7ae');
      g.fillStyle=pg;g.fill();
      g.strokeStyle='rgba(90,105,115,.55)';g.lineWidth=Math.max(1,h*.012);g.stroke();
      g.save();g.clip();
      g.fillStyle='#e53935';g.fillRect(-w,-h*.66,w*2,h*.075);g.fillRect(-w,-h*.55,w*2,h*.075);
      g.fillStyle='rgba(0,0,0,.06)';g.fillRect(-w,-h*.2,w*2,h*.2);
      g.restore();
      g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.ellipse(-w*.2,-h*.72,w*.07,h*.10,-.2,0,7);g.fill();
      g.restore();
    };
    const ballArt=(x,y,r,alpha)=>{
      g.save();g.globalAlpha=alpha===undefined?1:alpha;g.translate(x,y);
      g.fillStyle='rgba(0,0,0,.30)';g.beginPath();g.ellipse(0,r*.92,r*1.02,r*.32,0,0,7);g.fill();
      const bg=g.createRadialGradient(-r*.35,-r*.42,r*.12,0,0,r*1.12);
      bg.addColorStop(0,'#a5d8ff');bg.addColorStop(.42,'#1e88e5');bg.addColorStop(1,'#08203d');
      g.fillStyle=bg;g.beginPath();g.arc(0,0,r,0,7);g.fill();
      g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.ellipse(-r*.36,-r*.46,r*.30,r*.16,-.6,0,7);g.fill();
      g.fillStyle='#061525';
      [[-.30,-.30],[.10,-.46],[.02,-.02]].forEach(h=>{g.beginPath();g.arc(h[0]*r,h[1]*r,r*.16,0,7);g.fill()});
      g.restore();
    };
    /* ---------- static background (drawn once) ---------- */
    const paintBgLayer=()=>{
      bc.setTransform(1,0,0,1,0,0);bc.clearRect(0,0,W,H);
      const bgg=bc.createLinearGradient(0,0,0,H);
      bgg.addColorStop(0,'#0b0f1a');bgg.addColorStop(.35,'#141a2b');bgg.addColorStop(1,'#070a12');
      bc.fillStyle=bgg;bc.fillRect(0,0,W,H);
      const gl=bc.createRadialGradient(320,PY(.95),10,320,PY(.95),330);
      gl.addColorStop(0,'rgba(255,214,120,.22)');gl.addColorStop(1,'rgba(255,214,120,0)');
      bc.fillStyle=gl;bc.fillRect(0,0,W,H);
      const gut=(side)=>{
        bc.beginPath();
        bc.moveTo(PX(side*1,0),PY(0));bc.lineTo(PX(side*1,1),PY(1));
        bc.lineTo(PX(side*1.30,1),PY(1));bc.lineTo(PX(side*1.30,0),PY(0));
        bc.closePath();
        const gg=bc.createLinearGradient(0,PY(1),0,PY(0));
        gg.addColorStop(0,'#1b2434');gg.addColorStop(1,'#2b374b');
        bc.fillStyle=gg;bc.fill();
        bc.strokeStyle='rgba(255,255,255,.10)';bc.lineWidth=2;bc.stroke();
      };
      gut(-1);gut(1);
      bc.beginPath();bc.moveTo(PX(-1,0),PY(0));bc.lineTo(PX(-1,1),PY(1));bc.lineTo(PX(1,1),PY(1));bc.lineTo(PX(1,0),PY(0));bc.closePath();
      const lg=bc.createLinearGradient(0,PY(1),0,PY(0));
      lg.addColorStop(0,'#d9b178');lg.addColorStop(.45,'#f0d5a8');lg.addColorStop(1,'#c99a5b');
      bc.fillStyle=lg;bc.fill();
      bc.save();bc.clip();
      bc.strokeStyle='rgba(140,95,40,.22)';bc.lineWidth=2;
      for(let i=1;i<16;i++){const u=-1+i*2/16;bc.beginPath();bc.moveTo(PX(u,0),PY(0));bc.lineTo(PX(u,1),PY(1));bc.stroke()}
      bc.fillStyle='rgba(120,70,20,.35)';
      [-0.5,-0.32,-0.16,0,0.16,0.32,0.5].forEach(u=>{
        const ax=PX(u,.24),ay=PY(.24),s=9*sc(.24);
        bc.beginPath();bc.moveTo(ax,ay-s*1.6);bc.lineTo(ax-s,ay+s);bc.lineTo(ax+s,ay+s);bc.closePath();bc.fill();
      });
      bc.strokeStyle='rgba(150,30,30,.45)';bc.lineWidth=5;
      bc.beginPath();bc.moveTo(PX(-1,.06),PY(.06));bc.lineTo(PX(1,.06),PY(.06));bc.stroke();
      bc.fillStyle='rgba(120,70,20,.30)';
      for(let i=0;i<5;i++){const u=-0.62+i*0.31;bc.beginPath();bc.arc(PX(u,.12),PY(.12),4*sc(.12),0,7);bc.fill()}
      const sh=bc.createLinearGradient(0,PY(1),0,PY(0));
      sh.addColorStop(0,'rgba(255,255,255,.10)');sh.addColorStop(.5,'rgba(255,255,255,0)');sh.addColorStop(1,'rgba(255,255,255,.06)');
      bc.fillStyle=sh;bc.fillRect(0,PY(1),W,PY(0)-PY(1));
      bc.restore();
      bc.strokeStyle='rgba(255,255,255,.18)';bc.lineWidth=2;
      bc.beginPath();bc.moveTo(PX(-1,0),PY(0));bc.lineTo(PX(-1,1),PY(1));bc.moveTo(PX(1,0),PY(0));bc.lineTo(PX(1,1),PY(1));bc.stroke();
      const wall=bc.createLinearGradient(0,0,0,PY(1));
      wall.addColorStop(0,'#0a0e18');wall.addColorStop(1,'#1a2233');
      bc.fillStyle=wall;bc.fillRect(0,0,W,PY(1));
      bc.fillStyle='rgba(255,255,255,.06)';bc.fillRect(0,PY(1)-6,W,6);
      /* warm spotlight on the pin deck + neon strip */
      const sp=bc.createRadialGradient(320,PY(.93),20,320,PY(.93),190);
      sp.addColorStop(0,'rgba(255,236,180,.28)');sp.addColorStop(.55,'rgba(255,214,120,.10)');sp.addColorStop(1,'rgba(255,214,120,0)');
      bc.fillStyle=sp;bc.beginPath();bc.ellipse(320,PY(.93),210,150,0,0,7);bc.fill();
      bc.fillStyle='rgba(255,214,120,.55)';bc.fillRect(150,PY(1)-3,340,3);
    };
    /* ---------- frame ---------- */
    const paint=()=>{
      g.setTransform(1,0,0,1,0,0);
      g.clearRect(0,0,W,H);
      g.drawImage(bgl,0,0);
      g.save();
      if(shk>0)g.translate((Math.random()-.5)*shk,(Math.random()-.5)*shk);
      const order=[...PIN.keys()].sort((a,b)=>PIN[b].t-PIN[a].t);
      order.forEach(i=>{
        const p=PIN[i];
        if(down[i]){
          const k=Math.min(1,tilt[i]),ang=k*1.15;
          g.save();
          g.translate(p.x+(p.u<0?-1:1)*p.h*.14*k,p.y+p.h*.03*k);
          pinArt(0,0,p.h,ang*(p.u<0?-1:1),.95);
          g.restore();
        }else pinArt(p.x,p.y,p.h,0,1);
      });
      if(phase==='roll'){trail.forEach((p,i)=>{ballArt(p.x,p.y,p.r*(1-.45*(1-i/trail.length)),.08+.14*(i/trail.length))})}
      const bt=phase==='roll'?ballT:(phase==='hit'?1:0);
      const br=34*sc(bt);
      const bx=phase==='aim'?PX(ballU,0):PX(ballU+curve*bt,bt);
      const by=phase==='aim'?PY(0)-26:PY(bt)-br*.2;
      if(phase==='aim'&&drag){
        const aimU=Math.max(-1,Math.min(1,drag.du));
        g.save();g.setLineDash([10,10]);g.strokeStyle='rgba(255,214,120,.75)';g.lineWidth=4;
        g.beginPath();g.moveTo(PX(aimU*.2,0),PY(0)-30);g.lineTo(PX(aimU,.9),PY(.9));g.stroke();g.setLineDash([]);
        g.restore();
        const pw=Math.max(.12,Math.min(1,drag.power));
        g.fillStyle='rgba(0,0,0,.45)';rr(g,40,H-46,240,20,10);g.fill();
        const pgr=g.createLinearGradient(40,0,280,0);
        pgr.addColorStop(0,'#69f0ae');pgr.addColorStop(.6,'#ffd54a');pgr.addColorStop(1,'#ff5252');
        g.fillStyle=pgr;rr(g,40,H-46,240*pw,20,10);g.fill();
      }
      ballArt(bx,by,br,1);
      crashes.forEach(c=>{g.save();g.globalAlpha=Math.max(0,c.l/22);g.fillStyle=c.c;g.beginPath();g.arc(c.x,c.y,c.r,0,7);g.fill();g.restore()});
      g.restore();
    };
    /* ---------- score strip ---------- */
    const strip=()=>{const frs=score(rolls);const boxes=[];
      for(let i=0;i<10;i++){const v=frs[i];boxes.push(`<div style="background:${i===fr-1?'#ffd54a22':'#ffffff10'};border:1px solid ${i===fr-1?'#ffd54a':'#ffffff18'};border-radius:6px;padding:3px 0;text-align:center;font-size:11px;color:${i===fr-1?'#ffd54a':'#cfc6ff'};font-weight:700">${v===undefined?'·':v}</div>`)}
      const e=$('#bstrip');if(e)e.innerHTML=boxes.join('')};
    const tot=()=>{const f=score(rolls);return f.length?f[f.length-1]:0};
    /* ---------- throw ---------- */
    const throwBall=(aim,pw)=>{
      if(over||phase!=='aim')return false;
      phase='roll';ballT=0;ballU=aim*.55;curve=aim*.5;spin=aim;
      trail=[];crashes=[];power=(pw===undefined?.9:pw);dirty=true;
      const m=$('#bm');if(m)m.textContent='الكورة ماشية...';
      beep(140,.5,'sawtooth',.07);
      return true;
    };
    const settlePins=(aim)=>{
      const hitU=aim*1.05;
      if(Math.abs(aim)>0.92)return 0;
      const up=PIN.map((p,i)=>i).filter(i=>standing[i]);
      const fallen=[];
      up.forEach(i=>{if(Math.abs(PIN[i].u-hitU)<.34+(Math.random()-.5)*.06){standing[i]=false;fallen.push(i)}});
      for(let round=0;round<3;round++){
        let added=false;
        up.forEach(i=>{
          if(!standing[i])return;
          let best=9;
          fallen.forEach(j=>{const d=Math.hypot(PIN[i].u-PIN[j].u,(PIN[i].t-PIN[j].t)*1.4);if(d<best)best=d});
          const pr=best<.33?.62:(best<.62?.30:0);
          if(pr&&Math.random()<pr){standing[i]=false;fallen.push(i);added=true}
        });
        if(!added)break;
      }
      return fallen.length;
    };
    const after=(k)=>{
      rolls.push(k);
      const up=standing.filter(Boolean).length;
      let nextFrame=false;
      const resetPins=()=>{standing=Array(10).fill(true);down=Array(10).fill(false);tilt=Array(10).fill(0)};
      if(fr<10){
        if(ball===1&&k===10){msg='ستراك! 🎉';nextFrame=true}
        else if(ball===2){msg=up===0?'سبير! 👏':`وقعت ${k}`;nextFrame=true}
        else{msg=`وقعت ${k}`;ball=2}
      }else{
        if(ball===1){if(k===10){msg='ستراك! 🎉';resetPins()}else msg=`وقعت ${k}`;ball=2}
        else if(ball===2){
          if(rolls[rolls.length-2]===10){if(k===10)resetPins()}
          else if(up===0){resetPins();msg='سبير! 👏'}
          else msg=`وقعت ${k}`;
          if(rolls[rolls.length-2]===10||up===0)ball=3;else{fin();return}
        }
        else{fin();return}
      }
      if(nextFrame){fr++;ball=1;later(Math.round(700/spd),()=>{resetPins();dirty=true;paint()})}
      const bf=$('#bf');if(bf)bf.textContent=fr;
      const bb=$('#bb');if(bb)bb.textContent=ball;
      const bs=$('#bs');if(bs)bs.textContent=tot();
      const bm=$('#bm');if(bm)bm.textContent=msg;
      strip();
      phase='aim';ballT=0;ballU=0;curve=0;spin=0;trail=[];dirty=true;
      paint();
    };
    const fin=()=>{
      over=true;phase='done';strip();
      const s=tot(),b=Math.max(s,store.get('bowlbest',0));store.set('bowlbest',b);
      SFX.play('win');confetti();
      el.insertAdjacentHTML('beforeend',`<div class="panel pop"><div class="big gold">خلصت! نتيجتك ${s} · أحسن ${b}</div></div><button class="btn" id="nw">العب تاني</button>`);
      const nw=$('#nw');if(nw)nw.onclick=start;
      const bm=$('#bm');if(bm)bm.textContent='';
    };
    /* ---------- drag ---------- */
    const pos=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
    listen(cv,'pointerdown',e=>{
      if(over||phase!=='aim')return;
      e.preventDefault();
      const p=pos(e);drag={x0:p.x,y0:p.y,du:0,power:.5};dirty=true;
      try{cv.setPointerCapture(e.pointerId)}catch(x){}
    });
    listen(cv,'pointermove',e=>{
      if(!drag)return;
      e.preventDefault();
      const p=pos(e);
      drag.du=Math.max(-1,Math.min(1,((p.x-drag.x0)/HALF)*2.2));
      drag.power=Math.max(.12,Math.min(1,(drag.y0-p.y)/260));
      dirty=true;
    });
    const release=()=>{
      if(!drag)return;
      const d=drag;drag=null;dirty=true;
      throwBall(d.du,Math.max(.35,d.power));
    };
    listen(cv,'pointerup',release);listen(cv,'pointercancel',()=>{drag=null});
    /* ---------- loop ---------- */
    every(20,()=>{
      if(!ok())return;
      if(phase==='aim'&&!drag&&!dirty)return;
      dirty=false;
      if(phase==='roll'){
        ballT+=0.014*spd*(0.6+power*0.8);
        trail.push({x:PX(ballU+curve*ballT,ballT),y:PY(ballT),r:34*sc(ballT)});
        if(trail.length>7)trail.shift();
        if(ballT>=1){
          ballT=1;phase='hit';
          const k=settlePins(spin);
          for(let i=0;i<10;i++){if(!standing[i]&&!down[i])down[i]=true}
          shk=9;
          for(let i=0;i<10;i++)crashes.push({x:PIN[i].x+(Math.random()-.5)*40,y:PIN[i].y+(Math.random()-.5)*20,r:3+Math.random()*4,l:22,c:['#fff','#ffe082','#ffab91'][i%3]});
          SFX.play('click');beep(220,.18,'square',.10);
          later(Math.round(560/spd),()=>after(k));
        }
      }else if(phase==='hit'){
        tilt=tilt.map((v,i)=>down[i]?Math.min(1,v+.10*spd):v);
        crashes.forEach(c=>{c.y-=1.2*spd;c.x+=(Math.random()-.5)*2;c.l--});
        crashes=crashes.filter(c=>c.l>0);
        if(shk>0){shk*=.86;if(shk<.5)shk=0}
      }
      paint();
    });
    window.__bw=()=>({
      rolls:()=>rolls,tot:tot,score:score,frame:()=>fr,ball:()=>ball,over:()=>over,phase:()=>phase,
      standing:()=>standing.slice(),down:()=>down.slice(),msg:()=>msg,
      throwAt:(aim,pw)=>throwBall(aim,pw===undefined?.9:pw),
      tapA:(a,p)=>throwBall(a,p===undefined?.9:p),
      speed:x=>{spd=x},ballT:()=>ballT,
      pinPos:i=>({x:PIN[i].x,y:PIN[i].y,h:PIN[i].h,u:PIN[i].u,t:PIN[i].t}),
      canvas:()=>cv,size:()=>({w:W,h:H})
    });
    paintBgLayer();strip();dirty=true;paint();
  };
  start();
});
