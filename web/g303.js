/* ===== لعبة الطريقين ===== */
add('duallane','الطريقين','🚗','ألعاب مهارة','عربيتين ماشيين على طريقين وانت اللي بتقفز بيهم الاتنين. دوس على نص الشاشة اللي فوق عشان تنط العربية اللي فوق، وعلى النص اللي تحت عشان تنط اللي تحت. الحجر بييجي في أي طريق، ولو عربية واحدة خبطت الجولة بتخلص',el=>{
  const W=640,H=420,BASE=[180,360],GRAV=1500,JUMP=440,SPD0=210;
  let jy=[0,0],vy=[0,0],obs=[],dist=0,spd=SPD0,over=false,msg='',spawn=1.2,hits=0;
  let best=store.get('dlbest',0)||0;
  let best0=best,coins=0,cs=[];

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0 4px;font-size:12.5px;text-align:center;padding:8px 4px">
    <span style="white-space:nowrap">مسافة <b class="gold" id="dlD" style="font-size:17px">0</b></span>
    <span style="white-space:nowrap">كوينز <b class="gold" id="dlF" style="font-size:17px">0</b></span>
    <span style="white-space:nowrap">سرعة <b id="dlS" style="font-size:17px">1</b></span>
    <span style="white-space:nowrap">أطول <b id="dlB" style="font-size:17px">0</b></span></div>
  <div class="row"><canvas id="dlc" width="${W}" height="${H}" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#101a2e;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div class="row" style="max-width:400px;margin:8px auto 0"><button class="btn alt" id="dlr" style="width:100%;font-size:18px;padding:13px">🔄 من جديد</button></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="dlm">دوس فوق تنط اللي فوق · تحت تنط اللي تحت</div>`;
  const cv=$('#dlc',el),g=cv.getContext('2d');

  const upd=()=>{
    const a=$('#dlD',el);if(a)a.textContent=Math.floor(dist);
    const b=$('#dlS',el);if(b)b.textContent=(spd/SPD0).toFixed(1);
    const c=$('#dlB',el);if(c)c.textContent=best;
    const e=$('#dlF',el);if(e)e.textContent=coins;
    const d=$('#dlm',el);if(d)d.textContent=msg||'دوس فوق تنط اللي فوق · تحت تنط اللي تحت';
  };

  const carY=i=>BASE[i]-34-jy[i];

  const drawCar=(i,col)=>{
    const x=96,y=carY(i);
    g.fillStyle='#0b0f18';g.beginPath();g.arc(x-20,y+16,9,0,7);g.fill();g.beginPath();g.arc(x+20,y+16,9,0,7);g.fill();
    g.fillStyle=col[0];
    g.beginPath();if(g.roundRect)g.roundRect(x-30,y-10,60,24,8);else g.rect(x-30,y-10,60,24);g.fill();
    g.fillStyle=col[1];
    g.beginPath();if(g.roundRect)g.roundRect(x-18,y-20,34,14,6);else g.rect(x-18,y-20,34,14);g.fill();
    g.fillStyle='rgba(255,255,255,.75)';g.fillRect(x+26,y-4,4,8);
  };

  const draw=()=>{
    const sky=g.createLinearGradient(0,0,0,H);
    sky.addColorStop(0,'#101d33');sky.addColorStop(.5,'#243a58');sky.addColorStop(1,'#3d3556');
    g.fillStyle=sky;g.fillRect(0,0,W,H);
    g.fillStyle='rgba(255,214,120,.8)';g.beginPath();g.arc(560,52,24,0,7);g.fill();
    BASE.forEach((y,i)=>{
      g.fillStyle='#22283c';g.fillRect(0,y-110,W,120);
      g.fillStyle='#2f3652';g.fillRect(0,y-110,W,6);
      g.fillStyle='rgba(255,255,255,.20)';
      const off=(dist*10)%70;
      for(let x=-70;x<W+70;x+=70){g.beginPath();if(g.roundRect)g.roundRect(x-off,y-10,36,6,3);else g.rect(x-off,y-10,36,6);g.fill()}
    });
    obs.forEach(o=>{
      const y=BASE[o.l];
      g.fillStyle='#1b2133';g.beginPath();if(g.roundRect)g.roundRect(o.x-22,y-46,44,46,7);else g.rect(o.x-22,y-46,44,46);g.fill();
      g.fillStyle='#e2647a';g.fillRect(o.x-22,y-40,44,9);
      g.fillStyle='#ffd54a';g.fillRect(o.x-22,y-22,44,9);
    });
    cs.forEach(c=>{
      const y=BASE[c.l]-46;
      g.fillStyle='#ffd54a';g.beginPath();g.arc(c.x,y,9,0,7);g.fill();
      g.fillStyle='#fff6c2';g.beginPath();g.arc(c.x-2.5,y-2.5,3.4,0,7);g.fill();
      g.fillStyle='rgba(255,213,74,.22)';g.beginPath();g.arc(c.x,y,15,0,7);g.fill();
    });
    drawCar(0,['#c98f12','#ffd54a']);
    drawCar(1,['#1f6f8b','#5fd0e8']);
    g.fillStyle='rgba(255,255,255,.10)';g.fillRect(0,H/2-1,W,2);
    g.fillStyle='rgba(255,255,255,.35)';g.font='bold 13px sans-serif';g.textAlign='center';g.direction='rtl';
    g.fillText('الطريق اللي فوق',W-90,86);
    g.fillText('الطريق اللي تحت',W-90,384);
    if(over){
      g.fillStyle='rgba(8,10,20,.64)';g.fillRect(0,0,W,H);
      g.fillStyle='#ffd54a';g.font='bold 30px sans-serif';g.textAlign='center';g.direction='rtl';
      g.fillText('خبطت!',W/2,H/2-10);
      g.fillStyle='#fff';g.font='bold 20px sans-serif';
      g.fillText('وصلت '+Math.floor(dist)+' متر',W/2,H/2+26);
    }
  };

  const jump=i=>{
    if(over)return false;
    if(jy[i]<=0.5){vy[i]=-JUMP;return true}
    return false;
  };

  const reset=()=>{
    const oldC=document.getElementById('dlC');if(oldC)oldC.remove();
    jy=[0,0];vy=[0,0];obs=[];dist=0;spd=SPD0;over=false;msg='';spawn=1.1;hits=0;
    coins=0;cs=[];best0=best;
    upd();draw();
  };

  const showCard=()=>{
    const d=Math.floor(dist);
    const rec=(d>best0)?'🏆 رقم جديد':('لسه مش أحسن من '+best0);
    el.insertAdjacentHTML('afterbegin','<div class="panel" id="dlC" style="text-align:center;margin:0 auto 8px;max-width:400px">'+
      '<div style="font-size:17px;font-weight:700;margin-bottom:4px">خبطت! 💥</div>'+
      '<div style="font-size:13px;opacity:.9;margin-bottom:2px">وصلت '+d+' متر · كوينز '+coins+'</div>'+
      '<div style="font-size:13px;margin-bottom:8px">'+rec+'</div>'+
      '<button class="btn" id="dlSh" style="font-size:15px;padding:11px">شارك نتيجتك</button></div>');
    const sb=$('#dlSh',el);if(sb)sb.onclick=()=>{try{shareResult('duallane','وصلت '+d+' متر · كوينز '+coins+' في «الطريقين» 🚗')}catch(e){}};
  };

  const step=dt=>{
    if(over)return;
    dist+=spd*dt/10;
    spd=SPD0+dist*0.55;
    for(let i=0;i<2;i++){
      if(jy[i]>0||vy[i]<0){
        vy[i]+=GRAV*dt;jy[i]-=vy[i]*dt;
        if(jy[i]<=0){jy[i]=0;vy[i]=0}
      }
    }
    spawn-=dt;
    if(spawn<=0){
      spawn=Math.max(0.42,1.15-dist*0.0035);
      obs.push({x:W+40,l:Math.random()<0.5?0:1});
      if(dist>60&&Math.random()<0.35)obs.push({x:W+40+150,l:obs[obs.length-1].l?0:1});
      if(Math.random()<0.6)cs.push({x:W+40+(Math.random()<0.5?0:130),l:Math.random()<0.5?0:1});
    }
    cs.forEach(c=>{
      c.x-=spd*dt;
      if(!c.got&&Math.abs(c.x-96)<34&&jy[c.l]<52){c.got=true;coins++;beep(880,.07,'sine',.06)}
    });
    cs=cs.filter(c=>c.x>-60&&!c.got);
    obs.forEach(o=>{
      o.x-=spd*dt;
      if(!o.hit&&Math.abs(o.x-96)<40&&jy[o.l]<42){
        o.hit=true;hits++;
        over=true;msg='خبطت — دوس من جديد';
        if(dist>best){best=Math.floor(dist);store.set('dlbest',best)}
        showCard();
      }
    });
    obs=obs.filter(o=>o.x>-60);
    upd();draw();
  };

  const ptY=e=>{const r=cv.getBoundingClientRect();return (e.clientY-r.top)*H/r.height};
  cv.addEventListener('pointerdown',e=>{e.preventDefault();jump(ptY(e)<H/2?0:1)});
  $('#dlr',el).onclick=()=>reset();

  const stopL=every(24,()=>{step(0.024)});

  el.__dl={st:()=>({jy:jy.slice(),vy:vy.slice(),dist,spd,over,msg,best,obs:obs.map(o=>({x:o.x,l:o.l,hit:!!o.hit}))}),
    step:dt=>step(dt),jump:i=>jump(i),reset:()=>reset(),draw:()=>draw(),
    spawnAt:(x,l)=>{obs.push({x,l});return obs.length}};

  const cardEl=()=>document.getElementById('dlC');
  window.__dll={
    st:()=>({jy:jy.slice(),vy:vy.slice(),dist,spd,over,msg,best,best0,coins,
      obs:obs.map(o=>({x:o.x,l:o.l,hit:!!o.hit})),coinList:cs.map(c=>({x:c.x,l:c.l})),
      distText:($('#dlD',el)?$('#dlD',el).textContent:''),coinText:($('#dlF',el)?$('#dlF',el).textContent:''),
      bestText:($('#dlB',el)?$('#dlB',el).textContent:''),
      cardText:(cardEl()?cardEl().textContent:''),cardFirst:(cardEl()?el.firstElementChild===cardEl():false)}),
    step:dt=>step(dt),jump:i=>jump(i),reset:()=>reset(),draw:()=>draw(),
    spawnAt:(x,l)=>{obs.push({x,l});return obs.length},
    coinAt:(x,l)=>{cs.push({x,l});draw();return cs.length},
    share:()=>{const b=document.getElementById('dlSh');if(!b)return false;b.click();return true},
    cardText:()=>{const c=cardEl();return c?c.textContent:''},
    freeze:()=>{try{stopL()}catch(e){}},
    cardFirst:()=>{const c=cardEl();return !!c&&el.firstElementChild===c}
  };

  reset();
});
