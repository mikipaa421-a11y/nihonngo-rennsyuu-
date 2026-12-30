const {JSDOM}=require('jsdom');const fs=require('fs');
let html=fs.readFileSync('/home/user/nihongo/v2.html','utf8').replace('render();addFuri(document.body);\n}','window.NOINTRO=1;window.X=c=>eval(c);window.TQOFF=1;render();addFuri(document.body);\n}');
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/v2.html'});dom.window.scrollTo=()=>{};
setTimeout(()=>{const X=dom.window.X;const out={};
 // 24 cases: box 0-5 x 4 sequences, same day
 out.table=X(`(()=>{const rows=[];const seqs={'x':[0],'xx':[0,0],'xo':[0,1],'xox':[0,1,0]};let oneDrop=0;
  for(let b=0;b<=5;b++)for(const [nm,sq] of Object.entries(seqs)){const id='eki';S.words[id]={box:b,due:addDays(5)};const st=[];
   sq.forEach((o,i)=>{grade(id,!!o);const w=S.words[id];st.push(w.box+'/'+(w.ng||0)+'/'+(w.due===addDays(1)?'+1':w.due));if(i===0&&!o&&w.box<b)oneDrop++});rows.push([b,nm,st.join(' → ')])}
  return JSON.stringify({rows,oneDrop})})()`);
 // next-day sequences: crown -> x(day1) -> x(day2) -> x(day3) -> x(day4)
 out.days=X(`(()=>{const id='eki';S.words[id]={box:5,due:today()};const o=[];for(let d=0;d<4;d++){grade(id,false);const w=S.words[id];o.push(w.box+'/'+w.ng);if(w.nw)w.nw=addDays(-1);if(w.nd)w.nd=addDays(-1)}return o.join(' → ')})()`);
 // redo same day: wrong then right x3; wrong x4 same day
 out.redo=X(`(()=>{const id='eki';S.words[id]={box:4,due:today()};grade(id,false);grade(id,true);const a=S.words[id].box+'/'+S.words[id].ng+'/'+(S.words[id].due===addDays(1));S.words[id]={box:4,due:today()};for(let i=0;i<4;i++)grade(id,false);const b=S.words[id].box+'/'+S.words[id].ng;S.words[id]={box:5,due:today()};for(let i=0;i<6;i++)grade(id,false);return a+' | 4wrong:'+b+' | crown6wrong:'+S.words[id].box})()`);
 // conj same
 out.conj=X(`(()=>{const k='taberu|te';S.conj=S.conj||{};S.conj[k]={box:5,due:today()};cgrade(k,false);const a=S.conj[k].box+'/'+S.conj[k].ng;cgrade(k,false);return a+' → '+S.conj[k].box+'/'+S.conj[k].ng})()`);
 // old record without ng; wSt
 out.wst=X(`(()=>{S.words.eki={box:4,due:today()};S.learned.eki=1;grade('eki',false);const a=wSt('eki');grade('eki',true);return a+'→'+wSt('eki')})()`);
 // merge
 out.merge=X(`(()=>{const L={words:{eki:{box:3,due:'2027-01-02',ng:1,at:200}}},R={words:{eki:{box:5,due:'2027-02-01',ng:0,at:100}}};const o=mergeS(L,R);const o2=mergeS({words:{eki:{box:3,due:'2027-01-02'}}},R);return JSON.stringify([o.words.eki,o2.words.eki])})()`);
 // kw
 out.kw=X(`(()=>{KWS.t=KWS.t||{};const key='x|a';KWS.t[key]={lv:4,seen:1,due:today(),q:{c:['a','b']}};const r0={...KWS.t[key]};kw39(key,r0,false);const a=KWS.t[key].lv+'/'+KWS.t[key].ng;const r1={...KWS.t[key]};KWS.t[key].lv=0;kw39(key,r1,false);return a+' → '+KWS.t[key].lv+'/'+KWS.t[key].ng})()`);
 console.log(JSON.stringify(out,null,1));process.exit(0)},1500);
