/* 確かめ方2: no wrong choice is a form that can really be said (independent list of sayable forms) */
const {JSDOM}=require('jsdom');const fs=require('fs');
let html=fs.readFileSync('/home/user/nihongo/v2.html','utf8').replace('render();addFuri(document.body);\n}','window.X=c=>eval(c);window.TQOFF=1;render();addFuri(document.body);\n}');
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/v2.html'});
eval(fs.readFileSync('/tmp/jsd/t1.js','utf8').split('setTimeout(')[0].split("const ROW=")[1].replace(/^/,'var ROW='));
const n=s=>String(s).replace(/[ 　？?↗！!。]/g,'');
function sayV(d,g){const s=new Set(),st=d.slice(0,-1),l=d.slice(-1),pre=d.slice(0,-2),kuru=d.endsWith('くる');
 ['masu','tai','nai','vol','te','ta','teiru','teinai','teita','q','qta','temoii','dame','naide','nakya','pot','potnai','potta','tara','ba','tekara','nagara','miru','chatta','koto','hou','imp'].forEach(f=>R(d,g,f).forEach(x=>s.add(n(x))));
 const te=R(d,g,'te')[0],nai=R(d,g,'nai')[0],ms=R(d,g,'masu')[1].replace(/ます$/,'');
 [d,ms,te,R(d,g,'ta')[0],te+'る',te+'ない',te+'た',te+'は',te+'はだめ',te+'はいけない',te.replace(/て$/,'ちゃ').replace(/で$/,'じゃ'),te.replace(/て$/,'ちゃう').replace(/で$/,'じゃう'),nai.replace(/い$/,'くちゃ'),nai.replace(/い$/,'ければ'),nai.replace(/い$/,'くて'),nai.replace(/い$/,'かった')].forEach(x=>s.add(n(x)));
 if(g===2)['れる','れない','れた','れます','られる','させる','られない','させない'].forEach(x=>s.add(st+x));
 if(g===1){const r=ROW[l];[r[0]+'れる',r[0]+'せる',r[3]+'ない',r[3]+'た',r[3]+'ます',r[3]+'ば'].forEach(x=>s.add(st+x))}
 if(g===3){if(kuru)['これる','これない','こさせる','こられる'].forEach(x=>s.add(pre+x));else['される','させる','できない','できた'].forEach(x=>s.add(pre+x))}
 return s}
function sayA(d,p){const s=new Set(),N='';['d','nai','ta','nakatta','q','qta','te','naru','sugi','sou'].forEach(f=>RA(d,p,f,N).forEach(x=>s.add(n(x))));
 const st=d==='いい'?'よ':d.slice(0,-1);[d,d+'ね',d+'よ',d+'の'].forEach(x=>s.add(n(x)));if(p==='ia')s.add(n(d+'な'));/* な-adjectives: 「きれいな」 only before a noun */
 ['じゃない','じゃん','でしょう'].forEach(x=>{if(p==='ia')s.add(d+x)});
 if(p==='ia')[st+'く',st+'さ',st+'くないです',st+'ければ'].forEach(x=>s.add(x));else[d+'に',d+'じゃありません',d+'ではない',d+'では',d+'じゃ'].forEach(x=>s.add(x));
 if(d==='いい')['いいじゃない','いいね'].forEach(x=>s.add(x));return s}
setTimeout(()=>{const X=dom.window.X;const VB=X('VB'),keys=X('Object.keys(F24)');let checked=0,bad=[];
 const chk=(d,w,src)=>{const v=VB.find(x=>x[0]===d);const S=v?sayV(d,v[2]):sayA(d,X(`adjInfo('${d}').p`));checked++;if(S.has(n(w)))bad.push([src,d,w])};
 /* 1) practice questions: every verb × every form × both styles */
 VB.forEach(([d,,g])=>keys.forEach(k=>[false,true].forEach(p=>X(`c24wrong('${k}','${d}',${p})`).forEach(o=>chk(d,o.s,'練習 '+k)))));
 /* 2) adjectives */
 const ad=[...X(`adjList('ia').map(a=>[a.ja,'ia'])`),...X(`adjList('na').map(a=>[a.ja,'na'])`)];
 ad.forEach(([d,p])=>Object.keys(X('A24')).forEach(fk=>[false,true].forEach(pol=>X(`a24wrong('${fk}','${d}','${p}',${pol})`).forEach(o=>chk(d,o.s,'練習 a:'+fk)))));
 /* 3) quiz and review questions (today's quiz uses these) */
 X(`view='v2flow'`);const cks=X(`CF.map(f=>f[0])`);
 VB.forEach(([d])=>cks.forEach(fk=>[false,true].forEach(p=>{const q=X(`(()=>{const q=conjQ('${d}|${fk}',${p});return {r:q.r,c:q.c,alt:Object.keys(q.alt||{})}})()`);q.c.filter(o=>o!==q.r&&!q.alt.includes(o)).forEach(o=>chk(d,o,'問題 '+fk))})));
 ad.forEach(([d])=>['d','nai','ta','nakatta','q','qta','te','naru','sugi','sou'].forEach(fk=>[false,true].forEach(p=>{const q=X(`(()=>{const q=conjQ('a:${d}|${fk}',${p});return {r:q.r,c:q.c,alt:Object.keys(q.alt||{})}})()`);q.c.filter(o=>o!==q.r&&!q.alt.includes(o)).forEach(o=>chk(d,o,'問題 a:'+fk))})));
 /* 4) all 274 sessions (practice + まとめ conjugation questions; the situation choices are right forms used in the wrong place, so they are left out here) */
 let sess=0;for(let s=1;s<=274;s++){const P=X(`(()=>{const P=c24plan(${s});return P.qs.map(q=>({d:q.d,r:q.r,c:q.c,sit:!!q.sit}))})()`);sess++;P.forEach(q=>{if(q.sit)return;q.c.filter(o=>o!==q.r).forEach(o=>chk(q.d,o,'回'+s))})}
 const cat={};bad.forEach(b=>{const k=b[0].replace(/^回\d+/,"回");cat[k]=(cat[k]||0)+1});console.log(JSON.stringify({checked,sessions:sess,bad:bad.length,cat,first:bad.filter(b=>!b[0].startsWith("問題")).slice(0,40)}));process.exit(0)},3500);
