/* ===== كمّل النمط ===== */
add('pattern','كمّل النمط','🔁','ألعاب ذكاء','لاقي الشكل الجاي في النمط المتكرر',el=>{
  const COL=['#e53935','#1e88e5','#43a047','#fdd835','#8e24aa','#fb8c00'];
  const POOL=[];for(let i=0;i<12;i++)POOL.push({s:i%6,c:(i*2+Math.floor(i/6))%6});
  const start=()=>{let score=0,lives=3,over=false,ans=0,seq=[],busy=false,reveal=-1,shakeUntil=0,flash=-1,flashUntil=0,flashCol='#4dff87',pend=0,rounds=0,hits=0,lastLine='';let best=store.get('ptbest',0);const best0=best,bbest=store.get('ptacc',0);
    el.innerHTML=`<div id="ptTop"></div><div class="panel row" id="ptHud" style="justify-content:space-around"><span>نقاط <b class="gold big" id="sc">0</b></span><span>أرواح <b class="big" id="lv">❤️❤️❤️</b></span><span>الأفضل <b class="gold big" id="pb">${best}</b></span></div><div class="panel" id="pt" style="text-align:center">كمّل النمط</div><canvas id="pc" width="640" height="430" style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:18px;box-shadow:0 10px 26px #00000066;touch-action:manipulation"></canvas>`;
    const cv=$('#pc'),g=cv.getContext('2d');
    const W=640,H=430;
    const T=()=>performance.now();
    const plPat=n=>n===0?'ولا نمط':n===1?'نمط واحد':n===2?'نمطين':(n<=10?n+' أنماط':n+' نمط');
    const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
    const symbol=(cx,cy,r,it,alpha)=>{
      const col=COL[it.c];
      g.save();g.globalAlpha=alpha===undefined?1:alpha;
      g.fillStyle=col;g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=Math.max(2,r*0.10);
      if(it.s===0){g.beginPath();g.arc(cx,cy,r,0,7);g.fill();g.stroke()}
      else if(it.s===1){rr(cx-r*0.86,cy-r*0.86,r*1.72,r*1.72,r*0.30);g.fill();g.stroke()}
      else if(it.s===2){g.beginPath();g.moveTo(cx,cy-r);g.lineTo(cx+r*0.92,cy+r*0.72);g.lineTo(cx-r*0.92,cy+r*0.72);g.closePath();g.fill();g.stroke()}
      else if(it.s===3){g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rad=i%2?r*0.46:r*1.06;const x=cx+Math.cos(a)*rad,y=cy+Math.sin(a)*rad;i?g.lineTo(x,y):g.moveTo(x,y)}g.closePath();g.fill();g.stroke()}
      else if(it.s===4){g.beginPath();g.moveTo(cx,cy-r);g.lineTo(cx+r*0.78,cy);g.lineTo(cx,cy+r);g.lineTo(cx-r*0.78,cy);g.closePath();g.fill();g.stroke()}
      else{g.beginPath();const s=r*0.98;g.moveTo(cx,cy+s*0.85);g.bezierCurveTo(cx-s*1.4,cy-s*0.15,cx-s*0.45,cy-s*1.15,cx,cy-s*0.45);g.bezierCurveTo(cx+s*0.45,cy-s*1.15,cx+s*1.4,cy-s*0.15,cx,cy+s*0.85);g.closePath();g.fill();g.stroke()}
      g.globalAlpha=(alpha===undefined?1:alpha)*0.55;g.fillStyle='rgba(255,255,255,.85)';
      g.beginPath();g.ellipse(cx-r*0.30,cy-r*0.34,r*0.22,r*0.15,-0.6,0,7);g.fill();
      g.restore();
    };
    const tile=(x,y,w,h,it,opts)=>{
      opts=opts||{};
      g.save();
      if(opts.glow){g.shadowColor=opts.glow;g.shadowBlur=26}
      const bg=g.createLinearGradient(x,y,x+w,y+h);
      bg.addColorStop(0,'#1d2a4e');bg.addColorStop(1,'#0b1222');
      g.fillStyle=bg;rr(x,y,w,h,h*0.18);g.fill();g.shadowBlur=0;
      g.strokeStyle=opts.ring||'rgba(255,255,255,.10)';g.lineWidth=opts.ring?5:2.5;rr(x,y,w,h,h*0.18);g.stroke();
      if(opts.dashed){
        g.setLineDash([12,10]);g.strokeStyle='rgba(212,167,44,.75)';g.lineWidth=4;rr(x+2,y+2,w-4,h-4,h*0.18);g.stroke();g.setLineDash([]);
        g.fillStyle='#f0d489';g.font='bold '+Math.round(h*0.52)+'px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';
        g.fillText('?',x+w/2,y+h/2+h*0.02);
      }else if(it){
        symbol(x+w/2,y+h/2,Math.min(w,h)*0.34,it,1);
      }
      g.restore();
    };
    let seqRects=[],ansRects=[],ansOpts=[];
    const paint=()=>{
      const t=T(),sh=t<shakeUntil?(Math.random()-.5)*10:0;
      g.setTransform(1,0,0,1,0,0);
      g.clearRect(0,0,W,H);
      const bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#152244');bg.addColorStop(1,'#070c18');
      g.fillStyle=bg;rr(0,0,W,H,26);g.fill();
      g.save();g.translate(sh,0);
      const n=seq.length+1,cols=n<=5?n:6,rows=Math.ceil(n/cols);
      const ts=n<=5?104:90,gap=12,y0=24;
      const rowX=r=>{const cnt=Math.min(cols,n-r*cols);const tw=cnt*ts+(cnt-1)*gap;return (W-tw)/2};
      const cellX=(i)=>{const r=Math.floor(i/cols),c=i%cols;return rowX(r)+c*(ts+gap)};
      seqRects=[];
      for(let i=0;i<seq.length;i++){
        const x=cellX(i),y=y0+Math.floor(i/cols)*(ts+gap);
        seqRects.push({x:x,y:y,w:ts,h:ts,i:i});
        tile(x,y,ts,ts,POOL[seq[i]],{});
      }
      const li=seq.length;
      const qx=cellX(li),qy=y0+Math.floor(li/cols)*(ts+gap);
      if(reveal>=0)tile(qx,qy,ts,ts,POOL[reveal],{ring:'#2ecc71',glow:'#2ecc71'});
      else tile(qx,qy,ts,ts,null,{dashed:true});
      const ay=y0+rows*(ts+gap)+24;
      const ats=118,agap=16,aw=4*ats+3*agap,ax=(W-aw)/2;
      ansRects=[];
      ansOpts.forEach((idx,k)=>{
        const x=ax+k*(ats+agap);
        ansRects.push({x:x,y:ay,w:ats,h:ats,i:k,val:idx});
        let ring=null,glow=null;
        if(reveal>=0&&idx===ans){ring='#2ecc71';glow='#2ecc71'}
        if(flash===k&&t<flashUntil){ring=flashCol;glow=flashCol}
        tile(x,ay,ats,ats,POOL[idx],{ring:ring,glow:glow});
      });
      g.restore();
    };
    const sh=a=>a.sort(()=>Math.random()-.5);
    const next=()=>{pend=0;busy=false;reveal=-1;flash=-1;
      const lv=Math.min(6,Math.floor(score/3)),pool=sh([0,1,2,3,4,5,6,7,8,9,10,11]);
      const a=pool[0],b=pool[1],cc=pool[2];
      if(lv===0)seq=[a,b,a,b,a,b,a];
      else if(lv===1)seq=[a,a,b,a,a,b,a,a];
      else if(lv===2)seq=[a,b,cc,a,b,cc,a,b];
      else if(lv===3)seq=[a,a,b,b,cc,cc,a,a,b];
      else if(lv===4)seq=[a,b,b,cc,a,b,b,cc,a,b];
      else if(lv===5)seq=[a,b,cc,cc,a,b,cc,cc,a,b];
      else seq=[a,b,a,cc,a,b,a,cc,a];
      ans=({0:b,1:b,2:cc,3:b,4:b,5:cc,6:b})[lv];
      ansOpts=sh([ans,...sh(pool.filter(x=>x!==ans)).slice(0,3)]);
      paint();
      const m=$('#pt');if(m)m.textContent='إيه الشكل الجاي؟';
    };
    const showCard=()=>{
      if($('#ptCard'))return;
      const acc=rounds?Math.round(hits*100/rounds):0;
      const isRec=score>best0&&score>0;
      const bestNow=Math.max(best0,score);
      const title=isRec?'رقم قياسي جديد!':'خلصت الجولة';
      const hu=$('#ptHud');if(hu)hu.style.display='none';
      cv.style.display='none';
      const q=$('#pt');if(q)q.style.display='none';
      lastLine='كمّل النمط · '+title+' · كمّلت '+plPat(score)+' · أحسن نتيجة عندك: '+plPat(bestNow);
      const top=$('#ptTop');
      if(top)top.innerHTML='<div class="panel" id="ptCard" style="text-align:center;padding:14px 12px;margin-bottom:8px">'+
        '<div class="big '+(isRec?'good':'gold')+'" id="ptT" style="font-size:18px">'+title+'</div>'+
        '<div class="big gold" id="ptS" style="font-size:28px;line-height:1.35;margin-top:4px">كمّلت '+plPat(score)+'</div>'+
        '<div class="muted" id="ptB" style="font-size:13px;margin-top:4px">أحسن نتيجة عندك: '+plPat(bestNow)+'</div>'+
        '<div class="muted" id="ptD" style="font-size:13px;margin-top:2px">دقة الجولة: '+acc+'٪</div>'+
        (bbest>0?'<div class="muted" id="ptA2" style="font-size:13px;margin-top:2px">أحسن دقة عندك: '+Math.max(bbest,acc)+'٪</div>':'')+
        '<div style="display:flex;gap:8px;margin-top:10px">'+
        '<button class="btn" id="ptA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>'+
        '<button class="btn alt" id="ptSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button>'+
        '</div></div>';
      const ag=$('#ptA');if(ag)ag.onclick=start;
      const sb=$('#ptSh');if(sb)sb.onclick=()=>shareResult('pattern',lastLine);
    };
    const pick=idx=>{
      if(over||busy)return;
      const k=ansOpts.indexOf(idx);
      rounds++;
      if(idx===ans){
        hits++;score++;const s=$('#sc');if(s)s.textContent=score;if(score>best){best=score;const pb=$('#pb');if(pb)pb.textContent=String(best)}beep(700,.05);
        reveal=ans;flash=k;flashCol='#4dff87';flashUntil=T()+520;busy=true;paint();
        const m=$('#pt');if(m)m.textContent='صح! 👏';
        pend=1;later(650,()=>{if(pend){pend=0;if(!over)next()}});
      }else{
        lives--;const l=$('#lv');if(l)l.textContent='❤️'.repeat(Math.max(0,lives));beep(150,.15);
        reveal=ans;flash=k;flashCol='#ff4d4d';flashUntil=T()+520;shakeUntil=T()+380;busy=true;paint();
        const m=$('#pt');if(m)m.textContent='غلط — النمط بيكمّل بالشكل اللي في المربع الأخضر';
        if(lives<=0){over=true;
          if(score>best0){best=score;store.set('ptbest',best)}
          const acc=rounds?Math.round(hits*100/rounds):0;
          if(acc>bbest)store.set('ptacc',acc);
          showCard();busy=false;return}
        pend=1;later(700,()=>{if(pend){pend=0;if(!over)next()}});
      }
    };
    cv.addEventListener('click',e=>{
      if(over)return;
      const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
      for(const rc of ansRects){if(x>=rc.x&&x<=rc.x+rc.w&&y>=rc.y&&y<=rc.y+rc.h){pick(rc.val);return}}
    });
    every(40,()=>{if(T()<flashUntil||T()<shakeUntil)paint()});
    window.__ptx={st:()=>({score,lives,over,busy,ans,seq:seq.slice(),ansOpts:ansOpts.slice(),reveal,flash,flashCol,rounds,hits,best,card:!!$('#ptCard'),share:!!$('#ptSh'),msg:(function(){const m=$('#pt');return m?m.textContent:''})()}),
      pick,next:()=>{pend=0;next()},adv:()=>{if(pend){pend=0;if(!over)next()}},hold:()=>{pend=0},reset:start,
      msg:()=>{const m=$('#pt');return m?m.textContent:''},
      card:()=>!!$('#ptCard'),
      cardText:()=>{const c=$('#ptCard');return c?c.innerText:''},
      cardFirst:()=>{const c=$('#ptTop');return !!(c&&c.firstElementChild&&c.firstElementChild.id==='ptCard')},
      line:()=>lastLine,
      best:()=>best,best0:()=>best0,
      finishNow:(n)=>{if(typeof n==='number')score=n;if(score>best)best=score;if(score>best0)store.set('ptbest',best);const a2=rounds?Math.round(hits*100/rounds):0;if(a2>bbest)store.set('ptacc',a2);if(!over){over=true;showCard()}return true}};
    window.__pt=()=>({pick,ans:()=>ans,score:()=>score,over:()=>over,busy:()=>busy,seq:()=>seq.slice(),ansOpts:()=>ansOpts.slice(),ansRects:()=>ansRects.map(r=>({x:r.x,y:r.y,w:r.w,h:r.h,val:r.val})),canvas:()=>cv.width});
    next();
  };
  start();
});
