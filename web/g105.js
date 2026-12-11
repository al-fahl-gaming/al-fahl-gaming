/* ===== مين أكتر سكان ===== */
add('popcmp','مين أكتر سكان؟','🌍','ألعاب معلومات','قارن بين دولتين واختار اللي عدد سكانها أكبر (أرقام تقريبية)',el=>{
  const C=[['الهند',1400],['الولايات المتحدة',335],['إندونيسيا',275],['باكستان',240],['نيجيريا',225],['البرازيل',215],['بنجلاديش',170],['روسيا',145],['المكسيك',130],['اليابان',124],['إثيوبيا',125],['الفلبين',115],['مصر',110],['تركيا',85],['إيران',89],['ألمانيا',84],['فرنسا',68],['بريطانيا',67],['إيطاليا',59],['السودان',48],['الجزائر',45],['العراق',44],['كندا',40],['المغرب',37],['السعودية',36],['أستراليا',26],['سوريا',22],['تونس',12],['الأردن',11],['الإمارات',10],['ليبيا',7],['لبنان',5.5],['عمان',5],['الكويت',4.3],['قطر',2.9],['الصين',1410],['فيتنام',99],['تايلاند',71],['كوريا الجنوبية',52],['إسبانيا',48],['أوكرانيا',38],['بولندا',38],['كولومبيا',52],['الأرجنتين',46],['جنوب أفريقيا',60],['تنزانيا',65],['كينيا',55],['أفغانستان',41],['اليمن',33],['غانا',33],['هولندا',17.5],['اليونان',10.4],['السويد',10.5],['سنغافورة',5.9],['نيوزيلندا',5.1],
    ['ماليزيا',34],['بيرو',34],['أوزبكستان',35],['أنغولا',36],['موزمبيق',33],['فنزويلا',28],['نيبال',30],['الكاميرون',28],['النيجر',27],['مالي',23],['بوركينا فاسو',23],['تشيلي',20],['كازاخستان',20],['الإكوادور',18],['غواتيمالا',18],['كمبوديا',17],['السنغال',18],['زامبيا',20],['رومانيا',19],['بلجيكا',12],['البرتغال',10.5],['التشيك',11],['المجر',9.6],['النمسا',9],['سويسرا',8.8],['إسرائيل',9.8],['الدنمارك',5.9],['النرويج',5.5],['فنلندا',5.6],['أيرلندا',5.3]];
  const start=()=>{
    let score=0,lives=3,streak=0,longest=0,over=false,A=null,B=null,answered=false,ans=0;
    const best=store.get('pcbest',0),best0=best;
    let shareLine='';
    const plPt=n=>n===0?'ولا نقطة':n===1?'نقطة واحدة':n===2?'نقطتين':(n<=10?n+' نقاط':n+' نقطة');
    const plAns=n=>n===0?'ولا إجابة':n===1?'إجابة واحدة':n===2?'إجابتين':(n<=10?n+' إجابات':n+' إجابة');
    const plQ=n=>n===0?'ولا سؤال':n===1?'سؤال واحد':n===2?'سؤالين':(n<=10?n+' أسئلة':n+' سؤال');
    el.innerHTML=`<div class="panel row" id="pcHud" style="justify-content:space-around"><span>نقاط <b class="gold big" id="sc">0</b></span><span>سلسلة <b class="gold big" id="sk">0</b></span><span id="lv" style="display:flex;gap:5px;align-items:center"></span><span>أفضل <b class="gold big" id="bst">${best}</b></span></div>
      <div id="qp" class="panel" style="text-align:center;font-size:16px;font-weight:800">مين فيهم عدد سكانه أكبر؟</div>
      <div id="op" style="display:grid;gap:10px"></div>
      <div id="mg" style="margin-top:12px"></div>
      <div id="end" style="margin-top:10px"></div>`;
    const paint=()=>{$('#sc').textContent=score;$('#sk').textContent=streak;const bs=$('#bst');if(bs)bs.textContent=Math.max(best,score);
      const h=$('#lv');if(h)h.innerHTML=[0,1,2].map(i=>`<span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${i<lives?'#5dff9a':'#3a2b55'}"></span>`).join('')};
    const draw=()=>{let a,b,n=0;
      do{a=C[Math.floor(Math.random()*C.length)];b=C[Math.floor(Math.random()*C.length)];n++}while((a===b||Math.max(a[1],b[1])/Math.min(a[1],b[1])<1.3)&&n<200);
      A=a;B=b;answered=false;
      $('#mg').innerHTML='';
      $('#op').style.display='grid';
      $('#op').innerHTML=[A,B].map((c,i)=>`<button class="btn" data-i="${i}" style="font-size:21px;padding:18px 8px">${c[0]}</button>`).join('');
      $('#op').querySelectorAll('button[data-i]').forEach(x=>x.onclick=()=>pick(+x.dataset.i))};
    const reveal=(final)=>{const mx=Math.max(A[1],B[1]);
      const card=(c,win)=>`<div class="panel" style="border:2px solid ${win?'#5dff9a':'#ff6b6b'};padding:10px"><div style="display:flex;justify-content:space-between;align-items:center;font-size:17px;font-weight:800;gap:8px"><span>${c[0]}</span><span class="gold" style="white-space:nowrap">${c[1]} مليون</span></div><div style="height:10px;border-radius:6px;background:#ffffff22;margin-top:8px;overflow:hidden"><i style="display:block;height:100%;width:${Math.round(c[1]/mx*100)}%;background:${win?'#5dff9a':'#ff6b6b'}"></i></div></div>`;
      $('#op').innerHTML=card(A,A[1]>B[1])+card(B,B[1]>A[1])+(final?'':`<button class="btn" id="nx">التالي</button>`);
      const nx=$('#nx');if(nx)nx.onclick=next};
    const pick=i=>{if(over||answered||!A)return;answered=true;ans++;
      const c=[A,B][i],o=[A,B][1-i];
      if(c[1]>o[1]){streak++;longest=Math.max(longest,streak);const pts=1+Math.min(2,Math.floor(streak/5));score+=pts;beep(700,.05);
        const dif=c[1]-o[1],difTxt=(Math.round(dif*10)%10===0)?String(Math.round(dif)):dif.toFixed(1);
        $('#mg').innerHTML=`<div class="panel" style="text-align:center"><b class="good">صح +${pts}</b> · ${c[0]} أكتر من ${o[0]} بحوالي ${difTxt} مليون</div>`}
      else{streak=0;lives--;beep(150,.15);
        $('#mg').innerHTML=`<div class="panel" style="text-align:center"><b class="bad">غلط</b> · ${o[0]} أكتر من ${c[0]}</div>`}
      paint();reveal(lives<=0);
      if(lives<=0)later(1100,end)};
    const end=()=>{if(over)return;over=true;
      const rec=score>best0;if(rec){store.set('pcbest',score);const bs=$('#bst');if(bs)bs.textContent=score}
      const bestNow=Math.max(best0,score);
      $('#op').style.display='none';const qp=$('#qp');if(qp)qp.style.display='none';$('#mg').innerHTML='';
      const hu=$('#pcHud');if(hu)hu.style.display='none';
      const ed=$('#end');if(ed)ed.innerHTML='';
      const title=rec?'رقم قياسي جديد!':'خلصت الجولة';
      const l1='جمعت '+plPt(score);
      const l2='جاوبت على '+plQ(ans)+' · أطول سلسلة: '+plAns(longest);
      const l3='أحسن نتيجة عندك: '+plPt(bestNow);
      shareLine='مين أكتر سكان؟ · '+title+' · '+l1+' · '+l2+' · '+l3;
      el.insertAdjacentHTML('afterbegin',`<div class="panel" id="pcCard" style="text-align:center;margin:0 0 8px;padding:12px 10px">
        <div class="big good" id="pcT" style="font-size:17px">${title}</div>
        <div class="muted" id="pcL" style="font-size:12.5px;margin-top:5px;line-height:1.75">${l1}<br>${l2}<br>${l3}</div>
        <div class="muted" style="margin-top:7px;font-size:11.5px;color:#8f86b8">الأرقام تقريبية بالمليون</div>
        <div style="display:flex;gap:8px;margin-top:10px">
          <button class="btn" id="pcA" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">العب تاني</button>
          <button class="btn alt" id="pcSh" style="flex:1 1 0;min-width:0;font-size:13px;padding:0 6px;white-space:nowrap">شارك نتيجتك</button>
        </div></div>`);
      const rb=$('#pcA');if(rb)rb.onclick=start;
      const sb=$('#pcSh');if(sb)sb.onclick=()=>{try{shareResult('popcmp',shareLine)}catch(e){}}};
    const next=()=>{if(over||lives<=0)return;draw()};
    window.__pc=()=>({pick:pick,next:next,pair:()=>[A,B],score:()=>score,lives:()=>lives,streak:()=>streak,longest:()=>longest,over:()=>over,answered:()=>answered,n:C.length,best:()=>store.get('pcbest',0),best0,
      card:()=>{const c=$('#pcCard');return c?c.innerText:''},
      cardFirst:()=>{const c=$('#pcCard');return !!(c&&c.parentElement&&c.parentElement.firstElementChild===c)},
      line:()=>shareLine,
      share:()=>{const b=$('#pcSh');if(b){b.click();return true}return false},
      answer:(ok)=>{if(over||answered||!A)return false;const ci=A[1]>B[1]?0:1;const i=ok?ci:1-ci;const b=$('#op').querySelector('button[data-i="'+i+'"]');if(!b)return false;b.click();return true},
      advance:()=>{const b=$('#nx');if(b){b.click();return true}return false},
      ans:()=>ans,endNow:()=>{end();return true}});
    paint();draw()};
  start();
});
