/* ===== الحروف الطايرة ===== */
add('fallingletters','الحروف الطايرة','🔤','ألعاب كلمات','الحروف بتنزل من فوق — دوس على الحرف اللي بيطابق أسرع واحد قبل ما يوصل الأرض',el=>{
  const W=640,H=560,TAU=6.2831853;
  const rr=(a,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
  const LET=['ا','ب','ت','ج','ح','خ','د','ر','س','ش','ص','ط','ع','ف','ق','ك','ل','م','ن','ه','و','ي'];
  let best=store.get('tybest',0)||0,bestAtStart=best,wrong=0,card=false,paused=false;
  let score=0,lives=3,over=false,msg='دوس على الحرف اللي بيطابق أسرع واحد',t=0,spawnT=0,flash=0,flashCol='#6ee7a8',spark=0,sparkPos={x:0,y:0};
  let letters=[],btnsKey='';
  const FLOOR=H-40;

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span>حروف <b class="gold" id="tys" style="font-size:19px">0</b></span>
    <span>أحسن <b id="tyb" style="font-size:19px">${best}</b></span>
    <span>فرص <b class="gold" id="tyl" style="font-size:19px">3</b></span>
    <span>غلط <b id="tyw" style="font-size:19px">0</b></span></div>
  <div class="row"><canvas id="tycv" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#16202f;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div id="tyk" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:400px;margin:10px auto 0"></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="tyh">${msg}</div>`;
  const cv=$('#tycv',el),g=cv.getContext('2d'),kb=$('#tyk',el);

  const upd=()=>{
    const a=$('#tys',el);if(a)a.textContent=score;
    const b=$('#tyb',el);if(b)b.textContent=best;
    const c=$('#tyl',el);if(c)c.textContent=lives;
    const d=$('#tyh',el);if(d)d.textContent=over?'خلصت الفرص':msg;
    const w=$('#tyw',el);if(w)w.textContent=wrong;
  };

  const syncKeys=()=>{
    const set=[];
    letters.forEach(l=>{if(!l.dead&&set.indexOf(l.ch)<0)set.push(l.ch)});
    const key=set.slice().sort().join('');
    if(key===btnsKey)return;
    btnsKey=key;
    kb.innerHTML='';
    set.forEach(ch=>{
      const b=document.createElement('button');
      b.textContent=ch;
      b.style.cssText='flex:0 0 auto;width:62px;height:62px;padding:0;border:0;border-radius:16px;cursor:pointer;font-size:26px;font-weight:800;color:#10202e;background:linear-gradient(#ffd86b,#f0a72c);box-shadow:0 4px 10px #0007';
      b.onclick=()=>hitLetter(ch);
      kb.appendChild(b);
    });
  };

  const draw=()=>{
    const bg=g.createLinearGradient(0,0,0,H);
    bg.addColorStop(0,'#1d2b41');bg.addColorStop(1,'#101927');
    g.fillStyle=bg;g.fillRect(0,0,W,H);
    g.beginPath();g.fillStyle='#0d1622';g.fillRect(0,FLOOR,W,H-FLOOR);
    g.beginPath();g.strokeStyle='#ff8f7a';g.lineWidth=4;g.setLineDash([12,10]);
    g.moveTo(0,FLOOR);g.lineTo(W,FLOOR);g.stroke();g.setLineDash([]);
    letters.forEach(l=>{
      if(l.dead)return;
      const r=38;
      g.beginPath();g.fillStyle='#22344a';g.roundRect?g.roundRect(l.x-r,l.y-r,r*2,r*2,14):g.rect(l.x-r,l.y-r,r*2,r*2);
      g.fill();
      g.beginPath();g.strokeStyle='#3d5a80';g.lineWidth=3;
      if(g.roundRect)g.roundRect(l.x-r,l.y-r,r*2,r*2,14);else g.rect(l.x-r,l.y-r,r*2,r*2);
      g.stroke();
      g.save();g.direction='rtl';g.fillStyle='#eaf3ff';g.font='bold 48px system-ui';
      g.textAlign='center';g.textBaseline='middle';g.fillText(l.ch,l.x,l.y+2);g.restore();
    });
    if(spark>0){
      g.save();g.globalAlpha=Math.min(.9,spark);g.strokeStyle='#ffd54a';g.lineWidth=5;
      for(let i=0;i<8;i++){const a=i/8*TAU,r1=18,r2=18+54*(1-spark);
        g.beginPath();g.moveTo(sparkPos.x+Math.cos(a)*r1,sparkPos.y+Math.sin(a)*r1);
        g.lineTo(sparkPos.x+Math.cos(a)*r2,sparkPos.y+Math.sin(a)*r2);g.stroke();}
      g.restore();
    }
    if(flash>0){g.save();g.globalAlpha=Math.min(.3,flash);g.fillStyle=flashCol;g.fillRect(0,0,W,H);g.restore()}
  };

  const finish=()=>{
    if(card)return true;
    const rec=score>bestAtStart;
    const old=$('#tyEnd',el);if(old)old.remove();
    const recLine=rec?'🏆 رقم جديد':(bestAtStart>0?('لسه مش أحسن من '+bestAtStart):'لسه مفيش رقم');
    el.insertAdjacentHTML('afterbegin','<div id="tyEnd" class="panel" style="text-align:center;margin-bottom:8px">'+
      '<div style="font-size:19px;font-weight:800">خلصت الفرص</div>'+
      '<div style="font-size:15px;opacity:.9;margin-top:4px">جبت <b class="gold">'+score+'</b> حرف</div>'+
      '<div style="font-size:13px;opacity:.8;margin-top:2px">أحسن نتيجة '+best+(wrong?(' · دوست '+wrong+' مرة على حرف مش موجود'):' · من غير ولا غلطة')+'</div>'+
      '<div style="font-size:14px;font-weight:800;margin-top:6px">'+recLine+'</div>'+
      '<button class="btn" id="tyR" style="margin-top:10px;width:100%">العب تاني</button>'+
      '<button class="btn alt" id="tySh" style="margin-top:8px;width:100%">شارك نتيجتك</button></div>');
    card=true;
    const b=$('#tyR');if(b)b.onclick=()=>reset();
    const sh=$('#tySh');if(sh)sh.onclick=()=>{try{shareResult('fallingletters','جبت '+score+' حرف في «الحروف الطايرة» 🔤')}catch(e){}};
    return true;
  };

  const reset=()=>{score=0;lives=3;over=false;t=0;spawnT=0;letters=[];flash=0;spark=0;wrong=0;card=false;bestAtStart=best;
    const c=$('#tyEnd',el);if(c)c.remove();
    msg='دوس على الحرف اللي بيطابق أسرع واحد';btnsKey='';syncKeys();upd();draw()};

  const hitLetter=ch=>{
    if(over){reset();return}
    let target=null;
    letters.forEach(l=>{if(!l.dead&&l.ch===ch&&(!target||l.y>target.y))target=l});
    if(!target){wrong++;msg='مفيش حرف زي ده دلوقتي';upd();return}
    target.dead=true;score++;spark=1;sparkPos={x:target.x,y:target.y};flash=.22;flashCol='#6ee7a8';
    msg='تمام! +١';
    if(score>best){best=score;store.set('tybest',best)}
    syncKeys();upd();draw();
  };

  every(40,()=>{
    if(over||paused)return;
    const dt=.04;
    t+=dt;spawnT+=dt;
    if(flash>0)flash=Math.max(0,flash-.05);
    if(spark>0)spark=Math.max(0,spark-.07);
    const gap=Math.max(.85,1.9-score*.02);
    if(spawnT>=gap){
      spawnT=0;
      const active=letters.filter(l=>!l.dead).length;
      if(active<7){
        letters.push({ch:LET[Math.floor(rr(0,LET.length))],x:rr(70,W-70),y:-40,vy:2.5+score*.07,dead:false});
      }
    }
    letters.forEach(l=>{
      if(l.dead)return;
      l.y+=l.vy;
      if(l.y>=FLOOR){
        l.dead=true;lives--;flash=.45;flashCol='#ff6b5c';
        msg='الحرف وصل الأرض!';
        if(lives<=0){over=true;if(score>best){best=score;store.set('tybest',best)};msg='خلصت الفرص';finish()}
        upd();
      }
    });
    if(letters.length>26)letters=letters.filter(l=>!l.dead||l.y>-60);
    syncKeys();draw();
  });

  window.__tydbg=()=>({letters:letters.map(l=>({ch:l.ch,x:l.x,y:l.y,dead:l.dead})),score,lives,over});
  window.__tyx={
    st:()=>({score,lives,over,wrong,best,bestAtStart,card,alive:letters.filter(l=>!l.dead).length,
      stored:(()=>{try{return store.get('tybest',0)}catch(e){return -1}})()}),
    pause:()=>{paused=true;return true},
    resume:()=>{paused=false;return true},
    spawn:(ch,x,y,vy)=>{letters.push({ch:ch||'ا',x:x||320,y:(y===undefined?60:y),vy:(vy===undefined?0:vy),dead:false});syncKeys();upd();draw();return letters.length},
    clear:()=>{letters=[];btnsKey='';syncKeys();upd();draw();return true},
    hit:ch=>{hitLetter(ch);return true},
    drop:n=>{for(let i=0;i<n;i++){
      letters.forEach(l=>{if(!l.dead)l.y+=l.vy});
      letters.forEach(l=>{if(!l.dead&&l.y>=FLOOR){l.dead=true;lives--;flash=.45;flashCol='#ff6b5c';msg='الحرف وصل الأرض!';
        if(lives<=0){over=true;if(score>best){best=score;store.set('tybest',best)};msg='خلصت الفرص';finish()}}});
      upd();draw()}
      return lives},
    calm:()=>{flash=0;spark=0;draw();return true},
    reset:()=>{reset();return true},
    dismiss:()=>{const c=$('#tyEnd',el);if(c)c.remove();card=false;return true},
    cardText:()=>{const c=$('#tyEnd',el);return c?c.textContent:''},
    share:()=>{const b=$('#tySh');if(b){b.click();return true}return false}};
  syncKeys();upd();draw();
});
