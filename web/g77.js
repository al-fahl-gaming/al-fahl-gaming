/* ===== تذكّر المربعات (Corsi) ===== */
add('corsi','تذكّر المربعات','🔲','ألعاب ذكاء','بص على المربعات اللي بتنور بالترتيب، وبعدين دوس عليها بنفس الترتيب. كل مستوى بيطوّل السلسلة وبيبقى أسرع، وفيه زر «شوف تاني» لو نسيت',el=>{
  const N=9;
  const POS=[[10,10],[43,12],[74,8],[15,42],[49,48],[80,40],[8,78],[41,85],[76,78]];
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  let len=2,seq=[],input=[],phase='show',lives=3,best=0,replays=2,msg='',gen=0,done=[],reveal=-1;
  try{best=+localStorage.getItem('corsibest')||0}catch(e){}
  let best0=best;

  const flashMs=()=>Math.max(260,600-(len-2)*45);

  const draw=(lit=-1,wrong=-1)=>{
    const dots=seq.map((s,i)=>'<i style="display:block;width:9px;height:9px;border-radius:50%;background:'+(i<input.length?'#ffd54a':'rgba(255,255,255,.22)')+'"></i>').join('');
    el.innerHTML='<div style="display:flex;flex-direction:column;gap:9px;align-items:center;padding:2px 0">'+
      '<div class="panel" style="display:flex;gap:11px;font-size:12.5px;padding:7px 11px;white-space:nowrap">'+
      '<span>مستوى <b class="gold" style="font-size:15px">'+ar(len-1)+'</b></span>'+
      '<span>أرواح <b style="font-size:15px">'+ar(lives)+'</b></span>'+
      '<span>أحسن <b style="font-size:15px">'+ar(best)+'</b></span>'+
      '<span>شوف تاني <b style="font-size:15px">'+ar(replays)+'</b></span></div>'+
      '<div style="display:flex;gap:6px;height:12px;align-items:center">'+dots+'</div>'+
      '<div id="cb" style="position:relative;width:min(88vw,320px);aspect-ratio:1;background:#1c1238;border-radius:14px;border:1px solid rgba(255,255,255,.12)">'+
      POS.map((p,i)=>'<button data-i="'+i+'" style="position:absolute;left:'+p[0]+'%;top:'+p[1]+'%;width:16%;aspect-ratio:1;border-radius:11px;border:none;background:'+(i===lit?'#ffd54a':i===wrong?'#e53935':i===reveal?'#4fc3f7':done.indexOf(i)>=0?'#2e7d32':'#5e35b1')+';transition:background .1s,transform .1s;box-shadow:'+(i===lit?'0 0 18px rgba(255,213,74,.6)':i===reveal?'0 0 0 3px #4fc3f7':done.indexOf(i)>=0?'0 0 0 2px rgba(76,175,80,.55)':'none')+'"></button>').join('')+
      '</div>'+
      '<div class="panel" id="cm" style="font-size:12.5px;padding:8px;min-height:32px;display:flex;align-items:center;justify-content:center;width:min(94vw,352px);box-sizing:border-box;text-align:center">'+(msg||(phase==='show'?'بص كويس...':phase==='over'?'خلصت اللعبة':'دورك: دوس على المربعات بنفس الترتيب'))+'</div>'+
      '<button class="btn sm" id="cr" style="font-size:14px;padding:9px 18px;white-space:nowrap;opacity:'+(phase==='input'&&replays>0?'1':'.45')+'">شوف تاني</button></div>';
    const grid=$('#cb');
    if(grid)grid.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>tap(+b.getAttribute('data-i')));
    const rb=$('#cr');
    if(rb)rb.onclick=()=>replay();
  };

  const play=(reuse)=>{
    if(phase==='over')return;
    const my=gen;
    phase='show';input=[];done=[];reveal=-1;
    if(!reuse){
      seq=[];let last=-1;
      while(seq.length<len){const k=Math.floor(Math.random()*N);if(k!==last){seq.push(k);last=k}}
    }
    msg='';
    draw();
    let i=0;
    const step=()=>{
      if(my!==gen)return;
      if(i>=seq.length){later(260,()=>{if(my!==gen)return;phase='input';draw()});return}
      draw(seq[i]);
      beep(400+seq[i]*50,.1);
      later(flashMs(),()=>{
        if(my!==gen)return;
        draw();i++;
        later(160,step);
      });
    };
    later(600,step);
  };

  const replay=()=>{
    if(phase!=='input'||replays<=0)return false;
    replays--;
    play(true);
    return true;
  };

  const tap=i=>{
    if(phase!=='input')return false;
    const my=gen;
    const k=input.length;
    if(seq[k]===i){
      input.push(i);
      if(done.indexOf(i)<0)done.push(i);
      beep(500+i*50,.05);
      draw(i);
      if(input.length===seq.length){
        phase='show';
        const sc=len-1;
        if(sc>best){best=sc;try{localStorage.setItem('corsibest',String(best))}catch(e){}}
        len++;reveal=-1;
        later(700,()=>{if(my===gen)play()});
      }else later(150,()=>{if(phase==='input')draw()});
      return true;
    }
    beep(200,.2);
    lives--;msg='غلط — اللي بالأزرق كان المفروض';
    reveal=seq[k];
    draw(-1,i);
    phase='show';
    if(lives<=0){finish();return false}
    later(900,()=>{if(my===gen){reveal=-1;play()}});
    return false;
  };

  const finish=()=>{
    phase='over';reveal=-1;draw();
    el.insertAdjacentHTML('afterbegin','<div class="panel" id="cc" style="padding:14px;text-align:center;margin-top:8px">'+
      '<div style="font-size:19px;font-weight:800">خلصت الأرواح</div>'+
      '<div class="muted" style="font-size:13px;margin-top:5px">وصلت لمستوى '+ar(len-1)+' · أحسن مستوى: '+ar(best)+'</div>'+
      '<div style="margin-top:6px;font-weight:800">'+(best>best0?'🏆 رقم جديد':(best0>0?('لسه مش أحسن من '+ar(best0)):'لسه مفيش رقم'))+'</div>'+
      '<button class="btn" id="cn" style="margin-top:10px;font-size:15px;padding:10px;max-width:200px">العب تاني</button>'+
      '<button class="btn alt" id="csh" style="margin-top:8px;font-size:15px;padding:10px;max-width:200px">شارك نتيجتك</button></div>');
    const b=$('#cn');if(b)b.onclick=()=>start();
    const shb=$('#csh');if(shb)shb.onclick=()=>{try{shareResult('corsi','وصلت مستوى '+ar(best)+' في «تذكّر المربعات» 🔲')}catch(e){}};
  };

  const start=()=>{
    gen++;
    len=2;lives=3;replays=2;msg='';input=[];seq=[];phase='show';done=[];reveal=-1;
    best0=best;
    play();
    return true;
  };

  window.__cs={
    st:()=>({len,seq:seq.slice(),input:input.slice(),phase,lives,best,replays,msg}),
    tap:i=>tap(i),
    replay:()=>replay(),
    play:n=>{play();return true},
    reset:()=>start()
  };

  window.__csx={
    st:()=>({len,seq:seq.slice(),input:input.slice(),phase,lives,best,best0,replays,msg,done:done.slice(),reveal,
      tiles:el.querySelectorAll('[data-i]').length,
      cardText:(()=>{const c=$('#cc');return c?c.textContent:''})(),
      tileStyle:i=>{const b=el.querySelector('[data-i="'+i+'"]');return b?b.getAttribute('style'):''}}),
    tap:i=>tap(i),
    replay:()=>replay(),
    seed:a=>{gen++;seq=a.slice();len=a.length;phase='input';input=[];done=[];reveal=-1;msg='';draw();return true},
    setLives:n=>{lives=n;draw();return n},
    endNow:()=>{lives=0;finish();return true},
    dismiss:()=>{const b=$('#cn');if(b){b.click();return true}return false},
    share:()=>{const b=$('#csh');if(b){b.click();return true}return false},
    cardText:()=>{const c=$('#cc');return c?c.textContent:''},
    restart:()=>start(),
    freeze:()=>{gen++;return true}
  };

  start();
});
