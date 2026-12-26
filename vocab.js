/* ============ Từ vựng: bộ thẻ kiểu Quizlet ============ */
(function(){
const root=document.getElementById("vVocab");
const speak=(t,s)=>window.appSpeak&&window.appSpeak(t,s);
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* ---------- Dữ liệu & tiến độ ---------- */
let P=store.get("deVocabProg",{});          // key → {lv,ok,bad,star}
let BEST=store.get("deMatchBest",{});
let CUSTOM=store.get("deCustomSets",[]);
const allSets=()=>[...window.VOCAB_SETS,...CUSTOM];
const keyOf=(set,w)=>(set.review&&w._k?w._k:set.id)+"|"+w.w;
const pr=k=>P[k]||(P[k]={lv:0,ok:0,bad:0,star:false});
const save=()=>store.set("deVocabProg",P);
const mastered=(set,w)=>(P[keyOf(set,w)]||{}).lv>=3;
function mark(set,w,good){const p=pr(keyOf(set,w));if(good){p.ok++;p.lv=Math.min(4,p.lv+1)}else{p.bad++;p.lv=Math.max(0,p.lv-2)}save()}
const term=w=>(w.a?w.a+" ":"")+w.w;
const artHtml=w=>w.a?`<span class="art-${w.a}">${w.a}</span> `:"";
const termHtml=w=>artHtml(w)+esc(w.w);
/* IPA của từ: dùng sẵn w.i; thiếu thì tự ghép từ dữ liệu phát âm của app (ipaFor) và nhớ lại */
const ipaOf=w=>{if(!w)return"";if(w.i)return w.i;if(w._ni)return"";const t=window.ipaFor?ipaFor(w.w):"";if(t&&!t.includes("…")){w.i=t;return t}w._ni=1;return""};
const TYPE={n:"noun",v:"verb",adj:"adjective",adv:"adverb",phr:"phrase",num:"number",pron:"pronoun",prep:"preposition",conj:"conjunction",qw:"question word",art:"article"};

/* ---------- So sánh câu trả lời ---------- */
const fold=s=>String(s).normalize("NFC").toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss")
  .replace(/[.,!?;:"'„“”()…]/g," ").replace(/\s+/g," ").trim();
function lev(a,b){const d=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;
  for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[a.length][b.length]}
/* trả về {ok, msg} – msg giải thích khi gần đúng */
function check(input,w,needArticle){
  const want=needArticle&&w.a?term(w):w.w, got=input.trim();
  if(!got)return{ok:false,msg:"You have not typed anything."};
  if(fold(got)===fold(want)){
    const capOk=!(w.t==="n")||/[A-ZÄÖÜ]/.test(got.replace(/^(der|die|das)\s+/i,"")[0]||"");
    const umlautTyped=/[äöüß]/i.test(want)&&!/[äöüß]/i.test(got);
    return{ok:true,msg:[!capOk?"Note: German nouns always start with a <b>capital letter</b>.":"",umlautTyped?`Alternative spelling accepted; the standard spelling is <b>${esc(want)}</b>.`:""].filter(Boolean).join(" ")};
  }
  if(needArticle&&w.a){
    const m=fold(got).match(/^(der|die|das) (.+)$/);
    if(!m&&fold(got)===fold(w.w))return{ok:false,msg:`Missing article — it should be <b>${w.a}</b> ${esc(w.w)}.`};
    if(m&&fold(m[2])===fold(w.w))return{ok:false,msg:`Wrong gender: it is not <b>${m[1]}</b> but <b>${w.a}</b>.`};
  }
  const d=lev(fold(got),fold(want));
  if(d<=1&&fold(want).length>4)return{ok:false,near:true,msg:"Almost — one letter is wrong. Check the spelling."};
  return{ok:false,msg:""};
}
/* Quy tắc giống của danh từ (từ ảnh ghi chú): theo nhóm từ, rồi theo đuôi. */
const GENDER_GROUPS=[
  {art:"der",why:"days, months, seasons, directions, weather",set:new Set("montag dienstag mittwoch donnerstag freitag samstag sonnabend sonntag januar februar märz april mai juni juli august september oktober november dezember frühling sommer herbst winter norden süden osten westen wind regen schnee nebel sturm hagel donner blitz".split(" "))},
  {art:"die",why:"trees and flowers",set:new Set("tanne eiche buche birke linde pappel fichte weide esche erle rose tulpe lilie nelke orchidee sonnenblume blume".split(" "))},
  {art:"der",why:"masculine chemical elements",set:new Set("schwefel phosphor stickstoff wasserstoff sauerstoff kohlenstoff zink".split(" "))},
  {art:"das",why:"most chemical elements",set:new Set("eisen kupfer gold silber zinn blei platin helium neon argon chlor brom iod uran kalium natrium magnesium aluminium calcium silizium silicium lithium titan nickel chrom mangan kobalt quecksilber".split(" "))}];
const GENDER_RULES=[["tum","das"],["ment","das"],["ismus","der"],["ant","der"],["ent","der"],["ich","der"],["ist","der"],["ast","der"],["ling","der"],
  ["heit","die"],["keit","die"],["schaft","die"],["ung","die"],["ie","die"],["anz","die"],["enz","die"],
  ["um","das"],["chen","das"],["ma","das"],["em","das"],["nis","das"],["in","die"]];
function genderRule(w){
  if(!w||!w.a||w.t!=="n")return null;
  const x=String(w.w||"").toLowerCase().replace(/[^a-zäöüß]/g,"");
  for(const g of GENDER_GROUPS) if(g.set.has(x)) return{why:g.why,art:g.art,ok:w.a===g.art};
  for(const [suf,art] of GENDER_RULES) if(x.endsWith(suf)) return{why:`ending -${suf}`,art,ok:w.a===art};
  return null}
/* Gợi ý giống cho thẻ từ: nhóm/đuôi nào, giống gì, và có đúng quy tắc không */
function genderHint(w){
  const g=genderRule(w);
  if(g){
    const name={der:"masculine",die:"feminine",das:"neuter"}[g.art];
    if(g.ok)return `${g.why[0].toUpperCase()+g.why.slice(1)} → <b>${g.art}</b> (${name}). ✓ This word follows the rule.`;
    return `${g.why[0].toUpperCase()+g.why.slice(1)} → usually <b>${g.art}</b> (${name}). ⚠ This word is an exception, so learn it as <b>${esc(w.a)} ${esc(w.w)}</b>.`}
  if(!w.a)return"";
  const x=w.w.toLowerCase();
  if(/(chen|lein)$/.test(x))return"Ending -chen, -lein → always <b>das</b>.";
  if(/(er|el)$/.test(x)&&w.a==="der")return"Many nouns ending in -er, -el are <b>der</b> (exceptions exist: die Mutter, das Fenster).";
  if(/e$/.test(x)&&w.a==="die")return"About 90% of nouns ending in -e are <b>die</b>.";
  return"";
}

/* ---------- Chia động từ ---------- */
const PERS=["ich","du","er/sie/es","wir","ihr","sie/Sie"];
const parseForm=x=>{const irr=x[0]==="*";const [f,i]=(irr?x.slice(1):x).split("|");return{f,i,irr}};
function conjOf(w){const c=w.t==="v"&&window.VERB_CONJ&&VERB_CONJ[w.w];if(!c)return null;
  return{p:c.p.split(";").map(parseForm),prt:parseForm(c.prt),pf:parseForm(c.pf)}}
const low=s=>String(s).toLowerCase().trim();
/* dạng chia trong câu ví dụ thuộc ngôi/thì nào */
function whichForm(w,form){
  const c=conjOf(w);if(!c)return null;const f=low(form);
  const rows=c.p.map((r,k)=>low(r.f)===f?k:-1).filter(k=>k>=0);
  if(rows.length){
    const words=(w.ex||"").replace(/[\[\]]/g,"").split(/[\s,.!?]+/).filter(Boolean);
    let pick=null;
    words.forEach((t,k)=>{const l=t.toLowerCase();let cand=[];
      if(l==="ich")cand=[0];else if(l==="du")cand=[1];else if(l==="er"||l==="es"||l==="man")cand=[2];else if(l==="wir")cand=[3];else if(l==="ihr")cand=[4];
      else if(l==="sie")cand=(t==="Sie"&&k>0)?[5]:[2,5];
      const hit=cand.find(x=>rows.includes(x));if(pick==null&&hit!=null)pick=hit});
    if(pick==null)pick=rows[0];
    const same=rows.filter(k=>k!==pick).map(k=>PERS[k]);
    return{tense:"present (Präsens)",who:PERS[pick],ipa:c.p[pick].i,rows:[pick],same};
  }
  if(low(c.prt.f)===f)return{tense:"past (Präteritum)",who:"",ipa:c.prt.i,rows:["prt"]};
  if(low(c.pf.f).endsWith(f))return{tense:"perfect (Perfekt)",who:"",ipa:c.pf.i,rows:["pf"]};
  return null;
}
function conjTable(w,hl=[]){
  const c=conjOf(w);if(!c)return "";
  const cell=(r,lab,key)=>`<tr class="${hl.includes(key)?"hl":""}"><td class="cp">${lab}</td><td class="cf ${r.irr?"irr":""}">${esc(r.f)}</td><td class="ci">/${esc(r.i)}/</td><td><button class="spk sm" data-say="${esc(r.f.replace(/ \(.*\)/,""))}" aria-label="Nghe">🔊</button></td></tr>`;
  return `<div class="conj"><div class="conj-h">Verb conjugation table <span class="small">· <span class="irr">red</span> = irregular</span></div>
   <table><tbody>${c.p.map((r,k)=>cell(r,PERS[k],k)).join("")}
   <tr class="sep"><td colspan="4">Past & perfect (er/sie/es)</td></tr>
   ${cell(c.prt,"Präteritum","prt")}${cell(c.pf,"Perfekt","pf")}</tbody></table></div>`;
}

/* ---------- Bóc tách âm tiết & nhận diện âm ---------- */
const VOW="aeiouyɛɪɔʊœʏøəɐɑ";
function soundsOf(sp,ipRaw,w,forced){
  const s=sp.toLowerCase(),ip=ipRaw.replace(/[ˈˌ]/g,""),word=w.w.toLowerCase(),out=[],B=window.SOUND_BANK||{};
  const add=id=>{if(B[id]&&!out.includes(id))out.push(id)};
  if(forced)add(forced);
  if(s==="chen"&&w.a==="das"&&/chen$/.test(word))add("chen");
  if(/\u0303/.test(ip))add("nasal");
  if(ip.includes("tʃ"))add("tsch");
  if(/^s[tp]/.test(s)&&/ʃ[tp]/.test(ip))add("st-sp");
  if(ip.includes("øː"))add("oe-long");
  if(ip.includes("œ"))add("oe-short");
  if(ip.includes("yː"))add("ue-long");
  if(ip.replace(/ɔʏ̯/g,"").includes("ʏ"))add("ue-short");
  if(ip.includes("ç"))add("ch-front");
  if(ip.includes("x"))add("ch-back");
  if(s.includes("sch")&&!ip.includes("tʃ"))add("sch");
  if(/^(v?er|her|zer)$/.test(s)&&ip.includes("ɛɐ̯"))add("er-prefix");
  if(/^s[aeiouäöü]/.test(s)&&ip.startsWith("z"))add("s-voiced");
  if(s.includes("v")&&ip.includes("f"))add("v-f");
  if(s.includes("w")&&ip.includes("v"))add("w-v");
  if(s.includes("z")&&ip.includes("ts"))add("z");
  if(s.includes("ß"))add("ss");
  if(s.includes("th")&&ip.includes("t"))add("th");
  if(s.includes("pf"))add("pf");
  if(/^j/.test(s)&&ip.startsWith("j"))add("j");
  if(/^g[eiy]/.test(s)&&ip.startsWith("ɡ"))add("g-hard");
  if((/[bdg]$/.test(s)&&/[ptk]$/.test(ip))||(/b(?=s?t)/.test(s)&&ip.includes("p")&&!s.includes("p")))add("devoice");
  if(ip.includes("ʔ"))add("glottal");
  if(ip.includes("i̯ə"))add("ie-schwa");
  const fv=ip.search(new RegExp("["+VOW+"]")),rp=ip.indexOf("ʁ");
  if(rp>=0&&(fv<0||rp<fv))add("r-uvular");
  if(ip.includes("ɐ̯")&&!out.includes("er-prefix"))add("r-vocalic");
  if(/ɐn?$/.test(ip))add("er-end");
  if(rp>=0&&fv>=0&&rp>fv)add("r-coda");
  if(ip.includes("aɪ̯"))add("ei");
  if(ip.includes("ɔʏ̯"))add("eu");
  if(ip.includes("aʊ̯"))add("au");
  if(ip.includes("ŋ"))add("ng");
  if(s.includes("ä")&&ip.includes("ɛː"))add("ae-long");
  if(/[aeiouäöü]h/.test(s)&&ip.includes("ː"))add("h-silent");
  if(ip.includes("aː"))add("a-long");
  if(ip.includes("eː")||/e(?!ː)/.test(ip))add("e-long");
  if(ip.includes("iː")||/i(?![ː\u032F])/.test(ip))add("i-long");
  if(ip.includes("oː")||/o(?!ː)/.test(ip))add("o-long");
  if(ip.includes("uː")||/u(?!ː)/.test(ip))add("u-long");
  if(/a(?!ː)/.test(ip.replace(/aɪ̯|aʊ̯/g,"")))add("a-short");
  if(/ɛ(?!ː|ɐ̯)/.test(ip))add("e-short");
  if(/ɪ(?!\u032F)/.test(ip.replace(/aɪ̯/g,"")))add("i-short");
  if(/ɔ(?!ʏ)/.test(ip))add("o-short");
  if(ip.replace(/aʊ̯/g,"").includes("ʊ"))add("u-short");
  if(/n̩$|ən$/.test(ip))add("en");
  if(ip.includes("l̩"))add("el");
  if(ip.includes("ə"))add("schwa");
  return out;
}
function parseSyl(w){
  const v=window.VOCAB_SYL&&VOCAB_SYL[w.w];if(!v)return null;
  const [sp,ip]=v.split("="),ws=sp.split(" "),iw=ip.split(" "),out=[];
  ws.forEach((wd,wi)=>{const ii=(iw[wi]||"").split("|");wd.split("|").forEach((x,k)=>{const [t,forced]=x.split("#"),i=ii[k]||"";
    out.push({sp:t,ip:i,stress:i.includes("ˈ"),second:i.includes("ˌ"),wordStart:k===0,wi,forced})})});
  out.forEach(x=>x.sounds=soundsOf(x.sp,x.ip,w,x.forced));
  return out;
}
const SYLREG=[];const regW=w=>{let i=SYLREG.indexOf(w);if(i<0){SYLREG.push(w);i=SYLREG.length-1}return i};
function hlWord(t,h){if(!h)return esc(t);const m=t.match(new RegExp(h,"i"));if(!m)return esc(t);
  return esc(t.slice(0,m.index))+"<u>"+esc(m[0])+"</u>"+esc(t.slice(m.index+m[0].length))}
function sylDetail(w,syl,i,pick){
  const x=syl[i],ids=x.sounds,B=window.SOUND_BANK||{};
  if(!ids.length)return `<div class="small">The syllable “${esc(x.sp)}” is pronounced as written.</div>`;
  const cur=pick&&ids.includes(pick)?pick:ids[0],b=B[cur];
  const ex=b.ex.filter(([t])=>t.toLowerCase()!==w.w.toLowerCase()).slice(0,5);
  return `<div class="sndh"><b>${esc(x.sp)}</b> <span class="ipa-in">/${esc(x.ip.replace(/[ˈˌ]/g,""))}/</span> → <b>${esc(b.t)}</b></div>
    <div class="small">${b.d}</div>
    <div class="sndl small">This sound also appears in (tap to listen):</div>
    <div class="sndex">${ex.map(([t,m])=>`<button class="sndw" data-say="${esc(t)}"><b>${hlWord(t,b.h)}</b><span>${esc(m)}</span></button>`).join("")}</div>
    ${ids.length>1?`<div class="sndother small">Other sounds in “${esc(x.sp)}”: ${ids.filter(k=>k!==cur).map(k=>`<button class="sndtag" data-sndpick="${k}" data-sylidx="${i}">${esc(B[k].t)}</button>`).join("")}</div>`:""}`;
}
function sylBlock(w){
  const syl=parseSyl(w);if(!syl)return "";
  const start=Math.max(0,syl.findIndex(x=>x.sounds.length));
  return `<div class="sylb" data-sylid="${regW(w)}">
    <div class="sylh">🔤 Split into syllables <span class="small">· tap each syllable</span></div>
    <div class="sylrow">${syl.map((x,i)=>`${i&&x.wordStart?'<span class="sylgap"></span>':i?'<span class="syldot">·</span>':""}<button class="sylc${i===start?" on":""}${x.stress?" st":""}" data-sylpick="${i}"><b>${esc(x.sp)}</b><span>/${esc(x.ip)}/</span>${x.stress&&syl.length>1?"<i>stress</i>":""}</button>`).join("")}</div>
    <div class="syldet">${sylDetail(w,syl,start)}</div></div>`;
}
/* ---------- Lưu ý khi học: mẹo giống, động từ, từ mượn, trọng âm ---------- */
function genderTrick(w){
  if(!w.a)return "";const G=window.GENDER_TRICK||{};if(G[w.w])return G[w.w];
  const x=w.w.toLowerCase();
  if(/(chen|lein)$/.test(x))return "Endings <b>-chen / -lein</b> are always <b>das</b>.";
  if(w.a==="die"&&/(ung|heit|keit|schaft|ion|tät|ik|ei|ie)$/.test(x))return `Đuôi <b>-${x.match(/(ung|heit|keit|schaft|ion|tät|ik|ei|ie)$/)[1]}</b> → almost always <b>die</b> (the whole group -ung, -heit, -keit, -schaft, -ion, -tät, -ei, -ie).`;
  if(w.a==="die"&&/e$/.test(x))return "About 90% of nouns ending in <b>-e</b> are <b>die</b> (die Küche, die Woche, die Straße).";
  if(w.a==="der"&&/(ling|ismus)$/.test(x))return "Endings -ling, -ismus are always <b>der</b>.";
  if(w.a==="das"&&/(um|ment)$/.test(x))return "Endings -um, -ment are usually <b>das</b>.";
  return "";
}
function verbNotes(w){
  const c=conjOf(w);if(!c)return null;
  const part=c.pf.f.replace(/^(hat|ist) /,"").replace(/ \(.*\)$/,"");
  const presIrr=c.p.map((r,k)=>r.irr?`${PERS[k]} ${r.f}`:null).filter(Boolean);
  const modal=["können","möchten","müssen","dürfen","wollen","sollen","mögen"].includes(w.w);
  const irr=w.w==="sein"||presIrr.length>0||c.prt.irr,bits=[];
  if(w.w==="sein")bits.push("Completely irregular – learn the whole table by heart.");
  else if(irr){
    if(presIrr.length&&!modal)bits.push(`Present tense changes the stem in <b>${presIrr.map(esc).join(", ")}</b>.`);
    if(c.prt.irr)bits.push(`Irregular past <b>${esc(c.prt.f)}</b>, past participle <b>${esc(part)}</b>.`);
  } else bits.push(`Regular pattern (-e, -st, -t, -en); Perfekt: <b>${esc(c.pf.f)}</b>.`);
  if(modal)bits.push("Modal verb: ich and er/sie/es are the same, with no -t ending.");
  if(/^ist /.test(c.pf.f))bits.push("Perfekt uses <b>sein</b> (ist …) because it shows movement or a change of state.");
  if(c.p[0].f.includes(" "))bits.push("<b>Separable verb</b>: the prefix moves to the end of the sentence.");
  if(!/ge/.test(part))bits.push("The past participle <b>takes no ge-</b>.");
  return{title:irr?"Irregular verb":"Regular verb",text:bits.join(" ")};
}
const STRESS_OVR={
  "geradeaus":"Stress the last syllable <b>aus</b>: directional adverbs such as geradeaus, voraus, hinaus, heraus stress the second part.",
  "Hallo":"Usually stress the last syllable <b>lo</b> (ha-LÔ); stressing the first syllable is also accepted."
};
function stressNote(w){
  if(STRESS_OVR[w.w])return STRESS_OVR[w.w];
  const syl=parseSyl(w);if(!syl||w.w.includes(" ")||syl.length<2)return "";
  const i=syl.findIndex(x=>x.stress);if(i<0)return "";const sp=`<b>${esc(syl[i].sp)}</b>`;
  const c=conjOf(w);
  if(c&&c.p[0].f.includes(" "))return `Stress the separable prefix ${sp}- (separable verbs always stress the prefix).`;
  const comp=syl.some(x=>x.second)?" Compound word: the first part has the main stress, the second part a secondary stress.":"";
  if(i===0)return `Stress the first syllable ${sp} – the general rule for native German words.${comp}`;
  let why="";const first=syl[0].sp.toLowerCase();
  if(/^(be|ge|ver|er|ent|zer|emp|miss)$/.test(first))why=` because the prefix <b>${esc(syl[0].sp)}-</b> is never stressed`;
  else if(/ieren$/.test(w.w))why=" because verbs ending in -ieren always stress “ie”";
  else if(/ei$/.test(w.w))why=" because the ending -ei is always stressed";
  else if(window.VOCAB_ORIGIN&&VOCAB_ORIGIN[w.w])why=" because it is a loanword";
  return `Stress syllable ${i+1} ${sp}, not the first${why}.${comp}`;
}
function notesBlock(w){
  const L=[],g=genderTrick(w),v=verbNotes(w),o=window.VOCAB_ORIGIN&&VOCAB_ORIGIN[w.w],st=stressNote(w);
  if(g)L.push(["🎨","Gender tip",g]);
  if(v)L.push(["🔁",v.title,v.text]);
  if(o)L.push(["🌍",`Loanword (${esc(o[0])})`,esc(o[1])]);
  if(st)L.push(["ˈ","Stress",st]);
  if(!L.length)return "";
  return `<div class="wlu"><div class="wlu-h">📌 Notes for learning</div>${L.map(([i,t,x])=>`<div class="wlu-l"><span class="wlu-i">${i}</span><div><b>${t}:</b> ${x}</div></div>`).join("")}</div>`;
}

/* ---------- Khung chung ---------- */
let curSet=null,starOnly=false;
const wordsOf=set=>{const ws=set.words;if(!starOnly)return ws;const s=ws.filter(w=>pr(keyOf(set,w)).star);return s.length?s:ws};
function screen(html){root.innerHTML=html;window.scrollTo({top:0})}
function topbar(title,back){return `<div class="vtop"><button class="ibtn" data-act="${back}" aria-label="Back">‹</button><div class="vtitle">${title}</div><span></span></div>`}
function infoBlock(w,opts={}){ // phần giải nghĩa đầy đủ – dùng ở mặt sau thẻ & phản hồi
  const ct=conjTable(w,opts.hl||[]),S=opts.set||curSet;
  return `<div class="winfo">
    <div class="wterm">${termHtml(w)} <button class="spk" data-say="${esc(term(w))}" aria-label="Nghe">🔊</button></div>
    ${ipaOf(w)?`<div class="wipa">/${esc(ipaOf(w))}/</div>`:""}
    <div class="wmean">${esc(w.m)} <span class="wtype">${TYPE[w.t]||""}</span></div>
    ${w.pl?`<div class="wrow"><span>Plural</span>${w.pl==="—"?"<i>usually no plural</i>":esc(w.pl)}</div>`:""}
    ${w.f&&!ct?`<div class="wrow"><span>Chia</span>${esc(w.f)}</div>`:""}
    ${w.n?`<div class="wnote"><b>🗣 Pronunciation & stress:</b> ${w.n}</div>`:""}
    ${w.lv?`<div class="wnote"><b>Level:</b> ${esc(w.lv)}${w.rk?` · Top 1000 rank ${w.rk}`:""}</div>`:""}
    ${w.c?`<div class="wnote"><b>🧩 Compound:</b> ${esc(w.c)}</div>`:""}
    ${genderHint(w)?`<div class="wnote"><b>📐 Gender:</b> ${genderHint(w)}</div>`:""}
    ${notesBlock(w)}
    ${sylBlock(w)}
    ${ct}
    ${w.ex?`<div class="wex">${esc(w.ex.replace(/[\[\]]/g,""))} <button class="spk" data-say="${esc(w.ex.replace(/[\[\]]/g,""))}" aria-label="Listen to the sentence">🔊</button><button class="spk trymic" data-tryread="${esc(w.ex.replace(/[\[\]]/g,""))}" aria-label="Try reading the example">🎤</button><br><span>${esc(w.exv||"")}</span></div>`:""}
    <div class="tryread">
      <div class="tryrow"><button class="trybtn" data-tryread="${esc(term(w))}" data-key="${esc(S?keyOf(S,w):"")}">🎤 Try reading</button>
        <span class="small">${window.appScoreMode&&appScoreMode()==="azure"?"Per-sound scoring (Azure)":"Quick scoring (free)"}${(()=>{const p=S&&P[keyOf(S,w)];return p&&p.say?` · best ${p.say}%`:""})()}</span></div>
      <div class="tryres" aria-live="polite"></div>
    </div>
  </div>`;
}
function feedback(good,w,msg,extra="",hl=[]){
  window.SFX&&(good?SFX.ok():SFX.bad());
  return `<div class="fb ${good?"good":"bad"}"><div class="fbh">${good?"✅ Correct!":"❌ Not quite"}</div>${msg?`<p>${msg}</p>`:""}${extra}${infoBlock(w,{gender:true,hl})}</div>`;
}
const kbd=`<div class="kbd">${["ä","ö","ü","ß","Ä","Ö","Ü"].map(c=>`<button type="button" data-ch="${c}">${c}</button>`).join("")}</div>`;

/* ---------- Đọc thử ngay trong phần giải nghĩa ---------- */
let tryBusy=null;
async function tryRead(btn){
  const box=btn.closest(".winfo")?.querySelector(".tryres");if(!box||!window.appScore)return;
  if(tryBusy){window.appScoreStop&&appScoreStop();return}          // bấm lần nữa = dừng (câu dài)
  const text=btn.dataset.tryread,isMain=btn.classList.contains("trybtn"),long=text.split(/\s+/).length>3;
  tryBusy=btn;btn.classList.add("on");const label=btn.innerHTML;if(isMain)btn.innerHTML="⏳ Waiting for the mic…";
  box.innerHTML=`<div class="small">Read: <b>${esc(text)}</b> — when you finish, tap 🎤 again to stop and score</div><div class="trylive"><div class="small">⏳ Waiting for the mic…</div></div>`;
  const lv=liveBind(box.querySelector(".trylive"));
  try{
    const r=await appScore(text,{onReady:()=>{if(tryBusy!==btn)return;if(isMain)btn.innerHTML="⏹ Listening… tap to score";lv.ready()},
      onInterim:s=>lv.interim(s),onLevel:v=>lv.level(v),onProcessing:()=>{if(isMain)btn.innerHTML="⏳ Scoring…";lv.processing()}});
    box.innerHTML=renderTry(r);
    if(btn.dataset.key){const p=pr(btn.dataset.key);p.say=Math.max(p.say||0,r.pct);save()}
  }catch(e){box.innerHTML=(lv.text?heardHtml(lv.text,"🎧 Recognised:"):"")+`<div class="tryerr">⚠️ ${esc(e.message||e)}</div>`}
  finally{btn.classList.remove("on");btn.innerHTML=label;tryBusy=null}
}
function renderTry(r){
  const c=r.pct>=85?"good":r.pct>=60?"mid":"bad";
  const col={good:"var(--green)",mid:"var(--orange)",bad:"var(--red)"}[c];
  let h=`<div class="tryv ${c}">${{good:"✅ Correct!",mid:"🙂 Almost",bad:"❌ Not quite"}[c]}<span class="trypct">${r.pct}%</span></div>
    <div class="meter"><i style="width:${r.pct}%;background:${col}"></i></div>
    <div class="tryterm">${r.targetHtml}</div>`;
  const ipa=r.target&&window.ipaFor?ipaFor(r.target):"";if(ipa)h+=`<div class="tryipa ipa-in">/${esc(ipa)}/</div>`;
  if(r.heard)h+=`<div class="small">Recognised as: <b>${esc(r.heard)}</b></div>`;
  if(r.scores)h+=window.scoreHelpHtml?scoreHelpHtml(r):`<div class="tryscores">${Object.entries(r.scores).map(([k,v])=>`<div><b>${v==null?"–":Math.round(v)}</b><span>${k}</span></div>`).join("")}</div>`;
  if(r.words&&r.words.length&&window.phFeedbackHtml){const show=r.words.length<=3?r.words:r.words.filter(w=>w.acc<80||w.err!=="None");
    h+=show.length?(r.words.length>3?`<div class="small">Words to practise:</div>`:"")+show.map(w=>phFeedbackHtml(w)).join(""):`<div class="small">All the words are good! 👍</div>`}
  else if(r.words&&r.words.length){
    const err={Mispronunciation:"mispronounced",Omission:"omitted",Insertion:"extra word"};
    const show=r.words.length<=3?r.words:r.words.filter(w=>w.acc<80||w.err!=="None");
    h+=show.map(w=>`<div class="tryph"><b>${esc(w.w)}</b>${window.ipaFor&&ipaFor(w.w)&&!ipaFor(w.w).includes("…")?` <span class="ipa-in">/${esc(ipaFor(w.w))}/</span>`:""} · ${w.acc}${w.err!=="None"?` <span class="bad-t">(${err[w.err]||w.err})</span>`:""}<br>${w.ph.map(x=>`<span class="ph ${x.s>=80?"g":x.s>=60?"o":"r"}">${esc(x.p)} ${x.s}</span>`).join("")}</div>`).join("")||`<div class="small">All the words are good!</div>`;
  }
  if(r.note)h+=`<div class="small">${r.note}</div>`;
  if(r.others&&r.others.length)h+=`<div class="small">Also heard as: ${r.others.map(esc).join(" · ")}</div>`;
  if(window.recRowHtml)h+=recRowHtml(r);
  return h;
}

/* ---------- Trang chủ ---------- */
function home(){
  curSet=null;
  const weak=[];allSets().forEach(s=>s.words.forEach(w=>{const p=P[keyOf(s,w)];if(p&&(p.bad>0||p.lv>0)&&p.lv<3)weak.push({s,w})}));
  const total=allSets().reduce((n,s)=>n+s.words.length,0),done=allSets().reduce((n,s)=>n+s.words.filter(w=>mastered(s,w)).length,0);
  /* gom bộ theo nhóm: A1 đầy đủ → bộ khởi động → bộ của bạn */
  const groups=[],gi={};
  allSets().forEach((s,i)=>{const g=s.custom?"My sets":(s.group||"Starter sets");if(!(g in gi)){gi[g]=groups.length;groups.push({g,items:[]})}groups[gi[g]].items.push([s,i])});
  const rank=g=>g==="My sets"?2:g==="Starter sets"?1:0;groups.sort((a,b)=>rank(a.g)-rank(b.g));
  if(!groups.some(x=>x.g==="My sets"))groups.push({g:"My sets",items:[]});
  const card=([s,i])=>{const n=s.words.length,d=s.words.filter(w=>mastered(s,w)).length;
    return `<button class="setc" data-set="${i}"><span class="lvl">${esc(s.level||"Mine")}</span><b>${esc(s.title)}</b><span class="small">${n} words · learned ${d}</span><span class="pbar"><i style="width:${n?Math.round(100*d/n):0}%"></i></span></button>`};
  screen(`
   <div class="vhero"><div><div class="big">${done}<small>/${total}</small></div><div class="small">words learned</div></div>
     <div class="vhero-r">${weak.length?`<b>${weak.length} words</b> to review<button class="prim" data-act="review">Review now</button>`:`<span class="small">Pick a set below to start. Words you get wrong will appear here to review.</span>`}</div></div>
   ${groups.map(G=>{const nw=G.items.reduce((n,[s])=>n+s.words.length,0);
     return `<div class="sgh"><b>${esc(G.g)}</b><span class="small">${G.items.length?`${G.items.length} sets · ${nw} words`:""}</span></div>
     <div class="sets">${G.items.map(card).join("")}${G.g==="My sets"?`<button class="setc add" data-act="create"><b>＋ Create your own set</b><span class="small">Paste your own word list</span></button>`:""}</div>`}).join("")}`);
}

/* ---------- Trang bộ từ ---------- */
const MODES=[["cards","🃏","Flashcards","Flip cards, rate yourself"],["srs","🔁","Spaced repeat","Mochi-style: flip, grade Again / Hard / Good / Easy"],["wr","✍️","Write","Write your own sentence with each word, then check it"],["learn","🧠","Learn","Multiple choice → writing, until learned"],["mc","✅","Multiple choice","Choose the correct meaning"],["write","✍️","Write words","See the meaning, write the German word"],
 ["cloze","🧩","Gap fill","Fill the gap in the example sentence"],["dict","🎧","Listen & write","Listen and write it"],["gender","🎨","der · die · das","Choose the correct gender"],["match","⏱","Match cards","Match words with meanings, timed"],["test","📝","Test","10 mixed questions, scored"]];
function setPage(i){
  if(i!=null)curSet=allSets()[i];const s=curSet,n=s.words.length,d=s.words.filter(w=>mastered(s,w)).length;
  const hasN=s.words.some(w=>w.a),hasEx=s.words.some(w=>w.ex);
  screen(`${topbar(esc(s.title),"home")}
   <div class="card"><div class="small">${n} words · learned ${d}/${n}</div><span class="pbar"><i style="width:${Math.round(100*d/n)}%"></i></span>
    <label class="chk"><input type="checkbox" id="starOnly" ${starOnly?"checked":""}> Only study the words marked ★ (${s.words.filter(w=>pr(keyOf(s,w)).star).length})</label></div>
   <div class="modes">${MODES.filter(m=>!(m[0]==="gender"&&!hasN)&&!(m[0]==="cloze"&&!hasEx)).map(m=>`<button class="mode" data-mode="${m[0]}"><span class="mi">${m[1]}</span><b>${m[2]}</b><span class="small">${m[3]}</span></button>`).join("")}</div>
   <div class="card"><b>Word list</b>
    <div class="wlist">${s.words.map((w,j)=>{const p=P[keyOf(s,w)]||{};return `<div class="wl"><div class="wl-main"><div>${termHtml(w)} <span class="wl-ipa">${ipaOf(w)?"/"+esc(ipaOf(w))+"/":""}</span></div><div class="small">${esc(w.m)}${w.pl&&w.pl!=="—"&&w.pl[0]!=="("?" · "+esc(w.pl):""}</div></div>
      ${p.say?`<span class="saybadge" title="Best try-reading score">🎤${p.say}</span>`:""}<span class="lvbadge lv${Math.min(p.lv||0,3)}" title="Level 1 = new · 4 = answered correctly most often">L${Math.min(p.lv||0,3)+1}</span><button class="spk" data-say="${esc(term(w))}">🔊</button><button class="star ${p.star?"on":""}" data-star="${j}" aria-label="Star">★</button></div>`}).join("")}</div>
    ${s.custom?`<div class="row"><button class="ibtn" data-act="delset">Delete this set</button></div>`:""}</div>`);
}

/* ---------- 1. Thẻ ghi nhớ ---------- */
/* ---------- Tự viết câu với từ vừa học ---------- */
let wrQ=null;
function wr(){wrQ={list:shuffle(wordsOf(curSet)).slice(0,20),i:0,ok:0};wrDraw()}
function wrDraw(){
  if(wrQ.i>=wrQ.list.length)return screen(`${topbar("Write","set")}<div class="card center"><div class="big">✍️</div><p>You wrote <b>${wrQ.ok}</b> correct sentences.</p><div class="row"><button class="prim" data-mode="wr">Write more</button><button class="ibtn" data-act="set">Back to sets</button></div></div>`);
  const w=wrQ.list[wrQ.i];
  screen(`${topbar("Write","set")}
    <div class="small center">${wrQ.i+1} / ${wrQ.list.length}</div>
    <div class="card center"><p class="small">Write a German sentence that uses</p><div class="fterm">${termHtml(w)}</div><div class="small">${esc(w.m||"")}</div></div>
    <textarea id="wrTa" rows="3" placeholder="Write in German…" style="width:100%"></textarea>
    <div id="wrFb"></div>
    <div class="row"><button class="prim" data-act="wrCheck">Check</button><button class="ibtn" data-act="wrSkip">Skip</button></div>`);
}
function wrCheck(){
  const w=wrQ.list[wrQ.i],v=(document.getElementById("wrTa").value||"").trim(),lo=v.toLowerCase();
  const base=(w.w||"").replace(/^(der|die|das)\s+/i,"").toLowerCase(),stem=base.length>4?base.slice(0,base.length-2):base;
  const hasWord=!!v&&lo.includes(stem),enough=v.split(/\s+/).filter(Boolean).length>=3,ok=hasWord&&enough;
  if(ok)wrQ.ok++;
  const why=!v?"Write a sentence first.":!hasWord?`Use the word <b>${esc(w.w)}</b>.`:"Write at least 3 words.";
  document.getElementById("wrFb").innerHTML=`<div class="tnote">${ok?"✅ Good!":"❌ "+why}${w.ex?`<br>Example: <i>${esc(w.ex.replace(/[\[\]]/g,""))}</i>`:""}</div>
    <div class="row"><button class="prim" data-act="wrNext">Next →</button></div>`;
}
function wrNext(){wrQ.i++;wrDraw()}

/* ---------- Ôn lặp ngắt quãng (kiểu Mochi): lật thẻ, chấm Again / Hard / Good / Easy ---------- */
let srsQ=null;
const srsAll=()=>store.get("deSrs",{});
// Called from the tutor: run the Mochi-style spaced-repeat session on the tutor's words.
function startTutorSrs(items){curSet={id:"tutor-review",review:true,title:"LỘ TRÌNH UDEMY · review",level:"A1",words:items.map(x=>({...x.w,_k:x.s.id}))};srs()}
function srs(){
  const now=Date.now(),db=srsAll(),ws=wordsOf(curSet);
  const due=ws.filter(w=>{const e=db[keyOf(curSet,w)];return e&&e.d<=now}),fresh=ws.filter(w=>!db[keyOf(curSet,w)]);
  srsQ={list:shuffle(due).concat(shuffle(fresh)).slice(0,20),i:0,back:false,done:0};
  srsDraw()}
// Every second card in a session asks you to type the German word in its example sentence.
function srsTyped(w){return srsQ.i%2===1&&!!w.ex&&/\[.+?\]/.test(w.ex)}
function srsTypedBox(w){const gap=w.ex.replace(/\[.+?\]/,"_____");
  return `<p class="small">Type the missing word:</p><div class="tnote">${esc(gap)}</div><div class="row"><input id="sans" data-kbd="1" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="…"><button class="prim" type="button" data-act="srsCheck">Check</button></div><div id="sfb"></div>`}
function srsCheck(){const w=srsQ.list[srsQ.i],inp=document.getElementById("sans");if(!inp)return;
  const ok=fold(inp.value.trim())===fold((w.ex.match(/\[(.+?)\]/)||[])[1]||"");
  document.getElementById("sfb").innerHTML=ok?`<p class="ok">✔ Correct.</p>`:`<p class="bad">✘ Answer: <b>${esc((w.ex.match(/\[(.+?)\]/)||[])[1]||"")}</b></p>`;
  srsQ.back=true;setTimeout(srsDraw,ok?700:1400)}
function srsDraw(){
  if(srsQ.i>=srsQ.list.length)return screen(`${topbar("Ôn lặp","set")}<div class="card center"><div class="big">🎉</div><p>Session done. Reviewed <b>${srsQ.done}</b> cards.</p><div class="row"><button class="prim" data-mode="srs">Next session</button><button class="ibtn" data-act="set">Back to sets</button></div></div>`);
  const w=srsQ.list[srsQ.i],e=srsAll()[keyOf(curSet,w)];
  const front=`<div class="fterm">${termHtml(w)}</div>${ipaOf(w)?`<div class="wipa">/${esc(ipaOf(w))}/</div>`:""}`;
  screen(`${topbar("Ôn lặp","set")}
    <div class="small center">${srsQ.i+1} / ${srsQ.list.length} · ${e?"due for review":"new word"}</div>
    <div class="card center">${front}${srsQ.back?`<div class="face back">${infoBlock(w)}</div>`:srsTyped(w)?srsTypedBox(w):`<p class="small">Say the meaning in your head, then show the answer.</p>`}</div>
    <div class="row">${srsQ.back?`<button class="ibtn" data-act="srsGrade" data-g="0">Again <small>(10 min)</small></button><button class="ibtn" data-act="srsGrade" data-g="1">Hard</button><button class="prim" data-act="srsGrade" data-g="2">Good</button><button class="ibtn" data-act="srsGrade" data-g="3">Easy</button>`:`<button class="prim" data-act="srsShow">Show answer</button>`}</div>`);
  if(!srsQ.back)speak(term(w))}
function srsGrade(g){
  const w=srsQ.list[srsQ.i],k=keyOf(curSet,w),db=srsAll(),e=db[k]||{i:0,n:0},now=Date.now();
  const ni=g===0?0:g===1?Math.max(1,e.i*1.2):g===2?(e.i?e.i*2.5:1):(e.i?e.i*4:4);
  db[k]={i:ni,n:(e.n||0)+1,d:g===0?now+10*60*1000:now+Math.round(ni*86400000)};
  store.set("deSrs",db);
  if(g===0)srsQ.list.push(w);   // Again: quay lại cuối phiên
  srsQ.done++;srsQ.i++;srsQ.back=false;srsDraw()}
let fc=null;
function cards(){fc={list:shuffle(wordsOf(curSet)),i:0,flip:false,dir:fc?.dir||"de",known:[],learning:[]};drawCard()}
function drawCard(){
  if(fc.i>=fc.list.length){return screen(`${topbar("Thẻ ghi nhớ","set")}<div class="card center"><div class="big">🎉</div><p>Round complete! Learned <b>${fc.known.length}</b> · Still learning <b>${fc.learning.length}</b></p>
    <div class="row">${fc.learning.length?`<button class="prim" data-act="cardsAgain">Study ${fc.learning.length} words not learned yet again</button>`:""}<button class="ibtn" data-mode="cards">Start over</button><button class="ibtn" data-act="set">Back to sets</button></div></div>`)}
  const w=fc.list[fc.i],front=fc.dir==="de"?`<div class="fterm">${termHtml(w)}</div>${ipaOf(w)?`<div class="wipa">/${esc(ipaOf(w))}/</div>`:""}`:`<div class="fterm vi">${esc(w.m)}</div>`;
  screen(`${topbar("Thẻ ghi nhớ","set")}
   <div class="fcbar"><span class="small">${fc.i+1} / ${fc.list.length}</span><button class="ibtn mini" data-act="dir">${fc.dir==="de"?"German → Vietnamese":"Vietnamese → German"} ⇄</button></div>
   <div class="flip ${fc.flip?"on":""}" id="flip"><div class="face front">${front}<div class="small hint">Tap to flip</div></div><div class="face back">${infoBlock(w)}</div></div>
   <div class="row"><button class="ibtn big2" data-act="cardNo">✗ Still learning</button><button class="prim big2" data-act="cardYes">✓ Learned</button></div>`);
  if(fc.dir==="de"&&!fc.flip)speak(term(w));
}

/* ---------- Câu hỏi dùng chung ---------- */
function mcQuestion(w,pool,dir){ // dir: "de" (hỏi nghĩa) | "vi" (hỏi từ)
  const others=shuffle(pool.filter(x=>x!==w&&x.m!==w.m)).sort((a,b)=>(b.t===w.t)-(a.t===w.t)).slice(0,3);
  const opts=shuffle([w,...others]);
  return{type:"mc",w,dir,opts};
}
function renderQ(q,head=""){
  const w=q.w;let body="";
  if(q.type==="mc")body=`<p class="qlabel">${q.dir==="de"?"Choose the correct meaning":"Choose the correct German word"}</p>
    <div class="qbig">${q.dir==="de"?termHtml(w)+(ipaOf(w)?`<div class="wipa">/${esc(ipaOf(w))}/</div>`:""):esc(w.m)}</div>
    <div class="mcopts">${q.opts.map((o,k)=>`<button class="mco" data-opt="${k}">${q.dir==="de"?esc(o.m):termHtml(o)}</button>`).join("")}</div>`;
  if(q.type==="write")body=`<p class="qlabel">Write in German${w.a?" (with der/die/das)":""}</p><div class="qbig vi">${esc(w.m)}</div>
    <form class="ansf" data-form="1"><input id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${w.a?"e.g. der Tisch":"Type the word…"}">${kbd}<div class="row"><button type="button" class="ibtn" data-act="hint">Hint</button><button class="prim">Check</button></div></form><div class="small" id="hintTxt"></div>`;
  if(q.type==="dict")body=`<p class="qlabel">Listen and write it${w.a?" (with der/die/das)":""}</p>
    <div class="row"><button type="button" class="prim big2" data-act="replay">🔊 Listen</button><button type="button" class="ibtn big2" data-act="replaySlow">🐢 Slow</button></div>
    <form class="ansf" data-form="1"><input id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Write what you hear…">${kbd}<div class="row"><button type="button" class="ibtn" data-act="giveup">Didn't catch it</button><button class="prim">Check</button></div></form>`;
  if(q.type==="cloze"){const parts=w.ex.split(/\[(.+?)\]/);q.blanks=parts.filter((_,k)=>k%2);let b=0;
    body=`<p class="qlabel">Fill in the missing word</p><div class="cloze">${parts.map((p,k)=>k%2?`<input class="blank" data-b="${b++}" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:${Math.max(4,p.length+1)}ch" aria-label="Blank">`:esc(p)).join("")}</div>
    <div class="small center">${esc(w.exv)}</div><div class="center small">Hint: <b>${esc(w.m)}</b> (${TYPE[w.t]||""}${w.t==="v"?" – remember to conjugate the verb":""})</div>
    <form class="ansf" data-form="1">${kbd}<div class="row"><button type="button" class="ibtn" data-act="hint">First letter</button><button class="prim">Check</button></div></form><div class="small center" id="hintTxt"></div>`}
  if(q.type==="gender")body=`<p class="qlabel">Choose the correct gender</p><div class="qbig">${esc(w.w)}</div><div class="center small">${esc(w.m)}</div>
    <div class="gopts">${["der","die","das"].map(a=>`<button class="gopt g-${a}" data-g="${a}">${a}</button>`).join("")}</div>`;
  return head+`<div class="card q" id="qcard">${body}<div id="fbox"></div></div>`;
}
function explainForm(w,form){
  const wf=whichForm(w,form);
  if(wf)return{hl:wf.rows,html:`Answer: <b class="ans">${esc(form)}</b> <span class="ipa-in">/${esc(wf.ipa)}/</span> <button class="spk sm" data-say="${esc(form)}" aria-label="Nghe">🔊</button><br>
    → <b>${esc(w.w)}</b> is conjugated in ${wf.who?`the <b>${wf.who}</b> person, `:""}<b>${wf.tense}</b>${wf.same&&wf.same.length?` <span class="small">(the ${wf.same.join(", ")} person has this form too)</span>`:""}.`};
  if(w.pl&&low(w.pl.replace(/^die /,""))===low(form)&&low(form)!==low(w.w))return{hl:[],html:`Answer: <b class="ans">${esc(form)}</b> <button class="spk sm" data-say="${esc(form)}">🔊</button> → the <b>plural</b> of ${termHtml(w)}.`};
  if(low(form)!==low(w.w))return{hl:[],html:`Answer: <b class="ans">${esc(form)}</b> <button class="spk sm" data-say="${esc(form)}">🔊</button> (inflected form of <b>${esc(w.w)}</b>).`};
  return{hl:[],html:`Answer: <b class="ans">${esc(form)}</b>`};
}
let activeQ=null;
function bindQ(q,done){ // done(good) gọi khi trả lời xong
  activeQ=q;
  const fbox=document.getElementById("fbox"),w=q.w;let answered=false;
  const next=`<div class="row"><button class="prim" id="nextBtn">Next →</button></div>`;
  const finish=(good,msg,extra,say,hl)=>{if(answered)return;answered=true;
    fbox.innerHTML=feedback(good,w,msg,extra||"",hl||[])+(good?"":`<div class="row"><button class="ibtn mini" id="override">I answered correctly (mis-tap / typo)</button></div>`)+next;
    document.querySelectorAll("#qcard input,#qcard .mco,#qcard .gopt").forEach(e=>e.disabled=true);
    speak(say||term(w));let result=good;
    document.getElementById("override")?.addEventListener("click",e=>{result=true;e.target.textContent="✓ Counted as correct";e.target.disabled=true});
    const nb=document.getElementById("nextBtn");nb.focus({preventScroll:true});fbox.scrollIntoView({behavior:"smooth",block:"nearest"});
    nb.onclick=()=>done(result);
  };
  q.finish=finish;
  if(q.type==="mc")document.querySelectorAll(".mco").forEach(b=>b.onclick=()=>{const o=q.opts[+b.dataset.opt],good=o===w;
    b.classList.add(good?"right":"wrong");if(!good)document.querySelectorAll(".mco").forEach((x,k)=>{if(q.opts[k]===w)x.classList.add("right")});
    finish(good,good?"":`You chose: ${q.dir==="de"?esc(o.m):termHtml(o)}`)});
  if(q.type==="gender")document.querySelectorAll(".gopt").forEach(b=>b.onclick=()=>{const good=b.dataset.g===w.a;b.classList.add(good?"right":"wrong");
    if(!good)document.querySelector(`.gopt[data-g=${w.a}]`).classList.add("right");finish(good,"")});
  const form=document.querySelector("[data-form]");
  if(form){
    const first=document.querySelector("#qcard input");setTimeout(()=>first&&first.focus({preventScroll:true}),50);
    form.onsubmit=e=>{e.preventDefault();
      if(q.type==="cloze"){const ins=[...document.querySelectorAll(".blank")];let all=true,msgs=[];
        ins.forEach((inp,k)=>{const want=q.blanks[k],r=check(inp.value,{w:want,t:"x"},false);inp.classList.add(r.ok?"right":"wrong");if(!r.ok){all=false;msgs.push(`You wrote: <b>${esc(inp.value||"(empty)")}</b>${r.msg?" — "+r.msg:""}`)}else if(r.msg)msgs.push(r.msg)});
        const form=q.blanks.join(" "),info=explainForm(w,form);
        finish(all,info.html+(msgs.length?"<br>"+msgs.join("<br>"):""),"",form,info.hl);return}
      const r=check(document.getElementById("ans").value,w,!!w.a);
      document.getElementById("ans").classList.add(r.ok?"right":"wrong");
      finish(r.ok,(r.ok?"":`Answer: <b>${termHtml(w)}</b>. `)+(r.msg||""));
    };
    form.querySelectorAll("[data-ch]").forEach(b=>b.onmousedown=e=>e.preventDefault());
    document.querySelectorAll("#qcard input.blank").forEach(inp=>inp.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();form.requestSubmit()}});
  }
  if(q.type==="dict")setTimeout(()=>speak(term(w)),250);
}
/* chèn ä ö ü ß vào ô đang gõ */
let lastInput=null;
document.addEventListener("focusin",e=>{if(e.target.matches("input#ans,input.blank,input[data-kbd],textarea[data-kbd]"))lastInput=e.target});

/* ---------- 2. Học (thích ứng) ---------- */
let ln=null;
function learn(words){
  const base=words||wordsOf(curSet);const todo=base.filter(w=>!mastered(curSet,w));
  ln={pool:base,queue:shuffle(todo.length?todo:base).map(w=>({w,stage:0})),done:0};ln.total=ln.queue.length;learnNext();
}
function learnNext(){
  if(!ln.queue.length)return screen(`${topbar("Học","set")}<div class="card center"><div class="big">🏆</div><p>You have learned all <b>${ln.total}</b> words in this round!</p><div class="row"><button class="prim" data-mode="test">Take the test</button><button class="ibtn" data-act="set">Back to sets</button></div></div>`);
  const it=ln.queue.shift(),w=it.w;
  const q=it.stage===0?mcQuestion(w,ln.pool,Math.random()<.5?"de":"vi"):(w.ex&&Math.random()<.4?{type:"cloze",w}:{type:"write",w});
  const head=`${topbar("Học","set")}<div class="lnbar"><span class="pbar"><i style="width:${Math.round(100*ln.done/ln.total)}%"></i></span><span class="small">${ln.done}/${ln.total} learned · ${it.stage===0?"Step 1: recognise":"Step 2: write it yourself"}</span></div>`;
  screen(renderQ(q,head));
  bindQ(q,good=>{mark(curSet,w,good);
    if(good&&it.stage===1){ln.done++}else{if(good)it.stage=1;ln.queue.splice(Math.min(ln.queue.length,good?2+Math.floor(Math.random()*3):3),0,it)}
    learnNext()});
}

/* ---------- 3–7. Chuỗi câu hỏi (trắc nghiệm, viết, điền, nghe, giống) ---------- */
let run=null;
const TITLES={mc:"Multiple choice",write:"Write words",cloze:"Gap fill",dict:"Listen & write",gender:"der · die · das",test:"Test"};
function series(kind,words){
  let ws=words||wordsOf(curSet);
  if(kind==="gender")ws=ws.filter(w=>w.a);if(kind==="cloze")ws=ws.filter(w=>w.ex);
  let qs;
  if(kind==="test"){const pool=shuffle(curSet.words).slice(0,10);
    qs=pool.map((w,k)=>{const r=k%10;if(r<4)return mcQuestion(w,curSet.words,k%2?"vi":"de");if(r<7)return{type:"write",w};if(r<9&&w.ex)return{type:"cloze",w};if(w.a)return{type:"gender",w};return{type:"write",w}})}
  else qs=shuffle(ws).map(w=>kind==="mc"?mcQuestion(w,curSet.words,Math.random()<.5?"de":"vi"):{type:kind,w});
  run={kind,qs,i:0,right:0,wrong:[]};seriesNext();
}
function seriesNext(){
  if(run.i>=run.qs.length){const pct=Math.round(100*run.right/run.qs.length);
    return screen(`${topbar(TITLES[run.kind],"set")}<div class="card center"><div class="big">${pct>=90?"🌟":pct>=70?"👍":"💪"}</div><div class="score">${run.right}/${run.qs.length} <small>(${pct}%)</small></div>
     ${run.wrong.length?`<p class="small">Words you got wrong — review them:</p><div class="wlist left">${run.wrong.map(w=>`<div class="wl"><div class="wl-main"><div>${termHtml(w)} <span class="wl-ipa">${ipaOf(w)?"/"+esc(ipaOf(w))+"/":""}</span></div><div class="small">${esc(w.m)}</div>${w.n?`<div class="small">🗣 ${w.n}</div>`:""}</div><button class="spk" data-say="${esc(term(w))}">🔊</button></div>`).join("")}</div>
     <div class="row"><button class="prim" data-act="redoWrong">Redo ${run.wrong.length} wrong words</button></div>`:"<p>No mistakes. Excellent!</p>"}
     <div class="row"><button class="ibtn" data-mode="${run.kind}">Redo</button><button class="ibtn" data-act="set">Back to sets</button></div></div>`)}
  const q=run.qs[run.i];
  const head=`${topbar(TITLES[run.kind],"set")}<div class="lnbar"><span class="pbar"><i style="width:${Math.round(100*run.i/run.qs.length)}%"></i></span><span class="small">Question ${run.i+1}/${run.qs.length} · correct ${run.right}</span></div>`;
  screen(renderQ(q,head));
  bindQ(q,good=>{mark(curSet,q.w,good);if(good)run.right++;else run.wrong.push(q.w);run.i++;seriesNext()});
}

/* ---------- 8. Ghép thẻ ---------- */
let mt=null;
function match(){
  const ws=shuffle(wordsOf(curSet)).slice(0,6);
  const tiles=shuffle([...ws.map((w,k)=>({k,txt:termHtml(w),de:1})),...ws.map((w,k)=>({k,txt:esc(w.m)}))]);
  mt={ws,tiles,sel:null,left:ws.length,t0:performance.now(),pen:0};
  screen(`${topbar("Ghép thẻ","set")}<div class="fcbar"><span class="small">Match each word with its meaning</span><b id="timer">0.0 s</b></div>
   <div class="mgrid">${tiles.map((t,i)=>`<button class="mt ${t.de?"de":""}" data-t="${i}">${t.txt}</button>`).join("")}</div>
   <div class="small center">Record for this set: ${BEST[curSet.id]?BEST[curSet.id].toFixed(1)+" s":"none yet"} · each wrong match adds 1 second</div>`);
  clearInterval(mt.iv);mt.iv=setInterval(()=>{const el=document.getElementById("timer");if(!el){clearInterval(mt.iv);return}el.textContent=((performance.now()-mt.t0)/1000+mt.pen).toFixed(1)+" s"},100);
}
function tapTile(i,btn){
  const t=mt.tiles[i];if(btn.classList.contains("gone"))return;
  if(mt.sel==null){mt.sel=i;btn.classList.add("sel");if(t.de)speak(term(mt.ws[t.k]));return}
  const a=mt.tiles[mt.sel],abtn=document.querySelector(`[data-t="${mt.sel}"]`);
  if(mt.sel===i){btn.classList.remove("sel");mt.sel=null;return}
  if(a.k===t.k&&a.de!==t.de){btn.classList.add("gone");abtn.classList.add("gone");mt.left--;mark(curSet,mt.ws[t.k],true);
    if(!mt.left){clearInterval(mt.iv);const time=(performance.now()-mt.t0)/1000+mt.pen,rec=!BEST[curSet.id]||time<BEST[curSet.id];if(rec){BEST[curSet.id]=time;store.set("deMatchBest",BEST)}
      setTimeout(()=>screen(`${topbar("Ghép thẻ","set")}<div class="card center"><div class="big">${rec?"🏅":"⏱"}</div><div class="score">${time.toFixed(1)} s</div><p>${rec?"New record!":"Record: "+BEST[curSet.id].toFixed(1)+" s"}</p><div class="row"><button class="prim" data-mode="match">Play again</button><button class="ibtn" data-act="set">Back to sets</button></div></div>`),300)}}
  else{mt.pen+=1;btn.classList.add("bad");abtn.classList.add("bad");setTimeout(()=>{btn.classList.remove("bad","sel");abtn.classList.remove("bad","sel")},450)}
  abtn.classList.remove("sel");mt.sel=null;
}

/* ---------- Tạo bộ riêng ---------- */
function createPage(){
  screen(`${topbar("Create your own set","home")}<div class="card">
   <label for="cTitle">Set name</label><input id="cTitle" placeholder="e.g. New words lesson 3">
   <label for="cText">One word per line: <b>German word = meaning</b> (you can add an example sentence after a | sign)</label>
   <textarea id="cText" rows="9" placeholder="der Hund = dog&#10;die Katze = cat | Die [Katze] schläft.&#10;schwimmen = to swim"></textarea>
   <p class="small">Include der/die/das with nouns to practise gender. Put the word to fill in between [square brackets] in the example sentence to get a gap-fill exercise.</p>
   <div class="row"><button class="prim" data-act="saveSet">Save set</button></div><div class="err" id="cErr"></div></div>`);
}
function saveCustom(){
  const title=document.getElementById("cTitle").value.trim()||"My set";const words=[];
  for(const line of document.getElementById("cText").value.split("\n")){
    const [main,ex]=line.split("|");const m=(main||"").split(/\s*[=\t]\s*|\s+-\s+/);if(m.length<2||!m[0].trim()||!m[1].trim())continue;
    const de=m[0].trim(),am=de.match(/^(der|die|das)\s+(.+)$/i);
    words.push({t:am?"n":"x",a:am?am[1].toLowerCase():"",w:am?am[2]:de,m:m[1].trim(),ex:ex&&/\[.+\]/.test(ex)?ex.trim():"",exv:""});
  }
  if(words.length<2){document.getElementById("cErr").textContent="You need at least 2 lines in the form “word = meaning”.";return}
  CUSTOM.push({id:"c"+Date.now(),title,level:"Mine",custom:true,words});store.set("deCustomSets",CUSTOM);home();
}

/* ---------- Sự kiện ---------- */
/* các nút trong khung giải nghĩa (đọc thử, nghe, âm tiết, bàn phím ä ö ü) – dùng chung cho mọi tab */
function infoClick(e){
  const t=e.target.closest("button");if(!t)return false;
  if(t.dataset.ch&&lastInput&&document.body.contains(lastInput)){const i=lastInput,s=i.selectionStart??i.value.length;i.value=i.value.slice(0,s)+t.dataset.ch+i.value.slice(i.selectionEnd??s);i.focus();i.setSelectionRange(s+1,s+1);i.dispatchEvent(new Event("input",{bubbles:true}));return true}
  if(t.dataset.sylpick!=null){const b=t.closest(".sylb"),w=SYLREG[+b.dataset.sylid],i=+t.dataset.sylpick;
    b.querySelectorAll(".sylc").forEach(c=>c.classList.toggle("on",c===t));b.querySelector(".syldet").innerHTML=sylDetail(w,parseSyl(w),i);return true}
  if(t.dataset.sndpick){const b=t.closest(".sylb"),w=SYLREG[+b.dataset.sylid];b.querySelector(".syldet").innerHTML=sylDetail(w,parseSyl(w),+t.dataset.sylidx,t.dataset.sndpick);return true}
  if(t.dataset.tryread){tryRead(t);return true}
  if(t.dataset.say){speak(t.dataset.say);return true}
  if(t.dataset.practice){window.appPractice&&window.appPractice(t.dataset.practice,t.dataset.ipa,t.dataset.mean);return true}
  return false;
}
root.addEventListener("click",e=>{
  const t=e.target.closest("button,[data-set]");if(!t)return;
  if(t.tagName==="BUTTON"&&infoClick(e))return;
  if(t.dataset.set!=null){starOnly=false;setPage(+t.dataset.set);return}
  if(t.dataset.star!=null){const w=curSet.words[+t.dataset.star],p=pr(keyOf(curSet,w));p.star=!p.star;save();t.classList.toggle("on",p.star);return}
  if(t.dataset.mode){const m=t.dataset.mode;({cards,srs,wr,learn:()=>learn(),match}[m]||(()=>series(m)))();return}
  if(t.dataset.t!=null){tapTile(+t.dataset.t,t);return}
  const a=t.dataset.act;
  if(a==="home")home();else if(a==="set")setPage();
  else if(a==="create")createPage();else if(a==="saveSet")saveCustom();
  else if(a==="delset"){CUSTOM=CUSTOM.filter(s=>s!==curSet);store.set("deCustomSets",CUSTOM);home()}
  else if(a==="review"){const items=[];allSets().forEach(s=>s.words.forEach(w=>{const p=P[keyOf(s,w)];if(p&&(p.bad>0||p.lv>0)&&p.lv<3)items.push(w)}));
    curSet={id:"review",title:"Review words to remember",words:items,review:true};
    // tiến độ vẫn ghi vào bộ gốc
    curSet.words.forEach(w=>{const s=allSets().find(s=>s.words.includes(w));w._k=s.id});learn(items)}
  else if(a==="cardYes"||a==="cardNo"){const w=fc.list[fc.i],p=pr(keyOf(curSet,w));if(a==="cardYes"){p.lv=Math.max(p.lv,3);fc.known.push(w)}else{p.lv=Math.min(p.lv,1);fc.learning.push(w)}save();fc.i++;fc.flip=false;drawCard()}
  else if(a==="wrCheck"){wrCheck()}
  else if(a==="wrNext"||a==="wrSkip"){wrNext()}
  else if(a==="srsShow"){srsQ.back=true;srsDraw()}
  else if(a==="srsCheck"){srsCheck()}
  else if(a==="srsGrade"){srsGrade(+t.dataset.g)}
  else if(a==="cardsAgain"){fc={...fc,list:shuffle(fc.learning),i:0,flip:false,known:[],learning:[]};drawCard()}
  else if(a==="dir"){fc.dir=fc.dir==="de"?"vi":"de";fc.flip=false;drawCard()}
  else if(a==="replay")speak(term(curQ().w));else if(a==="replaySlow")speak(term(curQ().w),true);
  else if(a==="giveup"){const q=curQ();q.finish(false,`Answer: <b>${termHtml(q.w)}</b>`)}
  else if(a==="hint"){const q=curQ(),h=document.getElementById("hintTxt");
    if(q.type==="cloze")h.innerHTML="Starts with: "+q.blanks.map(b=>"<b>"+esc(b[0])+"…</b> ("+b.length+" chữ)").join(", ");
    else{const tw=term(q.w);h.innerHTML=`Hint: <b>${esc(tw.slice(0,(q.w.a?q.w.a.length+1:0)+2))}…</b> (${q.w.w.length} letters)`}}
  else if(a==="redoWrong"){const ws=run.wrong.slice();series(run.kind==="test"?"write":run.kind,ws)}
});
root.addEventListener("click",e=>{const f=e.target.closest("#flip");if(f&&!e.target.closest("button,.tryread,.wex,.conj,.sylb,.wlu")){fc.flip=!fc.flip;f.classList.toggle("on",fc.flip);if(fc.flip&&fc.dir==="vi")speak(term(fc.list[fc.i]))}});
root.addEventListener("change",e=>{if(e.target.id==="starOnly"){starOnly=e.target.checked}});
const curQ=()=>activeQ;

window.vocabHome=home;
window.__vocabTest={parseSyl,notesBlock,verbNotes,genderTrick,stressNote};
/* API cho tab Gia sư & Tra từ */
window.VocabAPI={startTutorSrs,ipaOf,esc,shuffle,fold,lev,check,term,termHtml,artHtml,TYPE,keyOf,pr,save,mark,mastered,allSets,conjOf,whichForm,explainForm,
  infoBlock,infoClick,renderTry,kbd,PERS,genderHint,genderRule,getP:()=>P};
home();
})();
