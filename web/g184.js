/* ===== ارسم الطريق ===== */
add('drawroad','ارسم الطريق','✏️','ألعاب ذكاء','ارسم خطوط بصباعك توصّل الكورة للكاس، الحبر محدود',el=>{
  const ok=alive();
  const W=640,H=800,BR=14,LT=9,GR=0.36,CW=56,CH=72,FLOOR=748;
  const LV=[
    {sx:150,cx:480,ink:900,w:[]},
    {sx:320,cx:130,ink:900,w:[[200,380,440,380]]},
    {sx:100,cx:520,ink:850,w:[[150,300,360,380]]},
    {sx:500,cx:320,ink:800,w:[[380,300,610,300],[30,500,260,500]]},
    {sx:320,cx:320,ink:700,w:[[150,360,490,360]]},
    {sx:80,cx:540,ink:800,w:[[0,330,300,330],[340,330,640,330]]},
    {sx:320,cx:90,ink:800,w:[[200,300,640,300],[300,520,640,520]]},
    {sx:550,cx:320,ink:700,w:[[100,280,420,280],[220,480,640,480],[0,620,150,620]]}
  ];
  let li=0,lines=[],ink=0,bx=0,by=0,vx=0,vy=0,state='draw',fr=0,fx=[],pointer=null,lastP=null,won=false,fails=0,tries=0,strokes=[];
  let best=Number(store.get('drawbest',0))||0,fast=Number(store.get('drawFewest',0))||0;
  el.innerHTML=`<div id="dend" class="panel" hidden style="text-align:center;margin-bottom:10px"><strong id="dtitle" style="font-size:20px;color:#ffd54a"></strong><p id="dscore"></p><p class="muted" id="drecord"></p><div style="display:flex;gap:8px"><button class="btn" id="dnext" style="flex:1"></button><button class="btn alt" id="dshare" hidden style="flex:1">شارك نتيجتك</button></div></div><div class="panel row" style="justify-content:space-between;gap:4px"><span style="white-space:nowrap">مرحلة <b class="gold" id="dl" style="font-size:19px">1</b>/${LV.length}</span><span style="white-space:nowrap">حبر <b id="di" style="font-size:17px">0</b>%</span><span style="white-space:nowrap">أحسن <b class="gold" id="db" style="font-size:17px">${best||0}</b></span></div><canvas id="dc" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas><div style="display:flex;gap:8px;margin-top:8px;max-width:360px;margin-left:auto;margin-right:auto"><button class="btn" id="dgo" style="flex:1 1 0;white-space:nowrap;font-size:15px;padding:12px 6px">اسقط الكورة</button><button class="btn" id="dclr" style="flex:1 1 0;white-space:nowrap;font-size:15px;padding:12px 6px">امسح الخطوط</button><button class="btn alt" id="dundo" style="flex:1 1 0;white-space:nowrap;font-size:15px;padding:12px 4px">تراجع</button></div><div class="panel" id="dm" style="text-align:center;font-size:14px;margin-top:8px">ارسم خط بصباعك من الكورة للكاس، وبعدين دوس اسقط</div>`;
  const cv=$('#dc'),g=cv.getContext('2d');
  const L=()=>LV[li];
  const hud=()=>{const a=$('#dl');if(a)a.textContent=li+1;const b=$('#db');if(b)b.textContent=best||0;const c=$('#di');if(c)c.textContent=Math.max(0,Math.round(ink/L().ink*100));$('#dundo').disabled=state!=='draw'||!strokes.length;$('#dclr').disabled=won;$('#dgo').disabled=won;$('#dgo').textContent=state==='fall'?'وقّف المحاولة':'اسقط الكورة'};
  const msg=t=>{const m=$('#dm');if(m)m.textContent=t};
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;
  (()=>{
    const b=bg.getContext('2d');
    const gr=b.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#fdf3d6');gr.addColorStop(1,'#f0d9a0');
    b.fillStyle=gr;b.fillRect(0,0,W,H);
    b.strokeStyle='rgba(120,90,40,.12)';b.lineWidth=2;
    for(let x=0;x<=W;x+=40){b.beginPath();b.moveTo(x,0);b.lineTo(x,H);b.stroke()}
    for(let y=0;y<=H;y+=40){b.beginPath();b.moveTo(0,y);b.lineTo(W,y);b.stroke()}
  })();
  const cupSegs=()=>{const cx=L().cx;return [[cx-CW,FLOOR-CH,cx-CW,FLOOR],[cx+CW,FLOOR-CH,cx+CW,FLOOR],[cx-CW,FLOOR,cx+CW,FLOOR]]};
  const allSegs=()=>lines.concat(L().w,cupSegs());
  const reset=()=>{bx=L().sx;by=110;vx=0;vy=0;state='draw';fr=0};
  const load=i=>{li=i;lines=[];strokes=[];ink=L().ink;fx=[];pointer=null;lastP=null;won=false;reset();hud();
    $('#dend').hidden=true;msg('ارسم خط يوصّل الكورة للكاس، وبعدين اسقطها');paint()};
  const collide=s=>{
    const [x1,y1,x2,y2]=s;const dx=x2-x1,dy=y2-y1,l2=dx*dx+dy*dy||1;
    let t=((bx-x1)*dx+(by-y1)*dy)/l2;t=Math.max(0,Math.min(1,t));
    const px=x1+dx*t,py=y1+dy*t;let nx=bx-px,ny=by-py;const d=Math.hypot(nx,ny);
    const r=BR+LT/2;
    if(d>=r)return;
    if(d<0.001){nx=0;ny=-1}else{nx/=d;ny/=d}
    bx=px+nx*r;by=py+ny*r;
    const dn=vx*nx+vy*ny;
    if(dn<0){vx-=(1.3)*dn*nx;vy-=(1.3)*dn*ny;const tx=-ny,ty=nx,dt=vx*tx+vy*ty;vx-=dt*tx*0.012;vy-=dt*ty*0.012}
  };
  const win=()=>{
    won=true;state='won';beep(880,.12);
    if(li+1>best){best=li+1;store.set('drawbest',best)}
    hud();
    for(let i=0;i<30;i++)fx.push({x:L().cx,y:FLOOR-30,vx:(Math.random()-.5)*10,vy:-Math.random()*10,t:20+Math.random()*16,c:['#ff3d71','#ffd23a','#2ee6a6','#3aa0ff'][i%4]});
    const last=li===LV.length-1,bumped=last&&tries>0&&(!fast||tries<fast);
    if(bumped){fast=tries;store.set('drawFewest',tries)}
    $('#dend').hidden=false;$('#dtitle').textContent=last?'خلّصت كل المراحل!':'الكورة وصلت للكاس!';
    $('#dscore').textContent=last?scoreLine():`خلصت مرحلة ${li+1} · باقي ${LV.length-li-1}`;
    $('#drecord').textContent=last?(bumped?`رقم جديد: ${fast} محاولة`:`أقل عدد محاولات: ${fast}`):'';
    $('#dnext').textContent=last?'العب تاني':'المرحلة الجاية';
    $('#dshare').hidden=!last;$('#dshare').style.display=last?'':'none';
  };
  const scoreLine=()=>`خلصت ${LV.length} مراحل في ${tries} محاولة`;

  const step=()=>{
    fx=fx.filter(f=>{f.x+=f.vx;f.y+=f.vy;f.vy+=0.4;f.t--;return f.t>0});
    if(state!=='fall')return;
    fr++;
    const sg=allSegs();for(let s=0;s<4;s++){
      vy+=GR/4;bx+=vx/4;by+=vy/4;
      for(const q of sg)collide(q);
      const sp=Math.hypot(vx,vy);if(sp>16){vx*=16/sp;vy*=16/sp}
    }
    const cx=L().cx;
    if(bx>cx-CW+BR*0.4&&bx<cx+CW-BR*0.4&&by>FLOOR-CH+14){win();return}
    if(by>H+60||bx<-60||bx>W+60||fr>1100){fails++;reset();hud();msg('الكورة وقعت بعيد، عدّل الخطوط وجرّب تاني')}
  };
  const paint=()=>{
    g.drawImage(bg,0,0);
    g.lineCap='round';g.lineJoin='round';
    // static walls
    g.strokeStyle='#5b4a8a';g.lineWidth=LT+6;
    for(const s of L().w){g.beginPath();g.moveTo(s[0],s[1]);g.lineTo(s[2],s[3]);g.stroke()}
    // cup
    const cx=L().cx;
    g.fillStyle='rgba(46,230,166,.22)';g.fillRect(cx-CW,FLOOR-CH,CW*2,CH);
    g.strokeStyle='#14a87a';g.lineWidth=LT+3;
    g.beginPath();g.moveTo(cx-CW,FLOOR-CH);g.lineTo(cx-CW,FLOOR);g.lineTo(cx+CW,FLOOR);g.lineTo(cx+CW,FLOOR-CH);g.stroke();
    g.fillStyle='#14a87a';g.font='bold 22px system-ui';g.textAlign='center';g.fillText('الكاس',cx,FLOOR-CH-10);
    // drawn lines
    g.strokeStyle='#2b6cff';g.lineWidth=LT;
    for(const s of lines){g.beginPath();g.moveTo(s[0],s[1]);g.lineTo(s[2],s[3]);g.stroke()}
    // spawn marker
    if(state==='draw'){g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=2;g.setLineDash([6,6]);g.beginPath();g.moveTo(bx,bx?by+BR:0);g.lineTo(bx,by+BR+90);g.stroke();g.setLineDash([])}
    // ball
    g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(bx+3,by+BR*0.9,BR,BR*0.6,0,0,7);g.fill();
    const bgd=g.createRadialGradient(bx-4,by-5,2,bx,by,BR*1.1);
    bgd.addColorStop(0,'#fff');bgd.addColorStop(.3,'#ff6b8a');bgd.addColorStop(1,'#d01c4a');
    g.fillStyle=bgd;g.beginPath();g.arc(bx,by,BR,0,7);g.fill();
    for(const f of fx){g.globalAlpha=Math.min(1,f.t/10);g.fillStyle=f.c;g.beginPath();g.arc(f.x,f.y,5,0,7);g.fill()}
    g.globalAlpha=1;
    // ink bar
    g.fillStyle='rgba(0,0,0,.15)';g.fillRect(20,16,W-40,12);
    g.fillStyle=ink/L().ink>0.25?'#2b6cff':'#e03a3a';g.fillRect(20,16,(W-40)*Math.max(0,ink)/L().ink,12);
  };
  const pt=e=>{const r=cv.getBoundingClientRect();return [Math.max(0,Math.min(W,(e.clientX-r.left)*W/r.width)),Math.max(0,Math.min(H,(e.clientY-r.top)*H/r.height))]};
  const release=()=>{pointer=null;lastP=null};
  listen(cv,'pointerdown',e=>{if(state!=='draw'||pointer!==null||e.button!==0||ink<=0)return;pointer=e.pointerId;lastP=pt(e);e.preventDefault();try{cv.setPointerCapture(pointer)}catch{} });
  const extend=e=>{
    if(!lastP||state!=='draw'||e.pointerId!==pointer||ink<=0)return;
    const p=pt(e),d=Math.hypot(p[0]-lastP[0],p[1]-lastP[1]);if(d<8)return;
    if(!strokes.length||strokes.at(-1).id!==lastP.stroke)strokes.push({id:Symbol(),idx:lines.length,ink});
    const k=Math.min(1,ink/d),q=[lastP[0]+(p[0]-lastP[0])*k,lastP[1]+(p[1]-lastP[1])*k];
    lines.push([...lastP,...q]);ink=Math.max(0,ink-d);q.stroke=strokes.at(-1).id;lastP=q;hud();paint();
  };
  listen(cv,'pointermove',extend);
  listen(cv,'pointerup',e=>{if(e.pointerId===pointer){extend(e);release()}});
  for(const kind of ['pointercancel','lostpointercapture'])listen(cv,kind,e=>{if(e.pointerId===pointer)release()});
  $('#dgo').onclick=()=>{if(won)return;release();if(state==='draw'){state='fall';tries++;fr=0;vx=vy=0;msg('الكورة بتتحرك...')}else{reset();msg('عدّل الخطوط وجرّب تاني')}hud();paint()};
  $('#dclr').onclick=()=>{if(won)return;release();lines=[];strokes=[];ink=L().ink;reset();hud();paint();msg('اتمسحت الخطوط، ارسم من جديد')};
  $('#dundo').onclick=()=>{if(state!=='draw'||!strokes.length)return;release();const prev=strokes.pop();lines.splice(prev.idx);ink=prev.ink;hud();paint();msg('رجّعت آخر خط')};
  $('#dnext').onclick=()=>{if(!won)return;const last=li===LV.length-1;if(last)tries=fails=0;load(last?0:li+1)};
  $('#dshare').onclick=()=>{if(won&&li===LV.length-1)shareResult('drawroad','ارسم الطريق · '+scoreLine())};
  let loopOn=true;
  onLeave(()=>{delete window.__dw});
  window.__dw=()=>({level:()=>li,state:()=>state,ink:()=>Math.round(ink),lines:()=>lines.length,won:()=>won,best:()=>best,tries:()=>tries,fails:()=>fails,ball:()=>[Math.round(bx),Math.round(by)],
    step:n=>{for(let i=0;i<n;i++)step();paint()},off:()=>{loopOn=false},load:i=>load(i),place:(x,y,dx=0,dy=3)=>{bx=x;by=y;vx=dx;vy=dy}});
  load(0);
  every(16,()=>{if(!loopOn||state!=='fall'&&!fx.length)return;step();paint()});
});
