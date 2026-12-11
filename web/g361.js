/* ===== تسلّق الجبل ===== */
add('climb','تسلّق الجبل','🧗','ألعاب أركيد','دوس على الحجر اللي فوقك بالعرض عشان تطلع. كل طلعة بتعوّض لك شوية قوة، ولو القوة خلصت هتقع',el=>{
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  const ROWS=8,COLS=5;
  const KEY='fg_climb_best';
  let cr=0,cc=2,stam=100,over=false,timer=0,msg='',moves=0,elapsed=0,best=0,holds=[],badR=-1,badC=-1,best0=0;
  try{best=+(localStorage.getItem(KEY)||0)||0}catch(e){best=0}

  const build=()=>{
    holds=[];
    for(let r=0;r<ROWS;r++){
      const row=[];
      for(let c=0;c<COLS;c++)row.push({ok:Math.random()<0.78});
      holds.push(row);
    }
    let c=2;
    for(let r=0;r<ROWS;r++){
      if(r>0){const o=[c-1,c,c+1].filter(x=>x>=0&&x<COLS);c=o[(Math.random()*o.length)|0]}
      holds[r][c]={ok:true};
    }
    holds[0][2]={ok:true};
  };

  const paint=()=>{
    const g=$('#clW');
    if(!g)return;
    let h='';
    for(let r=ROWS-1;r>=0;r--){
      h+='<div style="display:flex;gap:10px;justify-content:center">';
      for(let c=0;c<COLS;c++){
        const on=holds[r][c].ok;
        const here=(r===cr&&c===cc);
        const reach=(on&&!here&&r===cr+1&&Math.abs(c-cc)<=1);
        const bad=(r===badR&&c===badC);
        h+='<div data-r="'+r+'" data-c="'+c+'" style="width:44px;height:30px;border-radius:12px;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:14px;'+
          (bad?'background:#c2453a;border:1px solid #ff8a80;box-shadow:0 0 0 2px rgba(255,138,128,.45);':
           on?'background:'+(here?'linear-gradient(180deg,#ffd97a,#e0a53a)':'linear-gradient(180deg,#5a4b7a,#372c52)')+';border:1px solid rgba(255,255,255,.22);'+(reach?'box-shadow:0 0 0 2px rgba(255,213,74,.5);':''):
           'background:rgba(255,255,255,.04);border:1px dashed rgba(255,255,255,.12);')+
          '">'+(here?'<span style="width:11px;height:11px;border-radius:50%;background:#3a2600;box-shadow:0 0 0 3px rgba(58,38,0,.18)"></span>':'')+'</div>';
      }
      h+='</div>';
    }
    g.innerHTML=h;
    $$('[data-r]',el).forEach(b=>{b.onclick=()=>tap(+b.dataset.r,+b.dataset.c)});
    $('#clS').style.width=Math.max(0,Math.round(stam))+'%';
    $('#clS').style.background=stam<30?'#c2453a':(stam<60?'#c79a3a':'#3fae7a');
    $('#clH').textContent=ar(cr)+' من '+ar(ROWS-1);
    $('#clT').textContent=ar(Math.floor(elapsed));
    $('#clB').textContent=ar(best);
    $('#clM').textContent=msg||'اطلع لحد فوق';
  };

  const end=(win)=>{
    over=true;clearInterval(timer);
    const secs=Math.max(1,Math.round(elapsed));
    let rl;
    if(win){
      rl=(best0===0||secs<best0)?'🏆 رقم جديد':('لسه مش أحسن من '+ar(best0)+' ثانية');
      if(best===0||secs<best){best=secs;try{localStorage.setItem(KEY,String(secs))}catch(e){}}
    }else{
      rl=best0>0?('أحسن عندك '+ar(best0)+' ثانية'):'لسه مفيش رقم';
    }
    if(win){beep(880,.16,'sine',.1);confetti()}else{buzz(90);beep(180,.2,'square',.07)}
    el.innerHTML='<div style="display:flex;flex-direction:column;justify-content:center;min-height:56vh">'+
      '<div class="panel" id="clC" style="padding:16px;text-align:center">'+
      '<div style="font-size:19px;font-weight:800">'+(win?'وصلت للقمة':'وقعت!')+'</div>'+
      '<div class="muted" style="font-size:13.5px;margin-top:6px">'+(win?('طلعت في '+ar(secs)+' ثانية و'+ar(moves)+' حركة · أحسن '+ar(best)):('وصلت للدور '+ar(cr)+' من '+ar(ROWS-1)))+'</div>'+
      '<div style="margin-top:6px;font-weight:800">'+rl+'</div>'+
      '<button class="btn" id="clA" style="margin-top:12px;font-size:16px;padding:11px;max-width:220px">العب تاني</button>'+
      '<button class="btn alt" id="clSh" style="margin-top:8px;font-size:15px;padding:10px;max-width:220px">شارك نتيجتك</button></div></div>';
    $('#clA').onclick=()=>start();
    const sb=$('#clSh');
    if(sb)sb.onclick=()=>{try{shareResult('climb',win?('طلعت الجبل في '+ar(secs)+' ثانية بـ'+ar(moves)+' حركة في «تسلّق الجبل» 🧗'):('وصلت للدور '+ar(cr)+' من '+ar(ROWS-1)+' في «تسلّق الجبل» 🧗'))}catch(e){}};
  };

  const flashBad=(r,c)=>{badR=r;badC=c;paint();
    setTimeout(()=>{badR=-1;badC=-1;paint()},340)};

  const tap=(r,c)=>{
    if(over)return false;
    if(!holds[r]||!holds[r][c]||!holds[r][c].ok){msg='الحجر ده مش ثابت — دوس على حجر مليان';flashBad(r,c);return false}
    if(r===cr&&c===cc)return false;
    if(r!==cr+1||Math.abs(c-cc)>1){
      msg='لازم حجر فوقك على طول، بالعرض واحدة بس';flashBad(r,c);return false;
    }
    cr=r;cc=c;moves++;
    stam=Math.min(100,stam+7);
    msg='';
    beep(520+r*30,.04,'sine',.03);
    paint();
    if(cr===ROWS-1){end(true);return true}
    return true;
  };

  const step=()=>{
    if(over)return;
    elapsed+=0.2;
    stam-=1.4;
    if(stam<=0){stam=0;paint();end(false);return}
    paint();
  };

  const start=()=>{
    cr=0;cc=2;stam=100;over=false;msg='';moves=0;elapsed=0;badR=-1;badC=-1;best0=best;
    build();
    el.innerHTML='<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:76vh;padding:4px 0">'+
      '<div class="panel" style="display:flex;gap:12px;font-size:13px;padding:7px 12px;white-space:nowrap">'+
      '<span>دور <b class="gold" style="font-size:15px" id="clH">٠</b></span>'+
      '<span>ثواني <b style="font-size:15px" id="clT">٠</b></span>'+
      '<span>أحسن <b style="font-size:15px" id="clB">'+ar(best)+'</b></span></div>'+
      '<div style="width:min(88vw,300px);height:10px;border-radius:6px;background:rgba(255,255,255,.14);overflow:hidden"><div id="clS" style="height:100%;width:100%;background:#3fae7a;transition:width .15s"></div></div>'+
      '<div id="clW" style="display:flex;flex-direction:column;gap:8px"></div>'+
      '<div class="panel" id="clM" style="font-size:12.5px;padding:8px;min-height:34px;display:flex;align-items:center;justify-content:center;width:min(94vw,352px);box-sizing:border-box">اطلع لحد فوق</div></div>';
    paint();
    clearInterval(timer);
    timer=setInterval(step,200);
    return true;
  };

  el.__cl={
    st:()=>({cr,cc,stam:Math.round(stam),over,moves,elapsed:Math.round(elapsed*10)/10,rows:ROWS,holds:holds.map(r=>r.map(x=>x.ok))}),
    tap:(r,c)=>tap(r,c),
    climb:()=>{let g=0;while(!over&&cr<ROWS-1&&g++<40){const opts=[cc-1,cc,cc+1].filter(c=>c>=0&&c<COLS&&holds[cr+1]&&holds[cr+1][c].ok);if(!opts.length)break;tap(cr+1,opts[0])}return over},
    step:n=>{for(let k=0;k<(n||1);k++)step();return true},
    reset:()=>{clearInterval(timer);return start()}
  };

  const cellStyle=(r,c)=>{const b=el.querySelector('[data-r="'+r+'"][data-c="'+c+'"]');return b?b.getAttribute('style'):''};
  window.__clx={
    st:()=>({cr,cc,stam:Math.round(stam),over,moves,elapsed:Math.round(elapsed*10)/10,rows:ROWS,best,best0,msg,badR,badC,
      holds:holds.map(r=>r.map(x=>x.ok)),
      cardText:(()=>{const c=$('#clC');return c?c.textContent:''})(),
      cellStyle:cellStyle,
      reachIdx:()=>{for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){if(!holds[r][c].ok)continue;if(r===cr+1&&Math.abs(c-cc)<=1)return [r,c]}return null},
      emptyIdx:()=>{for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(!holds[r][c].ok)return [r,c];return null},
      farIdx:()=>{for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){if(!holds[r][c].ok)continue;if(r===cr&&c===cc)continue;if(r===cr+1&&Math.abs(c-cc)<=1)continue;return [r,c]}return null}}),
    tap:(r,c)=>tap(r,c),
    climb:()=>{let g=0;while(!over&&cr<ROWS-1&&g++<40){const opts=[cc-1,cc,cc+1].filter(c=>c>=0&&c<COLS&&holds[cr+1]&&holds[cr+1][c].ok);if(!opts.length)break;tap(cr+1,opts[0])}return over},
    step:n=>{for(let k=0;k<(n||1);k++)step();return true},
    win:()=>{cr=ROWS-1;end(true);return true},
    lose:()=>{end(false);return true},
    dismiss:()=>{const b=$('#clA');if(b){b.click();return true}return false},
    share:()=>{const b=$('#clSh');if(b){b.click();return true}return false},
    cardText:()=>{const c=$('#clC');return c?c.textContent:''},
    restart:()=>{clearInterval(timer);return start()},
    freeze:()=>{clearInterval(timer);return true}
  };

  start();
});
