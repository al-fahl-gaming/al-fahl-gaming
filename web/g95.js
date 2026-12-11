/* ===== فقاعات الألوان ===== */
add('bubbles','فقاعات الألوان','🫧','ألعاب أركيد','صوّب وطابق ٣ فقاعات أو أكتر من نفس اللون',el=>{
  const W=360,H=560,R=20,RH=35,SX=180,SY=516,MAXR=12;
  const COL=['#ef5350','#42a5f5','#66bb6a','#ffca28','#ab47bc'];
  const pl=(n,one,two,many)=>{if(n===0)return many;const m=n%100;if(n===1)return one;if(n===2)return two;if(m>=3&&m<=10)return many;return one};
  const pts=n=>n===2?'نقطتين':n+' '+pl(n,'نقطة','نقطتين','نقط');
  const bub=n=>n===2?'فقاعتين':n+' '+pl(n,'فقاعة','فقاعتين','فقاعات');
  let gen=0;
  const sprites=COL.map(c=>{const s=document.createElement('canvas');s.width=s.height=44;const g=s.getContext('2d');
    const gr=g.createRadialGradient(15,14,2,22,22,21);gr.addColorStop(0,'#fff');gr.addColorStop(.3,c);gr.addColorStop(1,'rgba(0,0,0,.45)');
    g.fillStyle=gr;g.beginPath();g.arc(22,22,19,0,7);g.fill();g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=1.5;g.stroke();
    g.fillStyle='rgba(255,255,255,.65)';g.beginPath();g.ellipse(14,12,5,3,-.6,0,7);g.fill();return s});
  const start=()=>{
    const my=++gen;const rec0=store.get('bbbest',0);
    el.innerHTML=`<div class="panel row" style="justify-content:space-around;padding:8px 6px"><span style="font-size:13px;color:#cfc6ff">نقاط <b class="gold big" id="bbs">0</b></span><span style="font-size:13px;color:#cfc6ff" id="bbms">النزول بعد 5 رميات</span><span style="font-size:13px;color:#cfc6ff">أحسن <b class="gold big" id="bbh">${rec0}</b></span></div>
    <div style="position:relative;width:100%;max-width:400px;margin:0 auto;aspect-ratio:${W}/${H}"><canvas id="bbcv" width="${W}" height="${H}" style="position:absolute;inset:0;width:100%;height:100%;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas></div>
    <p class="muted" style="text-align:center;margin:6px 0 0;font-size:13px">حرّك صباعك عشان تصوّب وسيبه عشان ترمي</p>`;
    const cv=$('#bbcv'),g=cv.getContext('2d');
    const bgc=document.createElement('canvas');bgc.width=W;bgc.height=H;
    (()=>{const c=bgc.getContext('2d');const s=c.createLinearGradient(0,0,0,H);s.addColorStop(0,'#1b1050');s.addColorStop(1,'#0a0620');c.fillStyle=s;c.fillRect(0,0,W,H);
      for(let i=0;i<50;i++){c.fillStyle='rgba(255,255,255,'+(.1+Math.random()*.4)+')';c.beginPath();c.arc(Math.random()*W,Math.random()*H,.6+Math.random()*1.2,0,7);c.fill()}
      c.strokeStyle='rgba(255,90,90,.55)';c.setLineDash([8,8]);c.lineWidth=2;c.beginPath();c.moveTo(0,20+MAXR*RH-16);c.lineTo(W,20+MAXR*RH-16);c.stroke();c.setLineDash([]);
      c.fillStyle='#3a2c7a';c.beginPath();c.arc(SX,SY+10,34,0,7);c.fill();c.fillStyle='#5845b0';c.beginPath();c.arc(SX,SY+10,26,0,7);c.fill()})();
    let rows=[],par=0,score=0,over=false,miss=0,ball=null,cur=0,nxt=0,aim=-Math.PI/2,parts=[],fall=[],combo=0,fc=0;
    const parity=i=>(i+par)&1,cols=i=>parity(i)?8:9;
    const cx=(i,c)=>R+c*40+(parity(i)?R:0),cy=i=>R+i*RH;
    const mkRow=()=>Array.from({length:9},()=>Math.floor(Math.random()*COL.length));
    const fixRow=(i)=>{while(rows[i].length>cols(i))rows[i].pop();for(let c=0;c<rows[i].length;c++)if(rows[i][c]<0)rows[i][c]=0};
    for(let i=0;i<7;i++){rows.push(mkRow().map(v=>v));fixRow(i)}
    const get=(i,c)=>(i>=0&&i<rows.length&&c>=0&&c<cols(i))?(rows[i][c]===undefined?-1:rows[i][c]):-2;
    const nb=(i,c)=>{const o=[[i,c-1],[i,c+1]];const d=parity(i)?[0,1]:[-1,0];for(const di of[-1,1])for(const dc of d)o.push([i+di,c+dc]);return o.filter(p=>get(p[0],p[1])!==-2)};
    const present=()=>{const s=new Set();rows.forEach(r=>r.forEach(v=>{if(v>=0)s.add(v)}));return[...s]};
    const rnd=()=>{const p=present();return p.length?p[Math.floor(Math.random()*p.length)]:Math.floor(Math.random()*COL.length)};
    cur=rnd();nxt=rnd();
    const ui=()=>{$('#bbs').textContent=score;{const m=5-miss;const el2=$('#bbms');if(el2)el2.textContent='النزول بعد '+(m===2?'رميتين':m+' '+pl(m,'رمية','رميتين','رميات'))}const h=$('#bbh');if(h)h.textContent=Math.max(rec0,score)};
    const burst=(x,y,c)=>{for(let k=0;k<8;k++){const a=Math.random()*6.283,s=1.5+Math.random()*3.5;parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:22,c})}};
    const finish=win=>{if(over)return;over=true;
      const prev=store.get('bbbest',0),rec=score>prev,b=rec?score:prev;if(rec)store.set('bbbest',score);
      if(win){SFX.play('win');confetti()}
      el.insertAdjacentHTML('afterbegin',`<div class="panel pop" style="text-align:center">
        <div class="big gold">${win?'نضّفت اللوحة!':'اللوحة وصلت لخط الخطر'}</div>
        <div class="muted" style="font-size:13px;margin-top:4px">خلصت الجولة</div>
        <div class="big good" style="margin-top:2px">${pts(score)}</div>
        <div class="muted" style="margin-top:6px">${combo>1?('أكبر ضربة: '+bub(combo)):'مفيش ضربة متجمّعة لحد دلوقتي'}</div>
        <div class="muted" style="font-size:12.5px;margin-top:4px">${rec?('رقم جديد: '+pts(score)):('أحسن نتيجة: '+pts(b))}</div>
        <div class="row" style="gap:8px;margin-top:9px">
          <button class="btn" id="bbn" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>
          <button class="btn alt" id="bbsh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>
        </div></div>`);
      const n=$('#bbn');if(n)n.onclick=start;
      const sb=$('#bbsh');if(sb)sb.onclick=()=>shareResult('bubbles','فقاعات الألوان · '+pts(score)+(win?' · نضّفت اللوحة':''));
      try{el.querySelector('.panel.pop').scrollIntoView({block:'center'})}catch(e){}};
    const settle=(i,c)=>{
      while(rows.length<=i){rows.push([]);fixRow(rows.length-1)}
      rows[i][c]=ball.k;
      const col=ball.k,seen=new Set([i+','+c]),st=[[i,c]],grp=[[i,c]];
      while(st.length){const p=st.pop();for(const q of nb(p[0],p[1])){const key=q[0]+','+q[1];if(!seen.has(key)&&get(q[0],q[1])===col){seen.add(key);st.push(q);grp.push(q)}}}
      let popped=0,dropped=0;
      if(grp.length>=3){grp.forEach(p=>{burst(cx(p[0],p[1]),cy(p[0]),COL[col]);rows[p[0]][p[1]]=-1});popped=grp.length;
        const ok=new Set(),s2=[];for(let c2=0;c2<cols(0);c2++)if(get(0,c2)>=0){ok.add('0,'+c2);s2.push([0,c2])}
        while(s2.length){const p=s2.pop();for(const q of nb(p[0],p[1])){const key=q[0]+','+q[1];if(!ok.has(key)&&get(q[0],q[1])>=0){ok.add(key);s2.push(q)}}}
        rows.forEach((r,ri)=>r.forEach((v,ci)=>{if(v>=0&&!ok.has(ri+','+ci)){fall.push({x:cx(ri,ci),y:cy(ri),vy:0,k:v});r[ci]=-1;dropped++}}));
        score+=popped*10+dropped*20;if(popped+dropped>combo)combo=popped+dropped;beep(600+popped*40,.1);miss=0}
      else{miss++;beep(260,.05)}
      if(miss>=5){miss=0;rows.unshift(mkRow());par^=1;fixRow(0);beep(150,.2,'square',.08)}
      while(rows.length&&rows[rows.length-1].every(v=>v<0))rows.pop();
      ball=null;cur=nxt;nxt=rnd();ui();
      if(!rows.some(r=>r.some(v=>v>=0)))finish(true);
      else if(rows.length>MAXR&&rows[MAXR].some(v=>v>=0))finish(false)};
    const snap=()=>{let best=null,bd=1e9;const i0=Math.round((ball.y-R)/RH);
      for(let i=Math.max(0,i0-1);i<=i0+1;i++){while(rows.length<=i){rows.push([]);fixRow(rows.length-1)}for(let c=0;c<cols(i);c++){if(get(i,c)>=0)continue;const d=Math.hypot(cx(i,c)-ball.x,cy(i)-ball.y);if(d<bd){bd=d;best=[i,c]}}}
      if(best)settle(best[0],best[1]);else{ball=null}};
    const stepBall=()=>{
      for(let s=0;s<4&&ball;s++){ball.x+=ball.vx/4;ball.y+=ball.vy/4;
        if(ball.x<R){ball.x=R;ball.vx=Math.abs(ball.vx)}if(ball.x>W-R){ball.x=W-R;ball.vx=-Math.abs(ball.vx)}
        let hit=ball.y<=R;
        if(!hit)for(let i=0;i<rows.length&&!hit;i++){if(Math.abs(cy(i)-ball.y)>2*R)continue;for(let c=0;c<rows[i].length;c++)if(rows[i][c]>=0&&Math.hypot(cx(i,c)-ball.x,cy(i)-ball.y)<R*1.85){hit=true;break}}
        if(hit){snap();return}}};
    const shoot=a=>{if(over||ball||ball===undefined)return;ball={x:SX,y:SY,vx:Math.cos(a)*13,vy:Math.sin(a)*13,k:cur}};
    const setAim=e=>{const r=cv.getBoundingClientRect(),px=(e.clientX-r.left)*W/r.width,py=(e.clientY-r.top)*H/r.height;let dx=px-SX,dy=py-SY;if(dy>-40)dy=-40;aim=Math.atan2(dy,dx);aim=Math.max(-Math.PI+.17,Math.min(-.17,aim))};
    listen(cv,'pointerdown',e=>{setAim(e);e.preventDefault()});listen(cv,'pointermove',e=>{if(e.buttons||e.pointerType==='touch')setAim(e)});
    listen(cv,'pointerup',e=>{setAim(e);shoot(aim)});
    window.__bub=()=>({rows:()=>rows.map(r=>r.slice()),score:()=>score,over:()=>over,ball:()=>ball,cur:()=>cur,miss:()=>miss,shoot,aim:()=>aim,setAim:a=>{aim=a},run:()=>{let n=0;while(ball&&n++<600)stepBall();return n},set:(r,s)=>{rows=r;if(s!==undefined)score=s},cx,cy,par:()=>par,setCur:v=>{cur=v},freeze:v=>{window.__bbf=v},combo:()=>combo,rec:()=>rec0,dang:()=>rows.length>=MAXR-2});
    const spr=(k,x,y)=>g.drawImage(sprites[k],x-22,y-22);
    every(16,()=>{if(my!==gen||window.__bbf)return;
      if(ball)stepBall();
      parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.15;p.l--});parts=parts.filter(p=>p.l>0);
      fall.forEach(f=>{f.vy+=.6;f.y+=f.vy});fall=fall.filter(f=>f.y<H+30);
      g.drawImage(bgc,0,0);fc++;
      if(!over&&rows.length>=MAXR-2){const a=.3+.4*(1+Math.sin(fc/9))/2;g.strokeStyle='rgba(255,80,80,'+a.toFixed(2)+')';g.lineWidth=4;g.setLineDash([10,8]);g.beginPath();g.moveTo(0,20+MAXR*RH-16);g.lineTo(W,20+MAXR*RH-16);g.stroke();g.setLineDash([])}
      rows.forEach((r,i)=>r.forEach((v,c)=>{if(v>=0)spr(v,cx(i,c),cy(i))}));
      fall.forEach(f=>spr(f.k,f.x,f.y));
      if(!over&&!ball){g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=3;g.setLineDash([2,10]);g.lineCap='round';
        let x=SX,y=SY,vx=Math.cos(aim),vy=Math.sin(aim);g.beginPath();g.moveTo(x,y);
        for(let n=0,len=0;len<420&&n<3;n++){let t=1e9;if(vx<0)t=Math.min(t,(R-x)/vx);if(vx>0)t=Math.min(t,(W-R-x)/vx);if(vy<0)t=Math.min(t,(R-y)/vy);t=Math.min(t,420-len);x+=vx*t;y+=vy*t;len+=t;g.lineTo(x,y);vx=-vx}
        g.stroke();g.setLineDash([])}
      g.save();g.translate(SX,SY+10);g.rotate(aim+Math.PI/2);g.fillStyle='#8f7bff';g.fillRect(-9,-44,18,40);g.fillStyle='#b8a9ff';g.fillRect(-12,-48,24,8);g.restore();
      if(!over)spr(ball?nxt:cur,SX,SY+10);
      if(ball)spr(ball.k,ball.x,ball.y);
      else if(!over){g.save();g.globalAlpha=.85;g.scale(.7,.7);g.drawImage(sprites[nxt],(SX+70)/.7-22,(SY+30)/.7-22);g.restore()}
      parts.forEach(p=>{g.globalAlpha=Math.max(0,p.l/22);g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,3.5,0,7);g.fill()});g.globalAlpha=1});
  };
  start();
});
