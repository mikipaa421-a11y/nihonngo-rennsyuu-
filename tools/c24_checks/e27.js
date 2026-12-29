const c=require('@sparticuz/chromium');const pp=require('puppeteer-core');const fs=require('fs');const OUT='/tmp/c24/s27';const W8=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{fs.writeFileSync('/home/user/nihongo/zz_lay.html',fs.readFileSync('/home/user/nihongo/v2.html','utf8').replace('render();addFuri(document.body);\n}','window.X=c=>eval(c);render();addFuri(document.body);\n}'));
 const b=await pp.launch({executablePath:await c.executablePath(),args:c.args,headless:true});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.setViewport({width:390,height:760,deviceScaleFactor:2});await p.goto('http://127.0.0.1:8765/zz_lay.html');await p.evaluate(()=>localStorage.clear());await p.reload();await W8(1500);
 for(let i=0;i<16&&!(await p.$('[data-opday1]'));i++){const nx=await p.$('.v2b[data-opn]')||await p.$('[data-opn]');if(!nx)break;await nx.click();await W8(450)}
 await p.evaluate(()=>scrollTo(0,1e6));await W8(200);await p.screenshot({path:`${OUT}/btn_1.png`});
 await p.evaluate(()=>X("S.lang='ja';W.slice(0,60).forEach(w=>{S.learned[w.id]=1;S.words[w.id]=S.words[w.id]||{lv:1,due:today()}});save();1"));
 const sh=async(n,code,y)=>{await p.evaluate(code);await W8(400);await p.evaluate(y=>scrollTo(0,y),y||0);await W8(200);await p.screenshot({path:`${OUT}/btn_${n}.png`})};
 await sh(3,()=>X("view='v2words';WT='c';WD=null;CJ.key=null;render();c24ov(true);document.querySelector('#c24ov [data-gvo]').scrollIntoView({block:'center'});1"),0);await p.evaluate(()=>X('c24ov(false)'));
 await sh(4,()=>X("view='v2words';WT='c';render();1"));await sh(5,()=>X("WT='w';render();1"));await sh(6,()=>X("view='v2train';render();1"));
 await sh(2,()=>X("POP=makePop();POP.ans=POP.qs.map(q=>({ok:true,v:q.r,sec:3}));POP.i=POP.qs.length;view='pop';popEnd();1"),1e6);
 console.log('errs',errs);await b.close()})();
