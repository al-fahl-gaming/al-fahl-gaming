/* ===== لعبة الكلمات المتقاطعة ===== */
add('crossword','الكلمات المتقاطعة','🧩','ألعاب ذكاء','حط الكلمات في الشبكة من الوصف — دوس على المربع واكتب الحروف، ولما تخلص دوس «تحقق»',el=>{
  const AR='ابتثجحخدذرزسشصضطظعغفقكلمنهوي'.split('').concat(['ة','ى']);
  const WORDS=[
    {w:'شمس',c:'بينوّر الدنيا بالنهار'},
    {w:'قمر',c:'بيبان في السما بالليل'},
    {w:'بحر',c:'مية مالحة كبيرة'},
    {w:'نهر',c:'مية عذبة بتمشي في الأرض'},
    {w:'جبل',c:'عالي جدًا من حجر'},
    {w:'شجرة',c:'بتطلع فاكهة وخشب'},
    {w:'كتاب',c:'بتقرا فيه'},
    {w:'قلم',c:'بتكتب بيه'},
    {w:'باب',c:'بتدخل منه'},
    {w:'شباك',c:'بتطل منه على الشارع'},
    {w:'كرسي',c:'بتقعد عليه'},
    {w:'ساعة',c:'بتقولك الوقت'},
    {w:'مفتاح',c:'بتفتح بيه الباب'},
    {w:'قطة',c:'بتعمل مياو'},
    {w:'عصفور',c:'طير صغير بيطير'},
    {w:'تفاح',c:'فاكهة حمرا'},
    {w:'موز',c:'فاكهة صفرا طويلة'},
    {w:'بيت',c:'بتسكن فيه'},
    {w:'مدرسة',c:'بتتعلم فيها'},
    {w:'طيارة',c:'بتطير في السما'},
    {w:'مركب',c:'بيمشي في الميّة'},
    {w:'عربية',c:'بتمشي في الشارع'},
    {w:'نجمة',c:'بتلمع في السما بالليل'},
    {w:'وردة',c:'ريحتها حلوة'},
    {w:'مطر',c:'بينزل من السما ميّة'},
    {w:'سحابة',c:'بتغطي السما'},
    {w:'نار',c:'حامية وبتولّع'},
    {w:'عين',c:'بتشوف بيها'},
    {w:'سمك',c:'بيعيش في الميّة'},
    {w:'حصان',c:'بيركبوه وبيجري'},
    {w:'دجاجة',c:'بتبيض'},
    {w:'لبن',c:'بيشربه الصغير'},
    {w:'عيش',c:'بتاكله كل يوم'},
    {w:'شاي',c:'مشروب سخن'},
    {w:'ليمون',c:'فاكهة صفرا حامية'},
    {w:'بطيخ',c:'فاكهة صيف كبيرة'},
    {w:'عنب',c:'فاكهة حبّات'},
    {w:'جزر',c:'خضار برتقالي'},
    {w:'طماطم',c:'خضار أحمر للسلطة'},
    {w:'ملح',c:'بتحطه في الأكل'},
    {w:'سكر',c:'طعمه حلو'},
    {w:'قهوة',c:'مشروب غامق'},
    {w:'تليفون',c:'بتكلم بيه'},
    {w:'شارع',c:'بتمشي فيه'},
    {w:'ملعب',c:'بيلعبوا فيه كورة'},
    {w:'حديقة',c:'فيها شجر وورد'}
  ];

  let best=store.get('cwbest',0)||0;
  let lvl=1,rows=0,cols=0,cells=[],words=[],sel=null,dir='a',msg='',won=false;

  if(!document.getElementById('cwcss'))document.head.insertAdjacentHTML('beforeend',`<style id="cwcss">
#cwg{display:grid;gap:3px;max-width:360px;margin:0 auto;padding:6px;border-radius:14px;background:#0b1a26;box-shadow:inset 0 0 18px #0007,0 8px 18px #0005;touch-action:manipulation;-webkit-user-select:none;user-select:none}
#cwg .cwc{aspect-ratio:1;border-radius:5px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:19px;color:#0b1a26;background:#e9f6ff;cursor:pointer;transition:background .12s}
#cwg .cwc.bl{background:rgba(255,255,255,.045);cursor:default;box-shadow:none}
#cwg .cwc.act{background:#bfe2f7}
#cwg .cwc.sel{background:#ffd54a;box-shadow:0 0 0 2px #fff8}
#cwg .cwc.ok{background:#8fe6b0;color:#06381c}
#cwg .cwc.bad{background:#ff9a9a;color:#4a0b0b}
#cwk button{width:30px;height:34px;font-size:15px}
#cwk{margin-top:10px}
</style>`);

  el.innerHTML=`<div class="panel" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 8px;font-size:13px;text-align:center;padding:8px 6px">
    <span style="white-space:nowrap">المستوى <b class="gold" id="cwl" style="font-size:18px">1</b></span>
    <span style="white-space:nowrap">كلمات <b class="gold" id="cwn" style="font-size:18px">0/0</b></span>
    <span style="white-space:nowrap">أحسن <b id="cwb" style="font-size:18px">0</b></span></div>
  <div class="panel" style="text-align:center;font-size:14px;margin-bottom:8px" id="cwc2">…</div>
  <div id="cwg"></div>
  <div class="kb" id="cwk"></div>
  <div class="row" style="display:flex;gap:8px;max-width:400px;margin:10px auto 0">
    <button class="btn" id="cwck" style="flex:1;font-size:17px;padding:12px">✅ تحقق</button>
    <button class="btn alt" id="cwnx" style="flex:1;font-size:15px;padding:12px;white-space:nowrap">⏭️ تانية</button>
    <button class="btn alt" id="cwns" style="flex:1;font-size:16px;padding:12px">🔄 جديدة</button></div>
  <div class="panel" style="text-align:center;font-size:13px;margin-top:8px" id="cwh">دوس على أي مربع وابدأ تكتب</div>`;

  const gEl=$('#cwg',el);

  const put=(g,r,c,d,w)=>{
    const add=[];
    for(let i=0;i<w.length;i++){
      const rr=d==='a'?r:r+i, cc=d==='a'?c+i:c;
      if(rr<0||cc<0||rr>=15||cc>=15)return false;
      if(g[rr][cc]&&g[rr][cc]!==w[i])return false;
    }
    for(let i=0;i<w.length;i++){
      const rr=d==='a'?r:r+i, cc=d==='a'?c+i:c;
      if(g[rr][cc])continue;
      if(d==='a'){if(g[rr-1]&&g[rr-1][cc])return false;if(g[rr+1]&&g[rr+1][cc])return false}
      else{if(g[rr][cc-1])return false;if(g[rr][cc+1])return false}
    }
    for(let i=0;i<w.length;i++){
      const rr=d==='a'?r:r+i, cc=d==='a'?c+i:c;
      if(!g[rr][cc]){g[rr][cc]=w[i];add.push([rr,cc])}
    }
    return add;
  };

  const bbox=g=>{
    let r0=99,r1=-1,c0=99,c1=-1;
    for(let r=0;r<15;r++)for(let c=0;c<15;c++)if(g[r][c]){if(r<r0)r0=r;if(r>r1)r1=r;if(c<c0)c0=c;if(c>c1)c1=c}
    return {r0,r1,c0,c1};
  };

  const build=()=>{
    won=false;sel=null;dir='a';
    const want=Math.min(3+lvl,7);
    let tries=0,res=null;
    while(tries++<40){
      const g=Array.from({length:15},()=>Array(15).fill(''));
      const pool=shuffle(WORDS.slice());
      const placed=[];
      const first=pool.shift();
      put(g,7,7,'a',first.w);
      placed.push({w:first.w,clue:first.c,r:7,c:7,dir:'a'});
      let n=1;
      for(const it of pool){
        if(n>=want)break;
        const cands=[];
        for(const p of placed){
          for(let i=0;i<p.w.length;i++){
            if(p.w[i]!==it.w[0]&&it.w.indexOf(p.w[i])<0)continue;
            for(let j=0;j<it.w.length;j++){
              if(it.w[j]!==p.w[i])continue;
              const pr=p.dir==='a'?p.r:p.r+i, pc=p.dir==='a'?p.c+i:p.c;
              if(p.dir==='a')cands.push({r:pr-j,c:pc,dir:'d'});
              else cands.push({r:pr,c:pc-j,dir:'a'});
            }
          }
        }
        for(const cd of shuffle(cands)){
          if(placed.some(p=>p.w===it.w))break;
          const added=put(g,cd.r,cd.c,cd.dir,it.w);
          if(!added||!added.length){continue}
          const bb=bbox(g);
          if(bb.r1-bb.r0>6||bb.c1-bb.c0>6){
            for(const a of added)g[a[0]][a[1]]='';
            continue;
          }
          placed.push({w:it.w,clue:it.c,r:cd.r,c:cd.c,dir:cd.dir});
          n++;break;
        }
      }
      if(n>=want||(n>=Math.min(4,want))){res={g,placed};break}
    }
    if(!res){build();return}
    const bb=bbox(res.g);
    rows=bb.r1-bb.r0+1;cols=bb.c1-bb.c0+1;
    cells=[];
    for(let r=0;r<rows;r++){
      const row=[];
      for(let c=0;c<cols;c++){
        const ch=res.g[r+bb.r0][c+bb.c0];
        row.push(ch?{ch,mine:'',locked:false,bad:false}:null);
      }
      cells.push(row);
    }
    words=res.placed.map(p=>{
      const list=[];
      for(let i=0;i<p.w.length;i++)list.push(p.dir==='a'?[p.r-bb.r0,p.c-bb.c0+i]:[p.r-bb.r0+i,p.c-bb.c0]);
      return {w:p.w,dir:p.dir,cells:list,solved:false,clue:p.clue||''};
    });
    msg='دوس على أي مربع وابدأ تكتب';
    render();
  };

  const wordAt=(r,c,d)=>words.find(w=>w.dir===d&&w.cells.some(x=>x[0]===r&&x[1]===c));

  const activeWord=()=>{
    if(!sel)return null;
    let w=wordAt(sel[0],sel[1],dir);
    if(!w){dir=dir==='a'?'d':'a';w=wordAt(sel[0],sel[1],dir)}
    return w||null;
  };

  const render=()=>{
    gEl.style.gridTemplateColumns='repeat('+cols+',1fr)';
    const aw=activeWord();
    let html='';
    for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
      const cell=cells[r][c];
      if(!cell){html+='<div class="cwc bl"></div>';continue}
      let cls='cwc';
      if(aw&&aw.cells.some(x=>x[0]===r&&x[1]===c))cls+=' act';
      if(sel&&sel[0]===r&&sel[1]===c)cls+=' sel';
      if(cell.locked)cls+=' ok';
      if(cell.bad)cls+=' bad';
      html+='<div class="'+cls+'" data-r="'+r+'" data-c="'+c+'">'+cell.mine+'</div>';
    }
    gEl.innerHTML=html;
    const n=words.filter(w=>w.solved).length;
    const a=$('#cwl',el);if(a)a.textContent=lvl;
    const b=$('#cwn',el);if(b)b.textContent=n+'/'+words.length;
    const cc=$('#cwb',el);if(cc)cc.textContent=best;
    const d=$('#cwc2',el);if(d)d.textContent=aw?(aw.w.length+' حروف · '+aw.clue):'اختار مربع في الشبكة';
    const e=$('#cwh',el);if(e)e.textContent=msg;
  };

  const advance=(w,r,c,back)=>{
    const i=w.cells.findIndex(x=>x[0]===r&&x[1]===c);
    if(i<0)return;
    const j=back?i-1:i+1;
    if(j>=0&&j<w.cells.length)sel=[w.cells[j][0],w.cells[j][1]];
  };

  const select=(r,c)=>{
    if(!cells[r]||!cells[r][c])return;
    if(sel&&sel[0]===r&&sel[1]===c){dir=dir==='a'?'d':'a'}
    sel=[r,c];
    render();
  };

  const type=ch=>{
    if(!sel)return;
    const cell=cells[sel[0]][sel[1]];
    if(!cell||cell.locked)return;
    cell.mine=ch;cell.bad=false;
    const w=activeWord();
    beep(560,.05,'sine',.07);
    if(w)advance(w,sel[0],sel[1],false);
    render();
  };

  const del=()=>{
    if(!sel)return;
    const cell=cells[sel[0]][sel[1]];
    if(!cell||cell.locked)return;
    const w=activeWord();
    if(cell.mine===''&&w)advance(w,sel[0],sel[1],true);
    const cc=cells[sel[0]][sel[1]];
    if(cc&&!cc.locked)cc.mine='';
    render();
  };

  const check=()=>{
    let allOk=true;
    words.forEach(w=>{
      const ok=w.cells.every(([r,c],i)=>cells[r][c].mine===w.w[i]);
      if(ok){
        w.solved=true;
        w.cells.forEach(([r,c])=>{cells[r][c].locked=true;cells[r][c].bad=false});
      } else {
        allOk=false;
        w.cells.forEach(([r,c],i)=>{
          const cell=cells[r][c];
          if(!cell.locked&&cell.mine&&cell.mine!==w.w[i])cell.bad=true;
        });
      }
    });
    if(allOk){
      won=true;
      if(lvl>best){best=lvl;store.set('cwbest',best)}
      msg='كل الكلمات صح! المستوى '+lvl+' خلص — دوس «جديدة» للمستوى اللي بعده';
      beep(880,.12);setTimeout(()=>beep(1180,.16),110);
    } else {
      msg='فيه كلمات لسه غلط — الحروف الحمرا مش مظبوطة';
      beep(280,.14,'square',.09);
      setTimeout(()=>{cells.forEach(row=>row.forEach(x=>{if(x)x.bad=false}));render()},1200);
    }
    render();
  };

  gEl.addEventListener('pointerdown',e=>{
    const t=e.target.closest?e.target.closest('.cwc[data-r]'):null;
    if(!t||!gEl.contains(t))return;
    e.preventDefault();
    select(+t.dataset.r,+t.dataset.c);
  });

  $('#cwk',el).innerHTML=AR.map(c=>'<button data-c="'+c+'">'+c+'</button>').join('')+'<button data-c="⌫" style="width:46px">⌫</button>';
  $('#cwk',el).addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.c==='⌫')del();else type(b.dataset.c);
  });

  $('#cwck',el).onclick=()=>check();
  $('#cwnx',el).onclick=()=>{
    if(!words.length)return;
    const start=sel?words.findIndex(w=>w.cells.some(x=>x[0]===sel[0]&&x[1]===sel[1])):-1;
    for(let k=1;k<=words.length;k++){
      const w=words[(start+k+words.length)%words.length];
      if(!w.solved){sel=w.cells[0].slice();dir=w.dir;render();return}
    }
  };
  $('#cwns',el).onclick=()=>{
    if(won)lvl++;
    build();
  };

  el.__cw={st:()=>({lvl,rows,cols,msg,solved:words.filter(w=>w.solved).length,total:words.length,
      words:words.map(w=>({w:w.w,dir:w.dir,cells:w.cells,solved:w.solved,clue:w.clue})),
      sel,dir}),
    select:(r,c)=>select(r,c),type:ch=>type(ch),del:()=>del(),check:()=>check(),
    fill:(wIdx)=>{const w=words[wIdx];w.cells.forEach(([r,c],i)=>{cells[r][c].mine=w.w[i]})},
    fillAll:()=>words.forEach((w,i)=>w.cells.forEach(([r,c],k)=>{cells[r][c].mine=w.w[k]})),
    cellAt:(r,c)=>cells[r]&&cells[r][c]?cells[r][c].mine:null,
    sol:(r,c)=>cells[r]&&cells[r][c]?cells[r][c].ch:null,
    won:()=>won};

  build();
});
