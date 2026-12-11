/* ===== القفّاز ===== */
add('jumper','القفّاز','🦘','ألعاب سرعة','اطلع لفوق على المنصات من غير ما تقع',el=>{
  const W=360,H=500;
  let gen=0,stopPaint=null;
  const start=()=>{
    const my=++gen;
    if(stopPaint){stopPaint();stopPaint=null}
    const best0=+(store.get('jump',0)||0);
    el.innerHTML=`<style>
.jp-hud{display:flex;justify-content:space-around;align-items:center;padding:5px 6px;margin-bottom:6px}
.jp-k{font-size:12px;color:#cfc6ff;white-space:nowrap;text-align:center}
.jp-k b{display:block;font-size:20px;line-height:1.2}
.jp-wrap{position:relative;width:100%;max-width:314px;margin:0 auto;aspect-ratio:360/500}
.jp-wrap>canvas{position:absolute;inset:0;width:100%;height:100%;border-radius:14px;box-shadow:0 10px 26px #00000066;touch-action:none;display:block}
.jp-btn{position:absolute;bottom:10px;width:52px;height:52px;border-radius:50%;border:0;background:rgba(255,255,255,.16);color:#fff;font-size:20px;line-height:1;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(2px);box-shadow:0 3px 10px #0006}
.jp-btn:active{background:rgba(255,255,255,.3)}
#jp-l{left:12px}
#jp-r{right:12px}
.jp-msg{text-align:center;min-height:18px;margin:6px 0 0;font-size:12px;line-height:1.4}
.jp-end{margin-top:8px}
</style>
<div class="panel row jp-hud"><span class="jp-k">ارتفاع<b class="gold" id="jp-s">0</b></span><span class="jp-k">حبوب<b class="gold" id="jp-p">0</b></span><span class="jp-k">أفضل<b class="gold" id="jp-b">${best0}</b></span></div>
<div class="jp-wrap"><canvas id="jpcv" width="${W}" height="${H}"></canvas><button class="jp-btn" id="jp-l" aria-label="شمال">←</button><button class="jp-btn" id="jp-r" aria-label="يمين">→</button></div>
<p id="jp-msg" class="muted jp-msg">اضغط على النص الشمال أو اليمين · الموز بيقفّزك أعلى</p>`;
    const cv=$('#jpcv'),g=cv.getContext('2d');
    let x=W/2,y=H-70,vy=-9,vx=0,dir=0,cam=0,score=0,maxH=0,pellets=0,over=false,frz=false,tick=0,sq=0,face=1;
    let P=[],PL=[],dust=[],trail=[];
    const ST=Array.from({length:70},()=>({x:Math.random()*W,y:Math.random()*1400,s:Math.random()}));
    const CL=Array.from({length:6},()=>({x:Math.random()*W,y:Math.random()*1400,w:46+Math.random()*60}));
    const addP=(yy)=>{
      const r=Math.random();
      const kind=r<.14?'mv':r<.24?'frag':r<.3?'spring':'n';
      const w=kind==='spring'?52:56;
      const p={x:12+Math.random()*(W-w-24),y:yy,w:w,kind:kind,d:Math.random()<.5?1:-1,gone:0,hit:0};
      P.push(p);
      if(Math.random()<.3)PL.push({x:p.x+p.w/2,y:yy-20,l:0});
      return p;
    };
    P=[];
    let yy=H-40;
    addP(yy);P[0].x=W/2-28;P[0].kind='n';P[0].w=56;
    for(let i=1;i<11;i++){yy-=46+Math.random()*22;addP(yy)}
    const hud=()=>{const a=$('#jp-s'),b=$('#jp-p'),c=$('#jp-b');
      if(a)a.textContent=score;if(b)b.textContent=pellets;if(c)c.textContent=Math.max(best0,score)};
    const rr=(x0,y0,w0,h0,r0)=>{g.beginPath();g.moveTo(x0+r0,y0);g.arcTo(x0+w0,y0,x0+w0,y0+h0,r0);g.arcTo(x0+w0,y0+h0,x0,y0+h0,r0);g.arcTo(x0,y0+h0,x0,y0,r0);g.arcTo(x0,y0,x0+w0,y0,r0);g.closePath()};
    const draw=()=>{
      const hgt=Math.max(0,-cam),lv=Math.min(1,hgt/2600);
      const sk=g.createLinearGradient(0,0,0,H);
      sk.addColorStop(0,lv>.55?'#05030f':'#0d1b3e');
      sk.addColorStop(.55,lv>.4?'#2a1a52':'#1e3a6e');
      sk.addColorStop(1,lv>.7?'#3a2a66':'#3d78bd');
      g.fillStyle=sk;g.fillRect(0,0,W,H);
      if(lv>.35){
        g.fillStyle='rgba(255,255,255,.9)';
        for(let i=0;i<26;i++){const sx=(i*97+((i*37)%53))%W,sy=((i*211-cam*.12)%H+H)%H;
          if(sy>H-4)continue;g.globalAlpha=.25+((i*13)%7)/10;g.fillRect(sx,sy,2,2)}
        g.globalAlpha=1;
        g.fillStyle='#fff8d6';g.beginPath();g.arc(W-64,86,26,0,7);g.fill();
        g.fillStyle='rgba(255,248,214,.12)';g.beginPath();g.arc(W-64,86,46,0,7);g.fill();
      }
      ST.forEach(q=>{const sy=((q.y-cam*.18*(.4+q.s))%1400+1400)%1400;if(sy>H)return;
        g.globalAlpha=.25+q.s*.6;g.fillStyle='#fff';g.fillRect(q.x,sy,1+q.s*1.6,1+q.s*1.6)});
      g.globalAlpha=.14;g.fillStyle='#fff';
      CL.forEach(c=>{const sy=((c.y-cam*.32)%1400+1400)%1400;if(sy>H+40)return;
        rr(c.x,sy,c.w,14,7);g.fill();rr(c.x+10,sy-8,c.w*.5,14,7);g.fill()});
      g.globalAlpha=1;
      P.forEach(p=>{
        const py=p.y-cam;
        if(py<-30||py>H+30||p.gone>0)return;
        const kind=p.kind;
        g.shadowColor=kind==='mv'?'#40c4ff':kind==='spring'?'#ffd54a':'rgba(0,0,0,.5)';
        g.shadowBlur=kind==='n'?5:12;
        const gr=g.createLinearGradient(0,py,0,py+11);
        if(kind==='mv'){gr.addColorStop(0,'#80d8ff');gr.addColorStop(1,'#0277bd')}
        else if(kind==='frag'){gr.addColorStop(0,'#c99a6b');gr.addColorStop(1,'#7b4a26')}
        else if(kind==='spring'){gr.addColorStop(0,'#ffe082');gr.addColorStop(1,'#f9a825')}
        else{gr.addColorStop(0,'#aed581');gr.addColorStop(1,'#33691e')}
        g.fillStyle=gr;rr(p.x,py,p.w,11,5);g.fill();
        g.shadowBlur=0;
        g.fillStyle='rgba(255,255,255,.4)';g.fillRect(p.x+7,py+2,p.w-14,2);
        if(kind==='spring'){g.strokeStyle='#ff8f00';g.lineWidth=2;g.beginPath();
          for(let k=0;k<3;k++){g.moveTo(p.x+p.w/2-7,py-3-k*4);g.lineTo(p.x+p.w/2+7,py-5-k*4)}g.stroke()}
        if(kind==='frag'){g.strokeStyle='rgba(60,30,10,.5)';g.lineWidth=1.5;g.beginPath();
          g.moveTo(p.x+p.w*.35,py+2);g.lineTo(p.x+p.w*.45,py+9);g.moveTo(p.x+p.w*.65,py+2);g.lineTo(p.x+p.w*.58,py+9);g.stroke()}
      });
      PL.forEach(q=>{
        if(q.l)return;
        const qy=q.y-cam;if(qy<-20||qy>H+20)return;
        g.fillStyle='rgba(255,213,74,.25)';g.beginPath();g.arc(q.x,qy,11,0,7);g.fill();
        g.fillStyle='#ffd54a';g.beginPath();g.arc(q.x,qy,5.5,0,7);g.fill();
        g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.arc(q.x-2,qy-2,1.8,0,7);g.fill();
      });
      trail.forEach(t=>{g.globalAlpha=t.l/14*.3;g.fillStyle='#ffcc80';g.beginPath();g.arc(t.x,t.y-cam,7*t.l/14,0,7);g.fill()});
      dust.forEach(d=>{g.globalAlpha=d.l/18;g.fillStyle='#fff';g.beginPath();g.arc(d.x,d.y-cam,d.r,0,7);g.fill()});
      g.globalAlpha=1;
      const cx=x,cy=y-cam;
      const sx=1+Math.min(.22,Math.abs(vy)*.016)*(sq>0?-.6:1),sy=1+Math.min(.28,Math.abs(vy)*.022)*(sq>0?-1:1);
      g.save();g.translate(cx,cy);g.scale(sx,sy);
      g.fillStyle='#b9711f';g.beginPath();g.ellipse(-face*13,7,10,4,-face*.4,0,7);g.fill();
      const bg=g.createRadialGradient(-3,-4,2,0,0,15);bg.addColorStop(0,'#ffd180');bg.addColorStop(1,'#e08a1e');
      g.fillStyle=bg;g.beginPath();g.ellipse(0,0,12,13,0,0,7);g.fill();
      g.fillStyle='#e08a1e';g.beginPath();g.ellipse(-6,-15,3.5,8,-.2,0,7);g.fill();g.beginPath();g.ellipse(6,-15,3.5,8,.2,0,7);g.fill();
      g.fillStyle='#ffe0b2';g.beginPath();g.ellipse(0,5,7,6,0,0,7);g.fill();
      g.fillStyle='#fff';g.beginPath();g.arc(-4+face*2,-4,3.4,0,7);g.arc(5+face*2,-4,3.4,0,7);g.fill();
      g.fillStyle='#111';g.beginPath();g.arc(-4+face*3,-4,1.7,0,7);g.arc(5+face*3,-4,1.7,0,7);g.fill();
      g.fillStyle='#d84315';g.beginPath();g.arc(face*2,0,2,0,7);g.fill();
      g.restore();
    };
    const step=()=>{
      if(over||frz)return;
      tick++;
      if(sq>0)sq--;
      trail.push({x:x,y:y+8,l:14});trail.forEach(t=>t.l--);trail=trail.filter(t=>t.l>0);
      dust.forEach(d=>{d.y+=.35;d.l--;d.r*=.99});dust=dust.filter(d=>d.l>0);
      if(dir)face=dir;
      vx+=(dir*5-vx)*.35;x+=vx;
      if(x<-14)x=W+14;if(x>W+14)x=-14;
      vy+=.42;y+=vy;
      P.forEach(p=>{if(p.gone>0){p.gone--;return}
        if(p.kind==='mv'){p.x+=p.d*.9;if(p.x<8||p.x+p.w>W-8)p.d*=-1}
        if(vy>0&&y+12>=p.y&&y+12<=p.y+vy+12&&x>p.x-8&&x<p.x+p.w+8){
          if(p.kind==='frag'){p.gone=30;beep(220,.06);sq=4;return}
          vy=p.kind==='spring'?-18:-11.4;
          sq=6;beep(p.kind==='spring'?880:620,.05);
          for(let k=0;k<7;k++)dust.push({x:x+(Math.random()-.5)*22,y:p.y+4,l:16,r:2+Math.random()*2});
        }});
      P.forEach(p=>{if(p.gone>0&&p.gone<=1)p.dead=true});
      PL.forEach(q=>{if(!q.l&&Math.abs(x-q.x)<16&&Math.abs((y+8)-q.y)<20){q.l=1;pellets++;beep(1000,.08)}});
      P=P.filter(p=>!p.dead&&p.y-cam<H+120);
      PL=PL.filter(q=>!q.l&&q.y-cam<H+120);
      while(P.length<12){const top=Math.min.apply(null,P.map(p=>p.y));addP(top-(44+Math.random()*26))}
      if(y-cam<H*.4)cam=y-H*.4;
      const hh=Math.max(0,Math.floor((H-70-y)/4));
      if(hh>maxH)maxH=hh;
      const h=maxH+pellets*5;
      if(h>score){score=h;hud()}
      if(y-cam>H+40){over=true;const b=Math.max(best0,score);store.set('jump',b);
        const rec=score>best0&&score>0;
        if(rec){SFX.play('win');confetti()}
        hud();
        el.insertAdjacentHTML('beforeend',`<div class="panel pop jp-end"><div class="big gold">ارتفاعك ${score}</div><p class="muted">جمعت ${pellets} حبة · ${rec?'رقم قياسي جديد':'أفضل نتيجة '+b}</p><button class="btn" id="jp-again">العب تاني</button></div>`);
        const n=$('#jp-again');if(n)n.onclick=start;beep(150,.3,'sawtooth',.1)}
    };
    stopPaint=every(16,()=>{step();draw()});
    const hold=(b,d)=>{listen(b,'pointerdown',e=>{e.preventDefault();dir=d});listen(b,'pointerup',()=>{dir=0});listen(b,'pointerleave',()=>{dir=0});listen(b,'pointercancel',()=>{dir=0})};
    hold($('#jp-l'),-1);hold($('#jp-r'),1);
    listen(cv,'pointerdown',e=>{const r=cv.getBoundingClientRect();dir=(e.clientX-r.left)<r.width/2?-1:1});
    listen(cv,'pointerup',()=>{dir=0});
    listen(document,'keydown',e=>{if(e.key==='ArrowLeft')dir=-1;if(e.key==='ArrowRight')dir=1});
    listen(document,'keyup',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight')dir=0});
    hud();
    window.__jp2=()=>({W:W,H:H,
      s:()=>({x:x,y:y,cam:cam,vy:vy,score:score,pellets:pellets,over:over,dir:dir}),
      P:()=>P.map(p=>({x:p.x,y:p.y,w:p.w,kind:p.kind,gone:p.gone})),
      PL:()=>PL.map(q=>({x:q.x,y:q.y})),
      setPos:(nx,ny,nvy)=>{x=nx;y=ny;if(nvy!==undefined)vy=nvy},
      setPellet:(px,py)=>{PL.push({x:px,y:py,l:0})},
      freeze:v=>{frz=!!v},canvas:()=>cv,restart:()=>start(),best:()=>+(store.get('jump',0)||0),
      hud:()=>({s:$('#jp-s').textContent,p:$('#jp-p').textContent,b:$('#jp-b').textContent}),
      canvasRect:()=>{const r=cv.getBoundingClientRect();return{left:r.left,top:r.top,width:r.width,height:r.height}},
      msgRect:()=>{const m=$('#jp-msg');if(!m)return null;const r=m.getBoundingClientRect();return{top:Math.round(r.top),bottom:Math.round(r.bottom)}},
      btnRect:()=>{const b=$('#jp-r');if(!b)return null;const r=b.getBoundingClientRect();return{left:Math.round(r.left),right:Math.round(r.right),bottom:Math.round(r.bottom)}}});
  };
  start();
});
