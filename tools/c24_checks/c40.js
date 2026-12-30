const {JSDOM}=require('jsdom');const fs=require('fs');
let html=fs.readFileSync('/home/user/nihongo/v2.html','utf8').replace('render();addFuri(document.body);\n}','window.NOINTRO=1;window.X=c=>eval(c);window.TQOFF=1;render();addFuri(document.body);\n}');
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/v2.html'});dom.window.scrollTo=()=>{};
dom.window.RF=p=>fs.readFileSync(p,'utf8');
setTimeout(()=>{const X=dom.window.X;
 const r=X(fs.readFileSync('/tmp/jsd/c40in.js','utf8'));
 fs.writeFileSync('/tmp/e11/i26/c40out.json',r);const o=JSON.parse(r);
 console.log(JSON.stringify({scope:o.scope,noClue:o.noClue,noWhy:o.noWhy,empty:o.empty,badOnly:o.badOnly,endBad:o.endBad,qmissN:o.qmiss.length,rep10:o.rep10,replBad:o.replBad,replDone:o.replDone},null,0));
 console.log(o.qmiss.slice(0,400).join('\n'));process.exit(0)},1500);
