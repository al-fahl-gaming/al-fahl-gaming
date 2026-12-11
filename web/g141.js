/* ===== اجمع للهدف ===== */
add('target','اجمع للهدف','🧮','ألعاب ذكاء','اختار مجموعة أرقام مجموعها يساوي الهدف بالظبط. 8 مراحل وبتصعب',el=>{
  const q=s=>el.querySelector(s);
  const R=n=>Math.floor(Math.random()*n);
  const TOT=8;
  const gen=lv=>{const n=5+Math.min(4,Math.floor(lv/2)),mx=9+lv*4;const a=[];for(let i=0;i<n;i++)a.push(1+R(mx));
    const k=2+R(Math.min(3,n-1));const idx=[...a.keys()].sort(()=>Math.random()-.5).slice(0,k);
    const t=idx.reduce((s,i)=>s+a[i],0);return {a,t,done:false}};
  let gid=0;
  const start=()=>{
    gid++;const g=gid;
    let lv=null,qq=0,sc=0,over=false,sel=new Set(),t0=Date.now(),lastSec=0;
    const best0=store.get('tgbest',0)||0;
    let best=best0,cardShown=false;
    const sum=()=>[...sel].reduce((s,i)=>s+lv.a[i],0);
    const paintHud=()=>{const h=q('#tgh');if(!h)return;
      h.innerHTML='<span>مرحلة <b class="gold">'+Math.min(qq+1,TOT)+'</b>/'+TOT+'</span>'+
        '<span>نقاط <b class="good" id="tgs">'+sc+'</b></span>'+
        '<span>وقت <b class="gold" id="tgtm">'+lastSec+'</b></span>'+
        '<span>أفضل <b class="gold">'+best+'</b></span>'};
    const paintPips=()=>{const p=q('#tgp');if(!p)return;
      let h='';
      for(let i=0;i<TOT;i++){
        const done=i<qq,cur=i===qq;
        h+='<span style="flex:1;height:8px;border-radius:4px;background:'+(done?'#66bb6a':cur?'#ffd54a':'#3a2a5a')+'"></span>'}
      p.innerHTML=h};
    const paintSum=()=>{const s=q('#tgsum');if(!s)return;const v=sum();
      if(v===0)s.innerHTML='اخترت <b>0</b>';
      else if(v>lv.t)s.innerHTML='اخترت <b class="gold">'+v+'</b> · زودت <b class="bad">'+(v-lv.t)+'</b>';
      else if(v===lv.t)s.innerHTML='اخترت <b class="good">'+v+'</b>';
      else s.innerHTML='اخترت <b class="gold">'+v+'</b> · فاضل <b>'+(lv.t-v)+'</b>'};
    const reward=()=>Math.max(40,Math.round(150-((Date.now()-t0)/1000)*5));
    const paintReward=()=>{const r=q('#tgrw');if(!r)return;
      r.innerHTML=(lv&&!lv.done&&!over)?('لو خلصت دلوقتي <b class="good">+'+reward()+'</b>'):''};
    const wire=()=>{
      el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>tog(+b.dataset.i));
      const x=q('#tgx');if(x)x.onclick=()=>{if(over||lv.done)return;sel=new Set();draw();const m=q('#tgm');if(m)m.textContent=''};
    };
    const draw=()=>{
      el.innerHTML=
        '<div class="panel pop" id="tgcard" style="display:none;text-align:center"></div>'+
        '<div class="panel" id="tgh" style="display:flex;justify-content:space-around;gap:6px;font-size:13px;flex-wrap:wrap"></div>'+
        '<div class="panel" style="text-align:center;padding:8px">'+
          '<div style="font-size:12px;opacity:.75">الهدف</div>'+
          '<div class="gold" id="tgt" style="font-size:36px;font-weight:bold;line-height:1.2">'+lv.t+'</div>'+
          '<div id="tgsum" style="font-size:14px;margin-top:2px"></div>'+
          '<div id="tgrw" style="font-size:12.5px;margin-top:2px;color:#cfc6ff;min-height:16px"></div>'+
        '</div>'+
        '<div id="tgp" style="display:flex;gap:4px;justify-content:center;margin:6px 0"></div>'+
        '<div id="tgb" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">'+
          lv.a.map((v,i)=>'<button data-i="'+i+'" class="btn" style="font-size:26px;font-weight:bold;padding:16px 0;background:'+(sel.has(i)?'#6a4fc4':'#2a1b4d')+';border:2px solid '+(sel.has(i)?'#ffd54a':'#5b3fa0')+';color:#fff">'+v+'</button>').join('')+
        '</div>'+
        '<div id="tgm" style="text-align:center;min-height:22px;font-size:15px;padding:4px 0"></div>'+
        '<button class="btn alt" id="tgx" style="width:100%">امسح الاختيار</button>';
      paintHud();paintPips();paintSum();paintReward();wire();
    };
    const next=()=>{
      if(g!==gid)return;
      lv=gen(qq);sel=new Set();t0=Date.now();lastSec=0;
      draw();
      const m=q('#tgm');if(m)m.textContent='';
    };
    const tog=i=>{
      if(over||!lv||lv.done||g!==gid)return;
      if(sel.has(i))sel.delete(i);else sel.add(i);
      draw();
      const v=sum();
      if(v===lv.t){
        lv.done=true;
        const sec=(Date.now()-t0)/1000;lastSec=Math.round(sec);
        const pts=Math.max(40,Math.round(150-sec*5));
        sc+=pts;beep(900,.1);
        const line=[...sel].map(x=>lv.a[x]).join(' + ')+' = '+lv.t;
        const m=q('#tgm');
        if(m)m.innerHTML='<b class="good">صح</b> <span class="gold">+'+pts+'</span><div class="muted" dir="ltr" style="font-size:15px">'+line+'</div>';
        qq++;
        paintHud();paintPips();
        if(qq>=TOT)later(1400,()=>{if(g===gid)end()});else later(1400,next);
      }else if(v>lv.t){
        const m=q('#tgm');if(m)m.innerHTML='<b class="bad">زودت عن الهدف، شيل رقم</b>';
      }else{
        const m=q('#tgm');if(m)m.textContent='';
      }
    };
    const end=()=>{
      over=true;
      const rec=sc>best0;
      if(rec){best=sc;store.set('tgbest',sc)}
      const recLine=rec?'🏆 رقم جديد':(best0>0?('لسه مش أحسن من '+best0):'لسه مفيش رقم');
      const c=q('#tgcard');if(!c)return;
      c.style.display='';
      c.innerHTML='<div class="big good">خلصت المراحل</div>'+
        '<div style="margin-top:6px">نقاطك <b class="gold">'+sc+'</b></div>'+
        '<div class="muted" style="margin-top:4px">'+TOT+' مراحل · أفضل نتيجة عندك '+best+'</div>'+
        '<div style="margin-top:4px;font-weight:800">'+recLine+'</div>'+
        '<button class="btn" id="tgnw" style="margin-top:10px;width:100%">العب تاني</button>'+
        '<button class="btn alt" id="tgsh" style="margin-top:8px;width:100%">شارك نتيجتك</button>';
      const b=q('#tgnw');if(b)b.onclick=start;
      const sh=q('#tgsh');if(sh)sh.onclick=()=>{try{shareResult('target','خلصت مراحل «اجمع للهدف» 🧮 بـ '+sc+' نقطة')}catch(e){}};
      cardShown=true;
      paintHud();paintPips();paintReward();
    };
    every(1000,()=>{
      if(over||g!==gid||!el.isConnected)return;
      if(!lv||lv.done)return;
      const t=q('#tgtm');if(!t)return;
      lastSec=Math.floor((Date.now()-t0)/1000);t.textContent=lastSec;paintReward();
    });
    window.__tgx={
      st:()=>({sc,q:qq,over,card:cardShown,best0,best,sel:Array.from(sel),sum:sum(),
        target:lv?lv.t:0,nums:lv?lv.a.slice():[],done:lv?lv.done:false,
        reward:reward(),msg:(()=>{const m=q('#tgm');return m?m.textContent:''})(),
        rewardText:(()=>{const r=q('#tgrw');return r?r.textContent:''})(),
        pips:q('#tgp')?q('#tgp').children.length:0}),
      tog:i=>{tog(i);return true},
      solve:()=>{
        if(!lv||lv.done||over)return false;
        const n=lv.a.length,tg=lv.t;
        let found=null;
        const dfs=(k,acc,cur)=>{if(found)return;if(acc===tg&&cur.length){found=cur.slice();return}
          if(k>=n||acc>tg)return;dfs(k+1,acc,cur);dfs(k+1,acc+lv.a[k],cur.concat([k]))};
        dfs(0,0,[]);
        if(!found)return false;
        sel=new Set();draw();
        found.forEach(i=>tog(i));
        return true},
      end:()=>{end();return true},
      dismiss:()=>{const c=q('#tgcard');if(c)c.style.display='none';cardShown=false;return true},
      cardText:()=>{const c=q('#tgcard');return c?c.textContent:''},
      share:()=>{const b=q('#tgsh');if(b){b.click();return true}return false},
      restart:()=>{start();return true}};
    window.__tg=()=>({lv:()=>lv,tog,sc:()=>sc,q:()=>qq,over:()=>over,
      timer:()=>{const t=q('#tgtm');return t?t.textContent:''},
      msg:()=>{const m=q('#tgm');return m?m.textContent:''},
      sum:()=>sum(),sel:()=>Array.from(sel),best:()=>best,
      card:()=>{const c=q('#tgcard');return !!c&&c.style.display!=='none'},
      cardText:()=>{const c=q('#tgcard');return c?c.textContent:''}});
    next();
  };
  start();
});
