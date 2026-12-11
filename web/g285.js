/* ===== لعبة الماهجونج ===== */
add('mahjong','لعبة الماهجونج','🀄','ألعاب ذكاء','طابق كل حرفين متشابهين — بس البلاطة لازم تكون مكشوفة: مفيش بلاطة فوقها ومفتوحة من جنب',el=>{
  const W=640,H=480,TAU=6.2831853,TW=64,TH=78,SW=68,SH=82,X0=50,Y0=64;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const POOL=['ا','ب','ت','ث','ج','ح','خ','د','ذ','ر','ز','س','ش','ص','ض','ط','ظ','ع','غ','ف','ق','ك'];
  let best=store.get('mjbest',0)||0;
  let tiles=[],sel=-1,left=0,secs=0,t0=0,won=false,dead=false,shuf=3,hints=3,hintPair=null,paused=false,msg='دوس على بلاطة مكشوفة وبعدها اللي شبهها';

  el.innerHTML=`<div id="mjcard" class="panel pop" style="display:none"></div><div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>فاضل <b class="gold" id="mjf" style="font-size:19px">0</b></span>
    <span>الوقت <b class="gold" id="mjt" style="font-size:19px">0</b></span>
    <span>أحسن <b id="mjb" style="font-size:19px">${best}</b></span></div>
  <div class="row"><canvas id="mjc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#123a2e;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div class="row" style="display:flex;gap:8px;max-width:400px;margin:8px auto 0">
    <button class="btn" id="mjsh" style="flex:1 1 0;font-size:15px;padding:12px;white-space:nowrap">اخلط (3)</button>
    <button class="btn" id="mjhint" style="flex:1 1 0;font-size:15px;padding:12px;white-space:nowrap">لمحة (3)</button>
    <button class="btn alt" id="mjrs" style="flex:1 1 0;font-size:15px;padding:12px;white-space:nowrap">من جديد</button></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="mjh">${msg}</div>`;
  const cv=$('#mjc',el),g=cv.getContext('2d');

  const upd=()=>{
    const a=$('#mjf',el);if(a)a.textContent=left;
    const b=$('#mjt',el);if(b)b.textContent=secs;
    const c=$('#mjb',el);if(c)c.textContent=best;
    const d=$('#mjh',el);if(d)d.textContent=msg;
    const s=$('#mjsh',el);if(s)s.textContent='اخلط ('+shuf+')';
    const hh=$('#mjhint',el);if(hh)hh.textContent='لمحة ('+hints+')';
  };

  const overlap=(a,b)=>a.x<b.x+TW&&a.x+TW>b.x&&a.y<b.y+TH&&a.y+TH>b.y;
  const isFree=t=>{
    if(t.gone)return false;
    for(const o of tiles){if(o.gone||o===t)continue;if(o.l>t.l&&overlap(t,o))return false}
    const leftB=tiles.some(o=>!o.gone&&o!==t&&o.l===t.l&&o.r===t.r&&o.c===t.c-1);
    const rightB=tiles.some(o=>!o.gone&&o!==t&&o.l===t.l&&o.r===t.r&&o.c===t.c+1);
    return !(leftB&&rightB);
  };

  const freePairs=()=>{
    const fr=tiles.filter(t=>!t.gone&&isFree(t));let n=0;
    for(let i=0;i<fr.length;i++)for(let j=i+1;j<fr.length;j++)if(fr[i].face===fr[j].face)n++;
    return n;
  };
  const ensureMove=()=>{
    let guard=0;
    while(freePairs()<2&&guard++<80)reshuffle();
    if(!hasMove()){
      const fr=tiles.map((t,i)=>isFree(t)?i:-1).filter(i=>i>=0);
      if(fr.length>=2){
        const A=tiles[fr[0]],B=tiles[fr[1]];
        const other=tiles.find(t=>!t.gone&&t!==A&&t!==B&&t.face===A.face);
        if(other){const tmp=B.face;B.face=A.face;other.face=tmp}
      }
    }
  };

  const build=()=>{
    tiles=[];sel=-1;won=false;dead=false;shuf=3;hints=3;hintPair=null;secs=0;t0=Date.now();
    const oc=$('#mjcard',el);if(oc){oc.style.display='none';oc.innerHTML=''}
    for(let r=0;r<4;r++)for(let c=0;c<8;c++)tiles.push({l:0,c,r,x:X0+c*SW,y:Y0+r*SH,face:'',gone:false});
    for(let r=0;r<2;r++)for(let c=0;c<4;c++)tiles.push({l:1,c,r,x:X0+2*SW+34+c*SW,y:Y0+41+r*SH,face:'',gone:false});
    const need=tiles.length/2;
    const faces=shuffle(POOL.slice(0,need).flatMap(f=>[f,f]));
    tiles.forEach((t,i)=>t.face=faces[i]);
    left=tiles.length;
    ensureMove();
    msg='دوس على بلاطة مكشوفة وبعدها اللي شبهها';
    upd();draw();
  };

  const reshuffle=()=>{
    const rest=tiles.filter(t=>!t.gone);
    const fs=rest.map(t=>t.face);
    for(let i=fs.length-1;i>0;i--){const j=rr(i+1)|0;[fs[i],fs[j]]=[fs[j],fs[i]]}
    rest.forEach((t,i)=>t.face=fs[i]);
    sel=-1;ensureMove();msg='خلطت البلاط';
  };

  const hasMove=()=>{
    const fr=tiles.filter(t=>!t.gone&&isFree(t));
    for(let i=0;i<fr.length;i++)for(let j=i+1;j<fr.length;j++)if(fr[i].face===fr[j].face)return true;
    return false;
  };

  const pick=pt=>{
    let bi=-1,bl=-1;
    tiles.forEach((t,i)=>{
      if(t.gone)return;
      if(pt.x>=t.x&&pt.x<=t.x+TW&&pt.y>=t.y&&pt.y<=t.y+TH){
        if(t.l>bl){bl=t.l;bi=i}
      }
    });
    return bi;
  };

  const endCard=kind=>{
    const ce=$('#mjcard',el);if(!ce)return;
    const title=kind==='win'?'برافو! خلصت اللوحة':'مفيش حركة خلاص';
    const sub=kind==='win'?('خلصتها في '+secs+' ثانية'):'مفيش خلط فاضل، ابدأ من جديد';
    ce.style.display='block';
    ce.innerHTML=`<div id="mjcardin" style="padding:12px;text-align:center">
      <div style="font-size:22px;font-weight:800" class="${kind==='win'?'good':'bad'}">${title}</div>
      <div style="font-size:13px;opacity:.88;margin-top:4px">${sub}</div>
      <div style="font-size:12px;opacity:.8;margin-top:6px">أحسن وقت: <b class="gold">${best?(best+' ثانية'):'لسه'}</b></div>
      <button class="btn" id="mjnw" style="margin-top:10px;width:100%">من جديد</button>
    </div>`;
    const nb=$('#mjnw',el);if(nb)nb.onclick=()=>build();
    try{ce.scrollIntoView({block:'center'})}catch(e){}
  };
  const tapTile=i=>{
    if(won||i<0)return;
    const t=tiles[i];
    if(!isFree(t)){msg='البلاطة دي مش مكشوفة';upd();return}
    if(sel===i){sel=-1;msg='شلت الاختيار';upd();return}
    if(sel<0){sel=i;msg='اختارت «'+t.face+'» — دوس على اللي شبهها';upd();return}
    const a=tiles[sel];
    if(a.face===t.face){
      a.gone=true;t.gone=true;left-=2;sel=-1;
      msg='شيلت «'+t.face+'» — فاضل '+left;
      if(left<=0){
        won=true;secs=Math.max(1,Math.round((Date.now()-t0)/1000));
        if(!best||secs<best){best=secs;store.set('mjbest',best)}
        msg='خلصت اللوحة في '+secs+' ثانية!';
        endCard('win');
      } else if(!hasMove()){
        if(shuf<=0){dead=true;msg='مفيش حركة ومفيش خلط';endCard('dead')}
        else{dead=true;msg='مفيش حركة — دوس «اخلط»'}
      }
    } else {
      sel=i;msg='مش شبهها — اختارت «'+t.face+'»';
    }
    upd();
  };

  const drawTile=(t,i)=>{
    if(t.gone)return;
    const lift=i===sel?6:0, x=t.x, y=t.y-lift, up=t.l===1;
    g.fillStyle=up?'rgba(0,0,0,.42)':'rgba(0,0,0,.3)';
    g.beginPath();g.roundRect?g.roundRect(x+3,y+(up?8:5),TW,TH,9):g.rect(x+3,y+(up?8:5),TW,TH);g.fill();
    const gr=g.createLinearGradient(x,y,x,y+TH);
    if(up){gr.addColorStop(0,'#fffaf0');gr.addColorStop(1,'#e8dcbd')}
    else{gr.addColorStop(0,'#e3d6b2');gr.addColorStop(1,'#cbbd94')}
    g.fillStyle=gr;g.beginPath();g.roundRect?g.roundRect(x,y,TW,TH,9):g.rect(x,y,TW,TH);g.fill();
    const hinted=!!hintPair&&hintPair.indexOf(i)>=0;
    g.strokeStyle=(i===sel||hinted)?'#ffd54a':(isFree(t)?'#7fcf9a':'#a89a72');
    g.lineWidth=(i===sel||hinted)?6:3;g.stroke();
    g.fillStyle='#2b2b3f';
    g.direction='ltr';
    g.font='bold 36px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';
    g.fillText(t.face,x+TW/2,y+TH/2+3);
    if(!isFree(t)){g.fillStyle='rgba(20,30,25,.28)';g.beginPath();g.roundRect?g.roundRect(x,y,TW,TH,9):g.rect(x,y,TW,TH);g.fill()}
  };

  const draw=()=>{
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#14483a');bg.addColorStop(1,'#0c2b24');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    g.strokeStyle='rgba(255,255,255,.05)';g.lineWidth=1;
    for(let x=0;x<W;x+=32){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke()}
    for(let y=0;y<H;y+=32){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
    tiles.filter(t=>t.l===0).forEach(t=>drawTile(t,tiles.indexOf(t)));
    tiles.filter(t=>t.l===1).forEach(t=>drawTile(t,tiles.indexOf(t)));
    if(won||dead){
      g.fillStyle='rgba(6,26,20,.86)';g.fillRect(0,H/2-58,W,116);
      g.fillStyle=won?'#8dffb8':'#ffd86b';g.font='bold 34px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';
      g.fillText(won?'برافو! خلصت اللوحة':'مفيش حركة خلاص',W/2,H/2-16);
      g.fillStyle='#eaf3ff';g.font='bold 19px system-ui,sans-serif';
      g.fillText(won?('الوقت '+secs+' ثانية'):'دوس «اخلط» أو «من جديد»',W/2,H/2+26);
    }
  };

  const toXY=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*(W/r.width),y:(e.clientY-r.top)*(H/r.height)}};
  cv.addEventListener('pointerdown',e=>{
    e.preventDefault();
    const pt=toXY(e);
    // allow picking a lifted (selected) tile by its lifted rect
    let i=pick(pt);
    if(i<0&&sel>=0){const t=tiles[sel];if(pt.x>=t.x&&pt.x<=t.x+TW&&pt.y>=t.y-5&&pt.y<=t.y+TH-5)i=sel}
    tapTile(i);draw();
  });

  $('#mjsh',el).addEventListener('click',()=>{if(shuf>0&&left>0&&!won){shuf--;dead=false;reshuffle();upd();draw()}});
  const mjh=$('#mjhint',el);
  if(mjh)mjh.addEventListener('click',()=>{
    if(won||hints<=0)return;
    const fr=tiles.map((t,i)=>isFree(t)?i:-1).filter(i=>i>=0);
    let pr=null;
    for(let a=0;a<fr.length&&!pr;a++)for(let b=a+1;b<fr.length;b++){if(tiles[fr[a]].face===tiles[fr[b]].face){pr=[fr[a],fr[b]];break}}
    if(!pr){msg='مفيش زوج مكشوف — اخلط';upd();return}
    hints--;hintPair=pr;msg='الزوج اللي عليه إطار دهبي';upd();draw();
    later(1400,()=>{hintPair=null;draw()});
  });
  $('#mjrs',el).addEventListener('click',()=>{build()});

  every(500,()=>{if(paused||won)return;secs=Math.round((Date.now()-t0)/1000);upd()});

  window.__mjdbg=()=>({left,sel,secs,won,dead,shuf,hints,best,total:tiles.length,hintPair,card:!!$('#mjcardin',el),
    free:tiles.map((t,i)=>isFree(t)?i:-1).filter(i=>i>=0),
    pos:i=>({x:tiles[i].x+TW/2,y:tiles[i].y+TH/2}),
    faces:()=>tiles.map(t=>t.gone?null:t.face),
    endCard});
  window.__mjtap=i=>{tapTile(i);draw();upd()};
  window.__mjfaces=()=>tiles.map(t=>t.gone?null:t.face);
  window.__mjfindpair=()=>{
    const fr=tiles.map((t,i)=>isFree(t)?i:-1).filter(i=>i>=0);
    for(let a=0;a<fr.length;a++)for(let b=a+1;b<fr.length;b++)if(tiles[fr[a]].face===tiles[fr[b]].face)return [fr[a],fr[b]];
    return null;
  };
  window.__mjshuffle=()=>{if(shuf>0){shuf--;dead=false;reshuffle();draw();upd()}return shuf};
  window.__mjreset=()=>build();
  window.__mjpause=v=>{paused=!!v};

  build();
});
