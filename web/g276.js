/* ===== لعبة الفواكه ===== */
add('fruit','لعبة الفواكه','🍉','ألعاب أركيد','نزّل الفواكه في الصندوق، وكل فاكهتين زي بعض بتدوب في واحدة أكبر — خلي بالك متوصلش للخط',el=>{
  const W=640,H=560,TAU=6.2831853,WALL=18,FLOOR=H-14;
  const RAD=[15,20,26,33,41,50,60];
  const COL=['#e8534a','#f0902c','#ffd86b','#a8e06a','#6ee7a8','#6ea8ff','#b18cff'];
  const FRN=['كرزة','فراولة','عنب','موزة','تفاحة','شمامة','بطيخة'];
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>(AR[+c]===undefined?c:AR[+c])).join('');
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  let best=store.get('fruitbest',0)||0;
  let fruits=[],score=0,over=false,cool=0,next=Math.floor(rr(0,3)),danger=0,msg='دوس على أي مكان عشان تنزّل فاكهة',mergeFlash=0,mergeAt={x:0,y:0};
  let merges=0,biggest=0,prevBest=best,rec=false,frozen=false;

  el.innerHTML=`<div id="frEnd" style="display:none"></div>
  <div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>نقطك <b class="gold" id="frs" style="font-size:19px">٠</b></span>
    <span>الجاية <b id="frn" style="font-size:19px">●</b></span>
    <span>أحسن <b id="frb" style="font-size:19px">${ar(best)}</b></span></div>
  <div class="row"><canvas id="frc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#1a2233;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="frh">${msg}</div>
  <div class="row" style="margin-top:8px"><button class="btn sm alt" id="frset">من الأول</button></div>`;
  const cv=$('#frc',el),g=cv.getContext('2d');

  const upd=()=>{
    const a=$('#frs',el);if(a)a.textContent=ar(score);
    const b=$('#frn',el);if(b){b.textContent='●';b.style.color=COL[next]}
    const c=$('#frb',el);if(c)c.textContent=ar(best);
    const d=$('#frh',el);if(d)d.textContent=msg;
  };

  const recLine=()=>{
    if(rec)return '🏆 رقم جديد';
    return prevBest>0?('أحسن نتيجة قبل كده: '+ar(prevBest)):'لسه مفيش رقم — جرّب تاني';
  };
  const bigName=()=>biggest>0?FRN[Math.min(biggest,FRN.length-1)]:'مفيش دمج لسه';
  const shareLine=()=>'لعبت «لعبة الفواكه» 🍉\nجبت '+ar(score)+' نقطة · دمجت '+ar(merges)+' مرة · أكبر فاكهة: '+bigName()+
    (rec?'\n🏆 رقم جديد':'');

  const endAll=()=>{
    if(over&&$('#frEnd',el)&&$('#frEnd',el).style.display!=='none')return;
    over=true;
    rec=score>0&&score>prevBest;
    if(score>best)best=score;
    if(rec){try{store.set('fruitbest',best)}catch(e){}}
    msg='الصندوق اتملى — خلصت بـ '+ar(score)+' نقطة';
    const c=$('#frEnd',el);
    if(c){
      c.innerHTML='<div class="panel" style="padding:14px;text-align:center;margin-bottom:10px">'+
        '<div class="big good">خلصت اللعبة</div>'+
        '<div style="margin-top:6px;font-size:15px">نقطك <b class="gold">'+ar(score)+'</b></div>'+
        '<div class="muted" style="margin-top:4px">دمجت <b class="gold">'+ar(merges)+'</b> مرة</div>'+
        '<div class="muted" style="margin-top:2px">أكبر فاكهة: <b class="gold">'+bigName()+'</b></div>'+
        '<div class="muted" style="margin-top:2px">'+recLine()+'</div>'+
        '<div class="row" style="gap:8px;margin-top:10px">'+
          '<button class="btn" id="frAg" style="flex:1 1 0;white-space:nowrap;font-size:14px">من الأول</button>'+
          '<button class="btn alt" id="frSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
        '</div></div>';
      c.style.display='';
      const a=$('#frAg',el);if(a)a.onclick=()=>reset();
      const s=$('#frSh',el);if(s)s.onclick=()=>shareResult('fruit',shareLine());
    }
    upd();draw();
    try{window.scrollTo(0,0)}catch(e){}
  };

  const reset=()=>{
    fruits=[];score=0;over=false;cool=0;danger=0;next=Math.floor(rr(0,3));
    merges=0;biggest=0;rec=false;prevBest=best;
    msg='دوس على أي مكان عشان تنزّل فاكهة';
    const c=$('#frEnd',el);if(c){c.style.display='none';c.innerHTML=''}
    upd();draw();
  };

  const drop=x=>{
    if(over||cool>0)return;
    const px=Math.max(WALL+RAD[next]+2,Math.min(W-WALL-RAD[next]-2,x));
    fruits.push({x:px,y:70,vx:0,vy:0,r:RAD[next],k:next});
    next=Math.floor(rr(0,3));
    cool=.45;upd();
  };

  const step=dt=>{
    if(over)return;
    const gr=1500;
    fruits.forEach(f=>{
      f.vy+=gr*dt;
      f.x+=f.vx*dt;f.y+=f.vy*dt;
      f.vx*=0.999;
      if(f.x-f.r<WALL){f.x=WALL+f.r;f.vx=Math.abs(f.vx)*.3}
      if(f.x+f.r>W-WALL){f.x=W-WALL-f.r;f.vx=-Math.abs(f.vx)*.3}
      if(f.y+f.r>FLOOR){f.y=FLOOR-f.r;f.vy=-Math.abs(f.vy)*.22;f.vx*=.9}
    });
    for(let i=0;i<fruits.length;i++)for(let j=i+1;j<fruits.length;j++){
      const a=fruits[i],b=fruits[j];
      let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
      const min=a.r+b.r;
      if(d<min&&d>0.001){
        if(a.k===b.k&&a.k<6){
          a.mergeWith=b;continue;
        }
        const nx=dx/d,ny=dy/d,ov=(min-d)*0.5;
        a.x-=nx*ov;a.y-=ny*ov;b.x+=nx*ov;b.y+=ny*ov;
        const av=a.vx*nx+a.vy*ny,bv=b.vx*nx+b.vy*ny;
        if(av-bv>0){
          const imp=(av-bv)*0.62;
          a.vx-=imp*nx;a.vy-=imp*ny;
          b.vx+=imp*nx;b.vy+=imp*ny;
        }
      }
    }
    const merged=[];
    fruits.forEach(f=>{
      if(f.mergeWith&&!f.dead){
        const o=f.mergeWith;
        if(o&&!o.dead){
          o.dead=true;f.dead=true;
          const nk=f.k+1;
          merged.push({x:(f.x+o.x)/2,y:(f.y+o.y)/2,vx:0,vy:-40,r:RAD[nk],k:nk});
          score+=(nk+1)*3;
          merges++;
          if(nk>biggest)biggest=nk;
          mergeFlash=.5;mergeAt={x:(f.x+o.x)/2,y:(f.y+o.y)/2};
          if(score>best){best=score;store.set('fruitbest',best)}
        }
        f.mergeWith=null;
      }
    });
    fruits=fruits.filter(f=>!f.dead).concat(merged);
    fruits.forEach(f=>{f.mergeWith=null});
    let high=0;
    fruits.forEach(f=>{if(f.y-f.r<108)high=1});
    danger=high?danger+dt:0;
    if(danger>1.6)endAll();
  };

  const drawFruit=(f,alpha)=>{
    g.globalAlpha=alpha===undefined?1:alpha;
    g.beginPath();g.arc(f.x,f.y,f.r,0,TAU);
    g.fillStyle=COL[f.k];g.fill();
    g.lineWidth=3;g.strokeStyle='rgba(10,20,30,.45)';g.stroke();
    g.beginPath();g.arc(f.x-f.r*.32,f.y-f.r*.34,f.r*.3,0,TAU);
    g.fillStyle='rgba(255,255,255,.5)';g.fill();
    g.beginPath();g.ellipse(f.x+f.r*.12,f.y-f.r*.92,f.r*.3,f.r*.14,-0.55,0,TAU);
    g.fillStyle='#4a8f3a';g.fill();
    g.globalAlpha=1;
  };

  const draw=()=>{
    g.fillStyle='#1a2233';g.fillRect(0,0,W,H);
    g.fillStyle='#141b28';g.fillRect(0,0,WALL,H);g.fillRect(W-WALL,0,WALL,H);g.fillRect(0,FLOOR,W,H-FLOOR);
    g.strokeStyle='#e8534a';g.lineWidth=3;g.setLineDash([12,10]);
    g.beginPath();g.moveTo(WALL,108);g.lineTo(W-WALL,108);g.stroke();g.setLineDash([]);
    fruits.forEach(f=>drawFruit(f));
    if(!over&&cool<=0){
      const px=dropX;
      g.globalAlpha=.55;drawFruit({x:Math.max(WALL+RAD[next],Math.min(W-WALL-RAD[next],px)),y:70,r:RAD[next],k:next},.55);
      g.globalAlpha=1;
      g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=2;g.setLineDash([6,8]);
      g.beginPath();g.moveTo(Math.max(WALL+RAD[next],Math.min(W-WALL-RAD[next],px)),70+RAD[next]);g.lineTo(Math.max(WALL+RAD[next],Math.min(W-WALL-RAD[next],px)),FLOOR);g.stroke();g.setLineDash([]);
    }
    if(mergeFlash>0){
      g.beginPath();g.arc(mergeAt.x,mergeAt.y,20+(1-mergeFlash)*40,0,TAU);
      g.strokeStyle='rgba(255,216,107,'+mergeFlash+')';g.lineWidth=4;g.stroke();
    }
    if(danger>0.6&&!over){
      g.fillStyle='rgba(232,83,74,'+Math.min(.22,danger*.16)+')';g.fillRect(0,0,W,110);
    }
    if(over){
      g.fillStyle='rgba(8,12,20,.72)';g.fillRect(0,0,W,H);
    }
  };

  let dropX=W/2;
  const toXY=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
  cv.addEventListener('pointerdown',e=>{const p=toXY(e);dropX=p.x;if(over){reset();return}drop(p.x);draw()});
  cv.addEventListener('pointermove',e=>{const p=toXY(e);dropX=p.x;draw()});

  every(40,()=>{
    if(cool>0)cool=Math.max(0,cool-.04);
    if(mergeFlash>0)mergeFlash=Math.max(0,mergeFlash-.05);
    if(!frozen&&!over){step(.0134);step(.0134);step(.0134)}
    upd();draw();
  });

  $('#frset',el).onclick=()=>reset();
  window.__fruitdbg=()=>({fruits:fruits.map(f=>({x:f.x,y:f.y,r:f.r,k:f.k})),score,over,best,next,danger});
  window.__fruitdrop=x=>{cool=0;drop(x)};
  window.__fruitset=k=>{next=k;upd()};
  window.__fruitstep=n=>{for(let i=0;i<(n||1);i++){step(.0134);step(.0134);step(.0134)}draw()};
  window.__fruit=()=>({
    st:()=>({score,over,merges,biggest,best,prevBest,rec,fruits:fruits.length,next}),
    score:()=>score,over:()=>over,merges:()=>merges,biggest:()=>biggest,
    best:()=>best,prevBest:()=>prevBest,rec:()=>rec,count:()=>fruits.length,
    drop:x=>{cool=0;drop(x);return fruits.length},
    spawn:(x,y,k)=>{fruits.push({x,y,vx:0,vy:0,r:RAD[k],k});return fruits.length},
    step:n=>{for(let i=0;i<(n||1);i++){step(.0134);step(.0134);step(.0134)}draw();return true},
    setScore:n=>{score=n;upd();return score},
    setMerges:n=>{merges=n;return merges},
    finish:()=>{endAll();return true},
    restart:()=>{reset();return true},
    freeze:v=>{frozen=!!v},
    card:()=>{const c=$('#frEnd',el);return !!c&&c.style.display!=='none'},
    cardText:()=>{const c=$('#frEnd',el);return c?c.textContent:''},
    cardFirst:()=>el.firstElementChild&&el.firstElementChild.id==='frEnd',
    hasShare:()=>!!$('#frSh',el),
    share:()=>{const b=$('#frSh',el);if(b)b.click();return true},
    shareLine:()=>shareLine(),recLine:()=>recLine(),
    hud:()=>{const a=$('#frs',el),b=$('#frb',el);return (a?a.textContent:'-')+'|'+(b?b.textContent:'-')},
    bigName:()=>bigName(),
    render:()=>{draw();return true},
    cv:()=>cv
  });
  upd();draw();
});
