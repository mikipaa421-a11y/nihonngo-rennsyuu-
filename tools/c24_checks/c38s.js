const c=require('@sparticuz/chromium');const pp=require('puppeteer-core');const fs=require('fs');
const OUT='/tmp/c24/s38';fs.mkdirSync(OUT,{recursive:true});const W8=ms=>new Promise(r=>setTimeout(r,ms));
const hook=s=>s.replace('render();addFuri(document.body);\n}','window.NOINTRO=1;window.TQOFF=1;window.X=c=>eval(c);render();addFuri(document.body);\n}');
(async()=>{fs.writeFileSync('/home/user/nihongo/zz_lay.html',hook(fs.readFileSync('/home/user/nihongo/v2.html','utf8')));
 const b=await pp.launch({executablePath:await c.executablePath(),args:c.args,headless:true});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('http://127.0.0.1:8765/zz_lay.html?test=1');await p.evaluate(()=>localStorage.clear());await p.reload();await W8(1500);
 const list=await p.evaluate(()=>X(`(()=>{const f=Object.keys(WHYF).filter(id=>Q.find(q=>q.w===id));const rows=GPLAN.filter(r=>r.n<=30);const cv=[];rows.forEach(r=>gConvIds(r).forEach(id=>cv.push(id)));
   const kt=[];cv.forEach(cid=>{const c=KWC.find(k=>k.id===cid);c.l.forEach((l,i)=>{if(l.w==='n')kt.push([cid,i])})});return {f,kt}})()`));
 const res={n:0,fail:[],over:[],noBox:[]};
 const setF=(id)=>p.evaluate(id=>X(`(()=>{const q0=Q.find(q=>q.w==='${id}');const w=wd('${id}');S.learned[w.id]=1;S.words[w.id]={box:2,due:today()};const q={t:'w',k:'fill',w:w.id,r:q0.c[0],c:[...q0.c],tr:q0.tr||[],alt:q0.alt,s:q0.s,svi:q0.vi};
   S.flow={d:today(),i:0,steps:['quiz','stamp'],q:[q],qi:0,st:{},words:[w.id],conv:KWC[0].id};FLX=null;FQ=null;REV=null;PEEK=null;view='v2flow';render();
   const wr=q.c.filter(o=>o!==q.r&&!(q.alt&&q.alt[o])&&!(q.tr||[]).includes(o));return wr.sort((a,b)=>((WHYF['${id}'].why[b]||[''])[1].length-(WHYF['${id}'].why[a]||[''])[1].length))[0]||q.c.find(o=>o!==q.r)})()`),id);
 const setK=(cid,li)=>p.evaluate((cid,li)=>X(`(()=>{const c=KWC.find(x=>x.id==='${cid}'),l=c.l[${li}];const q={t:'kt',conv:c.id,li:${li},r:l.c[0],c:[...l.c],tr:[],alt:l.alt,why:l.why,ex:l.ex};
   S.flow={d:today(),i:0,steps:['quiz','stamp'],q:[q],qi:0,st:{},words:[],conv:c.id};FLX=null;FQ=null;REV=null;PEEK=null;view='v2flow';render();
   const wr=l.c.slice(1).filter(o=>!(l.alt&&l.alt[o]));return wr.sort((a,b)=>(l.why[b][1].length-l.why[a][1].length))[0]})()`),cid,li);
 const press=(v)=>p.evaluate(v=>{const bt=[...document.querySelectorAll('[data-fa]')].find(x=>x.dataset.fa===v);if(!bt)return 0;bt.click();return 1},v);
 const look=(lab)=>p.evaluate(lab=>{document.querySelectorAll('.pr-gift,.pr-ask').forEach(z=>z.remove());const n=document.querySelector('.w38n');if(!n)return {lab,no:1};const sc=n.closest('.scroll');const box=n.querySelector('.c38'),cw=n.querySelector('.w38c');
   const sr=sc.getBoundingClientRect();const vis=e=>{if(!e)return false;const r=e.getBoundingClientRect();return r.top>=sr.top-1&&r.bottom<=sr.bottom+1&&r.bottom<=innerHeight+1};
   const over=[...n.querySelectorAll('*')].some(e=>e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).overflow!=='visible')||n.scrollWidth>n.clientWidth+1||n.getBoundingClientRect().right>innerWidth+1;
   return {lab,px:cw?Math.round(cw.getBoundingClientRect().bottom-sr.bottom):0,box:!!box,boxSeen:vis(box),chosenSeen:vis(cw),over,boxText:box?box.innerText.slice(0,80):''}},lab);
 const VP=process.env.VP?JSON.parse(process.env.VP):[[320,664],[320,750],[390,664],[390,750]];
 let shots=0;
 for(const lang of ['ja','vi'])for(const [w,h] of VP){await p.setViewport({width:w,height:h});await p.evaluate(l=>X(`S.lang='${l}';save();1`),lang);
  for(const id of list.f){const v=await setF(id);await W8(20);await press(v);await W8(110);const r=await look(`${lang} ${w}x${h} ${id}:${v}`);res.n++;if(r.no||!r.box)res.noBox.push(r.lab);else if(!r.boxSeen||!r.chosenSeen)res.fail.push(r);if(r.over)res.over.push(r.lab);
   if(shots<6&&w===320&&h===664&&['r_iie','eki','hi_kun','k_nanji','kh_ano','t_hatsu'].includes(id)){await p.screenshot({path:`${OUT}/${lang}_${id}.png`});shots++}}
  for(const [cid,li] of (process.env.NOKT?[]:list.kt)){const v=await setK(cid,li);await W8(20);await press(v);await W8(130);const r=await look(`${lang} ${w}x${h} ${cid}|${li}:${v}`);res.n++;if(r.no||!r.box)res.noBox.push(r.lab);else if(!r.boxSeen||!r.chosenSeen)res.fail.push(r);if(r.over)res.over.push(r.lab);
   if(w===320&&h===664&&cid==='shop1'&&li===7)await p.screenshot({path:`${OUT}/${lang}_kt_shop1.png`})}}
 /* opened list on a right answer: the box comes first */
 await p.setViewport({width:390,height:750});await p.evaluate(()=>X(`S.lang='ja';save();1`));await setF('r_iie');await W8(60);await p.evaluate(()=>{const r=X('fl().q[0].r');[...document.querySelectorAll('[data-fa]')].find(x=>x.dataset.fa===r).click()});await W8(300);
 await p.evaluate(()=>{document.querySelectorAll('.pr-gift,.pr-ask').forEach(z=>z.remove());const b=document.querySelector('.why33');if(b)b.click()});await W8(600);await p.screenshot({path:`${OUT}/ja_open_right.png`});
 res.openRight=await p.evaluate(()=>{const d=document.querySelector('details[data-w33] .w38');return d?{first:d.children[1]&&d.children[1].className,items:d.querySelectorAll('.w38i').length}:null});
 res.errs=errs;console.log(JSON.stringify({n:res.n,fail:res.fail.length,failEx:res.fail.map(x=>x.lab+' '+x.px),noBox:res.noBox.slice(0,10),noBoxN:res.noBox.length,over:res.over.length,overEx:res.over.slice(0,5),openRight:res.openRight,errs:errs.slice(0,5)},null,1));await b.close()})();
