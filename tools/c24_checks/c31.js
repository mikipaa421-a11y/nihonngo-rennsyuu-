const c=require('@sparticuz/chromium');const pp=require('puppeteer-core');const fs=require('fs');
const OUT='/tmp/c24/s31';fs.mkdirSync(OUT,{recursive:true});const W8=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{fs.writeFileSync('/home/user/nihongo/zz_lay.html',fs.readFileSync('/home/user/nihongo/v2.html','utf8').replace('render();addFuri(document.body);\n}','window.X=c=>eval(c);render();addFuri(document.body);\n}'));
 const b=await pp.launch({executablePath:await c.executablePath(),args:c.args,headless:true});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));const res={};
 await p.setViewport({width:390,height:844,deviceScaleFactor:2});await p.goto('http://127.0.0.1:8765/zz_lay.html?test=1');await p.evaluate(()=>localStorage.clear());await p.reload();await W8(1500);
 await p.evaluate(()=>X("S.lang='ja';save();1"));
 /* 1. steps 0..5, one wrong each */
 res.t1=await p.evaluate(()=>X(`(()=>{const ids=W.slice(0,6).map(w=>w.id);return ids.map((id,b)=>{S.words[id]={box:b,due:'2026-12-01'};S.learned[id]=1;grade(id,false);qlogAdd(id,false,2);return {from:b,box:S.words[id].box,due:S.words[id].due,st:wSt(id)}})})()`));
 res.tomorrow=await p.evaluate(()=>X('addDays(1)'));
 /* 2. 5 → wrong → right / wrong */
 res.t2=await p.evaluate(()=>X(`(()=>{const a=W[10].id,b=W[11].id;[a,b].forEach(id=>{S.words[id]={box:5,due:today()};S.learned[id]=1;grade(id,false);qlogAdd(id,false,2)});const s3=[wSt(a)];grade(a,true);qlogAdd(a,true,2);grade(b,false);qlogAdd(b,false,2);return {right:[S.words[a].box,wSt(a)],wrong:[S.words[b].box,wSt(b)],stAfterDrop:s3[0]}})()`));
 /* 4. four places, by real presses; 5. double press */
 const four=[];
 const wrongClick=async(sel)=>p.evaluate(async sel=>{const bs=[...document.querySelectorAll(sel)];const r=X(sel.includes('pq')?'POP.qs[POP.i].r':'fl().q[fl().qi].r');const alt=X(sel.includes('pq')?'POP.qs[POP.i].alt||{}':'fl().q[fl().qi].alt||{}');const w=bs.find(x=>{const v=x.dataset[sel.includes('pq')?'pq':'fa'];return v!==r&&!alt[v]});if(!w)throw new Error('no wrong btn: view '+X('view')+' n '+bs.length+' r '+r+' html '+app.innerHTML.slice(0,300));w.click();w.click();await new Promise(r=>setTimeout(r,30));const w2=[...document.querySelectorAll(sel)].find(x=>{const v=x.dataset[sel.includes('pq')?'pq':'fa'];return v!==r&&!alt[v]});w2&&w2.click();await new Promise(r=>setTimeout(r,400));return 1},sel);
 /* daily quiz */
 await p.evaluate(()=>X(`(()=>{const w=W[20];S.words[w.id]={box:5,due:today()};S.learned[w.id]=1;S.flow={d:today(),i:0,steps:['quiz','stamp'],q:[wQ(w,['ja2vi'])],qi:0,st:{},words:[w.id],conv:KWC[0].id};FLX=null;FQ=null;REV=null;view='v2flow';render();return 1})()`));await W8(300);
 await wrongClick('[data-fa]');four.push({where:'まいにちの もんだい',...await p.evaluate(()=>({...X("({box:S.words[W[20].id].box,due:S.words[W[20].id].due,st:wSt(W[20].id)})"),line:!!document.querySelector('.g31')}))});await p.screenshot({path:`${OUT}/daily.png`});
 /* 10 questions */
 await p.evaluate(()=>X(`(()=>{const ids=W.slice(30,38).map(w=>w.id);ids.forEach(id=>{S.words[id]={box:5,due:today()};S.learned[id]=1});startPrac(ids);return 1})()`));await W8(300);
 const pid=await p.evaluate(()=>X('fl().q[fl().qi].w'));await wrongClick('[data-fa]');four.push({where:'10もん',...await p.evaluate(id=>({...X(`({box:S.words['${id}'].box,due:S.words['${id}'].due,st:wSt('${id}')})`),line:!!document.querySelector('.g31')}),pid)});await p.screenshot({path:`${OUT}/ten.png`});
 /* surprise test */
 await p.evaluate(()=>X(`(()=>{FLX=null;W.slice(40,60).forEach(w=>{S.words[w.id]={box:5,due:today()};S.learned[w.id]=1});POP=makePop();POP.qs.forEach(q=>{if(q.w)S.words[q.w]={box:5,due:today()}});POPV=null;view='pop';render();return 1})()`));await W8(300);
 const qid=await p.evaluate(()=>X('POP.qs[POP.i].w'));await wrongClick('[data-pq]');four.push({where:'ぬきうち',...await p.evaluate(id=>({...X(`({box:S.words['${id}'].box,due:S.words['${id}'].due,st:wSt('${id}')})`),line:!!document.querySelector('.g31')}),qid)});await p.screenshot({path:`${OUT}/pop.png`});
 /* conjugation */
 const cr=await p.evaluate(()=>X(`(()=>{POP=null;let key=null;for(const k of ['たべる|te','たべる|masu','のむ|nai','たべる|nai']){try{const t=conjQ(k,true);if(t&&t.c&&t.r){key=k;break}}catch(e){}}S.conj=S.conj||{};S.conj[key]={box:5,due:today()};const q={t:'c',...conjQ(key,!S.tame)};S.flow={d:today(),i:0,steps:['quiz','stamp'],q:[q],qi:0,st:{},words:[],conv:KWC[0].id};FLX=null;FQ=null;view='v2flow';render();return key})()`)).catch(e=>'ERR '+e.message);
 if(!String(cr).startsWith('ERR')){await W8(300);await wrongClick('[data-fa]');four.push({where:'かつよう',key:cr,...await p.evaluate(k=>({...X(`({box:S.conj['${k}'].box,due:S.conj['${k}'].due,lf:(S.qlog['c:${k}']||{}).lf})`),line:!!document.querySelector('.g31')}),cr)});await p.screenshot({path:`${OUT}/conj.png`})}else four.push({where:'かつよう',err:cr});
 res.four=four;
 /* "あやしい" and slow stay as before (never lower the step) */
 res.shaky=await p.evaluate(()=>X(`(()=>{const w=W[70];S.words[w.id]={box:5,due:today()};S.learned[w.id]=1;S.flow={d:today(),i:0,steps:['quiz','stamp'],q:[wQ(w,['ja2vi'])],qi:0,st:{},words:[w.id],conv:KWC[0].id};FLX=null;FQ=null;view='v2flow';render();const q=fl().q[0];flAnswer(q.r);flShaky();return [S.words[w.id].box,wSt(w.id)]})()`));
 res.errs=errs;console.log(JSON.stringify(res,null,1));await b.close()})();
