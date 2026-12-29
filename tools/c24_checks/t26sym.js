const {JSDOM}=require('jsdom');const fs=require('fs');
let html=fs.readFileSync('/home/user/nihongo/v2.html','utf8').replace('render();addFuri(document.body);\n}','window.X=c=>eval(c);window.TQOFF=1;render();addFuri(document.body);\n}');
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/v2.html'});dom.window.scrollTo=()=>{};
setTimeout(()=>{const X=dom.window.X,D=dom.window.document;const bad=[];let n=0;
 X("prInit();S.learned={};W.slice(0,60).forEach(w=>S.learned[w.id]=1);save()");
 const vis=el=>{let t='';const walk=e=>{if(e.nodeType===3){t+=e.textContent;return}if(e.nodeType!==1)return;const st=dom.window.getComputedStyle(e);if(st.display==='none'||e.tagName==='SCRIPT'||e.tagName==='STYLE')return;e.childNodes.forEach(walk)};walk(el);return t};
 const chk=(where)=>{n++;const t=vis(D.body);const m=t.match(/<|>|&lt;|&gt;|undefined|NaN|\[object/);if(m)bad.push(where+': '+t.slice(Math.max(0,m.index-30),m.index+20))};
 for(const lang of ['ja','vi']){X(`S.lang='${lang}'`);
  Object.keys(X('V2VIEWS')).forEach(v=>{try{X(`view='${v}';render()`);chk(lang+' '+v)}catch(e){}});
  ['bg','pet','col'].forEach(t=>{try{X(`view='v2pr';PRTAB='${t}';render()`);chk(lang+' v2pr '+t)}catch(e){}});
  ['w100','d30','sc-date','m1','m11','th-sakura'].forEach(id=>{try{X(`prLock(PRGI['${id}'])`);chk(lang+' lock '+id);X("document.querySelectorAll('.pr-lock').forEach(z=>z.remove())")}catch(e){bad.push('err '+id+e.message)}});
  ['startPrac([])',"alertBox('コピーしたよ。','Đã sao chép.')"].forEach(c=>{try{X(c);chk(lang+' '+c)}catch(e){}})}
 console.log(JSON.stringify({screens:n,bad:bad.length,ex:bad.slice(0,10)}));process.exit(0)},3500);
