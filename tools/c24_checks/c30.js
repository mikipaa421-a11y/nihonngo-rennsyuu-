const c=require('@sparticuz/chromium');const pp=require('puppeteer-core');const fs=require('fs');
const OUT='/tmp/c24/s30';fs.mkdirSync(OUT,{recursive:true});const W8=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{fs.writeFileSync('/home/user/nihongo/zz_lay.html',fs.readFileSync('/home/user/nihongo/v2.html','utf8').replace('render();addFuri(document.body);\n}','window.X=c=>eval(c);render();addFuri(document.body);\n}'));
 const b=await pp.launch({executablePath:await c.executablePath(),args:c.args,headless:true});const res={};
 const RELAY='https://relay.test/exec';
 const mk=async(mode)=>{const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));const sent=[];let m={v:mode};await p.setRequestInterception(true);
  p.on('request',async r=>{const u=r.url();if(u.startsWith(RELAY)){sent.push(r.postData());const md=m.v;
    if(md==='offline')return r.abort('internetdisconnected');if(md==='slow'){await W8(20000);return r.respond({status:200,contentType:'application/json',body:'{"ok":1}'}).catch(()=>{})}
    if(md==='ok0')return r.respond({status:200,contentType:'application/json',body:'{"ok":0,"why":"server"}'});if(md==='broken')return r.respond({status:500,contentType:'text/html',body:'<html>oops'});
    return r.respond({status:200,contentType:'application/json',body:'{"ok":1}'})}
   if(/googleapis|gstatic|firebase/.test(u)&&!/127\.0\.0\.1/.test(u))return r.abort();r.continue()});
  await p.setViewport({width:390,height:844});await p.goto('http://127.0.0.1:8765/zz_lay.html?test=1');await p.evaluate(()=>localStorage.clear());await p.reload();await W8(1500);
  return {p,errs,sent,m}};
 const login=(p,url)=>p.evaluate(u=>X(`NTURL='${u}';NTREAL=true;FB={auth:{currentUser:{uid:'u1',getIdToken:async()=>'TOKEN-SECRET-123'}}};1`),url);
 const dayEnd=async p=>p.evaluate(async()=>{X(`localStorage.setItem(PFX+'-intro-seen','1');localStorage.setItem(PFX+'-ntseen','1');const ids=W.slice(0,5).map(w=>w.id);S.flow={d:today(),i:0,steps:['stamp'],words:ids,q:[],st:{},qi:0,conv:KWC[0].id};FLX=null;view='v2flow';render();1`);
  const t0=performance.now();X('flStampPress()');const t1=performance.now();await new Promise(r=>setTimeout(r,60));const e=document.querySelector('[data-fl="end"],[data-tab="m"],[data-fl="next"]');const t2=performance.now();if(e)e.click();await new Promise(r=>setTimeout(r,100));return {pressMs:Math.round(t1-t0),toHome:Math.round(performance.now()-t0),view:X('view'),stamped:X('stampedToday()')}});
 /* 1. one note per stamp, 4 fields */
 {const {p,errs,sent}=await mk('ok');await login(p,RELAY);const a=await dayEnd(p);await W8(600);const a2=await p.evaluate(()=>{X('flStampPress()');return 1});await W8(600);
  const body=sent[0]?JSON.parse(sent[0]):null;res.r1={sends:sent.length,keys:body?Object.keys(body):null,day:body&&body.day,n:body&&body.n,dOk:body&&/^\d{4}-\d\d-\d\d$/.test(body.d),queue:await p.evaluate(()=>X('ntGet()')),flow:a,errs};
  /* 5. the record keeps its shape; the token is nowhere */
  res.r5=await p.evaluate(()=>{const all=Object.keys(localStorage).map(k=>localStorage.getItem(k)).join('|');return {tokenInStorage:all.includes('TOKEN-SECRET'),tokenInPage:document.documentElement.outerHTML.includes('TOKEN-SECRET'),ntKeys:Object.keys(JSON.parse(localStorage.getItem(X('PFX')+'-nt'))),recordKeys:Object.keys(JSON.parse(localStorage.getItem(X('KEY')))).length,errlog:localStorage.getItem(X('PFX')+'-errlog')||''}});
  await p.close()}
 /* 2. no net / slow / ok:0 / broken: the study goes on at the same speed */
 res.r2=[];for(const md of ['offline','slow','ok0','broken']){const {p,errs,sent}=await mk(md);await login(p,RELAY);const a=await dayEnd(p);await W8(500);res.r2.push({md,...a,sends:sent.length,queue:await p.evaluate(()=>X('ntGet()')),errs});await p.close()}
 /* 3. back online: one more send; closed and opened again: sent then */
 {const {p,errs,sent,m}=await mk('offline');await login(p,RELAY);await dayEnd(p);await W8(500);const s1=sent.length;m.v='ok';await p.evaluate(()=>{window.dispatchEvent(new Event('online'))});await W8(1500);await p.evaluate(()=>{window.dispatchEvent(new Event('online'))});await W8(1500);
  res.r3a={beforeOnline:s1,afterOnline:sent.length,done:await p.evaluate(()=>X('ntGet().done')),errs};await p.close()}
 {const {p,errs,sent,m}=await mk('offline');await login(p,RELAY);await dayEnd(p);await W8(400);const s1=sent.length;m.v='ok';await p.reload();await W8(800);await login(p,RELAY);await W8(5000);
  res.r3b={beforeReopen:s1,afterReopen:sent.length,done:await p.evaluate(()=>X('ntGet()&&ntGet().done')),errs};await p.close()}
 /* 4. empty NTURL / no login: nothing goes out */
 {const {p,errs,sent}=await mk('ok');await p.evaluate(()=>X(`NTREAL=true;FB={auth:{currentUser:{uid:'u1',getIdToken:async()=>'TOKEN-SECRET-123'}}};1`));await dayEnd(p);await W8(500);await p.evaluate(()=>window.dispatchEvent(new Event('online')));await W8(1000);
  const net=[];p.on('request',r=>net.push(r.url()));await p.evaluate(()=>X("view='v2set';render();1"));await W8(300);await p.evaluate(()=>document.querySelector('[data-nttry]').click());await W8(400);const msg=await p.evaluate(()=>document.getElementById('ntout').textContent);
  res.r4a={emptyUrlSends:sent.length,tryMsg:msg,queueLeft:await p.evaluate(()=>X('ntGet()')),errs};await p.close()}
 {const {p,errs,sent}=await mk('ok');await p.evaluate(u=>X(`NTURL='${u}';NTREAL=true;FB=null;1`),RELAY);await dayEnd(p);await W8(500);await p.evaluate(()=>window.dispatchEvent(new Event('online')));await W8(1000);
  await p.evaluate(()=>X(`FB={auth:{currentUser:{uid:'u1',getIdToken:async()=>'TOKEN-SECRET-123'}}};1`));await p.evaluate(()=>window.dispatchEvent(new Event('online')));await W8(1200);
  res.r4b={noLoginSends:sent.length,queue:await p.evaluate(()=>X('ntGet()')),errs};await p.close()}
 /* test page: the real study does not send (NTREAL false), the try button does */
 {const {p,errs,sent}=await mk('ok');await p.evaluate(u=>X(`NTURL='${u}';FB={auth:{currentUser:{uid:'u1',getIdToken:async()=>'TOKEN-SECRET-123'}}};1`),RELAY);await dayEnd(p);await W8(600);const s1=sent.length;
  await p.evaluate(()=>X("view='v2set';render();1"));await W8(300);await p.evaluate(()=>document.querySelector('[data-nttry]').click());await W8(800);res.r4c={testPageStudySends:s1,trySends:sent.length-s1,tryOut:await p.evaluate(()=>document.getElementById('ntout').textContent),errs};
  await p.evaluate(()=>document.getElementById('ntout').scrollIntoView({block:'center'}));await p.screenshot({path:`${OUT}/try.png`});await p.close()}
 /* 6. the two places and the once-note */
 const L=[];for(const lang of ['ja','vi'])for(const Wd of [320,390]){const p=await b.newPage();await p.setViewport({width:Wd,height:740,deviceScaleFactor:2});await p.goto('http://127.0.0.1:8765/zz_lay.html?test=1');await p.evaluate(()=>localStorage.clear());await p.reload();await W8(1400);
  await p.evaluate(l=>X(`S.lang='${l}';save();OPN=opSteps().indexOf(5);view='v2open';render();scrollTo(0,0);1`),lang);await W8(400);const a=await p.evaluate(()=>!!document.querySelector('.nt30'));await p.screenshot({path:`${OUT}/stamp_${Wd}_${lang}.png`});
  await p.evaluate(()=>X("view='v2set';render();1"));await W8(300);const bx=await p.evaluate(()=>{const e=document.querySelector('.nt30');if(!e)return null;e.scrollIntoView({block:'center'});return e.closest('.v2card').querySelector('b').textContent});await W8(150);await p.screenshot({path:`${OUT}/set_${Wd}_${lang}.png`});
  await p.evaluate(()=>{localStorage.removeItem(X('PFX')+'-ntseen');localStorage.setItem(X('PFX')+'-intro-seen','1');X("view='v2home';render();1")});await W8(600);const once=await p.evaluate(()=>!!document.getElementById('nt30o'));await p.screenshot({path:`${OUT}/once_${Wd}_${lang}.png`});
  if(once){await p.click('[data-nt30ok]');await W8(200)}await p.evaluate(()=>X("view='v2home';render();1"));await W8(600);const again=await p.evaluate(()=>!!document.getElementById('nt30o'));
  const cut=await p.evaluate(()=>[...document.querySelectorAll('.nt30 div')].filter(e=>e.scrollWidth>e.clientWidth+1).length);
  L.push({lang,Wd,stampScreen:a,settingsCard:bx,onceShown:once,onceAgain:again,cut});await p.close()}
 res.r6=L;console.log(JSON.stringify(res,null,1));await b.close()})();
