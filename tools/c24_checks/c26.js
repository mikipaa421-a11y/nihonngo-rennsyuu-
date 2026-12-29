const c=require('@sparticuz/chromium');const pp=require('puppeteer-core');const fs=require('fs');
const OUT='/tmp/c24/s26';fs.mkdirSync(OUT,{recursive:true});
(async()=>{fs.writeFileSync('/home/user/nihongo/zz_lay.html',fs.readFileSync('/home/user/nihongo/v2.html','utf8').replace('render();addFuri(document.body);\n}','window.X=c=>eval(c);render();addFuri(document.body);\n}'));
 const b=await pp.launch({executablePath:await c.executablePath(),args:c.args,headless:true});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.setViewport({width:390,height:844,deviceScaleFactor:1});await p.goto('http://127.0.0.1:8765/zz_lay.html');await p.evaluate(()=>localStorage.clear());await p.reload();await new Promise(r=>setTimeout(r,1800));
 const setup=lang=>p.evaluate(lang=>X(`S.lang='${lang}';S.learned={};W.filter(w=>['date','reply','kaiwa'].includes(w.sc)).forEach(w=>S.learned[w.id]=1);const d0=new Date();for(let i=0;i<12;i++){const t=new Date(d0);t.setDate(t.getDate()-i*3-20);S.sdays[t.toISOString().slice(0,10)]=1}prInit();['w30','m12','w50','p-naka','sc-reply'].forEach(id=>S.pr.got[id]=today());S.pr.use.pets=['neko'];save();view='v2pr';PRTAB='bg';PRFC='all';render();scrollTo(0,0);1`),lang);
 const res={};
 /* 26-1: press owned and locked backgrounds, at 4 heights and 3 places; record #prtop every frame */
 await setup('ja');let off=0,moved=0,presses=0;
 for(const H of [600,664,750,844]){await p.setViewport({width:390,height:H,deviceScaleFactor:1});
  for(const where of ['top','mid','bottom']){await p.evaluate(w=>{X("PRTAB='bg';prRe()");const m=document.documentElement.scrollHeight-innerHeight;scrollTo(0,w==='top'?0:w==='mid'?m/2:m)},where);await new Promise(r=>setTimeout(r,250));
   for(let i=0;i<40;i++){const r=await p.evaluate(async i=>{const own=[...document.querySelectorAll('[data-prbg]:not(.pr-no),[data-proldbg]')],no=[...document.querySelectorAll('[data-prbg].pr-no')];
     const vis=a=>a.filter(e=>{const q=e.getBoundingClientRect();return q.top>160&&q.bottom<innerHeight-120});const list=i%2?vis(no):vis(own);const el=list[i%Math.max(1,list.length)];if(!el)return null;
     const T=()=>{const t=document.getElementById('prtop'),q=t.getBoundingClientRect();return [Math.round(q.top),Math.round(q.left),Math.round(q.width),Math.round(q.height),Math.round(scrollY),t.className]};
     const before=T();const fr=[];let k=0;await new Promise(res=>{const loop=()=>{fr.push(T());if(++k<8)requestAnimationFrame(loop);else res()};el.click();requestAnimationFrame(loop)});
     document.querySelectorAll('.pr-lock').forEach(z=>z.remove());
     const offs=fr.filter(f=>f[0]+f[3]<=0||f[0]>=innerHeight||f[3]<20).length,mv=fr.filter(f=>f.slice(0,5).join()!==before.slice(0,5).join()).length;return {offs,mv}},i);
    if(!r)continue;presses++;off+=r.offs;moved+=r.mv}}}
 res.r261={presses,offFrames:off,movedFrames:moved};
 /* 26-5: the 3 tabs in the small top, 20 times back and forth, 4 widths × 2 languages */
 let gone=0,hch=0,cut=0,over=0,sw=0;
 for(const lang of ['ja','vi'])for(const Wd of [320,375,390,430]){await p.setViewport({width:Wd,height:844,deviceScaleFactor:1});await setup(lang);await p.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));await new Promise(r=>setTimeout(r,300));
  for(let i=0;i<20;i++){const r=await p.evaluate(async i=>{const t=document.getElementById('prtop');const h0=Math.round(t.getBoundingClientRect().height);const tab=['pet','col','bg'][i%3];const bt=t.querySelector(`.pr-mt [data-prtab=${tab}]`);if(!bt||!t.classList.contains('pr-mini'))return {gone:1};
    const fr=[];let k=0;await new Promise(res=>{const loop=()=>{const q=t.getBoundingClientRect();fr.push([t.classList.contains('pr-mini'),Math.round(q.height),q.top]);if(++k<8)requestAnimationFrame(loop);else res()};bt.click();requestAnimationFrame(loop)});
    const btns=[...t.querySelectorAll('.pr-mt button,.pr-m3 button')];const cuts=btns.filter(x=>x.scrollWidth>x.clientWidth+1||x.getClientRects().length>1).length;
    const lines=btns.filter(x=>{const l=x.firstChild;const rg=document.createRange();rg.selectNodeContents(x);return [...rg.getClientRects()].length>3}).length;
    let ov=0;for(let a=0;a<btns.length;a++)for(let c2=a+1;c2<btns.length;c2++){const A=btns[a].getBoundingClientRect(),B=btns[c2].getBoundingClientRect();if(Math.min(A.right,B.right)-Math.max(A.left,B.left)>0&&Math.min(A.bottom,B.bottom)-Math.max(A.top,B.top)>0)ov++}
    const g=document.querySelector('.pr-g').getBoundingClientRect(),tb=t.getBoundingClientRect();
    return {gone:fr.filter(f=>!f[0]).length,hch:fr.filter(f=>f[1]!==h0).length,cut:cuts,ov,start:Math.round(g.top-tb.bottom),sel:document.querySelector('.pill2 .on')?.dataset.prtab===tab?0:1}},i);
   gone+=r.gone||0;hch+=r.hch||0;cut+=r.cut||0;over+=r.ov||0;sw+=r.sel||0;if(i<3&&Wd===390&&lang==='ja')res['start'+i]=r.start}
}
 res.r265={goneFrames:gone,heightChanges:hch,cutText:cut,overlap:over,bigTabsDiffer:sw};
 /* 26-2: the 6 kinds of card */
 await p.setViewport({width:390,height:844,deviceScaleFactor:2});
 const kinds=[['w','w100'],['d','d30'],['sc','sc-date'],['mf','m1'],['mp','m11'],['pt','th-sakura']];
 for(const lang of ['ja','vi']){await setup(lang);for(const [nm,id] of kinds){await p.evaluate(id=>{document.querySelectorAll('.pr-lock').forEach(z=>z.remove());X(`prLock(PRGI['${id}'])`)},id);await new Promise(r=>setTimeout(r,250));await p.screenshot({path:`${OUT}/lock_${nm}_${lang}.png`});
  const t=await p.evaluate(()=>document.querySelector('.pr-lock')?.innerText||'');res['lock_'+nm+'_'+lang]=t.replace(/\n+/g,' / ').slice(0,200)}}
 await p.evaluate(()=>document.querySelectorAll('.pr-lock').forEach(z=>z.remove()));
 /* owned things still change at once */
 const ownCheck=await p.evaluate(()=>{X("PRTAB='bg';prRe()");const b=document.querySelector('[data-prbg]:not(.pr-no)');b.click();const ok1=X('S.pr.use.bg')===b.dataset.prbg;X("prTabGo('col')");const th=document.querySelector('[data-prth]:not(.pr-no)');th.click();return [ok1,X('S.pr.use.th')===th.dataset.prth,!document.querySelector('.pr-lock')]});
 res.ownChange=ownCheck;
 /* contrast of .on on this screen */
 res.contrast=await p.evaluate(()=>{X("prTabGo('bg')");const L=c=>{const m=c.match(/[\d.]+/g).map(Number);const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(m[0])+.7152*f(m[1])+.0722*f(m[2])};
  const out=[];document.querySelectorAll('#app .on').forEach(e=>{const cs=getComputedStyle(e);let bg=cs.backgroundColor,el=e;while((bg==='rgba(0, 0, 0, 0)'||bg==='transparent')&&el.parentElement){el=el.parentElement;bg=getComputedStyle(el).backgroundColor}const a=L(cs.color),b2=L(bg);const r=(Math.max(a,b2)+.05)/(Math.min(a,b2)+.05);out.push(+r.toFixed(2))});return {n:out.length,min:Math.min(...out)}});
 console.log(JSON.stringify(res,null,1));console.log('pageerrors',JSON.stringify(errs.slice(0,5)));await b.close()})().catch(e=>{console.log('ERR',e.message);process.exit(1)});
