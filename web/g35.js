/* ===== لعبة النقط والمربعات ===== */
add('dots','النقط والمربعات','🔳','ألعاب ذكاء','كمّل المربعات بخطوط بين النقط ضد البوت',el=>{
  const N=5,B=N-1;
  let lvl=store.get('dtlvl','hard');
  let gen=0;
  const start=()=>{
    const my=++gen;
    let H=Array.from({length:N},()=>Array(B).fill(0)),V=Array.from({length:B},()=>Array(N).fill(0)),own=Array.from({length:B},()=>Array(B).fill(0));
    let turn=1,sc=[0,0,0],over=false,last=null;
    let cv=null,c=null,BS=332,cell=70,P=22,DPR=1,prog=1,animOn=false;
    let fresh=new Set();
    const sides=(r,cc)=>(H[r][cc]?1:0)+(H[r+1][cc]?1:0)+(V[r][cc]?1:0)+(V[r][cc+1]?1:0);
    const lines=()=>{const l=[];for(let r=0;r<N;r++)for(let cc=0;cc<B;cc++)if(!H[r][cc])l.push(['h',r,cc]);for(let r=0;r<B;r++)for(let cc=0;cc<N;cc++)if(!V[r][cc])l.push(['v',r,cc]);return l};
    const boxesOf=(t,r,cc)=>t==='h'?[[r-1,cc],[r,cc]]:[[r,cc-1],[r,cc]];
    const inside=(a,b)=>a>=0&&b>=0&&a<B&&b<B;
    const play=(t,r,cc,p)=>{const A=t==='h'?H:V;if(A[r][cc])return 0;A[r][cc]=p;let got=0;for(const[a,b]of boxesOf(t,r,cc)){if(inside(a,b)&&!own[a][b]&&sides(a,b)===4){own[a][b]=p;sc[p]++;got++;fresh.add(a+','+b)}}return got};
    const fin=()=>{if(sc[1]+sc[2]===B*B){over=true;return true}return false};
    const rr=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
    const X=cc=>P+cc*cell,Y=r=>P+r*cell;
    const col=p=>p===1?'#ffd54a':'#42a5f5';
    const star=(cx,cy,rad)=>{c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5;const q=i%2?rad*0.45:rad;c.lineTo(cx+Math.cos(a)*q,cy+Math.sin(a)*q)}c.closePath()};
    const measure=()=>{const host=cv.parentElement,pw=host?host.clientWidth:0;BS=Math.max(258,Math.min(400,Math.round(pw||332)));P=Math.round(BS*0.075);cell=(BS-2*P)/B;DPR=Math.min(3,window.devicePixelRatio||1)};
    const paint=()=>{
      if(!cv||!cv.isConnected)return;
      measure();
      const S=Math.round(BS*DPR);
      if(cv.width!==S||cv.height!==S){cv.width=S;cv.height=S}
      cv.style.width=BS+'px';cv.style.height=BS+'px';
      c.setTransform(DPR,0,0,DPR,0,0);
      c.clearRect(0,0,BS,BS);
      const bg=c.createLinearGradient(0,0,BS,BS);
      bg.addColorStop(0,'#1a2a56');bg.addColorStop(.55,'#101c3a');bg.addColorStop(1,'#16244a');
      rr(0,0,BS,BS,BS*0.03);c.fillStyle=bg;c.fill();
      c.strokeStyle='rgba(255,255,255,.10)';c.lineWidth=1;c.stroke();
      // claimed boxes
      for(let r=0;r<B;r++)for(let cc=0;cc<B;cc++){
        const o=own[r][cc];if(!o)continue;
        const isF=fresh.has(r+','+cc);
        const sc2=isF?0.72+0.28*prog:1,al=isF?0.10+0.22*prog:0.16;
        const cx=X(cc)+cell/2,cy=Y(r)+cell/2,w=cell*0.84*sc2,h=cell*0.84*sc2;
        rr(cx-w/2,cy-h/2,w,h,cell*0.13);
        c.fillStyle=o===1?`rgba(255,213,74,${al})`:`rgba(66,165,245,${al})`;c.fill();
        c.strokeStyle=o===1?`rgba(255,213,74,${al+0.22})`:`rgba(66,165,245,${al+0.22})`;c.lineWidth=1.5;c.stroke();
        c.save();c.globalAlpha=isF?0.35+0.35*prog:0.6;c.fillStyle=col(o);
        if(o===1){star(cx,cy,cell*0.17);c.fill()}
        else{c.beginPath();c.moveTo(cx,cy-cell*0.15);c.lineTo(cx+cell*0.15,cy);c.lineTo(cx,cy+cell*0.15);c.lineTo(cx-cell*0.15,cy);c.closePath();c.fill()}
        c.restore();
      }
      // empty slots (gold-tinted when they would complete a box)
      const lw=Math.max(4,cell*0.1);
      c.lineCap='round';
      for(let r=0;r<N;r++)for(let cc=0;cc<B;cc++){
        if(H[r][cc])continue;
        let gain=false;for(const[a,b]of boxesOf('h',r,cc))if(inside(a,b)&&!own[a][b]&&sides(a,b)===3)gain=true;
        const g2=gain&&turn===1&&!over;
        c.strokeStyle=g2?'rgba(255,213,74,.6)':'rgba(255,255,255,.13)';
        c.lineWidth=g2?lw*0.62:lw*0.5;
        c.setLineDash(g2?[cell*0.14,cell*0.11]:[]);
        c.beginPath();c.moveTo(X(cc)+cell*0.16,Y(r));c.lineTo(X(cc+1)-cell*0.16,Y(r));c.stroke();
        c.setLineDash([]);
      }
      for(let r=0;r<B;r++)for(let cc=0;cc<N;cc++){
        if(V[r][cc])continue;
        let gain=false;for(const[a,b]of boxesOf('v',r,cc))if(inside(a,b)&&!own[a][b]&&sides(a,b)===3)gain=true;
        const g2=gain&&turn===1&&!over;
        c.strokeStyle=g2?'rgba(255,213,74,.6)':'rgba(255,255,255,.13)';
        c.lineWidth=g2?lw*0.62:lw*0.5;
        c.setLineDash(g2?[cell*0.14,cell*0.11]:[]);
        c.beginPath();c.moveTo(X(cc),Y(r)+cell*0.16);c.lineTo(X(cc),Y(r+1)-cell*0.16);c.stroke();
        c.setLineDash([]);
      }
      // drawn lines
      const drawLine=(t,r,cc,p,grow)=>{
        const L=Math.max(0,Math.min(1,grow));
        const ax=t==='h'?X(cc):X(cc),ay=t==='h'?Y(r):Y(r);
        const bx=t==='h'?X(cc+1):X(cc),by=t==='h'?Y(r):Y(r+1);
        const mx=ax+(bx-ax)*L,myy=ay+(by-ay)*L;
        c.save();
        c.strokeStyle=col(p);c.lineWidth=lw;c.lineCap='round';
        c.shadowColor=p===1?'rgba(255,213,74,.6)':'rgba(66,165,245,.6)';c.shadowBlur=8;
        c.beginPath();c.moveTo(ax,ay);c.lineTo(mx,myy);c.stroke();
        c.restore();
      };
      for(let r=0;r<N;r++)for(let cc=0;cc<B;cc++)if(H[r][cc])drawLine('h',r,cc,H[r][cc],(last&&last.t==='h'&&last.r===r&&last.c===cc)?prog:1);
      for(let r=0;r<B;r++)for(let cc=0;cc<N;cc++)if(V[r][cc])drawLine('v',r,cc,V[r][cc],(last&&last.t==='v'&&last.r===r&&last.c===cc)?prog:1);
      // dots
      const dr=Math.max(3,cell*0.085);
      for(let r=0;r<N;r++)for(let cc=0;cc<N;cc++){
        const x=X(cc),y=Y(r);
        c.save();c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=4;c.shadowOffsetY=1.5;
        c.beginPath();c.arc(x,y,dr,0,7);c.fillStyle='#f4f7ff';c.fill();c.restore();
        c.beginPath();c.arc(x-dr*0.3,y-dr*0.35,dr*0.42,0,7);c.fillStyle='rgba(255,255,255,.85)';c.fill();
      }
      upd();
    };
    const upd=()=>{
      const s1=$('#dts1'),s2=$('#dts2'),st=$('#dtst'),lz=$('#dtlz'),lh=$('#dtlh');
      if(s1)s1.textContent=sc[1];if(s2)s2.textContent=sc[2];
      if(lz)lz.className='tab'+(lvl==='easy'?' on':'');if(lh)lh.className='tab'+(lvl==='hard'?' on':'');
      if(st)st.innerHTML=over?(sc[1]>sc[2]?'<b class="good big">كسبت! 🏆</b>':sc[1]<sc[2]?'<b class="bad big">البوت كسب 😅</b>':'<b class="big">تعادل 🤝</b>'):(turn===1?'دورك: اختار خط':'البوت بيلعب...');
    };
    const tick=()=>{
      if(my!==gen){animOn=false;return}
      prog=Math.min(1,prog+0.3);
      paint();
      if(prog<1)later(16,tick);else{animOn=false;fresh.clear();last=null;paint()}
    };
    const anim=(t,r,cc)=>{last={t,r,c:cc};prog=0;if(!animOn){animOn=true;later(16,tick)}};
    const tap=(t,r,cc)=>{
      if(over||turn!==1)return;
      if((t==='h'?H:V)[r][cc])return;
      const g=play(t,r,cc,1);
      beep(520,.04);anim(t,r,cc);
      if(fin()){paint();return}
      if(g){paint();return}
      turn=2;paint();later(500,bot);
    };
    const bot=()=>{
      if(my!==gen||over)return;
      const l=lines();if(!l.length){fin();paint();return}
      let pick=null;const ez=lvl==='easy';
      if(!(ez&&Math.random()<.4))for(const m of l){const[t,r,cc]=m;let done=false;for(const[a,b]of boxesOf(t,r,cc))if(inside(a,b)&&!own[a][b]&&sides(a,b)===3){pick=m;done=true;break}if(done)break}
      if(!pick&&ez&&Math.random()<.5)pick=l[Math.floor(Math.random()*l.length)];
      if(!pick){const safe=l.filter(([t,r,cc])=>boxesOf(t,r,cc).every(([a,b])=>!inside(a,b)||sides(a,b)<2));if(safe.length)pick=safe[Math.floor(Math.random()*safe.length)]}
      if(!pick){let best=1e9;for(const m of l){const[t,r,cc]=m;const cost=boxesOf(t,r,cc).filter(([a,b])=>inside(a,b)&&sides(a,b)===2).length+Math.random();if(cost<best){best=cost;pick=m}}}
      if(!pick)pick=l[0];
      const g=play(pick[0],pick[1],pick[2],2);
      beep(360,.04);anim(pick[0],pick[1],pick[2]);
      if(fin()){paint();return}
      if(g){paint();later(500,bot)}else{turn=1;paint()}
    };
    const build=()=>{
      el.innerHTML=`<div class="row"><button class="tab ${lvl==='easy'?'on':''}" id="dtlz">سهل 🙂</button><button class="tab ${lvl==='hard'?'on':''}" id="dtlh">صعب 🤖</button></div>
        <div class="panel row" style="justify-content:space-around"><span>🟨 إنت <b class="gold big" id="dts1">0</b></span><span>🟦 البوت <b class="gold big" id="dts2">0</b></span></div>
        <div class="panel" style="text-align:center" id="dtst"></div>
        <div><canvas id="dtc"></canvas></div>
        <div class="row" style="justify-content:center;margin-top:8px"><button class="btn sm" id="dtnw">لعبة جديدة</button></div>`;
      cv=$('#dtc');c=cv.getContext('2d');
      cv.addEventListener('click',e=>{
        const r0=cv.getBoundingClientRect();
        const px=(e.clientX-r0.left)*(BS/Math.max(1,r0.width)),py=(e.clientY-r0.top)*(BS/Math.max(1,r0.height));
        const m=hit(px,py);if(m)tap(m[0],m[1],m[2]);
      });
      listen($('#dtnw'),'click',()=>start());
      listen($('#dtlz'),'click',()=>{lvl='easy';store.set('dtlvl',lvl);start()});
      listen($('#dtlh'),'click',()=>{lvl='hard';store.set('dtlvl',lvl);start()});
      paint();
    };
    const segD=(px,py,x1,y1,x2,y2)=>{const dx=x2-x1,dy=y2-y1;const L=dx*dx+dy*dy;let t=L?((px-x1)*dx+(py-y1)*dy)/L:0;t=Math.max(0,Math.min(1,t));const qx=x1+t*dx,qy=y1+t*dy;return Math.hypot(px-qx,py-qy)};
    const hit=(px,py)=>{
      let best=null,bd=1e9;
      for(let r=0;r<N;r++)for(let cc=0;cc<B;cc++)if(!H[r][cc]){const d=segD(px,py,X(cc),Y(r),X(cc+1),Y(r));if(d<bd){bd=d;best=['h',r,cc]}}
      for(let r=0;r<B;r++)for(let cc=0;cc<N;cc++)if(!V[r][cc]){const d=segD(px,py,X(cc),Y(r),X(cc),Y(r+1));if(d<bd){bd=d;best=['v',r,cc]}}
      return bd<=cell*0.45?best:null;
    };
    window.__dt=()=>({tap,bot,play,paint,hit,own,sc:()=>sc,over:()=>over,turn:()=>turn,lines,sides,BS:()=>BS,cell:()=>cell,H:()=>H,V:()=>V,setTurn:v=>{turn=v}});
    build();
  };
  start();
});
