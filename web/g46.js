/* ===== التهم النقط (باك مان) ===== */
add('pacman','التهم النقط','🟡','ألعاب سرعة','كُل كل النقط وهرّب من الأشباح، والحبوب الكبيرة بتخليك تاكلهم',el=>{
  const MAP=['#############','#o....#....o#','#.##.###.##.#','#...........#','#.##.#.#.##.#','#....#.#....#','###.##G##.###','#....#.#....#','#.##.#.#.##.#','#...........#','#.##.###.##.#','#o....P....o#','#############'];
  const N=13,Z=24,S=N*Z,DIRS=[[1,0],[-1,0],[0,1],[0,-1]];
  const start=()=>{
    el.innerHTML=`<div class="panel" style="text-align:center;padding:8px 10px" id="pm"></div><div class="row"><canvas id="cv" width="${S}" height="${S}" style="width:100%;max-width:330px;display:block;margin:0 auto;border-radius:16px;touch-action:none;box-shadow:0 8px 22px #00000066"></canvas></div><div class="row" dir="ltr" style="justify-content:center;gap:6px"><button class="btn sm" id="bl" style="flex:1">←</button><button class="btn sm" id="bu" style="flex:1">↑</button><button class="btn sm" id="bd" style="flex:1">↓</button><button class="btn sm" id="br" style="flex:1">→</button></div><div class="row" style="justify-content:center"><button class="btn sm alt" id="nw">من الأول</button></div>`;
    const cv=$('#cv'),g=cv.getContext('2d');
    const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
    const M=MAP.map(r=>[...r]);let dots=0;for(const r of M)for(const c of r)if(c==='.'||c==='o')dots++;
    let lvl=1,fruit=null,fruitT=0,eatenCount=0,p={x:6,y:11},dir=[0,0],want=[0,0],lives=3,score=0,over=false,won=false,power=0,t=0,best=+(localStorage.getItem('fg_pac')||0);
    let parts=[],pops=[],shk=0;
    const mkG=(d)=>({x:6,y:6,dx:0,dy:-1,col:['#ff5252','#ff80ab','#26c6da','#ffb74d'][d],wait:d*25,eaten:0});
    const mkAll=()=>Array.from({length:lvl>=3?4:3},(_,d)=>mkG(d));let G=mkAll();
    const wall=(x,y)=>x<0||y<0||x>=N||y>=N||M[y][x]==='#';
    const msg=()=>{$('#pm').innerHTML=won?'<b class="gold big">كسبت! 🏆</b> نقط '+score:over?'<b class="bad big">خسرت 😅</b> نقط '+score+' | أحسن '+best:'<b>مرحلة '+lvl+'</b> · نقط <b class="gold">'+score+'</b> · '+'❤️'.repeat(Math.max(0,lives))+' · أحسن '+best};
    const fin=(w)=>{over=true;won=w;if(score>best){best=score;localStorage.setItem('fg_pac',best)}msg()};
    const die=()=>{lives--;beep(150,.3);shk=10;if(lives<=0){fin(false);return}p={x:6,y:11};dir=[0,0];want=[0,0];G=mkAll();msg()};
    const gstep=(q)=>{if(q.wait>0){q.wait--;return}const opts=DIRS.filter(([dx,dy])=>!wall(q.x+dx,q.y+dy)&&!(dx===-q.dx&&dy===-q.dy));const o=opts.length?opts:DIRS.filter(([dx,dy])=>!wall(q.x+dx,q.y+dy));
      let pick;if(Math.random()<Math.max(.04,.2-(lvl-1)*.04))pick=o[Math.floor(Math.random()*o.length)];else{const f=power>0?-1:1;pick=o.slice().sort((a,b)=>f*(Math.hypot(q.x+a[0]-p.x,q.y+a[1]-p.y)-Math.hypot(q.x+b[0]-p.x,q.y+b[1]-p.y)))[0]}
      q.dx=pick[0];q.dy=pick[1];q.x+=q.dx;q.y+=q.dy};
    const hitCheck=()=>{for(const q of G){if(q.x===p.x&&q.y===p.y&&q.wait<=0){if(power>0){score+=20;beep(900,.1);for(let i=0;i<8;i++)parts.push({x:q.x*Z+Z/2,y:q.y*Z+Z/2,vx:(Math.random()-.5)*3,vy:(Math.random()-.5)*3,l:18,l0:18,c:'#b3e5fc'});pops.push({x:q.x*Z+Z/2,y:q.y*Z,txt:'+20',l:26,col:'#b3e5fc'});q.x=6;q.y=6;q.wait=30;q.dx=0;q.dy=-1}else{die();return true}}}return false};
    const pacD=(x,y,r,ang,mo)=>{
      g.save();g.translate(x,y);g.rotate(ang);
      g.shadowColor='#ffd54a';g.shadowBlur=14;
      const pg=g.createRadialGradient(-r*.3,-r*.35,r*.2,0,0,r*1.1);
      pg.addColorStop(0,'#fff59d');pg.addColorStop(.55,'#ffd54a');pg.addColorStop(1,'#f9a825');
      g.fillStyle=pg;g.beginPath();g.moveTo(0,0);g.arc(0,0,r,mo*Math.PI,Math.PI*2-mo*Math.PI);g.closePath();g.fill();
      g.shadowBlur=0;
      g.strokeStyle='#b26a00';g.lineWidth=1.2;g.stroke();
      g.fillStyle='#263238';g.beginPath();g.arc(r*.1,-r*.45,r*.16,0,7);g.fill();
      g.restore()};
    const ghostD=(x,y,r,col,ang,fright)=>{
      g.save();g.translate(x,y);
      const bg=g.createLinearGradient(0,-r,0,r);
      bg.addColorStop(0,fright?'#e3f2fd':col);bg.addColorStop(1,fright?'#1565c0':col);
      g.fillStyle=bg;
      g.beginPath();g.arc(0,-r*.15,r*.92,Math.PI,0);g.lineTo(r*.92,r*.5);
      const nn=3,stp=(r*1.84)/nn;
      for(let i=0;i<nn;i++){const x0=r*.92-stp*i;g.quadraticCurveTo(x0-stp*.5,r*.5+r*.34,x0-stp,r*.5)}
      g.closePath();g.fill();
      g.strokeStyle=fright?'#0d47a1':'#00000055';g.lineWidth=1.1;g.stroke();
      const ex=Math.cos(ang)*r*.16,ey=Math.sin(ang)*r*.16;
      [[-r*.34,-r*.2],[r*.34,-r*.2]].forEach(o=>{
        g.fillStyle='#fff';g.beginPath();g.ellipse(o[0],o[1],r*.26,r*.3,0,0,7);g.fill();
        g.fillStyle=fright?'#0d47a1':'#1a237e';g.beginPath();g.arc(o[0]+ex,o[1]+ey,r*.13,0,7);g.fill();
      });
      g.restore()};
    const cherryD=(x,y,r)=>{
      g.save();g.translate(x,y);
      g.strokeStyle='#4e342e';g.lineWidth=2;
      g.beginPath();g.moveTo(-r*.5,r*.2);g.quadraticCurveTo(0,-r*.9,r*.6,-r*.6);g.stroke();
      g.beginPath();g.moveTo(r*.4,r*.25);g.quadraticCurveTo(r*.2,-r*.6,r*.6,-r*.6);g.stroke();
      g.fillStyle='#43a047';g.beginPath();g.ellipse(r*.75,-r*.75,r*.4,r*.2,-.5,0,7);g.fill();
      [[-r*.5,r*.35],[r*.42,r*.4]].forEach((o,i)=>{
        const cg=g.createRadialGradient(o[0]-r*.2,o[1]-r*.2,r*.1,o[0],o[1],r*.7);
        cg.addColorStop(0,'#ff8a80');cg.addColorStop(.5,'#e53935');cg.addColorStop(1,'#7f0000');
        g.fillStyle=cg;g.beginPath();g.arc(o[0],o[1],r*.55,0,7);g.fill();
        g.fillStyle='#ffffff66';g.beginPath();g.arc(o[0]-r*.18,o[1]-r*.2,r*.14,0,7);g.fill();
      });
      g.restore()};
    const draw=()=>{const tt=performance.now();
      g.setTransform(1,0,0,1,0,0);
      const bg=g.createRadialGradient(S/2,S/2,S*.2,S/2,S/2,S*.75);
      bg.addColorStop(0,'#131a45');bg.addColorStop(1,'#05070f');
      g.fillStyle=bg;g.fillRect(0,0,S,S);
      g.save();
      if(shk>0){g.translate((Math.random()-.5)*shk,(Math.random()-.5)*shk);shk*=.85;if(shk<.5)shk=0}
      for(let y=0;y<N;y++)for(let x=0;x<N;x++){const ch=M[y][x];
        if(ch==='#'){
          const wg=g.createLinearGradient(x*Z,y*Z,x*Z+Z,y*Z+Z);
          wg.addColorStop(0,'#3f51b5');wg.addColorStop(.55,'#283593');wg.addColorStop(1,'#1a237e');
          g.fillStyle=wg;rr(x*Z+1,y*Z+1,Z-2,Z-2,5);g.fill();
          g.strokeStyle='#7986cb88';g.lineWidth=1;g.stroke();
          g.fillStyle='#ffffff22';rr(x*Z+3.5,y*Z+3,Z-7,3,1.5);g.fill();
        } else if(ch==='.'){
          g.fillStyle='#ffe082';g.shadowColor='#ffd54a';g.shadowBlur=6;
          g.beginPath();g.arc(x*Z+Z/2,y*Z+Z/2,2.6,0,7);g.fill();g.shadowBlur=0;
        } else if(ch==='o'){
          const pu=1+.18*Math.sin(tt/180);
          g.fillStyle='#fff';g.shadowColor='#fff';g.shadowBlur=14;
          g.beginPath();g.arc(x*Z+Z/2,y*Z+Z/2,6*pu,0,7);g.fill();g.shadowBlur=0;
          g.fillStyle='#ffe082';g.beginPath();g.arc(x*Z+Z/2,y*Z+Z/2,3*pu,0,7);g.fill();
        }}
      if(fruit)cherryD(fruit.x*Z+Z/2,fruit.y*Z+Z/2,Z*.46);
      const ang=dir[0]||dir[1]?Math.atan2(dir[1],dir[0]):(want[0]||want[1]?Math.atan2(want[1],want[0]):0);
      G.forEach(q=>ghostD(q.x*Z+Z/2,q.y*Z+Z/2,Z*.44,q.col,Math.atan2(q.dy,q.dx),power>0));
      const mo=power>0?.28:.16+.16*Math.abs(Math.sin(t/2.2));
      pacD(p.x*Z+Z/2,p.y*Z+Z/2,Z*.46,ang,mo);
      for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.x+=q.vx;q.y+=q.vy;q.l--;if(q.l<=0){parts.splice(i,1);continue}
        g.globalAlpha=Math.max(0,q.l/q.l0);g.fillStyle=q.c;g.beginPath();g.arc(q.x,q.y,2,0,7);g.fill();g.globalAlpha=1}
      for(let i=pops.length-1;i>=0;i--){const q=pops[i];q.y-=.8;q.l--;if(q.l<=0){pops.splice(i,1);continue}
        g.globalAlpha=Math.min(1,q.l/12);g.fillStyle=q.col;g.font='bold 13px sans-serif';g.textAlign='center';g.fillText(q.txt,q.x,q.y);g.globalAlpha=1}
      if(over){
        g.fillStyle='rgba(4,8,16,.76)';rr(26,110,260,92,18);g.fill();
        g.strokeStyle='#ffffff33';g.lineWidth=1.5;g.stroke();
        g.textAlign='center';g.fillStyle=won?'#ffd54a':'#ff8a80';g.font='bold 24px sans-serif';g.fillText(won?'كسبت! 🏆':'انتهت اللعبة',S/2,150);
        g.fillStyle='#e3f2fd';g.font='bold 15px sans-serif';g.fillText('نقطك: '+score,S/2,180);
      }
      g.restore()};
    const eat=()=>{const c=M[p.y][p.x];if(c==='.'){M[p.y][p.x]=' ';score++;dots--;beep(500,.02);parts.push({x:p.x*Z+Z/2,y:p.y*Z+Z/2,vx:0,vy:-.7,l:10,l0:10,c:'#ffe082'})}else if(c==='o'){M[p.y][p.x]=' ';score+=5;dots--;power=60;beep(700,.1);pops.push({x:p.x*Z+Z/2,y:p.y*Z,txt:'+5',l:26,col:'#fff'})}if(c==='.'||c==='o'){eatenCount++;if(eatenCount%35===0&&!fruit){fruit={x:6,y:3};fruitT=60}}if(dots<=0)nextLevel()};
    const nextLevel=()=>{if(lvl>=6){score+=100;fin(true);return}lvl++;score+=50;MAP.forEach((r,y)=>[...r].forEach((c,x)=>{M[y][x]=c}));dots=0;for(const r of M)for(const c of r)if(c==='.'||c==='o')dots++;p={x:6,y:11};dir=[0,0];want=[0,0];power=0;fruit=null;G=mkAll();beep(1000,.3);msg()};
    every(110,()=>{if(over)return;t++;if(power>0)power--;
      if(!wall(p.x+want[0],p.y+want[1])&&(want[0]||want[1]))dir=want;if(!wall(p.x+dir[0],p.y+dir[1])&&(dir[0]||dir[1])){p.x+=dir[0];p.y+=dir[1];eat()}
      if(fruit){fruitT--;if(fruitT<=0)fruit=null;else if(fruit.x===p.x&&fruit.y===p.y){score+=50;fruit=null;beep(1200,.1);pops.push({x:p.x*Z+Z/2,y:p.y*Z,txt:'+50',l:30,col:'#ffd54a'})}}
      if(over||hitCheck()){draw();return}
      if(t%2===0||power===0){G.forEach(gstep)}
      if(!over)hitCheck();msg();draw()});
    const set=(dx,dy)=>{want=[dx,dy]};
    listen($('#bl'),'click',()=>set(-1,0));listen($('#br'),'click',()=>set(1,0));listen($('#bu'),'click',()=>set(0,-1));listen($('#bd'),'click',()=>set(0,1));listen($('#nw'),'click',start);
    listen(document,'keydown',e=>{const k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(k){e.preventDefault();set(...k)}});
    let sx,sy;listen(cv,'touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
    listen(cv,'touchend',e=>{const t2=e.changedTouches[0],dx=t2.clientX-sx,dy=t2.clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<15)return;Math.abs(dx)>Math.abs(dy)?set(dx>0?1:-1,0):set(0,dy>0?1:-1)});
    window.__pc=()=>({nl:()=>nextLevel(),s:()=>({p,score,lives,over,won,dots,lvl,fruit,ng:G.length}),set,M,G:()=>G,parts:()=>parts.length,want:()=>want.slice()});
    msg();draw();
  };
  start();
});
