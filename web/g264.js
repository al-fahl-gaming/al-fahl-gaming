/* ===== لوّن الصورة ===== */
add('coloring','لوّن الصورة','🎨','ألعاب مهارة','اختار لون من البالِت ودوس على الجزء اللي بيلزمه نفس اللون',el=>{
  const W=640,H=700,TAU=6.2831853;
  let best=store.get('clrbest',0)||0,prevBest=best,rec=false;
  let score=0,parts=0,pics=0,left=90,over=false,msg='اختار لون ودوس على الصورة',pic=0,sel=0;
  let regions=[],flash=0,flashCol='#6ee7a8',spark=0,sparkPos={x:0,y:0},tick=0;
  const PAL=['#e2564a','#ffcf4a','#43a86b','#3b82c4','#8e5bc9','#ff8fb1'];

  const flower=()=>{
    const r=[];
    const stem=new Path2D();stem.rect(310,380,22,200);r.push({p:stem,t:2});
    const l1=new Path2D();l1.ellipse(252,470,62,26,-0.5,0,TAU);r.push({p:l1,t:2});
    const l2=new Path2D();l2.ellipse(392,505,62,26,0.5,0,TAU);r.push({p:l2,t:2});
    for(let i=0;i<6;i++){
      const a=-Math.PI/2+i*TAU/6,px=320+Math.cos(a)*92,py=300+Math.sin(a)*92;
      const p=new Path2D();p.ellipse(px,py,54,34,a,0,TAU);r.push({p,t:i%2?0:5});
    }
    const c=new Path2D();c.arc(320,300,48,0,TAU);r.push({p:c,t:1});
    return r;
  };
  const fish=()=>{
    const r=[];
    const b=new Path2D();b.ellipse(310,350,150,102,0,0,TAU);r.push({p:b,t:3});
    const tl=new Path2D();tl.moveTo(450,350);tl.lineTo(575,285);tl.lineTo(575,415);tl.closePath();r.push({p:tl,t:4});
    const f1=new Path2D();f1.moveTo(292,255);f1.lineTo(376,255);f1.lineTo(334,196);f1.closePath();r.push({p:f1,t:1});
    const f2=new Path2D();f2.moveTo(292,445);f2.lineTo(376,445);f2.lineTo(334,506);f2.closePath();r.push({p:f2,t:1});
    const e=new Path2D();e.arc(236,330,19,0,TAU);r.push({p:e,t:0});
    const bub=new Path2D();bub.arc(150,180,26,0,TAU);r.push({p:bub,t:5});
    return r;
  };
  const butterfly=()=>{
    const r=[];
    const w1=new Path2D();w1.ellipse(232,300,86,64,-0.42,0,TAU);r.push({p:w1,t:4});
    const w2=new Path2D();w2.ellipse(408,300,86,64,0.42,0,TAU);r.push({p:w2,t:4});
    const w3=new Path2D();w3.ellipse(248,404,62,48,0.32,0,TAU);r.push({p:w3,t:5});
    const w4=new Path2D();w4.ellipse(392,404,62,48,-0.32,0,TAU);r.push({p:w4,t:5});
    const bd=new Path2D();bd.ellipse(320,370,20,112,0,0,TAU);r.push({p:bd,t:1});
    const hd=new Path2D();hd.arc(320,246,24,0,TAU);r.push({p:hd,t:1});
    return r;
  };
  const PICS=[flower,fish,butterfly];

  el.innerHTML=`<div id="clEnd" style="display:none"></div>
  <div class="panel" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0 4px;font-size:12px;text-align:center;padding:8px 4px">
    <span style="white-space:nowrap">نقط <b class="gold" id="cls" style="font-size:17px">0</b></span>
    <span style="white-space:nowrap">صور <b id="clk" style="font-size:17px">0</b></span>
    <span style="white-space:nowrap">وقت <b class="gold" id="clt" style="font-size:17px">90</b></span>
    <span style="white-space:nowrap">أحسن <b id="clb" style="font-size:17px">—</b></span></div>
  <div class="row"><canvas id="clcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#f7f9fc;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div id="clp" style="display:flex;gap:8px;justify-content:center;margin:10px auto 0;max-width:400px"></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="clh">${msg}</div>`;
  const cv=$('#clcv',el),g=cv.getContext('2d'),pal=$('#clp',el);

  const upd=()=>{
    const a=$('#cls',el);if(a)a.textContent=score;
    const k=$('#clk',el);if(k)k.textContent=pics;
    const b=$('#clb',el);if(b)b.textContent=(best>0)?best:'—';
    const c=$('#clt',el);if(c)c.textContent=Math.max(0,Math.ceil(left));
    const d=$('#clh',el);if(d)d.textContent=msg;
  };

  const buildPal=()=>{
    pal.innerHTML='';
    PAL.forEach((c,i)=>{
      const b=document.createElement('button');
      b.id='clp'+i;
      b.style.cssText='width:44px;height:44px;border-radius:14px;border:0;cursor:pointer;background:'+c+';box-shadow:'+(i===sel?'0 0 0 4px #ffd54a,0 4px 10px #0006':'0 0 0 2px #22344a,0 4px 10px #0006');
      b.onclick=()=>{sel=i;buildPal()};
      pal.appendChild(b);
    });
  };

  const newPic=()=>{
    regions=PICS[pic%PICS.length]().map(o=>({p:o.p,t:o.t,on:false}));
    regions.forEach(r=>{
      let hx=320,hy=350,found=false;
      outer:for(let y=40;y<H-30;y+=12)for(let x=24;x<W-16;x+=12){
        if(!g.isPointInPath(r.p,x,y))continue;
        let cnt=0;
        for(const o of regions)if(g.isPointInPath(o.p,x,y))cnt++;
        if(cnt===1){hx=x;hy=y;found=true;break outer}
      }
      if(!found){
        outer2:for(let y=40;y<H-30;y+=12)for(let x=24;x<W-16;x+=12){
          if(g.isPointInPath(r.p,x,y)){hx=x;hy=y;break outer2}
        }
      }
      r.hx=hx;r.hy=hy;
    });
    draw();
  };

  const draw=()=>{
    g.fillStyle='#f7f9fc';g.fillRect(0,0,W,H);
    g.beginPath();g.fillStyle='#e8eef6';g.arc(320,350,250,0,TAU);g.fill();
    regions.forEach(r=>{
      g.beginPath();
      g.fillStyle=r.on?PAL[r.t]:'#ffffff';
      g.fill(r.p);
      g.strokeStyle='#33465f';g.lineWidth=4;g.stroke(r.p);
    });
    if(spark>0){
      g.save();g.globalAlpha=Math.min(.9,spark);g.strokeStyle='#ffd54a';g.lineWidth=5;
      for(let i=0;i<8;i++){const a=i/8*TAU,r1=20,r2=20+58*(1-spark);
        g.beginPath();g.moveTo(sparkPos.x+Math.cos(a)*r1,sparkPos.y+Math.sin(a)*r1);
        g.lineTo(sparkPos.x+Math.cos(a)*r2,sparkPos.y+Math.sin(a)*r2);g.stroke();}
      g.restore();
    }
    if(flash>0){g.save();g.globalAlpha=Math.min(.25,flash);g.fillStyle=flashCol;g.fillRect(0,0,W,H);g.restore()}
  };

  const recLine=()=>rec?'أحسن نتيجة ليك':(prevBest>0?'أحسن نتيجة قبل كده: '+prevBest:'لسه مفيش نتيجة مسجلة');
  const verdict=()=>pics>=3?'إيد فنان':(pics>=1?'مش وحش':'محتاج تدريب');
  const shareLine=()=>'لوّن الصورة: '+score+' نقطة و'+pics+' صورة كاملة في الفحل جيمنج';
  const hideCard=()=>{const c=$('#clEnd',el);if(c){c.style.display='none';c.innerHTML=''}};
  const showCard=()=>{
    const c=$('#clEnd',el);
    if(!c)return;
    c.innerHTML='<div class="panel" style="padding:14px;text-align:center;margin-bottom:10px">'+
      '<div class="big gold">خلص الوقت</div>'+
      '<div class="big" style="margin-top:2px">'+verdict()+'</div>'+
      '<div class="big gold" style="margin-top:2px">نقطك: '+score+'</div>'+
      '<div class="muted" style="margin-top:4px">أجزاء ملوّنة: '+parts+' · صور كاملة: '+pics+' من '+PICS.length+'</div>'+
      '<div style="margin-top:4px;font-size:13px">'+recLine()+'</div>'+
      '<div class="row" style="gap:8px;margin-top:10px">'+
        '<button class="btn" id="clAg" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'+
        '<button class="btn alt" id="clSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
      '</div></div>';
    c.style.display='';
    const a=$('#clAg',el);if(a)a.onclick=()=>reset();
    const s=$('#clSh',el);if(s)s.onclick=()=>shareResult('coloring',shareLine());
    try{window.scrollTo(0,0)}catch(x){}
  };

  const finish=()=>{
    over=true;rec=false;
    if(score>prevBest&&score>0){rec=true;best=score;try{store.set('clrbest',score)}catch(e){}}
    msg='خلص الوقت';
    const hl=$('#clh',el);if(hl)hl.style.display='none';
    upd();showCard();draw();
  };

  const advance=()=>{
    const my=tick;
    setTimeout(()=>{
      if(my!==tick)return;
      if(over)return;
      pic++;newPic();msg='صورة جديدة';upd();
    },900);
  };

  const reset=()=>{
    tick++;
    score=0;parts=0;pics=0;left=90;over=false;pic=0;sel=0;flash=0;spark=0;rec=false;
    prevBest=store.get('clrbest',0)||0;best=prevBest;
    hideCard();
    const hl=$('#clh',el);if(hl)hl.style.display='';
    msg='اختار لون ودوس على الصورة';
    buildPal();newPic();upd();
  };

  const pos=e=>{const r=cv.getBoundingClientRect();
    return {x:(e.clientX-r.left)*(W/r.width),y:(e.clientY-r.top)*(H/r.height)}};

  const tapAt=(x,y)=>{
    if(over)return false;
    let hit=null;
    for(let i=regions.length-1;i>=0;i--){
      const r=regions[i];
      if(g.isPointInPath(r.p,x,y)){hit=r;break}
    }
    if(!hit){msg='دوس جوّه جزء من الصورة';upd();return false}
    if(hit.on){msg='ده متلوّن خلاص';upd();return false}
    if(hit.t!==sel){
      flash=.5;flashCol='#ff6b5c';msg='اللون ده مش بتاعه — جرّب لون تاني';
      upd();draw();return false;
    }
    hit.on=true;score++;parts++;flash=.25;flashCol='#6ee7a8';
    spark=1;sparkPos={x,y};
    msg='تمام! كمّل';
    upd();draw();
    if(regions.every(r=>r.on)){
      score+=5;pics++;msg='الصورة خلصت — 5 نقط زيادة';
      upd();draw();
      advance();
    }
    return true;
  };

  cv.onpointerdown=e=>{e.preventDefault();
    if(over)return;
    const p=pos(e);tapAt(p.x,p.y)};

  let paused=false;
  const step=()=>{
    tick++;
    if(!over){
      left-=.04;
      if(left<=0){left=0;finish();return}
    }
    if(flash>0)flash=Math.max(0,flash-.012);
    if(spark>0)spark=Math.max(0,spark-.014);
    upd();
    if(flash>0||spark>0)draw();
  };
  every(40,()=>{if(paused)return;step()});

  window.__clr=()=>({st:()=>({score,parts,pics,left,over,sel,pic,best,prevBest,rec,msg,
      regions:regions.map((r,i)=>({i,t:r.t,on:r.on,hx:r.hx,hy:r.hy}))}),
    score:()=>score,parts:()=>parts,pics:()=>pics,left:()=>left,over:()=>over,best:()=>best,prevBest:()=>prevBest,rec:()=>rec,
    verdict,recLine,shareLine,
    select:i=>{sel=i;buildPal();return sel},
    pick:i=>{const r=regions[i];if(!r)return false;sel=r.t;buildPal();return tapAt(r.hx,r.hy)},
    solvePic:()=>{let n=0;for(const r of regions){if(!r.on){if(tapAt(r.hx,r.hy))n++}}return n},
    tapAt:(x,y)=>tapAt(x,y),
    step:n=>{for(let i=0;i<(n||1);i++)step()},
    pause:()=>{paused=true},resume:()=>{paused=false},
    reset:()=>{reset()},
    card:()=>{const c=$('#clEnd',el);return !!c&&c.style.display!=='none'},
    cardText:()=>{const c=$('#clEnd',el);return c?c.textContent:''},
    cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='clEnd',
    hasShare:()=>!!$('#clSh',el),
    share:()=>{const b=$('#clSh',el);if(b){b.click();return true}return false},
    again:()=>{const b=$('#clAg',el);if(b){b.click();return true}return false},
    palette:()=>Array.from(pal.children),
    hud:()=>({s:$('#cls',el)?$('#cls',el).textContent:'',k:$('#clk',el)?$('#clk',el).textContent:'',b:$('#clb',el)?$('#clb',el).textContent:'',t:$('#clt',el)?$('#clt',el).textContent:''}),
    msgShown:()=>{const d=$('#clh',el);return !!d&&d.style.display!=='none'},
    canvas:()=>cv,clientOf:(x,y)=>{const r=cv.getBoundingClientRect();return{x:r.left+x*(r.width/W),y:r.top+y*(r.height/H)}}});

  buildPal();newPic();upd();draw();
});
