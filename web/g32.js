/* ===== لودو (ضد ٣ بوتات) ===== */
add('ludo','لودو','🎲','ألعاب ذكاء','وصّل ٤ قطع للنص قبل البوتات',el=>{
  const S=340,CX=170,CY=170,R=132;
  const COLS=['#ef5350','#42a5f5','#66bb6a','#ffd54a'];
  const DRK=['#7f1d1d','#0b3a75','#14532d','#a16207'];
  const LIT=['#ffb3ab','#a9d3ff','#b7ecc0','#fff3a8'];
  const NM=['إنت','أزرق','أخضر','أصفر'];
  const SAFE=[0,8,13,21,26,34,39,47];
  const start=()=>{
    el.innerHTML=`<div class="panel" style="text-align:center;padding:8px 10px" id="lm">دورك: ارمي النرد</div><div class="row" style="justify-content:center"><canvas id="cv" width="${S}" height="${S}" style="border-radius:22px;max-width:100%;display:block;box-shadow:0 10px 26px #00000088"></canvas></div><div class="row" id="sc" style="justify-content:center;gap:5px;flex-wrap:wrap"></div><div class="row" style="justify-content:center;gap:10px"><button class="btn" id="rl">🎲 ارمي</button><button class="btn sm alt" id="nw">من الأول</button></div>`;
    const cv=$('#cv'),g=cv.getContext('2d');
    const P=[0,1,2,3].map(()=>[-1,-1,-1,-1]);
    let cur=0,dice=0,phase='roll',sixes=0,over=false,movable=[],last=null,anim=null,raf=0,shk=0,parts=[];
    const abs=(p,rel)=>(p*13+rel)%52;
    const pos=(p,rel,i)=>{
      if(rel<0){const ang=(p*90+45)*Math.PI/180,cx=CX+Math.cos(ang)*R*0.60,cy=CY+Math.sin(ang)*R*0.60,o=[[-9,-9],[9,-9],[-9,9],[9,9]][i];return[cx+o[0],cy+o[1]]}
      if(rel<=50){const a=abs(p,rel)*2*Math.PI/52-Math.PI/2;return[CX+Math.cos(a)*R,CY+Math.sin(a)*R]}
      const a=p*13*2*Math.PI/52-Math.PI/2,rr=R*(1-(rel-50)/8);return[CX+Math.cos(a)*rr,CY+Math.sin(a)*rr];
    };
    const rrect=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
    const star=(x,y,r)=>{g.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,rr=k%2?r*0.45:r;g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}g.closePath();g.fill()};
    const burst=(x,y,p)=>{for(let k=0;k<9;k++){const a=Math.random()*6.28,s=1+Math.random()*2.6;parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-1,l:22,l0:22,r:1.4+Math.random()*1.8,c:p===0?'255,120,110':p===1?'120,190,255':p===2?'140,235,160':'255,225,120'})}};
    const pawn=(x,y,p,hl,t,sc)=>{
      g.save();g.translate(x,y);g.scale(sc,sc);
      g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.ellipse(0,7.5,8,3.6,0,0,7);g.fill();
      const gr=g.createRadialGradient(-3.5,-4.5,1,0,1,11);
      gr.addColorStop(0,LIT[p]);gr.addColorStop(.55,COLS[p]);gr.addColorStop(1,DRK[p]);
      g.fillStyle=gr;g.beginPath();g.arc(0,0,8.6,0,7);g.fill();
      g.strokeStyle=hl?'#fff':'rgba(0,0,0,.55)';g.lineWidth=hl?2.2:1.4;g.stroke();
      g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.ellipse(-3,-3.8,2.9,1.9,-.6,0,7);g.fill();
      if(hl){const pu=.45+.35*Math.sin(t/170);g.strokeStyle='rgba(255,255,255,'+pu.toFixed(2)+')';g.lineWidth=2.4;g.beginPath();g.arc(0,0,12.5,0,7);g.stroke()}
      g.restore();
    };
    const draw=()=>{
      const t=performance.now();
      g.setTransform(1,0,0,1,0,0);
      g.clearRect(0,0,S,S);
      const bg=g.createRadialGradient(CX,CY-40,20,CX,CY,R*1.3);
      bg.addColorStop(0,'#1b2f63');bg.addColorStop(.55,'#101c3d');bg.addColorStop(1,'#070c1c');
      g.fillStyle=bg;g.fillRect(0,0,S,S);
      g.save();
      if(shk>0){g.translate((Math.random()-.5)*shk,(Math.random()-.5)*shk);shk*=.85;if(shk<.4)shk=0}
      for(let p=0;p<4;p++){
        const ang=(p*90+45)*Math.PI/180,bx=CX+Math.cos(ang)*R*0.60,by=CY+Math.sin(ang)*R*0.60;
        g.save();g.translate(bx,by);g.rotate(ang+Math.PI/4);
        g.fillStyle=COLS[p]+'1f';g.strokeStyle=COLS[p]+'55';g.lineWidth=1.5;
        rrect(-27,-27,54,54,14);g.fill();g.stroke();
        g.restore();
      }
      for(let i=0;i<52;i++){
        const a=i*2*Math.PI/52-Math.PI/2,x=CX+Math.cos(a)*R,y=CY+Math.sin(a)*R;
        const own=i%13===0?i/13:-1;
        g.save();g.translate(x,y);g.rotate(a+Math.PI/2);
        const cg=g.createLinearGradient(0,-8,0,8);
        if(own>=0){cg.addColorStop(0,LIT[own]);cg.addColorStop(1,COLS[own])}
        else if(SAFE.includes(i)){cg.addColorStop(0,'#e8eefc');cg.addColorStop(1,'#8fa2c9')}
        else {cg.addColorStop(0,'#2c3f74');cg.addColorStop(1,'#16234a')}
        g.fillStyle=cg;rrect(-7.5,-7.5,15,15,4.5);g.fill();
        g.strokeStyle=own>=0?'#ffffff88':'#00000055';g.lineWidth=1;g.stroke();
        g.fillStyle='#ffffff2e';rrect(-5,-5.5,10,3,1.5);g.fill();
        g.restore();
        if(own>=0){g.fillStyle='#fff';star(x,y,4.2)}
        else if(SAFE.includes(i)){g.fillStyle='#2b3a63';star(x,y,3.2)}
      }
      for(let p=0;p<4;p++){
        const a=p*13*2*Math.PI/52-Math.PI/2;
        for(let k=1;k<=5;k++){
          const rr=R*(1-k/8),x=CX+Math.cos(a)*rr,y=CY+Math.sin(a)*rr;
          const lg=g.createRadialGradient(x-2,y-2,1,x,y,7);
          lg.addColorStop(0,LIT[p]);lg.addColorStop(1,COLS[p]);
          g.fillStyle=lg;g.beginPath();g.arc(x,y,6,0,7);g.fill();
          g.strokeStyle='#00000066';g.lineWidth=1;g.stroke();
        }
        const hx=CX+Math.cos(a)*R*0.25,hy=CY+Math.sin(a)*R*0.25;
        g.fillStyle=COLS[p]+'44';g.strokeStyle=COLS[p]+'cc';g.lineWidth=2;
        g.beginPath();g.arc(hx,hy,10,0,7);g.fill();g.stroke();
        g.fillStyle='#ffffffcc';star(hx,hy,4);
      }
      const hr=R*0.22;
      const hg=g.createRadialGradient(CX-8,CY-10,4,CX,CY,hr);
      hg.addColorStop(0,'#3c5390');hg.addColorStop(1,'#0d1530');
      g.fillStyle=hg;g.beginPath();g.arc(CX,CY,hr,0,7);g.fill();
      g.strokeStyle=COLS[cur]+'cc';g.lineWidth=3;g.beginPath();g.arc(CX,CY,hr-1,0,7);g.stroke();
      g.strokeStyle='#ffffff22';g.lineWidth=1;g.beginPath();g.arc(CX,CY,hr+4,0,7);g.stroke();
      const ds=34;
      g.save();g.translate(CX,CY);
      const dg=g.createLinearGradient(-ds/2,-ds/2,ds/2,ds/2);
      dg.addColorStop(0,'#ffffff');dg.addColorStop(1,'#c9d4e6');
      g.fillStyle=dg;rrect(-ds/2,-ds/2,ds,ds,9);g.fill();
      g.strokeStyle='#0b1020';g.lineWidth=1.5;g.stroke();
      if(dice){
        const PIPS={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};
        g.fillStyle='#16234a';
        PIPS[dice].forEach(q=>{g.beginPath();g.arc(q[0]*9,q[1]*9,3.1,0,7);g.fill()});
      }else{
        g.fillStyle='#4a5a80';g.font='bold 15px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('؟',0,1);
      }
      g.restore();
      if(last){const lx=pos(last.p,last.rel,0);g.strokeStyle='#ffd54faa';g.lineWidth=3;g.beginPath();g.arc(lx[0],lx[1],10.5,0,7);g.stroke()}
      const groups={};
      for(let p=0;p<4;p++)P[p].forEach((rel,i)=>{
        if(rel===56){const k='h'+p;(groups[k]=groups[k]||[]).push([p,i])}
        else if(rel>=0&&rel<=50){const k='t'+abs(p,rel);(groups[k]=groups[k]||[]).push([p,i])}
      });
      const OFF=[[0,0],[-7,-6],[7,-6],[-7,6],[7,6]];
      for(let p=0;p<4;p++)P[p].forEach((rel,i)=>{
        let x,y;
        if(anim&&anim.p===p&&anim.i===i){
          const pr=Math.min(1,(t-anim.st)/anim.dur),e=pr<.5?2*pr*pr:1-Math.pow(-2*pr+2,2)/2;
          if(anim.from<0){const a0=pos(p,-1,i),a1=pos(p,0,i);x=a0[0]+(a1[0]-a0[0])*e;y=a0[1]+(a1[1]-a0[1])*e-Math.sin(e*Math.PI)*10}
          else{const q=pos(p,anim.from+(anim.to-anim.from)*e,i);x=q[0];y=q[1]}
        }else{
          const q=pos(p,rel,i);x=q[0];y=q[1];
          const k=rel===56?'h'+p:(rel>=0&&rel<=50?'t'+abs(p,rel):null);
          if(k&&groups[k]&&groups[k].length>1){const idx=groups[k].findIndex(z=>z[0]===p&&z[1]===i),o=OFF[idx%5];x+=o[0];y+=o[1]}
        }
        pawn(x,y,p,movable.some(m=>m[0]===p&&m[1]===i),t,rel===56?0.72:1);
      });
      for(let k=parts.length-1;k>=0;k--){
        const q=parts[k];q.x+=q.vx;q.y+=q.vy;q.vy+=.25;q.l--;
        if(q.l<=0){parts.splice(k,1);continue}
        g.fillStyle='rgba('+q.c+','+(q.l/q.l0).toFixed(2)+')';
        g.beginPath();g.arc(q.x,q.y,q.r,0,7);g.fill();
      }
      g.restore();
    };
    const score=()=>{
      let h='';
      for(let p=0;p<4;p++){
        const n=P[p].filter(r=>r===56).length;
        h+='<span style="display:inline-flex;align-items:center;gap:3px;font-size:11px;padding:3px 6px;border-radius:8px;background:'+(p===cur?'#ffffff26':'#ffffff0d')+';color:'+LIT[p]+'">'+NM[p];
        for(let k=0;k<4;k++)h+='<i style="width:7px;height:7px;border-radius:50%;display:inline-block;background:'+(k<n?COLS[p]:'#ffffff33')+'"></i>';
        h+='</span>';
      }
      const e=$('#sc');if(e)e.innerHTML=h;
    };
    const legal=(p,d)=>{const m=[];P[p].forEach((rel,i)=>{if(rel===56)return;if(rel<0){if(d===6)m.push(i)}else if(rel+d<=56)m.push(i)});return m};
    const msg=t=>{const e=$('#lm');if(e)e.textContent=t};
    const startLoop=()=>{if(!raf&&document.body.contains(cv))raf=setTimeout(tick,16)};
    const tick=()=>{raf=0;if(!document.body.contains(cv))return;draw();
      if(anim){if(performance.now()-anim.st>=anim.dur){const a=anim;anim=null;a.done()}else raf=setTimeout(tick,16)}
      else if(movable.length||parts.length)raf=setTimeout(tick,45)};
    const apply=(p,i,d,done)=>{
      const rel=P[p][i],nr=rel<0?0:rel+d;P[p][i]=nr;
      const steps=Math.max(1,nr-(rel<0?0:rel));
      anim={p,i,from:rel,to:nr,st:performance.now(),dur:Math.min(620,140*steps+90)};
      anim.done=()=>{
        let cap=false;
        if(nr<=50){const a=abs(p,nr);
          if(!SAFE.includes(a)){for(let q=0;q<4;q++)if(q!==p)P[q].forEach((r2,j)=>{if(r2>=0&&r2<=50&&abs(q,r2)===a){P[q][j]=-1;cap=true;const bx=pos(q,r2,j);burst(bx[0],bx[1],q)}})}}
        beep(cap?180:520,.08);if(cap)shk=9;
        last={p,rel:nr};score();draw();done(cap);
      };
      startLoop();
    };
    const next=extra=>{
      if(P[cur].every(r=>r===56)){over=true;msg(cur===0?'كسبت! 🏆':'الفايز: '+NM[cur]);draw();if(cur===0&&typeof confetti==='function')confetti();return}
      if(!extra||sixes>=3){cur=(cur+1)%4;sixes=0}
      phase='roll';dice=0;movable=[];draw();score();
      if(cur===0){msg('دورك: ارمي النرد')}else{msg('دور '+NM[cur]+'...');later(600,roll)}
    };
    const roll=()=>{
      if(over||phase!=='roll')return;
      dice=1+Math.floor(Math.random()*6);if(dice===6)sixes++;
      const lg=legal(cur,dice);beep(400,.05);draw();
      if(!lg.length){msg((cur===0?'مفيش حركة':NM[cur]+' ما لقاش حركة')+' ('+dice+')');later(700,()=>next(dice===6&&sixes<3));return}
      if(cur===0){movable=lg.map(i=>[0,i]);phase='move';draw();msg('اختار القطعة اللي هتتحرك ('+dice+')');startLoop();return}
      let best=lg[0],bs=-1;
      for(const i of lg){const rel=P[cur][i];const nr=rel<0?0:rel+dice;let s=nr;if(nr===56)s+=200;if(rel<0)s+=60;if(nr<=50&&!SAFE.includes(abs(cur,nr))){for(let q=0;q<4;q++)if(q!==cur)P[q].forEach(r2=>{if(r2>=0&&r2<=50&&abs(q,r2)===abs(cur,nr))s+=120})}if(SAFE.includes(abs(cur,nr)))s+=15;if(s>bs){bs=s;best=i}}
      draw();later(500,()=>{apply(cur,best,dice,cap=>{next((dice===6&&sixes<3)||cap)})});
    };
    const pick=i=>{if(phase!=='move'||cur!==0||!movable.some(m=>m[1]===i))return;const d=dice;phase='x';movable=[];draw();apply(0,i,d,cap=>{next((d===6&&sixes<3)||cap)})};
    listen($('#rl'),'click',()=>{if(cur===0)roll()});
    listen($('#nw'),'click',start);
    listen(cv,'click',e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*S/r.width,y=(e.clientY-r.top)*S/r.height;let best=-1,bd=26;P[0].forEach((rel,i)=>{const q=pos(0,rel,i);const d=Math.hypot(q[0]-x,q[1]-y);if(d<bd){bd=d;best=i}});if(best>=0)pick(best)});
    window.__ld=()=>({P,cur,over:()=>over,phase:()=>phase,movable:()=>movable,roll,pick,dice:()=>dice,anim:()=>!!anim,last:()=>last,draw,set:(p,i,v)=>{P[p][i]=v},setcur:p=>{cur=p},apply,legal,msg});
    score();draw();
  };
  start();
});
