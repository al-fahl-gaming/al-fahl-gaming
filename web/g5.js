/* ===== الدخيل: مهمة في الفضاء (لعبة أصلية ضد بوتات) ===== */
add('sus','الدخيل: مهمة في الفضاء','🛸','ألعاب أركيد','خمّن المخرب بين الروبوتات',el=>{
  const ok=alive(),TS=20,W=17,H=22,CW=340,CH=440;
  const G=Array.from({length:H},()=>Array(W).fill(1));
  const carve=(a,b,c,d)=>{for(let y=b;y<=d;y++)for(let x=a;x<=c;x++)G[y][x]=0};
  [[1,1,5,5],[7,1,9,5],[11,1,15,5],[1,7,15,9],[1,11,5,15],[7,11,9,15],[11,11,15,15],[1,17,8,20],[10,17,15,20]].forEach(r=>carve(...r));
  [[3,6],[8,6],[13,6],[3,10],[8,10],[13,10],[3,16],[8,16],[13,16]].forEach(([x,y])=>carve(x,y,x,y));
  const ST=[[2,2,'الكهرباء'],[14,2,'المفاعل'],[8,3,'القيادة'],[2,13,'الكافيتريا'],[14,13,'المخزن'],[8,13,'الملاحة'],[3,19,'المحرك'],[14,19,'الأكسجين']];
  const COL=['#ff5252','#40c4ff','#69f0ae','#ffd740','#e040fb','#ff9100'];
  const DEF=['سيف','ريان','هادي','زياد','نور','كريم','ياسر'];
  const names=['أنت'];const fr=shuffle(players());for(const n of [...fr,...DEF]){if(names.length>=6)break;if(!names.includes(n))names.push(n)}
  const imp=rand(6);
  const P=names.map((n,i)=>({n,c:COL[i],x:TS*8+10+(i%3-1)*18,y:TS*8+10+(Math.floor(i/3))*14-7,imp:i===imp,alive:true,bot:i>0,tasks:i===imp?[]:shuffle(ST.map((_,k)=>k)).slice(0,4),done:{},path:[],wait:0,st:'idle',cd:25,knows:-1,rt:0,face:1}));
  const total=P.reduce((a,p)=>a+p.tasks.length,0);let doneN=0;
  let bodies=[],state='play',emUsed=false,toast='',toastT=0,mt=0,joy=null,keys={},speedUp=1,endInfo=null;
  const wall=(px,py)=>{const tx=Math.floor(px/TS),ty=Math.floor(py/TS);return tx<0||ty<0||tx>=W||ty>=H||G[ty][tx]===1};
  const free=(x,y)=>!(wall(x-6,y-6)||wall(x+6,y-6)||wall(x-6,y+6)||wall(x+6,y+6));
  const move=(e,dx,dy)=>{if(free(e.x+dx,e.y))e.x+=dx;if(free(e.x,e.y+dy))e.y+=dy;if(dx)e.face=dx>0?1:-1};
  const tile=e=>[Math.floor(e.x/TS),Math.floor(e.y/TS)];
  const bfs=(a,b)=>{const q=[a],pr={[a]:null},key=t=>t[0]+','+t[1];const seen=new Set([key(a)]),par={};let h=0;while(h<q.length){const c=q[h++];if(c[0]===b[0]&&c[1]===b[1]){const out=[];let k=c;while(k&&!(k[0]===a[0]&&k[1]===a[1])){out.unshift(k);k=par[key(k)]}return out}
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const n=[c[0]+dx,c[1]+dy];if(n[0]<0||n[1]<0||n[0]>=W||n[1]>=H||G[n[1]][n[0]]||seen.has(key(n)))continue;seen.add(key(n));par[key(n)]=c;q.push(n)}}return[]};
  const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  const say=(t)=>{toast=t;toastT=3};
  const aliveP=()=>P.filter(p=>p.alive);
  const checkEnd=()=>{const ia=P.filter(p=>p.alive&&p.imp).length,ca=P.filter(p=>p.alive&&!p.imp).length;let w=null;if(ia===0)w='crew';else if(doneN>=total)w='crew';else if(ia>=ca)w='imp';if(w){state='end';endInfo=w;showEnd()}return !!w};
  const doKill=(k,v)=>{v.alive=false;bodies.push({x:v.x,y:v.y,i:P.indexOf(v),by:P.indexOf(k),rep:false});k.cd=30;
    P.forEach((b,j)=>{if(b.bot&&b.alive&&!b.imp&&b!==v&&dist(b,v)<110){b.knows=P.indexOf(k);b.rt=1.2+Math.random()}});
    if(v===P[0]){say('اتقتلت! 😵 بتتفرج دلوقتي');speedUp=4;beep(150,.5,'sawtooth')}else if(!k.bot)beep(150,.3,'sawtooth');
    else if(P[0].alive&&dist(P[0],v)<110)say('شفت جريمة! 😱 بلّغ!');
    checkEnd()};
  /* ===== اجتماع ===== */
  let ov=null;onLeave(()=>{ov&&ov.remove()});
  const meeting=(rep,bodyI)=>{if(state!=='play')return;state='meet';joy=null;beep(500,.5,'square');
    ov=document.createElement('div');ov.className='ovl';ov.style.cssText='position:fixed;inset:60px 0 0 0;z-index:8;background:#120a2a;overflow:auto;padding:14px';document.body.appendChild(ov);
    const al=aliveP(),witnesses=P.filter(b=>b.bot&&b.alive&&!b.imp&&b.knows>=0&&P[b.knows].alive);
    const lines=P.filter(b=>b.bot&&b.alive).map(b=>{let t;if(!b.imp&&b.knows>=0&&P[b.knows].alive)t=`شفت ${P[b.knows].n} بيقتل! صوّتوا عليه`;else if(b.imp){const c=pick(al.filter(x=>!x.imp));t=c?`أنا بشك في ${c.n}، كان بيتحرك غريب`:'مشفتش حاجة'}else t=Math.random()<.5?'مشفتش حاجة مريبة':`بصراحة ${pick(al.filter(x=>x!==b)).n} متشككني`;return`<div class="panel" style="text-align:right;padding:10px"><b style="color:${b.c}">${esc(b.n)}</b>: ${t}</div>`}).join('');
    const hdr=bodyI>=0?`🚨 ${esc(P[rep].n)} لقى جثة ${esc(P[bodyI].n)}`:`🚨 اجتماع طارئ من ${esc(P[rep].n)}`;
    const vote=()=>{ov.innerHTML=`<div class="panel"><div class="big">🗳️ صوّت</div><div class="muted">${P[0].alive?'مين المخرب؟':'إنت ميت، مش هتصوّت'}</div></div><div class="opts">${P[0].alive?al.filter(p=>p!==P[0]).map(p=>`<button class="opt" data-i="${P.indexOf(p)}" style="border-color:${p.c}">${esc(p.n)}</button>`).join('')+'<button class="opt" data-i="-1">⏭ تخطي</button>':'<button class="opt" data-i="-2">شوف النتيجة</button>'}</div>`;
      $$('.opt',ov).forEach(b=>b.onclick=()=>tally(+b.dataset.i))};
    const tally=pv=>{const votes={};const add=i=>{votes[i]=(votes[i]||0)+1};if(pv>=0)add(pv);else if(pv===-1)add(-1);
      al.filter(b=>b.bot).forEach(b=>{let v;const w=witnesses.filter(x=>P[x.knows].alive);
        if(b.imp){const c=al.filter(x=>!x.imp);v=Math.random()<.2?-1:P.indexOf(pick(c))}
        else if(b.knows>=0&&P[b.knows].alive)v=b.knows;
        else if(w.length&&Math.random()<.65)v=w[0].knows;
        else v=Math.random()<.45?-1:P.indexOf(pick(al.filter(x=>x!==b)));
        add(v)});
      const ent=Object.entries(votes).filter(([k])=>+k>=0).sort((a,b)=>b[1]-a[1]);const skips=votes[-1]||0;let out=-1;if(ent.length&&(ent.length===1||ent[0][1]>ent[1][1])&&ent[0][1]>skips)out=+ent[0][0];
      if(out>=0)P[out].alive=false;
      ov.innerHTML=`<div class="panel"><div class="big">نتيجة التصويت</div>${ent.map(([k,v])=>`<div class="row" style="justify-content:space-between;margin:5px 0"><span style="color:${P[k].c}">${esc(P[k].n)}</span><b class="gold">${v}</b></div>`).join('')}<div class="row" style="justify-content:space-between"><span>تخطي</span><b>${skips}</b></div></div><div class="panel pop">${out>=0?`<div class="huge">${P[out].imp?'🎉':'😢'}</div><div class="big">${esc(P[out].n)} ${P[out].imp?'<span class="bad">كان المخرب!</span>':'<span class="gold">ماكانش المخرب...</span>'}</div>`:'<div class="big">محدش خرج</div>'}</div><button class="btn" id="cn">كمّل</button>`;
      if(out===0){speedUp=4}
      $('#cn',ov).onclick=()=>{ov.remove();ov=null;bodies=[];P.forEach(b=>{if(b.alive){b.x=TS*8+10+rand(60)-30;b.y=TS*8+10+rand(20)-10;b.path=[];b.st='idle';b.knows=-1;b.rt=0;b.cd=Math.max(b.cd,18)}});state='play';checkEnd()}};
    ov.innerHTML=`<div class="panel pop"><div class="big">${hdr}</div></div>${lines}<button class="btn" id="gv">يلا نصوّت 🗳️</button>`;$('#gv',ov).onclick=vote};
  const showEnd=()=>{const pw=(endInfo==='imp')===P[0].imp;const o=document.createElement('div');ov=o;o.className='ovl';o.style.cssText='position:fixed;inset:60px 0 0 0;z-index:8;background:#120a2aee;overflow:auto;padding:14px';document.body.appendChild(o);
    o.innerHTML=`<div class="panel pop"><div class="huge">${pw?'🏆':'😵'}</div><div class="big">${endInfo==='crew'?'الطاقم كسب! 🚀':'المخرب كسب! 😈'}</div><div class="muted">${pw?'برافو عليك':'حظ أوفر المرة الجاية'}</div></div><div class="panel">${P.map(p=>`<div class="row" style="justify-content:space-between;margin:5px 0;${p.alive?'':'opacity:.5'}"><span style="color:${p.c}">${esc(p.n)}</span><b>${p.imp?'😈 مخرب':'🧑‍🚀 طاقم'}</b></div>`).join('')}</div><button class="btn" id="ag">العب تاني</button>`;$('#ag',o).onclick=()=>{o.remove();openGame('sus')}};
  /* ===== مهمة صغيرة ===== */
  const miniTask=idx=>{state='task';joy=null;const box=$('#mt');const fin=()=>{P[0].done[idx]=1;doneN++;state='play';box.innerHTML='';say('✅ خلصت مهمة '+ST[idx][2]);beep(900,.2);checkEnd()};
    if(Math.random()<.5){const ns=shuffle([1,2,3,4,5,6]);let nx=1;box.innerHTML=`<div class="panel"><div class="muted">${ST[idx][2]}: اضغط الأرقام بالترتيب من 1</div><div class="board" style="grid-template-columns:repeat(3,1fr);max-width:260px">${ns.map(n=>`<button class="cell" data-n="${n}" style="height:56px">${n}</button>`).join('')}</div></div>`;
      $$('#mt .cell').forEach(b=>b.onclick=()=>{if(+b.dataset.n!==nx)return buzz(50);b.style.background='#1f8f4a';b.disabled=true;nx++;beep(500+nx*40,.04);if(nx>6)fin()})}
    else{let k=0;box.innerHTML=`<div class="panel"><div class="muted">${ST[idx][2]}: اضغط 14 مرة بسرعة لشحن الجهاز</div><div class="bar"><i id="pb" style="width:0"></i></div><button class="btn" id="tp">⚡ اشحن</button></div>`;$('#tp').onclick=()=>{k++;$('#pb').style.width=(k/14*100)+'%';beep(300+k*30,.03);if(k>=14)fin()}}};
  /* ===== واجهة ===== */
  el.innerHTML=`<div class="panel row" style="justify-content:space-between;padding:8px"><span id="role" class="big" style="font-size:16px"></span><span class="muted" id="tl"></span></div><div class="bar"><i id="pg" style="width:0"></i></div>
  <div class="row"><canvas id="cv" width="${CW}" height="${CH}" style="width:100%;max-width:${CW}px"></canvas></div>
  <div class="row" id="ab"><button class="btn sm" id="bt">🛠️ مهمة</button><button class="btn sm" id="bk">🔪 تخريب</button><button class="btn sm alt" id="br">📢 بلّغ</button><button class="btn sm alt" id="be">🚨 اجتماع</button></div><div id="mt"></div>
  <p class="muted" style="text-align:center">اسحب إصبعك على الخريطة عشان تتحرك · الرؤية محدودة</p>`;
  $('#role').innerHTML=P[0].imp?'<span class="bad">😈 إنت المخرب! اقتل من غير ما حد يشوفك</span>':'<span class="good">🧑‍🚀 إنت من الطاقم: خلّص مهامك وكشف المخرب</span>';
  const cv=$('#cv'),c=cv.getContext('2d');
  const cp=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*CW/r.width,(e.clientY-r.top)*CH/r.height]};
  cv.addEventListener('pointerdown',e=>{e.preventDefault();const p=cp(e);joy={ox:p[0],oy:p[1],x:p[0],y:p[1]};try{cv.setPointerCapture(e.pointerId)}catch(x){}});
  cv.addEventListener('pointermove',e=>{if(!joy)return;e.preventDefault();const p=cp(e);joy.x=p[0];joy.y=p[1]});
  const rel=()=>{joy=null};cv.addEventListener('pointerup',rel);cv.addEventListener('pointercancel',rel);
  listen(document,'keydown',e=>{keys[e.key]=1});listen(document,'keyup',e=>{keys[e.key]=0});
  /* ===== تحديث ===== */
  const near=(a,b,d)=>dist(a,b)<d;
  const step=dt=>{if(state!=='play')return;mt+=dt;if(toastT>0)toastT-=dt;
    const me=P[0];me.cd-=dt;
    if(me.alive){let vx=0,vy=0;if(joy){const dx=joy.x-joy.ox,dy=joy.y-joy.oy,l=Math.hypot(dx,dy);if(l>8){vx=dx/l;vy=dy/l}}if(keys.ArrowLeft)vx=-1;if(keys.ArrowRight)vx=1;if(keys.ArrowUp)vy=-1;if(keys.ArrowDown)vy=1;move(me,vx*78*dt,vy*78*dt)}
    for(const b of P){if(!b.bot||!b.alive)continue;b.cd-=dt;
      if(b.rt>0){b.rt-=dt;if(b.rt<=0&&!b.imp&&b.knows>=0){meeting(P.indexOf(b),bodies.length?bodies[bodies.length-1].i:-1);return}}
      if(b.st==='work'){b.wait-=dt;if(b.wait<=0){b.done[b.tgt]=1;doneN++;b.st='idle';if(checkEnd())return}continue}
      if(b.st==='idle'){const pend=b.tasks.filter(t=>!b.done[t]);let t;if(!b.imp&&pend.length){b.tgt=pend[0];t=[ST[b.tgt][0],ST[b.tgt][1]];b.st='go'}else{const s=pick(ST);t=[s[0],s[1]];b.st='wander';b.tgt=-1}b.path=bfs(tile(b),t)}
      if(b.path.length){const n=b.path[0],tx=n[0]*TS+10,ty=n[1]*TS+10,dx=tx-b.x,dy=ty-b.y,l=Math.hypot(dx,dy);if(l<3)b.path.shift();else{const sp=Math.min(l,(b.imp?66:58)*dt);move(b,dx/l*sp,dy/l*sp)}}
      else if(b.st==='go'){b.st='work';b.wait=7+Math.random()*5}else b.st='idle';
      if(b.imp&&b.cd<=0){const v=P.find(p=>p.alive&&!p.imp&&near(b,p,26));if(v){const others=P.filter(p=>p.alive&&p!==b&&p!==v&&near(p,v,90)).length;if(others===0||(others===1&&Math.random()<.3)){doKill(b,v);if(state!=='play')return}}}
      if(!b.imp){const bd=bodies.find(x=>!x.rep&&near(b,x,38));if(bd){bd.rep=true;meeting(P.indexOf(b),bd.i);return}}}
  };
  const upd=()=>{const me=P[0];$('#pg').style.width=Math.min(100,doneN/total*100)+'%';$('#tl').textContent=`المهام ${doneN}/${total}`;
    const st=ST.findIndex((s,k)=>me.tasks.includes(k)&&!me.done[k]&&Math.hypot(me.x-(s[0]*TS+10),me.y-(s[1]*TS+10))<26);
    const body=bodies.find(b=>near(me,b,44)&&!b.rep);const vic=me.imp&&me.alive&&me.cd<=0?P.find(p=>p.alive&&!p.imp&&near(me,p,30)):null;
    const tbl=near(me,{x:TS*8+10,y:TS*8+10},36);
    const set=(id,on,txt)=>{const b=$(id);b.style.opacity=on?1:.3;b.disabled=!on;if(txt)b.textContent=txt};
    const play=state==='play'&&me.alive;
    set('#bt',play&&st>=0&&!me.imp,st>=0?'🛠️ '+ST[st][2]:'🛠️ مهمة');
    $('#bk').style.display=me.imp?'':'none';set('#bk',play&&!!vic,me.cd>0?`🔪 ${Math.ceil(me.cd)}ث`:'🔪 اقتل');
    set('#br',play&&!!body);set('#be',play&&tbl&&!emUsed);
    $('#bt').style.display=me.imp?'none':'';
    window.__sus_st=st};
  $('#bt').onclick=()=>{const st=window.__sus_st;if(st>=0&&state==='play')miniTask(st)};
  $('#bk').onclick=()=>{const me=P[0];if(state!=='play'||me.cd>0)return;const v=P.find(p=>p.alive&&!p.imp&&near(me,p,30));if(v){move(me,0,0);me.x=v.x;me.y=v.y;doKill(me,v)}};
  $('#br').onclick=()=>{const b=bodies.find(b=>near(P[0],b,44)&&!b.rep);if(b&&state==='play'){b.rep=true;meeting(0,b.i)}};
  $('#be').onclick=()=>{if(state==='play'&&!emUsed){emUsed=true;meeting(0,-1)}};
  /* ===== رسم ===== */
  const robot=(x,y,col,face,name,dead)=>{c.save();c.translate(x,y);if(dead){c.fillStyle=col;c.beginPath();c.arc(0,3,7,Math.PI,0);c.fill();c.fillStyle='#fff';c.fillRect(-2,-2,4,7);c.beginPath();c.arc(-4,5,2,0,7);c.arc(4,5,2,0,7);c.fill();c.restore();return}
    c.fillStyle='#0006';c.beginPath();c.ellipse(0,8,8,3,0,0,7);c.fill();c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.moveTo(0,-8);c.lineTo(0,-13);c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(0,-14,2,0,7);c.fill();
    c.fillStyle=col;c.beginPath();c.arc(0,-1,8,Math.PI,0);c.lineTo(8,6);c.lineTo(-8,6);c.closePath();c.fill();c.fillStyle='#0008';c.fillRect(-5,6,4,3);c.fillRect(1,6,4,3);
    c.fillStyle='#d9f4ff';c.beginPath();c.ellipse(face*2.5,-2,5.5,3.5,0,0,7);c.fill();c.fillStyle='#123';c.beginPath();c.arc(face*4.5,-2,1.6,0,7);c.fill();
    if(name){c.fillStyle='#fff';c.font='9px sans-serif';c.textAlign='center';c.fillText(name,0,-19)}c.restore()};
  const draw=()=>{const me=P[0];c.clearRect(0,0,CW,CH);
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){c.fillStyle=G[y][x]?'#0a0618':((x+y)%2?'#2a2358':'#262050');c.fillRect(x*TS,y*TS,TS,TS);if(G[y][x]){c.strokeStyle='#3b2f7a';c.strokeRect(x*TS+.5,y*TS+.5,TS-1,TS-1)}}
    ST.forEach((s,k)=>{const pend=me.tasks.includes(k)&&!me.done[k];c.fillStyle=pend?'#ffd54a':'#4a4a6a';c.fillRect(s[0]*TS+3,s[1]*TS+3,14,14);c.fillStyle=pend?'#7a5a00':'#2a2a40';c.fillRect(s[0]*TS+6,s[1]*TS+6,8,8)});
    c.fillStyle='#e53935';c.beginPath();c.arc(TS*8+10,TS*8+10,9,0,7);c.fill();c.fillStyle='#fff';c.font='bold 11px sans-serif';c.textAlign='center';c.fillText('!',TS*8+10,TS*8+14);
    c.fillStyle='#9d8bd6';c.font='9px sans-serif';[['تخزين',3,0.9],['قيادة',8,0.9],['مفاعل',13,0.9],['الصالة',8,6.9],['كافيتريا',3,10.9],['ملاحة',8,10.9],['مخزن',13,10.9],['محرك',4,16.9],['أكسجين',13,16.9]].forEach(([t,x,y])=>c.fillText(t,x*TS+10,(y+0.9)*TS));
    const vis=p=>!me.alive||dist(me,p)<175;
    bodies.forEach(b=>vis(b)&&robot(b.x,b.y,P[b.i].c,1,'',true));
    P.forEach(p=>{if(p.alive&&p!==me&&vis(p))robot(p.x,p.y,p.c,p.face,me.imp&&p.imp?p.n+' 😈':p.n,false)});
    if(me.alive){robot(me.x,me.y,me.c,me.face,'أنت',false);const g=c.createRadialGradient(me.x,me.y,55,me.x,me.y,175);g.addColorStop(0,'rgba(5,2,15,0)');g.addColorStop(1,'rgba(5,2,15,.93)');c.fillStyle=g;c.fillRect(0,0,CW,CH)}
    if(joy){c.strokeStyle='#ffffff55';c.lineWidth=2;c.beginPath();c.arc(joy.ox,joy.oy,26,0,7);c.stroke();c.fillStyle='#ffffff66';c.beginPath();c.arc(joy.ox+Math.max(-26,Math.min(26,joy.x-joy.ox)),joy.oy+Math.max(-26,Math.min(26,joy.y-joy.oy)),12,0,7);c.fill()}
    if(toastT>0){c.fillStyle='#000c';c.fillRect(20,12,CW-40,30);c.fillStyle='#fff';c.font='bold 14px sans-serif';c.textAlign='center';c.fillText(toast,CW/2,32)}};
  let last=performance.now();
  const loop=now=>{if(!ok())return;const dt=Math.min(.05,(now-last)/1000);last=now;try{for(let k=0;k<speedUp&&state==='play';k++)step(dt);upd();draw()}catch(e){console.error(e)}requestAnimationFrame(loop)};
  requestAnimationFrame(loop);
  window.__sus={P,step,meet:()=>meeting(0,-1),kill:()=>$('#bk').onclick(),get state(){return state},bodies:()=>bodies,total,get doneN(){return doneN}};
});
