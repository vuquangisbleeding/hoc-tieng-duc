/* ============ 🎓 Course 0 → A2 · Month 1 ============
   20 session (16 session học + 3 ôn tuần + kiểm tra tháng) đọc từ course-data.js.
   Session học đi đủ 6 phần: Opening → New words → Grammar → Practice → Nghe–Đọc → Nói–Viết. Qua session khi phần nói đạt mức trong ⚙.
   Dùng chung bộ chạy bài và các dạng bài của Gia sư (window.TutorAPI). Tiến độ: localStorage "deCourse" (đồng bộ qua sync.js). */
(function(){
const TXT0=[window.COURSE_S].filter(Boolean).join("\n");// Khoá hiện tại: Schritte plus Neu A1. Course cũ (COURSE_M1..M3) được ẩn, dữ liệu vẫn giữ trong file.
const TXT=window.courseOverlayTxt?window.courseOverlayTxt(TXT0):TXT0;if(!TXT)return;
const V=()=>window.VocabAPI,T=()=>window.TutorAPI,DC=()=>window.DictCore;
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let C=Object.assign({v:1,s:{},wrong:[]},store.get("deCourse",{}));
const saveC=()=>{store.set("deCourse",C)};
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const daysSince=ts=>Math.floor((Date.now()-ts)/864e5);
const VI=/[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹàáèéìíòóùúýõã]/i;
const isDe=s=>!VI.test(s)&&/[A-Za-zÄÖÜäöüß]/.test(s)&&!/^\p{Extended_Pictographic}/u.test(s);

/* ---------- Đọc dữ liệu ---------- */
const MONTHS=[],WEEKS=[],SESS=[],BY={};
const COURSE_SET={id:"course-m1",title:"Course A2",words:[]};
const CUSTOM=new Map();
const lqx=(s,i)=>{const g=(s.lg||[])[(s.lqg||[])[i]];return g&&g.d.length?{t:g.t,d:g.d}:{t:s.lt||"",d:s.l}};
const igx=(s,i)=>{const g=(s.ig||[])[(s.iqg||[])[i]];return g&&g.d.length?{t:g.t,d:g.d}:{t:"Opening dialogue",d:s.i}};
const rqx=(s,i)=>{const g=(s.rg||[])[(s.rqg||[])[i]];return g&&g.d.length?{t:g.t,d:g.d}:{t:s.rt||"",d:s.r}};
(function parse(){
  let s=null,M=null;
  const sp=v=>v.split(/\s*\|\s*/).map(x=>x.trim());
  for(const raw of TXT.split("\n")){const line=raw.trim();if(!line)continue;
    if(line.startsWith("#M ")){const [n,t,sum]=sp(line.slice(3));M={n:+n,t,sum,ws:[]};MONTHS.push(M);continue}
    if(line.startsWith("#W ")){const [n,t,out]=sp(line.slice(3));const w={n:+n,t,out,ss:[],m:M?M.n:1};WEEKS.push(w);M&&M.ws.push(w);continue}
    if(line.startsWith("## ")){const m=line.slice(3).match(/^(\S+)\s+(.*)$/);
      s={id:m[1],title:m[2],wk:+m[1].split(".")[0],kind:"lesson",nico:[],i:[],iq:[],words:[],g:[],gx:[],x:[],l:[],lq:[],lg:[],lqg:[],ig:[],iqg:[],lds:[],r:[],rq:[],rg:[],rqg:[],t:[],ans:[],w:[]};
      SESS.push(s);BY[s.id]=s;const W=WEEKS.find(w=>w.n===s.wk);W&&W.ss.push(s);s.m=W?W.m:1;continue}
    if(!s)continue;
    const k=line.slice(0,line.indexOf(":")),v=line.slice(line.indexOf(":")+1).trim();
    switch(k){
      case"goal":case"kind":s[k]=v;break;
      case"lt":s.lt=v;s.lg.push({t:v,d:[]});break;
      case"rt":s.rt=v;s.rg.push({t:v,d:[]});break;
      case"ld":s.ld=v;s.lds.push(v);break;
      case"parts":s.parts=v.split(",").map(x=>x.trim());break;
      case"nico":s.nico=v.split(",").map(Number).filter(Boolean);break;
      case"words":s.words=v.split(";").map(x=>x.trim()).filter(Boolean);break;
      case"+w":{const [t,a,w,pl,m,ex,exv]=sp(v),key=w,o={t,w:w.replace(/\s*\(.*\)$/,""),m};o.i=(window.COURSE_IPA||{})[o.w]||"";if(a&&a!=="-")o.a=a;if(pl)o.pl=pl;if(ex)o.ex=ex;if(exv)o.exv=exv;
        if(!CUSTOM.has(key)){COURSE_SET.words.push(o);CUSTOM.set(key,{s:COURSE_SET,w:o})}break}
      case"g":s.g.push({p:v});break;
      case"gt":case"gtn":{const last=s.g[s.g.length-1];if(last&&last.rows)last.rows.push(sp(v));else s.g.push({rows:[sp(v)],noh:k==="gtn"});break}
      case"t":s[k].push(sp(v));break;
      case"ig":s.ig.push({t:v,d:[]});break;
      case"i":s.i.push(sp(v));if(!s.ig.length)s.ig.push({t:"",d:[]});s.ig[s.ig.length-1].d.push(sp(v));break;
      case"l":s.l.push(sp(v));if(!s.lg.length)s.lg.push({t:s.lt||"",d:[]});s.lg[s.lg.length-1].d.push(sp(v));break;
      case"r":s.r.push(sp(v));if(!s.rg.length)s.rg.push({t:s.rt||"",d:[]});s.rg[s.rg.length-1].d.push(sp(v));break;
      case"iq":s.iq.push(sp(v));s.iqg.push(Math.max(0,s.ig.length-1));break;
      case"lq":s.lq.push(sp(v));s.lqg.push(Math.max(0,s.lg.length-1));break;
      case"rq":{const [q,a]=sp(v);s.rq.push([q,a==="R"?"Richtig":"Falsch",a==="R"?"Falsch":"Richtig"]);s.rqg.push(Math.max(0,s.rg.length-1));break}
      case"gx":case"x":s[k].push(v);break;
      case"ans":case"w":s[k].push(sp(v));break}}
})();
/* Từ: lấy từ bộ A1 có sẵn (đã có IPA, ví dụ, ghi chú phát âm) để dùng chung tiến độ ôn; thiếu thì dùng từ tự soạn */
let WIDX=null;
function widx(){if(WIDX)return WIDX;WIDX={ex:new Map(),fo:new Map()};
  const sets=(window.VOCAB_SETS||[]).slice().sort((a,b)=>(/^a1-/.test(b.id))-(/^a1-/.test(a.id)));
  for(const st of sets)for(const w of st.words){if(!WIDX.ex.has(w.w))WIDX.ex.set(w.w,{s:st,w});const f=V().fold(w.w);if(!WIDX.fo.has(f))WIDX.fo.set(f,{s:st,w})}
  return WIDX}
function word(ref){
  if(CUSTOM.has(ref))return CUSTOM.get(ref);
  const I=widx();let m=ref.match(/^(der|die|das)\s+(.+)$/),art=m&&m[1],w=m?m[2]:ref;
  const hit=I.ex.get(w)||I.fo.get(V().fold(w));
  if(hit&&(!art||!hit.w.a||hit.w.a===art))return hit;
  return null}
const sessWords=s=>{if(!s._w){s._w=s.words.map(r=>{const x=word(r);if(!x)console.warn("Course: missing word",s.id,r);return x}).filter(Boolean)}return s._w};
const monthWords=()=>SESS.flatMap(sessWords);
const weekSess=wk=>SESS.filter(s=>s.wk===wk&&s.kind==="lesson");


/* ---------- Giải thích tự động cho bài tập (dựa vào chủ điểm ngữ pháp của câu) ---------- */
const VC=()=>window.VERB_CONJ||{};
function conjLine(inf){const c=VC()[inf];if(!c||!c.p)return"";const f=c.p.split(";").map(x=>x.split("|")[0].replace(/^\*/,""));const pr=[["ich","I"],["du","you (informal)"],["er/sie","he/she"],["wir","we"],["ihr","you (plural)"],["sie/Sie","they / you (formal)"]];
  return `Chia <b>${inf}</b>: `+f.map((x,i)=>`${pr[i][0]} <b>${esc(x)}</b> <span class="small">(${pr[i][1]})</span>`).join(" · ")}
function infFromStem(stem){stem=String(stem||"").toLowerCase();for(const e of ["en","n","eln","ern"]){if(VC()[stem+e])return stem+e}return""}
function autoWhy(type,P,it){
  const TW={tmi:"Spoken time: <b>nach</b> = past, <b>vor</b> = to, <b>Viertel</b> = 15 minutes, <b>halb</b> + the <b>next</b> hour (halb neun = 8:30, not 9:30).",
    tmw:"Spoken time: <b>nach</b> = past, <b>vor</b> = to, <b>Viertel</b> = 15 minutes, <b>halb</b> + the <b>next</b> hour (halb neun = 8:30).",
    tmo:"Official time: hour (0–24) + <b>Uhr</b> + minutes: 14:30 = vierzehn Uhr dreißig; 8:05 = acht Uhr fünf.",
    pr:"Reading prices: euros + <b>Euro</b> + cents, no \"Cent\" in the middle: 3,49 € = drei Euro neunundvierzig; 0,80 € = achtzig Cent.",
    nw:"Numbers 13–19: digit + zehn (sechzehn, siebzehn drop a letter). Numbers 21–99 say the <b>units first</b>: unit + und + tens, written as one word: 24 = vierundzwanzig. 30 = dreißig (ß).",
    snd:"Nguyên âm <b>dài</b> trước 1 phụ âm, trước h hoặc viết đôi (Tag, sehr, Boot); <b>ngắn</b> trước 2 phụ âm (Nacht, bitte). ü: môi tròn như u, lưỡi như i · ö: môi tròn như o, lưỡi như e · ei = ai · ie = i dài.",
    ord:"Statements: the verb is in <b>position 2</b>. Yes/no questions: the verb comes first. With a modal verb, Perfekt or a separable verb, the rest (infinitive, participle, prefix) goes to the <b>end of the sentence</b>."};
  TW.nl=TW.nmc=TW.calc=TW.nw;if(TW[type])return TW[type];
  const sent=P[0]||"",hint=(P.join(" ").match(/\(([^)]+)\)/)||[])[1]||"",inf=hint.split(/[\s–,-]/)[0];
  if(type==="art"){const [n,a]=P,g={der:"masculine",die:"feminine",das:"neuter"}[a];let tip="";
    if(/(chen|lein)$/.test(n))tip=" Endings -chen/-lein are always das.";else if(/(ung|heit|keit|ion|schaft)$/.test(n))tip=" Endings -ung/-heit/-keit/-ion are always die.";else if(/e$/.test(n)&&a==="die")tip=" Many nouns ending in -e are die.";
    return `<b>${a} ${esc(n)}</b> is ${g}.${tip} Always learn a noun together with its article.`}
  if(inf&&VC()[inf])return conjLine(inf);
  if(type==="fill"){const m=sent.match(/([A-Za-zÄÖÜäöüß]+)___/);if(m){const i2=infFromStem(m[1]);if(i2)return conjLine(i2)}}
  const ans=type==="fmc"||type==="mc"||type==="fill"?String(P[1]||""):"",A=" "+ans.toLowerCase()+" ",O=type==="fmc"?" "+P.slice(1).join(" ").toLowerCase()+" ":A;
  const prepGap=/\b(mit|zu|bei|neben|unter|auf|in|an|von|aus|nach)\s+___/i.test(sent);
  if(/\b(dem|im|zum|zur|beim)\b/.test(A)||(prepGap&&/\b(der|dem|den)\b/.test(A)))
    return "After <b>in, auf, an, neben, unter</b> (where?) and <b>mit, zu, bei, von, aus, nach</b> use <b>case 3 (Dativ)</b>: der → dem, die → der, das → dem, plural → den. Contractions: in dem = im, zu dem = zum, zu der = zur, bei dem = beim.";
  if(/\b(einen|keinen|den|meinen|deinen)\b/.test(A))
    return "A <b>masculine noun as object</b> (case 4 — after haben, brauchen, suchen, kaufen, möchten, nehmen, es gibt…): ein → <b>einen</b>, kein → <b>keinen</b>, der → <b>den</b>. Feminine, neuter and plural stay the same.";
  if(/\b(kein|keine|nicht)\b/.test(O)&&/\b(kein|keine|nicht)\b/.test(A))
    return "<b>kein/keine</b> negates a <b>noun</b> (instead of ein/eine, or a noun without article). <b>nicht</b> negates verbs, adjectives and names.";
  if(/ (aus|in) /.test(O)&&/^ ?(aus|in)( |…)/.test(A))return "Woher? (where from) → <b>aus</b>: Ich komme aus Vietnam. · Wo? (where at) → <b>in</b>: Ich wohne in Berlin.";
  if(/^ (am|um|im|von|bis|ab) /.test(A))return "<b>am</b> + weekday/part of day/date · <b>um</b> + time · <b>im</b> + month/season · <b>von … bis …</b> = from … to … · <b>ab</b> = from … onwards.";
  if(/^ (wer|was|wo|woher|wohin|wie|wann|warum|wie spät|wie viel) $/.test(A))return "Question words: <b>wer</b> who · <b>was</b> what · <b>wo</b> where · <b>woher</b> where from · <b>wohin</b> where to · <b>wie</b> how · <b>wann</b> when · <b>warum</b> why.";
  if(/(mein|dein|sein|ihr|unser)/.test(O)&&/\b(mein|meine|dein|deine|sein|seine|ihr|ihre|unser|unsere)\b/.test(A))
    return "Possessives: ich → mein, du → dein, er → sein, sie → ihr, wir → unser, Sie → Ihr. Add <b>-e</b> when the noun is feminine or plural (meine Schwester, meine Eltern); masculine/neuter stay the same (mein Bruder, mein Kind).";
  if(/ … (auf|ein|an|fern|mit|ab|aus|um|zu|weg|los) /.test(A))return "<b>Separable verb</b>: the main part goes to position 2, the prefix (auf, ein, an, fern, mit, ab…) goes to the <b>end of the sentence</b>.";
  if(/\b(ge\w+t|\w+iert|besucht)\b/.test(A))return "<b>Perfekt</b>: haben (position 2) + past participle II (end of sentence). Rule: ge + stem + t; verbs ending in -ieren and verbs with be-/ver- take no ge-; separable verbs: ein-<b>ge</b>-kauft.";
  if(/\b(kann|kannst|können|könnt|muss|musst|müssen|müsst|will|willst|wollen|wollt|möchte|möchtest|möchten|möchtet)\b/.test(A))
    return "Modal verbs: ich/er <b>kann · muss · will · möchte</b> (no ending), du kannst · musst · willst · möchtest; the main verb stays in the infinitive at the <b>end of the sentence</b>.";
  if(/\b(bin|bist|ist|sind|seid)\b/.test(A))return conjLine("sein")||"sein: ich bin, du bist, er ist, wir sind, ihr seid, sie/Sie sind.";
  if(/\b(habe|hast|hat|haben|habt)\b/.test(A))return conjLine("haben")||"haben: ich habe, du hast, er hat, wir haben, ihr habt, sie/Sie haben.";
  if(/ (er|sie|es) /.test(O)&&/^ (er|sie|es) $/.test(A))return "Replace a noun with a pronoun according to the <b>gender of the noun</b>: der → er, die → sie, das → es — even for objects.";
  if(/^ (kostet|kosten) $/.test(A))return "One item: Was <b>kostet</b> …? · Several items (plural): Was <b>kosten</b> …?";
  if(/^ (gern|lieber|am liebsten) $/.test(A))return "<b>gern</b> = like · <b>lieber</b> = prefer · <b>am liebsten</b> = like best; placed after the verb: Ich esse gern Reis.";
  if(/^ (zu|sehr|ziemlich) /.test(A))return "<b>zu</b> + adjective = too (beyond acceptable): zu teuer · <b>sehr</b> = very · <b>ziemlich</b> = quite.";
  return ""}
/* ---------- Dạng bài từ một dòng dữ liệu ---------- */
const LETTER={A:"a",B:"be",C:"tse",D:"de",E:"e",F:"eff",G:"ge",H:"ha",I:"i",J:"jott",K:"ka",L:"ell",M:"emm",N:"enn",O:"o",P:"pe",Q:"ku",R:"err",S:"ess",T:"te",U:"u",V:"fau",W:"weh",X:"ix",Y:"üpsilon",Z:"zett"};
const numW=n=>{const w=DC().numDe(n);return n===1?"eins":w};
const digitW=d=>d==="2"?"zwo":numW(+d);
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const rangeOf=v=>{const [a,b]=v.split("-").map(Number);return[a,b??a]};
const optsOf=(c,ws,fixed)=>{const o=[c,...ws];return(fixed?o:shuffle(o)).map(x=>({h:esc(x),ok:x===c}))};
function exItem(line,src){
  const ci=line.indexOf(":"),type=line.slice(0,ci).trim(),P=line.slice(ci+1).split(/\s*\|\s*/).map(x=>x.trim());
  const it=mk(type,P);if(it){it.src=src;if(!it.why)try{it.why=autoWhy(type,P,it)}catch(e){}}return it}
function mk(type,P){
  switch(type){
    case"mc":{const [q,c,...ws]=P;return{type:"mc",q:`<p class="qlabel">Choose the correct answer</p><div class="tsent">${q}</div>`,opts:optsOf(c,ws),after:`Answer: <b>${esc(c)}</b>`,sayAfter:isDe(c)?c:undefined}}
    case"fill":{const [sent,ans,hint]=P;return{type:"fill",sent,ans:ans.split("…").map(x=>x.trim()),hint:hint||""}}
    case"fmc":{const [sent,c,...ws]=P,parts=c.split(" … "),full=sent.split("___").map((p,i)=>p+(parts[i]!=null&&i<parts.length?parts[i]:"")).join("");
      return{type:"mc",q:`<p class="qlabel">Choose the correct word for the gap</p><div class="tsent">${esc(sent).replace(/___/g,'<span class="tgap">___</span>')}</div>`,opts:optsOf(c,ws),
        layout:ws.length===2&&[c,...ws].every(x=>x.length<=10)?"g3":"",after:`Correct sentence: <b>${esc(full)}</b>`,sayAfter:full.replace(/\(.*?\)/g,"").trim()}}
    case"ord":return{type:"order",l:["",P[0],P[1]||""]};
    case"tr":{const alts=P[1].split(" / ").map(x=>x.trim());return{type:"type",q:`<p class="qlabel">Translate into German</p><div class="qbig vi tlong">${esc(P[0])}</div>`,ans:alts,ph:"Write in German…",after:`Answer: <b>${esc(alts[0])}</b>`,sayAfter:alts[0]}}
    case"ty":{const alts=P[2].split(" / ").map(x=>x.trim());return{type:"type",q:`<p class="qlabel">${esc(P[0])}</p><div class="qbig tlong">${P[1]}</div>`,ans:alts,ph:"Write in German…",after:`Answer: <b>${esc(alts[0])}</b>`,sayAfter:alts[0]}}
    case"lmc":{const [a,c,...ws]=P;return{type:"mc",q:`<p class="qlabel">Listen and choose the correct answer</p>`,audio:true,say:{text:a},opts:optsOf(c,ws),layout:[c,...ws].every(x=>x.length<=6)?(ws.length===1?"g2":"g3"):"",after:`You just heard: <b>${esc(a)}</b>`}}
    case"snd":{const [a,c,o]=P;return{type:"mc",q:`<p class="qlabel">Listen and choose the sound you hear</p>`,audio:true,say:{text:a},layout:"g2",opts:optsOf(c,[o]),after:`You just heard: <b>${esc(a)}</b> → ${esc(c)}`}}
    case"art":{const [n,a]=P,x=word(n),m=x?x.w.m:"";return{type:"mc",q:`<p class="qlabel">Choose the correct article</p><div class="qbig">${esc(n)}</div>${m?`<div class="small center">${esc(m)}</div>`:""}`,layout:"g3",fixed:true,
      opts:["der","die","das"].map(o=>({h:`<span class="g-${o}">${o}</span>`,ok:o===a})),w:x&&x.w.a===a?x:undefined,after:`<b>${a} ${esc(n)}</b>`,sayAfter:`${a} ${n}`}}
    case"dict":return{type:"dict",text:P[0]};
    case"nl":{const [a,b]=rangeOf(P[0]),n=rnd(a,b);return{type:"type",q:`<p class="qlabel">Listen and write the number (in digits)</p>`,audio:true,say:{text:numW(n)},check:i=>String(i).replace(/\D/g,"")===String(n),after:`<b>${n}</b> = ${esc(numW(n))}`}}
    case"nw":{const [a,b]=rangeOf(P[0]),n=rnd(a,b),w=numW(n);return{type:"type",q:`<p class="qlabel">Write the number in German words</p><div class="qbig">${n}</div>`,
      check:i=>{const f=V().fold(i).replace(/ /g,""),m=DC().numMap().get(f);return!!m&&m.n===n&&m.kind!=="ord"},after:`${n} = <b>${esc(w)}</b>`,sayAfter:w}}
    case"nmc":{const [a,b]=rangeOf(P[0]),n=rnd(a,b),cand=new Set();
      if(n>=13&&n<=99&&n%10&&Math.floor(n/10)!==n%10){const sw=(n%10)*10+Math.floor(n/10);if(sw>=a&&sw<=b||b>=20)cand.add(sw)}
      for(const d of shuffle([1,-1,10,-10,2,-2,3,-3]))if(cand.size<4){const m=n+d;if(m>=Math.max(0,a-3)&&m!==n)cand.add(m)}
      const ws=[...cand].slice(0,2).map(String);return{type:"mc",q:`<p class="qlabel">Listen and choose the correct number</p>`,audio:true,say:{text:numW(n)},layout:"g3",opts:optsOf(String(n),ws),after:`You just heard: <b>${esc(numW(n))}</b> = ${n}`}}
    case"calc":{const m=P[0].match(/^(\d+)([+-])(\d+)$/),x=+m[1],y=+m[3],r=m[2]==="+"?x+y:x-y,txt=`${numW(x)} ${m[2]==="+"?"plus":"minus"} ${numW(y)}`;
      return{type:"type",q:`<p class="qlabel">Listen to the sum and write the result (in digits)</p>`,audio:true,say:{text:txt},check:i=>String(i).replace(/\D/g,"")===String(r),after:`${esc(txt)} = <b>${r}</b> (${esc(numW(r))})`,sayAfter:`${txt} ist ${numW(r)}`}}
    case"sp":{const n=P[0],txt=n.toUpperCase().split("").map(c=>LETTER[c]||c).join(", ");
      return{type:"type",q:`<p class="qlabel">Listen to the spelling and write the name</p>`,audio:true,say:{text:txt},check:i=>V().fold(i).replace(/[\s–-]/g,"")===V().fold(n),after:`<b>${esc(n)}</b> = ${esc(n.toUpperCase().split("").join(" – "))}`}}
    case"ph":{const d=P[0].replace(/\D/g,""),txt=P[0].split(/\s+/).map(g=>g.split("").map(digitW).join(" ")).join(", ");
      return{type:"type",q:`<p class="qlabel">Listen and write the phone number (in digits)</p>`,audio:true,say:{text:txt},check:i=>String(i).replace(/\D/g,"")===d,after:`<b>${esc(P[0])}</b><br><span class="small">${esc(txt)}</span>`}}
    case"lty":{const [a,ans,label]=P,alts=ans.split(" / ").map(x=>x.trim());return{type:"type",q:`<p class="qlabel">${esc(label||"Listen and write")}</p>`,audio:true,say:{text:a},ans:alts,ph:"Type in the box…",after:`You just heard: <b>${esc(a)}</b>`}}
    case"tmo":case"tmi":case"tmw":{const [H,Mi]=P[0].split(":").map(Number),td=T().timeDe(H,Mi),fmt=(h,m)=>`${h}:${String(m).padStart(2,"0")}`;
      if(type==="tmw")return{type:"type",q:`<p class="qlabel">Say the time the usual way (in words)</p><div class="qbig">🕒 ${fmt(H>12?H-12:H,Mi)}</div>`,ans:td.acc,ph:"e.g. halb acht",after:`<b>${esc(td.inf)}</b>`,sayAfter:td.inf};
      const ws=new Set(),add=(h,m)=>{h=(h+24)%24;const f=fmt(h,m);if(f!==fmt(H,Mi))ws.add(f)};
      if(type==="tmi"){if(Mi===30){add(H+1,30);add(H,0)}else if(Mi===15||Mi===45){add(H,60-Mi);add(H+(Mi===45?1:-1),Mi)}else{add(H,(60-Mi)%60);add(H+1,Mi)}}else{add(H,(Mi+30)%60);add(H+(H<12?12:-12),Mi);add(H+2,Mi)}
      const text=type==="tmi"?td.inf:td.acc[2];return{type:"mc",q:`<p class="qlabel">Listen and choose the correct time</p>`,audio:true,say:{text},layout:"g3",opts:optsOf(fmt(H,Mi),[...ws].slice(0,2)),after:`You just heard: <b>${esc(text)}</b> = ${fmt(H,Mi)}`}}
    case"pr":{const [e,c]=P[0].split(",").map(Number),txt=(e===1?"ein":numW(e))+" Euro"+(c?" "+numW(c):"");
      return{type:"type",q:`<p class="qlabel">Listen to the price and write it in digits (e.g. 3,49)</p>`,audio:true,say:{text:txt},check:i=>String(i).replace(/[^\d]/g,"")===String(e)+(c?String(c).padStart(2,"0"):"")||(!c&&String(i).replace(/[^\d]/g,"")===e+"00"),after:`<b>${esc(P[0])} €</b> = ${esc(txt)}`,sayAfter:txt}}
    case"say":return window.ParaApp&&T().R.para?{type:"para",items:[{de:P[0],vi:P[1]||""}],label:"🗣 Read aloud"}:{type:"speak",text:P[0],label:"Read aloud",sub:esc(P[1]||"")}
  }
  console.warn("Course: unknown exercise type",type);return null}
const lines=(s,k)=>s[k].map((l,i)=>({l,src:`${s.id}|${k}|${i}`}));
function fromSrc(src){const [id,k,i]=src.split("|"),s=BY[id];if(!s)return null;
  if(k==="gx"||k==="x")return exItem(s[k][+i],src);
  if(k==="iq"){const q=s.iq[+i];return q?{type:"listenq",x:igx(s,+i),q,first:false,title:"Opening",src}:null}
  if(k==="lq"){const q=s.lq[+i];return q?{type:"listenq",x:lqx(s,+i),q,first:true,title:s.lt,src}:null}
  if(k==="rq"){const q=s.rq[+i];return q?{type:"readq",x:rqx(s,+i),q,src}:null}
  if(k==="w"){const x=word(i);return x?T().typeWord(x):null}
  return null}

/* ---------- Dựng từng phần ---------- */
const vocabMix=(ws,pool)=>ws.map((x,i)=>{const t=T();const it=[()=>t.mcWord(x,pool,"de"),()=>t.listenWord(x,pool),()=>t.typeWord(x),()=>t.mcWord(x,pool,"vi")][i%4]();it.src=`_|w|${x.w.w}`;return it});
function poolW(){const p=monthWords();return p.length>8?p:p.concat((window.VOCAB_SETS||[]).slice(0,3).flatMap(s=>s.words.map(w=>({s,w}))))}
const intro=(html,btn,note)=>({type:"intro",html,btn,note});
const tableHtml=(rows,noh)=>`<div class="ctab"><table>${rows.map((r,i)=>`<tr>${r.map(c=>i===0&&rows.length>2&&!noh?`<th>${c}</th>`:`<td>${c}</td>`).join("")}</tr>`).join("")}</table></div>`;
const gramHtml=s=>s.g.map(b=>b.p?`<p>${b.p}</p>`:tableHtml(b.rows,b.noh)).join("");
const PARTS=[["c_in","🎬 Opening",3],["tu","🆕 New words",10],["ngu","🧩 Grammar",10],["c_lt","🏋️ Practice",15],["c_nd","👂 Listen – Read",9],["c_nv","🗣 Speak – Write",8]];

function buildLesson(s,st){
  const ws=sessWords(s),pool=poolW(),t=T();
  if(st==="c_in"){const items=[intro(`<div class="tintro cin"><div class="small">Week ${s.wk} · Session ${s.id.split(".")[1]} · about 55 minutes</div><h2 class="tkh">${esc(s.title)}</h2>
      <p class="cgoal">🎯 <b>By the end of this session you can:</b> ${esc(s.goal)}</p>
      <ol class="cplan">${PARTS.map(p=>`<li>${p[1]} <span class="small">${p[2]}′</span></li>`).join("")}</ol>
      ${s.i.length?`<p class="small">Start: listen to the short dialogue and guess the gist — no need to understand everything yet.</p>`:""}</div>`,s.i.length?"Listen to the opening dialogue →":"Start →")];
    s.iq.forEach((q,i)=>items.push({type:"listenq",x:igx(s,i),q,first:i===0,title:"Opening",src:`${s.id}|iq|${i}`}));return items}
  if(st==="tu"){if(!ws.length)return[];
    const items=[intro(`<div class="tintro"><div class="big">🆕</div><p>This session has <b>${ws.length} new words and phrases</b>. For each card: listen 🔊, try saying it 🎤, look at the example. Then listen and do a quick quiz.</p><div class="tchips">${ws.map(x=>`<span class="chip">${V().termHtml(x.w)}</span>`).join("")}</div></div>`,"See word cards")];
    ws.forEach((x,i)=>items.push({type:"card",w:x,idx:i+1,of:ws.length}));
    shuffle(ws).slice(0,3).forEach(x=>items.push(t.listenWord(x,pool)));
    shuffle(ws).slice(0,12).forEach((x,i)=>items.push(t.mcWord(x,pool,i%2?"vi":"de")));
    return items}
  if(st==="ngu"){const items=[];if(s.g.length)items.push(intro(`<div class="tnote">${gramHtml(s)}</div>`,s.gx.length?"Do grammar exercises":"Got it ✓",true));
    lines(s,"gx").forEach(o=>{const it=exItem(o.l,o.src);it&&items.push(it)});return items}
  if(st==="c_lt"){const items=lines(s,"x").map(o=>exItem(o.l,o.src)).filter(Boolean);
    shuffle(ws.filter(x=>x.w.t==="n"||x.w.t==="phr")).slice(0,2).forEach(x=>{const it=t.typeWord(x);it.src=`_|w|${x.w.w}`;items.push(it)});
    return items.length?[intro(`<div class="tintro"><div class="big">🏋️</div><p><b>${items.length} practice items</b>, easy first, hard last: listening, multiple choice, gap fill, sentence ordering, translation.</p></div>`,"Start"),...items]:[]}
  if(st==="c_nd"){const items=[];
    s.lq.forEach((q,i)=>items.push({type:"listenq",x:lqx(s,i),q,first:i===0,title:s.lt,src:`${s.id}|lq|${i}`}));
    (s.lds||[]).forEach((t,i)=>items.push({type:"dict",text:t,src:`${s.id}|ld|${i}`}));
    const RG=s.rg.length?s.rg:[{t:s.rt||"",d:s.r}];RG.forEach((g,gi)=>{if(!g.d.length)return;items.push({type:"read",x:{t:g.t,d:g.d}});s.rq.forEach((q,i)=>{if(((s.rqg||[])[i]??0)===gi)items.push({type:"readq",x:{t:g.t,d:g.d},q,src:`${s.id}|rq|${i}`})})});
    return items}
  if(st==="c_nv")return speakWrite(s,true);
  return[]}
function speakWrite(s,shadow){
  const items=[],L=s.t.filter(l=>l[1]);
  if(L.length&&window.ParaApp&&T().R.para){   // đầu ra: đọc từng items (chấm từng âm, tô màu từng từ) → cả đoạn → che chữ; mọi items đạt mức trong ⚙ mới qua
    items.push({type:"para",items:L.map(l=>({de:l[1],vi:l[2]||"",sp:l[0]})),saveTitle:`Session ${s.id}: ${s.title}`,
      label:s.kind==="lesson"?"🎯 Session output: read line by line, then the whole text, then hide the text and say it from memory":"🎯 Week output: read line by line, then the whole text, then try hiding the text",
      onResult:st=>{const cs=C.s[s.id]=C.s[s.id]||{},o=cs.say||{};cs.say={pass:Math.max(o.pass||0,st.pass),n:st.n,all:!!(o.all||st.allPass)};
        if(st.whole!=null)cs.flu=Math.max(cs.flu||0,st.whole);cs.t=Date.now();saveC()}});
    s.ans.forEach(a=>items.push({type:"answer",s:a}));
    s.w.forEach(w=>{const wi={type:"write",wq:w};items.push(wi);items.push({type:"para",from:wi,text:w[1],label:"🎤 Read aloud the text you just wrote",saveTitle:`Session ${s.id}: ${s.title} (bài viết)`})});
    return items}
  if(shadow&&L.length){items.push(intro(`<div class="tintro"><div class="big">🗣</div><p><b>Shadowing:</b> listen to each line and repeat it straight away, copying the intonation. Then say the whole text in one go — this is the session output.</p></div>`,"Start"));
    L.slice(0,6).forEach((l,i)=>items.push({type:"speak",text:l[1],label:`Repeat line ${i+1}/${Math.min(6,L.length)} · <b>${esc(l[0])}</b>`,sub:esc(l[2]||"")}))}
  s.ans.forEach(a=>items.push({type:"answer",s:a}));
  const rec=(r,j,mode)=>{if(!j.ok)return;const cs=C.s[s.id]=C.s[s.id]||{};cs.flu=Math.max(cs.flu||0,r.pct);if(mode==="vi")cs.star=1;saveC()};
  if(L.length>=6){const h=Math.ceil(L.length/2);
    items.push({type:"passage",lines:L.slice(0,h),label:"🧱 Chain lines (1/2): say the first half in one go"});
    items.push({type:"passage",lines:L.slice(h),label:"🧱 Chain lines (2/2): say the second half in one go"})}
  if(L.length)items.push({type:"passage",lines:L,label:s.kind==="lesson"?"🎯 Session output: say the whole text fluently":"🎯 Week output: say the whole text, try not to look at the words (🇻🇳)",final:true,onResult:rec});
  s.w.forEach(w=>{const wi={type:"write",wq:w};items.push(wi);if(window.ParaApp&&T().R.para)items.push({type:"para",from:wi,text:w[1],label:"🎤 Read aloud the text you just wrote",saveTitle:`Session ${s.id}: ${s.title} (bài viết)`})});
  return items}
/* Ôn tuần: 20 items từ cả tuần */
function buildReview(s,st){
  const ss=weekSess(s.wk),t=T(),pool=poolW();
  if(st==="c_in")return[intro(`<div class="tintro cin"><div class="small">Week ${s.wk} · Weekly review (Friday) · about 60 minutes</div><h2 class="tkh">${esc(s.title)}</h2>
    <p class="cgoal">🎯 <b>Week output:</b> ${esc(s.goal)}</p><ol class="cplan"><li>📝 Test: 20 questions (need ≥ 75%)</li><li>🗣 Say the week's output paragraph</li><li>✍️ Write a short paragraph</li></ol>
    <p class="small">Review sessions: ${ss.map(x=>esc(x.title)).join(" · ")}</p></div>`,"Start the test →")];
  if(st==="c_rt"){const own=lines(s,"x").map(o=>exItem(o.l,o.src)).filter(Boolean);
    const ex=shuffle(ss.flatMap(x=>[...lines(x,"gx"),...lines(x,"x")]).filter(o=>!/^say:/.test(o.l))).slice(0,Math.max(0,12-own.length)).map(o=>exItem(o.l,o.src)).filter(Boolean);
    const lq=shuffle(ss.flatMap(x=>x.lq.map((q,i)=>({type:"listenq",x:lqx(x,i),q,first:true,title:x.lt,src:`${x.id}|lq|${i}`})))).slice(0,2);
    const vw=shuffle(ss.flatMap(sessWords)).slice(0,20-own.length-ex.length-lq.length);
    return shuffle([...own,...ex,...lq,...vocabMix(vw,pool)])}
  if(st==="c_nv")return speakWrite(s,false);
  return[]}
/* Test tháng: 40 items (nghe 10 · đọc 10 · từ & ngữ pháp 15 · viết 5) + nói + viết đoạn */
function buildTest(s,st){
  const ex=s.kind==="exam",ss=SESS.filter(x=>x.kind==="lesson"&&(ex?x.m<=s.m:x.m===s.m)),t=T(),pool=poolW(),N=ex?{nghe:15,doc:15,c_tn:20,viet:6}:{nghe:10,doc:10,c_tn:15,viet:5};
  if(st==="c_in"&&ex)return[intro(`<div class="tintro cin"><div class="small">Week ${s.wk} · A1 mock exam · simulates Start Deutsch 1</div><h2 class="tkh">${esc(s.title)}</h2>
    <p class="cgoal">🎯 ${esc(s.goal)}</p><ol class="cplan">${stepsOf(s).filter(x=>x!=="c_in").map(x=>`<li>${T().STEP[x].i} ${T().STEP[x].t}${N[x]?`: ${N[x]} questions`:""}</li>`).join("")}</ol>
    <p class="small">Questions cover the whole month 1–${s.m}. Need ≥ 60% in each part (like the real exam).</p></div>`,"Start →")];
  if(st==="c_in")return[intro(`<div class="tintro cin"><div class="small">Week ${s.wk} · Friday · about 60 minutes</div><h2 class="tkh">${esc(s.title)}</h2>
    <p class="cgoal">🎯 ${esc(s.goal)}</p><ol class="cplan"><li>👂 Listen: 10 questions</li><li>📖 Read: 10 questions</li><li>🧩 Words & grammar: 15 questions</li><li>✍️ Write: 5 questions</li><li>🗣 Speak for 1 minute + write a 50-word paragraph</li></ol>
    <p class="small">You pass month 1 when ≥ 75% of the 40 questions are correct, the speaking part meets the standard, and the paragraph includes your name, age, home and at least 3 family members.</p></div>`,"Start →")];
  if(st==="nghe"){const lq=shuffle(ss.flatMap(x=>x.lq.map((q,i)=>({type:"listenq",x:lqx(x,i),q,first:true,title:x.lt,src:`${x.id}|lq|${i}`})))).slice(0,6);
    const lx=shuffle(ss.flatMap(x=>lines(x,"x").concat(lines(x,"gx"))).filter(o=>/^(lmc|nmc|nl|ph|calc|tmo|tmi|pr):/.test(o.l))).slice(0,N.nghe-8).map(o=>exItem(o.l,o.src));
    const dc=shuffle(ss.flatMap(x=>x.lds||[])).slice(0,2).map(t=>({type:"dict",text:t}));
    return[...lq,...shuffle([...lx,...dc])]}
  if(st==="doc")return shuffle(ss.flatMap(x=>x.rq.map((q,i)=>({type:"readq",x:rqx(x,i),q,src:`${x.id}|rq|${i}`})))).slice(0,N.doc);
  if(st==="c_tn"){const ex=shuffle(ss.flatMap(x=>lines(x,"gx")).filter(o=>/^(fmc|fill|art|mc):/.test(o.l))).slice(0,N.c_tn-7).map(o=>exItem(o.l,o.src));
    return shuffle([...ex,...shuffle(ss.flatMap(sessWords)).slice(0,7).map((x,i)=>{const it=t.mcWord(x,pool,i%2?"vi":"de");it.src=`_|w|${x.w.w}`;return it})])}
  if(st==="viet"){const ex=shuffle(ss.flatMap(x=>lines(x,"x")).filter(o=>/^(tr|ty):/.test(o.l))).slice(0,N.viet-2).map(o=>exItem(o.l,o.src));
    const tw=shuffle(ss.flatMap(sessWords).filter(x=>x.w.t==="n")).slice(0,N.viet-ex.length).map(x=>{const it=t.typeWord(x);it.src=`_|w|${x.w.w}`;return it});return[...ex,...tw]}
  if(st==="c_nv")return speakWrite(s,false);
  return[]}
const stepsOf=s=>s.kind==="review"?["c_in","c_rt","c_nv"]:s.kind==="test"?["c_in","nghe","doc","c_tn","viet","c_nv"]:s.kind==="exam"?["c_in",...(s.parts||["nghe","doc"])]:PARTS.map(p=>p[0]);
const gateOf=s=>s.kind==="lesson"?{st:[],min:0}:s.kind==="review"?{st:["c_rt"],min:75}:s.kind==="exam"?{st:(s.parts||[]).filter(x=>x!=="c_nv"),min:60}:{st:["nghe","doc","c_tn","viet"],min:75};

/* ---------- Chạy một session ---------- */
let root=null;
const keyOf=it=>{if(!it)return null;if(it.src)return it.src;
  if(it.w&&it.w.w&&typeof it.w.w==="object")return "w|"+(it.w.s&&it.w.s.id||"")+"|"+it.w.w.w;   // từ vựng: {s:bộ, w:{w:từ}}
  const q=it.q||it.sent||it.text;return typeof q==="string"&&q?"q|"+it.type+"|"+q.replace(/<[^>]+>/g,"").slice(0,120):null};
const stripH=h=>String(h??"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();
function briefOf(it){
  if(!it)return null;
  if(it.w&&it.w.w&&typeof it.w.w==="object")return{q:it.w.w.w,a:it.w.w.m||""};
  if(it.type==="listenq"||it.type==="readq")return{q:(it.type==="listenq"?"🎧 ":"📖 ")+stripH(it.q[0]),a:stripH(it.q[1])};
  if(it.type==="fill")return{q:it.sent.replace(/___/g,"____"),a:it.ans.join(" / ")};
  if(it.type==="dict")return{q:"✍️ Listen and copy the sentence",a:it.text};
  if(it.type==="mc"&&it.opts){const o=it.opts.find(x=>x.ok);return{q:stripH(it.q)+(it.say&&it.say.text?" 🔊 "+stripH(it.say.text):""),a:o?stripH(o.h):""}}
  return{q:stripH(it.q||it.sent||it.text||""),a:stripH(it.after||it.ans||"")}}
const INTRO=new Set(["intro","card","read"]);
/* Nhớ items đã làm đúng (deCourse.s[id].ok). Lần sau vào session thì bỏ các items đó, chỉ đưa items chưa đúng. */
function markOk(s,it){const k=keyOf(it);if(!k)return;const cs=C.s[s.id]=C.s[s.id]||{};cs.ok=cs.ok||{};cs.ok[k]=1;saveC()}
/* Ghi lại mọi items đã trả lời: đúng/sai, đáp án, thuộc phần nào (cs.h); câu đúng cũng vào cs.ok để không hiện lại. */
function markAns(s,it,good){const k=keyOf(it);if(!k)return;const cs=C.s[s.id]=C.s[s.id]||{};
  const b=briefOf(it)||{},st=(typeof RUN!=="undefined"&&RUN&&RUN.steps)?RUN.steps[RUN.si]:null;
  cs.h=cs.h||{};cs.h[k]={r:good?1:0,q:b.q||"",a:b.a||"",st,t:Date.now()};
  if(good){cs.ok=cs.ok||{};cs.ok[k]=1}
  C.days=C.days||{};const dk=dayKey();C.days[dk]=(C.days[dk]||0)+1;
  saveC()}
const PART_ORDER=[["c_in","🎬 Opening"],["tu","🆕 New words"],["ngu","🧩 Grammar"],["c_lt","🏋️ Practice"],["c_nd","👂 Listen – Read"],["c_nv","🗣️ Speak – Write"]];
/* Toàn bộ items hỏi của một phần (không phụ thuộc lần ngẫu nhiên) */
function poolOf(s,st){
  const out=[];const push=it=>{if(!it)return;const k=keyOf(it);if(k)out.push({key:k,b:briefOf(it)})};
  if(st==="c_in")(s.iq||[]).forEach((q,i)=>push({type:"listenq",x:igx(s,i),q,src:`${s.id}|iq|${i}`}));
  else if(st==="tu")sessWords(s).forEach(x=>push({type:"mcWord",w:x}));
  else if(st==="ngu")lines(s,"gx").forEach(o=>push(exItem(o.l,o.src)));
  else if(st==="c_lt")lines(s,"x").forEach(o=>push(exItem(o.l,o.src)));
  else if(st==="c_nd"){(s.lds||[]).forEach((t,i)=>push({type:"dict",text:t,src:`${s.id}|ld|${i}`}));s.lq.forEach((q,i)=>push({type:"listenq",x:lqx(s,i),q,src:`${s.id}|lq|${i}`}));s.rq.forEach((q,i)=>push({type:"readq",x:rqx(s,i),q,src:`${s.id}|rq|${i}`}))}
  return out}
/* Thống kê từng items của một phần: chưa làm / đúng / sai */
function partStats(s,st){
  const cs=C.s[s.id]||{},h=cs.h||{},ok=cs.ok||{},rows=[],seen=new Set();
  const row=(k,b)=>({key:k,q:(b&&b.q)||"",a:(b&&b.a)||"",status:h[k]?(h[k].r?"ok":"bad"):(ok[k]?"ok":"new")});
  poolOf(s,st).forEach(e=>{if(seen.has(e.key))return;seen.add(e.key);rows.push(row(e.key,e.b))});
  Object.keys(h).forEach(k=>{if(seen.has(k)||h[k].st!==st)return;seen.add(k);rows.push(row(k,h[k]))});
  return rows}
function openPartModal(s,st){
  const part=PART_ORDER.find(p=>p[0]===st)||[st,st];const rows=partStats(s,st);
  const g={bad:[],new:[],ok:[]};rows.forEach(r=>g[r.status].push(r));
  const sec=(t,arr,cls)=>arr.length?`<h4 class="pm-h ${cls}">${t} (${arr.length})</h4>${arr.map(r=>`<div class="pm-row ${cls}"><div class="pm-q">${esc(r.q)}</div><div class="pm-a">Answer: <b>${esc(r.a)}</b></div></div>`).join("")}`:"";
  if(!document.getElementById("pmcss")){const st2=document.createElement("style");st2.id="pmcss";st2.textContent=`
    .pm-wrap{position:fixed;inset:0;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;z-index:9999;padding:16px}
    .pm-box{background:var(--card,#fff);color:var(--ink,#111);border-radius:16px;max-width:520px;width:100%;max-height:85vh;overflow:auto;padding:16px}
    .pm-top{display:flex;justify-content:space-between;align-items:center;gap:8px}
    .pm-h{margin:12px 0 6px}.pm-h.bad{color:#c0392b}.pm-h.new{color:#7f8c8d}.pm-h.ok{color:#2e7d32}
    .pm-row{border-left:4px solid #ccc;padding:6px 10px;margin:0 0 6px}
    .pm-row.bad{border-color:#c0392b}.pm-row.new{border-color:#95a5a6}.pm-row.ok{border-color:#2e7d32}
    .pm-q{font-weight:600}.pm-a{font-size:14px;opacity:.85}`;document.head.appendChild(st2)}
  let m=document.getElementById("pmod");if(!m){m=document.createElement("div");m.id="pmod";m.className="pm-wrap";document.body.appendChild(m)}
  m.innerHTML=`<div class="pm-box" role="dialog"><div class="pm-top"><b>${part[1]}</b><button class="ibtn mini" data-x="close">✕</button></div>
    <p class="small">Total ${rows.length} questions · ✅ correct ${g.ok.length} · ❌ wrong ${g.bad.length} · ⬜ not done ${g.new.length}</p>
    ${sec("❌ Wrong",g.bad,"bad")}${sec("⬜ Not done",g.new,"new")}${sec("✅ Correct",g.ok,"ok")}
    ${rows.length?"":`<p class="small center">This part has no questions to show yet.</p>`}
    <div class="row">${st==="ngu"&&s.g.length?`<button class="ibtn" data-x="theory">📖 View notes</button>`:""}<button class="prim" data-x="go">▶ Do this part</button></div></div>`;
  m.onclick=e=>{if(e.target===m||e.target.closest('[data-x="close"]')){m.remove();return}
    if(e.target.closest('[data-x="theory"]')){m.querySelector(".pm-box").innerHTML=`<div class="pm-top"><b>📖 Notes · ${esc(s.title)}</b><button class="ibtn mini" data-x="close">✕</button></div><div class="tnote">${gramHtml(s)}</div><div class="row"><button class="ibtn" data-x="back">‹ Question list</button><button class="prim" data-x="go">▶ Do this part</button></div>`;return}
    if(e.target.closest('[data-x="back"]')){openPartModal(s,st);return}
    if(e.target.closest('[data-x="go"]')){m.remove();startSess(s,[st])}};
}
function freshItems(s,items){const ok=(C.s[s.id]&&C.s[s.id].ok)||{};if(!Object.keys(ok).length)return items;
  const done=it=>!INTRO.has(it.type)&&!!(keyOf(it)&&ok[keyOf(it)]);
  const noIntro=items.filter(it=>it.type!=="intro");   // đã học rồi thì bỏ màn giới thiệu
  if(!noIntro.some(it=>!INTRO.has(it.type)&&!done(it)))return noIntro;   // đã đúng hết → làm lại đủ
  return noIntro.filter(it=>INTRO.has(it.type)||!done(it))}
function startSess(s,steps,extra={}){
  const meta={title:extra.title||`${s.kind==="lesson"?"Session "+s.id:s.title}`,steps:steps||stepsOf(s),sess:s,
    build:st=>extra.items&&st===extra.only?extra.items:freshItems(s,(s.kind==="review"?buildReview:s.kind==="test"||s.kind==="exam"?buildTest:buildLesson)(s,st)),
    onStep:(st,p)=>{const cs=C.s[s.id]=C.s[s.id]||{};cs.p=cs.p||{};cs.p[st]=Math.max(cs.p[st]??-1,p??100);cs.t=Date.now();C.last=s.id;saveC()},
    onAnswer:(it,good)=>markAns(s,it,good),onFinish:run=>finishSess(s,run,extra),onExit:()=>sessPage(s.id)};
  T().start(meta)}
/* Session học chỉ được tính qua khi đã làm đúng hết các items của 5 phần (phần Nói–Viết chấm riêng bằng sayDone). */
function partDone(s,st){const rows=partStats(s,st);return rows.every(r=>r.status==="ok")}
function lessonPartsDone(s){return PART_ORDER.every(([st])=>st==="c_nv"||partDone(s,st))}
/* Ôn nhớ có khoảng cách: sau khi qua buổi, ôn lại sau 1, 2 rồi 4 ngày (tức 1, 3, 7 ngày kể từ lần đầu). */
const REV_GAP=[1,2,4];
function revDue(){const R=C.rev||{};return SESS.filter(s=>{const r=R[s.id];return r&&r.n<REV_GAP.length&&Date.now()>=r.at+REV_GAP[r.n]*864e5})}
function finishSess(s,run,extra){
  const cs=C.s[s.id]=C.s[s.id]||{},gate=gateOf(s);
  // Sổ lỗi sai: thêm items sai, gỡ items đã làm đúng lại
  const book=new Set(C.wrong||[]);
  run.wrong.forEach(it=>{if(typeof it.src==="string"&&!it.src.startsWith("_|"))book.add(it.src)});
  C.wrong=[...book].slice(-60);
  let r=0,n=0;gate.st.forEach(st=>{const x=run.res[st];if(x){r+=x.r;n+=x.n}});
  const p=n?Math.round(100*r/n):null,gated=gate.st.some(st=>run.res[st]);
  if(gated&&p!=null)cs.best=Math.max(cs.best??-1,p);
  const testOk=!gate.st.length||(cs.best??-1)>=gate.min,sayOk=sayDone(s);
  const partsOk=s.kind!=="lesson"||lessonPartsDone(s);const newly=testOk&&sayOk&&partsOk&&!cs.done;if(newly)cs.done=Date.now();
  C.rev=C.rev||{};
  if(extra&&extra.review&&C.rev[s.id]){C.rev[s.id].n++;C.rev[s.id].at=Date.now()}
  else if(isDone(s)&&!C.rev[s.id])C.rev[s.id]={at:Date.now(),n:0};
  saveC();
  const nx=SESS[SESS.indexOf(s)+1],pass=isDone(s);
  const rows=run.steps.map(st=>{const x=run.res[st];const q=x&&x.n?Math.round(100*x.r/x.n):null;const S=T().STEP[st]||{i:"",t:st};
    return `<div class="tsum"><span>${S.i} ${S.t}</span><span class="tmeter"><i style="width:${q??100}%;background:${q==null?"var(--line)":q>=80?"var(--green)":q>=60?"var(--orange)":"var(--red)"}"></i></span><b>${q==null?"–":q+"%"}</b></div>`}).join("");
  const wrongN=run.wrong.filter(it=>it.src).length;
  root.innerHTML=`<div class="vtop"><button class="ibtn" data-c="sess" data-id="${s.id}" aria-label="Back">‹</button><div class="vtitle">Summary of ${esc(s.kind==="lesson"?"session "+s.id:s.title)}</div><span></span></div>
    <div class="card center"><div class="big">${!gated?"✅":pass?"🎉":"💪"}</div><div class="score">${gated&&p!=null?p+"%":"Xong"}</div><p><b>${esc(s.title)}</b></p>
      ${pass?`<p class="cpass">✅ Session passed.${s.kind==="test"?" Congratulations on completing month ${s.m}! 🇩🇪":""}</p>`:`<p class="cfail">Session not passed yet — ${noSay()||!s.t.length?"you need to meet the conditions below":"you need to meet both conditions below"}.</p>`}
      ${condHtml(s)}
      ${cs.flu?`<p class="small">🎯 Whole-text speaking: best ${cs.flu}%${cs.star?" · ⭐ memorised":""}</p>`:""}</div>
    <div class="card">${rows}</div>
    ${wrongN?`<div class="card"><p>📒 <b>${wrongN} wrong answers</b> went into the Mistake notebook — they will come back in the review part of the next session.</p><div class="row"><button class="ibtn" data-c="redo">🔁 Redo ${wrongN} wrong answers now</button></div></div>`:""}
    <div class="row">${pass&&nx?`<button class="prim" data-c="sess" data-id="${nx.id}">Next: ${esc(nx.kind==="lesson"?"Session "+nx.id:nx.title)} →</button>`:""}
      ${!testOk?`<button class="prim" data-c="retest" data-id="${s.id}">Redo the test</button>`:""}${testOk&&!sayOk?`<button class="prim" data-c="resay" data-id="${s.id}">🗣 Keep practising speaking</button>`:""}<button class="ibtn" data-c="home">Course</button></div>`;
  if(newly&&window.SFX)setTimeout(()=>SFX.win(),300);
  finishSess.last={s,wrong:run.wrong.filter(it=>it.src).map(it=>it.src)}}
const noSay=()=>!!(T()&&T().noSpeak&&T().noSpeak());
const sayDone=s=>!s.t.length||noSay()||!!(C.s[s.id]&&C.s[s.id].say&&C.s[s.id].say.all);
function condHtml(s){const c=C.s[s.id]||{},g=gateOf(s),sy=c.say,tOk=!g.st.length||(c.best??-1)>=g.min,sOk=sayDone(s);const pOk=s.kind==='lesson'&&lessonPartsDone(s);
  return `<div class="ccond">${s.kind==="lesson"?`<div class="${pOk?"ok":""}">${pOk?"✅":"⬜"} Answer every question correctly in the 5 parts: Opening, New words, Grammar, Practice, Listen–Read</div>`:""}${g.st.length?`<div class="${tOk?"ok":""}">${tOk?"✅":"⬜"} ${s.kind==="lesson"?"Final check":s.kind==="review"?"Weekly test":s.kind==="exam"?"Exam parts":"40-question test"} ≥ ${g.min}%${c.best!=null&&c.best>=0?` · best ${c.best}%`:" · not started"}</div>`:""}
    ${s.t.length&&noSay()?`<div class="small">🔇 In no-speaking mode — speaking is skipped, only the other parts count.</div>`:s.t.length?`<div class="${sOk?"ok":""}">${sOk?"✅":"⬜"} Speak the output paragraph: every line ≥ ${window.ParaApp?ParaApp.pass():75}%${sy?` · passed ${sy.pass}/${sy.n} lines`:" · not started"}</div>`:""}</div>`}
/* ---------- Trang lộ trình & trang session ---------- */
const isDone=s=>{const c=C.s[s.id];return !!(c&&c.done)&&(s.kind!=="lesson"||lessonPartsDone(s))};
const stOf=s=>{const c=C.s[s.id];return isDone(s)?"done":c&&c.t?"part":""};
const curSess=()=>SESS.find(s=>!isDone(s))||SESS[SESS.length-1];
const label=s=>s.kind==="lesson"?(/\.0$/.test(s.id)?s.title:`B${s.id.split(".")[1]} · ${s.title}`):s.title;
/* Ngày học: mỗi ngày đếm số items đã làm (dùng cho chuỗi ngày, lịch tuần, vòng tiến độ) */
const dayKey=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const GOAL_DAY=30;
function streakN(){const d=C.days||{};const k=new Date();if(!d[dayKey(k)])k.setDate(k.getDate()-1);let n=0;while(d[dayKey(k)]){n++;k.setDate(k.getDate()-1)}return n}
function weekStrip(){const t=new Date(),dow=(t.getDay()+6)%7,d=C.days||{};return ["T2","T3","T4","T5","T6","T7","CN"].map((l,i)=>{const x=new Date(t);x.setDate(t.getDate()-dow+i);const k=dayKey(x);return{l,on:!!d[k],today:k===dayKey(t)}})}
function home(){
  const done=SESS.filter(s=>stOf(s)==="done").length,cur=curSess(),wrongN=(C.wrong||[]).length;
  const kitsOn=window.appCfg&&appCfg().kits==="on";
  const streak=streakN(),strip=weekStrip(),todayN=(C.days||{})[dayKey()]||0,pct=Math.min(1,todayN/GOAL_DAY);
  const off=(289.03*(1-pct)).toFixed(1);
  const now=new Date();
  const hello=now.getHours()<11?"Good morning":now.getHours()<18?"Good afternoon":"Good evening";
  const dateTxt=now.toLocaleDateString("vi-VN",{weekday:"long",day:"numeric",month:"long"});
  const pctAll=Math.round(100*done/SESS.length);
  const due=revDue();
  const plan=[
    `<li class="pi"><span class="pico">🎓</span><div><b>${esc(label(cur))}</b><small>Current session · about 55 minutes</small></div><button class="prim sm" data-c="sess" data-id="${cur.id}">${C.s[cur.id]?"Next":"Start"}</button></li>`,
    due.length?`<li class="pi"><span class="pico">🔁</span><div><b>Review · ${due.length} sessions due</b><small>Review after 1, 3 and 7 days to remember longer</small></div><button class="prim sm" data-c="rev" data-id="${due[0].id}">Review</button></li>`:"",
    wrongN?`<li class="pi"><span class="pico">📒</span><div><b>Mistake notebook · ${wrongN} items</b><small>Redo them to remember</small></div><button class="ibtn sm" data-c="book">Open</button></li>`:"",
    `<li class="pi"><span class="pico">🗂</span><div><b>Review vocabulary</b><small>about 5 minutes</small></div><button class="ibtn sm" data-nav="vocab">Open</button></li>`
  ].join("");
  const mods=[
    {c:"m1",i:"🎓",t:"Course",s:`${done}/${SESS.length} sessions`,nav:"tutor"},
    {c:"m2",i:"🗂",t:"Vocabulary",s:"Review and add words",nav:"vocab"},
    {c:"m3",i:"🔍",t:"Dictionary",s:"Meaning, IPA, examples",nav:"dict"},
    {c:"m4",i:"🎤",t:"Pronounce",s:"Read and get scored",nav:"word"},
    {c:"m5",i:"ˈA",t:"Stress",s:"Listen and choose",nav:"stress"},
    {c:"m6",i:"ø",t:"IPA",s:"Phonetic chart",nav:"ipa"}];
  const modHtml=mods.map((m,k)=>`<button class="mcard ${m.c}" style="--i:${k+6}" data-nav="${m.nav}"><span class="mico">${m.i}</span><b>${m.t}</b><small>${m.s}</small></button>`).join("");
  const monthRows=MONTHS.map(M=>{const ms=M.ws.flatMap(w=>w.ss),nd=ms.filter(s=>stOf(s)==="done").length,p=ms.length?Math.round(100*nd/ms.length):0;
    return `<div class="mrow"><div><b>Month ${M.n}</b><small>${esc(M.t)}</small></div><div class="mbar"><i style="width:${p}%"></i></div><span class="small">${nd}/${ms.length}</span></div>`}).join("");
  const sessBtn=s=>{const st=stOf(s);return `<button class="tkit${st==="done"?" done":st==="part"?" part":""}${s===cur?" cur":""}${s.kind!=="lesson"?" rv":""}" data-c="sess" data-id="${s.id}"><span class="tkn">${s.kind==="lesson"?s.id:s.kind==="test"||s.kind==="exam"?"📝":"🔁"}</span><span class="tkt">${esc(s.title)}</span><span class="small">${st==="done"?"✓ "+((C.s[s.id]||{}).best!=null?C.s[s.id].best+"%":"passed"):st==="part"?"in progress":s.kind==="lesson"?sessWords(s).length+" words":"review and test"}</span></button>`};
  const monthsAcc=MONTHS.map(M=>{const ms=M.ws.flatMap(w=>w.ss),nd=ms.filter(s=>stOf(s)==="done").length,nw=new Set(ms.flatMap(sessWords).map(x=>x.w.w)).size;
    return `<details class="cmonth"${M.n===cur.m?" open":""}><summary><b>Month ${M.n} · ${esc(M.t)}</b><span class="small">${nd}/${ms.length} session · ${nw} words</span></summary>
      <p class="small">${esc(M.sum)}</p>
      ${M.ws.map(w=>{const nd=w.ss.filter(s=>stOf(s)==="done").length;return `<div class="cweek"><div class="wk-h"><b>Week ${w.n} · ${esc(w.t)}</b><span class="small">${nd}/${w.ss.length}</span></div><div class="tkits">${w.ss.map(sessBtn).join("")}</div></div>`}).join("")}</details>`}).join("");
  root.innerHTML=`<div class="dash">
    <header class="dhead rise" style="--i:0">
      <div>${kitsOn?`<button class="ibtn sm" data-t="home" aria-label="Back">‹ Back</button>`:""}<p class="dmeta">${esc(dateTxt)}</p><h1>${hello}, let's keep going</h1></div>
      <div class="streak" title="Daily study streak"><span class="flame">🔥</span><b>${streak}</b><small>day streak</small></div>
    </header>
    <div class="weekrow rise" style="--i:1">${strip.map(x=>`<div class="wd${x.on?" on":""}${x.today?" today":""}"><span>${x.l}</span><i>${x.on?"✓":""}</i></div>`).join("")}</div>
    <div class="dgrid">
      <section class="card plan rise" style="--i:2">
        <div class="ringbox"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="rbg" cx="60" cy="60" r="46"/><circle class="rfg" cx="60" cy="60" r="46" style="--off:${off};${todayN?"":"opacity:0"}"/></svg><div class="rtxt"><b>${todayN}</b><small>/${GOAL_DAY} items</small></div></div>
        <div class="ptxt"><h2>Today's plan</h2><ul class="plist">${plan}</ul></div>
      </section>
      <section class="card prog rise" style="--i:3">
        <h2>Course</h2>
        <div class="pnum"><b>${pctAll}%</b><small>passed ${done}/${SESS.length} sessions</small></div>
        <div class="pbar big"><i style="width:${pctAll}%"></i></div>
        ${monthRows}
        <button class="ibtn sm" data-nav="tutor">See all sessions ↓</button>
      </section>
    </div>
    <h3 class="sechd rise" style="--i:5">Quick start</h3>
    <div class="mgrid">${modHtml}</div>
    <h3 class="sechd rise" style="--i:5">All sessions</h3>
    ${monthsAcc}
  </div>`;
  root.querySelectorAll("[data-nav]").forEach(b=>b.onclick=()=>{
    const v=b.dataset.nav;
    if(v==="tutor"){root.querySelector(".cmonth")?.scrollIntoView({behavior:"smooth",block:"start"});return}
    setView(v)});
  window.scrollTo({top:0})}
function sessPage(id){
  const s=BY[id];if(!s)return home();const c=C.s[s.id]||{},ws=sessWords(s),steps=stepsOf(s),i=SESS.indexOf(s);
  const prevOk=i===0||stOf(SESS[i-1])==="done";
  root.innerHTML=`<div class="vtop"><button class="ibtn" data-c="home" aria-label="Back">‹</button><div class="vtitle">Week ${s.wk} · ${s.kind==="lesson"?"Session "+s.id:s.kind==="test"?"Month test":s.kind==="exam"?"A1 mock exam":"Weekly review"}</div><span></span></div>
    <div class="card"><h2 class="tkh">${esc(s.title)}</h2><p class="cgoal">🎯 <b>${s.kind==="lesson"?"By the end you can":"Output"}:</b> ${esc(s.goal)}</p>
      ${ws.length?`<div class="tchips">${ws.map(x=>`<button class="chip" data-lk2="${esc(x.w.w)}">${V().termHtml(x.w)}</button>`).join("")}</div>`:""}
      ${!prevOk?`<p class="small">ℹ️ The previous session is not passed yet — it is best to go in order, but you can still start this one.</p>`:""}
      ${isDone(s)?`<p class="cpass">✅ Session passed</p>`:""}${condHtml(s)}
      <div class="row"><button class="prim big2" data-c="start" data-id="${s.id}">${isDone(s)?"Redo the whole session":Object.keys(c.ok||{}).length?"Continue":c.t?"Start over":"Start"} →</button>${Object.keys(c.ok||{}).length||c.done?`<button class="ibtn" data-c="restart" data-id="${s.id}">↺ Start over</button>`:""}</div></div>
    <div class="card"><div class="sgh" style="margin-top:0"><b>Parts</b><span class="small">tap to practise each part on its own</span></div>
      ${steps.map(st=>{const S=T().STEP[st],b=(c.p||{})[st],rs=partStats(s,st),dn=rs.filter(r=>r.status!=="new").length,rt=rs.filter(r=>r.status==="ok").length,wr=rs.filter(r=>r.status==="bad").length;return `<button class="tstrow" data-c="pmod" data-id="${s.id}" data-s="${st}"><span>${S.i} ${S.t}</span><span class="small">${rs.length?`${dn}/${rs.length} items · ✅${rt} ❌${wr}`:"no separate questions"}${b!=null&&b>=0?" · best "+b+"%":""}</span></button>`}).join("")}</div>
    ${s.t.length&&window.ParaApp?`<div class="card"><div class="sgh" style="margin-top:0"><b>📝 Practise the output paragraph on its own</b><span class="small">${s.t.length} lines</span></div><p class="small">Open this session's speaking paragraph in Paragraph practice: read line by line, the app colours each word; read the whole text or hide it to say it from memory.</p><div class="row"><button class="ibtn" data-c="para" data-id="${s.id}">📝 Open in Paragraph practice</button></div></div>`:""}
    <div class="row"><button class="ibtn" data-c="sess" data-id="${(SESS[i-1]||s).id}" ${i===0?"disabled":""}>‹ Previous session</button><button class="ibtn" data-c="sess" data-id="${(SESS[i+1]||s).id}" ${i===SESS.length-1?"disabled":""}>Next session ›</button></div>`;
  window.scrollTo({top:0})}
function bookRun(){const src=shuffle(C.wrong||[]).slice(0,15),items=src.map(x=>{const it=fromSrc(x);if(it)it.src=x;return it}).filter(Boolean);
  if(!items.length)return home();
  T().start({title:"📒 Mistake notebook",steps:["c_kt"],build:()=>items,onStep:()=>{},onExit:home,
    onFinish:run=>{const bad=new Set(run.wrong.map(it=>it.src));C.wrong=(C.wrong||[]).filter(x=>!src.includes(x)||bad.has(x));saveC();
      const r=run.res.c_kt||{r:0,n:0};root.innerHTML=`<div class="card center"><div class="big">📒</div><p>Mistake notebook: correct <b>${r.r}/${r.n}</b>. Removed ${r.r} correct answers from the notebook.</p><p class="small">${C.wrong.length} items left in the notebook.</p><div class="row"><button class="prim" data-c="home">Course</button></div></div>`}})}
function redoWrong(){const L=finishSess.last;if(!L||!L.wrong.length)return home();const s=L.s;
  const items=L.wrong.map(x=>{const it=fromSrc(x);if(it)it.src=x;return it}).filter(Boolean);
  T().start({title:"🔁 Redo wrong answers",steps:["c_kt"],build:()=>items,onStep:()=>{},onExit:()=>sessPage(s.id),
    onFinish:run=>{const bad=new Set(run.wrong.map(it=>it.src));C.wrong=(C.wrong||[]).filter(x=>!L.wrong.includes(x)||bad.has(x));saveC();
      const r=run.res.c_kt||{r:0,n:0};root.innerHTML=`<div class="card center"><div class="big">🔁</div><p>Redo: correct <b>${r.r}/${r.n}</b>.</p><div class="row"><button class="prim" data-c="retest" data-id="${s.id}">Redo the test</button><button class="ibtn" data-c="sess" data-id="${s.id}">Back to the session</button></div></div>`}})}

function onClick(e){const b=e.target.closest("[data-c]");if(!b||!root||!root.contains(b))return;
  const a=b.dataset.c,s=BY[b.dataset.id];
  if(a==="home")return home();
  if(a==="sess")return sessPage(b.dataset.id);
  if(a==="start"&&s)return startSess(s);
  if(a==="restart"&&s){const cs=C.s[s.id];if(cs){cs.ok={};saveC()}return startSess(s)}
  if(a==="only"&&s)return startSess(s,[b.dataset.s]);
  if(a==="pmod"&&s)return openPartModal(s,b.dataset.s);
  if(a==="retest"&&s){const g=gateOf(s);return startSess(s,g.st)}
  if(a==="resay"&&s)return startSess(s,["c_nv"]);
  if(a==="rev"&&s)return startSess(s,["tu","c_nd"],{review:true,title:"🔁 Review · "+label(s)});
  if(a==="redo")return redoWrong();
  if(a==="book")return bookRun();
  if(a==="para"&&s&&window.ParaApp)return ParaApp.openText(s.t.map(l=>l[1]).join("\n"),`Session ${s.id}: ${s.title}`)}

window.CourseApp={
  open(r,id){if(root!==r){root=r;r.addEventListener("click",onClick)}id&&BY[id]?sessPage(id):home()},
  card(){const done=SESS.filter(s=>stOf(s)==="done").length,cur=curSess();
    return `<div class="card tcourse"><div class="sgh" style="margin-top:0"><b>🎓 Course 0 → A2 · Month ${cur.m}</b><span class="small">${done}/${SESS.length} sessions</span></div>
      <p class="small">Each session takes about 55 minutes: opening, new words, grammar, practice, listen–read, speak–write.</p>
      <span class="pbar"><i style="width:${Math.round(100*done/SESS.length)}%"></i></span>
      <div class="row"><button class="prim" data-t="course" data-id="${cur.id}">${done?"Continue":"Start"}: ${esc(cur.kind==="lesson"?"Session "+cur.id:cur.title)} →</button><button class="ibtn" data-t="course">View course</button></div></div>`},
  MONTHS,WEEKS,SESS,BY,word,sessWords,exItem,stepsOf,build:(id,st)=>{const s=BY[id];return(s.kind==="review"?buildReview:s.kind==="test"||s.kind==="exam"?buildTest:buildLesson)(s,st)},
  reload(){C=Object.assign({v:1,s:{},wrong:[]},store.get("deCourse",{}))},get:()=>C};
})();
