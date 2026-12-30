const c=require('@sparticuz/chromium');const pp=require('puppeteer-core');const fs=require('fs');
const OUT='/tmp/c24/s34';fs.mkdirSync(OUT,{recursive:true});const W8=ms=>new Promise(r=>setTimeout(r,ms));
const hook=s=>s.replace('render();addFuri(document.body);\n}','window.NOINTRO=1;window.TQOFF=1;window.X=c=>eval(c);render();addFuri(document.body);\n}');
(async()=>{fs.writeFileSync('/home/user/nihongo/zz_lay.html',hook(fs.readFileSync('/home/user/nihongo/v2.html','utf8')));
 const b=await pp.launch({executablePath:await c.executablePath(),args:c.args,headless:true});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));const res={};
 await p.setViewport({width:390,height:844,deviceScaleFactor:2});await p.goto('http://127.0.0.1:8765/zz_lay.html?test=1');await p.evaluate(()=>localStorage.clear());await p.reload();await W8(1500);
 const setPts=n=>p.evaluate(n=>X(`(()=>{if(!S.pr)prInit();S.lang='ja';S.sdays={'2026-12-28':1};S.learned={};S.pr.got={};S.pr.ps={};S.pr.pe={};S.pr.seen={};prPts();const have=prBal();S.pr.pe['zz:test']=${n}-have;save();return prBal()})()`),n);
 const GIFT=()=>p.evaluate(()=>{document.querySelectorAll('.pr-gift').forEach(z=>z.remove())});
 const openPts=()=>p.evaluate(()=>X("view='v2pts';render();scrollTo(0,0);1"));
 /* 1. 0, 40, 149, 150, 650 points */
 res.pts=[];
 for(const n of [0,40,149,150,650]){await setPts(n);await openPts();await W8(200);await GIFT();
  const r=await p.evaluate(async()=>{const bt=document.querySelector('[data-p34buy="m1"]');const cs=getComputedStyle(bt);const o={bal:X('prBal()'),cls:bt.className,text:bt.innerText.replace(/\n/g,' '),bg:cs.backgroundColor,color:cs.color,ariaDis:bt.getAttribute('aria-disabled'),disabled:bt.disabled};
   bt.click();await new Promise(r=>setTimeout(r,300));const ask=document.querySelector('.pr-ask');o.askShown=!!ask;o.hint=!!document.querySelector('.p34h');o.shake=bt.classList.contains('shk');
   if(ask){o.askText=ask.innerText.replace(/\n/g,' ').slice(0,160);const k=ask.querySelector('[data-prok]');k.click();k.click();await new Promise(r=>setTimeout(r,300))}
   o.got=!!X("S.pr.got.m1");o.spent=X('Object.keys(S.pr.ps).length');o.after=X('prBal()');document.querySelectorAll('.pr-gift').forEach(z=>z.remove());return o});
  res.pts.push({n,...r});if(n===40||n===650)await p.screenshot({path:`${OUT}/pts_${n}.png`})}
 res.noEnoughButGot=res.pts.filter(x=>x.n<150&&x.got).length;
 /* contrast of the pale button */
 res.contrast=await p.evaluate(()=>{const L=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};const a=L('#5B6478'),b=L('#E3E8F0');return Math.round((Math.max(a,b)+.05)/(Math.min(a,b)+.05)*100)/100});
 /* 2. monthly: this month not listed, the other 11 at 150; one exchanged early comes no second time */
 await setPts(2000);await openPts();await W8(200);
 res.month=await p.evaluate(()=>{const m=X('prMon()');const ids=[...document.querySelectorAll('[data-p34buy]')].map(b=>b.dataset.p34buy).filter(id=>/^m\d+$/.test(id));return {now:m,listed:ids.length,hasNow:ids.includes('m'+m),prices:[...new Set(ids.map(id=>X(`p34P(PRGI['${id}'])`)))]}});
 res.monthEarly=await p.evaluate(async()=>{X("prAsk(PRGI['m3'])");const ask=document.querySelector('.pr-ask');const fut=!!ask.querySelector('.p34fut');ask.querySelector('[data-prok]').click();await new Promise(r=>setTimeout(r,300));document.querySelectorAll('.pr-gift').forEach(z=>z.remove());
  const bal=X('prBal()');const q0=X('S.pr.q.length');const RD=Date;window.Date=class extends RD{constructor(...a){if(a.length)super(...a);else super('2027-03-15T12:00:00')}static now(){return RD.now()}};const mon=X('prMon()');const add=X('prCheck()');const q1=X('S.pr.q.length');window.Date=RD;return {mon,futLine:fut,gotDate:X('S.pr.got.m3'),addInMarch:add,newGifts:q1-q0,balBefore:bal,balAfter:X('prBal()')}});
 /* 3. two quick presses; two phones */
 res.double=await p.evaluate(async()=>{X("prAsk(PRGI['m4'])");const k=document.querySelector('.pr-ask [data-prok]');k.click();k.click();k.dispatchEvent(new MouseEvent('click',{bubbles:true}));await new Promise(r=>setTimeout(r,200));document.querySelectorAll('.pr-gift').forEach(z=>z.remove());return {spentM4:X('S.pr.ps.m4'),count:X("Object.keys(S.pr.ps).filter(k=>k==='m4').length")}});
 res.twoPhones=await p.evaluate(()=>X(`(()=>{const base=JSON.parse(JSON.stringify(S));base.pr.pe={'zz:test':200};base.pr.ps={};base.pr.got={};const A=JSON.parse(JSON.stringify(base)),B=JSON.parse(JSON.stringify(base));
  A.pr.got.m5='2026-12-30';A.pr.ps.m5=150;B.pr.got.m5='2026-12-30';B.pr.ps.m5=150;B.pr.got.m6='2026-12-30';B.pr.ps.m6=150;const o=mergeS(A,B);let a=0;for(const k in o.pr.pe)a+=o.pr.pe[k];for(const k in o.pr.ps)a-=o.pr.ps[k];
  return {same:Object.keys(mergeS(A,JSON.parse(JSON.stringify(A))).pr.ps).length,spentKeys:Object.keys(o.pr.ps),raw:a,shown:Math.max(0,a)}})()`));
 /* 4. every small picture drawn; 320/390 ja/vi no cut text */
 res.pics=[];
 for(const [w,l] of [[320,'ja'],[320,'vi'],[390,'ja'],[390,'vi']]){await setPts(100);await p.evaluate(l=>X(`S.lang='${l}';save();1`),l);await p.setViewport({width:w,height:700,deviceScaleFactor:2});await openPts();await W8(300);
  const r=await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=300){scrollTo(0,y);await new Promise(r=>setTimeout(r,60))}scrollTo(0,0);await new Promise(r=>setTimeout(r,100));
   const rows=[...document.querySelectorAll('.p34r')];const empty=rows.filter(r=>{const ps=r.querySelectorAll('.p34i');return !ps.length||[...ps].some(x=>!x.innerHTML.trim()||x.getBoundingClientRect().width<70)}).length;
   const cut=[...document.querySelectorAll('.p34n b,.p34n span,.p34b b,.p34b small,.p34f button,.pr-wal small')].filter(e=>e.scrollWidth>e.clientWidth+1||e.getBoundingClientRect().right>innerWidth+1).length;
   window.CUTS=[...document.querySelectorAll('.p34n b,.p34n span,.p34b b,.p34b small,.p34f button,.pr-wal small')].filter(e=>e.scrollWidth>e.clientWidth+1||e.getBoundingClientRect().right>innerWidth+1).map(e=>e.className+'|'+e.tagName+'|'+e.innerText.slice(0,30)+'|'+e.scrollWidth+'/'+e.clientWidth);const over=[...document.querySelectorAll('.p34r')].filter(r=>r.getBoundingClientRect().right>innerWidth+1).length;return {rows:rows.length,empty,cut,over,cuts:window.CUTS}});
  res.pics.push({w,l,...r});await p.screenshot({path:`${OUT}/list_${w}_${l}.png`})}
 await p.setViewport({width:390,height:844,deviceScaleFactor:2});await p.evaluate(()=>X(`S.lang='ja';save();1`));
 /* filters */
 await openPts();await W8(200);res.filter={};for(const k of ['all','m','i','s','t']){await p.evaluate(k=>document.querySelector(`[data-p34k="${k}"]`).click(),k);await W8(150);res.filter[k]=await p.evaluate(()=>document.querySelectorAll('.p34r').length)}
 await p.evaluate(()=>document.querySelector('[data-p34k="all"]').click());await W8(150);
 /* big sample */
 await p.evaluate(()=>document.querySelector('[data-p34big]').click());await W8(300);res.big=await p.evaluate(()=>({shown:!!document.querySelector('.p34o'),btn:!!document.querySelector('.p34o [data-p34buy]')}));await p.screenshot({path:`${OUT}/big.png`});await p.evaluate(()=>document.querySelector('[data-p34x]').click());
 /* 5. what was exchanged can be used at once */
 await setPts(1000);
 res.use=await p.evaluate(async()=>{const out={};for(const id of ['p-naka','p-non','th-mint','m7']){X(`prAsk(PRGI['${id}'])`);document.querySelector('.pr-ask [data-prok]').click();await new Promise(r=>setTimeout(r,200));document.querySelectorAll('.pr-gift').forEach(z=>z.remove())}
  const o=X('prOwn()');return {sc:o.sc.has('naka')&&o.sc.has('g7'),it:o.it.has('non'),th:o.th.has('mint')}});
 /* the lock card on the colours tab has the same button */
 await setPts(30);res.lock=await p.evaluate(async()=>{X("if(!S.pr)prInit();PRTAB='col';PRVIEW=null;view='v2pr';render();1");await new Promise(r=>setTimeout(r,300));const t=document.querySelector('[data-prth].pr-no');t.click();await new Promise(r=>setTimeout(r,300));const c=document.querySelector('.pr-lock');return {card:!!c,btn:c&&c.querySelector('[data-p34buy]')?c.querySelector('[data-p34buy]').innerText.replace(/\n/g,' '):null}});
 await GIFT();await p.screenshot({path:`${OUT}/lock.png`});await p.evaluate(()=>document.querySelectorAll('.pr-lock').forEach(z=>z.remove()));
 /* 6. three ways in, back to where she came from */
 await setPts(200);res.entry=[];
 for(const [lab,setup,sel] of [['せってい',"view='v2set';render();1",'.p34set'],['おもいで',"view='v2mem';render();1",'[data-v2go="pts"]'],['いろタブ',"PRTAB='col';PRVIEW=null;view='v2pr';render();1",'button[data-v2go="pts"]']]){
  await p.evaluate(s=>X(s),setup);await W8(300);const r=await p.evaluate(async sel=>{const b=document.querySelector(sel);if(!b)return {nobtn:sel};const v0=X('view');const y=Math.min(80,document.body.scrollHeight-innerHeight);scrollTo(0,Math.max(0,y));const y0=scrollY;b.scrollIntoView({block:'center'});const y1=scrollY;b.click();await new Promise(r=>setTimeout(r,300));const v1=X('view');
   document.querySelector('[data-p34back]').click();await new Promise(r=>setTimeout(r,300));return {from:v0,to:v1,back:X('view'),y:[y1,scrollY]}},sel);res.entry.push({lab,...r})}
 await p.evaluate(()=>X("S.pr.seen={};save();view='v2set';render();1"));await W8(300);res.setRow=await p.evaluate(()=>{const r=document.querySelector('.p34set');const prev=r&&r.previousElementSibling;return {text:r&&r.innerText.replace(/\n/g,' '),afterVideo:prev&&prev.classList.contains('gv-topc'),dot:!!(r&&r.querySelector('.p34dot'))}});
 await p.screenshot({path:`${OUT}/set.png`});
 await p.evaluate(()=>document.querySelector('.p34set').click());await W8(300);await p.evaluate(()=>document.querySelector('[data-p34back]').click());await W8(300);res.dotAfter=await p.evaluate(()=>!!document.querySelector('.p34set .p34dot'));
 res.errs=errs;console.log(JSON.stringify(res,null,1));await b.close()})();
