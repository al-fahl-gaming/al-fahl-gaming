/* ===== فك القنبلة ===== */
add('defuse','فك القنبلة','💣','ألعاب ذكاء','اقطع السلك الصح حسب القواعد قبل الوقت',el=>{
  const COL={r:'#e53935',b:'#1e88e5',y:'#fdd835',k:'#6f7684',w:'#f2f4f7'};
  const solve=(w,odd)=>{const n=w.length,cnt=c=>w.filter(x=>x===c).length,last=w[n-1];
    if(n===3){if(!cnt('r'))return 1;if(last==='w')return 2;if(cnt('b')>1)return w.lastIndexOf('b');return 2}
    if(n===4){if(cnt('r')>1&&odd)return w.lastIndexOf('r');if(last==='y'&&!cnt('r'))return 0;if(cnt('b')===1)return 0;if(cnt('y')>1)return 3;return 1}
    if(last==='k'&&odd)return 3;if(cnt('r')===1&&cnt('y')>1)return 0;if(!cnt('k'))return 1;return 0};
  const W=330,H=320,K=2;
  let lvl=1,score=0,best=store.get('defbest',0);
  let wires=[],ans=0,odd=false,serial='',tl=0,over=false,cut=-1,cutK=30,parts=[],flash=0,shake=0,stop=null;
  let cv=null,ctx=null;
  const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  const segD=(px,py,a,b)=>{const dx=b.x-a.x,dy=b.y-a.y;let t=((px-a.x)*dx+(py-a.y)*dy)/(dx*dx+dy*dy||1);t=Math.max(0,Math.min(1,t));const qx=a.x+t*dx,qy=a.y+t*dy;return Math.sqrt((px-qx)*(px-qx)+(py-qy)*(py-qy))};
  const bez=(p0,p1,p2,p3,n)=>{const a=[];for(let i=0;i<=n;i++){const t=i/n,u=1-t;const b0=u*u*u,b1=3*u*u*t,b2=3*u*t*t,b3=t*t*t;a.push({x:b0*p0.x+b1*p1.x+b2*p2.x+b3*p3.x,y:b0*p0.y+b1*p1.y+b2*p2.y+b3*p3.y})}return a};
  const SEG=['abcdef','bc','abged','abgcd','fgbc','afgcd','afgecd','abc','abcdefg','abcdfg'];
  const drawDigit=(c,x,y,w,h,d)=>{
    const m=SEG[d]||'',lw=Math.max(3,w*0.17),p=w*0.16,my=y+h/2;
    c.lineWidth=lw;c.lineCap='round';c.lineJoin='round';
    const on=ch=>m.indexOf(ch)>=0;
    const L=(x1,y1,x2,y2)=>{c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()};
    if(on('a'))L(x+p,y,x+w-p,y);
    if(on('g'))L(x+p,my,x+w-p,my);
    if(on('d'))L(x+p,y+h,x+w-p,y+h);
    if(on('f'))L(x,y+p,x,my-p);
    if(on('b'))L(x+w,y+p,x+w,my-p);
    if(on('e'))L(x,my+p,x,y+h-p);
    if(on('c'))L(x+w,my+p,x+w,y+h-p);
  };
  const paint=()=>{
    if(!ctx)return;
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W*K,H*K);
    ctx.setTransform(K,0,0,K,0,0);
    ctx.save();
    if(shake>0.3)ctx.translate((Math.random()-0.5)*shake,(Math.random()-0.5)*shake);
    let g=ctx.createLinearGradient(0,8,0,312);
    g.addColorStop(0,'#3d434d');g.addColorStop(.55,'#262b32');g.addColorStop(1,'#161a1f');
    rr(ctx,12,8,306,304,18);ctx.fillStyle=g;ctx.fill();
    ctx.lineWidth=2;ctx.strokeStyle='#5f6874';ctx.stroke();
    rr(ctx,18,14,294,292,14);ctx.lineWidth=1.5;ctx.strokeStyle='rgba(255,255,255,.10)';ctx.stroke();
    [[26,22],[304,22],[26,298],[304,298]].forEach(function(q){var x=q[0],y=q[1];
      var rg=ctx.createRadialGradient(x-1.5,y-1.5,0,x,y,5);rg.addColorStop(0,'#b3bbc7');rg.addColorStop(1,'#464d57');
      ctx.beginPath();ctx.arc(x,y,4.5,0,7);ctx.fillStyle=rg;ctx.fill()});
    rr(ctx,36,26,258,72,10);ctx.fillStyle='#080d0a';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#333d35';ctx.stroke();
    ctx.beginPath();ctx.arc(60,44,4,0,7);ctx.fillStyle='#3ddc84';ctx.shadowColor='#3ddc84';ctx.shadowBlur=8;ctx.fill();ctx.shadowBlur=0;
    ctx.direction='ltr';ctx.textAlign='left';ctx.font='bold 11px monospace';ctx.fillStyle='#4f6057';ctx.fillText('TIME',50,66);
    var ts=String(Math.max(0,tl));if(ts.length<2)ts='0'+ts;
    ctx.save();ctx.shadowColor='rgba(255,70,50,.85)';ctx.shadowBlur=12;ctx.strokeStyle='#ff4b3a';
    for(var i=0;i<ts.length;i++)drawDigit(ctx,186+i*40,38,30,50,parseInt(ts.charAt(i),10));
    ctx.restore();
    ctx.beginPath();ctx.arc(178,54,2.2,0,7);ctx.arc(178,74,2.2,0,7);ctx.fillStyle='#ff4b3a';ctx.fill();
    rr(ctx,36,108,258,36,8);ctx.fillStyle='#11151a';ctx.fill();ctx.lineWidth=1.5;ctx.strokeStyle='#3a444e';ctx.stroke();
    ctx.direction='ltr';ctx.textAlign='center';ctx.font='bold 17px monospace';ctx.fillStyle='#e9c76a';ctx.fillText('SN '+serial,165,133);
    rr(ctx,28,154,274,144,12);ctx.fillStyle='#0e1116';ctx.fill();ctx.lineWidth=1.5;ctx.strokeStyle='#39424d';ctx.stroke();
    rr(ctx,34,158,262,12,5);ctx.fillStyle='#2f353d';ctx.fill();
    rr(ctx,34,282,262,12,5);ctx.fillStyle='#2f353d';ctx.fill();
    [[42,164],[288,164],[42,288],[288,288]].forEach(function(q){var x=q[0],y=q[1];
      ctx.beginPath();ctx.arc(x,y,4,0,7);ctx.fillStyle='#8d9099';ctx.fill();
      ctx.beginPath();ctx.moveTo(x-2,y);ctx.lineTo(x+2,y);ctx.strokeStyle='#3a3f47';ctx.lineWidth=1.2;ctx.stroke()});
    wires.forEach(function(pts,i){
      var col=COL[wires.col[i]]||'#e53935';
      var stroke=function(a){ctx.beginPath();ctx.moveTo(a[0].x,a[0].y);for(var k=1;k<a.length;k++)ctx.lineTo(a[k].x,a[k].y);
        ctx.lineWidth=8;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=col;ctx.stroke();
        ctx.lineWidth=2.2;ctx.strokeStyle='rgba(255,255,255,.34)';ctx.stroke()};
      ctx.save();
      if(i===cut){
        var a=pts.slice(0,Math.max(1,cutK-5)),b=pts.slice(Math.min(pts.length-1,cutK+5));
        if(a.length>1)stroke(a);
        if(b.length>1)stroke(b);
        [a[a.length-1],b[0]].forEach(function(p){if(!p)return;ctx.beginPath();ctx.arc(p.x,p.y,4,0,7);ctx.fillStyle=col;ctx.fill()});
        if(over&&i===ans&&pts[cutK]){
          ctx.beginPath();ctx.arc(pts[cutK].x,pts[cutK].y,16,0,7);ctx.strokeStyle='#4ce07a';ctx.lineWidth=3;ctx.stroke();
          ctx.beginPath();ctx.arc(pts[cutK].x,pts[cutK].y,22,0,7);ctx.strokeStyle='rgba(76,224,122,.35)';ctx.lineWidth=2;ctx.stroke();
        }
      }else{
        ctx.shadowColor=col;ctx.shadowBlur=10;stroke(pts);
      }
      ctx.restore();
    });
    wires.forEach(function(pts,i){
      var tag=pts[14]||pts[0];
      ctx.beginPath();ctx.arc(tag.x,tag.y,9.5,0,7);ctx.fillStyle='#151920';ctx.fill();
      ctx.lineWidth=1.5;ctx.strokeStyle='#e9c76a';ctx.stroke();
      ctx.direction='ltr';ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.font='bold 12px monospace';ctx.fillStyle='#e9c76a';
      ctx.fillText(String(i+1),tag.x,tag.y+0.5);
      ctx.textBaseline='alphabetic';
    });
    parts.forEach(function(p){ctx.globalAlpha=Math.max(0,Math.min(1,p.life));ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fillStyle=p.col;ctx.fill()});
    ctx.globalAlpha=1;
    if(flash>0){ctx.globalAlpha=Math.min(1,flash);ctx.fillStyle='#ffb03a';ctx.fillRect(0,0,W,H);ctx.globalAlpha=1}
    ctx.restore();
  };
  const panel=(ok,kind)=>{
    const box=$('#dfw',el);if(!box)return;
    const line=ok?'اتفكت! برافو':(kind==='time'?'الوقت خلص والقنبلة انفجرت':'السلك الغلط.. انفجرت');
    box.innerHTML='<div class="panel pop" style="text-align:center;padding:10px"><div class="big '+(ok?'good':'bad')+'">'+line+'</div>'+
      (ok?'':'<div class="muted">السلك الصح كان رقم '+(ans+1)+' • نقاطك '+score+' • الأفضل '+best+'</div>')+
      '</div><button class="btn" id="nx" style="width:100%">'+(ok?'القنبلة اللي بعدها':'جرّب تاني')+'</button>';
    const nx=$('#nx',el);
    if(nx)nx.onclick=function(){if(ok){round()}else{lvl=1;score=0;round()}};
  };
  const boom=(kind)=>{
    over=true;if(stop){stop();stop=null}
    beep(120,.5);
    if(score>best){best=score;store.set('defbest',best)}
    flash=1;shake=10;parts=[];
    for(var i=0;i<46;i++){
      var a=Math.random()*7,sp=2+Math.random()*7;
      parts.push({x:165+Math.random()*120-60,y:170+Math.random()*90-45,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-2,
        r:1.5+Math.random()*3.5,life:1,col:['#ffd34d','#ff8a2b','#ff4b3a','#fff2c4'][i%4]});
    }
    var f=0;
    var tick=function(){f++;flash=Math.max(0,flash-0.075);shake*=0.85;
      parts.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=0.28;p.vx*=0.985;p.life-=0.032});
      parts=parts.filter(function(p){return p.life>0});
      paint();
      if(f<34)later(16,tick);else{flash=0;shake=0;parts=[];paint();panel(false,kind)}};
    later(16,tick);
  };
  const win=()=>{
    over=true;if(stop){stop();stop=null}
    score+=10+Math.max(0,tl);lvl++;
    beep(900,.2);
    var p=(wires[cut]&&wires[cut][cutK])?wires[cut][cutK]:{x:165,y:227};
    parts=[];
    for(var i=0;i<16;i++){
      var a=Math.random()*7,sp=1+Math.random()*3.2;
      parts.push({x:p.x,y:p.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,r:1+Math.random()*2,life:1,col:['#ffe9a8','#ffd34d','#ffffff'][i%3]});
    }
    var f=0;
    var tick=function(){f++;
      parts.forEach(function(q){q.x+=q.vx;q.y+=q.vy;q.vy+=0.12;q.life-=0.05});
      parts=parts.filter(function(q){return q.life>0});
      paint();
      if(f<20)later(16,tick);else{parts=[];paint();panel(true)}};
    later(16,tick);
  };
  const onTap=(ev)=>{
    if(over||!cv)return;
    var r=cv.getBoundingClientRect();
    var x=(ev.clientX-r.left)/r.width*W,y=(ev.clientY-r.top)/r.height*H;
    var bi=-1,bd=1e9,bk=0;
    wires.forEach(function(pts,i){
      for(var k=0;k<pts.length-1;k++){var d=segD(x,y,pts[k],pts[k+1]);if(d<bd){bd=d;bi=i;bk=k}}
    });
    if(bi<0||bd>13)return;
    if(over)return;
    cut=bi;cutK=Math.max(1,Math.min(59,bk));
    if(bi===ans)win();else boom('wrong');
  };
  const round=()=>{
    var n=3+Math.floor(Math.random()*3);
    var w=Array.from({length:n},function(){return 'rbykw'[Math.floor(Math.random()*5)]});
    serial='ABCDEFGHJK'[Math.floor(Math.random()*10)]+Math.floor(Math.random()*90+10)+'XZ'[Math.floor(Math.random()*2)]+Math.floor(Math.random()*10);
    odd=parseInt(serial.slice(-1),10)%2===1;
    ans=solve(w,odd);
    tl=Math.max(12,40-lvl*3);
    over=false;cut=-1;cutK=30;parts=[];flash=0;shake=0;
    var x0=44,x1=286,step=n>1?(x1-x0)/(n-1):0;
    wires=w.map(function(c,i){
      var bx=x0+i*step,s=(i%2?1:-1);
      return bez({x:bx,y:172},{x:bx+24*s,y:210},{x:bx-16*s,y:246},{x:bx,y:282},60);
    });
    wires.col=w;
    el.innerHTML='<div class="panel row" style="justify-content:space-around"><span>مرحلة <b class="gold big">'+lvl+'</b></span><span>نقاط <b class="gold big">'+score+'</b></span><span>أفضل <b class="gold big">'+best+'</b></span></div>'+
      '<div class="panel" style="text-align:center;padding:8px">الرقم التسلسلي <b class="gold" dir="ltr">'+serial+'</b> <span class="muted">— آخر رقم '+(odd?'فردي':'زوجي')+'</span></div>'+
      '<canvas id="dfc" width="660" height="640" style="width:100%;max-width:340px;display:block;margin:6px auto;border-radius:16px"></canvas>'+
      '<div id="dfw" style="max-width:340px;margin:0 auto"></div>'+
      '<details class="panel" style="font-size:14px;line-height:1.8" open><summary class="gold">دليل الفك (كل سلك مكتوب عليه رقمه)</summary>'+
      '<b>٣ أسلاك:</b> مفيش أحمر ← اقطع الثاني. غير كده لو الأخير أبيض ← اقطع الأخير. غير كده لو فيه أكتر من أزرق ← اقطع آخر أزرق. غير كده ← اقطع الأخير.<br>'+
      '<b>٤ أسلاك:</b> أكتر من أحمر والرقم الأخير فردي ← اقطع آخر أحمر. غير كده لو الأخير أصفر ومفيش أحمر ← الأول. غير كده لو أزرق واحد بالظبط ← الأول. غير كده لو أكتر من أصفر ← الأخير. غير كده ← الثاني.<br>'+
      '<b>٥ أسلاك:</b> الأخير أسود والرقم الأخير فردي ← الرابع. غير كده لو أحمر واحد بالظبط وأكتر من أصفر ← الأول. غير كده لو مفيش أسود ← الثاني. غير كده ← الأول.</details>';
    cv=$('#dfc',el);ctx=cv?cv.getContext('2d'):null;
    if(cv)cv.addEventListener('click',onTap);
    if(stop){stop();stop=null}
    stop=every(1000,function(){if(over)return;tl--;paint();if(tl<=0){over=true;boom('time')}});
    paint();
    window.__df=()=>({w:w,odd:odd,ans:ans,serial:serial,left:()=>tl,over:()=>over,cut:()=>cut,pt:(i)=>{
      var pts=wires[i]||wires[0],p=pts[30]||pts[0],r=cv.getBoundingClientRect();
      return {x:r.left+p.x/W*r.width,y:r.top+p.y/H*r.height};
    },canvas:()=>cv,setT:(v)=>{tl=v}});
  };
  round();
});
