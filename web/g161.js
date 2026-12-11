/* ===== كيرم ===== */
add('carrom','كيرم','🪵','ألعاب أركيد','صوّب الكورة على الجيوب',el=>{
  const W=320,H=352,BX=10,BY=10,BW=300,BH=300,PR=16,CR=9.5,SR=11;
  el.innerHTML=`<div class="panel row" style="justify-content:space-around"><span>الضربات <b class="gold big" id="cn">12</b></span><span>النقاط <b class="gold big" id="cs">0</b></span><span>فاضل <b class="gold big" id="cl">9</b></span><span>الأفضل <b class="gold" id="cb">${store.get('carrombest',0)}</b></span></div><div class="row"><canvas id="cv" width="${W}" height="${H}" style="width:100%;max-width:330px;display:block;margin:0 auto;border-radius:16px;touch-action:none;box-shadow:0 8px 22px #00000066"></canvas></div><p class="muted" style="text-align:center" id="cm">اسحب من الكورة الصغيرة في اتجاه الضربة وسيب</p><div class="row" style="justify-content:center"><button class="btn sm alt" id="nw">من الأول</button></div>`;
  const cv=$('#cv'),g=cv.getContext('2d');
  const PK=[[BX+22,BY+22],[BX+BW-22,BY+22],[BX+22,BY+BH-22],[BX+BW-22,BY+BH-22]];
  const CX=BX+BW/2,CY=BX+BH/2;
  let shots=12,score=0,best=store.get('carrombest',0),st='aim',parts=[],pops=[],shk=0,sunkThis=0,over=false;
  let P=[],striker=null,drag=null;
  const reset=()=>{
    P=[{x:CX,y:CY,r:CR,t:'q',vx:0,vy:0}];
    [[0,-30],[26,-15],[26,15],[0,30],[-26,15],[-26,-15]].forEach((o,i)=>P.push({x:CX+o[0],y:CY+o[1],r:CR,t:i%2?'w':'b',vx:0,vy:0}));
    [[0,-58],[42,-30],[42,30],[0,58],[-42,30],[-42,-30]].forEach((o,i)=>P.push({x:CX+o[0],y:CY+o[1],r:CR,t:i%2?'b':'w',vx:0,vy:0}));
    striker={x:CX,y:BY+BH-38,r:SR,vx:0,vy:0,t:'s',alive:true};
    st='aim';drag=null;shots=12;score=0;sunkThis=0;over=false;
    $('#cn').textContent=shots;$('#cs').textContent=score;$('#cl').textContent=P.length;
  };
  const msg=t=>{$('#cm').textContent=t};
  const sink=(x,y,t)=>{const col=t==='q'?'#ffd54a':t==='w'?'#f5f5f5':'#9e9e9e';
    for(let i=0;i<16;i++){const a=Math.random()*6.28,sp=1+Math.random()*3.2;parts.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,l:24,l0:24,c:col})}
    const add=t==='q'?50:10;score+=add;sunkThis++;pops.push({x,y:y-16,txt:'+'+add,l:34,col});
    $('#cs').textContent=score;$('#cl').textContent=P.length};
  const step=()=>{
    const all=striker.alive?P.concat([striker]):P;
    for(let s=0;s<2;s++){
      for(const p of all){
        p.x+=p.vx*.5;p.y+=p.vy*.5;p.vx*=.988;p.vy*=.988;
        if(Math.hypot(p.vx,p.vy)<.06){p.vx=0;p.vy=0}
        if(p.x-p.r<BX){p.x=BX+p.r;p.vx=Math.abs(p.vx)*.92}
        if(p.x+p.r>BX+BW){p.x=BX+BW-p.r;p.vx=-Math.abs(p.vx)*.92}
        if(p.y-p.r<BY){p.y=BY+p.r;p.vy=Math.abs(p.vy)*.92}
        if(p.y+p.r>BY+BH){p.y=BY+BH-p.r;p.vy=-Math.abs(p.vy)*.92}
      }
      for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){
        const a=all[i],b=all[j];
        const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),min=a.r+b.r;
        if(d>0&&d<min){
          const nx=dx/d,ny=dy/d,ov=(min-d)/2;
          a.x-=nx*ov;a.y-=ny*ov;b.x+=nx*ov;b.y+=ny*ov;
          const pr=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;
          if(pr>0){a.vx-=pr*nx;a.vy-=pr*ny;b.vx+=pr*nx;b.vy+=pr*ny;beep(320,.02)}
        }
      }
      for(let i=P.length-1;i>=0;i--){const c=P[i];
        if(PK.some(k=>Math.hypot(c.x-k[0],c.y-k[1])<PR-3)){sink(c.x,c.y,c.t);P.splice(i,1);beep(900,.08)}}
      if(striker.alive&&PK.some(k=>Math.hypot(striker.x-k[0],striker.y-k[1])<PR-3)){
        striker.alive=false;shk=8;beep(200,.12);pops.push({x:striker.x,y:striker.y-16,txt:'راحت!',l:34,col:'#ff8a80'})}
    }
  };
  const moving=()=>P.some(p=>p.vx||p.vy)||(striker.alive&&(striker.vx||striker.vy));
  const finishShot=()=>{
    if(!striker.alive){striker.x=CX;striker.y=BY+BH-38;striker.alive=true;striker.vx=0;striker.vy=0}
    const got=sunkThis>0;
    if(!got)shots--;
    sunkThis=0;
    $('#cn').textContent=Math.max(0,shots);$('#cl').textContent=P.length;
    if(P.length===0){over=true;st='done';score+=shots*5;$('#cs').textContent=score;if(score>best){best=score;store.set('carrombest',best);$('#cb').textContent=best}msg('نضّفت اللوحة! 🎉 مجموعك '+score);beep(1200,.2);return}
    if(shots<=0){over=true;st='done';if(score>best){best=score;store.set('carrombest',best);$('#cb').textContent=best}msg('خلصت الضربات! مجموعك '+score);beep(200,.3);return}
    st='aim';msg(got?'كمّل! اسحب تاني':'اسحب من الكورة الصغيرة في اتجاه الضربة');
  };
  const draw=()=>{const t=performance.now();
    g.setTransform(1,0,0,1,0,0);
    g.fillStyle='#120c08';g.fillRect(0,0,W,H);
    g.save();
    if(shk>0){g.translate((Math.random()-.5)*shk,(Math.random()-.5)*shk);shk*=.86;if(shk<.5)shk=0}
    const wood=g.createLinearGradient(BX,BY,BX+BW,BY+BH);
    wood.addColorStop(0,'#d0a066');wood.addColorStop(.45,'#b8813f');wood.addColorStop(1,'#8a5a28');
    g.beginPath();g.moveTo(BX+16,BY);g.arcTo(BX+BW,BY,BX+BW,BY+BH,16);g.arcTo(BX+BW,BY+BH,BX,BY+BH,16);g.arcTo(BX,BY+BH,BX,BY,16);g.arcTo(BX,BY,BX+BW,BY,16);g.closePath();
    g.fillStyle=wood;g.fill();g.strokeStyle='#5d3d1b';g.lineWidth=6;g.stroke();
    g.strokeStyle='#00000018';g.lineWidth=1;
    for(let i=0;i<15;i++){g.beginPath();g.moveTo(BX+8,BY+10+i*20);g.lineTo(BX+BW-8,BY+10+i*20+(i%2?2:-2));g.stroke()}
    g.strokeStyle='#3e2a12';g.lineWidth=2.5;g.strokeRect(BX+24,BY+24,BW-48,BH-48);
    g.strokeStyle='#7a5a30';g.lineWidth=1;g.strokeRect(BX+29,BY+29,BW-58,BH-58);
    g.strokeStyle='#3e2a12';g.lineWidth=2.4;
    g.beginPath();g.moveTo(CX-52,BY+BH-64);g.lineTo(CX+52,BY+BH-64);g.stroke();
    g.beginPath();g.moveTo(CX-52,BY+64);g.lineTo(CX+52,BY+64);g.stroke();
    [[CX-52,BY+BH-64],[CX+52,BY+BH-64],[CX-52,BY+64],[CX+52,BY+64]].forEach(c=>{g.beginPath();g.arc(c[0],c[1],6,0,7);g.stroke()});
    g.beginPath();g.arc(CX,CY,34,0,7);g.stroke();
    g.strokeStyle='#3e2a1288';g.beginPath();g.arc(CX,CY,13,0,7);g.stroke();
    g.fillStyle='#c62828';g.beginPath();g.arc(CX,CY,5,0,7);g.fill();
    PK.forEach(k=>{
      const pg=g.createRadialGradient(k[0],k[1],2,k[0],k[1],PR);
      pg.addColorStop(0,'#000');pg.addColorStop(.7,'#150c05');pg.addColorStop(1,'#43290f');
      g.fillStyle=pg;g.beginPath();g.arc(k[0],k[1],PR,0,7);g.fill();
      g.strokeStyle='#4e3315';g.lineWidth=2;g.stroke();
    });
    P.forEach(p=>{
      g.save();g.translate(p.x,p.y);
      g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(0,p.r*.55,p.r*.9,p.r*.35,0,0,7);g.fill();
      const cg=g.createRadialGradient(-p.r*.35,-p.r*.4,p.r*.15,0,0,p.r*1.15);
      if(p.t==='q'){cg.addColorStop(0,'#ff8a80');cg.addColorStop(.55,'#e53935');cg.addColorStop(1,'#8e0000')}
      else if(p.t==='w'){cg.addColorStop(0,'#ffffff');cg.addColorStop(.6,'#f2efe8');cg.addColorStop(1,'#b9b2a3')}
      else{cg.addColorStop(0,'#7a7a7a');cg.addColorStop(.55,'#2f2f2f');cg.addColorStop(1,'#0d0d0d')}
      g.fillStyle=cg;g.beginPath();g.arc(0,0,p.r,0,7);g.fill();
      g.strokeStyle='#00000066';g.lineWidth=1;g.stroke();
      g.fillStyle='#ffffff55';g.beginPath();g.arc(-p.r*.32,-p.r*.34,p.r*.26,0,7);g.fill();
      g.restore()});
    if(striker.alive){
      g.save();g.translate(striker.x,striker.y);
      g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(0,striker.r*.55,striker.r*.9,striker.r*.35,0,0,7);g.fill();
      const sg=g.createRadialGradient(-4,-4,2,0,0,SR*1.2);
      sg.addColorStop(0,'#90caf9');sg.addColorStop(.5,'#1e88e5');sg.addColorStop(1,'#0d47a1');
      g.fillStyle=sg;g.beginPath();g.arc(0,0,SR,0,7);g.fill();
      g.strokeStyle='#ffffff99';g.lineWidth=2;g.beginPath();g.arc(0,0,SR-3,0,7);g.stroke();
      g.restore()}
    if(drag&&st==='aim'){
      const dx=drag.x-striker.x,dy=drag.y-striker.y,len=Math.min(90,Math.hypot(dx,dy)),a=Math.atan2(dy,dx);
      g.strokeStyle='#ffd54a';g.lineWidth=3;g.setLineDash([8,7]);
      g.beginPath();g.moveTo(striker.x,striker.y);g.lineTo(striker.x+Math.cos(a)*(len+44),striker.y+Math.sin(a)*(len+44));g.stroke();g.setLineDash([]);
      g.globalAlpha=.3;g.fillStyle='#ffd54a';g.beginPath();g.arc(striker.x,striker.y,SR+5+len*.12,0,7);g.fill();g.globalAlpha=1;
      g.fillStyle='#00000066';g.fillRect(BX+30,H-24,BW-60,9);
      g.fillStyle=len>80?'#ff7043':'#ffd54a';g.fillRect(BX+30,H-24,(BW-60)*Math.min(1,len/90),9);
    }
    for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.x+=q.vx;q.y+=q.vy;q.vx*=.96;q.vy*=.96;q.l--;if(q.l<=0){parts.splice(i,1);continue}
      g.globalAlpha=Math.max(0,q.l/q.l0);g.fillStyle=q.c;g.beginPath();g.arc(q.x,q.y,2.2,0,7);g.fill();g.globalAlpha=1}
    for(let i=pops.length-1;i>=0;i--){const q=pops[i];q.y-=1;q.l--;if(q.l<=0){pops.splice(i,1);continue}
      g.globalAlpha=Math.min(1,q.l/14);g.fillStyle=q.col;g.font='bold 18px sans-serif';g.textAlign='center';g.fillText(q.txt,q.x,q.y);g.globalAlpha=1}
    if(over){g.fillStyle='rgba(8,6,4,.78)';g.beginPath();g.moveTo(38,120);g.arcTo(282,120,282,224,18);g.arcTo(282,224,38,224,18);g.arcTo(38,224,38,120,18);g.arcTo(38,120,282,120,18);g.fill();
      g.strokeStyle='#ffffff2e';g.lineWidth=1.5;g.stroke();
      g.textAlign='center';g.fillStyle='#ffd54a';g.font='bold 22px sans-serif';g.fillText(P.length?'خلصت! 🪵':'نضّفتها! 🎉',W/2,158);
      g.fillStyle='#e3f2fd';g.font='bold 16px sans-serif';g.fillText('مجموعك: '+score,W/2,188);
      g.fillStyle='#90caf9';g.font='13px sans-serif';g.fillText('أحسن: '+best,W/2,212)}
    g.restore()};
  every(16,()=>{
    if(st==='run'){step();if(!moving())finishShot()}
    draw();
  });
  const pos=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
  cv.addEventListener('pointerdown',e=>{if(st!=='aim'||over)return;e.preventDefault();const p=pos(e);
    if(Math.hypot(p.x-striker.x,p.y-striker.y)<50)drag=p});
  cv.addEventListener('pointermove',e=>{if(!drag)return;e.preventDefault();drag=pos(e)});
  const shoot=e=>{if(!drag||st!=='aim')return;e.preventDefault();const p=pos(e);
    const dx=p.x-striker.x,dy=p.y-striker.y,len=Math.hypot(dx,dy);drag=null;
    if(len<8)return;const pw=Math.min(1,len/90),a=Math.atan2(dy,dx);
    striker.vx=Math.cos(a)*13*pw;striker.vy=Math.sin(a)*13*pw;beep(520,.06);st='run'};
  cv.addEventListener('pointerup',shoot);cv.addEventListener('pointercancel',()=>{drag=null});
  listen($('#nw'),'click',()=>openGame('carrom'));
  window.__cr=()=>({st:()=>st,shots:()=>shots,score:()=>score,left:()=>P.length,over:()=>over,
    shootTo:(dx,dy)=>{if(st!=='aim')return;const len=Math.hypot(dx,dy)||1;striker.vx=dx/len*11;striker.vy=dy/len*11;st='run'},
    strikerPos:()=>({x:striker.x,y:striker.y})});
  reset();msg('اسحب من الكورة الصغيرة في اتجاه الضربة وسيب');
});
