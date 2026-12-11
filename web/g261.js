/* ===== فرقعة الفقاعات ===== */
add('bubblewrap','فرقعة الفقاعات','🫧','ألعاب سرعة','فرقع أكتر فقاعة في ٤٥ ثانية — الفقاعة الدهبي بنقطتين زيادة والحمرا بتاخد وقت',el=>{
  const W=640,H=700,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  const ar=n=>String(n).split('').map(c=>AR[+c]).join('');
  let best=store.get('bwpbest',0)||0;
  let score=0,left=45,over=false,msg='فرقع الفقاعات بصباعك',combo=0,lastPop=-9,t=0;
  let flash=0,flashCol='#6ee7a8',floaters=[];
  let best0=best,frozen=false;
  const COLS=7,ROWS=9,CW=W/COLS,CH=(H-70)/ROWS,R=Math.min(CW,CH)/2-7;
  const bubs=[];
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){
    bubs.push({c,r,x:CW*(c+.5),y:46+CH*(r+.5),type:'n',alive:true,dead:0,pop:0,age:0});
  }

  el.innerHTML=`<div class="panel" style="padding:8px 6px">
    <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center">
      <span>فرقعت <b class="gold" id="bws" style="font-size:19px">${ar(score)}</b></span>
      <span>أحسن <b id="bwb" style="font-size:19px">${ar(best)}</b></span>
      <span>الوقت <b class="gold" id="bwt" style="font-size:19px">${ar(45)}</b></span></div>
    <div style="height:8px;border-radius:5px;background:#0e1b27;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);overflow:hidden;margin-top:7px"><div id="bwfill" style="height:100%;width:100%;border-radius:5px;background:#6ee7a8"></div></div>
    <div id="bwc" style="text-align:center;font-size:12.5px;font-weight:800;min-height:16px;margin-top:4px;color:#ffcf4a"></div></div>
  <div class="row"><canvas id="bwcv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#12202e;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div class="panel" style="text-align:center;font-size:13px" id="bwh">${msg}</div>`;
  const cv=$('#bwcv',el),g=cv.getContext('2d');

  const upd=()=>{
    const a=$('#bws',el);if(a)a.textContent=ar(score);
    const b=$('#bwb',el);if(b)b.textContent=ar(best);
    const c=$('#bwt',el);if(c)c.textContent=ar(Math.max(0,Math.ceil(left)));
    const d=$('#bwh',el);if(d)d.textContent=over?'خلص الوقت — دوس تاني':msg;
    const f=$('#bwfill',el);
    if(f){f.style.width=Math.max(0,Math.min(100,left/45*100))+'%';
      f.style.background=left>15?'#6ee7a8':(left>6?'#ffcf4a':'#ff6b5c')}
    const k=$('#bwc',el);
    if(k)k.textContent=(combo>1?'كومبو '+ar(combo):'');
  };

  const drawBub=b=>{
    const r=R;
    if(b.alive){
      const gold=b.type==='g',bomb=b.type==='b';
      g.beginPath();g.fillStyle='#0c1722';g.arc(b.x,b.y+3,r,0,TAU);g.fill();
      const gr=g.createRadialGradient(b.x-r*.35,b.y-r*.4,r*.12,b.x,b.y,r);
      if(gold){gr.addColorStop(0,'#fff3c4');gr.addColorStop(.6,'#ffcf4a');gr.addColorStop(1,'#c98c12')}
      else if(bomb){gr.addColorStop(0,'#ffc9c2');gr.addColorStop(.6,'#ef5d4d');gr.addColorStop(1,'#a72c22')}
      else{gr.addColorStop(0,'#eaf7ff');gr.addColorStop(.55,'#8fc9e8');gr.addColorStop(1,'#3d7fa6')}
      g.beginPath();g.fillStyle=gr;g.arc(b.x,b.y,r,0,TAU);g.fill();
      g.beginPath();g.strokeStyle='#ffffff';g.globalAlpha=.75;g.lineWidth=2.5;
      g.arc(b.x,b.y,r-1.5,0,TAU);g.stroke();g.globalAlpha=1;
      g.beginPath();g.fillStyle='#ffffff';g.globalAlpha=.55;
      g.ellipse(b.x-r*.3,b.y-r*.36,r*.22,r*.14,-.6,0,TAU);g.fill();g.globalAlpha=1;
      if(bomb){
        g.beginPath();g.strokeStyle='#7d1a12';g.lineWidth=3;
        g.moveTo(b.x-r*.28,b.y-r*.28);g.lineTo(b.x+r*.28,b.y+r*.28);
        g.moveTo(b.x+r*.28,b.y-r*.28);g.lineTo(b.x-r*.28,b.y+r*.28);g.stroke();
      }
    }else{
      g.beginPath();g.fillStyle='#0e1b27';g.arc(b.x,b.y,r,0,TAU);g.fill();
      g.beginPath();g.strokeStyle='#1c3244';g.lineWidth=2;g.arc(b.x,b.y,r-1,0,TAU);g.stroke();
    }
    if(b.pop>0){
      g.beginPath();g.strokeStyle='#dff3ff';g.globalAlpha=Math.min(.9,b.pop);g.lineWidth=3;
      g.arc(b.x,b.y,r+(1-b.pop)*16,0,TAU);g.stroke();g.globalAlpha=1;
    }
  };

  const draw=()=>{
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#1b2f45');bg.addColorStop(1,'#0e1a27');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    bubs.forEach(drawBub);
    floaters.forEach(f=>{
      g.save();g.globalAlpha=Math.max(0,f.life);g.strokeStyle=f.col;g.lineWidth=3;
      g.beginPath();g.arc(f.x,f.y,10+(1-f.life)*22,0,TAU);g.stroke();g.restore();
    });
    if(flash>0){g.save();g.globalAlpha=Math.min(.35,flash);g.fillStyle=flashCol;g.fillRect(0,0,W,H);g.restore()}
  };

  const cardEl=()=>el.querySelector('#bwEnd');
  const end=()=>{
    combo=0;
    if(score>best){best=score;store.set('bwpbest',best)}
    upd();
    const old=cardEl();if(old)old.remove();
    const rec=(score>best0)?'🏆 رقم جديد':('لسه مش أحسن من '+ar(best0));
    el.insertAdjacentHTML('afterbegin','<div class="panel" id="bwEnd" style="text-align:center;margin:0 auto 8px;max-width:400px">'+
      '<div style="font-size:18px;font-weight:800">خلصت</div>'+
      '<div class="muted" style="font-size:13px;margin-top:4px">فرقعت '+ar(score)+' · أحسن '+ar(best)+'</div>'+
      '<div class="muted" style="font-size:13px;margin-top:2px">'+rec+'</div>'+
      '<button class="btn" id="bwR" style="margin-top:10px;font-size:15px;padding:10px;max-width:200px">العب تاني</button>'+
      '<button class="btn alt" id="bwS" style="margin-top:8px;font-size:15px;padding:10px;max-width:200px">شارك نتيجتك</button></div>');
    const rb=$('#bwR',el);if(rb)rb.onclick=()=>reset();
    const sb=$('#bwS',el);if(sb)sb.onclick=()=>{try{shareResult('bubblewrap','فرقعت '+score+' فقاعة في «فرقعة الفقاعات» 🫧')}catch(e){}};
  };

  const reset=()=>{const old=cardEl();if(old)old.remove();
    score=0;left=45;over=false;combo=0;lastPop=-9;flash=0;floaters=[];best0=best;
    bubs.forEach(b=>{b.alive=true;b.type='n';b.pop=0;b.dead=0;b.age=0});
    msg='فرقع الفقاعات بصباعك';upd();draw()};

  const pop=b=>{
    if(!b.alive||over)return;
    b.alive=false;b.pop=1;b.dead=b.type==='g'?.55:.42;b.age=0;
    if(b.type==='b'){
      left=Math.max(0,left-3);flash=.45;flashCol='#ff6b5c';
      combo=0;msg='فقاعة حمرا — ٣ ثواني';
      floaters.push({x:b.x,y:b.y,life:1,col:'#ff6b5c'});
    }else{
      combo=t-lastPop<.55?Math.min(5,combo+1):1;
      lastPop=t;
      const add=b.type==='g'?3:1;
      score+=add+(combo>1?1:0);
      flash=.2;flashCol='#6ee7a8';
      if(b.type==='g')msg='دهبي! +٣';
      else msg=combo>2?'سريع! كومبو '+combo:'تمام، كمّل فرقع';
      floaters.push({x:b.x,y:b.y,life:1,col:b.type==='g'?'#ffcf4a':'#8fd8ff'});
    }
    upd();draw();
  };

  const pos=e=>{const r=cv.getBoundingClientRect();
    return {x:(e.clientX-r.left)*(W/r.width),y:(e.clientY-r.top)*(H/r.height)}};

  const tapAt=(x,y)=>{
    if(over)return;
    let bi=-1,bd=1e9;
    bubs.forEach((b,i)=>{
      if(!b.alive)return;
      const d=Math.hypot(x-b.x,y-b.y);
      if(d<R+9&&d<bd){bd=d;bi=i}
    });
    if(bi>=0)pop(bubs[bi]);
  };

  cv.onpointerdown=e=>{e.preventDefault();
    if(over){reset();return}
    const p=pos(e);tapAt(p.x,p.y)};
  cv.onpointermove=e=>{
    if(e.buttons!==1||over)return;
    e.preventDefault();
    const p=pos(e);tapAt(p.x,p.y);
  };

  const tickStep=()=>{
    const dt=.04;
    if(over)return;
    t+=dt;left-=dt;
    if(flash>0)flash=Math.max(0,flash-.05);
    if(floaters.length)floaters=floaters.filter(f=>{f.life-=.06;return f.life>0});
    bubs.forEach(b=>{
      if(b.pop>0)b.pop=Math.max(0,b.pop-.07);
      if(!b.alive){
        b.dead-=dt;
        if(b.dead<=0){
          b.alive=true;b.type=Math.random()<.06?'g':(Math.random()<.08?'b':'n');b.age=0;
        }
      }else{
        b.age+=dt;
        if(b.type==='g'&&b.age>3.2){b.alive=false;b.type='n';b.dead=.4}
      }
    });
    if(left<=0&&!over){over=true;
      if(score>best){best=score;store.set('bwpbest',best);msg='رقم قياسي!'}else msg='خلص الوقت';
      end()}
    upd();
    draw();
  };
  every(40,()=>{if(frozen)return;tickStep()});
  cv.__bubs=bubs;
  window.__bw={
    st:()=>({score,left,combo,over,best,best0,msg,alive:bubs.filter(b=>b.alive).length,
      gold:bubs.filter(b=>b.alive&&b.type==='g').length,bomb:bubs.filter(b=>b.alive&&b.type==='b').length,
      hudScore:($('#bws',el)||{}).textContent,hudTime:($('#bwt',el)||{}).textContent,hudBest:($('#bwb',el)||{}).textContent,
      barWidth:($('#bwfill',el)||{style:{}}).style.width,barColor:($('#bwfill',el)||{style:{}}).style.background,
      comboText:($('#bwc',el)||{}).textContent,
      cardText:(cardEl()?cardEl().textContent:''),cardFirst:(cardEl()?el.firstElementChild===cardEl():false),
      hasShare:!!$('#bwS',el),frozen}),
    tapAt:(x,y)=>{tapAt(x,y);return true},
    popKind:k=>{const b=bubs.find(v=>v.alive&&v.type===k);if(!b)return false;tapAt(b.x,b.y);return true},
    setType:k=>{const b=bubs.find(v=>v.alive);if(!b)return false;b.type=k;b.age=0;return true},
    setLeft:v=>{left=v;return left},
    step:n=>{for(let i=0;i<(n||1);i++)tickStep();return t=>t},
    end:()=>{over=true;end();return true},
    reset:()=>{reset();return true},
    share:()=>{const b=$('#bwS',el);if(!b)return false;b.click();return true},
    cardText:()=>{const c=cardEl();return c?c.textContent:''},
    freeze:v=>{frozen=(v===undefined?true:!!v);return frozen}
  };
  upd();draw();
});
