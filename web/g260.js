/* ===== فرز الجوارب ===== */
add('socks','فرز الجوارب','🧦','ألعاب ذكاء','دوس على جوربين متشابهين عشان تجوّزهم — عندك ٦٠ ثانية',el=>{
  const W=640,H=700,TAU=6.2831853;
  const A='٠١٢٣٤٥٦٧٨٩',ar=n=>String(n).split('').map(c=>A[+c]).join('');
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const PAL=[['#e2564a','#ffd9c9'],['#3b82c4','#cfe6ff'],['#43a86b','#d3f2df'],
    ['#c9a227','#fff0c2'],['#8e5bc9','#e6d6ff'],['#d9743b','#ffe2c9'],
    ['#2f9e9e','#cff2f2'],['#c94f8c','#ffd6e8'],['#5d6b7d','#dde5ee'],['#7a8f2a','#e9f4c4']];
  const PAT=['plain','stripe','dots'];
  let best=store.get('sokbest',0)||0,prevBest=best;
  let score=0,left=60,over=false,msg='دوس على جوربين متشابهين',level=0,pairs=3,wrong=0,frozen=false;
  let socks=[],sel=-1,flash=0,flashCol='#ff6b5c',spark=0,sparkPos={x:0,y:0},won=0;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>أزواج <b class="gold" id="sks" style="font-size:19px">${ar(0)}</b></span>
    <span>أحسن <b id="skb" style="font-size:19px">${ar(best)}</b></span>
    <span>الوقت <b class="gold" id="skt" style="font-size:19px">${ar(60)}</b></span></div>
  <div class="row"><canvas id="skcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#16202f;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="skh">${msg}</div>`;
  const cv=$('#skcv',el),g=cv.getContext('2d');
  const cardEl=()=>el.querySelector('#skEnd');

  const upd=()=>{
    const a=$('#sks',el);if(a)a.textContent=ar(score);
    const b=$('#skb',el);if(b)b.textContent=ar(best);
    const c=$('#skt',el);if(c)c.textContent=ar(Math.max(0,Math.ceil(left)));
    const d=$('#skh',el);if(d)d.textContent=over?'خلص الوقت':msg;
  };

  const sockPath=(w,h)=>{
    const lw=w*.38;
    g.beginPath();
    g.moveTo(-lw/2,-h/2);
    g.lineTo(lw/2,-h/2);
    g.lineTo(lw/2,h*.16);
    g.lineTo(w*.26,h*.16);
    g.quadraticCurveTo(w*.50,h*.19,w*.49,h*.33);
    g.quadraticCurveTo(w*.47,h*.50,w*.24,h*.50);
    g.lineTo(-lw/2,h*.50);
    g.closePath();
  };

  const drawSock=s=>{
    g.save();g.translate(s.x,s.y);g.rotate(s.rot);
    if(s.done){g.restore();return}
    const col=PAL[s.c],pat=PAT[s.p];
    g.beginPath();g.fillStyle='#0d1622';g.ellipse(0,s.h*.48,s.w*.46,s.h*.07,0,0,TAU);g.fill();
    sockPath(s.w,s.h);g.fillStyle=col[0];g.fill();
    g.save();sockPath(s.w,s.h);g.clip();
    if(pat==='stripe'){
      g.fillStyle=col[1];
      for(let y=-s.h*.5;y<s.h*.5;y+=s.h*.16){g.fillRect(-s.w,-y,s.w*2,s.h*.07)}
    }else if(pat==='dots'){
      g.fillStyle=col[1];
      for(let ry=-2;ry<=2;ry++)for(let cx=-1;cx<=2;cx++){
        g.beginPath();g.arc(cx*s.w*.26+(ry%2?s.w*.13:0),ry*s.h*.19,s.w*.07,0,TAU);g.fill();
      }
    }
    g.fillStyle=col[1];g.fillRect(-s.w,-s.h*.5,s.w*2,s.h*.17);
    g.restore();
    sockPath(s.w,s.h);g.strokeStyle='#0d1622';g.lineWidth=3;g.stroke();
    if(s.i===sel){
      sockPath(s.w,s.h);g.strokeStyle='#ffd54a';g.lineWidth=6;g.stroke();
      g.beginPath();g.strokeStyle='#ffd54a';g.lineWidth=2;g.globalAlpha=.55;
      g.arc(0,0,Math.max(s.w,s.h)*.6,0,TAU);g.stroke();
    }
    g.restore();
  };

  const draw=()=>{
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#1d2b41');bg.addColorStop(1,'#0f1826');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    g.beginPath();g.fillStyle='#101a27';g.fillRect(0,H-64,W,64);
    g.beginPath();g.strokeStyle='#2b3a55';g.lineWidth=3;g.moveTo(0,H-64);g.lineTo(W,H-64);g.stroke();
    socks.forEach(drawSock);
    if(spark>0){
      g.save();g.globalAlpha=Math.min(.85,spark);g.strokeStyle='#ffe27a';g.lineWidth=5;
      for(let i=0;i<8;i++){const a=i/8*TAU,r1=24,r2=24+62*(1-spark);
        g.beginPath();g.moveTo(sparkPos.x+Math.cos(a)*r1,sparkPos.y+Math.sin(a)*r1);
        g.lineTo(sparkPos.x+Math.cos(a)*r2,sparkPos.y+Math.sin(a)*r2);g.stroke();}
      g.restore();
    }
    if(flash>0){g.save();g.globalAlpha=Math.min(.4,flash);g.fillStyle=flashCol;g.fillRect(0,0,W,H);g.restore()}
  };

  const build=()=>{
    const n=Math.min(16,pairs*2);
    const cols=n<=6?3:4, rows=Math.ceil(n/cols);
    const cw=W/cols, ch=520/rows;
    const w=Math.min(150,cw*.72), h=Math.min(190,ch*.78);
    const pos=[];
    for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)pos.push({x:cw*(c+.5),y:100+ch*(r+.5)});
    for(let i=pos.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=pos[i];pos[i]=pos[j];pos[j]=t}
    socks=[];
    for(let p=0;p<pairs;p++){
      const ci=p%PAL.length, pi=(p+level)%PAT.length;
      for(let k=0;k<2;k++){
        const sp=pos.pop();
        socks.push({x:sp.x,y:sp.y,w,h,rot:rr(-.16,.16),c:ci,p:pi,pid:p,done:false,i:socks.length});
      }
    }
    sel=-1;
    cv.__socks=socks;
  };

  const pos=e=>{const r=cv.getBoundingClientRect();
    return {x:(e.clientX-r.left)*(W/r.width),y:(e.clientY-r.top)*(H/r.height)}};

  const hit=(x,y)=>{
    let bi=-1,bd=1e9;
    socks.forEach(s=>{if(s.done)return;
      const d=Math.hypot(x-s.x,y-s.y);
      if(d<Math.max(s.w,s.h)*.52&&d<bd){bd=d;bi=s.i}});
    return bi;
  };

  const showCard=()=>{
    const rec=score>prevBest;
    const total=score+wrong,pct=total?Math.round(score*100/total):0;
    const old=cardEl();if(old)old.remove();
    const recLine=rec?'🏆 رقم جديد':(prevBest>0?'أحسن حاجة عملتها قبل كده: '+ar(prevBest)+' زوج':'لسه مفيش رقم — جرّب تاني');
    const accLine=total?('دقة التزويج: '+ar(pct)+' في المية'):'ما دوستش على ولا جورب';
    const tapLine=total?('صح '+ar(score)+' · غلط '+ar(wrong)+' مرة'):'جرّب تدوس على جوربين زي بعض';
    el.insertAdjacentHTML('afterbegin','<div class="panel" id="skEnd" style="text-align:center;margin:0 auto 8px;max-width:400px;padding:12px">'+
      '<div style="font-size:18px;font-weight:800">زوّجت '+ar(score)+' زوج في ٦٠ ثانية</div>'+
      '<div class="muted" style="font-size:13px;margin-top:5px">وصلت للمستوى '+ar(level+1)+'</div>'+
      '<div class="muted" style="font-size:13px;margin-top:5px">'+accLine+'</div>'+
      '<div class="muted" style="font-size:13px;margin-top:2px">'+tapLine+'</div>'+
      '<div class="muted" style="font-size:13px;margin-top:2px">'+recLine+'</div>'+
      '<button class="btn" id="skRe" style="margin-top:10px;font-size:15px;padding:10px;max-width:220px">العب تاني</button>'+
      '<button class="btn alt" id="skSh" style="margin-top:8px;font-size:15px;padding:10px;max-width:220px">شارك نتيجتك</button></div>');
    const rb=$('#skRe',el);if(rb)rb.onclick=()=>reset();
    const sb=$('#skSh',el);if(sb)sb.onclick=()=>{try{shareResult('socks','زوّجت '+ar(score)+' زوج في «فرز الجوارب» 🧦 على المستوى '+ar(level+1))}catch(e){}};
  };

  const fail=()=>{
    over=true;sel=-1;left=0;
    if(score>best){best=score;store.set('sokbest',best)}
    msg='خلص الوقت';
    showCard();
    upd();
  };

  const reset=()=>{const old=cardEl();if(old)old.remove();
    score=0;left=60;over=false;level=0;pairs=3;sel=-1;flash=0;spark=0;wrong=0;won=0;prevBest=best;
    msg='دوس على جوربين متشابهين';build();upd();draw()};

  const nextLevel=()=>{
    level++;pairs=Math.min(8,3+level);
    msg='تمام! دور أصعب';build();upd();draw();
  };

  const tap=(x,y)=>{
    if(over)return false;
    const i=hit(x,y);
    if(i<0){sel=-1;draw();return false}
    if(i===sel){sel=-1;draw();return false}
    if(sel<0){sel=i;msg='دوس على توأمه';draw();return true}
    const a=socks[sel],b=socks[i];
    if(a.pid===b.pid){
      a.done=true;b.done=true;score++;won++;spark=1;sparkPos={x:b.x,y:b.y};
      sel=-1;msg='زوّجتهم! +١';upd();draw();
      if(socks.every(s=>s.done)){setTimeout(nextLevel,420)}
    }else{
      flash=.5;flashCol='#ff6b5c';left=Math.max(0,left-2);sel=-1;wrong++;
      msg='مش زي بعض — ثانيتين';upd();draw();
    }
    return true;
  };

  cv.onpointerdown=e=>{e.preventDefault();
    if(over){reset();return}
    const p=pos(e);tap(p.x,p.y)};

  const tick=()=>{
    if(over)return;
    left-=.2;
    if(flash>0)flash=Math.max(0,flash-.06);
    if(spark>0)spark=Math.max(0,spark-.07);
    if(left<=0){fail();return}
    upd();
    if(flash>0||spark>0)draw();
  };

  every(200,()=>{
    if(frozen)return;
    tick();
  });

  window.__socks=()=>({score:()=>score,best:()=>best,prevBest:()=>prevBest,left:()=>left,level:()=>level,
    over:()=>over,wrong:()=>wrong,sel:()=>sel,frozen:()=>frozen,msg:()=>msg,
    hudS:()=>($('#sks',el)||{}).textContent,hudB:()=>($('#skb',el)||{}).textContent,hudT:()=>($('#skt',el)||{}).textContent,
    socks:()=>socks.map(s=>({x:s.x,y:s.y,w:s.w,h:s.h,done:s.done,pid:s.pid,i:s.i})),
    W,H,
    tap:(x,y)=>tap(x,y),
    tick:n=>{for(let i=0;i<(n||1);i++)tick();return {left,over}},
    setLeft:v=>{left=v;upd();return left},
    setState:o=>{o=o||{};
      if(o.score!==undefined)score=o.score;if(o.wrong!==undefined)wrong=o.wrong;
      if(o.level!==undefined)level=o.level;if(o.left!==undefined)left=o.left;
      upd();return true},
    freeze:()=>{frozen=true;return true},
    cardText:()=>{const c=cardEl();return c?c.textContent:''},
    cardFirst:()=>{const c=cardEl();return !!(c&&el.firstElementChild===c)},
    hasShare:()=>!!$('#skSh',el),
    share:()=>{const b=$('#skSh',el);if(!b)return false;b.click();return true},
    restart:()=>{reset();return true},
    draw:()=>draw()});

  build();upd();draw();
});
