/* ===== لعبة الكراسي الموسيقية ===== */
add('chairs','الكراسي الموسيقية','🪑','ألعاب سرعة','الموسيقى شغالة والكراسي مستنية — أول ما الموسيقى تقف دوس على الكرسي اللي بينوّر قبل ما الوقت يخلص',el=>{
  const W=640,H=420,CX=320,CY=242,R=118;
  const CHAIRS=6;
  let best=store.get('chbest',0)||0;
  let best0=best,winMax=0,frozen=false;
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  let phase='music',t=1500,win=0,lit=-1,round=0,over=false,msg='',pause=0,bars=0;
  const chairs=[];
  for(let i=0;i<CHAIRS;i++){
    const a=-Math.PI/2+i/CHAIRS*Math.PI*2;
    chairs.push({x:CX+Math.cos(a)*R,y:CY+Math.sin(a)*R,a});
  }

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span style="white-space:nowrap">جولات <b class="gold" id="mcr" style="font-size:18px">${ar(0)}</b></span>
    <span style="white-space:nowrap">الوقت <b class="gold" id="mcw" style="font-size:18px">-</b></span>
    <span style="white-space:nowrap">أحسن <b id="mcb" style="font-size:18px">${ar(0)}</b></span></div>
  <div class="row"><canvas id="mcc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#191024;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div style="max-width:400px;margin:6px auto 0;height:8px;border-radius:5px;background:#241a3d;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);overflow:hidden"><div id="mcbf" style="height:100%;width:0%;border-radius:5px;background:#8fe6b0"></div></div>
  <div class="row" style="max-width:400px;margin:8px auto 0"><button class="btn alt" id="mcrs" style="width:100%;font-size:18px;padding:13px">🔄 من جديد</button></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="mch">${msg}</div>`;
  const cv=$('#mcc',el),g=cv.getContext('2d');

  const upd=()=>{
    const a=$('#mcr',el);if(a)a.textContent=ar(round);
    const b=$('#mcw',el);
    if(b){
      if(phase==='sit'){
        const v=Math.max(0,win),w2=Math.floor(v/1000),f2=Math.floor((v%1000)/100);
        b.textContent=ar(w2)+'٫'+ar(f2);
      }else b.textContent='-';
    }
    const c=$('#mcb',el);if(c)c.textContent=ar(best);
    const d=$('#mch',el);if(d)d.textContent=msg;
    const f=$('#mcbf',el);
    if(f){
      const pc=(phase==='sit'&&winMax>0)?Math.max(0,Math.min(100,win/winMax*100)):0;
      f.style.width=pc+'%';
      f.style.background=pc>50?'#8fe6b0':(pc>25?'#ffcf4a':'#ff6b5c');
    }
  };

  const drawChair=(c,on,idx)=>{
    const x=c.x,y=c.y;
    g.save();g.translate(x,y);
    if(on){
      g.fillStyle='rgba(255,213,74,.22)';g.beginPath();g.arc(0,0,56,0,7);g.fill();
      g.strokeStyle='#ffd54a';g.lineWidth=4;g.beginPath();g.arc(0,0,50,0,7);g.stroke();
    }
    g.fillStyle=on?'#ffcf4a':'#b5793f';
    g.beginPath();g.roundRect?g.roundRect(-24,-26,48,16,6):g.rect(-24,-26,48,16);g.fill();
    g.fillStyle=on?'#e6b12f':'#96602f';
    g.beginPath();g.roundRect?g.roundRect(-26,-8,52,14,5):g.rect(-26,-8,52,14);g.fill();
    g.strokeStyle=on?'#c99420':'#6d4522';g.lineWidth=5;g.lineCap='round';
    g.beginPath();g.moveTo(-20,6);g.lineTo(-22,26);g.moveTo(20,6);g.lineTo(22,26);g.stroke();
    g.restore();
  };

  const draw=()=>{
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#1d1230');bg.addColorStop(1,'#2b1a45');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    const sp=g.createRadialGradient(CX,CY,20,CX,CY,300);
    sp.addColorStop(0,'rgba(255,220,150,.16)');sp.addColorStop(1,'rgba(255,220,150,0)');
    g.fillStyle=sp;g.fillRect(0,0,W,H);
    // الموسيقى
    const playing=phase==='music';
    if(playing){
      for(let i=0;i<7;i++){
        const h=14+Math.abs(Math.sin((bars/6)+i*0.8))*34;
        g.fillStyle='#7fe3ff';
        const bx=CX-90+i*30;
        g.beginPath();g.roundRect?g.roundRect(bx,H-52-h,16,h,6):g.rect(bx,H-52-h,16,h);g.fill();
      }
    }
    chairs.forEach((c,i)=>drawChair(c,phase==='sit'&&i===lit,i));
    const label=(txt,col)=>{
      g.fillStyle='rgba(18,10,30,.9)';
      g.beginPath();g.roundRect?g.roundRect(CX-56,22,112,50,25):g.rect(CX-56,22,112,50);g.fill();
      g.fillStyle=col;g.font='bold 30px sans-serif';g.textAlign='center';g.direction='rtl';
      g.fillText(txt,CX,58);
    };
    if(phase==='sit')label('اقعد!','#ffd54a');
    else if(phase==='pause')label('تمام!','#8fe6b0');
    else if(over)label('خلصت','#ff9a9a');
  };

  const startMusic=()=>{
    phase='music';lit=-1;win=0;
    t=1200+Math.random()*2000;
    msg='الموسيقى شغالة — استنى لما تقف';
    upd();
  };

  const startSit=()=>{
    phase='sit';
    lit=(Math.random()*CHAIRS)|0;
    win=Math.max(500,1500-round*80);winMax=win;
    beep(660,.08,'square',.1);
    msg='دوس على الكرسي اللي بينوّر بسرعة!';
    upd();
  };

  const good=()=>{
    round++;
    if(round>best){best=round;store.set('chbest',best)}
    phase='pause';pause=600;
    msg='على الكرسي في الوقت — جولة '+round;
    beep(880,.1);setTimeout(()=>beep(1180,.12),90);
    upd();
  };

  const cardEl=()=>el.querySelector('#mcEnd');
  const fail=txt=>{
    over=true;phase='over';
    msg=txt+' — جولاتك: '+ar(round);
    beep(220,.2,'sawtooth',.1);
    upd();
    const old=cardEl();if(old)old.remove();
    const rec=round>best0;
    el.insertAdjacentHTML('afterbegin','<div class="panel" id="mcEnd" style="text-align:center;margin:0 auto 8px;max-width:400px">'+
      '<div style="font-size:18px;font-weight:800">خلصت</div>'+
      '<div class="muted" style="font-size:13px;margin-top:4px">'+txt+'</div>'+
      '<div class="muted" style="font-size:13px;margin-top:2px">جولاتك '+ar(round)+' · أحسن '+ar(best)+'</div>'+
      '<div class="muted" style="font-size:13px;margin-top:2px">'+(rec?'🏆 رقم جديد':(best0>0?('لسه مش أحسن من '+ar(best0)):'لسه مفيش رقم — جرّب تاني'))+'</div>'+
      '<button class="btn" id="mcR" style="margin-top:10px;font-size:15px;padding:10px;max-width:200px">العب تاني</button>'+
      '<button class="btn alt" id="mcSh" style="margin-top:8px;font-size:15px;padding:10px;max-width:200px">شارك نتيجتك</button></div>');
    const rb=$('#mcR',el);if(rb)rb.onclick=()=>reset();
    const sb=$('#mcSh',el);if(sb)sb.onclick=()=>{try{shareResult('chairs','عدّيت '+round+' جولة في «الكراسي الموسيقية» 🪑')}catch(e){}};
  };

  const hit=pt=>{
    let bestI=-1,bestD=1e9;
    chairs.forEach((c,i)=>{const d=Math.hypot(pt.x-c.x,pt.y-c.y);if(d<bestD){bestD=d;bestI=i}});
    return bestD<58?bestI:-1;
  };

  const tapAt=pt=>{
    if(over)return;
    if(phase==='music'){fail('قعدت والموسيقى لسه شغالة');return}
    if(phase!=='sit')return;
    const i=hit(pt);
    if(i<0){fail('دست على الأرض');return}
    if(i===lit)good();
    else fail('قعدت على كرسي غلط');
  };

  const tapChair=i=>{
    if(over||phase!=='sit'||i<0||i>=CHAIRS)return;
    if(phase==='sit'&&i===lit)good();else fail('قعدت على كرسي غلط');
  };

  const reset=()=>{
    const old=cardEl();if(old)old.remove();
    round=0;over=false;phase='music';lit=-1;win=0;pause=0;winMax=0;best0=best;
    startMusic();
  };

  const ptOf=e=>{const r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
  cv.addEventListener('pointerdown',e=>{e.preventDefault();tapAt(ptOf(e))});
  $('#mcrs',el).onclick=()=>reset();

  every(40,()=>{
    if(frozen)return;
    bars+=1;
    if(!over){
      if(phase==='music'){t-=40;if(t<=0)startSit()}
      else if(phase==='sit'){win-=40;if(win<=0)fail('الوقت خلص ومقعدتش')}
      else if(phase==='pause'){pause-=40;if(pause<=0)startMusic()}
    }
    draw();
    if(phase==='sit'||over)upd();
  });

  el.__mc={st:()=>({phase,round,win,lit,over,msg,best,chairs:chairs.map(c=>({x:c.x,y:c.y}))}),
    stop:()=>{if(phase==='pause')startMusic();if(phase==='music')startSit()},
    tap:i=>tapChair(i), tapXY:(x,y)=>tapAt({x,y}), start:()=>reset(), draw:()=>draw(), upd:()=>upd(),
    setWin:v=>{win=v}};

  window.__mc={
    st:()=>({phase,round,win,winMax,lit,over,msg,best,best0,frozen,
      hudR:($('#mcr',el)||{}).textContent,hudW:($('#mcw',el)||{}).textContent,hudB:($('#mcb',el)||{}).textContent,
      barWidth:($('#mcbf',el)||{style:{}}).style.width,barColor:($('#mcbf',el)||{style:{}}).style.background,
      cardText:(cardEl()?cardEl().textContent:''),cardFirst:(cardEl()?el.firstElementChild===cardEl():false),
      hasShare:!!$('#mcSh',el),chairs:chairs.map(c=>({x:c.x,y:c.y}))}),
    tap:i=>{tapChair(i);return true},tapXY:(x,y)=>{tapAt({x,y});return true},
    start:()=>{reset();return true},draw:()=>{draw();return true},upd:()=>{upd();return true},
    setWin:v=>{win=v;return win},setPhase:p=>{phase=p;return phase},setLit:i=>{lit=i;return lit},
    stop:()=>{if(phase==='pause')startMusic();if(phase==='music')startSit();return phase},
    good:()=>{good();return true},fail:t=>{fail(t||'خلصت');return true},
    share:()=>{const b=$('#mcSh',el);if(!b)return false;b.click();return true},
    cardText:()=>{const c=cardEl();return c?c.textContent:''},
    freeze:v=>{frozen=(v===undefined?true:!!v);return frozen}
  };

  reset();
});
