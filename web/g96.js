/* ===== الطريق المخفي ===== */
add('hidepath','الطريق المخفي','🗺️','ألعاب ذكاء','احفظ الطريق الآمن وامشي عليه من الذاكرة، وأعمق مرحلة وأفضل نقطة ليك',el=>{
  const start=()=>{
    let lvl=1,lives=3,score=0;
    let best=store.get('hpbest',0)||0,prevBest=best;
    let deep=store.get('hpdeep',0)||0,prevDeep=deep;
    let rec=false,recDeep=false;
    const W=330,H=330,K=2,M=18;
    let cv=null,ctx=null;
    let N=4,path=[],step=0,phase='show',dead=false,reveal=0,flashT=0,flashCell=null,shake=0,frozen=false;
    const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
    const CS=()=>(W-2*M)/N;
    const onPath=(r,c)=>{for(let i=0;i<path.length;i++)if(path[i][0]===r&&path[i][1]===c)return i;return -1};
    const paint=()=>{
      if(!ctx)return;
      const cs=CS();
      ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W*K,H*K);ctx.setTransform(K,0,0,K,0,0);
      ctx.save();
      if(shake>0.3)ctx.translate((Math.random()-0.5)*shake,(Math.random()-0.5)*shake);
      const bg=ctx.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#141a28');bg.addColorStop(1,'#0a0e17');
      rr(ctx,0,0,W,H,16);ctx.fillStyle=bg;ctx.fill();
      for(let r=0;r<N;r++)for(let c=0;c<N;c++){
        const x=M+c*cs,y=M+r*cs,p=cs*0.08,bx=x+p,by=y+p,bw=cs-2*p,bh=cs-2*p;
        const idx=onPath(r,c);
        const lit=(phase==='show'&&idx>=0&&idx<reveal);
        const walked=(phase!=='show')&&idx>=0&&(phase==='done'||idx<step);
        rr(ctx,bx+1.5,by+2.5,bw,bh,7);ctx.fillStyle='rgba(0,0,0,.35)';ctx.fill();
        const g2=ctx.createLinearGradient(bx,by,bx,by+bh);
        if(lit){g2.addColorStop(0,'#ffd76a');g2.addColorStop(1,'#e0a01c')}
        else if(walked){g2.addColorStop(0,'#63e39a');g2.addColorStop(1,'#1e8f52')}
        else{g2.addColorStop(0,'#2a3242');g2.addColorStop(1,'#1a2130')}
        rr(ctx,bx,by,bw,bh,7);ctx.fillStyle=g2;ctx.fill();
        ctx.lineWidth=1.4;ctx.strokeStyle=(lit||walked)?'rgba(255,255,255,.55)':'rgba(255,255,255,.13)';ctx.stroke();
        if(lit){
          ctx.save();ctx.shadowColor='#ffcf4d';ctx.shadowBlur=10;ctx.strokeStyle='rgba(255,240,190,.7)';ctx.lineWidth=1.6;ctx.stroke();ctx.restore();
          ctx.direction='ltr';ctx.textAlign='center';ctx.textBaseline='middle';
          ctx.font='bold '+Math.round(cs*0.34)+'px system-ui,-apple-system,sans-serif';
          ctx.fillStyle='#3a2600';ctx.fillText(String(idx+1),bx+bw/2,by+bh/2);
          ctx.textBaseline='alphabetic';
        }else if(walked){
          ctx.beginPath();ctx.arc(bx+bw/2,by+bh/2,cs*0.10,0,7);ctx.fillStyle='rgba(255,255,255,.85)';ctx.fill();
        }
        if(flashT>0&&flashCell&&flashCell[0]===r&&flashCell[1]===c){
          rr(ctx,bx,by,bw,bh,7);ctx.fillStyle='rgba(255,60,60,'+(0.15+0.5*flashT/6)+')';ctx.fill();
        }
      }
      if(phase==='done'){
        rr(ctx,M-6,M-6,W-2*M+12,H-2*M+12,12);ctx.lineWidth=3;ctx.strokeStyle='#3ddc84';ctx.stroke();
      }
      ctx.restore();
    };
    const recLine=()=>rec?'أفضل نقطة جديدة':(prevBest>0?'أفضل نقطة قبل كده: '+prevBest:'لسه مفيش نقطة مسجلة');
    const shareLine=()=>'الطريق المخفي: وصلت للمرحلة '+lvl+' بـ '+score+' نقطة · أعمق مرحلة '+deep;
    const hideCard=()=>{const c=$('#hpEnd',el);if(c){c.style.display='none';c.innerHTML=''}};
    const card=()=>{
      const c=$('#hpEnd',el);
      if(!c)return;
      rec=false;
      if(score>prevBest){rec=true;best=score;try{store.set('hpbest',score)}catch(e){}}
      else if(score>best)best=score;
      recDeep=deep>prevDeep;
      c.innerHTML='<div class="panel" style="padding:14px;text-align:center;margin-bottom:10px">'+
        '<div class="big bad">خلصت قلوبك</div>'+
        '<div class="big gold" style="margin-top:2px">'+score+' نقطة</div>'+
        '<div class="muted" style="margin-top:4px">وصلت للمرحلة '+lvl+'</div>'+
        '<div class="muted" style="margin-top:2px">أعمق مرحلة ليك: <b class="gold">'+deep+'</b>'+(recDeep?' · رقم جديد':'')+'</div>'+
        '<div style="margin-top:4px;font-size:13px">'+recLine()+'</div>'+
        '<div class="row" style="gap:8px;margin-top:10px">'+
          '<button class="btn" id="hpAg" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'+
          '<button class="btn alt" id="hpSh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button>'+
        '</div></div>';
      c.style.display='';
      const b1=$('#hpAg',el);if(b1)b1.onclick=()=>newRun();
      const b2=$('#hpSh',el);if(b2)b2.onclick=()=>shareResult('hidepath',shareLine());
      try{window.scrollTo(0,0)}catch(x){}
    };
    const hud=()=>{
      const l=$('#hpl',el);if(l)l.textContent=lvl;
      const s2=$('#hps',el);if(s2)s2.textContent=score;
      const hh=$('#hph',el);if(hh)hh.innerHTML='<span style="color:#ff5252">●</span> '.repeat(Math.max(0,lives)).trim()||'<span class="muted">0</span>';
      const m=$('#hpm',el);
      if(m)m.textContent=phase==='show'?'احفظ الطريق من تحت لفوق...':phase==='play'?'ابدأ من المربع الأول تحت وامشي (فوق أو يمين أو شمال)':phase==='done'?'عدّيت المرحلة '+(lvl-1)+' · أعمق مرحلة ليك: '+deep:'';
    };
    const wrong=()=>{
      lives--;beep(150,.2);
      flashT=6;shake=6;
      let f=0;
      const tick=()=>{f++;flashT=Math.max(0,6-f);shake*=0.8;paint();
        if(f<7)later(16,tick);
        else{flashT=0;flashCell=null;shake=0;
          if(lives<=0){dead=true;phase='dead';paint();hud();card()}
          else{step=0;reveal=0;phase='show';paint();hud();startShow()}}
      };
      later(16,tick);
    };
    const startShow=()=>{
      let i=0;
      const tick=()=>{
        if(phase!=='show'||frozen)return;
        i++;reveal=i;paint();
        if(i<path.length)later(85,tick);
        else later(650,()=>{if(phase!=='show')return;phase='play';paint();hud()});
      };
      later(150,tick);
    };
    const tap=(r,c)=>{
      if(phase!=='play'||dead||frozen)return;
      const nx=path[step];
      if(!nx)return;
      if(r===nx[0]&&c===nx[1]){
        step++;beep(500+step*40,.04);
        if(step>=path.length){phase='done';score+=path.length*10;lvl++;if(lvl>deep){deep=lvl;try{store.set('hpdeep',deep)}catch(e){}}paint();hud();beep(900,.25);later(900,round);return}
        paint();
      }else{flashCell=[r,c];wrong()}
    };
    const round=()=>{
      N=Math.min(8,4+Math.floor((lvl-1)/2));
      const len=Math.min(N*N-2,5+lvl);
      const mk=()=>{for(let t=0;t<500;t++){let r=N-1,c=Math.floor(Math.random()*N),p=[[r,c]],seen=new Set([r+','+c]);while(p.length<len&&r>0){const opts=[[r-1,c],[r,c-1],[r,c+1]].filter(([a,b])=>b>=0&&b<N&&!seen.has(a+','+b));if(!opts.length)break;const[a,b]=opts[Math.floor(Math.random()*opts.length)];p.push([a,b]);seen.add(a+','+b);r=a;c=b}
          if(r===0&&p.length>=N)return p}
        return Array.from({length:N},(_,i)=>[N-1-i,0])};
      path=mk();step=0;reveal=0;phase='show';dead=false;flashT=0;flashCell=null;shake=0;
      if(lvl>deep){deep=lvl;try{store.set('hpdeep',deep)}catch(e){}}
      hud();paint();startShow();
    };
    const newRun=()=>{
      lvl=1;lives=3;score=0;dead=false;
      prevBest=store.get('hpbest',0)||0;best=prevBest;
      prevDeep=store.get('hpdeep',0)||0;deep=prevDeep;
      hideCard();round();
    };
    el.innerHTML='<div id="hpEnd" style="display:none"></div>'+
      '<div class="panel row" style="justify-content:space-around"><span>مرحلة <b class="gold big" id="hpl">1</b></span><span id="hph"></span><span>نقاط <b class="gold big" id="hps">0</b></span></div>'+
      '<canvas id="hpc" width="660" height="660" style="width:100%;max-width:340px;display:block;margin:6px auto;border-radius:16px"></canvas>'+
      '<p class="muted" style="text-align:center" id="hpm"></p>';
    cv=$('#hpc',el);ctx=cv?cv.getContext('2d'):null;
    if(cv)cv.addEventListener('click',ev=>{
      const b=cv.getBoundingClientRect(),cs=CS();
      const x=(ev.clientX-b.left)/b.width*W,y=(ev.clientY-b.top)/b.height*H;
      const c=Math.floor((x-M)/cs),r=Math.floor((y-M)/cs);
      if(c<0||c>=N||r<0||r>=N)return;
      tap(r,c);
    });
    window.__hp2=()=>({path:path,N:()=>N,click:(r,c)=>tap(r,c),lvl:()=>lvl,lives:()=>lives,phase:()=>phase,step:()=>step,score:()=>score,dead:()=>dead,
      best:()=>best,prevBest:()=>prevBest,deep:()=>deep,prevDeep:()=>prevDeep,rec:()=>rec,recDeep:()=>recDeep,
      hud:()=>{const m=$('#hpm',el);return m?m.textContent:''},
      card:()=>{const c=$('#hpEnd',el);return !!c&&c.style.display!=='none'},
      cardText:()=>{const c=$('#hpEnd',el);return c?c.textContent:''},
      cardFirst:()=>!!el.firstElementChild&&el.firstElementChild.id==='hpEnd',
      hasShare:()=>!!$('#hpSh',el),
      share:()=>{const b=$('#hpSh',el);if(b){b.click();return true}return false},
      shareLine,recLine,
      restart:()=>{newRun()},
      go:()=>{if(phase==='show'){reveal=path.length;phase='play';paint();hud()}return phase},
      showAll:()=>{phase='show';reveal=path.length;paint();hud()},
      nextCell:()=>path[step]||null,
      offPath:()=>{for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(onPath(r,c)<0)return [r,c];return null},
      cellPos:(r,c)=>{if(!cv)return null;const b=cv.getBoundingClientRect(),cs=CS();
        return {x:b.left+(M+(c+0.5)*cs)/W*b.width,y:b.top+(M+(r+0.5)*cs)/H*b.height}},
      canvas:()=>cv,freeze:v=>{frozen=v}});
    round();
  };
  start();
});
