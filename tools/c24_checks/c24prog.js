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
 const out=[];const N=()=>X('(S.cj24||{}).n||0');
 const shift=k=>X(`(()=>{const sh=d=>{const t=new Date(d+'T12:00:00');t.setDate(t.getDate()-${k});return t.toISOString().slice(0,10)};if(S.flow)S.flow.d=sh(S.flow.d);S.stamps.forEach(s=>s.d=sh(s.d));S.cards.forEach(c=>c.forEach(s=>s.d=sh(s.d)));const nd={};Object.keys(S.sdays).forEach(k=>nd[sh(k)]=1);S.sdays=nd;if(S.gpr)Object.keys(S.gpr).forEach(k=>S.gpr[k]=sh(S.gpr[k]));Object.values(S.words).forEach(w=>{if(w.due)w.due=sh(w.due)});Object.values(S.conj||{}).forEach(w=>{if(w.due)w.due=sh(w.due)});save()})()`);
 /* run today's flow; stopAt = number of conjugation screens after which she quits (null: to the end) */
 const day=async(stopAt)=>{X("go('v2home')");C('[data-v2start]');let g=0,sc=0;while(g++<500){if(D.querySelector('[data-fl=introgo]')){C('[data-fl=introgo]');continue}const v=X('view'),s=X('S.flow&&S.flow.steps[S.flow.i]');if(v==='v2home'||v==='v2bg')break;
  if(v==='pop'){if(C('[data-pq]'))C('[data-pqn]');else if(!C('[data-fl=popdone]'))break;continue}
  if(s==='conj'&&X('!!S.flow.c24')){if(stopAt!=null&&sc>=stopAt){C('[data-v2quit]');return 'quit'}sc++;const id=X('c24cur().sc[c24cur().i]');if(/^[qr]\d/.test(id)){const q=JSON.parse(X('JSON.stringify((()=>{const P=c24cur(),id=P.sc[P.i];return id[0]==="r"?P.rq[+id.slice(1)]:P.qs[+id.slice(1)]})())'));if(q.ty){D.querySelector('[data-c24in]').value=q.r;C('[data-c24=chk]')}else{const b=[...D.querySelectorAll('[data-c24=pick]')].find(x=>x.dataset.v===q.r);b.click()}}C('[data-c24=next]');continue}
  if(s==='new'||s==='conj'){C('[data-fl=next]');continue}if(s==='card'){C('[data-fl=flip]');C('[data-fl=got]');continue}
  if(s==='rev'||s==='quiz'){const r=X('S.flow.q[S.flow.qi].r');const bs=[...D.querySelectorAll('[data-fa]')];(bs.find(x=>x.dataset.fa===r)||bs[0]).click();C('[data-fl=qnext]');continue}
  if(s==='speak'){C('[data-fl=said]');await sleep(20);continue}if(s==='train'||s==='trainall'){X('fl().ts=null;fl().tmemo=0;flNext()');continue}if(s==='stamp'){C('[data-fl=stamp]');C('[data-fl=end]');continue}break}
  if(X('view')==='v2bg'){C('[data-bgp=night]');C('[data-bgok]')}return 'done'};
 const rec=(what)=>{const r={what,n:N(),cur:X('S.cj24&&S.cj24.cur?[S.cj24.cur.n,S.cj24.cur.k,S.cj24.cur.i]:null')};out.push(r);console.log(JSON.stringify(r))};
 await day();rec('1日目（活用なし）');shift(1);
 await day();rec('2日目 さいごまで');shift(1);
 await day(2);rec('3日目 活用の とちゅう（2画面）で やめた');
 await day();rec('3日目 もう一度 ひらいて さいごまで');shift(1);
 await day(0);rec('4日目 活用の まえで やめた');shift(5);
 await day();rec('5日 休んだあと さいごまで');shift(1);
 /* another phone: its record is older (n smaller) / newer (n bigger) / same n but further in the session */
 const me=JSON.parse(X('JSON.stringify(S)'));
 const older={...me,cj24:{...me.cj24,n:me.cj24.n-2,cur:null}},newer={...me,cj24:{...me.cj24,n:me.cj24.n+3,cur:null,m:{tai:4}}},same={...me,cj24:{...me.cj24,cur:{...(me.cj24.cur||{n:me.cj24.n+1,k:'x',i:0}),i:3}}},none={...me};delete none.cj24;
 const mg=(L,R)=>{X('window.__L='+JSON.stringify(L)+';window.__R='+JSON.stringify(R));return JSON.parse(X('JSON.stringify((()=>{const o=mergeS(__L,__R);return o.cj24?{n:o.cj24.n,i:o.cj24.cur&&o.cj24.cur.i,m:o.cj24.m}:null})())'))};
 const m=[['このスマホ ＋ 古いスマホ',mg(me,older),mg(older,me)],['このスマホ ＋ 先に進んだスマホ',mg(me,newer),mg(newer,me)],['同じ回数・とちゅうの画面がちがう',mg(me,same),mg(same,me)],['記録がないスマホ',mg(me,none),mg(none,me)]];
 m.forEach(x=>console.log(JSON.stringify(x)));
 /* after taking the newer phone's record, the next session is n+1 */
 X('Object.assign(S,mergeS(S,'+JSON.stringify(newer)+'));save()');await day();rec('別のスマホ（先に進んでいた）の記録で つづけた');
 console.log('errs',JSON.stringify(errs));process.exit(0)})();
