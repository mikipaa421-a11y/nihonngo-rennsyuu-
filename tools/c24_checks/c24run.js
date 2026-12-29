// 8 days of the date scene in a row, with a name change; surprise test forced on day 4; card completion on day 7; background change
const {JSDOM}=require('jsdom');const fs=require('fs');
let html=fs.readFileSync('/home/user/nihongo/v2.html','utf8').replace('render();addFuri(document.body);\n}','window.X=c=>eval(c);window.TQOFF=1;render();addFuri(document.body);\n}');
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/v2.html'});dom.window.scrollTo=()=>{};dom.window.HTMLMediaElement.prototype.play=()=>Promise.resolve();dom.window.HTMLMediaElement.prototype.pause=()=>{};
const spoken=[];dom.window.speechSynthesis={speak(u){spoken.push(u.text);setTimeout(()=>u.onend&&u.onend(),1)},cancel(){}};dom.window.SpeechSynthesisUtterance=function(t){this.text=t};
const errs=[];dom.window.addEventListener('error',e=>errs.push(e.message+' @'+e.lineno));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

const VIRE=/[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i;
(async()=>{await sleep(900);const X=dom.window.X,D=dom.window.document;const C=s=>{const b=D.querySelector(s);if(!b)return false;b.click();return true};
 for(let i=0;i<14&&X('view')==='v2open';i++){(C('[data-opn]')||(C('[data-opday1]')&&X("view='v2home';render();1")))}
 X(`S.lang='${process.env.LANG24||'vi'}';save()`);
 const START=+process.env.START||0;if(START)X(`S.cj24={n:${START},m:{},u:{},seen:1};save()`);
 const issues=[],rows=[];const NDAYS=+process.env.NDAYS||20;
 for(let day=0;day<NDAYS;day++){
  if(day>0){X(`(()=>{const sh=d=>{const t=new Date(d+'T12:00:00');t.setDate(t.getDate()-1);return t.toISOString().slice(0,10)};S.flow.d=sh(S.flow.d);S.stamps.forEach(s=>s.d=sh(s.d));S.cards.forEach(c=>c.forEach(s=>s.d=sh(s.d)));const nd={};Object.keys(S.sdays).forEach(k=>nd[sh(k)]=1);S.sdays=nd;if(S.gcj){if(S.gcj.d)S.gcj.d=sh(S.gcj.d);if(S.gcj.done)S.gcj.done=sh(S.gcj.done)}if(S.gpr)Object.keys(S.gpr).forEach(k=>S.gpr[k]=sh(S.gpr[k]));Object.values(S.words).forEach(w=>{if(w.due)w.due=sh(w.due)});Object.values(S.conj||{}).forEach(w=>{if(w.due)w.due=sh(w.due)});save()})()`)}
  X("go('v2home')");C('[data-v2start]');let guard=0,last='',steps=[],scr=0,info=null,cq=[];
  while(guard++<500){if(D.querySelector('[data-fl=introgo]')){C('[data-fl=introgo]');continue}const v=X('view');const s=X('S.flow&&S.flow.steps[S.flow.i]');if(v==='v2home'||v==='v2bg')break;if(s!==last){steps.push(s);last=s}
   if(v==='pop'){if(C('[data-pq]'))C('[data-pqn]');else if(!C('[data-fl=popdone]'))break;continue}
   if(s==='conj'&&X('!!S.flow.c24')){
    if(!info){info=JSON.parse(X('JSON.stringify((()=>{const P=c24cur();return {n:P.n,k:P.k,cy:P.cy,sc:P.sc.slice(),w:P.qs.map(q=>q.d+(q.un?"*":"")+(q.ty?"(打)":"")),r:P.qs.map(q=>q.r)}})())'))}
    scr++;const app=D.getElementById('app'),txt=app.textContent;
    if(/undefined|null|NaN|\[object/.test(txt))issues.push('day'+(day+1)+' bad text '+txt.match(/.{0,30}(undefined|null|NaN|\[object).{0,10}/)[0]);
    const id=X('(()=>{const P=c24cur();return P.sc[P.i]})()');
    if(process.env.LANG24!=='ja'){const expl=[...app.querySelectorAll('.c24 .vi,.c24 .g,.c24 .wa,.c24 .small,.c24 h1')].map(e=>e.textContent).join(' ');if(!VIRE.test(expl))issues.push('day'+(day+1)+' '+id+': no Vietnamese')}
    if(/^[qr]\d/.test(id)){const q=JSON.parse(X('JSON.stringify((()=>{const P=c24cur(),id=P.sc[P.i];return id[0]==="r"?P.rq[+id.slice(1)]:P.qs[+id.slice(1)]})())'));
     const wrongFirst=id==='q0';/* answer the first question wrong on purpose, the rest right */
     if(q.ty){const inp=app.querySelector('[data-c24in]');inp.value=wrongFirst?'あいう':q.r.replace(/[ ？↗]/g,'');C('[data-c24=chk]')}
     else{const bs=[...app.querySelectorAll('[data-c24=pick]')];const b=wrongFirst?bs.find(x=>x.dataset.v!==q.r):bs.find(x=>x.dataset.v===q.r);(b||bs[0]).click()}
     const after=D.getElementById('app');const fb=[...after.querySelectorAll('.c24 .c')].pop();const ft=fb?fb.textContent:'';
     if(wrongFirst&&process.env.LANG24!=='ja'&&!VIRE.test(ft))issues.push('day'+(day+1)+' '+id+': wrong answer without Vietnamese why');
     if(wrongFirst&&!q.ty&&!(q.why&&Object.keys(q.why).length))issues.push('day'+(day+1)+' '+id+': no why');}
    C('[data-c24=next]');continue}
   if(s==='new'||s==='conj'){C('[data-fl=next]');continue}
   if(s==='card'){C('[data-fl=flip]');C('[data-fl=got]');continue}
   if(s==='rev'||s==='quiz'){const q=JSON.parse(X('JSON.stringify(S.flow.q[S.flow.qi])'));if(q.t==='c'&&s==='quiz')cq.push(q.key);const r=q.r;const bs=[...D.querySelectorAll('[data-fa]')];if(!bs.length){issues.push('no choices '+s);break}(bs.find(x=>x.dataset.fa===r)||bs[0]).click();C('[data-fl=qnext]');continue}
   if(s==='speak'){C('[data-fl=said]');await sleep(20);continue}
   if(s==='train'||s==='trainall'){X('fl().ts=null;fl().tmemo=0;flNext()');continue}if(s==='stamp'){C('[data-fl=stamp]');C('[data-fl=end]');continue}
   issues.push('stuck at '+s);break}
  if(X('view')==='v2bg'){C('[data-bgp=night]');C('[data-bgok]');}
  const n=X('(S.cj24||{}).n');
  console.log(JSON.stringify({day:day+1,gn:X('S.flow.gn'),sc:X('S.flow.sc'),c24:info?{n:info.n,k:info.k,cy:info.cy,screens:scr,plan:info.sc.length,words:info.w.join('・'),forms:info.r.join('・')}:null,quizConj:cq,count:n}));
 }
 console.log('issues',JSON.stringify(issues.slice(0,20)),issues.length);console.log('errs',JSON.stringify(errs.slice(0,5)));process.exit(0)
})();
