/* ===== كواكب المجموعة الشمسية ===== */
add('planets','كواكب المجموعة الشمسية','🪐','ألعاب معلومات','ترتيب الكواكب من الشمس ومعلومات عنها — والمجموعة الشمسية مرسومة قدامك (١٠ أسئلة)',el=>{
  const ok=alive();
  const W=640,H=285;
  const P=['عطارد','الزهرة','الأرض','المريخ','المشتري','زحل','أورانوس','نبتون'];
  const PL=[
    {r:17,c:['#d8d2c8','#a8a199','#6b655d'],k:'rock'},
    {r:22,c:['#fbeec2','#e3c078','#a8823c'],k:'cloud'},
    {r:24,c:['#8fd4f5','#2f86c8','#173f63'],k:'earth'},
    {r:19,c:['#f2a878','#cc6a42','#8c3d22'],k:'mars'},
    {r:32,c:['#f6e6c8','#d8a86a','#8f6134'],k:'bands'},
    {r:29,c:['#fbeec6','#dfc07e','#a8873f'],k:'bands',ring:true},
    {r:25,c:['#c9f4f6','#7fd0d8','#3f8f9c'],k:'ice'},
    {r:24,c:['#9dc2f6','#4a72c8','#243d80'],k:'ice'}
  ];
  const X=i=>130+i*64, Y=150;
  const R=n=>Math.floor(Math.random()*n);
  const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
  el.innerHTML=`<div class="panel row" style="justify-content:space-between;gap:4px"><span style="white-space:nowrap">سؤال <b class="gold" id="lq" style="font-size:17px">1</b>/10</span><span style="white-space:nowrap">صح <b class="good" id="ls" style="font-size:17px">0</b></span><span style="white-space:nowrap">الأفضل <b class="gold" id="lb" style="font-size:17px">0</b></span></div><canvas id="lc" width="${W}" height="${H}" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066"></canvas><div class="panel" id="lt" style="text-align:center;font-size:17px;font-weight:800;margin-top:8px;min-height:26px"></div><div id="lo" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px"></div><div class="panel" id="lm" style="display:none;text-align:center;font-size:15px"></div>`;
  const cv=$('#lc'),g=cv.getContext('2d');
  const best0=store.get('plbest',0)||0;
  const lb=$('#lb');if(lb)lb.textContent=best0;
  /* starfield */
  const bg=document.createElement('canvas');bg.width=W;bg.height=H;
  (()=>{
    const b=bg.getContext('2d');
    const gr=b.createRadialGradient(W*0.12,H*0.5,20,W*0.4,H*0.5,W*0.9);
    gr.addColorStop(0,'#1b2a4a');gr.addColorStop(.45,'#0b1430');gr.addColorStop(1,'#04060f');
    b.fillStyle=gr;b.fillRect(0,0,W,H);
    for(let i=0;i<260;i++){
      const x=Math.random()*W,y=Math.random()*H,r=Math.random()<0.85?1:1.8;
      b.fillStyle='rgba(255,255,255,'+(0.25+Math.random()*0.7).toFixed(2)+')';
      b.beginPath();b.arc(x,y,r,0,7);b.fill();
    }
    /* orbit line */
    b.strokeStyle='rgba(150,200,255,.16)';b.lineWidth=1.5;
    b.beginPath();b.moveTo(96,Y);b.lineTo(W-18,Y);b.stroke();
    for(let i=0;i<8;i++){
      b.strokeStyle='rgba(150,200,255,.10)';
      b.beginPath();b.arc(X(i),Y,PL[i].r+16,0,7);b.stroke();
    }
    /* sun */
    const sg=b.createRadialGradient(56,Y,4,56,Y,60);
    sg.addColorStop(0,'#fffbe0');sg.addColorStop(.35,'#ffd24a');sg.addColorStop(.7,'#ff8a1f');sg.addColorStop(1,'rgba(255,110,20,0)');
    b.fillStyle=sg;b.beginPath();b.arc(56,Y,60,0,7);b.fill();
    b.fillStyle='#fff4b8';b.beginPath();b.arc(56,Y,26,0,7);b.fill();
  })();
  const planet=(c,x,y,r,sp,alpha)=>{
    c.save();c.globalAlpha=alpha==null?1:alpha;
    if(sp.ring){
      c.save();c.translate(x,y);c.rotate(-0.28);
      c.strokeStyle='rgba(240,225,180,.75)';c.lineWidth=Math.max(2,r*0.14);
      c.beginPath();c.ellipse(0,0,r*1.75,r*0.5,0,0,7);c.stroke();
      c.strokeStyle='rgba(255,245,215,.5)';c.lineWidth=Math.max(1,r*0.06);
      c.beginPath();c.ellipse(0,0,r*1.55,r*0.42,0,0,7);c.stroke();
      c.restore();
    }
    const gr=c.createRadialGradient(x-r*0.38,y-r*0.42,r*0.15,x,y,r*1.12);
    gr.addColorStop(0,sp.c[0]);gr.addColorStop(.55,sp.c[1]);gr.addColorStop(1,sp.c[2]);
    c.fillStyle=gr;c.beginPath();c.arc(x,y,r,0,7);c.fill();
    c.save();c.beginPath();c.arc(x,y,r,0,7);c.clip();
    if(sp.k==='bands'){
      for(let i=-3;i<=3;i++){
        c.fillStyle='rgba(120,80,40,'+(i%2?0.16:0.07)+')';
        c.beginPath();c.ellipse(x,y+i*r*0.26,r*1.1,r*0.09,0,0,7);c.fill();
      }
      c.fillStyle='rgba(190,90,60,.55)';
      c.beginPath();c.ellipse(x+r*0.35,y+r*0.3,r*0.22,r*0.13,0,0,7);c.fill();
    }else if(sp.k==='earth'){
      c.fillStyle='rgba(70,170,90,.85)';
      [[-0.25,-0.2,0.42,0.3],[0.3,0.05,0.36,0.42],[-0.1,0.42,0.3,0.22]].forEach(b=>{
        c.beginPath();c.ellipse(x+b[0]*r,y+b[1]*r,b[2]*r,b[3]*r,0.4,0,7);c.fill();
      });
      c.fillStyle='rgba(255,255,255,.75)';
      c.beginPath();c.ellipse(x,y-r*0.78,r*0.55,r*0.16,0,0,7);c.fill();
      c.beginPath();c.ellipse(x,y+r*0.8,r*0.5,r*0.14,0,0,7);c.fill();
    }else if(sp.k==='mars'){
      c.fillStyle='rgba(110,50,25,.45)';
      [[-0.3,0.15,0.35,0.25],[0.28,-0.28,0.3,0.2]].forEach(b=>{
        c.beginPath();c.ellipse(x+b[0]*r,y+b[1]*r,b[2]*r,b[3]*r,0.3,0,7);c.fill();
      });
      c.fillStyle='rgba(255,255,255,.7)';
      c.beginPath();c.ellipse(x,y-r*0.8,r*0.42,r*0.14,0,0,7);c.fill();
    }else if(sp.k==='rock'){
      c.fillStyle='rgba(90,85,78,.5)';
      [[-0.3,-0.2,0.22],[-0.05,0.28,0.18],[0.35,0.1,0.2],[0.1,-0.42,0.14]].forEach(b=>{
        c.beginPath();c.arc(x+b[0]*r,y+b[1]*r,b[2]*r,0,7);c.fill();
      });
    }else if(sp.k==='cloud'){
      c.fillStyle='rgba(255,250,225,.4)';
      for(let i=-2;i<=2;i++){
        c.beginPath();c.ellipse(x,y+i*r*0.32,r*1.05,r*0.12,0.05,0,7);c.fill();
      }
    }else{
      c.fillStyle='rgba(255,255,255,.16)';
      c.beginPath();c.ellipse(x,y+r*0.45,r*1.1,r*0.16,0,0,7);c.fill();
    }
    c.restore();
    /* highlight */
    c.fillStyle='rgba(255,255,255,.35)';
    c.beginPath();c.ellipse(x-r*0.36,y-r*0.4,r*0.26,r*0.16,-0.6,0,7);c.fill();
    /* rim light */
    c.strokeStyle='rgba(255,255,255,.22)';c.lineWidth=1.4;
    c.beginPath();c.arc(x,y,r,0,7);c.stroke();
    c.restore();
  };
  let cur=null,hidden=-1,reveal=false,t0=0,pulse=0;
  const paint=()=>{
    g.clearRect(0,0,W,H);
    g.drawImage(bg,0,0);
    for(let i=0;i<8;i++){
      const isHidden=(hidden===i&&!reveal);
      const dim=(hidden>=0&&hidden!==i&&!reveal)?0.55:1;
      if(isHidden){
        g.fillStyle='rgba(10,16,32,.85)';g.beginPath();g.arc(X(i),Y,PL[i].r,0,7);g.fill();
        g.strokeStyle='rgba(255,213,74,'+(0.55+0.35*Math.sin(pulse))+')';g.lineWidth=2.5;
        g.beginPath();g.arc(X(i),Y,PL[i].r+4,0,7);g.stroke();
        g.fillStyle='rgba(255,213,74,.95)';g.font='bold 22px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';
        g.fillText('؟',X(i),Y+1);
      }else{
        planet(g,X(i),Y,PL[i].r,PL[i],dim);
        if(hidden===i&&reveal){
          g.strokeStyle='rgba(76,220,120,.95)';g.lineWidth=3;
          g.beginPath();g.arc(X(i),Y,PL[i].r+6,0,7);g.stroke();
        }
      }
      /* number chip */
      g.fillStyle='rgba(255,255,255,.14)';
      g.beginPath();g.arc(X(i),Y+58,13,0,7);g.fill();
      g.fillStyle='rgba(255,255,255,.9)';g.font='bold 14px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';
      g.fillText(String(i+1),X(i),Y+59);
    }
    g.textBaseline='alphabetic';
    g.textAlign='center';g.direction='rtl';
    g.fillStyle='rgba(255,220,120,.9)';g.font='bold 15px system-ui,sans-serif';
    g.fillText('الشمس',56,Y+58);
    g.direction='ltr';g.textAlign='left';
  };
  const facts=[['أكبر كوكب في المجموعة الشمسية','المشتري'],['أصغر كوكب في المجموعة الشمسية','عطارد'],['الكوكب الأحمر','المريخ'],['أشهر كوكب له حلقات واضحة','زحل'],['أقرب كوكب للشمس','عطارد'],['أبعد كوكب عن الشمس','نبتون'],['الكوكب اللي إحنا عايشين عليه','الأرض'],['أسخن كوكب في المجموعة الشمسية','الزهرة']];
  let q=0,score=0,over=false;
  const mk=()=>{
    const t=R(4);
    if(t===0){const i=R(8);return{t:'الكوكب رقم '+(i+1)+' من الشمس هو؟',a:P[i],h:i}}
    if(t===1){const i=R(7);return{t:'إيه الكوكب اللي بعد '+P[i]+' في الترتيب من الشمس؟',a:P[i+1],h:i+1}}
    if(t===2){const i=1+R(7);return{t:'إيه الكوكب اللي قبل '+P[i]+' في الترتيب من الشمس؟',a:P[i-1],h:i-1}}
    const f=facts[R(facts.length)];return{t:f[0]+'؟',a:f[1],h:-1};
  };
  const next=()=>{
    const c=mk();
    const set=new Set([c.a]);while(set.size<4)set.add(P[R(8)]);
    cur={t:c.t,a:c.a,opts:[...set].sort(()=>Math.random()-.5),done:false};
    hidden=c.h;reveal=false;
    const lt=$('#lt');if(lt)lt.textContent=c.t;
    const lq=$('#lq');if(lq)lq.textContent=q+1;
    const lm=$('#lm');if(lm){lm.textContent='';lm.style.display='none'}
    const lo=$('#lo');
    lo.innerHTML=cur.opts.map(o=>'<button class="btn" data-v="'+o+'" style="font-size:19px;padding:13px 4px">'+o+'</button>').join('');
    $$('button[data-v]',lo).forEach(b=>{b.onclick=()=>pick(b.dataset.v)});
  };
  const pick=v=>{
    if(over||!cur||cur.done)return;
    cur.done=true;
    const okc=v===cur.a;
    if(okc){score++;const ls=$('#ls');if(ls)ls.textContent=score;beep(720,.06);later(70,()=>beep(980,.07))}
    else beep(160,.16);
    reveal=true;
    $$('button[data-v]').forEach(b=>{
      if(b.dataset.v===cur.a){b.style.background='linear-gradient(#43a047,#2e7d32)';b.style.color='#fff'}
      else if(b.dataset.v===v){b.style.background='linear-gradient(#e53935,#b71c1c)';b.style.color='#fff'}
    });
    const lm=$('#lm');
    if(lm){lm.style.display='block';lm.innerHTML=okc?'<b class="good">صح</b>':'<b class="bad">غلط — الصح: '+cur.a+'</b>';}
    q++;
    if(q>=10)later(1100,end);else later(1100,next);
  };
  const end=()=>{
    over=true;
    const lm0=$('#lm');if(lm0)lm0.style.display='none';
    if(score>best0)store.set('plbest',score);
    const lb2=$('#lb');if(lb2)lb2.textContent=Math.max(score,best0);
    const lt=$('#lt');if(lt)lt.textContent='خلصت';
    const lo=$('#lo');if(lo)lo.innerHTML='';
    el.insertAdjacentHTML('beforeend','<div class="panel pop" style="text-align:center"><div style="font-size:30px;font-weight:900;color:#ffd54a">'+score+' من 10</div><div style="font-size:14px;opacity:.85">'+(score>=8?'ممتاز، عارف المجموعة الشمسية':score>=5?'كويس، لسه فيه حاجات تتعلمها':'يلا نجرّب تاني')+'</div></div><button class="btn" id="nw">العب تاني</button>');
    const b=$('#nw');if(b)b.onclick=()=>openGame('planets');
  };
  window.__pl=()=>({pick,cur:()=>cur,score:()=>score,over:()=>over,P,hidden:()=>hidden,reveal:()=>reveal,next});
  every(16,()=>{t0+=0.016;pulse+=0.12;paint()});
  next();
});
