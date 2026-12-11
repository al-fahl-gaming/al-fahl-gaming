/* ===== لعبة سيجة ===== */
add('seega','سيجة','⚫','ألعاب ذكاء','السيجة المصرية على لوح 5×5: 10 قطع لكل واحد والصف اللي في النص فاضي. حرّك قطعة خطوة واحدة، ولو حصرت قطعة الخصم بين قطعتين تاكلها. القطعة اللي في نص اللوح مش بتتاكل. اللي ياكل كل قطع الخصم أو يقفل عليه الحركات يكسب',el=>{
  const N=5,S=66,BX=155,BY=52;
  const I=(r,c)=>r*N+c;
  const inb=(r,c)=>r>=0&&r<N&&c>=0&&c<N;
  const DIRS=[[-1,0],[1,0],[0,-1],[0,1]];
  const P=1,B=2;
  let bd=new Array(N*N).fill(0);
  let turn=P,sel=-1,over=false,msg='',busy=false,noCap=0,lastMv=null,wins=store.get('sgwin',0)||0,flash=[];
  let cardShown=false,cardInfo=null;
  const plQ=n=>n===0?'ولا قطعة':n===1?'قطعة واحدة':n===2?'قطعتين':(n<=10?n+' قطع':n+' قطعة');
  const plM=n=>n===0?'ولا مرة':n===1?'مرة واحدة':n===2?'مرتين':(n<=10?n+' مرات':n+' مرة');

  const cnt=(b,s)=>{let n=0;for(let i=0;i<b.length;i++)if(b[i]===s)n++;return n};
  const pl=(n,one,two,many)=>n===1?one:n===2?two:n+' '+many;
  const legal=(b,s)=>{
    const out=[];
    for(let i=0;i<N*N;i++){
      if(b[i]!==s)continue;
      const r=(i/N)|0,c=i%N;
      for(let k=0;k<4;k++){
        const nr=r+DIRS[k][0],nc=c+DIRS[k][1];
        if(inb(nr,nc)&&b[I(nr,nc)]===0)out.push([i,I(nr,nc)]);
      }
    }
    return out;
  };
  const capsFor=(b,s,to)=>{
    const tr=(to/N)|0,tc=to%N,opp=3-s,out=[];
    for(let k=0;k<4;k++){
      const r1=tr+DIRS[k][0],c1=tc+DIRS[k][1],r2=tr+2*DIRS[k][0],c2=tc+2*DIRS[k][1];
      if(inb(r1,c1)&&inb(r2,c2)&&b[I(r1,c1)]===opp&&b[I(r2,c2)]===s&&I(r1,c1)!==12)out.push(I(r1,c1));
    }
    return out;
  };
  const doMove=(b,s,from,to)=>{
    const nb=b.slice();
    nb[to]=s;nb[from]=0;
    const caps=capsFor(nb,s,to);
    for(let i=0;i<caps.length;i++)nb[caps[i]]=0;
    return {b:nb,caps};
  };
  const evalB=(b,s)=>{
    const o=3-s;
    return (cnt(b,s)-cnt(b,o))*12+(legal(b,s).length-legal(b,o).length)*1.5;
  };
  const botPick=()=>{
    const mine=legal(bd,B);
    if(!mine.length)return null;
    let bestV=-1e9,best=mine[0];
    for(let i=0;i<mine.length;i++){
      const a=doMove(bd,B,mine[i][0],mine[i][1]);
      let v=evalB(a.b,B)+a.caps.length*7;
      const rep=legal(a.b,P);
      if(!rep.length)v+=100;
      else{
        let worst=1e9;
        for(let j=0;j<rep.length;j++){
          const b2=doMove(a.b,P,rep[j][0],rep[j][1]);
          const v2=evalB(b2.b,B)-b2.caps.length*7;
          if(v2<worst)worst=v2;
        }
        v=Math.min(v,worst);
      }
      if(v>bestV){bestV=v;best=mine[i]}
    }
    return best;
  };

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 6px;font-size:13px;text-align:center;padding:8px 6px">
    <span style="white-space:nowrap">قطعك <b class="gold" id="sga" style="font-size:18px">10</b></span>
    <span style="white-space:nowrap">الخصم <b id="sgb" style="font-size:18px">10</b></span>
    <span style="white-space:nowrap">انتصارات <b id="sgw" style="font-size:18px">0</b></span></div>
  <div class="row"><canvas id="sgc" width="640" height="420" style="width:100%;max-width:400px;display:block;margin:0 auto;background:#1a1029;border-radius:14px;touch-action:none;box-shadow:0 10px 24px #0006"></canvas></div>
  <div class="row" style="max-width:400px;margin:8px auto 0"><button class="btn alt" id="sgr" style="width:100%;font-size:18px;padding:13px">🔄 من جديد</button></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="sgm"></div>`;
  const cv=$('#sgc',el),g=cv.getContext('2d');

  const upd=()=>{
    const a=$('#sga',el);if(a)a.textContent=cnt(bd,P);
    const b=$('#sgb',el);if(b)b.textContent=cnt(bd,B);
    const c=$('#sgw',el);if(c)c.textContent=wins;
    const d=$('#sgm',el);if(d)d.textContent=msg;
  };

  const cellXY=i=>{const r=(i/N)|0,c=i%N;return {x:BX+c*S+S/2,y:BY+r*S+S/2}};

  const draw=()=>{
    const bg=g.createLinearGradient(0,0,0,420);
    bg.addColorStop(0,'#1d1230');bg.addColorStop(1,'#2b1a45');
    g.fillStyle=bg;g.fillRect(0,0,640,420);
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){
      const x=BX+c*S,y=BY+r*S;
      const v=bd[I(r,c)];
      g.fillStyle=(r+c)%2?'#241636':'#2c1b45';
      g.beginPath();
      if(g.roundRect)g.roundRect(x+3,y+3,S-6,S-6,10);else g.rect(x+3,y+3,S-6,S-6);
      g.fill();
      g.strokeStyle='rgba(255,255,255,.07)';g.lineWidth=2;g.stroke();
      if(v===0)continue;
      const cx=x+S/2,cy=y+S/2,rad=S*0.33;
      const fl=flash.find(f=>f.i===I(r,c));
      const pl=fl?fl.t/260:0;
      g.save();
      if(v===P){
        const gr=g.createRadialGradient(cx-rad*.35,cy-rad*.4,rad*.2,cx,cy,rad*1.15);
        gr.addColorStop(0,'#ffe9a8');gr.addColorStop(1,'#d79b1c');
        g.fillStyle=gr;
      }else{
        const gr=g.createRadialGradient(cx-rad*.35,cy-rad*.4,rad*.2,cx,cy,rad*1.15);
        gr.addColorStop(0,'#b9a6ff');gr.addColorStop(1,'#5b3fc0');
        g.fillStyle=gr;
      }
      g.beginPath();g.arc(cx,cy,rad*(1+pl*0.25),0,7);g.fill();
      g.strokeStyle=v===P?'#8a5f05':'#33206e';g.lineWidth=3;g.stroke();
      if(fl){g.strokeStyle='rgba(255,120,120,'+(0.75*(1-pl))+')';g.lineWidth=4;g.beginPath();g.arc(cx,cy,rad*1.4*(1+pl),0,7);g.stroke();}
      g.restore();
      if(sel===I(r,c)){
        g.strokeStyle='#ffd54a';g.lineWidth=4;
        g.beginPath();g.arc(cx,cy,rad+7,0,7);g.stroke();
      }
    }
    if(lastMv){
      const a=cellXY(lastMv[0]),b=cellXY(lastMv[1]);
      g.strokeStyle='rgba(255,213,74,.5)';g.lineWidth=5;g.lineCap='round';
      g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();
      g.fillStyle='rgba(255,213,74,.85)';
      g.beginPath();g.arc(b.x,b.y,5,0,7);g.fill();
    }
    const label=(txt,col)=>{
      g.fillStyle='rgba(18,10,30,.92)';
      g.beginPath();if(g.roundRect)g.roundRect(320-118,4,236,40,20);else g.rect(320-118,4,236,40);g.fill();
      g.fillStyle=col;g.font='bold 21px sans-serif';g.textAlign='center';g.direction='rtl';
      g.fillText(txt,320,31);
    };
    if(over&&!cardShown)label(msg&&msg.indexOf('كسبت')>=0?'كسبت!':'خسرت','#ffd54a');
    else if(turn===B)label('دور الخصم…','#b9a6ff');
    else if(sel>=0)label('اختار مربع فاضي','#8fe6b0');
    else label('دورك — حرّك قطعة','#ffd54a');
  };

  const showCard=(win,how)=>{
    if(cardShown)return;
    cardShown=true;
    const o=$('#sgCard',el);if(o)o.remove();
    const t=how==='draw'?'تعادل':(win?'كسبت!':'خسرت');
    const l1=how==='cap'?(win?'أكلت كل قطع الخصم':'الخصم أكل كل قطعك')
            :how==='block'?(win?'قفلت على الخصم كل الحركات':'مفيش ولا حركة ليك')
            :'60 نقلة من غير أكل — تعادل';
    const l2='قطعك اللي فضلت: '+plQ(cnt(bd,P));
    const l3='قطع الخصم اللي فضلت: '+plQ(cnt(bd,B));
    const l4='كسبت على الكمبيوتر '+plM(wins)+' لحد دلوقتي';
    cardInfo={t:t,l1:l1,l2:l2,l3:l3,l4:l4,s:l1+' · '+l2+' · '+l3+' · '+l4};
    const d=document.createElement('div');
    d.id='sgCard';d.className='panel';
    d.style.cssText='margin:0 0 8px;text-align:center;padding:12px 8px';
    d.innerHTML='<div style="font-size:20px;font-weight:800;color:'+(how==='draw'?'#ffd54a':(win?'#69f0ae':'#ff8a80'))+'">'+t+'</div>'
      +'<div style="font-size:15px;margin-top:6px">'+l1+'</div>'
      +'<div style="font-size:13.5px;margin-top:3px">'+l2+'</div>'
      +'<div style="font-size:13.5px;margin-top:2px">'+l3+'</div>'
      +'<div style="font-size:12.5px;color:#bda9ff;margin-top:3px">'+l4+'</div>'
      +'<div style="display:flex;gap:8px;margin-top:12px">'
      +'<button class="btn" id="sgA" style="flex:1 1 0;white-space:nowrap;font-size:15px;padding:11px">العب تاني</button>'
      +'<button class="btn alt" id="sgSh" style="flex:1 1 0;white-space:nowrap;font-size:14px;padding:11px">شارك نتيجتك</button>'
      +'</div>';
    el.insertBefore(d,el.firstChild);
    const a=$('#sgA',el);if(a)a.onclick=()=>reset();
    const sh=$('#sgSh',el);if(sh)sh.onclick=()=>shareResult('seega','سيجة · '+cardInfo.s);
  };

  const finishDraw=()=>{over=true;busy=false;msg='تعادل — 60 نقلة من غير أكل';upd();draw();showCard(false,'draw')};

  const finish=(winner,how)=>{
    over=true;busy=false;turn=winner;
    if(winner===P){
      wins++;store.set('sgwin',wins);
      msg=how==='cap'?'كسبت! أكلت كل قطع الخصم':'كسبت! قفلت على الخصم كل الحركات';
    }else msg=how==='cap'?'خسرت — الخصم أكل كل قطعك':'خسرت — مفيش ولا حركة ليك';
    upd();draw();
    showCard(winner===P,how);
  };

  const afterMove=(s,caps)=>{
    if(caps.length)noCap=0;else noCap++;
    if(cnt(bd,3-s)===0){finish(s,'cap');return true}
    if(!legal(bd,3-s).length){finish(s,'block');return true}
    if(noCap>=60){finishDraw();return true}
    turn=3-s;busy=(turn===B);
    return false;
  };

  const playHuman=(from,to)=>{
    const r=doMove(bd,P,from,to);
    bd=r.b;
    r.caps.forEach(i=>flash.push({i,t:260}));
    lastMv=[from,to];sel=-1;
    msg=r.caps.length?'أكلت '+pl(r.caps.length,'قطعة','قطعتين','قطع'):'تمام — دور الخصم';
    upd();draw();
    if(afterMove(P,r.caps)){upd();draw();return}
    upd();draw();
    setTimeout(()=>{
      if(over)return;
      const mv=botPick();
      if(!mv){finish(P,'block');return}
      const b2=doMove(bd,B,mv[0],mv[1]);
      bd=b2.b;
      b2.caps.forEach(i=>flash.push({i,t:260}));
      lastMv=[mv[0],mv[1]];
      msg=b2.caps.length?'الخصم أكل '+pl(b2.caps.length,'قطعة','قطعتين','قطع'):'دورك';
      upd();draw();
      if(afterMove(B,b2.caps)){upd();draw();return}
      upd();draw();
    },430);
  };

  const tapCell=(i)=>{
    if(over||busy||turn!==P)return;
    if(i<0||i>=N*N)return;
    if(sel>=0){
      const r=(sel/N)|0,c=sel%N,tr=(i/N)|0,tc=i%N;
      if(Math.abs(r-tr)+Math.abs(c-tc)===1&&bd[i]===0){playHuman(sel,i);return}
      if(bd[i]===P){sel=i;draw();return}
      sel=-1;draw();return;
    }
    if(bd[i]===P){sel=i;draw();return}
    msg='اختار قطعة من قطعك الأول';upd();
  };

  const reset=()=>{
    bd=new Array(N*N).fill(0);
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){
      if(r<2)bd[I(r,c)]=P;
      else if(r>2)bd[I(r,c)]=B;
    }
    turn=P;sel=-1;over=false;busy=false;noCap=0;lastMv=null;flash=[];msg='دورك — دوس على قطعة من قطعك الدهبي';cardShown=false;const oc=$('#sgCard',el);if(oc)oc.remove();
    upd();draw();
  };

  const ptOf=e=>{const r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*640/r.width,y:(e.clientY-r.top)*420/r.height}};
  cv.addEventListener('pointerdown',e=>{
    e.preventDefault();
    const p=ptOf(e);
    const c=Math.floor((p.x-BX)/S),r=Math.floor((p.y-BY)/S);
    if(!inb(r,c))return;
    tapCell(I(r,c));
  });
  $('#sgr',el).onclick=()=>reset();

  every(70,()=>{
    if(flash.length){flash.forEach(f=>f.t-=70);flash=flash.filter(f=>f.t>0);draw()}
  });

  el.__sg={card:()=>{const c=document.getElementById('sgCard');return c?c.textContent:''},st:()=>({bd:bd.slice(),turn,sel,over,busy,msg,wins,noCap,legal:legal(bd,turn).length}),
    end:(w,h)=>{finish(w===true?P:B,h||'cap');return true},endDraw:()=>{finishDraw();return true},
    tap:(r,c)=>tapCell(I(r,c)),
    reset:()=>reset(),
    setBoard:a=>{bd=a.slice();over=false;busy=false;sel=-1;lastMv=null;noCap=0;turn=P;upd();draw()},
    bot:()=>botPick(),
    play:(from,to)=>playHuman(from,to),
    draw:()=>draw(), upd:()=>upd(),
    setTurn:t=>{turn=t;busy=(t===B)},
    setWins:v=>{wins=v;store.set('sgwin',v);upd()}};
  window.__sg=el.__sg;

  reset();
});
