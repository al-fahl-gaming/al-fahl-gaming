/* ===== لعبة المتاهة المظلمة ===== */
add('darkmaze','المتاهة المظلمة','🔦','ألعاب ذكاء','انت في متاهة والدنيا ضلمة — مفيش غير نور صغير حواليك. اسحب صباعك في أي اتجاه وامشي، ولف في المتاهة لحد ما توصل للباب الأخضر. كل مرحلة المتاهة بتكبر',el=>{
  const W=640,H=420;
  let lvl=1,gw=8,gh=8,cell=46,ox=0,oy=0,px=0,py=0,steps=0,over=false,msg='',won=false,anim=0;
  let grid=[];
  let best=store.get('dmzbest',0)||0;
  let t0=0;
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  let bestSteps=store.get('dmzbeststeps',0)||0,frozen=false;
  const cardEl=()=>el.querySelector('#dmzEnd');

  const idx=(x,y)=>y*gw+x;

  const gen=()=>{
    gw=Math.min(15,7+lvl);if(gw%2===0)gw--;
    gh=Math.min(11,5+lvl);if(gh%2===0)gh--;
    cell=Math.min(Math.floor((W-40)/gw),Math.floor((H-40)/gh));
    ox=Math.floor((W-gw*cell)/2);oy=Math.floor((H-gh*cell)/2);
    grid=new Array(gw*gh).fill(1);
    const stack=[[0,0]];
    grid[0]=0;
    const seen={0:1};
    while(stack.length){
      const [x,y]=stack[stack.length-1];
      const nb=[];
      [[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{
        const nx=x+dx*2,ny=y+dy*2;
        if(nx>=0&&nx<gw&&ny>=0&&ny<gh&&!seen[idx(nx,ny)])nb.push([nx,ny,x+dx,y+dy]);
      });
      if(!nb.length){stack.pop();continue}
      const [nx,ny,mx,my]=nb[(Math.random()*nb.length)|0];
      grid[idx(mx,my)]=0;grid[idx(nx,ny)]=0;
      seen[idx(nx,ny)]=1;
      stack.push([nx,ny]);
    }
    px=0;py=0;steps=0;won=false;over=false;msg='وصل للباب الأخضر';
  };

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
    <span style="white-space:nowrap">مرحلة <b class="gold" id="dml" style="font-size:18px">${ar(1)}</b></span>
    <span style="white-space:nowrap">خطوات <b id="dms" style="font-size:18px">${ar(0)}</b></span>
    <span style="white-space:nowrap">أحسن <b id="dmb" style="font-size:18px">${ar(0)}</b></span></div>
  <div class="row"><canvas id="dmc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#0b0714;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div class="row" style="max-width:400px;margin:8px auto 0"><button class="btn alt" id="dmr" style="width:100%;font-size:18px;padding:13px">🔄 من جديد</button></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="dmm"></div>`;
  const cv=$('#dmc',el),g=cv.getContext('2d');

  const upd=()=>{
    const a=$('#dml',el);if(a)a.textContent=ar(lvl);
    const b=$('#dms',el);if(b)b.textContent=ar(steps);
    const c=$('#dmb',el);if(c)c.textContent=ar(best);
    const d=$('#dmm',el);if(d)d.textContent=msg;
  };

  const draw=()=>{
    g.fillStyle='#0b0714';g.fillRect(0,0,W,H);
    for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){
      const v=grid[idx(x,y)];
      const cx=ox+x*cell,cy=oy+y*cell;
      if(v===1){
        g.fillStyle='#3b2d5c';
        g.fillRect(cx+1,cy+1,cell-2,cell-2);
        g.fillStyle='#54407f';
        g.fillRect(cx+1,cy+1,cell-2,4);
      }else{
        g.fillStyle='#1f1636';
        g.fillRect(cx+1,cy+1,cell-2,cell-2);
      }
    }
    // exit
    const ex=ox+(gw-1)*cell,ey=oy+(gh-1)*cell;
    g.fillStyle='#2fbf6a';
    g.beginPath();if(g.roundRect)g.roundRect(ex+cell*0.22,ey+cell*0.22,cell*0.56,cell*0.56,6);else g.rect(ex+cell*0.22,ey+cell*0.22,cell*0.56,cell*0.56);g.fill();
    g.fillStyle='#0d2a19';
    g.beginPath();if(g.roundRect)g.roundRect(ex+cell*0.32,ey+cell*0.28,cell*0.36,cell*0.44,3);else g.rect(ex+cell*0.32,ey+cell*0.28,cell*0.36,cell*0.44);g.fill();
    g.fillStyle='#ffd54a';
    g.beginPath();g.arc(ex+cell*0.6,ey+cell*0.5,Math.max(2,cell*0.05),0,7);g.fill();
    // player
    const pxp=ox+px*cell+cell/2,pyp=oy+py*cell+cell/2;
    g.fillStyle='#ffd54a';
    g.beginPath();g.arc(pxp,pyp,cell*0.28,0,7);g.fill();
    g.fillStyle='#2a1a10';
    g.beginPath();g.arc(pxp-cell*0.08,pyp-cell*0.05,cell*0.05,0,7);g.fill();
    g.beginPath();g.arc(pxp+cell*0.08,pyp-cell*0.05,cell*0.05,0,7);g.fill();
    // darkness
    const rg=g.createRadialGradient(pxp,pyp,cell*0.6,pxp,pyp,cell*4.6);
    rg.addColorStop(0,'rgba(6,4,12,0)');
    rg.addColorStop(0.5,'rgba(6,4,12,.35)');
    rg.addColorStop(0.78,'rgba(6,4,12,.82)');
    rg.addColorStop(1,'rgba(6,4,12,.985)');
    g.fillStyle=rg;g.fillRect(0,0,W,H);
    g.fillStyle='rgba(255,255,255,.35)';g.font='bold 15px sans-serif';g.textAlign='right';g.direction='rtl';
    g.fillText('اسحب في أي اتجاه',W-22,H-20);
    if(won){
      g.fillStyle='rgba(20,140,80,.92)';
      g.beginPath();if(g.roundRect)g.roundRect(320-130,4,260,42,21);else g.rect(320-130,4,260,42);g.fill();
      g.fillStyle='#eafff2';g.font='bold 21px sans-serif';g.textAlign='center';g.direction='rtl';
      g.fillText('لقيت الباب! 🎉',320,32);
    }
  };

  const resetAll=()=>{
    const old=cardEl();if(old)old.remove();
    gen();upd();draw();
    return true;
  };

  const next=()=>{
    const old=cardEl();if(old)old.remove();
    lvl++;gen();upd();draw();
    return lvl;
  };

  const win=()=>{
    won=true;
    if(lvl>best){best=lvl;store.set('dmzbest',best)}
    const b0=bestSteps;let rec=false;
    if(!b0||steps<b0){bestSteps=steps;rec=true;store.set('dmzbeststeps',steps)}
    msg='وصلت للباب في '+ar(steps)+' خطوة';
    upd();draw();
    const old=cardEl();if(old)old.remove();
    el.insertAdjacentHTML('afterbegin','<div class="panel" id="dmzEnd" style="text-align:center;margin:0 auto 8px;max-width:400px;padding:12px">'+
      '<div style="font-size:18px;font-weight:800">المرحلة '+ar(lvl)+' خلصت</div>'+
      '<div class="muted" style="font-size:13px;margin-top:5px">خطواتك '+ar(steps)+' · أحسن مرحلة '+ar(best)+'</div>'+
      '<div class="muted" style="font-size:13px;margin-top:2px">'+(rec?'🏆 أقل خطوات':(b0>0?('أقل خطوات: '+ar(b0)):'لسه مفيش رقم — كمّل'))+'</div>'+
      '<button class="btn" id="dmzN" style="margin-top:10px;font-size:15px;padding:10px;max-width:220px">كمّل للمرحلة '+ar(lvl+1)+'</button>'+
      '<button class="btn alt" id="dmzSh" style="margin-top:8px;font-size:15px;padding:10px;max-width:220px">شارك نتيجتك</button></div>');
    const nb=$('#dmzN',el);if(nb)nb.onclick=()=>next();
    const sb=$('#dmzSh',el);if(sb)sb.onclick=()=>{try{shareResult('darkmaze','وصلت للمرحلة '+lvl+' في «المتاهة المظلمة» 🔦 بخطوات '+steps)}catch(e){}};
  };

  const move=(dx,dy)=>{
    if(won)return false;
    const nx=px+dx,ny=py+dy;
    if(nx<0||nx>=gw||ny<0||ny>=gh)return false;
    if(grid[idx(nx,ny)]===1)return false;
    px=nx;py=ny;steps++;
    if(px===gw-1&&py===gh-1){win();return true}
    upd();draw();
    return true;
  };

  let ax=0,ay=0,dragging=false;
  const ptOf=e=>{const r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
  cv.addEventListener('pointerdown',e=>{e.preventDefault();const p=ptOf(e);ax=p.x;ay=p.y;dragging=true});
  cv.addEventListener('pointermove',e=>{
    if(!dragging)return;
    e.preventDefault();
    const p=ptOf(e);
    const dx=p.x-ax,dy=p.y-ay;
    const th=Math.max(16,cell*0.42);
    if(Math.abs(dx)<th&&Math.abs(dy)<th)return;
    if(Math.abs(dx)>Math.abs(dy))move(dx>0?1:-1,0);
    else move(0,dy>0?1:-1);
    ax=p.x;ay=p.y;
  });
  cv.addEventListener('pointerup',e=>{dragging=false});
  cv.addEventListener('pointercancel',e=>{dragging=false});
  $('#dmr',el).onclick=()=>resetAll();

  every(120,()=>{if(!frozen)draw()});

  window.__dm={
    st:()=>({lvl,gw,gh,px,py,steps,won,msg,best,bestSteps,frozen,
      hudL:($('#dml',el)||{}).textContent,hudS:($('#dms',el)||{}).textContent,hudB:($('#dmb',el)||{}).textContent,
      cardText:(cardEl()?cardEl().textContent:''),cardFirst:(cardEl()?el.firstElementChild===cardEl():false),
      hasShare:!!$('#dmzSh',el),exit:[gw-1,gh-1]}),
    move:(dx,dy)=>move(dx,dy),
    reset:()=>resetAll(),
    setPos:(x,y)=>{px=x;py=y;upd();draw();return true},
    setLvl:n=>{lvl=n;gen();upd();draw();return lvl},
    openExit:()=>{grid[idx(gw-1,gh-1)]=0;grid[idx(gw-2,gh-1)]=0;grid[idx(gw-2,gh-2)]=0;return true},
    next:()=>next(),
    share:()=>{const b=$('#dmzSh',el);if(!b)return false;b.click();return true},
    cardText:()=>{const c=cardEl();return c?c.textContent:''},
    cardFirst:()=>{const c=cardEl();return !!(c&&el.firstElementChild===c)},
    draw:()=>draw(),upd:()=>upd(),
    freeze:v=>{frozen=(v===undefined?true:!!v);return frozen}};

  el.__dm={st:()=>({lvl,gw,gh,px,py,steps,won,msg,best,grid:grid.slice(),exit:[gw-1,gh-1]}),
    move:(dx,dy)=>move(dx,dy),
    reset:()=>{gen();upd();draw()},
    setPos:(x,y)=>{px=x;py=y;upd();draw()},
    setLvl:n=>{lvl=n;gen();upd();draw()},
    draw:()=>draw(), upd:()=>upd()};

  gen();upd();draw();
});
