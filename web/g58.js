/* ===== يازي (5 زهرات) ===== */
add('yahtzee','يازي (5 زهرات)','🎲','ألعاب حظ','لف 5 زهرات 3 مرات واختار أحسن خانة',el=>{
  const cnt=d=>{const c=[0,0,0,0,0,0,0];d.forEach(x=>c[x]++);return c};
  const sum=d=>d.reduce((a,b)=>a+b,0);
  const straight=(d,n)=>{const s=new Set(d);for(let a=1;a+n-1<=6;a++){let ok=true;for(let k=0;k<n;k++)if(!s.has(a+k))ok=false;if(ok)return true}return false};
  const CATS=[['1','الآحاد',d=>cnt(d)[1]*1],['2','الاتنينات',d=>cnt(d)[2]*2],['3','التلاتات',d=>cnt(d)[3]*3],['4','الأربعات',d=>cnt(d)[4]*4],['5','الخمسات',d=>cnt(d)[5]*5],['6','الستات',d=>cnt(d)[6]*6],
    ['k3','3 متشابهين',d=>cnt(d).some(x=>x>=3)?sum(d):0],['k4','4 متشابهين',d=>cnt(d).some(x=>x>=4)?sum(d):0],['fh','فول هاوس (3 و 2)',d=>{const c=cnt(d).filter(x=>x);return c.includes(3)&&c.includes(2)?25:0}],['s4','تتابع 4',d=>straight(d,4)?30:0],['s5','تتابع 5',d=>straight(d,5)?40:0],['y','يازي (5 متشابهين)',d=>cnt(d).some(x=>x===5)?50:0],['ch','أي حاجة (مجموع)',d=>sum(d)]];
  const PIPS={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};
  const CW=340,CH=110,DS=56,GP=(CW-5*DS)/6;
  const dx=i=>GP+i*(DS+GP);
  const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
  const start=()=>{
    let dice=[1,1,1,1,1],held=[0,0,0,0,0],rolls=0,sc={},msg='',shake=0,faces=[1,1,1,1,1],hintUsed=false,hinted=null,yzBonus=0;
    el.innerHTML='<div id="yzcard" class="panel pop" style="display:none"></div><div id="ydw" style="display:flex;justify-content:center"><canvas id="ydc" width="340" height="110" style="width:100%;max-width:340px;height:auto;display:block;touch-action:manipulation"></canvas></div><div id="yui"></div>';
    const cv=$('#ydc',el),cx=cv.getContext('2d');
    const paint=()=>{cx.clearRect(0,0,CW,CH);const fl=cx.createLinearGradient(0,0,0,CH);fl.addColorStop(0,'#14693a');fl.addColorStop(1,'#0b4527');cx.fillStyle=fl;rr(cx,2,2,CW-4,CH-4,16);cx.fill();cx.strokeStyle='#5a3a14';cx.lineWidth=4;cx.stroke();
      for(let i=0;i<5;i++){const h=held[i]&&rolls,x=dx(i),y=h?14:30,tilt=shake&&!held[i]?Math.sin(shake*1.7+i*2)*0.25:0,v=shake&&!held[i]?faces[i]:dice[i];
        cx.save();cx.translate(x+DS/2,y+DS/2+(shake&&!held[i]?Math.cos(shake*2+i)*5:0));cx.rotate(tilt);
        cx.fillStyle='rgba(0,0,0,.35)';rr(cx,-DS/2+3,-DS/2+(h?12:5),DS,DS,11);cx.fill();
        const g=cx.createLinearGradient(0,-DS/2,0,DS/2);g.addColorStop(0,'#fffef6');g.addColorStop(1,'#d9d3bd');cx.fillStyle=g;rr(cx,-DS/2,-DS/2,DS,DS,11);cx.fill();
        cx.lineWidth=h?4:1.5;cx.strokeStyle=h?'#ffc928':'#8d866d';cx.stroke();
        if(!rolls){cx.fillStyle='#555';cx.font='bold 30px sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.direction='ltr';cx.fillText('?',0,2)}
        else PIPS[v].forEach(p=>{cx.fillStyle=v===1?'#c62828':'#1b1b1b';cx.beginPath();cx.arc(p[0]*14,p[1]*14,v===1?8:5.2,0,7);cx.fill();cx.fillStyle='rgba(255,255,255,.35)';cx.beginPath();cx.arc(p[0]*14-1.5,p[1]*14-1.5,1.6,0,7);cx.fill()});
        cx.restore();
        if(h){cx.fillStyle='#ffc928';cx.font='bold 11px sans-serif';cx.textAlign='center';cx.direction='ltr';cx.fillText('HOLD',x+DS/2,CH-6)}}};
    const hit=e=>{if(!rolls||shake)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*CW/r.width,y=(e.clientY-r.top)*CH/r.height;
      for(let i=0;i<5;i++)if(x>=dx(i)-6&&x<=dx(i)+DS+6&&y>=8&&y<=CH-4){held[i]^=1;paint();return}};
    listen(cv,'click',hit);
    paint();
    const r=()=>1+Math.floor(Math.random()*6);
    const upper=()=>{let u=0;'123456'.split('').forEach(k=>{if(sc[k]!=null)u+=sc[k]});return u};
    const upLeft=()=>'123456'.split('').some(k=>sc[k]==null);
    const done=()=>Object.keys(sc).length===CATS.length;
    const total=()=>{let t=0;CATS.forEach(c=>{if(sc[c[0]]!=null)t+=sc[c[0]]});return t+(upper()>=63?35:0)+yzBonus};
    const bonusLine=()=>{const u=upper();if(u>=63)return 'خدت مكافأة 35';if(!upLeft())return 'فاتتك مكافأة 35';return 'فاضل '+(63-u)+' عشان تاخد مكافأة 35'};
    const showCard=()=>{const c=$('#yzcard',el);if(!c)return;
      const t=total(),best=store.get('yzbest',0)||0,rec=t>best;if(rec)store.set('yzbest',t);
      c.style.display='';
      c.innerHTML='<div style="padding:10px;text-align:center">'
        +'<div class="muted" style="font-size:13px">خلصت الورقة</div>'
        +'<div class="big good" style="font-size:26px;margin-top:2px">'+t+' نقطة</div>'
        +'<div class="muted" style="font-size:12.5px;margin-top:4px">الجزء العلوي '+upper()+' · '+'مكافأة 35: '+(upper()>=63?'خدتها':'لأ')+(yzBonus?' · يازي زيادة +'+yzBonus:'')+'</div>'
        +'<div class="muted" style="font-size:12.5px;margin-top:2px">'+(rec?'رقم جديد: '+t:'أحسن نتيجة: '+best)+'</div>'
        +'<div class="row" style="gap:8px;margin-top:9px">'
        +'<button class="btn" id="yznw" style="flex:1 1 0;white-space:nowrap;font-size:14px">العب تاني</button>'
        +'<button class="btn alt" id="yzsh" style="flex:1 1 0;white-space:nowrap;font-size:14px">شارك نتيجتك</button></div></div>';
      const nb=$('#yznw',el);if(nb)nb.onclick=()=>start();
      const sb=$('#yzsh',el);if(sb)sb.onclick=()=>shareResult('yahtzee','يازي · خلصت الورقة بـ '+t+' نقطة');
      try{c.scrollIntoView({block:'center'})}catch(e){}
    };
    const draw=()=>{const isDone=done();
      $('#ydw',el).style.display=isDone?'none':'flex';
      if(isDone){
        $('#yui',el).innerHTML='<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px">'+CATS.map(c=>'<button class="btn alt" style="font-size:13px;opacity:.75" disabled>'+c[1]+': '+(sc[c[0]]==null?0:sc[c[0]])+'</button>').join('')+'</div>';
        showCard();
        return}
      const c2=$('#yzcard',el);if(c2){c2.style.display='none';c2.innerHTML=''}
      $('#yui',el).innerHTML='<div class="panel row" style="justify-content:space-around"><span>المجموع <b class="gold big">'+total()+'</b></span><span>رميات <b class="gold big">'+rolls+'/3</b></span></div>'
      +'<div class="muted" style="text-align:center;font-size:12.5px;margin-top:-2px">الجزء العلوي '+upper()+' من 63 · '+bonusLine()+'</div>'
      +(yzBonus?'<div style="text-align:center;font-size:13px;margin-top:2px;color:#ffd166">يازي زيادة <b>+'+yzBonus+'</b></div>':'')
      +'<p class="muted" style="text-align:center">'+(msg?msg:(rolls?'دوس على الزهرة في الترابيزة عشان تثبّتها':''))+'</p>'
      +'<div class="row" style="justify-content:center;gap:8px"><button class="btn" id="ro" style="flex:2 1 0;white-space:nowrap;font-size:15px;margin:0" '+(rolls>=3?'disabled':'')+'>لف ('+(3-rolls)+')</button><button class="btn alt" id="yh" style="flex:1 1 0;white-space:nowrap;font-size:14px;margin:0" '+((hintUsed||!rolls)?'disabled':'')+'>'+(hintUsed?'استخدمت اللمحة':'أحسن خانة')+'</button></div>'
      +'<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin-top:8px">'+CATS.map(c=>{const used=sc[c[0]]!=null;const ring=hinted===c[0]?'box-shadow:0 0 0 3px #1b1236,0 0 0 6px #ffc928;':'';return '<button class="btn '+(used?'alt':'')+'" style="font-size:13px;'+ring+(used?'opacity:.6':'')+'" data-c="'+c[0]+'" '+(used||!rolls?'disabled':'')+'>'+c[1]+': '+(used?sc[c[0]]:(rolls?'+'+c[2](dice):'—'))+'</button>'}).join('')+'</div>';
      listen($('#ro'),'click',roll);
      listen($('#yh'),'click',hint);
      $$('[data-c]',el).forEach(b=>listen(b,'click',()=>pick(b.dataset.c)));
      if(hinted){const hb=$('[data-c="'+hinted+'"]',el);if(hb){try{hb.scrollIntoView({block:'center'})}catch(e){}}}};
    const roll=()=>{if(rolls>=3)return;hinted=null;dice=dice.map((v,i)=>held[i]&&rolls?v:r());rolls++;msg='';beep(400,.05);shake=14;draw();paint();const tk=()=>{shake--;faces=faces.map(()=>r());if(shake>0)later(45,tk);paint()};later(45,tk)};
    const isYz=d=>d.every(x=>x===d[0]);
    const pick=k=>{if(!rolls||sc[k]!=null)return;
      const nm=CATS.find(c=>c[0]===k)[1],five=isYz(dice),yUsed=sc['y']!=null;
      sc[k]=CATS.find(c=>c[0]===k)[2](dice);
      let extra='';
      if(five&&yUsed){yzBonus+=100;extra=' · يازي زيادة +100'}
      else if(five){extra=' · يازي!'}
      rolls=0;held=[0,0,0,0,0];dice=[1,1,1,1,1];shake=0;hinted=null;
      msg='تم تسجيل '+nm+extra;beep(five?880:620,.05);draw();paint()};
    const hint=()=>{if(hintUsed||!rolls||done())return false;
      let bk=null,bv=-1;CATS.forEach(c=>{if(sc[c[0]]!=null)return;const v=c[2](dice);if(v>bv){bv=v;bk=c[0]}});
      if(!bk)return false;
      hintUsed=true;hinted=bk;msg='أحسن خانة دلوقتي: '+CATS.find(c=>c[0]===bk)[1];beep(760,.05);draw();return true};
    window.__yz=()=>({roll,hold:i=>{held[i]=1;paint()},held:()=>held,shaking:()=>shake,pick,total,dice:()=>dice,rolls:()=>rolls,sc:()=>sc,CATS:CATS.map(c=>c[0]),score:(k,d)=>CATS.find(c=>c[0]===k)[2](d),
      hint,hintUsed:()=>hintUsed,hinted:()=>hinted,upper,done,bonus:()=>yzBonus,setDice:d=>{dice=d.slice();rolls=Math.max(1,rolls);draw();paint()},card:()=>{const c=$('#yzcard',el);return !!(c&&c.style.display!=='none')},
      cardText:()=>{const c=$('#yzcard',el);return c?c.textContent.replace(/\s+/g,' ').trim():''}});
    draw()};
  start();
});
