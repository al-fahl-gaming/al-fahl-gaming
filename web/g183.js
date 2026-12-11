/* ===== برج الكرة ===== */
add('helix','برج الكرة','🌀','ألعاب أركيد','لف البرج بصباعك والكورة تنط لتحت — نزّلها من الفتحات وابعد عن الأحمر',el=>{
  const ok=alive();
  const W=640,H=800,CX=320,BR=16,GAP=150,N=12,SEC=Math.PI*2/N,RO=160,RI=44,RY=0.26,TK=16;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const plF=n=>n===0?'ولا طابق':n===1?'طابق واحد':n===2?'طابقين':(n<=10?n+' طوابق':n+' طابق');
  let pl=[],ang=0,by=90,vy=0,cam=0,over=false,started=false,score=0,fx=[],deadT=0,pk=0,sq=0,lastX=null,streak=0;
  let best=store.get('hxbest',0)||0;
  let cardShown=false,cardInfo=null;
  el.innerHTML=`<div class="panel row" style="justify-content:space-between;gap:4px"><span style="white-space:nowrap">طوابق <b class="gold" id="hs" style="font-size:19px">0</b></span><span style="white-space:nowrap">أحسن <b class="gold" id="hb" style="font-size:17px">${best||0}</b></span></div><canvas id="hc" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:none"></canvas><div class="panel" id="hm" style="text-align:center;font-size:14px;margin-top:8px">اسحب يمين وشمال عشان تلف البرج</div><div id="hxend" style="display:none"></div>`;
  const cv=$('#hc'),g=cv.getContext('2d');
  const hud=()=>{const a=$('#hs');if(a)a.textContent=score;const b=$('#hb');if(b)b.textContent=best||0};
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;
  (()=>{
    const b=bg.getContext('2d');
    const gr=b.createLinearGradient(0,0,0,H);
    gr.addColorStop(0,'#2a1466');gr.addColorStop(.55,'#4b2a9e');gr.addColorStop(1,'#1a1048');
    b.fillStyle=gr;b.fillRect(0,0,W,H);
    for(let i=0;i<40;i++){b.fillStyle='rgba(255,255,255,'+(0.08+((i*29)%30)/200).toFixed(2)+')';b.beginPath();b.arc((i*131)%W,(i*83)%H,1+(i%3),0,7);b.fill()}
  })();
  const gen=()=>{
    while(!pl.length||pl[pl.length-1].y<cam+H+400){
      const k=pl.length?pl[pl.length-1].k+1:0;
      const y=k===0?260:pl[pl.length-1].y+GAP;
      const s=[];for(let i=0;i<N;i++)s.push(0);
      {
        const gw=Math.max(2,3-Math.floor(k/12));
        const g0=Math.floor(rr(N));
        const gp=new Set();for(let i=0;i<gw;i++)gp.add((g0+i)%N);
        for(const i of gp)s[i]=2;
        let nd=k>0?Math.min(5,Math.floor(k/3)):0,tries=0;
        while(nd>0&&tries++<40){
          const i=Math.floor(rr(N));
          const near=[(i+1)%N,(i+N-1)%N].some(j=>gp.has(j));
          if(s[i]===0&&!near){s[i]=1;nd--}
        }
      }
      pl.push({k,y,s,hue:90+(k*37)%200,done:false});
    }
  };
  const sy=y=>y-cam;
  const pt=(r,t,y)=>[CX+r*Math.cos(t),y+r*RY*Math.sin(t)];
  const sector=(p,i,front)=>{
    const t0=ang+i*SEC,t1=t0+SEC,mid=(t0+t1)/2;
    const isFront=Math.sin(mid)>=0;
    if(isFront!==front)return;
    const v=p.s[i];if(v===2)return;
    const y=sy(p.y);
    const lit=48+Math.round(10*Math.cos(mid-0.8));
    const top=v===1?'hsl(350,82%,'+(lit)+'%)':'hsl('+p.hue+',68%,'+lit+'%)';
    const side=v===1?'hsl(350,70%,26%)':'hsl('+p.hue+',60%,'+(lit-24)+'%)';
    const path=(dy)=>{
      g.beginPath();
      let q=pt(RO,t0,y+dy);g.moveTo(q[0],q[1]);
      for(let s=1;s<=6;s++){q=pt(RO,t0+(t1-t0)*s/6,y+dy);g.lineTo(q[0],q[1])}
      for(let s=6;s>=0;s--){q=pt(RI,t0+(t1-t0)*s/6,y+dy);g.lineTo(q[0],q[1])}
      g.closePath();
    };
    path(TK);g.fillStyle=side;g.fill();
    path(0);g.fillStyle=top;g.fill();
    g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2;g.stroke();
    if(v===1){
      g.strokeStyle='rgba(60,0,10,.45)';g.lineWidth=5;
      const a=pt(RO-14,mid,y),b=pt(RI+14,mid,y);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();
    }
  };
  const paint=()=>{
    g.drawImage(bg,0,0);
    const vis=pl.filter(p=>{const y=sy(p.y);return y>-60&&y<H+60});
    for(const p of vis)for(let i=0;i<N;i++)sector(p,i,false);
    const pg=g.createLinearGradient(CX-RI,0,CX+RI,0);
    pg.addColorStop(0,'#2b2260');pg.addColorStop(.45,'#8a79e0');pg.addColorStop(1,'#241c55');
    g.fillStyle=pg;g.fillRect(CX-RI+2,0,RI*2-4,H);
    for(const p of vis)for(let i=0;i<N;i++)sector(p,i,true);
    // ball
    if(!over){
      const bx=CX,byS=sy(by)-BR+RY*(RO+RI)/2;
      g.fillStyle='rgba(0,0,0,.25)';
      g.beginPath();g.ellipse(bx,byS+BR+3,BR*0.9,BR*0.35,0,0,7);g.fill();
      const sqz=Math.max(0.7,1-sq*0.05);
      const bgd=g.createRadialGradient(bx-5,byS-6,2,bx,byS,BR*1.2);
      const hot=streak>=3;bgd.addColorStop(0,'#fff');bgd.addColorStop(.35,hot?'#ff7a1a':'#ffd23a');bgd.addColorStop(1,hot?'#d4181c':'#ff8a00');
      g.save();g.translate(bx,byS+BR);g.scale(1/sqz,sqz);g.translate(-bx,-(byS+BR));
      g.fillStyle=bgd;g.beginPath();g.arc(bx,byS,BR,0,7);g.fill();g.restore();
    }
    for(const f of fx){g.globalAlpha=Math.min(1,f.t/10);g.fillStyle=f.c;g.beginPath();g.arc(f.x,f.y,4,0,7);g.fill()}
    g.globalAlpha=1;
    g.fillStyle='rgba(255,255,255,.92)';g.font='bold 60px system-ui';g.textAlign='center';
    g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=6;g.strokeText(String(score),W/2,90);g.fillText(String(score),W/2,90);
    if(streak>=3&&!over){g.fillStyle='#ff8a00';g.font='bold 30px system-ui';g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=5;g.strokeText('نار! كسّر أي طابق',W/2,134);g.fillText('نار! كسّر أي طابق',W/2,134)}
    if(!started&&!over){
      g.fillStyle='rgba(8,5,35,.5)';g.fillRect(0,610,W,70);
      g.fillStyle='#fff';g.font='bold 28px system-ui';g.fillText('اسحب عشان تبدأ',W/2,656);
    }
  };
  const finish=()=>{
    over=true;
    const isNew=score>best;
    if(isNew){best=score;store.set('hxbest',best)}
    hud();
    const m=$('#hm');if(m)m.style.display='none';
    const p=$('#hxend');
    if(p){p.style.display='none';p.innerHTML=''}
    showCard(isNew);
  };
  const showCard=isNew=>{
    if(cardShown)return;
    cardShown=true;
    const old=$('#hxCard',el);if(old)old.remove();
    const why=score===0?'نزلتش ولا طابق':'نزلت '+plF(score);
    const rec=isNew?'رقم قياسي جديد!':(best>0?'أحسن نتيجة: '+plF(best):'أول مرة تلعب');
    cardInfo={t:'لمست الأحمر',l:why,r:rec,s:why+' · '+rec};
    const d=document.createElement('div');
    d.id='hxCard';d.className='panel';
    d.style.cssText='margin:0 0 8px;text-align:center;padding:10px 8px';
    d.innerHTML='<div class="gold" style="font-size:17px;font-weight:700">'+cardInfo.t+'</div>'
      +'<div style="font-size:14px;margin-top:4px">'+cardInfo.l+'</div>'
      +'<div style="font-size:12.5px;color:#bda9ff;margin-top:2px">'+cardInfo.r+'</div>'
      +'<div style="display:flex;gap:8px;margin-top:9px">'
      +'<button class="btn" id="hxNw" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">العب تاني</button>'
      +'<button class="btn alt" id="hxSh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">شارك نتيجتك</button>'
      +'</div>';
    el.insertBefore(d,el.firstChild);
    const nw=$('#hxNw',el);if(nw)nw.onclick=()=>{openGame('helix')};
    const sh=$('#hxSh',el);if(sh)sh.onclick=()=>shareResult('helix','برج الكرة · '+cardInfo.s);
  };
  const die=()=>{if(deadT)return;deadT=1;beep(180,.3);buzz(60);for(let i=0;i<24;i++)fx.push({x:CX,y:sy(by),vx:rr(-7,7),vy:rr(-9,2),t:rr(18,32),c:i%2?'#ff3d5e':'#ffd23a'})};
  const frontIdx=()=>Math.floor((((Math.PI/2-ang)%(Math.PI*2))+Math.PI*2)%(Math.PI*2)/SEC)%N;
  const step=()=>{
    fx=fx.filter(f=>{f.x+=f.vx;f.y+=f.vy;f.vy+=0.4;f.t--;return f.t>0});
    if(sq>0)sq--;
    if(over)return;
    if(deadT){deadT++;if(deadT>30)finish();return}
    if(!started)return;
    const pb=by;
    if(streak>=3&&started)fx.push({x:CX+rr(-8,8),y:sy(by)-BR+rr(-4,10),vx:rr(-1.5,1.5),vy:rr(-3,-0.5),t:12,c:Math.random()<.5?'#ff8a00':'#ffd23a'});
    vy=Math.min(14,vy+0.5);by+=vy;
    for(const p of pl){
      if(p.done)continue;
      if(vy>0&&pb<=p.y&&by>=p.y){
        const v=p.s[frontIdx()];
        if(v===2)continue;
        if(streak>=3){p.done=true;score++;hud();streak=0;beep(300,.1);buzz(30);for(let i=0;i<22;i++)fx.push({x:CX+rr(-40,40),y:sy(p.y)+RY*(RO+RI)/2,vx:rr(-6,6),vy:rr(-8,-1),t:rr(14,26),c:i%2?'#ff8a00':'#ffd23a'});continue}
        if(v===1){by=p.y;die();return}
        by=p.y;vy=-10.6;sq=6;streak=0;beep(420+Math.min(300,pk*30),.04);
        for(let i=0;i<6;i++)fx.push({x:CX+rr(-20,20),y:sy(p.y)+RY*(RO+RI)/2,vx:rr(-3,3),vy:rr(-3,0),t:12,c:'#fff'});
      }
      if(by>p.y+TK+4){p.done=true;score++;streak++;hud();beep(780,.04)}
    }
    if(by-cam>H*0.38)cam=by-H*0.38;
    while(pl.length>6&&pl[0].y<cam-300)pl.shift();
    gen();
  };
  cv.addEventListener('pointerdown',e=>{
    if(over||deadT)return;
    lastX=e.clientX;
    if(!started){started=true;const m=$('#hm');if(m)m.textContent='ابعد عن الأجزاء الحمرا'}
    if(e&&e.preventDefault)e.preventDefault();
  });
  cv.addEventListener('pointermove',e=>{
    if(lastX===null||over||deadT)return;
    const r=cv.getBoundingClientRect();
    ang+=(e.clientX-lastX)*(W/r.width)*0.011;lastX=e.clientX;
  });
  const up=()=>{lastX=null};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  let loopOn=true;
  window.__hx=()=>({score:()=>score,over:()=>over,started:()=>started,best:()=>best,ang:()=>ang,by:()=>by,cam:()=>cam,dead:()=>deadT,streak:()=>streak,setStreak:n=>{streak=n},
    setAng:a=>{ang=a},front:()=>frontIdx(),pl:()=>pl,start:()=>{started=true},
    step:n=>{for(let i=0;i<n;i++)step();paint()},
    pilot:n=>{for(let i=0;i<n&&!over&&!deadT;i++){
      const p=pl.find(q=>!q.done&&q.y>=by-2);
      if(p&&started){
        let gi=p.s.indexOf(2);if(gi<0)gi=0;
        const gws=p.s.filter(x=>x===2).length;
        const centerIdx=gi+(p.s[(gi+N-1)%N]===2?-1:0);
        let c0=gi;while(p.s[(c0+N-1)%N]===2)c0=(c0+N-1)%N;
        const mid=(c0+(gws-1)/2+0.5)*SEC;
        ang=Math.PI/2-mid;
      }
      step()}paint()},
    render:()=>paint(),card:()=>cardShown?((document.getElementById('hxCard')||{}).textContent||''):'',off:()=>{loopOn=false}});
  const init=()=>{
    pl=[];ang=0;by=90;vy=0;cam=0;over=false;started=false;score=0;fx=[];deadT=0;pk=0;sq=0;lastX=null;streak=0;
    gen();hud();paint();
    every(16,()=>{if(!loopOn)return;step();paint()});
  };
  init();
});
