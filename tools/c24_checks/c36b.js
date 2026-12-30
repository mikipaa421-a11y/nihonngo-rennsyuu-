const {JSDOM}=require('jsdom');const fs=require('fs');
let html=fs.readFileSync('/home/user/nihongo/v2.html','utf8').replace('render();addFuri(document.body);\n}','window.NOINTRO=1;window.X=c=>eval(c);window.TQOFF=1;render();addFuri(document.body);\n}');
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/v2.html'});dom.window.scrollTo=()=>{};
setTimeout(()=>{const X=dom.window.X;console.log(X(`JSON.stringify([f24('imp','にげる',2),f24('tara','つく',1),a24('さむい','ia','naru'),a24('さむい','ia','ta'),a24('しろい','ia','noun'),vg('にげる'),vg('つく')])`));
 const q=X(`(()=>{const q=a24mk('nai','しずか','na',false);const o=q.c.find(x=>x.includes('くない'));q.ans=o;q.ok=false;return c24fb(q).match(/<div class="w36">([\\s\\S]*?)<\\/div>/)[1].replace(/<[^>]+>/g,'')})()`);console.log(q);process.exit(0)},1500);
