const c=require('@sparticuz/chromium');const pp=require('puppeteer-core');const fs=require('fs');
const OUT='/tmp/c24/shots';fs.mkdirSync(OUT,{recursive:true});
(async()=>{fs.writeFileSync('/home/user/nihongo/zz_lay.html',fs.readFileSync('/home/user/nihongo/v2.html','utf8').replace('render();addFuri(document.body);\n}','window.X=c=>eval(c);render();addFuri(document.body);\n}'));
 const b=await pp.launch({executablePath:await c.executablePath(),args:c.args,headless:true});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.setViewport({width:390,height:844,deviceScaleFactor:2});await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
 await p.goto('http://127.0.0.1:8765/zz_lay.html');await p.evaluate(()=>localStorage.clear());await p.reload();await new Promise(r=>setTimeout(r,1800));await p.addStyleTag({content:'.panel{position:static!important} body.v2 #app{padding-bottom:20px!important}'});
 await p.evaluate(()=>{X("S.learned={};W.filter(w=>['date','reply','kaiwa','kihon','cafe','hito','ie','yousu'].includes(w.sc)).forEach(w=>S.learned[w.id]=1);save()")});
 const sets=[['1_masu',1,['grp','intro','q3','use']],['7_te2',7,['intro','q1','use']],['28_pot',28,['intro','q1','use']],['5_matome',5,['mt','q1','q4','end']]];
 const files=[];
 for(const lang of ['ja','vi'])for(const [name,n,want] of sets){await p.evaluate((n,lang)=>X(`S.lang='${lang}';S.cj24={n:${n-1},m:{},u:{},seen:${n>1?1:0}};S.flow={d:today(),sc:'date',gv:GV,gi:0,gn:3,k:0,steps:['conj','stamp'],i:0,qi:0,q:[],st:{},words:[],c24:${n}};FLX=null;view='v2flow';render();1`),n,lang);
  for(let g=0;g<30;g++){await new Promise(r=>setTimeout(r,120));const id=await p.evaluate(()=>X('c24cur().sc[c24cur().i]'));
   if(/^[qr]\d/.test(id)){/* answer: the wrong choice that is another group's way (to show the explanation) */
    await p.evaluate(()=>{const P=c24cur(),id=P.sc[P.i],q=id[0]==='r'?P.rq[+id.slice(1)]:P.qs[+id.slice(1)];if(q.ans==null){const o=q.ty?'':(q.c.find(x=>x!==q.r&&q.why[x]&&/グループ|けいようし/.test(q.why[x][1]))||q.c.find(x=>x!==q.r));X(`c24ans(${JSON.stringify(o)})`)}});await new Promise(r=>setTimeout(r,150))}
   if(want.includes(id)){const f=`${OUT}/${name}_${lang}_${String(g).padStart(2,'0')}_${id}.png`;await p.screenshot({path:f,fullPage:true});files.push(f)}
   const st=await p.evaluate(()=>{X('c24next()');return X('view')==='v2flow'&&X('S.flow.steps[S.flow.i]')==='conj'?'next':'end'});if(st==='end')break}}
 console.log(files.length,'files');console.log('pageerrors',JSON.stringify(errs.slice(0,5)));await b.close()})().catch(e=>{console.log('ERR',e.message);process.exit(1)});
