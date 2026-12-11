/* ===== رتّب الأعداد العشرية ===== */
add('decimals','رتّب الأعداد العشرية','🔢','ألعاب ذكاء','دوس على الأعداد العشرية من الأصغر للأكبر. فخ: ٠٫٩ أكبر من ٠٫٠٩٩! ٨ جولات',el=>{
  const R=n=>Math.floor(Math.random()*n);
  const gen=q=>{const n=4+Math.min(2,Math.floor(q/3));const s=new Set();while(s.size<n){const dg=1+R(3);const v=Math.round(Math.random()*(q<3?3:q<6?10:30)*Math.pow(10,dg))/Math.pow(10,dg);if(v>0)s.add(v)}
    const a=[...s].sort(()=>Math.random()-.5);return {a,sorted:[...a].sort((x,y)=>x-y)}};
  const fmt=v=>String(v).replace('.','٫');
  const cell=(d,hot)=>`<div style="color:${hot};font-size:15px">${d}</div>`;
  const tableHTML=c=>{const n=c.sorted.length;const rows=[];
    c.sorted.forEach((v,i)=>{const sp=String(v).split('.');const ip=sp[0],fp=sp[1]||'';const hot=i===0?'#69f0ae':i===n-1?'#ffd54f':'#e8e3ff';
      rows.push(`<div style="font-size:11px;color:${hot}">${i+1}</div><div style="color:${hot};font-size:15px;font-weight:bold">${ip}</div>`+
        [0,1,2].map(k=>cell(fp[k]||'·',fp[k]?hot:'#4a3d6e')).join(''))});
    return `<div style="font-size:11px;color:#8f86b8;text-align:center;margin-bottom:6px">الترتيب الصح من فوق لتحت</div>
      <div style="display:grid;grid-template-columns:22px repeat(4,minmax(0,1fr));gap:4px;direction:rtl;align-items:center;text-align:center">
      <div></div><div style="font-size:10px;color:#8f86b8">صحيح</div><div dir="ltr" style="font-size:10px;color:#8f86b8">0.1</div><div dir="ltr" style="font-size:10px;color:#8f86b8">0.01</div><div dir="ltr" style="font-size:10px;color:#8f86b8">0.001</div>
      ${rows.join('')}</div>`};
  const start=()=>{let q=0,sc=0,mist=0,over=false,cur,pos=0,cardShown=false,shareLine='';const TOT=8,best0=store.get('dcbest',0)||0;let best=best0;
    const plPt=n=>n===0?'ولا نقطة':n===1?'نقطة واحدة':n===2?'نقطتين':(n<=10?n+' نقاط':n+' نقطة');
    const plRound=n=>n===0?'ولا جولة':n===1?'جولة واحدة':n===2?'جولتين':(n<=10?n+' جولات':n+' جولة');
    el.innerHTML=`<div class="panel row" style="justify-content:space-around"><span>جولة <b class="gold big" id="cq">1</b>/${TOT}</span><span>نقاط <b class="good big" id="cs">0</b></span><span>الأفضل <b class="gold big" id="dbest">${best}</b></span></div><div class="panel" style="text-align:center">دوس من الأصغر للأكبر</div><div id="cb" dir="ltr" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px"></div><div class="panel" id="cm" style="text-align:center;min-height:22px"></div>`;
    const draw=()=>{$('#cb').innerHTML=cur.a.map((v,i)=>{const d=cur.taken.has(i);const ord=cur.picked.indexOf(i)+1;return `<button class="cn" data-i="${i}" style="font-size:22px;font-weight:bold;padding:10px 0;border-radius:10px;cursor:pointer;color:#fff;background:${d?'#2e7d32':'#2a1b4d'};border:2px solid ${d?'#66bb6a':'#5b3fa0'};opacity:${d?.85:1}">${d?'<span style="display:block;font-size:11px;line-height:1.2;opacity:.9">'+ord+'</span>':''}${fmt(v)}</button>`}).join('');$$('.cn').forEach(b=>b.onclick=()=>tap(+b.dataset.i))};
    const next=()=>{if(over)return;cur=gen(q);cur.taken=new Set();cur.picked=[];cur.mist=0;pos=0;$('#cq').textContent=q+1;$('#cm').textContent='';$('#cb').style.display='grid';$('#cb').style.direction='ltr';draw()};
    const tap=i=>{if(over||cur.done||cur.taken.has(i))return;if(cur.a[i]===cur.sorted[pos]){cur.taken.add(i);cur.picked.push(i);pos++;beep(700+pos*40,.05);draw();
        if(pos===cur.a.length){cur.done=true;const pts=Math.max(20,100-cur.mist*25);sc+=pts;$('#cs').textContent=sc;q++;
          $('#cb').style.display='block';$('#cb').style.direction='rtl';$('#cb').innerHTML=`<div class="panel" style="margin:0;padding:10px 8px">${tableHTML(cur)}</div>`;
          $('#cm').innerHTML=`<b class="good">ترتيب صح ✔</b> · ${pts} نقطة`;beep(900,.09);
          if(q>=TOT)later(2600,end);else later(2600,next)}}
      else{cur.mist++;beep(200,.08);$('#cm').innerHTML='<b class="bad">لأ، فيه رقم أصغر منه لسه</b>'}};
    const end=()=>{over=true;const rec=sc>best0;if(rec){best=sc;store.set('dcbest',sc);const bcell=$('#dbest');if(bcell)bcell.textContent=best}
      const mx=TOT*100,bestNow=Math.max(best0,sc);
      const cmx=$('#cm');if(cmx){cmx.innerHTML='';cmx.style.display='none'}
      const title=rec?'رقم قياسي جديد!':'خلصت الجولة';
      const l1='جمعت '+plPt(sc)+' من '+mx;
      const l2='جولات كاملة: '+plRound(q);
      const l3='أحسن نتيجة عندك: '+plPt(bestNow)+' من '+mx;
      shareLine='رتّب الأعداد العشرية · '+title+' · '+l1+' · '+l2+' · '+l3;
      el.insertAdjacentHTML('afterbegin',`<div class="panel" id="dccard" style="text-align:center;margin-bottom:8px;padding:12px 10px">
        <div class="big good" id="dcT" style="font-size:17px">${title}</div>
        <div class="muted" id="dcL" style="font-size:12.5px;margin-top:5px;line-height:1.75">${l1}<br>${l2}<br>${l3}</div>
        <div style="display:flex;gap:8px;margin-top:10px">
          <button class="btn" id="dcA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>
          <button class="btn alt" id="dcSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button>
        </div></div>`);
      cardShown=true;
      const dwb=$('#dcA');if(dwb)dwb.onclick=start;
      const dsh=$('#dcSh');if(dsh)dsh.onclick=()=>{try{shareResult('decimals',shareLine)}catch(e){}}};
    window.__dcx={
      st:()=>({q,sc,over,card:cardShown,best0,best,pos,mist:cur?cur.mist:0,
        nums:cur?cur.a.slice():[],sorted:cur?cur.sorted.slice():[],picked:cur?cur.picked.slice():[],
        done:cur?!!cur.done:false,msg:(()=>{const m=$('#cm');return m?m.textContent:''})(),
        cardText:(()=>{const c=$('#dccard');return c?c.textContent:''})(),
        btns:$$('.cn').length}),
      tap:i=>{tap(i);return true},
      solveRound:()=>{if(!cur||cur.done||over)return false;let n=0;
        while(!cur.done&&n<20){const v=cur.sorted[pos];const i=cur.a.findIndex((x,k)=>x===v&&!cur.taken.has(k));if(i<0)break;tap(i);n++}
        return !!cur.done},
      tapWrong:()=>{if(!cur||cur.done||over)return false;const v=cur.sorted[pos];const i=cur.a.findIndex((x,k)=>x!==v&&!cur.taken.has(k));if(i<0)return false;tap(i);return true},
      end:()=>{end();return true},
      dismiss:()=>{const c=$('#dccard');if(c)c.style.display='none';cardShown=false;return true},
      cardText:()=>{const c=$('#dccard');return c?c.textContent:''},
      share:()=>{const b=$('#dcSh');if(b){b.click();return true}return false},
      line:()=>shareLine,
      card:()=>{const c=$('#dccard');return c?c.innerText:''},
      cardFirst:()=>{const c=$('#dccard');return !!(c&&c.parentElement&&c.parentElement.firstElementChild===c)},
      restart:()=>{start();return true}};
    window.__dcm=()=>({cur:()=>cur,tap,sc:()=>sc,gen,tableHTML});next()};
  start();
});
