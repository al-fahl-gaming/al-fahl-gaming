/* ===== طاحونة (Nine Men's Morris) ===== */
add('morris','طاحونة','⚙️','ألعاب ذكاء','كوّن طاحونة (٣ في خط) وشيل قطع الخصم',el=>{
  const ok=alive();
  const S=300,PT=[];[130,90,50].forEach(s=>[[-1,-1],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0]].forEach(([a,b])=>PT.push([150+a*s,150+b*s])));
  const ML=[];for(let r=0;r<3;r++)for(let k=0;k<8;k+=2)ML.push([r*8+k,r*8+k+1,r*8+(k+2)%8]);for(const k of[1,3,5,7])ML.push([k,8+k,16+k]);
  const ADJ=PT.map(()=>[]);const link=(a,b)=>{ADJ[a].push(b);ADJ[b].push(a)};for(let r=0;r<3;r++)for(let k=0;k<8;k++)link(r*8+k,r*8+(k+1)%8);for(const k of[1,3,5,7]){link(k,8+k);link(8+k,16+k)}
  const plG=n=>n===0?'ولا جولة':n===1?'جولة واحدة':n===2?'جولتين':(n<=10?n+' جولات':n+' جولة');
  const inMill=(b,i,p)=>ML.some(m=>m.includes(i)&&m.every(x=>b[x]===p));
  const millAt=(b,i,p)=>ML.find(m=>m.includes(i)&&m.every(x=>b[x]===p))||null;
  let lvl=store.get('mrlvl','hard');
  const start=()=>{
    let b=Array(24).fill(0),left=[9,9],turn=1,sel=-1,rem=false,over='',msg='دورك: حط قطعة',busy=false,last=-1,flash=null;
    let wins=store.get('mrwin',0)||0,losses=store.get('mrloss',0)||0,cardShown=false,cardInfo=null;
    el.innerHTML=`<div id="mcard"></div>
      <div class="row" style="gap:6px"><button class="tab ${lvl==='easy'?'on':''}" id="lz">سهل</button><button class="tab ${lvl==='hard'?'on':''}" id="lh">صعب</button></div>
      <div class="panel" style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;gap:8px">
        <span style="font-size:13px">عندك <b class="gold" id="p1">9</b></span>
        <span style="font-size:13px" id="mm2">دورك</span>
        <span style="font-size:13px">البوت <b class="gold" id="p2">9</b></span>
      </div>
      <div class="row" style="justify-content:center"><canvas id="cv" width="${S}" height="${S}" style="border-radius:16px;max-width:100%;box-shadow:0 10px 26px #00000066;touch-action:manipulation"></canvas></div>
      <div class="muted" id="mm" style="text-align:center;font-size:13px;margin-top:6px;min-height:18px">دورك: حط قطعة</div>`;
    const cv=$('#cv'),g=cv.getContext('2d');
    const bgb=document.createElement('canvas');bgb.width=S;bgb.height=S;
    (()=>{const c=bgb.getContext('2d');
      const wg=c.createLinearGradient(0,0,S,S);wg.addColorStop(0,'#7c5230');wg.addColorStop(.5,'#5d3a1d');wg.addColorStop(1,'#7c5230');
      c.fillStyle=wg;c.fillRect(0,0,S,S);
      c.strokeStyle='rgba(255,225,180,.06)';c.lineWidth=2;
      for(let i=0;i<26;i++){const y=i*12+4;c.beginPath();c.moveTo(0,y);c.bezierCurveTo(S*.3,y+4,S*.7,y-4,S,y+2);c.stroke()}
      const vg=c.createRadialGradient(S/2,S/2,S*.18,S/2,S/2,S*.74);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.3)');
      c.fillStyle=vg;c.fillRect(0,0,S,S);
      [130,90,50].forEach(s=>{const x0=150-s,y0=150-s;
        c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=7;c.strokeRect(x0+1.5,y0+1.5,2*s,2*s);
        c.strokeStyle='#e8cfa2';c.lineWidth=3.6;c.strokeRect(x0,y0,2*s,2*s);
        c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=1.3;c.strokeRect(x0-2.2,y0-2.2,2*s+4.4,2*s+4.4)});
      c.strokeStyle='#e8cfa2';c.lineWidth=3.6;
      for(const k of[1,3,5,7]){const a=PT[k],d=PT[16+k];c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(d[0],d[1]);c.stroke()}
      c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1.4;
      for(const k of[1,3,5,7]){const a=PT[k],d=PT[16+k];c.beginPath();c.moveTo(a[0]+2,a[1]);c.lineTo(d[0]+2,d[1]);c.stroke()}
    })();
    const cnt=p=>b.filter(x=>x===p).length+left[p-1];
    const disc=(x,y,p,sel,mark)=>{
      g.save();g.translate(x,y);
      g.fillStyle='rgba(0,0,0,.38)';g.beginPath();g.ellipse(1.5,3.5,13,12,0,0,7);g.fill();
      const gr=g.createRadialGradient(-4,-5,2,0,0,14);
      if(p===1){gr.addColorStop(0,'#fffdf2');gr.addColorStop(.62,'#f0dfb6');gr.addColorStop(1,'#c19f60')}
      else{gr.addColorStop(0,'#ff9a8a');gr.addColorStop(.62,'#e53935');gr.addColorStop(1,'#871714')}
      g.fillStyle=gr;g.beginPath();g.arc(0,0,13,0,7);g.fill();
      g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=1.2;g.stroke();
      g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.arc(-4,-4.5,3.4,0,7);g.fill();
      if(sel){g.strokeStyle='#ffd54a';g.lineWidth=3.4;g.beginPath();g.arc(0,0,16,0,7);g.stroke()}
      if(mark){g.strokeStyle='rgba(255,213,74,.9)';g.lineWidth=2;g.beginPath();g.arc(0,0,10.5,0,7);g.stroke()}
      g.restore();
    };
    const draw=()=>{
      g.drawImage(bgb,0,0);
      const tg=turn===1&&!rem&&!over&&sel>=0?ADJ[sel].filter(x=>!b[x]):[];
      if(flash){g.save();g.strokeStyle='rgba(255,213,74,.95)';g.lineWidth=6;g.lineCap='round';
        g.shadowColor='#ffd54a';g.shadowBlur=16;g.beginPath();
        flash.forEach((i,j)=>{const p=PT[i];j?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.closePath();g.stroke();g.restore()}
      PT.forEach(([x,y],i)=>{
        if(!b[i]){g.fillStyle='rgba(20,10,4,.35)';g.beginPath();g.arc(x,y,5.5,0,7);g.fill();
          g.fillStyle='rgba(255,235,200,.5)';g.beginPath();g.arc(x,y-0.6,3.4,0,7);g.fill()}
        else disc(x,y,b[i],sel===i,last===i);
        if(rem&&b[i]===2&&canRem(i)){g.strokeStyle='#69f0ae';g.lineWidth=3;g.beginPath();g.arc(x,y,17,0,7);g.stroke()}
        if(tg.includes(i)){g.strokeStyle='rgba(105,240,174,.85)';g.lineWidth=3;g.beginPath();g.arc(x,y,11,0,7);g.stroke()}
      });
      const e1=$('#p1'),e2=$('#p2'),e3=$('#mm2'),e4=$('#mm');
      if(e1)e1.textContent=cnt(1);if(e2)e2.textContent=cnt(2);
      if(e3)e3.innerHTML=over?'<span style="color:#ffd54a">●</span> خلصت':(turn===1?'<span style="color:#69f0ae">●</span> دورك':'<span style="color:#ff8a80">●</span> البوت');
      if(e4)e4.textContent=over||msg;
    };
    const canRem=i=>{const o=3-turn;if(b[i]!==o)return false;if(!inMill(b,i,o))return true;return b.every((v,j)=>v!==o||inMill(b,j,o))};
    const canMove=p=>b.some((v,i)=>v===p&&ADJ[i].some(x=>!b[x]));
    const check=()=>{const o=3-turn;if(left[o-1]===0&&cnt(o)<3){over=turn===1?'كسبت':'البوت كسب';return true}if(left[o-1]===0&&!canMove(o)){over=turn===1?'كسبت':'اتحاصرت';return true}return false};
    const showCard=()=>{
      const c=$('#mcard');if(!c||cardShown)return;
      cardShown=true;
      const won=over==='كسبت';
      if(won){wins++;try{store.set('mrwin',wins)}catch(e){}}
      else{losses++;try{store.set('mrloss',losses)}catch(e){}}
      const l=over==='اتحاصرت'?'البوت حاصر قطعك':'قطعك '+cnt(1)+' والبوت '+cnt(2);
      const r='كسبت '+plG(wins)+' وخسرت '+plG(losses);
      cardInfo={t:won?'كسبت!':'البوت كسب',l:l,r:r,s:(won?'كسبت':'خسرت')+' · '+l+' · '+r};
      c.innerHTML='<div class="panel" id="mcardin" style="text-align:center;padding:12px 10px;margin:0 0 8px">'+
        '<div class="gold" style="font-size:17px;font-weight:800">'+cardInfo.t+'</div>'+
        '<div style="font-size:14px;margin-top:4px">'+l+'</div>'+
        '<div style="font-size:12.5px;color:#bda9ff;margin-top:2px">'+r+'</div>'+
        '<div style="display:flex;gap:8px;margin-top:9px">'+
        '<button class="btn" id="moNw" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">العب تاني</button>'+
        '<button class="btn alt" id="moSh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:10px">شارك نتيجتك</button>'+
        '</div>';
      const btn=$('#moNw');if(btn)listen(btn,'click',start);
      const sh=$('#moSh');if(sh)listen(sh,'click',()=>shareResult('morris','طاحونة · '+cardInfo.s));
    };
    const endMove=to=>{
      last=to;flash=null;
      const ml=millAt(b,to,turn);
      if(ml){flash=ml.slice();beep(800,.1);
        if(turn===1){rem=true;msg='طاحونة! اختار قطعة حمرا تشيلها';draw();return}
        const c=b.map((v,i)=>i).filter(i=>canRem(i));
        if(c.length){const thr=i=>ML.filter(m=>m.includes(i)&&m.filter(x=>b[x]===1).length===2&&m.some(x=>!b[x])).length;
          const k=lvl==='hard'?c.sort((x,y)=>thr(y)-thr(x)+Math.random()*.1)[0]:c[Math.floor(Math.random()*c.length)];b[k]=0}}
      fin();
    };
    const fin=()=>{
      if(check()){draw();showCard();return}
      turn=3-turn;
      if(turn===1){msg=left[0]?'دورك: حط قطعة':'دورك: حرّك قطعة';busy=false;draw()}
      else{msg='دور البوت…';busy=true;draw();later(700,bot)}
    };
    const bot=()=>{if(!ok()||over)return;const p=2;let mv=null;
      if(left[1]>0){const e=b.map((v,i)=>i).filter(i=>!b[i]);const pick=(pl)=>e.find(i=>{b[i]=pl;const r=inMill(b,i,pl);b[i]=0;return r});let i=pick(2);if(i===undefined&&lvl==='hard')i=pick(1);if(i===undefined)i=e.sort((x,y)=>ADJ[y].length-ADJ[x].length+Math.random()-.5)[0];b[i]=2;left[1]--;endMove(i);return}
      const ms=[];b.forEach((v,i)=>{if(v===2)ADJ[i].forEach(j=>{if(!b[j])ms.push([i,j])})});if(!ms.length){fin();return}
      const sc=m=>{b[m[0]]=0;b[m[1]]=2;let s=Math.random();if(inMill(b,m[1],2))s+=10;b[m[1]]=0;b[m[0]]=2;if(inMill(b,m[0],2))s-=.5;ADJ[m[1]].forEach(x=>{if(b[x]===1)s+=.2});if(lvl==='hard'&&ML.some(l=>l.includes(m[1])&&l.filter(x=>b[x]===1).length===2))s+=3;return s};
      mv=ms.sort((x,y)=>sc(y)-sc(x))[0];b[mv[0]]=0;b[mv[1]]=2;endMove(mv[1])};
    const click=i=>{if(over||busy||turn!==1)return;
      if(rem){if(!canRem(i))return;b[i]=0;rem=false;beep(300,.1);draw();fin();return}
      if(left[0]>0){if(b[i])return;b[i]=1;left[0]--;beep(500,.04);endMove(i);return}
      if(b[i]===1){sel=i;draw();return}
      if(sel>=0&&!b[i]&&ADJ[sel].includes(i)){b[sel]=0;b[i]=1;sel=-1;beep(500,.04);endMove(i)}};
    listen(cv,'click',e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*S/r.width,y=(e.clientY-r.top)*S/r.height;let best=-1,bd=22;PT.forEach(([px,py],i)=>{const d=Math.hypot(px-x,py-y);if(d<bd){bd=d;best=i}});if(best>=0)click(best)});
    listen($('#lz'),'click',()=>{lvl='easy';store.set('mrlvl',lvl);start()});listen($('#lh'),'click',()=>{lvl='hard';store.set('mrlvl',lvl);start()});
    window.__mo=()=>({card:()=>cardShown?((document.getElementById('mcardin')||{}).textContent||''):'',b:()=>b,left:()=>left,turn:()=>turn,rem:()=>rem,over:()=>over,busy:()=>busy,click,sel:()=>sel,ADJ,canRem,
      last:()=>last,flash:()=>flash,cnt,points:PT,draw:()=>draw()});
    draw();
  };
  start();
});
