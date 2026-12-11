/* ===== لا تدوس الأبيض (بلاطات البيانو) ===== */
add('tiles','لا تدوس الأبيض','🎹','ألعاب سرعة','دوس على البلاطة السودا بس — والسرعة بتزيد كل ما تجيب نقط',el=>{
  const W=300,H=380,TH=95,LW=W/4,LANES=4,DZ=H-TH;
  const COL=['#ef5350','#42a5f5','#66bb6a','#ffca28'];
  const best=()=>{const v=store.get('tilesbest',0);return typeof v==='number'?v:0};
  const STYLE=`<style>
#tlroot{max-width:320px;margin:0 auto}
#tlroot *{box-sizing:border-box}
#tlroot .hud{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));text-align:center;font-size:12.5px;padding:8px 6px;border-radius:16px;background:#ffffff0d;border:1px solid #ffffff14;margin-bottom:6px;color:#cfc6ff}
#tlroot .hud b{display:block;font-size:18px;color:#ffd54a;line-height:1.35;font-weight:800}
#tlroot .spd{display:flex;gap:3px;justify-content:center;margin-top:6px}
#tlroot .spd i{width:9px;height:9px;border-radius:2px;background:#ffffff1f}
#tlroot .spd i.on{background:#ffd54a;box-shadow:0 0 6px #ffd54a66}
#tlroot canvas{display:block;width:100%;max-width:300px;height:auto;margin:0 auto;border-radius:14px;background:#0b0620;box-shadow:0 8px 20px #0007;touch-action:none}
#tlroot .tip{text-align:center;font-size:12px;opacity:.72;margin-top:7px}
</style>`;
  const start=()=>{
    const ok=alive();
    el.innerHTML=STYLE+`<div id="tlroot">
      <div class="hud">
        <div>نقاط<b id="tlsc">0</b></div>
        <div>أحسن<b>${best()}</b></div>
        <div>سرعة<div class="spd" id="tlsp">${[0,1,2,3,4].map(i=>`<i class="${i<1?'on':''}"></i>`).join('')}</div></div>
      </div>
      <canvas id="tlcv" width="${W}" height="${H}"></canvas>
      <div class="tip">دوس البلاطة السودا اللي تحت خالص — والسرعة بتزيد مع النقط</div>
    </div>`;
    const cv=$('#tlcv',el),g=cv.getContext('2d');
    const best0=best();
    let rows=[],score=0,run=false,done=false,tick=0,spd=3,bad=null,fx=[],lf=[0,0,0,0],shake=0,stopLoop=null,lastLine='';
    const mk=y=>({k:Math.floor(Math.random()*LANES),y,d:0,hp:0});
    for(let i=0;i<5;i++)rows.push(mk(DZ-TH*i));
    const low=()=>rows.find(r=>!r.d);
    const spSeg=()=>Math.min(5,1+Math.floor(score/6));
    const hud=()=>{
      const a=$('#tlsc',el);if(a)a.textContent=score;
      const s=$('#tlsp',el);
      if(s){const n=spSeg();[...s.children].forEach((c,i)=>c.className=i<n?'on':'')}
    };
    const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
    const paint=()=>{
      const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#fbfbfe');bg.addColorStop(1,'#ecedf6');
      g.fillStyle=bg;g.fillRect(0,0,W,H);
      const danger=!!rows.find(r=>!r.d&&r.y>DZ-6);
      g.fillStyle=danger?'rgba(239,83,80,.13)':'rgba(20,20,60,.035)';g.fillRect(0,DZ,W,TH);
      g.strokeStyle='#dfe1ee';g.lineWidth=1;
      for(let i=1;i<LANES;i++){g.beginPath();g.moveTo(i*LW,0);g.lineTo(i*LW,H);g.stroke()}
      const gl=g.createLinearGradient(0,DZ-18,0,DZ);gl.addColorStop(0,'rgba(255,179,0,0)');gl.addColorStop(1,danger?'rgba(229,57,53,.26)':'rgba(255,179,0,.24)');
      g.fillStyle=gl;g.fillRect(0,DZ-18,W,18);
      g.strokeStyle=danger?'#e53935':'#ffb300';g.lineWidth=2;g.beginPath();g.moveTo(0,DZ);g.lineTo(W,DZ);g.stroke();
      lf.forEach((v,i)=>{if(v>0.02){g.fillStyle=COL[i];g.globalAlpha=v*.26;g.fillRect(i*LW,DZ,LW,TH);g.globalAlpha=1}});
      [0,1,2,3].forEach(i=>{g.fillStyle=COL[i];g.globalAlpha=.8;rr(i*LW+16,H-15,LW-32,6,3);g.fill();g.globalAlpha=1});
      g.save();
      if(shake>0)g.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);
      rows.forEach(r=>{
        const x=r.k*LW,y=r.y;
        if(r.d){
          g.fillStyle='rgba(150,154,182,'+(0.20+Math.max(0,r.hp)/14*0.45)+')';rr(x+4,y+4,LW-8,TH-8,12);g.fill();
        }else{
          const gr=g.createLinearGradient(0,y,0,y+TH);gr.addColorStop(0,'#2e2e42');gr.addColorStop(1,'#0b0b13');
          g.fillStyle=gr;rr(x+4,y+4,LW-8,TH-8,12);g.fill();
          g.fillStyle=COL[r.k];rr(x+4,y+6,6,TH-12,3);g.fill();
          g.fillStyle='rgba(255,255,255,.16)';rr(x+15,y+11,LW-29,7,3.5);g.fill();
          if(r===low()&&!run&&!done){g.fillStyle='#fff';g.font='bold 16px sans-serif';g.textAlign='center';g.direction='ltr';g.fillText('ابدأ',x+LW/2,y+TH/2+6)}
        }
      });
      if(bad&&done){
        const bx=bad.c*LW,by=bad.y;
        g.fillStyle='rgba(229,57,53,.62)';rr(bx+4,by+4,LW-8,TH-8,12);g.fill();
        g.fillStyle='#fff';g.font='bold 34px sans-serif';g.textAlign='center';g.direction='ltr';g.fillText('X',bx+LW/2,by+TH/2+12);
        g.fillStyle='rgba(229,57,53,.10)';g.fillRect(0,0,W,H);
      }
      fx.forEach(f=>{const t=1-f.l/16;g.strokeStyle='rgba(245,158,11,'+((1-t)*.9)+')';g.lineWidth=3*(1-t)+1;g.beginPath();g.arc(f.x,f.y,8+t*26,0,7);g.stroke()});
      g.restore();
      g.fillStyle='rgba(20,20,60,.10)';g.font='bold 74px sans-serif';g.textAlign='center';g.direction='ltr';g.fillText(score,W/2,88);
    };
    const hitTile=(r,c)=>{
      r.d=1;r.hp=14;score++;run=true;spd=Math.min(9,3+score*.07);
      lf[c]=1;fx.push({x:c*LW+LW/2,y:r.y+TH/2,l:16});
      beep(360+Math.min(score,40)*13,.05);
      hud();
    };
    const fail=(why,c,y)=>{if(done)return;done=true;run=false;bad={c,y};shake=13;beep(170,.32,'square',.12);later(700,()=>over(why))};
    const tap=(c,y)=>{
      if(done||!rows.length)return;
      const r=low();
      if(!run){
        if(!r||r.k!==c)return;
        if(y!==undefined&&(y<r.y||y>=r.y+TH))return;
        hitTile(r,c);return;
      }
      const t=rows.find(q=>y>=q.y&&y<q.y+TH);
      if(!t||t.d)return;
      if(t!==r)return;
      if(t.k!==c)return fail('white',c,t.y);
      hitTile(t,c);
    };
    const keyTap=c=>{const r=low();if(done||!r)return;if(!run){if(r.k===c)hitTile(r,c);return}if(r.k===c)hitTile(r,c);else fail('white',c,r.y)};
    const step=()=>{
      tick++;
      if(done||!run)return;
      rows.forEach(r=>{r.y+=spd;if(r.d&&r.hp>0)r.hp--});
      const top=rows[rows.length-1];
      if(top&&top.y>0)rows.push(mk(top.y-TH));
      const r=low();
      if(r&&r.y>=H-2){fail('miss',r.k,Math.max(0,H-TH));return}
      rows=rows.filter(q=>q.y<H+TH);
      fx.forEach(f=>f.l--);fx=fx.filter(f=>f.l>0);
      lf=lf.map(v=>Math.max(0,v-.13));
      if(shake>0)shake=Math.max(0,shake-1.6);
    };
    const plPt=n=>n===0?'ولا نقطة':n===1?'نقطة واحدة':n===2?'نقطتين':(n<=10?n+' نقط':n+' نقطة');
    const over=why=>{
      if(!ok())return;
      if(stopLoop){stopLoop();stopLoop=null}
      const bestStored=best();
      const rec=score>bestStored;
      if(rec)store.set('tilesbest',score);
      const title=rec?'رقم قياسي جديد!':'خلصت الجولة';
      const l1='جمعت '+plPt(score);
      const l2='أحسن نتيجة عندك: '+plPt(Math.max(bestStored,score));
      const l3=why==='miss'?'بلاطة سودا فاتت منك':'دست على البلاطة البيضا';
      lastLine='لا تدوس الأبيض · '+title+' · '+l1;
      el.innerHTML=STYLE+`<div id="tlroot"><div class="panel" id="tlCard" style="text-align:center;padding:14px 12px">
        <div class="big good" id="tlT" style="font-size:18px">${title}</div>
        <div class="gold" id="tlN" style="font-size:46px;font-weight:800;line-height:1.1;margin-top:4px">${score}</div>
        <div class="muted" id="tlL" style="font-size:12.5px;margin-top:4px;line-height:1.75">${l1}<br>${l2}<br>${l3}</div>
        <div style="display:flex;gap:8px;margin-top:12px">
          <button class="btn" id="tlA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>
          <button class="btn alt" id="tlSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button>
        </div></div></div>`;
      const ag=$('#tlA',el);if(ag)ag.onclick=()=>start();
      const sh=$('#tlSh',el);if(sh)sh.onclick=()=>shareResult('tiles',lastLine);
    };
    const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
    listen(cv,'pointerdown',e=>{e.preventDefault();const p=pos(e);tap(Math.max(0,Math.min(LANES-1,Math.floor(p[0]/LW))),p[1])});
    listen(document,'keydown',e=>{const m={a:0,s:1,d:2,f:3}[e.key.toLowerCase()];if(m!==undefined){e.preventDefault();keyTap(m)}});
    const loopFn=()=>{if(!ok())return;if(!$('#tlcv',el))return;step();paint()};
    stopLoop=every(16,loopFn);
    window.__tl=()=>({
      state:()=>({score,run,done,spd,tick,rows:rows.length,best:best(),seg:spSeg()}),
      rows:()=>rows.map(r=>({k:r.k,y:Math.round(r.y),d:r.d})),
      low:()=>{const r=low();return r?{k:r.k,y:Math.round(r.y)}:null},
      tap:(c,y)=>tap(c,y),key:c=>keyTap(c),step:()=>step(),paint:()=>paint(),
      freeze:()=>{if(stopLoop){stopLoop();stopLoop=null}},
      resume:()=>{if(!stopLoop)stopLoop=every(16,loopFn)},
      setY:(i,y)=>{if(rows[i])rows[i].y=y},
      setLowY:y=>{const r=low();if(r)r.y=y},
      over:()=>!!$('#tlCard',el),
      card:()=>!!$('#tlCard',el),cardText:()=>{const c=$('#tlCard',el);return c?c.innerText:''},
      cardFirst:()=>{const c=$('#tlCard',el);return !!(c&&c.parentElement&&c.parentElement.firstElementChild===c)},
      line:()=>lastLine,share:()=>{const b=$('#tlSh',el);if(b){b.click();return true}return false},
      storedBest:()=>best(),
      finishNow:sc=>{if(typeof sc==='number')score=sc;done=false;over('miss');return true},
      canvas:()=>{const c=$('#tlcv',el);if(!c)return null;const d=c.getContext('2d').getImageData(0,0,W,H).data;const s=new Set();for(let i=0;i<d.length;i+=4*37)s.add(d[i]+','+d[i+1]+','+d[i+2]);return {w:c.width,h:c.height,colors:s.size}},
      band:()=>({line:DZ,H}),
      hud:()=>({sc:$('#tlsc',el)?$('#tlsc',el).textContent:null,on:$('#tlsp',el)?[...$('#tlsp',el).children].filter(c=>c.className==='on').length:null})
    });
    paint();
  };
  start();
});
