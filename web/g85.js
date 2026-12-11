/* ===== لعبة السِت ===== */
add('set','لعبة السِت','🃏','ألعاب ذكاء','لاقي ٣ كروت كل صفة فيهم متشابهة أو مختلفة تماما — بمتتالي وتلميح كامل و٣ أوقات',el=>{
  const SH=['●','■','▲'],SHO=['○','□','△'],CL=['#e53935','#43a047','#7e57c2'];
  const TIMES=[[180,'هادي'],[120,'عادي'],[60,'سريع']];
  const isSet=(a,b,c)=>[0,1,2,3].every(k=>{const s=new Set([a[k],b[k],c[k]]);return s.size!==2});
  const findSet=(cards)=>{for(let i=0;i<cards.length;i++)for(let j=i+1;j<cards.length;j++)for(let k=j+1;k<cards.length;k++)if(isSet(cards[i],cards[j],cards[k]))return[i,j,k];return null};
  let GEN=0;
  const start=()=>{const my=++GEN;
    let TL0=store.get('settime',120);if(![180,120,60].includes(TL0))TL0=120;
    const deck=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)for(let d=0;d<3;d++)deck.push([a,b,c,d]);deck.sort(()=>Math.random()-.5);
    let table=[],found=0,pts=0,combo=0,bestcombo=0,comboLeft=0,tl=TL0,sel=[],msg='',best=store.get('setbestp',0),over=false,hint=[],flash=[];
    const best0=best;
    const fill=()=>{while(table.length<12&&deck.length)table.push(deck.pop());while(!findSet(table)&&deck.length){table.push(deck.pop(),deck.pop(),deck.pop())}};
    fill();
    const cardHtml=(c,i)=>{const[s,col,n,f]=c;const ch=(f===1?SHO:SH)[s];const hl=hint.includes(i),on=sel.includes(i)||hl,wr=flash.includes(i);
      const oc=wr?'#ef5350':hl?'#4fc3f7':'#ffd54a';
      return`<button data-i="${i}" class="btn alt" style="aspect-ratio:3/4;padding:2px;font-size:19px;line-height:1.1;color:${CL[col]};opacity:${f===2?.55:1};${(on||wr)?'outline:3px solid '+oc+';background:'+(wr?'#4a1c1c':'#37474f')+';':''}">${Array(n+1).fill(ch).join('<br>')}</button>`};
    const draw=()=>{
      el.innerHTML=`<div class="panel row" style="justify-content:space-around"><span>سِت <b class="gold big">${found}</b></span><span>نقاط <b class="gold big">${pts}</b></span><span>الوقت <b class="gold big" id="tm">${tl}</b></span><span>الأفضل <b class="gold big">${best}</b></span></div>
      <div style="height:6px;background:#ffffff22;border-radius:3px;overflow:hidden;margin:0 2px 6px"><div id="tb" style="height:100%;width:${Math.max(0,Math.min(100,tl/TL0*100)).toFixed(1)}%;background:${tl/TL0<=0.2?'#ef5350':'#ffd54a'};transition:width .3s"></div></div>
      ${over?`<div class="panel pop" style="text-align:center"><div class="big good">خلص الوقت! ${pts} نقطة من ${found} سِت</div><div class="muted">أطول متتالي ${bestcombo}</div><div style="margin-top:4px;font-weight:800">${pts>best0?'🏆 رقم جديد':(best0>0?('لسه مش أحسن من '+best0):'لسه مفيش رقم')}</div><button class="btn" id="nw" style="margin-top:8px">العب تاني</button><button class="btn alt" id="sh" style="margin-top:8px;width:100%">شارك نتيجتك</button></div>`:''}
      <div class="row" style="margin:0 0 4px">${TIMES.map(([v,t])=>`<button class="btn sm" data-t="${v}" style="margin:2px;color:#fff;background:${TL0===v?'#5e35b1':'#241640'};box-shadow:${TL0===v?'inset 0 0 0 2px #b39ddb':'0 3px 0 #12082a'}">${t}</button>`).join('')}</div>
      <div class="row" style="justify-content:center"><button class="btn sm" id="ht" style="color:#fff;background:#2f6f8f;box-shadow:0 3px 0 #16303c">تلميح (-5 ثواني)</button></div>
      ${combo>1?`<p class="muted" style="text-align:center;margin:0 0 4px">متتالي ×${combo} · فاضل ${comboLeft} ثانية</p>`:''}
      <div dir="ltr" style="display:grid;grid-template-columns:repeat(${table.length>12?5:4},minmax(0,1fr));gap:5px;max-width:340px;margin:0 auto">${table.map(cardHtml).join('')}</div>
      <p class="muted" style="text-align:center" id="mg">${msg||'اختار ٣ كروت'}</p>`;
      $$('[data-i]',el).forEach(b=>listen(b,'click',()=>pick(+b.dataset.i)));
      $$('[data-t]',el).forEach(b=>listen(b,'click',()=>{store.set('settime',+b.dataset.t);start()}));
      const nw=$('#nw');if(nw)listen(nw,'click',()=>start());
      const shb=$('#sh');if(shb)listen(shb,'click',()=>{try{shareResult('set','جبت '+found+' سِت و'+pts+' نقطة في «لعبة السِت» 🃏')}catch(e){}});
      const ht=$('#ht');if(ht)listen(ht,'click',()=>{if(over)return;const s=findSet(table);if(s){hint=[s[0],s[1],s[2]];tl=Math.max(1,tl-5);msg='التلاتة دول سِت';beep(520,.05);draw()}})};
    const stop=every(1000,()=>{if(my!==GEN||over)return;tl--;
      if(comboLeft>0){comboLeft--;if(comboLeft===0){combo=0;draw();return}}
      const t=$('#tm');if(t)t.textContent=tl;
      const tb=$('#tb');if(tb){const pc2=Math.max(0,Math.min(100,tl/TL0*100));tb.style.width=pc2.toFixed(1)+'%';tb.style.background=pc2<=20?'#ef5350':'#ffd54a'}
      if(tl<=0)end()});
    const end=()=>{if(over)return;over=true;stop();
      if(pts>best){best=pts;store.set('setbestp',pts)}
      beep(700,.3);draw()};
    const pick=(i)=>{if(over)return;
      if(sel.includes(i)){sel=sel.filter(x=>x!==i);draw();return}
      sel.push(i);hint=[];if(sel.length<3){draw();return}
      const cs=sel.map(k=>table[k]);
      if(isSet(cs[0],cs[1],cs[2])){
        combo=comboLeft>0?combo+1:1;if(combo>bestcombo)bestcombo=combo;comboLeft=5;
        const gain=Math.min(combo,5);pts+=gain;found++;
        msg='سِت! <span dir="ltr">+'+gain+'</span>'+(combo>1?' · متتالي ×'+combo:'');
        beep(700+Math.min(combo,4)*80,.08);
        const rm=sel.slice().sort((a,b)=>b-a);rm.forEach(k=>table.splice(k,1));
        sel=[];fill();
        if(!findSet(table)&&!deck.length){draw();end();return}
      } else {flash=sel.slice();msg='مش سِت · جرّب تاني';beep(200,.08);draw();
        later(600,()=>{if(my!==GEN||over)return;flash=[];sel=[];draw()});return}
      draw()};
    window.__setx={
      st:()=>({cards:table.map(c=>c.slice()),found,pts,combo,bestcombo,comboLeft,tl,tl0:TL0,over,best0,best,
        sel:sel.slice(),flash:flash.slice(),hint:hint.slice(),msg,
        cardText:(()=>{const p2=el.querySelector('.panel.pop');return p2?p2.textContent:''})(),
        bar:(()=>{const b=$('#tb');return b?b.style.width:''})(),
        barColor:(()=>{const b=$('#tb');return b?b.style.background:''})(),
        n:table.length}),
      pick:i=>{pick(i);return true},
      pickSet:()=>{const f=findSet(table);if(!f)return false;pick(f[0]);pick(f[1]);pick(f[2]);return true},
      pickWrong:()=>{const n=table.length;
        for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)
          if(!isSet(table[i],table[j],table[k])){pick(i);pick(j);pick(k);return true}
        return false},
      setTime:v=>{tl=v;draw();return tl},
      hintBtn:()=>{const b=$('#ht');if(b){b.click();return true}return false},
      endNow:()=>{end();return true},
      dismiss:()=>{const b=$('#nw');if(b){b.click();return true}return false},
      cardText:()=>{const p2=el.querySelector('.panel.pop');return p2?p2.textContent:''},
      share:()=>{const b=$('#sh');if(b){b.click();return true}return false},
      restart:()=>{start();return true},
      freeze:()=>{stop();return true}};
    window.__set=()=>({cards:()=>table.map(c=>c.slice()),find:()=>findSet(table),sel:()=>sel.slice(),hint:()=>hint.slice(),
      found:()=>found,pts:()=>pts,combo:()=>combo,bestcombo:()=>bestcombo,comboLeft:()=>comboLeft,time:()=>tl,tl0:()=>TL0,over:()=>over,
      best:()=>store.get('setbestp',0),pick,endNow:()=>{end()},deckLeft:()=>deck.length,freeze:()=>{stop()}});
    draw()};
  start();
});
