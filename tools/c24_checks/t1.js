/* 確かめ方1: an independent implementation of the 24-4 table, compared with what the test page makes */
const {JSDOM}=require('jsdom');const fs=require('fs');
let html=fs.readFileSync('/home/user/nihongo/v2.html','utf8').replace('render();addFuri(document.body);\n}','window.X=c=>eval(c);window.TQOFF=1;render();addFuri(document.body);\n}');
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://x.test/v2.html'});
const ROW={う:'わいうえお',く:'かきくけこ',ぐ:'がぎぐげご',す:'さしすせそ',つ:'たちつてと',ぬ:'なにぬねの',ぶ:'ばびぶべぼ',む:'まみむめも',る:'らりるれろ'};
function R(d,g,form){const kuru=d.endsWith('くる'),pre=d.slice(0,-2),st=d.slice(0,-1),l=d.slice(-1),dan=i=>st+ROW[l][i];
 const ms=g===1?dan(1):g===2?st:pre+(kuru?'き':'し');
 const te=g===3?pre+(kuru?'きて':'して'):g===2?st+'て':d==='いく'?'いって':'うつる'.includes(l)?st+'って':'むぶぬ'.includes(l)?st+'んで':l==='く'?st+'いて':l==='ぐ'?st+'いで':st+'して';
 const ta=te.replace(/て$/,'た').replace(/で$/,'だ');
 const nai=d==='ある'?'ない':g===1?dan(0)+'ない':g===2?st+'ない':pre+(kuru?'こない':'しない');
 const pot=g===1?dan(3)+'る':g===2?st+'られる':pre+(kuru?'こられる':'できる');
 const T={masu:[d,ms+'ます'],tai:[ms+'たい',ms+'たいです'],nai:[nai,ms+'ません'],vol:[g===1?dan(4)+'う':g===2?st+'よう':pre+(kuru?'こよう':'しよう'),ms+'ましょう'],
  te:[te,te+'ください'],ta:[ta,ms+'ました'],teiru:[te+'いる',te+'います'],teinai:[te+'いない',te+'いません'],teita:[te+'いた',te+'いました'],
  q:[d+'？↗',ms+'ますか？'],qta:[ta+'？↗',ms+'ましたか？'],temoii:[te+'もいい？',te+'もいいですか？'],dame:[te.replace(/て$/,'ちゃ').replace(/で$/,'じゃ')+'だめ',te+'はいけません'],
  naide:[nai+'で',nai+'でください'],nakya:[nai.replace(/い$/,'きゃ'),nai.replace(/い$/,'ければなりません')],pot:[pot,pot.replace(/る$/,'ます')],potnai:[pot.replace(/る$/,'ない'),pot.replace(/る$/,'ません')],potta:[pot.replace(/る$/,'た'),pot.replace(/る$/,'ました')],
  tara:[ta+'ら',ta+'ら'],ba:[g===1?dan(3)+'ば':g===2?st+'れば':pre+(kuru?'くれば':'すれば')],tekara:[te+'から',te+'から'],nagara:[ms+'ながら',ms+'ながら'],miru:[te+'みる',te+'みます'],
  chatta:[te.replace(/て$/,'ちゃった').replace(/で$/,'じゃった'),te+'しまいました'],koto:[ta+'ことがある',ta+'ことがあります'],hou:[ta+'ほうがいい',ta+'ほうがいいです'],imp:[g===1?dan(3):g===2?st+'ろ':pre+(kuru?'こい':'しろ'),ms+'なさい']};
 T.ba[1]=T.ba[0];return T[form]}
function RA(d,p,fk,N){const st=d==='いい'?'よ':d.slice(0,-1);
 const I={d:[d,d+'です'],nai:[st+'くない',st+'くないです'],ta:[st+'かった',st+'かったです'],nakatta:[st+'くなかった',st+'くなかったです'],q:[d+'？↗',d+'ですか？'],qta:[st+'かった？↗',st+'かったですか？'],te:[st+'くて',st+'くて'],naru:[st+'くなる',st+'くなります'],sugi:[st+'すぎる',st+'すぎます'],sou:[(d==='いい'?'よさ':st)+'そう',(d==='いい'?'よさ':st)+'そうです'],noun:[d+N,d+N]};
 const A={d:[d+'だ',d+'です'],nai:[d+'じゃない',d+'じゃないです'],ta:[d+'だった',d+'でした'],nakatta:[d+'じゃなかった',d+'じゃなかったです'],q:[d+'？↗',d+'ですか？'],qta:[d+'だった？↗',d+'でしたか？'],te:[d+'で',d+'で'],naru:[d+'になる',d+'になります'],sugi:[d+'すぎる',d+'すぎます'],sou:[d+'そう',d+'そうです'],noun:[d+'な'+N,d+'な'+N]};
 return (p==='ia'?I:A)[fk]}
setTimeout(()=>{const X=dom.window.X;const n=s=>String(s).replace(/[ 　]/g,'');
 const VB=X('VB'),keys=X('Object.keys(F24)');let cmp=0,diff=[];
 VB.forEach(v=>{const [d,,g]=v;keys.forEach(k=>{const ck=X(`F24.${k}.ck`);const ok=X(`c24ok('${k}','${d}')`);
  const exp=R(d,g,ck==='te'?'te':k==='te1'||k==='te2'||k==='te3'||k==='te4'?'te':k);[false,true].forEach((pol,j)=>{const got=X(`f24('${k}','${d}',vg('${d}'),${pol})`);cmp++;if(n(got)!==n(exp[j]))diff.push([d,k,pol?'けいご':'タメ',got,exp[j]])})})});
 /* ある (not in the 75, the table's exception) */
 const aru=X(`conj('ある',1).nai`);if(aru!=='ない')diff.push(['ある','nai','',aru,'ない']);cmp++;
 /* the explainer's list: verbs that look like group 2 but are group 1 */
 const look=VB.filter(v=>v[2]===1&&/[いきしちにひみりぎじびぴえけせてねへめれげぜべぺ]る$/.test(v[0])).map(v=>v[0]);
 /* adjectives */
 const ias=X(`adjList('ia').map(a=>a.ja)`),nas=X(`adjList('na').map(a=>a.ja)`);let acmp=0;
 [...ias.map(d=>[d,'ia']),...nas.map(d=>[d,'na'])].forEach(([d,p])=>{const N=X(`c24noun('${d}')`);Object.keys(X('A24')).forEach(fk=>{const exp=RA(d,p,fk,N);[false,true].forEach((pol,j)=>{if(fk==='noun'&&pol)return;const got=X(`a24('${d}','${p}','${fk}',${pol})`);acmp++;if(n(got)!==n(exp[j]))diff.push([d,'a:'+fk,pol?'けいご':'タメ',got,exp[j]])})})});
 console.log(JSON.stringify({verbs:VB.length,verbForms:keys.length,verbCompared:cmp,adj:ias.length+nas.length,adjCompared:acmp,diffs:diff.length,look,first:diff.slice(0,30)},null,0));process.exit(0)},3500);
