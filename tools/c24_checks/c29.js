const c=require('@sparticuz/chromium');const pp=require('puppeteer-core');const fs=require('fs');
const OUT='/tmp/c24/s29';fs.mkdirSync(OUT,{recursive:true});const W8=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{fs.writeFileSync('/home/user/nihongo/zz_lay.html',fs.readFileSync('/home/user/nihongo/v2.html','utf8').replace('render();addFuri(document.body);\n}','window.X=c=>eval(c);render();addFuri(document.body);\n}'));
 const b=await pp.launch({executablePath:await c.executablePath(),args:c.args,headless:true});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));const res={};
 await p.setViewport({width:390,height:844,deviceScaleFactor:2});await p.goto('http://127.0.0.1:8765/zz_lay.html');await p.evaluate(()=>localStorage.clear());await p.reload();await W8(1800);
 const setup=lang=>p.evaluate(lang=>X(`S.lang='${lang}';S.learned={};W.filter(w=>['date','reply','kaiwa'].includes(w.sc)).forEach(w=>S.learned[w.id]=1);const d0=new Date();for(let i=0;i<12;i++){const t=new Date(d0);t.setDate(t.getDate()-i*3-20);S.sdays[t.toISOString().slice(0,10)]=1}prInit();['w30','m12','w50','p-naka','sc-reply'].forEach(id=>S.pr.got[id]=today());S.pr.use.pets=['neko'];save();view='v2pr';PRTAB='bg';PRMINI=0;PRFULL=0;render();scrollTo(0,0);1`),lang);
 await setup('ja');
 /* 1. press each locked kind with a real tap; a card must come; then owned ones change at once */
 const tap=async(sel,tab,filt)=>{if(tab)await p.evaluate(t=>X(`prTabGo('${t}')`),tab);await W8(300);
  const h=await p.evaluateHandle((s,f)=>[...document.querySelectorAll(s)].find(e=>f?e.textContent.includes(f):true)||null,sel,filt);const el=h.asElement();if(!el)return {sel,found:false};
  await el.evaluate(e=>e.scrollIntoView({block:'center'}));await W8(250);const sf0=await p.evaluate(()=>{window._sf=[];return 1});await el.click();await W8(350);
  const r=await p.evaluate(()=>{const l=document.querySelector('.pr-lock');return {card:!!l,text:l?l.innerText.replace(/\n+/g,' / ').slice(0,90):null,sfx:window._sf.slice()}});
  await p.screenshot({path:`${OUT}/lock_${(tab||'bg')}_${res.n=(res.n||0)+1}.png`});
  const ok=await p.$('.pr-lock [data-prlkx]');if(ok)await ok.click();await W8(200);r.closed=!(await p.$('.pr-lock'));return {sel,found:true,...r}};
 await p.evaluate(()=>X("const _s=sfx;sfx=function(k){(window._sf=window._sf||[]).push(k);return _s(k)};1"));
 const L=[];
 L.push(await tap('[data-prbg].pr-no','bg'));
 L.push(await tap('[data-prbg].pr-no','bg','もらえる'));
 L.push(await tap('[data-pred].pr-no','pet'));
 L.push(await tap('[data-prit].pr-no','pet'));
 L.push(await tap('[data-prth].pr-no','col'));
 L.push(await tap('[data-prlockb]','col'));
 res.locks=L;
 const own=await p.evaluate(async()=>{const o={};X("prTabGo('bg')");await new Promise(r=>setTimeout(r,300));const bg=[...document.querySelectorAll('[data-prbg]:not(.pr-no)')].find(e=>e.dataset.prbg!==X('S.pr.use.bg'));const b0=X('S.pr.use.bg');bg.click();await new Promise(r=>setTimeout(r,200));o.bg=[b0,X('S.pr.use.bg'),!!document.querySelector('.pr-lock')];
  X("prTabGo('col')");await new Promise(r=>setTimeout(r,300));const th=[...document.querySelectorAll('[data-prth]:not(.pr-no)')].find(e=>e.dataset.prth!==X('S.pr.use.th'));if(th){const t0=X('S.pr.use.th');th.click();await new Promise(r=>setTimeout(r,200));o.th=[t0,X('S.pr.use.th'),!!document.querySelector('.pr-lock')]}return o});
 res.owned=own;
 /* 2. tabs: where the list starts after a switch, small and big, 4 heights */
 const pos=[];for(const H of [600,664,750,844]){await p.setViewport({width:390,height:H,deviceScaleFactor:1});await p.evaluate(()=>X("view='v2pr';PRTAB='bg';PRMINI=0;PRFULL=0;for(const k in PRSY)delete PRSY[k];render();scrollTo(0,0);1"));await W8(300);
  for(const [mode,t] of [['big','pet'],['big','col'],['big','bg'],['reset'],['mini','pet'],['mini','col'],['mini','bg'],['mini','pet']]){if(mode==='reset'){await p.evaluate(()=>X('for(const k in PRSY)delete PRSY[k];1'));continue}
   if(mode==='mini'){await p.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));await W8(300)}else{await p.evaluate(()=>scrollTo(0,0));await W8(300)}
   const sel=mode==='mini'?`#prtop .pr-mt [data-prtab="${t}"]`:`.pill2 [data-prtab="${t}"]`;const el=await p.$(sel);if(!el){pos.push({H,mode,t,found:false});continue}
   if(mode==='big')await el.evaluate(e=>e.scrollIntoView({block:'center'}));await W8(150);   await el.click();await W8(400);
   pos.push(await p.evaluate((H,mode,t)=>{const g=document.querySelector('.pr-g');if(!g)return {H,mode,t,err:'no pr-g',view:X('view'),lock:!!document.querySelector('.pr-lock,.pr-ask'),html:app.innerHTML.slice(0,200)};const _u=0,tp=document.getElementById('prtop');const gr=g.getBoundingClientRect(),tr=tp.getBoundingClientRect();return {H,mode,t,tab:X('PRTAB'),gap:Math.round(gr.top-tr.bottom),listVisible:gr.top<innerHeight-40&&gr.top>=tr.bottom-2,mini:tp.classList.contains('pr-mini')}},H,mode,t))}}
 res.tabPos=pos;res.errs=errs;console.log(JSON.stringify(res,null,1));await b.close()})();
