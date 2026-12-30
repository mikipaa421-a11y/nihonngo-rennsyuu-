const c=require('@sparticuz/chromium');const pp=require('puppeteer-core');const fs=require('fs');
const OUT='/tmp/c24/s33';fs.mkdirSync(OUT,{recursive:true});const W8=ms=>new Promise(r=>setTimeout(r,ms));
const hook=s=>s.replace('render();addFuri(document.body);\n}','window.NOINTRO=1;window.TQOFF=1;window.X=c=>eval(c);render();addFuri(document.body);\n}');
(async()=>{fs.writeFileSync('/home/user/nihongo/zz_lay.html',hook(fs.readFileSync('/home/user/nihongo/v2.html','utf8')));
 const b=await pp.launch({executablePath:await c.executablePath(),args:c.args,headless:true});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));const res={why:[],whyFail:[]};
 const GIFT=()=>p.evaluate(()=>{document.querySelectorAll('.pr-gift').forEach(z=>z.remove())});
 await p.goto('http://127.0.0.1:8765/zz_lay.html?test=1');await p.evaluate(()=>localStorage.clear());await p.reload();await W8(1500);
 /* a fill question with a long reason */
 const wid=await p.evaluate(()=>X(`(()=>{const c=Q.filter(q=>q.c.length>=4&&wd(q.w)&&!q.alt).map(q=>{const w=wd(q.w);const qq={t:'w',k:'fill',w:w.id,r:q.c[0],c:[...q.c],tr:q.tr||[],s:q.s,svi:q.vi};const h=whyNoHead(qq)||'';return [w.id,h.length]}).sort((a,b)=>b[1]-a[1]);return c[0][0]})()`));
 res.word=wid;
 const setQ=async(where)=>p.evaluate((wid,where)=>X(`(()=>{const w=wd('${wid}');const q0=Q.find(q=>q.w===w.id);S.learned[w.id]=1;S.words[w.id]={box:2,due:today()};
   const q={t:'w',k:'fill',w:w.id,r:q0.c[0],c:[...q0.c],tr:q0.tr||[],s:q0.s,svi:q0.vi};
   if('${where}'==='pop'){FLX=null;POP={qs:[q],i:0,ans:[],t0:Date.now()};POPV=null;view='pop';render();return 1}
   if('${where}'==='ten'){startPrac([w.id,...W.slice(0,6).map(x=>x.id)]);fl().q[0]=q;fl().qi=0;FQ=null;v2flow();return 1}
   S.flow={d:today(),i:0,steps:['quiz','stamp'],q:[q],qi:0,st:{},words:[w.id],conv:KWC[0].id};FLX=null;FQ=null;REV=null;PEEK=null;view='v2flow';render();return 1})()`),wid,where);
 const answerWrong=async(where)=>p.evaluate(where=>{const sel=where==='pop'?'[data-pq]':'[data-fa]';const r=X(where==='pop'?'POP.qs[0].r':'fl().q[fl().qi].r');const bt=[...document.querySelectorAll(sel)].find(x=>(x.dataset.pq||x.dataset.fa)!==r);bt.click();return 1},where);
 const tryWhy=async(lab,pos)=>p.evaluate(async(lab,pos)=>{const sc=document.querySelector('.panel .scroll'),bt=document.querySelector('.why33');if(!sc||!bt)return {lab,pos,noBtn:!bt,noScroll:!sc};
   const max=sc.scrollHeight-sc.clientHeight;sc.scrollTop=pos==='top'?0:pos==='mid'?Math.round(max/2):max;await new Promise(r=>setTimeout(r,60));
   const br=bt.getBoundingClientRect();const btnSeen=br.top>=0&&br.bottom<=innerHeight;bt.click();await new Promise(r=>setTimeout(r,500));
   const d=sc.querySelector('details[data-w33]');const dt=[...d.children].find(x=>x.tagName!=='SUMMARY');const t=(dt||d).getBoundingClientRect().top,st=sc.getBoundingClientRect().top;
   const seen=d.open&&t>=st-2&&t<=st+24;const lab2=bt.innerText;bt.click();await new Promise(r=>setTimeout(r,500));
   return {lab,pos,btnSeen,btnH:Math.round(br.height),seen,off:Math.round(t-st),closeLab:lab2,closed:!d.open,back:Math.abs(sc.scrollTop-(pos==='top'?0:pos==='mid'?Math.round(max/2):max))<=2}},lab,pos);
 for(const lang of ['ja','vi'])for(const [w,h] of [[320,600],[320,664],[320,750],[390,600],[390,664],[390,750]]){await p.setViewport({width:w,height:h});await p.evaluate(l=>X(`S.lang='${l}';save();1`),lang);
  for(const pos of ['top','mid','bot']){await setQ('daily');await W8(150);await answerWrong('daily');await W8(300);await GIFT();const r=await tryWhy(`${lang} ${w}x${h}`,pos);res.why.push(r);if(!r.seen||!r.btnSeen)res.whyFail.push(r)}}
 /* the other places: pop test, 10もん, looked-back question (peek) */
 await p.setViewport({width:390,height:664,deviceScaleFactor:2});await p.evaluate(()=>X(`S.lang='ja';save();1`));
 res.places={};
 await setQ('pop');await W8(150);await answerWrong('pop');await W8(300);await GIFT();res.places.pop=await tryWhy('pop','mid');await p.screenshot({path:`${OUT}/pop.png`});
 await setQ('ten');await W8(150);await answerWrong('ten');await W8(300);await GIFT();res.places.ten=await tryWhy('ten','mid');
 await setQ('daily');await W8(150);await answerWrong('daily');await W8(300);await GIFT();await p.screenshot({path:`${OUT}/daily_closed.png`});
 await p.evaluate(()=>document.querySelector('.why33').click());await W8(500);await p.screenshot({path:`${OUT}/daily_open.png`});
 /* peek (まえの もんだい) */
 res.places.peek=await p.evaluate(async()=>{X("(()=>{const f=fl();f.hist=f.hist||[];snPush();1})()");const b=document.querySelector('[data-fl=qnext]');return !!b});
 /* 33-3 two people: every fill sentence with two speakers, and conversation questions; 「 left at a line end */
 const conv=await p.evaluate(async()=>{const qs=X(`Q.filter(q=>/」[^「」]{1,12}「/.test(nm(q.s))&&wd(q.w)).map(q=>q.w)`);let orph=0,checked=0,ex=[],over=0;
  const orphans=()=>{let n=0;const tw=document.createTreeWalker(document.getElementById('app'),NodeFilter.SHOW_TEXT);let t;const rg=document.createRange();
   while(t=tw.nextNode()){const s=t.nodeValue;for(let i=0;i<s.length;i++){if(s[i]!=='「')continue;checked++;rg.setStart(t,i);rg.setEnd(t,i+1);const a=rg.getBoundingClientRect();
     let nx=null;if(i+1<s.length){rg.setStart(t,i+1);rg.setEnd(t,i+2);nx=rg.getBoundingClientRect()}else if(t.nextSibling&&t.nextSibling.nodeType===1&&t.nextSibling.getBoundingClientRect().width){const e=t.nextSibling.querySelector('.blank')||t.nextSibling;nx=e.getBoundingClientRect()}else{const tw2=document.createTreeWalker(document.getElementById('app'),NodeFilter.SHOW_TEXT);tw2.currentNode=t;let u=tw2.nextNode();while(u&&!u.nodeValue.trim())u=tw2.nextNode();if(u){rg.setStart(u,0);rg.setEnd(u,1);nx=rg.getBoundingClientRect()}}
     if(a.width&&nx&&nx.width&&nx.top>a.top+a.height*.6){n++;if(ex.length<5)ex.push(s.slice(Math.max(0,i-10),i+5)+' || '+t.parentElement.parentElement.outerHTML.slice(0,300))}}}return n};
  for(const id of qs){X(`(()=>{const w=wd('${id}');const q0=Q.find(q=>q.w===w.id);const q={t:'w',k:'fill',w:w.id,r:q0.c[0],c:[...q0.c],tr:q0.tr||[],s:q0.s,svi:q0.vi};S.flow={d:today(),i:0,steps:['quiz','stamp'],q:[q],qi:0,st:{},words:[w.id],conv:KWC[0].id};FLX=null;FQ=null;view='v2flow';render();return 1})()`);
   await new Promise(r=>setTimeout(r,30));orph+=orphans();document.querySelectorAll('.c33n').forEach(sp=>{const pr=sp.parentElement.getBoundingClientRect();if([...sp.getClientRects()].some(x=>x.right>pr.right+1))over++});const r=X('fl().q[0].r');const bt=[...document.querySelectorAll('[data-fa]')].find(x=>x.dataset.fa!==r);bt&&bt.click();await new Promise(r=>setTimeout(r,60));orph+=orphans()}
  return {sentences:qs.length,quotes:checked,orphan:orph,overflow:over,ex}});
 res.conv320=conv;
 await p.evaluate(()=>X(`(()=>{const q0=Q.find(q=>/てんいん「/.test(q.s));const w=wd(q0.w);const q={t:'w',k:'fill',w:w.id,r:q0.c[0],c:[...q0.c],tr:[],s:q0.s,svi:q0.vi};S.flow={d:today(),i:0,steps:['quiz','stamp'],q:[q],qi:0,st:{},words:[w.id],conv:KWC[0].id};FLX=null;FQ=null;view='v2flow';render();return 1})()`));await W8(300);await GIFT();await p.screenshot({path:`${OUT}/conv.png`});
 res.errs=errs;console.log(JSON.stringify(res));await b.close()})();
