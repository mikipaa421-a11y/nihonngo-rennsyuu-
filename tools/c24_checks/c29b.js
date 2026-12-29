const c=require('@sparticuz/chromium');const pp=require('puppeteer-core');const fs=require('fs');
const OUT='/tmp/c24/s29';fs.mkdirSync(OUT,{recursive:true});const W8=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await pp.launch({executablePath:await c.executablePath(),args:[...c.args,'--autoplay-policy=no-user-gesture-required'],headless:true});
 const res={ways:[]};const errs=[];
 for(const way of ['watch','close','later','offline']){const p=await b.newPage();p.on('pageerror',e=>errs.push(way+': '+e.message));const mp4=[];await p.setRequestInterception(true);
  p.on('request',r=>{if(/\.mp4/.test(r.url())){mp4.push(r.url().split('/').pop());if(way==='offline')return r.abort('internetdisconnected')}r.continue()});
  await p.setViewport({width:390,height:844,deviceScaleFactor:2});await p.goto('http://127.0.0.1:8765/zz_lay.html');await p.evaluate(()=>localStorage.clear());await p.reload();await W8(1600);
  /* a record that must stay as it is */
  await p.evaluate(()=>X("S.words={x1:{box:3,due:'2027-01-01'}};S.learned={x1:1};S.stamps=['2026-12-20'];save();1"));const rec0=await p.evaluate(()=>JSON.stringify([X('S.words'),X('S.learned'),X('S.stamps')]));
  let steps=[],seen=false,mp4Before=null;
  for(let i=0;i<20;i++){const s=await p.evaluate(()=>X('view')==='v2open'?X('opSteps()[Math.min(OPN,opSteps().length-1)]'):X('view'));steps.push(s);
   if(s===10&&!seen){seen=true;mp4Before=mp4.length;await p.screenshot({path:`${OUT}/op_vid_${way}.png`});
    if(way==='later'){await p.click('.v2l[data-opn]');await W8(500);continue}
    await p.click('.v2b[data-opvid]');await W8(900);
    if(way==='watch'){await p.evaluate(()=>{const v=document.querySelector('#gvp video');v.playbackRate=16});await p.waitForFunction(()=>{const e=document.querySelector('#gvp .gvp-end');return e&&!e.hidden},{timeout:20000}).catch(()=>{});
     res.endBtns=await p.evaluate(()=>[...document.querySelectorAll('#gvp .gvp-end button')].map(b=>b.textContent.trim()));await p.screenshot({path:`${OUT}/op_end.png`});await p.click('[data-gvintro]')}
    else if(way==='close'){await W8(600);await p.click('[data-gvx]')}
    else{await p.waitForFunction(()=>{const e=document.querySelector('#gvp .gvp-err');return e&&!e.hidden},{timeout:8000}).catch(()=>{});res.errBtns=await p.evaluate(()=>[...document.querySelectorAll('#gvp .gvp-err button')].map(b=>b.textContent.trim()));await p.screenshot({path:`${OUT}/op_err.png`});await p.click('.gvp-err [data-gvintro]')}
    await W8(500);continue}
   if(s!=='v2open'&&typeof s!=='number')break;
   const nx=await p.$('.v2b[data-opn]')||await p.$('[data-opday1]')||await p.$('[data-opn]');if(!nx)break;await nx.click();await W8(450)}
  const rec1=await p.evaluate(()=>JSON.stringify([X('S.words'),X('S.learned'),X('S.stamps')]));
  res.ways.push({way,steps:steps.join(' '),sawVideoScreen:seen,mp4BeforePress:mp4Before,mp4:mp4.length,end:await p.evaluate(()=>X('view')),noVideoLeft:!(await p.$('#gvp')),recordSame:rec0===rec1,lastSmallLink:steps.length});
  await p.close()}
 /* replay from settings shows the same screen */
 {const p=await b.newPage();await p.setViewport({width:390,height:844});await p.goto('http://127.0.0.1:8765/zz_lay.html');await W8(1500);await p.evaluate(()=>X("localStorage.setItem(PFX+'-intro-seen','1');OPREPLAY=1;OPN=0;view='v2open';render();1"));
  let has=false;for(let i=0;i<14;i++){const s=await p.evaluate(()=>X('opSteps()[Math.min(OPN,opSteps().length-1)]'));if(s===10){has=true;break}const nx=await p.$('.v2b[data-opn]')||await p.$('[data-opn]');if(!nx)break;await nx.click();await W8(350)}
  res.replayHasScreen=has;res.oldLinkGone=await p.evaluate(()=>!document.querySelector('.gv-op'));await p.close()}
 /* 29-2: settings top card */
 const L=[];for(const lang of ['ja','vi'])for(const Wd of [320,390]){const p=await b.newPage();await p.setViewport({width:Wd,height:740,deviceScaleFactor:2});await p.goto('http://127.0.0.1:8765/zz_lay.html');await W8(1300);
  await p.evaluate(l=>X(`S.lang='${l}';view='v2set';render();scrollTo(0,0);1`),lang);await W8(400);
  L.push(await p.evaluate((lang,Wd)=>{const c=document.querySelector('.gv-topc'),r=c.getBoundingClientRect(),h=document.querySelector('.pr-now');const n=app.querySelectorAll('[data-v2go="guide2"]').length;const kids=[...app.children];
   const cut=[...c.querySelectorAll('b,span')].filter(e=>e.scrollWidth>e.clientWidth+1).length;return {lang,Wd,cardTop:Math.round(r.top),cardH:Math.round(r.height),secondIsCard:kids[1]===c,homeTop:Math.round(h.getBoundingClientRect().top),homeSeen:h.getBoundingClientRect().top<innerHeight-80,guideButtons:n,cut}},lang,Wd));
  await p.screenshot({path:`${OUT}/set_${Wd}_${lang}.png`});
  if(lang==='ja'&&Wd===390){await p.click('.gv-topc');await W8(400);L[L.length-1].opens=await p.evaluate(()=>X('view')+' list:'+!!document.querySelector('.gv-list'))}
  await p.close()}
 res.settings=L;res.errs=errs;console.log(JSON.stringify(res,null,1));await b.close()})();
