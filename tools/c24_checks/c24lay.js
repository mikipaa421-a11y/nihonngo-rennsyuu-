/* 確かめ方3 (layout): every screen of every session at 320/375/390 px, both languages: forms never broken mid-form, never sticking out */
const c=require('@sparticuz/chromium');const pp=require('puppeteer-core');const fs=require('fs');
(async()=>{fs.writeFileSync('/home/user/nihongo/zz_lay.html',fs.readFileSync('/home/user/nihongo/v2.html','utf8').replace('render();addFuri(document.body);\n}','window.X=c=>eval(c);render();addFuri(document.body);\n}'));
 const b=await pp.launch({executablePath:await c.executablePath(),args:c.args,headless:true});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.setViewport({width:390,height:844,deviceScaleFactor:1});await p.goto('http://127.0.0.1:8765/zz_lay.html');await p.evaluate(()=>localStorage.clear());await p.reload();await new Promise(r=>setTimeout(r,1800));
 await p.evaluate(()=>{X("S.learned={};W.filter(w=>['date','reply','kaiwa','kihon','cafe','hito','ie','yousu'].includes(w.sc)).forEach(w=>S.learned[w.id]=1);save()")});
 const res={screens:0,forms:0,broken:0,out:0,ex:[]};
 const sessions=(process.env.SESS||'').split(',').filter(Boolean).map(Number);const list=sessions.length?sessions:[...Array(51).keys()].map(i=>i+1).concat([52,103,104,256]);
 for(const W of [320,375,390])for(const lang of ['vi','ja']){await p.setViewport({width:W,height:844,deviceScaleFactor:1});
  for(const n of list){await p.evaluate((n,lang)=>X(`S.lang='${lang}';S.cj24={n:${n-1},m:{tai:3,pot:2},u:{},seen:${n>1?1:0}};S.flow={d:today(),sc:'date',gv:GV,gi:0,gn:3,k:0,steps:['conj','stamp'],i:0,qi:0,q:[],st:{},words:[],c24:${n}};FLX=null;view='v2flow';render();1`),n,lang);
   for(let g=0;g<20;g++){await new Promise(r=>setTimeout(r,60));
    const r=await p.evaluate(()=>{const app=document.getElementById('app');const nw=[...app.querySelectorAll('.nw')];let broken=0,out=0,ex=[];
     nw.forEach(e=>{const rs=e.getClientRects();if(rs.length>1){broken++;ex.push('2行:'+e.textContent)}const box=(e.closest('.c,.op,h1,button')||app).getBoundingClientRect(),q=e.getBoundingClientRect();if(q.right>box.right+1||q.left<box.left-1){out++;ex.push('はみだし:'+e.textContent+' '+Math.round(q.right-box.right))}});
     /* a form's own text nodes: one line each (a .w24 may only break between its parts, before です/ます) */
     app.querySelectorAll('.w24').forEach(w=>{[...w.querySelectorAll('.nw')].forEach(e=>{const h=e.getBoundingClientRect().height,fs=parseFloat(getComputedStyle(e).fontSize);if(h>fs*2.1){broken++;ex.push('高さ:'+e.textContent)}})});
     const id=X('c24cur().sc[c24cur().i]');return {n:nw.length,broken,out,ex,id}});
    res.screens++;res.forms+=r.n;res.broken+=r.broken;res.out+=r.out;if(r.ex.length&&res.ex.length<20)res.ex.push(W+lang+' 回'+n+' '+r.id+' '+r.ex.slice(0,3).join(' / '));
    const st=await p.evaluate(()=>{const id=X('c24cur().sc[c24cur().i]');if(/^[qr]\d/.test(id)){const P=c24cur(),q=id[0]==='r'?P.rq[+id.slice(1)]:P.qs[+id.slice(1)];if(q.ans==null){if(q.ty){X(`c24ans(${JSON.stringify(q.r)})`)}else{const o=q.c.find(x=>x!==q.r)||q.r;X(`c24ans(${JSON.stringify(o)})`)}return 'ans'}}
     if(X('view')!=='v2flow'||X('S.flow.steps[S.flow.i]')!=='conj')return 'end';X('c24next()');return X('view')==='v2flow'&&X('S.flow.steps[S.flow.i]')==='conj'?'next':'end'});
    if(st==='end')break}}}
 console.log(JSON.stringify(res));console.log('pageerrors',JSON.stringify(errs.slice(0,5)));await b.close()})().catch(e=>{console.log('ERR',e.message);process.exit(1)});
