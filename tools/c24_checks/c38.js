const {JSDOM}=require('jsdom');const fs=require('fs');
const mk=f=>{let html=fs.readFileSync(f,'utf8').replace('render();addFuri(document.body);\n}','window.NOINTRO=1;window.X=c=>eval(c);window.TQOFF=1;render();addFuri(document.body);\n}');const d=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/v2.html'});d.window.scrollTo=()=>{};return d};
const N=mk('/home/user/nihongo/v2.html'),O=mk('/tmp/e11/i26/v2_old.html');
setTimeout(()=>{const X=N.window.X,XO=O.window.X;const out={};
 const D=JSON.parse(fs.readFileSync('/tmp/e11/i26/w38.json','utf8'));
 /* 1 the 43 questions: box, mark and reasons exactly as written */
 out.t43=X(`(()=>{const D=${JSON.stringify(D)};let n=0,diff=[],shown=0;for(const id in D){const f=WHYF[id];if(!f){diff.push(id+' none');continue}n++;if(f.m!==D[id].m||f.clue[0]!==D[id].clue[0]||f.clue[1]!==D[id].clue[1])diff.push(id+' clue');
   for(const o in D[id].why){const q=Q.find(q=>q.w===id);if(q.alt&&q.alt[o])continue;if(!q.c.includes(o)){diff.push(id+' gone '+o);continue}const e=f.why[o];if(!e||e[0]!==D[id].why[o][0]||e[1]!==D[id].why[o][1])diff.push(id+' '+o)}
   const q0=Q.find(q=>q.w===id);const q={...q0,k:'fill',t:'w',r:q0.c[0],svi:q0.vi};S.lang='ja';const h=whyHtml(q);if(h.includes('class="c38"')&&(D[id].m==='–'||h.includes('c38m')))shown++}
   return JSON.stringify({n,shown,diff})})()`);
 /* 2 all 1408 x every choice, both languages: no reason ends with the two fixed sentences */
 out.all=X(`(()=>{let n=0,bad=[];for(const q0 of Q){const q={...q0,k:'fill',t:'w',r:q0.c[0],svi:q0.vi};const I=w38Info(q);for(const o of q.c){if(o===q.r||(q.alt&&q.alt[o]))continue;n++;const e=w38Reason(q,o,I);if(/ここでは つかわない[。]?$/.test(String(e[1]).trim())||/không dùng.*ở đây[.]?$/.test(String(e[0]).trim()))bad.push(q.w+':'+o)}}return JSON.stringify({questions:Q.length,choices:n,bad:bad.length,ex:bad.slice(0,5)})})()`);
 /* 38-4 */
 out.pol=X('JSON.stringify(chk38())');
 /* 4 conversations outside 40A: reasons unchanged */
 const scope=X(`JSON.stringify((()=>{const cv=[];GPLAN.filter(r=>r.n<=30).forEach(r=>gConvIds(r).forEach(id=>cv.push(id)));return cv})())`);
 const nw=JSON.parse(X(`JSON.stringify(KWC.map(c=>[c.id,c.l.map(l=>l.why||null)]))`)),ow=JSON.parse(XO(`JSON.stringify(KWC.map(c=>[c.id,c.l.map(l=>l.why||null)]))`));
 const sc=new Set(JSON.parse(scope));let same=0,changed=[],inScope=0;const om=new Map(ow);for(const [id,w] of nw){if(sc.has(id)){inScope++;continue}if(JSON.stringify(w)===JSON.stringify(om.get(id)))same++;else changed.push(id)}
 out.kwc={all:nw.length,inScope40A:inScope,sameOutside:same,changedOutside:changed};
 console.log(JSON.stringify(out,null,1));process.exit(0)},2500);
