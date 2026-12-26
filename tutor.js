/* ============ Gia sư · LỘ TRÌNH UDEMY: kit theo 7 unit recap A1 ============
   Mỗi kit: Review → New words → Grammar → Nghe → Nói → Đọc → Viết → Tổng kết.
   Dữ liệu bài: tutor-data.js (sinh từ tools/tutor/*.txt). Tiến độ: localStorage "deTutorU" (synced via sync.js). */
(function(){
const T=window.TUTOR,root=document.getElementById("vTutor");
if(!T||!root)return;
const V=window.VocabAPI,DC=window.DictCore;
const {esc,shuffle,fold}=V;
const speak=(t,s)=>window.appSpeak&&window.appSpeak(t,s);
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let S=Object.assign({v:1,cur:1,kits:{},days:{}},store.get("deTutorU",{}));
const saveS=()=>store.set("deTutorU",S);
/* Reset một lần khi chuyển sang LỘ TRÌNH UDEMY: xoá tiến độ lộ trình cũ, bắt đầu lại từ kit 1. */
if(!store.get("deTutorUdemy",false)){S={v:1,cur:1,kits:{},days:{}};saveS();store.set("deTutorUdemy",true)}
const pick=a=>a[Math.floor(Math.random()*a.length)];
const day=(d=new Date())=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const pct=(r,n)=>n?Math.round(100*r/n):null;

/* ---------- Dữ liệu ---------- */
const KITS=T.kits,STAGES=T.stages;
const WM=new Map();for(const s of window.VOCAB_SETS)for(const w of s.words)WM.set(s.id+"|"+w.w,{s,w});
const kitW=k=>(k.w||[]).map(x=>WM.get(x)).filter(Boolean);
const stageKits=s=>KITS.filter(k=>k.s===s&&!k.rv);
const stageW=s=>stageKits(s).flatMap(kitW);
const allW=()=>KITS.filter(k=>!k.rv).flatMap(kitW);
const priorW=n=>KITS.filter(k=>k.n<n&&!k.rv).flatMap(kitW);
const kitOfKey=new Map();KITS.forEach(k=>(k.w||[]).forEach(x=>kitOfKey.set(x,k.n)));
function poolFor(k){let p=k.rv===2?allW():stageW(k.s);if(p.length<12)p=p.concat(stageW(k.s+1),stageW(Math.max(1,k.s-1)));return p}
const isText=sp=>!sp||/^(E-Mail|SMS|Anzeige|Prospekt|Aushang|Schild|Einladung|Postkarte|Speisekarte|Formular)$/.test(sp);
const SPK_VI={"Frau Schmidt":"teacher","Herr Weber":"landlady",Kellner:"waiter",Kellnerin:"waiter",Sekretärin:"secretary",Verkäufer:"shop assistant",Verkäuferin:"shop assistant",Kassiererin:"cashier",
  Beamter:"employee",Beamtin:"employee",Mitarbeiterin:"employee",Sprechstundenhilfe:"receptionist",Ärztin:"doctor",Rezeption:"receptionist",Ansage:"announcement",Anzeige:"advert",Prospekt:"leaflet",
  Aushang:"announcement",Schild:"sign",Einladung:"invitation",Postkarte:"postcard",SMS:"text message","E-Mail":"email",Speisekarte:"menu",Tourist:"tourist",Touristin:"tourist",
  Frau:"a woman",Mann:"a man",Rotkäppchen:"little girl",Wolf:"wolf",Telefon:"telephone",Mia:"colleague",Formular:"form"};
const STEP={dict:{i:"✏️",t:"Dictation"},wrong:{i:"🔁",t:"Review mistakes"},c_in:{i:"🎬",t:"Opening"},c_kt:{i:"📒",t:"Mistake notebook"},c_lt:{i:"🏋️",t:"Practice"},c_nd:{i:"👂",t:"Listen – Read"},c_nv:{i:"🗣",t:"Speak – Write"},c_ck:{i:"✅",t:"Final check"},c_rt:{i:"📝",t:"Weekly test"},c_tn:{i:"🧩",t:"Words & grammar"},on:{i:"🔁",t:"Review"},tu:{i:"🆕",t:"New words"},ngu:{i:"🧩",t:"Grammar"},nghe:{i:"👂",t:"Listen"},noi:{i:"🗣",t:"Speak"},doc:{i:"📖",t:"Read"},viet:{i:"✍️",t:"Write"}};
const SKILL=[["nghe","👂 Listen"],["dict","✏️ Dictation"],["tu","🆕 Vocabulary"],["ngu","🧩 Grammar"]];
const stepsOf=k=>k.rv===2?["nghe","dict"]:k.rv===1?["tu","ngu","nghe","dict"]:["on","tu","ngu","nghe","dict"];
// One-time: mark kits 1–6 as completed (all steps done), and move the current kit to 7.
if(!store.get("deTutorMark1to6",false)){
  KITS.slice(0,6).forEach(k=>{const ks=S.kits[k.n]=S.kits[k.n]||{steps:{},best:{}};stepsOf(k).forEach(st=>{if(ks.steps[st]==null)ks.steps[st]=100;ks.best[st]=Math.max(ks.best[st]??-1,ks.steps[st])});ks.done=ks.done||Date.now()});
  S.cur=Math.max(S.cur||1,7);saveS();store.set("deTutorMark1to6",true)}

/* ---------- Giọng đọc hội thoại (nam / nữ) ---------- */
const GENDER={Felix:"m",Tom:"m",Lukas:"m","Herr Weber":"m",Kellner:"m",Mann:"m",Verkäufer:"m",Beamter:"m",Wolf:"m",Tourist:"m",
  Anna:"f",Lena:"f",Sara:"f",Mia:"f","Frau Schmidt":"f",Frau:"f",Rotkäppchen:"f",Rezeption:"f",Ansage:"f"};
const genderOf=sp=>GENDER[sp]||(/^Frau\b/.test(sp)?"f":/^Herr\b/.test(sp)?"m":/in$/.test(sp)?"f":"");
let VOICES=[];const loadV=()=>{try{VOICES=speechSynthesis.getVoices().filter(v=>/^de/i.test(v.lang))}catch(e){}};
if("speechSynthesis" in window){loadV();try{speechSynthesis.addEventListener("voiceschanged",loadV)}catch(e){}}
const FEM=/anna|helena|katja|petra|marlene|vicki|hedda|elke|sabine|leonie|amala|seraphina|katharina|female|google deutsch/i;
const MAL=/stefan|markus|conrad|hans|yannick|klaus|günter|martin|florian|killian|male/i;
const rate=()=>+(store.get("deCfg",{}).rate)||0.85;
const speakable=s=>String(s).replace(/[„“”"]/g,"").replace(/…/g,", ").replace(/ – /g,", ").replace(/·/g,". ").replace(/\s+/g," ").trim();
let playTok=0;
/* Giọng Azure cho từng nhân vật (nữ / nam khác nhau) */
const AZV={Anna:"de-DE-KatjaNeural",Lena:"de-DE-AmalaNeural",Sara:"de-DE-LouisaNeural","Frau Schmidt":"de-DE-TanjaNeural",Mia:"de-DE-MajaNeural",
  Felix:"de-DE-ConradNeural",Tom:"de-DE-KillianNeural",Lukas:"de-DE-KasperNeural","Herr Weber":"de-DE-KlausNeural"};
const azVoiceOf=sp=>AZV[sp]||(genderOf(sp)==="m"?"de-DE-ConradNeural":genderOf(sp)==="f"?"de-DE-KatjaNeural":(store.get("deCfg",{}).voice||"de-DE-KatjaNeural"));
async function playLinesAz(lines,slow,onLine,tok){
  const rel=rate()*(slow?0.72:1),az=window.azTok();
  const urls=lines.map(([sp,de])=>azAudioUrl(speakable(de),azVoiceOf(sp),rel));   // tải trước cả đoạn hội thoại
  urls.forEach(u=>u.catch(()=>{}));
  for(let i=0;i<lines.length;i++){if(tok!==playTok||az!==window.azTok())return;
    await urls[i];if(tok!==playTok||az!==window.azTok())return;onLine&&onLine(i);
    await azPlay(speakable(lines[i][1]),azVoiceOf(lines[i][0]),rel,az)}
  if(tok===playTok&&onLine)onLine(-1)}
function playLines(lines,slow,onLine){
  window.stopAzAudio&&stopAzAudio();
  if(window.useAzTts&&useAzTts()){const tok=++playTok;try{speechSynthesis.cancel()}catch(e){}
    playLinesAz(lines,slow,onLine,tok).catch(e=>{console.warn("Azure TTS error, using the browser voice:",e);if(tok===playTok)playLinesBrowser(lines,slow,onLine)});return}
  playLinesBrowser(lines,slow,onLine)}
function playLinesBrowser(lines,slow,onLine){
  if(!("speechSynthesis" in window))return;
  try{speechSynthesis.cancel()}catch(e){}
  const tok=++playTok,fv=VOICES.find(v=>FEM.test(v.name)),mv=VOICES.find(v=>MAL.test(v.name)),def=fv||VOICES[0]||null;
  lines.forEach(([sp,de],i)=>{
    const g=genderOf(sp),u=new SpeechSynthesisUtterance(speakable(de));u.lang="de-DE";
    const v=g==="m"?mv:g==="f"?fv:null;u.voice=v||def;u.pitch=v?1:(g==="m"?0.78:g==="f"?1.12:1);u.rate=rate()*(slow?0.72:1);
    u.onstart=()=>{if(tok===playTok&&onLine)onLine(i)};
    if(i===lines.length-1)u.onend=()=>{if(tok===playTok&&onLine)onLine(-1)};
    speechSynthesis.speak(u)})}
function stopPlay(){playTok++;window.stopAzAudio&&stopAzAudio();try{speechSynthesis.cancel()}catch(e){}}

/* ---------- So sánh câu trả lời ---------- */
const deum=s=>fold(s).replace(/ae/g,"a").replace(/oe/g,"o").replace(/ue/g,"u").replace(/ss/g,"s");
const normDots=s=>String(s).replace(/\.\.\.|…/g," ");
function cmp(inp,answers){
  const f=fold(normDots(inp));if(!f)return{v:"empty"};
  for(const a of answers)if(f===fold(normDots(a)))return{v:"ok",a};
  for(const a of answers)if(deum(normDots(inp))===deum(normDots(a)))return{v:"umlaut",a};
  for(const a of answers){const fa=fold(normDots(a));if(fa.length>4&&V.lev(f,fa)<=1)return{v:"near",a}}
  return{v:"bad"}}
const cmpMsg=r=>r.v==="umlaut"?`Missing ¨ or ß — the correct spelling is <b>${esc(r.a)}</b> (use the ä ö ü ß keys below).`:r.v==="near"?"Almost — one letter is wrong, check the spelling.":r.v==="empty"?"You have not typed anything.":"";
function kwCheck(text,kw){
  if(!kw)return null;const t=" "+fold(text)+" ";
  const res=kw.split(",").map(g=>g.trim()).filter(Boolean).map(g=>({g,ok:g.split("/").some(a=>{a=fold(a);return a&&t.includes(a)})}));
  return{ok:res.every(r=>r.ok),res}}
function lcsMatch(a,b){const n=a.length,m=b.length,d=Array.from({length:n+1},()=>new Array(m+1).fill(0));
  for(let i=1;i<=n;i++)for(let j=1;j<=m;j++)d[i][j]=a[i-1]===b[j-1]?d[i-1][j-1]+1:Math.max(d[i-1][j],d[i][j-1]);
  const ok=new Array(n).fill(false);let i=n,j=m;while(i&&j){if(a[i-1]===b[j-1]){ok[i-1]=true;i--;j--}else if(d[i-1][j]>=d[i][j-1])i--;else j--}
  return ok}

/* ---------- Số, giờ, ngày ---------- */
const numDe=n=>DC.numDe(n);
const hourW=n=>n===1?"eins":numDe(n);
function timeDe(H,M){
  const h12=(H%12)||12,nx=((H+1)%12)||12;let inf;
  if(M===0)inf=(h12===1?"ein":numDe(h12))+" Uhr";else if(M===15)inf="Viertel nach "+hourW(h12);else if(M===30)inf="halb "+hourW(nx);
  else if(M===45)inf="Viertel vor "+hourW(nx);else if(M<25)inf=numDe(M)+" nach "+hourW(h12);else if(M===25)inf="fünf vor halb "+hourW(nx);
  else if(M===35)inf="fünf nach halb "+hourW(nx);else inf=numDe(60-M)+" vor "+hourW(nx);
  const off=(H===1?"ein":numDe(H))+" Uhr"+(M?" "+numDe(M):"");
  return{inf,acc:[inf,"es ist "+inf,off,"es ist "+off]}}
const DAYS=["Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag","Sonntag"];
const MONTHS=["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
const ordW=n=>DC.ordStem(n)+"e";
const ANT=[["groß","klein"],["hell","dunkel"],["neu","alt"],["jung","alt"],["früh","spät"],["laut","leise"],["laut","ruhig"],["billig","teuer"],["voll","leer"],["gut","schlecht"],
  ["lang","kurz"],["schnell","langsam"],["leicht","schwer"],["einfach","schwierig"],["richtig","falsch"],["interessant","langweilig"],["glücklich","traurig"],["krank","gesund"],
  ["warm","kalt"],["heiß","kalt"],["nah","weit"],["links","rechts"],["immer","nie"],["kaufen","verkaufen"],["öffnen","schließen"],["geöffnet","geschlossen"],["fragen","antworten"],
  ["anfangen","aufhören"],["einsteigen","aussteigen"],["abfahren","ankommen"],["Abfahrt","Ankunft"],["schwarz","weiß"],["besetzt","frei"],["mit","ohne"],["heute","morgen"],["kommen","gehen"],["lachen","weinen"]];
const MASS=new Set(["Wasser","Milch","Zucker","Salz","Geld","Obst","Gemüse","Reis","Fleisch","Butter","Marmelade","Hunger","Durst","Zeit","Musik","Sport","Spaß","Lust","Regen","Schnee","Wind","Wetter","Gepäck","Kleidung","Fieber","Internet"]);
const countable=x=>x.w.t==="n"&&x.w.a&&/^die \S+$/.test(x.w.pl||"")&&!MASS.has(x.w.w)&&!x.w.w.includes(" ");

/* ---------- Tạo câu hỏi ---------- */
function mcWord(x,pool,dir){
  const others=shuffle(pool.filter(y=>y.w!==x.w&&y.w.m!==x.w.m&&y.w.w!==x.w.w)).sort((a,b)=>(b.w.t===x.w.t)-(a.w.t===x.w.t)).slice(0,3);
  const ip=w=>V.ipaOf(w)?`<span class="oipa">/${esc(V.ipaOf(w))}/</span>`:"";
  const opts=shuffle([x,...others]).map(y=>({h:dir==="de"?esc(y.w.m):V.termHtml(y.w)+ip(y.w),ok:y===x}));
  return dir==="de"?{type:"mc",q:`<p class="qlabel">Choose the correct meaning</p><div class="qbig">${V.termHtml(x.w)}</div>${V.ipaOf(x.w)?`<div class="wipa center">/${esc(V.ipaOf(x.w))}/</div>`:""}`,opts,w:x,say:{text:V.term(x.w)},after:`${V.termHtml(x.w)} = <b>${esc(x.w.m)}</b>`}
    :{type:"mc",q:`<p class="qlabel">Choose the correct German word</p><div class="qbig vi">${esc(x.w.m)}</div>`,opts,w:x,after:`${esc(x.w.m)} = <b>${V.termHtml(x.w)}</b>`,sayAfter:V.term(x.w)}}
function listenWord(x,pool){
  const others=shuffle(pool.filter(y=>y.w!==x.w&&y.w.m!==x.w.m)).slice(0,3);
  return{type:"mc",q:`<p class="qlabel">Listen and choose the correct meaning</p>`,audio:true,say:{text:V.term(x.w)},opts:shuffle([x,...others]).map(y=>({h:esc(y.w.m),ok:y===x})),w:x,after:`You just heard: <b>${V.termHtml(x.w)}</b> = ${esc(x.w.m)}`}}
const typeWord=x=>({type:"type",q:`<p class="qlabel">Write in German${x.w.a?" (with der/die/das)":""}</p><div class="qbig vi">${esc(x.w.m)}</div>`,w:x,art:true});
const dictWord=x=>({type:"type",q:`<p class="qlabel">Listen and write it${x.w.a?" (with der/die/das)":""}</p>`,w:x,art:true,audio:true,say:{text:V.term(x.w)}});
function fillItem(f){
  let [sent,ans,hint]=f;let tr="";
  if(hint&&hint.startsWith("tr:")){tr=hint.slice(3).trim();hint=""}
  const trH=tr?`<div class="small center" style="opacity:.55;margin:4px 0">${esc(tr)}</div>`:"";
  return{type:"fill",sent,ans:ans.split("…").map(s=>s.trim()),hint,tr}}
function genDrills(k,limit=8){
  const out=[],ws=kitW(k),prior=priorW(k.n),stage=stageW(k.s);
  const nounsFrom=(pred,n)=>{let a=ws.filter(pred);if(a.length<n)a=a.concat(shuffle(stage.filter(x=>pred(x)&&!a.includes(x))));if(a.length<n)a=a.concat(shuffle(prior.filter(x=>pred(x)&&!a.includes(x))));return a.slice(0,n)};
  for(const spec of k.G||[]){
    const [type,arg=""]=spec.split(":");
    // Ghép cặp: từ tiếng Đức ↔ nghĩa
    if(type==="match"){const P=shuffle(ws).slice(0,4).map(x=>[V.term(x.w),x.w.m]);if(P.length>=3)out.push({type:"match",label:"Match each German word with its meaning",pairs:P})}
    // Ghép hỏi – đáp: mỗi câu trong hội thoại với câu trả lời ngay sau nó
    if(type==="qa"){const d=(k.X&&k.X[0]&&k.X[0].d)||[],P=[];for(let i=0;i<d.length-1;i++)if(d[i][0]!==d[i+1][0])P.push([d[i][1],d[i+1][1]]);
      if(P.length>=3)out.push({type:"match",label:"Match each line with the reply that follows it",pairs:shuffle(P).slice(0,4)})}
    // Đúng / sai: mạo từ có đúng không
    if(type==="tf")nounsFrom(x=>x.w.t==="n"&&!!x.w.a&&!x.w.w.includes(" "),4).forEach(x=>{const wrong=Math.random()<0.5,shown=wrong?pick(["der","die","das"].filter(a=>a!==x.w.a)):x.w.a;
      out.push({type:"tf",label:"Is the article correct?",q:`<span class="g-${shown}">${shown}</span> ${esc(x.w.w)}`,ok:!wrong,after:`<b>${V.termHtml(x.w)}</b> ${V.genderHint(x.w)?"<br>"+V.genderHint(x.w):""}`})});
    if(type==="art")nounsFrom(x=>x.w.t==="n"&&!!x.w.a&&!x.w.w.includes(" "),4).forEach(x=>out.push({type:"mc",q:`<p class="qlabel">Choose the correct gender</p><div class="qbig">${esc(x.w.w)}</div><div class="small center">${esc(x.w.m)}</div>`,layout:"g3",fixed:true,
      opts:["der","die","das"].map(a=>({h:`<span class="g-${a}">${a}</span>`,ok:a===x.w.a})),w:x,after:`<b>${V.termHtml(x.w)}</b> ${V.genderHint(x.w)?"<br>"+V.genderHint(x.w):""}`,sayAfter:V.term(x.w)}));
    if(type==="pl")nounsFrom(x=>x.w.t==="n"&&/^die \S+$/.test(x.w.pl||"")&&x.w.pl!=="die "+x.w.w,3).forEach(x=>out.push({type:"type",q:`<p class="qlabel">Write the plural form</p><div class="qbig">${V.termHtml(x.w)}</div><div class="small center">${esc(x.w.m)}</div>`,
      ans:[x.w.pl,x.w.pl.replace(/^die /,"")],strict:true,ph:"die …",after:`Plural: <b>${esc(x.w.pl)}</b>`,sayAfter:x.w.pl,w:x}));
    if(type==="akk"){const verb=k.s===4?"Ich habe":(k.s===7||k.s===8)?"Ich möchte":"Ich brauche";
      nounsFrom(countable,4).forEach(x=>{const ok={der:"einen",die:"eine",das:"ein"}[x.w.a];out.push({type:"mc",q:`<p class="qlabel">Akkusativ – choose the correct article</p><div class="tsent">${verb} <span class="tgap">___</span> ${esc(x.w.w)}.</div><div class="small center">(${esc(x.w.m)} – ${x.w.a})</div>`,
        layout:"g3",fixed:true,opts:["einen","eine","ein"].map(o=>({h:o,ok:o===ok})),w:x,after:`${verb} <b>${ok} ${esc(x.w.w)}</b>. ${x.w.a==="der"?"Masculine: ein → <b>einen</b> in the accusative.":(x.w.a==="die"?"Feminine":"Neuter")+" does not change in the accusative."}`,sayAfter:`${verb} ${ok} ${x.w.w}.`})})}
    if(type==="kein")nounsFrom(x=>x.w.t==="n"&&!!x.w.a&&!x.w.w.includes(" "),3).forEach(x=>{const plOnly=/plural only/.test(x.w.pl||"");const ok=plOnly||x.w.a==="die"?"keine":"kein";
      out.push({type:"mc",q:`<p class="qlabel">Negating a noun: kein or keine?</p><div class="tsent">Das ${plOnly?"sind":"ist"} <span class="tgap">___</span> ${esc(x.w.w)}.</div><div class="small center">(${esc(x.w.m)} – ${x.w.a})</div>`,layout:"g3",fixed:true,
        opts:["kein","keine","keinen"].map(o=>({h:o,ok:o===ok})),w:x,after:`Das ${plOnly?"sind":"ist"} <b>${ok} ${esc(x.w.w)}</b>.`,sayAfter:`Das ${plOnly?"sind":"ist"} ${ok} ${x.w.w}.`})});
    if(type==="poss"){const P=[["mein","my"],["dein","your"],["unser","our"],["Ihr","your (formal)"],["sein","his"]];
      nounsFrom(x=>x.w.t==="n"&&!!x.w.a&&!x.w.w.includes(" "),4).forEach(x=>{const [p,vi]=pick(P),plOnly=/plural only/.test(x.w.pl||""),ok=plOnly||x.w.a==="die"?p+"e":p;
        out.push({type:"mc",q:`<p class="qlabel">Choose the correct form</p><div class="tsent">Das ${plOnly?"sind":"ist"} <span class="tgap">___</span> ${esc(x.w.w)}.</div><div class="small center">(${vi} · ${esc(x.w.m)})</div>`,layout:"g3",fixed:true,
          opts:[p,p+"e",p+"en"].map(o=>({h:o,ok:o===ok})),w:x,tr:`${plOnly?"These are":"This is"} ${vi} ${x.w.m}.`,after:`Das ${plOnly?"sind":"ist"} <b>${ok} ${esc(x.w.w)}</b>. ${ok.endsWith("e")?"Feminine / plural → add -e.":"Masculine / neuter → add nothing."}`})})}
    if(type==="dat"){const preps=arg.split(",");
      nounsFrom(x=>x.w.t==="n"&&!!x.w.a&&!x.w.w.includes(" ")&&!/plural only/.test(x.w.pl||""),4).forEach(x=>{const p=pick(preps),ok=x.w.a==="die"?"der":"dem";
        out.push({type:"mc",q:`<p class="qlabel">Where? (Wo?) → Dativ</p><div class="tsent">${esc(p)} <span class="tgap">___</span> ${esc(x.w.w)}</div><div class="small center">(${esc(x.w.m)} – ${x.w.a})</div>`,layout:"g3",fixed:true,
          opts:["dem","der","den"].map(o=>({h:o,ok:o===ok})),w:x,after:`<b>${esc(p)} ${ok} ${esc(x.w.w)}</b> — der/das → dem, die → der (dative).`,sayAfter:`${p} ${ok} ${x.w.w}`})})}
    if(type==="conj"||type==="modal"||type==="sep"){
      const verbs=arg.split(",").filter(v=>window.VERB_CONJ[v]),used=new Set();
      const n=type==="conj"?Math.min(5,2+verbs.length*2):3;
      for(let i=0;i<n&&verbs.length;i++){
        const v=verbs[i%verbs.length],c=window.VERB_CONJ[v],forms=c.p.split(";").map(x=>x.replace(/^\*/,"").split("|")[0]);
        let pi;do{pi=Math.floor(Math.random()*6)}while(used.has(v+pi)&&used.size<12);used.add(v+pi);
        const pron=pi===2?pick(["er","sie","es"]):pi===5?pick(["sie","Sie"]):["ich","du","","wir","ihr"][pi];
        const f=forms[pi],parts=f.split(" ");
        if(type==="sep"&&parts.length>1){const P=pron[0].toUpperCase()+pron.slice(1);
          out.push({type:"fill",sent:`${P} ___ heute ___.`,ans:[parts[0],parts.slice(1).join(" ")],hint:`(${v})`,say:`${P} ${parts[0]} heute ${parts.slice(1).join(" ")}.`});continue}
        if(type==="modal"){const PH=["heute arbeiten","gut schwimmen","Deutsch sprechen","hier parken","im Bett bleiben","eine Fahrkarte kaufen","das Fenster öffnen"];const P=pron[0].toUpperCase()+pron.slice(1),ph=pick(PH);
          out.push({type:"fill",sent:`${P} ___ ${ph}.`,ans:[f],hint:`(${v})`,say:`${P} ${f} ${ph}.`});continue}
        out.push({type:"type",q:`<p class="qlabel">Conjugate the verb <b>${esc(v)}</b></p><div class="qbig"><span class="small" style="font-size:18px">${esc(pron)}</span> ___</div>`,ans:[f,f.replace(" ","…")],ph:"correct form…",why:conjWhy(v,pi,f,pron),
          after:`${esc(pron)} <b>${esc(f)}</b>${parts.length>1?" — separable verb: the part “"+esc(parts.slice(1).join(" "))+"” goes to the end of the sentence.":""}`,sayAfter:`${pron} ${f}`,verb:v})}}
    if(type==="pf"){const verbs=arg.split(",").filter(v=>window.VERB_CONJ[v]&&!/\(/.test(window.VERB_CONJ[v].pf));
      const AUX={hat:["habe","hast","hat","haben","habt","haben"],ist:["bin","bist","ist","sind","seid","sind"]};
      verbs.slice(0,4).forEach(v=>{const pf=window.VERB_CONJ[v].pf.replace(/^\*/,"").split("|")[0],aux=pf.split(" ")[0],part=pf.split(" ").slice(1).join(" "),pi=pick([0,1,3]);
        const pron=["ich","du","","wir"][pi],a=AUX[aux][pi],P=pron[0].toUpperCase()+pron.slice(1);
        out.push({type:"fill",sent:`${P} ___ gestern ___.`,ans:[a,part],hint:`(Perfekt of ${v} – use ${aux==="hat"?"haben":"sein"})`,say:`${P} ${a} gestern ${part}.`})})}
    if(type==="num"){
      const price=arg==="price";let [a,b]=price?[0,0]:arg.split("-").map(Number);
      for(let i=0;i<4;i++){
        if(price){const e=1+Math.floor(Math.random()*19),c=pick([0,10,20,25,49,50,80,90,95,99]),w=(e===1?"ein":numDe(e))+" Euro"+(c?" "+numDe(c):""),dig=`${e},${String(c).padStart(2,"0")}`;
          out.push(i%2?{type:"type",_expect:w,q:`<p class="qlabel">Write the price in words</p><div class="qbig">${dig} €</div>`,ans:[w,w.replace(/^ein /,"eins ")],after:`<b>${esc(w)}</b>`,sayAfter:w}
            :{type:"type",_expect:dig,q:`<p class="qlabel">Listen to the price and write it in digits (e.g. 3,49)</p>`,audio:true,say:{text:w},check:inp=>{const t=String(inp).replace(/[€\s]/g,"").replace(".",",");return t===dig||t===dig.replace(/,00$/,"")},after:`<b>${dig} €</b> = ${esc(w)}`});continue}
        const n=a+Math.floor(Math.random()*(b-a+1)),w=numDe(n);
        out.push(i%2?{type:"type",_expect:w,q:`<p class="qlabel">Write the number in German words</p><div class="qbig">${n}</div>`,check:inp=>{const f=fold(inp).replace(/ /g,"");const m=DC.numMap().get(f);return!!m&&m.n===n&&m.kind!=="ord"},after:`${n} = <b>${esc(w)}</b>`,sayAfter:w}
          :{type:"type",_expect:String(n),q:`<p class="qlabel">Listen and write the number (in digits)</p>`,audio:true,say:{text:w},check:inp=>String(inp).replace(/\D/g,"")===String(n),after:`<b>${n}</b> = ${esc(w)}`})}}
    if(type==="time"){
      for(let i=0;i<4;i++){const H=arg==="full"?pick([1,2,3,6,7,8,9,10,11,12,13,15,18,20,22]):1+Math.floor(Math.random()*11),M=arg==="halb"?30:arg==="viertel"?pick([15,45]):0;
        const t=timeDe(H,M),shown=`${H}:${String(M).padStart(2,"0")}`;
        out.push({type:"type",q:`<p class="qlabel">What time is it? Write it in words${arg==="full"?"":" (the way people say it)"}</p><div class="qbig">🕒 ${shown}</div>`,ans:t.acc,after:`<b>${esc(t.inf)}</b>${M?` (or official: ${esc(t.acc[2])})`:""}`,sayAfter:"Es ist "+t.inf})}}
    if(type==="ord")for(let i=0;i<4;i++){const n=pick([1,2,3,4,5,7,8,10,12,20,21,30]),w=ordW(n);out.push({type:"type",q:`<p class="qlabel">Write the ordinal number in words</p><div class="qbig">${n}.</div>`,ans:[w,w+"n","der "+w,"die "+w,"das "+w],after:`${n}. = <b>${esc(w)}</b>`,sayAfter:w})}
    if(type==="date")for(let i=0;i<3;i++){const d=1+Math.floor(Math.random()*28),m=Math.floor(Math.random()*12),w=ordW(d);
      out.push({type:"type",q:`<p class="qlabel">Read the date (Heute ist …)</p><div class="qbig">${d}.${m+1}.</div>`,ans:[`der ${w} ${MONTHS[m]}`,`${w} ${MONTHS[m]}`,`heute ist der ${w} ${MONTHS[m]}`,`am ${w}n ${MONTHS[m]}`],after:`<b>der ${esc(w)} ${MONTHS[m]}</b> · on the date: <b>am ${esc(w)}n ${MONTHS[m]}</b>`,sayAfter:`der ${w} ${MONTHS[m]}`})}
    if(type==="seq"){const L=arg==="months"?MONTHS:DAYS;for(let i=0;i<3;i++){const j=Math.floor(Math.random()*L.length),nx=L[(j+1)%L.length];
      out.push({type:"mc",q:`<p class="qlabel">Which ${arg==="months"?"month":"day"} comes next?</p><div class="qbig">${esc(L[j])} → ?</div>`,opts:shuffle([nx,...shuffle(L.filter(x=>x!==nx&&x!==L[j])).slice(0,2)]).map(o=>({h:esc(o),ok:o===nx})),after:`${esc(L[j])} → <b>${esc(nx)}</b>`,sayAfter:nx})}}
    if(type==="opp"){const names=new Set([...ws,...stage].map(x=>x.w.w));let pairs=ANT.filter(([a,b])=>ws.some(x=>x.w.w===a||x.w.w===b));
      if(pairs.length<3)pairs=pairs.concat(shuffle(ANT.filter(p=>!pairs.includes(p)&&(names.has(p[0])||names.has(p[1])))));
      if(pairs.length<3)pairs=pairs.concat(shuffle(ANT.filter(p=>!pairs.includes(p))));
      pairs.slice(0,3).forEach(([a,b])=>{const [q,ans]=Math.random()<.5?[a,b]:[b,a];const pool=[...new Set(ANT.flat())].filter(x=>x!==ans&&x!==q);
        out.push({type:"mc",q:`<p class="qlabel">Choose the opposite word</p><div class="qbig">${esc(q)}</div>`,opts:shuffle([ans,...shuffle(pool).slice(0,2)]).map(o=>({h:esc(o),ok:o===ans})),after:`${esc(q)} ↔ <b>${esc(ans)}</b>`,sayAfter:`${q}, ${ans}`})})}
  }
  for(const f of k.F||[])out.push(fillItem(f));
  // trộn nhưng giữ nhóm F ở cuối nếu có nhiều
  return out.slice(0,limit)}

/* ---------- Ôn từ cũ (lặp lại ngắt quãng đơn giản) ---------- */
function dueWords(n,limit){
  const P=V.getP(),prior=priorW(n).filter(x=>P[V.keyOf(x.s,x.w)]);
  const lv=x=>P[V.keyOf(x.s,x.w)];
  const weak=shuffle(prior.filter(x=>lv(x).lv<3)).sort((a,b)=>lv(a).lv-lv(b).lv||lv(b).bad-lv(a).bad);
  let out=weak.slice(0,limit);
  if(out.length<limit)out=out.concat(shuffle(prior.filter(x=>!out.includes(x))).slice(0,Math.min(2,limit-out.length)));
  if(!out.length&&n>1)out=shuffle(KITS.filter(k=>k.n<n&&k.n>=n-3&&!k.rv).flatMap(kitW)).slice(0,4);
  return out}
function reviewItems(words,pool){return words.map((x,i)=>[()=>mcWord(x,pool,"de"),()=>listenWord(x,pool),()=>typeWord(x),()=>mcWord(x,pool,"vi")][i%4]())}

/* ---------- Xây từng bước của kit ---------- */
function textBlocks(k){return(k.X||[]).filter(x=>x.d&&x.d.length)}
function roleOf(lines){const sps=[...new Set(lines.map(l=>l[0]).filter(sp=>!isText(sp)))];if(!sps.length)return null;return sps.includes("Felix")?"Felix":(lines[1]&&!isText(lines[1][0])?lines[1][0]:sps[0])}
/* Số câu hỏi của một bước (không tính thẻ từ và phần giới thiệu) */
// Bài điền từ: mọi câu trắc nghiệm có chỗ trống (hoặc quiz giống từ) được đổi thành ô điền chữ
const stripH=h=>String(h).replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();
function toTyped(it){
  if(!it||it.type!=="mc"||!it.opts)return it;
  const ok=it.opts.find(o=>o.ok);if(!ok)return it;
  const ans=stripH(ok.h);let sent=null;
  const ts=(it.q||"").match(/<div class="tsent">([\s\S]*?)<\/div>/);
  if(ts&&/tgap/.test(ts[1]))sent=stripH(ts[1]);
  else if(/Choose the correct gender|Which article\?/.test(it.q||"")){const qb=(it.q.match(/<div class="qbig[^"]*">([\s\S]*?)<\/div>/)||[])[1];if(qb){const bare=(it.w&&it.w.w&&it.w.w.w)||stripH(qb).replace(/^(der|die|das)\s+/i,"");sent="___ "+bare}}
  if(!sent)return it;
  let why;try{if(it.w&&it.w.w&&V.genderHint)why=V.genderHint(it.w.w)||undefined}catch(e){}
  const cue=it.tr||(it.w&&it.w.w&&it.w.w.m?`${it.w.w.w} = ${it.w.w.m}`:"");
  return{type:"fill",sent,ans:[ans],hint:"",tr:cue,after:it.after,sayAfter:it.sayAfter,w:it.w,why};
}
function buildStep(k,st){return (buildStepRaw(k,st)||[]).map(toTyped)}
function stepCount(k,st){try{return buildStep(k,st).filter(i=>i.type!=="intro"&&i.type!=="card").length}catch(e){return 0}}
function buildStepRaw(k,st){
  if(k.wrongs)return shuffle((S.wrong||[]).map(o=>({...o,answered:false})));
  if(RUN&&RUN.course)return RUN.course.build(st)||[];
  const ws=k.rv?(k.rv===1?shuffle(stageW(k.s)).slice(0,10):shuffle(allW()).slice(0,10)):kitW(k),pool=poolFor(k),X=textBlocks(k),main=X[0];
  const items=[];
  if(st==="on"){const due=dueWords(k.n,6);if(!due.length)return[];
    items.push({type:"intro",html:`<div class="tintro"><div class="big">🔁</div><p>Before the new lesson, quickly review <b>${due.length} words</b> from the earlier kits (words you often get wrong first).</p></div>`,btn:"Start review"});
    items.push(...reviewItems(due,pool.concat(priorW(k.n))));return items}
  if(st==="tu"){
    if(k.rv){items.push({type:"intro",html:`<div class="tintro"><div class="big">🧠</div><p>Review vocabulary for the whole stage ${k.s}: ${ws.length} random words.</p></div>`,btn:"Start"});items.push(...reviewItems(shuffle(ws),pool));return items}
    // Nhớ tiến độ: thẻ đã xem thì bỏ qua; quiz chỉ lặp lại các từ chưa trả lời đúng
    const unseen=ws.filter(x=>!seenOf(x).seen),todo=ws.filter(x=>!seenOf(x).ok);
    if(unseen.length)items.push({type:"intro",html:`<div class="tintro"><div class="big">🆕</div><p>This kit has <b>${unseen.length} new words</b> you have not seen yet. Go through each card: listen 🔊, try saying it 🎤, read the example.</p><div class="tchips">${unseen.map(x=>`<span class="chip">${V.termHtml(x.w)}</span>`).join("")}</div></div>`,btn:"See word cards"});
    unseen.forEach((x,i)=>items.push({type:"card",w:x,idx:i+1,of:unseen.length}));
    if(!todo.length){items.push({type:"intro",html:`<div class="tintro"><div class="big">✅</div><p>You already know all <b>${ws.length} words</b> in this kit.</p></div>`,btn:"Done"});return items}
    todo.forEach((x,i)=>items.push(mcWord(x,pool.length>4?pool:allW(),i%2?"vi":"de")));
    // Giống từ (der/die/das): quiz cho mọi danh từ của kit, lặp lại 3 lần trong bài
    const genderQ=x=>({type:"mc",q:`<p class="qlabel">Which article? der · die · das</p><div class="qbig">${V.termHtml(x.w)}</div>`,layout:"g3",fixed:true,
      opts:["der","die","das"].map(a=>({h:`<span class="g-${a}">${a}</span>`,ok:a===x.w.a})),w:x,after:`<b>${V.termHtml(x.w)}</b> ${V.genderHint(x.w)?"<br>"+V.genderHint(x.w):""}`,sayAfter:V.term(x.w)});
    const nouns=ws.filter(x=>x.w.a);
    const genderDrill=(t)=>{if(nouns.length)items.push({type:"intro",html:`<div class="tintro"><div class="big">🏷️</div><p>${t}: <b>${nouns.length} nouns</b> from this kit. Say the article out loud before you tap.</p></div>`,btn:"Start"},...shuffle(nouns).map(genderQ))};
    todo.filter(x=>x.w.a).forEach(x=>items.push(genderQ(x)));
    genderDrill("Gender drill 1");
    shuffle(ws.filter(x=>x.w.ex&&/\[.+?\]/.test(x.w.ex))).slice(0,k.rv?2:3).forEach(x=>items.push({type:"cloze",w:x}));
    items.push({type:"intro",html:`<div class="tintro"><div class="big">🔁</div><p>Repeat round: ${todo.length} words, each in a different question type.</p></div>`,btn:"Start repeat round"});
    items.push(...reviewItems(shuffle(todo),pool));genderDrill("Gender drill 2");return items}
  if(st==="ngu"){
    if(k.rv){const kits=stageKits(k.s);
      items.push({type:"intro",html:`<div class="tnote"><b>Grammar review for stage ${k.s}: ${esc(STAGES[k.s-1].t)}</b><ul>${kits.map(x=>`<li>Kit ${x.n}: ${esc(x.t)}</li>`).join("")}</ul></div>`,btn:"Do the exercises"});
      items.push(...shuffle(kits.flatMap(x=>genDrills(x,3))).slice(0,8));return items}
    if(k.nt&&k.nt.length)items.push({type:"intro",html:`<div class="tnote">${k.nt.map(p=>`<p>${p}</p>`).join("")}</div>`,btn:(k.G||k.F)?"Do grammar exercises":"Got it ✓",note:true});
    items.push(...genDrills(k));return items}
  if(st==="nghe"){
    if(k.rv!==2)shuffle(ws).slice(0,k.rv?4:Math.min(3,ws.length)).forEach(x=>items.push(listenWord(x,pool)));
    (k.C||[]).forEach(c=>{const A=c[1].split(",").map(s=>s.trim()),B=c[3].split(",").map(s=>s.trim());
      shuffle([...A.map(w=>[w,0]),...B.map(w=>[w,1])]).slice(0,4).forEach(([w,g])=>items.push({type:"mc",q:`<p class="qlabel">Listen and choose the sound you hear</p>`,audio:true,say:{text:w},layout:"g2",fixed:true,
        opts:[c[0],c[2]].map((l,i)=>({h:esc(l),ok:i===g})),after:`You just heard: <b>${esc(w)}</b> → ${esc(g?c[2]:c[0])}`}))});
    X.forEach((x,xi)=>(x.L||[]).forEach((q,qi)=>items.push({type:"listenq",x,q,first:qi===0,title:x.t})));
    if(!k.rv&&ws.length)items.push(dictWord(pick(ws)));
    if(k.rv!==2&&main){const cand=main.d.filter(l=>!isText(l[0])||k.rv).map(l=>l[1]).filter(t=>{const n=t.split(/\s+/).length;return n>=3&&n<=8&&!/[–…]/.test(t)});if(cand.length)items.push({type:"dict",text:pick(cand)})}
  if(k.rv!==2&&main){   // nghe rồi điền từ bị che: câu trước của hội thoại làm ngữ cảnh
    const ok=main.d.map((l,i)=>({l,prev:main.d[i-1]})).filter(o=>o.l[0]&&!isText(o.l[0])&&/^[^–…„]+$/.test(o.l[1])&&o.l[1].split(/\s+/).length>=4);
    shuffle(ok).slice(0,k.rv?1:2).forEach(o=>{
      const toks=o.l[1].split(/\s+/),cands=toks.map((t,j)=>({t,j})).filter(x=>x.j>0&&/^[A-Za-zÄÖÜäöüß]{4,}$/.test(x.t));
      if(!cands.length)return;const c=pick(cands);
      const sent=toks.map((t,j)=>j===c.j?"___":t).join(" ");
      const ctx=o.prev&&o.prev[1]?`${o.prev[0]&&!isText(o.prev[0])?o.prev[0]+": ":""}${o.prev[1]}`:"";
      items.push({type:"fill",sent,ans:[c.t],hint:ctx?`Partner says: ${ctx}`:"",tr:o.l[2]||"",say:{text:o.l[1]},sayAfter:o.l[1]})});}
    return items}
  if(st==="noi"){
    if(k.rv!==2){
      if(k.P&&k.P.length&&!k.rv){const P=k.P[0];items.push({type:"intro",html:`<div class="tintro"><p><b>Pronunciation practice: ${esc(P[0])}</b></p><p class="small">Tap 🔊 to hear the model, then tap 🎤 and read aloud. Strict scoring: ≥ 80%, all words correct and no word below 60.</p></div>`,btn:"Start"});
        P[1].split(",").map(s=>s.trim()).filter(Boolean).slice(0,5).forEach(t=>items.push({type:"speak",text:t,label:"Read aloud"}))}
      else items.push({type:"intro",html:`<div class="tintro"><div class="big">🗣</div><p>Read new words aloud, role-play, answer questions — then <b>say the whole dialogue fluently</b>. Strict scoring: each sound, all words, speed and pauses.</p><p class="small">No microphone? You can still rate yourself.</p></div>`,btn:"Start"});
      const hasP=!!(k.P&&k.P.length);
      if(!k.rv&&!hasP)ws.slice(0,4).forEach(x=>items.push({type:"speak",text:V.term(x.w),label:"Read new words aloud",w:x,sub:esc(x.w.m)}));
      if(main){const role=roleOf(main.d),maxR=hasP?2:3;
        if(role&&!k.rv){let c=0;main.d.forEach((l,i)=>{if(l[0]===role&&c<maxR&&l[1].split(/\s+/).length<=14){c++;items.push({type:"speak",text:l[1],label:`Role-play <b>${esc(role)}</b>`,ctx:i?main.d[i-1]:null,sub:esc(l[2])})}})}
        else shuffle(main.d.filter(l=>l[1].split(/\s+/).length<=14)).slice(0,2).forEach(l=>items.push({type:"speak",text:l[1],label:"Read a line from the text aloud",sub:esc(l[2])}))}}
    (k.S||[]).forEach(s=>items.push({type:"answer",s}));
    // Bậc thang nói trôi chảy: nửa đầu → nửa sau → cả đoạn (mục tiêu cuối của mỗi kit)
    if(main){const Lp=main.d.filter(l=>l[1]&&!isText(l[0]));   // chỉ lời thoại (bỏ thực đơn, biển báo… đọc to không tự nhiên)
      if(Lp.length>=4&&k.rv!==2){const h=Math.ceil(Lp.length/2);
        items.push({type:"passage",lines:Lp.slice(0,h),label:"🧱 Chain lines (1/2): say the first half of the dialogue in one go"});
        items.push({type:"passage",lines:Lp.slice(h),label:"🧱 Chain lines (2/2): say the second half in one go"})}
      if(Lp.length>=2)items.push({type:"passage",lines:Lp,label:"🎯 Final challenge of the kit: say the whole text fluently",final:true})}
    return items}
  if(st==="doc"){
    X.forEach(x=>{if(!(x.R&&x.R.length)&&k.rv===2)return;
      items.push({type:"read",x});(x.R||[]).forEach(q=>items.push({type:"readq",x,q}))});
    if(k.rv!==2&&main){const lines=main.d.filter(l=>l[2]&&l[1].split(/\s+/).length>=3);
      if(lines.length>=2){const l=pick(lines),others=shuffle(KITS.flatMap(kk=>(kk.X||[]).flatMap(x=>x.d)).filter(d=>d[2]!==l[2]&&d[1]!==l[1])).slice(0,2);
        items.push({type:"mc",q:`<p class="qlabel">Choose the correct translation</p><div class="tsent">${window.DictAPI?DictAPI.wrap(l[1]):esc(l[1])}</div>`,say:{text:l[1]},opts:shuffle([l,...others]).map(o=>({h:esc(o[2]),ok:o===l}))})}}
    return items}
  if(st==="dict"){
    if(k.rv!==2&&main){const L=shuffle(main.d.filter(l=>l[0]&&!isText(l[0])&&/^[^–…„]+$/.test(l[1])&&l[1].split(/\s+/).length>=3&&l[1].split(/\s+/).length<=12)).slice(0,k.rv?2:3);
      L.forEach(l=>items.push({type:"type",q:`<p class="qlabel">Listen and type exactly what you hear</p>`,audio:true,say:{text:l[1]},ans:[l[1].replace(/[.!?]+$/,"").trim()],ph:"Type the sentence…",after:`<b>Meaning:</b> ${esc(l[2]||"")}`,sayAfter:l[1]}))}
    return items}
  return items}

/* ============ Bộ chạy bài ============ */
let RUN=null;
function startKit(n,only){
  const k=KITS[n-1];stopPlay();
  const steps=only?[only]:stepsOf(k);
  RUN={k,steps,si:-1,res:{},wrong:[],only:!!only,title:`Kit ${k.n}`};
  nextStep()}
function startQuick(){
  const done=Object.keys(S.kits).map(Number).filter(n=>S.kits[n].done);
  const maxN=done.length?Math.max(...done)+1:S.cur;
  const due=dueWords(maxN,10);if(!due.length){home();return}
  const fake={n:maxN,s:KITS[Math.min(KITS.length-1,maxN-1)].s};
  RUN={k:fake,quick:true,steps:["on"],si:0,res:{on:{r:0,n:0}},wrong:[],title:"Quick review",items:reviewItems(due,allW()),ii:0};
  renderItem()}
function nextStep(){
  stopPlay();RUN.si++;
  if(RUN.si>=RUN.steps.length)return finish();
  const st=RUN.steps[RUN.si];RUN.items=buildStep(RUN.k,st);RUN.ii=0;RUN.res[st]={r:0,n:0};(RUN.log=RUN.log||{})[st]=[];
  if(noSpeak()){RUN.items=RUN.items.filter(it=>!SPEAK_T.has(it.type));if(!RUN.items.some(it=>it.type!=="intro"&&it.type!=="card"&&it.type!=="read"))RUN.items=[]}   // 🔇 chế độ không nói: bỏ hẳn bài phải nói
  if(!RUN.items.length)return nextStep();
  renderItem()}
/* ---------- Ghi lại từng câu để xem lại: câu hỏi · bạn trả lời · đáp án · giải thích ---------- */
const SPEAK_T=new Set(["speak","passage","para","answer"]);
const noSpeak=()=>!!(window.appCfg&&appCfg().nospeak==="on");
const strip=h=>String(h??"").replace(/<br\s*\/?>/g," ").replace(/<[^>]+>/g," ").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/\s+/g," ").trim();
let lastPick=null;
document.addEventListener("click",e=>{const b=e.target.closest("#tq [data-o],#tq .mco,#tq .gopt");if(b)lastPick={x:strip(b.innerHTML),t:Date.now()}},true);
function qText(it){
  if(it.type==="listenq"||it.type==="readq")return it.q[0];
  if(it.type==="fill")return it.sent+(it.hint?" "+it.hint:"");
  if(it.type==="dict")return "Listen and copy";
  if(it.type==="order")return "Put in order: "+(it.l[2]||"");
  if(it.type==="write")return it.wq[0];
  if(it.type==="answer")return "Answer: "+it.s[0];
  if(SPEAK_T.has(it.type))return "Speak: "+(it.text||(it.lines?it.lines.map(l=>l[1]).join(" "):"")||(it.items?it.items.map(u=>u.de).join(" "):"")||"text");
  const q=strip(String(it.q||"").replace(/<p class="qlabel">[\s\S]*?<\/p>/,""))||strip(it.q),heard=it.say&&it.say.text&&!it.w?` — nghe: “${it.say.text}”`:"";return (q||(it.w?V.term(it.w.w):""))+heard}
function caText(it){
  if(it.type==="mc"){const o=(it.opts||[]).find(o=>o.ok);return o?strip(o.h):strip(it.after)}
  if(it.type==="listenq"||it.type==="readq")return it.q[1];
  if(it.type==="fill")return (it.ans||[]).join(" … ");
  if(it.type==="type")return it.ans&&it.ans.length?it.ans[0]:strip(it.after).replace(/^Answer:\s*/,"");
  if(it.type==="dict")return it.text;
  if(it.type==="order")return it.l[1];
  if(it.type==="write")return it.wq[1];
  return strip(it.after||"")}
function uaText(){const box=document.getElementById("tq");if(box){const v=[...box.querySelectorAll("#tans,.blank,#tw")].map(e=>e.value.trim()).filter(Boolean);if(v.length)return v.join(" … ")}
  return lastPick&&Date.now()-lastPick.t<4000?lastPick.x:""}
function reviewHtml(st){const L=(RUN.log&&RUN.log[st])||[];if(!L.length)return"";const ok=L.filter(x=>x.good).length;
  return `<details class="card trev"${ok<L.length?" open":""}><summary><b>📋 Review each answer</b> · correct ${ok}/${L.length}</summary>${L.map((x,i)=>`<div class="trq ${x.good?"ok":"bad"}">
    <div><b>${x.good?"✅":"❌"} ${i+1}.</b> ${esc(x.q)}</div>${x.ua&&(!x.good||x.ua!==x.ca)?`<div class="small">Your answer: ${x.good?esc(x.ua):`<s>${esc(x.ua)}</s>`}</div>`:""}
    ${x.ca?`<div class="small">Answer: <b>${esc(x.ca)}</b></div>`:""}${x.why?`<div class="small twhy">💡 ${x.why}</div>`:""}</div>`).join("")}</details>`}
function frame(){
  const st=RUN.steps[RUN.si];
  return `<div class="trun"><div class="vtop"><button class="ibtn" data-t="exit" aria-label="Exit">✕</button><div class="vtitle">${esc(RUN.title)} · ${STEP[st].t}</div><span class="small center">${RUN.ii+1}/${RUN.items.length}</span></div>
    ${RUN.steps.length>1?`<div class="tsteps">${RUN.steps.map((s,i)=>`<button class="tstep ${i<RUN.si?"done":i===RUN.si?"on":""}" title="Go to ${STEP[s].t}" data-t="jump" data-i="${i}"><b>${STEP[s].i}</b><small>${STEP[s].t}</small></button>`).join("")}</div>`:""}
    <span class="pbar"><i style="width:${Math.round(100*RUN.ii/RUN.items.length)}%"></i></span>
    <div class="card q" id="tq"></div></div>`}
let busyMic=false;
function renderItem(){
  stopPlay();if(busyMic){window.appScoreStop&&appScoreStop()}
  const it=RUN.items[RUN.ii];root.innerHTML=frame();window.scrollTo({top:0});
  const box=document.getElementById("tq");it.answered=false;
  (R[it.type]||R.intro)(it,box)}
function nextItem(){RUN.ii++;if(RUN.ii<RUN.items.length)renderItem();else stepDone()}
/* Giải thích quy tắc chia động từ theo ngôi (hiện sau khi trả lời) */
function conjWhy(v,pi,f,pron){
  const stem=v.replace(/en$/,"").replace(/n$/,""),inf=pi===3||pi===5;
  const RULE={0:"stem + <b>-e</b>",1:"stem + <b>-st</b>",2:"stem + <b>-t</b>",3:"the infinitive (keep <b>-en</b>)",4:"stem + <b>-t</b>",5:"the infinitive (keep <b>-en</b>)"};
  const regular=inf?f===v:f===stem+(pi===0?"e":pi===1?"st":"t");
  return `Rule: <b>${esc(pron)}</b> takes ${RULE[pi]}. <i>${esc(v)}</i> → stem <b>${esc(stem)}</b>${regular?"":" — irregular verb, learn this form"}`}
function nextBtn(label="Next →"){return `<div class="row stickynext"><button class="prim" id="tnext">${label}</button></div>`}
/* Enter (khi không gõ chữ) = bấm nút Tiếp đang hiện */
document.addEventListener("keydown",e=>{if(e.key!=="Enter"||e.shiftKey||e.isComposing)return;const t=e.target;
  if(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"||t.isContentEditable||t.tagName==="BUTTON"))return;
  if(Date.now()-(window._tAnsAt||0)<1500)return;   // the Enter that submitted the answer must not also skip it
  const b=document.getElementById("tnext")||document.getElementById("tdone");if(b&&b.offsetParent){e.preventDefault();b.click()}});
function bindNext(){const b=document.getElementById("tnext");if(b){b.onclick=nextItem}}
/* ghi kết quả một câu */
const wrongKey=it=>it.sent||(it.ans&&it.ans[0])||(it.w&&it.w.w&&it.w.w.w)||"";
function wrongRemember(it){const key=wrongKey(it);if(!key)return;
  const snap=JSON.parse(JSON.stringify({type:it.type,q:it.q,sent:it.sent,ans:it.ans,hint:it.hint,tr:it.tr,say:it.say,sayAfter:it.sayAfter,audio:it.audio,after:it.after,ph:it.ph,w:it.w,art:it.art,why:it.why,key}));
  S.wrong=(S.wrong||[]).filter(o=>o.key!==key);S.wrong.unshift(snap);S.wrong=S.wrong.slice(0,80);saveS()}
function wrongForget(it){const key=wrongKey(it);S.wrong=(S.wrong||[]).filter(o=>o.key!==key);saveS()}
function startWrong(){const k={n:0,t:"Ôn câu sai",s:(KITS[(S.cur||1)-1]||KITS[0]).s,rv:0,wrongs:true};
  RUN={k,steps:["wrong"],si:-1,res:{},wrong:[],only:true,title:"Ôn câu sai"};nextStep()}
function answer(it,good,fbHtml,opts={}){
  if(it.answered)return;it.answered=true;window._tAnsAt=Date.now();
  if(good!=null&&RUN&&RUN.course&&RUN.course.onAnswer)RUN.course.onAnswer(it,!!good);
  const st=RUN.steps[RUN.si],r=RUN.res[st];
  if(RUN.k&&RUN.k.wrongs){if(good)wrongForget(it)}else if(good===false&&(it.type==="fill"||it.type==="type"||it.type==="cloze"))wrongRemember(it);
  if(good&&it.w)seenMark(it.w,{ok:1});
  if(good!==null){r.n++;if(good)r.r++;if(it.w)V.mark(it.w.s,it.w.w,good);if(!good)RUN.wrong.push(it);window.SFX&&(good?SFX.ok():SFX.bad());
    try{(RUN.log[st]=RUN.log[st]||[]).push({good,q:qText(it),ua:opts.direct?strip(opts.toast||""):uaText(),ca:opts.direct?"":caText(it),why:it.why||""})}catch(e){}}
  if(opts.direct){   // kết quả chi tiết đã hiện sẵn (bài nói) → báo nhanh Đúng/Not passed rồi tự sang câu tiếp, khỏi bấm Tiếp lần nữa
    document.querySelectorAll("#tq button").forEach(b=>b.disabled=true);
    const t=document.createElement("div");t.className="ttoast "+(good?"good":"bad");
    t.innerHTML=opts.toast||(good?pick(["✅ Right!","✅ Passed!","✅ Well done!"]):"❌ Not passed — recorded for review");
    document.body.appendChild(t);requestAnimationFrame(()=>t.classList.add("on"));
    setTimeout(()=>{t.remove();if(RUN&&RUN.items&&RUN.items[RUN.ii]===it)nextItem()},1300);return}
  const box=document.getElementById("tq");
  box.querySelectorAll("input,textarea,.mco,.gopt,.tile").forEach(e=>{if(!e.closest(".fb"))e.disabled=true});
  const fb=document.createElement("div");fb.className="fb "+(good===null?"":good?"good":"bad");
  fb.innerHTML=(good===null?"":`<div class="fbh">${good?pick(["✅ Correct!","✅ Right!","✅ Well done!"]):"❌ Not quite"}</div>`)+(fbHtml?`<div class="tfbtxt">${fbHtml}</div>`:"")+
    (good===false&&!opts.direct&&caText(it)&&!/Answer|Correct sentence|You just heard/.test(fbHtml||"")?`<div class="tfbtxt">Correct answer: <b>${esc(caText(it))}</b></div>`:"")+
    (it.why?`<div class="twhy">💡 ${it.why}</div>`:"")+
    (it.w&&opts.info!==false?V.infoBlock(it.w.w,{set:it.w.s}):"")+
    (good===false&&opts.override?`<div class="row"><button class="ibtn mini" id="tover">I mistyped — count it as correct</button></div>`:"")+nextBtn();
  box.appendChild(fb);
  const ov=document.getElementById("tover");if(ov)ov.onclick=()=>{r.r++;RUN.wrong=RUN.wrong.filter(x=>x!==it);if(it.w)V.mark(it.w.s,it.w.w,true);ov.textContent="✓ Counted as correct";ov.disabled=true;fb.classList.remove("bad");fb.classList.add("good")};
  if(opts.say)setTimeout(()=>speak(opts.say),250);
  bindNext();fb.scrollIntoView({behavior:"smooth",block:"nearest"})}
const audioBtns=(say,big)=>`<div class="row"><button class="${big?"prim big2":"ibtn"}" data-t="play">🔊 Nghe</button><button class="ibtn${big?" big2":""}" data-t="slow">🐢 Slow</button></div>`;
function bindAudio(box,say){const p=box.querySelector('[data-t="play"]'),s=box.querySelector('[data-t="slow"]');
  if(p)p.onclick=()=>say.lines?playLines(say.lines,false):speak(say.text,false);if(s)s.onclick=()=>say.lines?playLines(say.lines,true):speak(say.text,true)}
const kbdHtml=`<div class="kbd">${["ä","ö","ü","ß","Ä","Ö","Ü"].map(c=>`<button type="button" data-ch="${c}">${c}</button>`).join("")}</div>`;
function autoCheck(ins,ans){if(ins.every((inp,k)=>!ans[k]||inp.value.trim().length>=ans[k].length))document.getElementById("tform").requestSubmit()}
function bindKbd(box){box.querySelectorAll("[data-ch]").forEach(b=>b.onmousedown=e=>e.preventDefault())}
function textHtml(x,opts={}){
  const wrap=t=>window.DictAPI?DictAPI.wrap(t):esc(t);
  return `<div class="ttext${opts.showVi?" showvi":""}">${x.t?`<div class="ttitle">${esc(x.t)}</div>`:""}${x.d.map((l,i)=>{const txt=isText(l[0]);
    return `<div class="tline${txt?" txt":""}${opts.role&&l[0]===opts.role?" me":""}" data-li="${i}">${l[0]&&!txt?`<span class="tsp">${esc(l[0])}${SPK_VI[l[0]]?` <i>(${SPK_VI[l[0]]})</i>`:""}</span>`:l[0]?`<span class="tsp">${esc(SPK_VI[l[0]]?SPK_VI[l[0]][0].toUpperCase()+SPK_VI[l[0]].slice(1):l[0])}</span>`:""}
      <div class="tde">${wrap(l[1])} <button class="spk sm" data-say="${esc(l[1])}" aria-label="Listen to the sentence">🔊</button></div><div class="tvi">${esc(l[2])}</div></div>`}).join("")}</div>`}

/* ---------- Các dạng bài ---------- */
const R={};
R.intro=(it,box)=>{box.innerHTML=it.html+nextBtn(it.btn||"Next →");bindNext()};
/* Nhớ những thẻ đã xem và đã trả lời đúng (lưu trong deSeen) */
const seenStore=()=>store.get("deSeen",{});
const seenOf=x=>seenStore()[`${x.s}|${x.w.w}`]||{};
function seenMark(x,patch){if(!x||!x.w)return;const db=seenStore(),k=`${x.s}|${x.w.w}`;db[k]=Object.assign({seen:0,ok:0},db[k],patch);store.set("deSeen",db)}
R.match=(it,box)=>{
  const L=shuffle(it.pairs.map((p,i)=>({t:p[0],i}))),Rr=shuffle(it.pairs.map((p,i)=>({t:p[1],i})));
  let sel=null,done=0,miss=0;
  box.innerHTML=`<p class="qlabel">${esc(it.label)}</p><div class="mgrid"><div>${L.map(o=>`<button class="mco" data-l="${o.i}">${o.t}</button>`).join("")}</div><div>${Rr.map(o=>`<button class="mco" data-r="${o.i}">${o.t}</button>`).join("")}</div></div>`;
  box.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{box.querySelectorAll("[data-l]").forEach(x=>x.classList.remove("on"));b.classList.add("on");sel=+b.dataset.l});
  box.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{if(sel==null||b.disabled)return;const r=+b.dataset.r,lb=box.querySelector(`[data-l="${sel}"]`);
    if(sel===r){lb.disabled=true;b.disabled=true;lb.classList.add("ok");b.classList.add("ok");done++}
    else{miss++;lb.classList.add("bad");b.classList.add("bad");const l2=lb,r2=b;setTimeout(()=>{l2.classList.remove("bad");r2.classList.remove("bad")},600)}
    lb.classList.remove("on");sel=null;
    if(done===it.pairs.length)answer(it,miss===0,`All ${it.pairs.length} pairs matched${miss?` (${miss} wrong tries)`:""}.`)})};
R.tf=(it,box)=>{
  box.innerHTML=`<p class="qlabel">${esc(it.label)}</p><div class="qbig">${it.q}</div><div class="row"><button class="mco" data-tf="1">✓ Correct</button><button class="mco" data-tf="0">✗ Wrong</button></div>`;
  box.querySelectorAll("[data-tf]").forEach(b=>b.onclick=()=>answer(it,(b.dataset.tf==="1")===it.ok,it.after))};
R.card=(it,box)=>{seenMark(it.w,{seen:1});box.innerHTML=`<p class="qlabel">New word ${it.idx}/${it.of}</p>${V.infoBlock(it.w.w,{set:it.w.s})}${nextBtn(it.idx===it.of?"Start the quick test →":"Next word →")}`;
  setTimeout(()=>speak(V.term(it.w.w)),200);bindNext()};
R.mc=(it,box)=>{
  const opts=it.opts;
  box.innerHTML=`${it.q||""}${it.audio?audioBtns(it.say,true):it.say?`<div class="row"><button class="ibtn mini" data-t="play">🔊 Nghe</button></div>`:""}
    <div class="${it.layout==="g3"?"gopts":it.layout==="g2"?"gopts g2":"mcopts"}">${opts.map((o,i)=>`<button class="${it.layout?"gopt":"mco"}" data-o="${i}">${o.h}</button>`).join("")}</div>`;
  if(it.say){bindAudio(box,it.say);setTimeout(()=>it.say.lines?playLines(it.say.lines):speak(it.say.text),250)}
  box.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{if(it.answered)return;const o=opts[+b.dataset.o];b.classList.add(o.ok?"right":"wrong");
    if(!o.ok)box.querySelectorAll("[data-o]").forEach((x,i)=>{if(opts[i].ok)x.classList.add("right")});
    answer(it,o.ok,it.after||"",{say:it.sayAfter,info:!!it.w})})};
R.type=(it,box)=>{
  box.innerHTML=`${it.q}${it.audio?audioBtns(it.say,true):""}<form class="ansf" id="tform"><input id="tans" data-kbd="1" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(it.ph||(it.w&&it.w.w.a?"e.g. der Tisch":"Type your answer…"))}">${kbdHtml}
    <div class="row"><button type="button" class="ibtn" data-t="hint">Hint</button><button type="button" class="ibtn" data-t="idk">Don't know</button><button class="prim">Check</button></div></form><div class="small center" id="thint"></div>`;
  bindKbd(box);if(it.say){bindAudio(box,it.say);setTimeout(()=>speak(it.say.text),300)}
  const inp=document.getElementById("tans");setTimeout(()=>inp.focus({preventScroll:true}),60);
  const expect=()=>it.w?V.term(it.w.w):(it.ans?it.ans[0]:"");
  box.querySelector('[data-t="hint"]').onclick=()=>{const e=expect();document.getElementById("thint").innerHTML=e?`Starts with: <b>${esc(e.slice(0,Math.min(e.length,(it.w&&it.w.w.a?it.w.w.a.length+1:0)+2)))}…</b> (${e.length} characters)`:"Listen again carefully."};
  box.querySelector('[data-t="idk"]').onclick=()=>{inp.value="";submit(true)};
  const submit=(gaveUp)=>{if(it.answered)return;const v=inp.value;
    if(it.check){const ok=!gaveUp&&it.check(v);inp.classList.add(ok?"right":"wrong");answer(it,ok,(ok?"":`You wrote: <b>${esc(v||"(empty)")}</b><br>`)+(it.after||""),{say:it.sayAfter||(it.say&&it.say.text),override:!gaveUp});return}
    if(it.w&&it.art){
      // Number entries are stored as digits (16) with the German word in m (sechzehn): accept the German word.
      const numW=/^[\d.,\s]+$/.test(it.w.w.w)&&!!it.w.w.m&&/^[A-Za-zÄÖÜäöüß]+$/.test(it.w.w.m);
      const r=numW?{ok:v.trim().toLowerCase()===it.w.w.m.toLowerCase(),msg:"",near:false,_word:it.w.w.m}:V.check(v,it.w.w,!!it.w.w.a);inp.classList.add(r.ok?"right":"wrong");answer(it,r.ok,(r.ok?"":`Answer: <b>${r._word?esc(r._word):V.termHtml(it.w.w)}</b>. `)+(r.msg||""),{say:V.term(it.w.w),override:!gaveUp&&!r.ok&&r.near});return}
    const r=gaveUp?{v:"bad"}:cmp(v,it.ans),ok=r.v==="ok";inp.classList.add(ok?"right":"wrong");
    answer(it,ok,(ok?"":`You wrote: <b>${esc(v||"(empty)")}</b> ${cmpMsg(r)}<br>`)+(it.after||`Answer: <b>${esc(it.ans[0])}</b>`),{say:it.sayAfter,override:!gaveUp,info:false})};
  document.getElementById("tform").onsubmit=e=>{e.preventDefault();submit(false)}};
R.fill=(it,box)=>{
  let b=0;const html=esc(it.sent).replace(/___/g,()=>`<input class="blank" data-b="${b}" data-kbd="1" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:${Math.max(5,(it.ans[b++]||"").length+2)}ch" aria-label="Blank">`);
  box.innerHTML=`<p class="qlabel">Fill in the gap</p><div class="cloze">${html}</div>${it.say?audioBtns(it.say,true):""}${it.tr?`<div class="small center" style="opacity:.55;margin:4px 0">${esc(it.tr)}</div>`:""}${it.hint?`<div class="small center">${esc(it.hint)}</div>`:""}
    <form id="tform">${kbdHtml}<div class="row"><button type="button" class="ibtn" data-t="hint">Hint</button><button class="prim">Check</button></div></form><div class="small center" id="thint"></div>`;
  bindKbd(box);if(it.say){bindAudio(box,it.say);setTimeout(()=>speak(it.say.text),300)}const ins=[...box.querySelectorAll(".blank")];setTimeout(()=>ins[0]&&ins[0].focus({preventScroll:true}),60);
  ins.forEach(i=>i.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();document.getElementById("tform").requestSubmit()}});
  ins.forEach(i=>i.oninput=()=>autoCheck(ins,it.ans));
  box.querySelector('[data-t="hint"]').onclick=()=>{document.getElementById("thint").innerHTML="Starts with: "+it.ans.map(a=>`<b>${esc(a.slice(0,1))}…</b>`).join(", ")};
  document.getElementById("tform").onsubmit=e=>{e.preventDefault();if(it.answered)return;let all=true;const msgs=[];
    ins.forEach((inp,i)=>{const r=cmp(inp.value,[it.ans[i]]),ok=r.v==="ok";inp.classList.add(ok?"right":"wrong");if(!ok){all=false;const m=cmpMsg(r);if(m)msgs.push(m)}});
    const full=it.sent.split("___").map((p,i)=>p+(i<it.ans.length?`<b>${esc(it.ans[i])}</b>`:"")).join("");
    const right=all?"":`<div class="small">Correct answer: <b>${it.ans.map(esc).join(" / ")}</b></div>`;
    answer(it,all,`${right}Correct sentence: ${full}${msgs.length?"<br>"+msgs.join("<br>"):""}`,{override:true,say:((it.say&&it.say.text)||it.sent.split("___").map((p,i)=>p+(it.ans[i]||"")).join("")).replace(/\(.*?\)/g,"")})}};
R.cloze=(it,box)=>{
  const w=it.w.w;let parts=w.ex.split(/\[(.+?)\]/);
  // If a possessive sits right before the bracketed noun (Mein [Onkel]), blank both the possessive and the noun.
  const POSS=/^(mein|meine|meinen|meinem|meiner|meins|dein|deine|deinen|deinem|deiner|sein|seine|seinen|seinem|seiner|ihr|ihre|ihren|ihrem|ihrer|unser|unsere|unseren|unserem|unserer|euer|eure|euren|eurem|eurer)$/i;
  if(parts.length===3){const pre=parts[0],idx=pre.search(/\S+\s*$/),tok=idx>=0?pre.slice(idx).trim():"";
    if(tok&&POSS.test(tok)){parts=[pre.slice(0,idx),tok,pre.slice(idx+tok.length),parts[1],parts[2]]}
    // Noun after an article (ein/einen/der…): the learner types the article together with the noun.
    else if(tok&&/^(ein|eine|einen|einem|einer|eines|kein|keine|keinen|keinem|keiner|der|die|das|den|dem|des)$/i.test(tok)){parts=[pre.slice(0,idx),tok+" "+parts[1],parts[2]]}}
  const blanks=parts.filter((_,i)=>i%2);let b=0;
  box.innerHTML=`<p class="qlabel">Fill in the missing word</p><div class="cloze">${parts.map((p,i)=>i%2?`<input class="blank" data-b="${b++}" data-kbd="1" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:${Math.max(5,p.length+2)}ch" aria-label="Blank">`:esc(p)).join("")}</div>
    <div class="small center">${esc(w.exv||"")}</div><div class="small center">Hint: <b>${esc(w.m)}</b>${w.t==="v"?" – remember to conjugate the verb":""}</div>
    <form id="tform">${kbdHtml}<div class="row"><button type="button" class="ibtn" data-t="hint">First letter</button><button class="prim">Check</button></div></form><div class="small center" id="thint"></div>`;
  bindKbd(box);const ins=[...box.querySelectorAll(".blank")];setTimeout(()=>ins[0]&&ins[0].focus({preventScroll:true}),60);
  ins.forEach(i=>i.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();document.getElementById("tform").requestSubmit()}});
  ins.forEach(i=>i.oninput=()=>autoCheck(ins,blanks));
  box.querySelector('[data-t="hint"]').onclick=()=>{document.getElementById("thint").innerHTML="Starts with: "+blanks.map(x=>`<b>${esc(x[0])}…</b> (${x.length})`).join(", ")};
  document.getElementById("tform").onsubmit=e=>{e.preventDefault();if(it.answered)return;let all=true;const msgs=[];
    ins.forEach((inp,i)=>{const r=cmp(inp.value,[blanks[i]]),ok=r.v==="ok";inp.classList.add(ok?"right":"wrong");if(!ok){all=false;msgs.push(`You wrote: <b>${esc(inp.value||"(empty)")}</b> ${cmpMsg(r)}`)}});
    const info=V.explainForm(w,blanks.join(" "));
    answer(it,all,info.html+(msgs.length?"<br>"+msgs.join("<br>"):""),{say:w.ex.replace(/[\[\]]/g,""),override:true})}};
R.order=(it,box)=>{
  const target=it.l[1].split(/\s+/);let tiles=target.map((t,i)=>({t,i}));do{tiles=shuffle(tiles)}while(tiles.length>2&&tiles.every((x,i)=>x.i===i));
  const sel=[];
  const draw=()=>{box.innerHTML=`<p class="qlabel">Put the words in the correct order</p><div class="small center">${esc(it.l[2])}</div>
    <div class="tans">${sel.map((x,j)=>`<button class="tile on" data-s="${j}">${esc(x.t)}</button>`).join("")||'<span class="small">Tap the words below in order…</span>'}</div>
    <div class="tiles">${tiles.map((x,j)=>sel.includes(x)?"":`<button class="tile" data-p="${j}">${esc(x.t)}</button>`).join("")}</div>
    <div class="row"><button class="ibtn" data-t="clr">Clear</button><button class="prim" data-t="chk" ${sel.length===tiles.length?"":"disabled"}>Check</button></div>`;
    box.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{sel.push(tiles[+b.dataset.p]);draw()});
    box.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{sel.splice(+b.dataset.s,1);draw()});
    box.querySelector('[data-t="clr"]').onclick=()=>{sel.length=0;draw()};
    box.querySelector('[data-t="chk"]').onclick=()=>{const ok=fold(sel.map(x=>x.t).join(" "))===fold(target.join(" "));
      box.querySelector(".tans").classList.add(ok?"right":"wrong");answer(it,ok,`Correct sentence: <b>${esc(it.l[1])}</b>`,{say:it.l[1]})}};
  draw()};
async function micRun(btn,target,onDone,live,extra={}){
  if(busyMic){window.appScoreStop&&appScoreStop();return}
  if(!window.appScore){onDone(null,new Error("This device does not support speech recognition."));return}
  busyMic=true;btn.classList.add("on");const lbl=btn.innerHTML;btn.innerHTML="⏳ Waiting for the mic…";
  const old=document.getElementById("tres");if(old)old.innerHTML="";   // clear errors/results from the last read
  if(live)live.innerHTML="";const lv=live?liveBind(live):null;
  try{const r=await appScore(target,{...extra,onReady:()=>{if(!busyMic)return;btn.innerHTML="⏹ Listening… tap to stop & score";lv&&lv.ready()},
      onInterim:s=>{if(busyMic&&lv)lv.interim(s)},onLevel:v=>{lv&&lv.level(v)},
      onProcessing:()=>{btn.innerHTML="⏳ Scoring…";lv&&lv.processing()}});
    if(live)live.innerHTML="";onDone(r,null)}
  catch(e){if(live)live.innerHTML=lv&&lv.text?heardHtml(lv.text,"🎧 Recognised:"):"";if(!(e&&e.cancelled))onDone(null,e)}
  finally{busyMic=false;btn.classList.remove("on");btn.innerHTML=lbl;const l=live&&live.querySelector(".lvl");if(l)l.remove()}}
R.speak=(it,box)=>{
  const long=it.text.split(/\s+/).length>3;let best=null;
  box.innerHTML=`<p class="qlabel">${it.label||"Read aloud"}</p>${it.ctx?`<div class="tctx"><span class="tsp">${esc(it.ctx[0])}:</span> ${esc(it.ctx[1])} <button class="spk sm" data-t="ctx">🔊</button></div>`:""}
    <div class="qbig${long?" tlong":""}">${esc(it.text)}</div>${it.sub?`<div class="small center">${it.sub}</div>`:""}
    <div class="row"><button class="ibtn" data-t="play">🔊 Listen</button><button class="ibtn" data-t="slow">🐢</button></div>
    <div class="row"><button class="trybtn" data-t="mic">🎤 Read</button><button class="ibtn" data-t="skip">Skip</button></div>
    <div class="small center">When you finish reading, tap 🎤 again to stop and score.</div><div class="small center tlive"></div><div class="tryres" id="tres"></div>`;
  bindAudio(box,{text:it.text});
  const c=box.querySelector('[data-t="ctx"]');if(c)c.onclick=()=>playLines([it.ctx]);
  if(it.ctx)setTimeout(()=>playLines([it.ctx]),250);
  box.querySelector('[data-t="skip"]').onclick=()=>{if(it.answered)return;it.answered=true;nextItem()};
  box.querySelector('[data-t="mic"]').onclick=e=>micRun(e.currentTarget,it.text,(r,err)=>{
    const res=document.getElementById("tres");if(!res)return;
    if(err){res.innerHTML=`<div class="tryerr">⚠️ ${esc(err.message||err)}</div><div class="row"><button class="ibtn" data-t="selfok">✓ I read it</button><button class="ibtn" data-t="selfno">✗ Not quite</button></div>`;
      res.querySelector('[data-t="selfok"]').onclick=()=>answer(it,true,"",{direct:true,toast:"✅ Recorded: self-rated as passed"});res.querySelector('[data-t="selfno"]').onclick=()=>answer(it,false,"",{direct:true,toast:"❌ Recorded: not quite — will review later"});return}
    if(!best||r.pct>best.pct)best=r;const j=judge(r,kindOf(it.text));if(j.ok)it.passed=true;
    res.innerHTML=V.renderTry(r)+fluHtml(r)+verdictHtml(j,j.ok);
    if(!it.answered){const ok=!!it.passed;
      res.insertAdjacentHTML("beforeend",`<div class="row stickynext"><button class="prim${ok?"":" soft"}" id="tdone">${ok?`✅ Passed · Next →`:"Skip, next →"}</button></div>`);
      document.getElementById("tdone").onclick=()=>answer(it,ok,"",{direct:true,toast:ok?`✅ Passed · ${best.pct}%`:`❌ Not passed (best ${best.pct}%) — recorded for review`})}
  },box.querySelector(".tlive"))};
/* ---------- Chấm nghiêm (Azure) ----------
   word: ≥80%, không từ nào dưới 60, phải đúng hết các từ
   sent: như trên + trôi chảy ≥65, không ngắt >1 giây giữa câu
   passage: ≥75%, đúng ≥90% số từ, trôi chảy ≥70, tốc độ ≥70 từ/phút, ngắt giữa câu rất ít, ít từ yếu */
function judge(r,kind){
  const why=[];
  if(r.mode!=="azure"){const thr=kind==="passage"?75:70;if(r.pct<thr)why.push(`needs at least ${thr}%`);
    return{ok:!why.length,why,note:"Free mode only knows what the recogniser heard, it cannot score individual sounds. For strict scoring, enter an Azure key in ⚙."}}
  const W=r.words||[],sc=r.scores||{},P=kind==="passage";
  const thr=P?75:80;if(r.pct<thr)why.push(`overall score needs ≥ ${thr}% (you: ${r.pct}%)`);
  const right=sc["Đúng từ"]??sc["Đầy đủ"];
  if(right!=null&&right<(P?90:100))why.push(P?`say at least 90% of the words correctly (you: ${Math.round(right)}%)`:"you must say all the words, correctly");
  const weak=W.filter(w=>w.acc<60),maxWeak=P?Math.max(1,Math.floor(W.length/12)):0;
  if(weak.length>maxWeak)why.push(`words not yet good enough (under 60): ${weak.slice(0,5).map(w=>`<b>${esc(w.w)}</b> ${w.acc}`).join(", ")}${weak.length>5?"…":""}`);
  const fl=sc["Trôi chảy"];
  if(kind!=="word"&&fl!=null&&fl<(P?70:65))why.push(`fluency needs ≥ ${P?70:65} (you: ${Math.round(fl)})`);
  if(r.flu&&kind!=="word"){const lim=P?Math.max(1,Math.floor(W.length/25)):0;
    if(r.flu.mid>lim)why.push(`${r.flu.mid} pauses mid-sentence (max ${lim}) — speak smoothly, pause only at full stops and commas`);
    if(P&&r.flu.wpm&&r.flu.wpm<70)why.push(`a bit slow: ${r.flu.wpm} words/min (need ≥ 70)`)}
  return{ok:!why.length,why}}
const kindOf=t=>t.split(/\s+/).length<=3?"word":"sent";
function fluHtml(r){if(!r||!r.flu)return"";const f=r.flu;
  return `<div class="tflu"><span>⏱ <b>${f.wpm||"–"}</b> words/min</span><span>⏸ Pauses mid-sentence: <b>${f.mid}</b></span><span>Longest: <b>${f.longest}s</b></span></div>`}
function verdictHtml(j,passed){
  if(passed)return `<div class="tverd good">✅ <b>Passed!</b> To do even better, tap 🎤 and say it again.</div>`;
  return `<div class="tverd bad"><b>Not passed yet:</b><ul>${j.why.map(x=>`<li>${x}</li>`).join("")}</ul>${j.note?`<div class="small">${j.note}</div>`:""}<div class="small">Listen to the model 🔊, copy the intonation, then tap 🎤 and try again.</div></div>`}
const pclean=t=>String(t).replace(/[„“”"]/g,"").replace(/…/g,"").replace(/\s+–\s+/g,", ").replace(/\s+/g," ").trim();
/* Nói cả đoạn: nhìn chữ Đức, hoặc chỉ nhìn tiếng Việt (nói thuộc lòng) */
R.passage=(it,box)=>{
  const L=it.lines,target=L.map(l=>pclean(l[1])).join(" ");let mode="read",best=null,passed=false,starred=false;
  const say=L.map(l=>[l[0],l[1]]);
  const draw=()=>{
    box.innerHTML=`<p class="qlabel">${it.label}</p>
      <div class="pmodes"><button class="chip" aria-pressed="${mode==="read"}" data-m="read">📖 Read the German</button><button class="chip" aria-pressed="${mode==="vi"}" data-m="vi">🇻🇳 Only the Vietnamese</button></div>
      <div class="ptext">${L.map((l,i)=>`<div class="pline" data-i="${i}">${l[0]&&!isText(l[0])?`<span class="tsp">${esc(l[0])}:</span> `:""}${mode==="vi"?`<span class="pvi">${esc(l[2]||"")}</span>`:`<span class="pde">${esc(l[1])}</span>`}</div>`).join("")}</div>
      <div class="row"><button class="ibtn" data-t="playall">🔊 Listen to all</button><button class="ibtn" data-t="slowall">🐢</button></div>
      <div class="row"><button class="trybtn" data-t="mic">🎤 Say all</button><button class="ibtn" data-t="skip">Skip</button></div>
      <div class="small center">${mode==="vi"?"Look at the Vietnamese and say it in German — the final goal: say it from memory, fluently.":"Say it in one go, without reading the character names."} When you finish, tap 🎤 to stop and score.</div>
      <div class="small center tlive"></div><div class="tryres" id="tres"></div>`;
    box.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{if(busyMic)return;mode=b.dataset.m;draw()});
    const hl=i=>box.querySelectorAll(".pline").forEach((e,k)=>e.classList.toggle("on",k===i));
    box.querySelector('[data-t="playall"]').onclick=()=>playLines(say,false,hl);
    box.querySelector('[data-t="slowall"]').onclick=()=>playLines(say,true,hl);
    box.querySelector('[data-t="skip"]').onclick=()=>{if(it.answered)return;it.answered=true;nextItem()};
    box.querySelector('[data-t="mic"]').onclick=e=>{stopPlay();micRun(e.currentTarget,target,(r,err)=>{
      const res=document.getElementById("tres");if(!res)return;
      if(err){res.innerHTML=`<div class="tryerr">⚠️ ${esc(err.message||err)}</div>`;if(!it.answered)res.insertAdjacentHTML("beforeend",`<div class="row stickynext"><button class="prim soft" id="tdone">Skip, next →</button></div>`);
        const d=document.getElementById("tdone");if(d)d.onclick=()=>answer(it,false,"",{direct:true});return}
      const j=judge(r,"passage");if(j.ok){passed=true;if(mode==="vi")starred=true}
      if(!best||r.pct>best.pct)best=r;
      res.innerHTML=passageResult(r,L)+verdictHtml(j,j.ok)+
        (passed&&mode==="read"&&it.final?`<div class="small center">⭐ Now try the <b>🇻🇳 Only the Vietnamese</b> mode to say it from memory.</div>`:"");
      if(it.onResult)it.onResult(r,j,mode);
      if(it.final&&!RUN.quick&&!RUN.course){const ks=S.kits[RUN.k.n]=S.kits[RUN.k.n]||{steps:{},best:{}};const f=ks.flu||{};
        ks.flu={best:Math.max(f.best||0,j.ok?r.pct:0),star:!!(f.star||starred),tries:(f.tries||0)+1};saveS()}
      if(!it.answered){res.insertAdjacentHTML("beforeend",`<div class="row stickynext"><button class="prim${passed?"":" soft"}" id="tdone">${passed?`${starred?"⭐":"✅"} Next →`:"Skip, next →"}</button></div>`);
        document.getElementById("tdone").onclick=()=>answer(it,passed,"",{direct:true,toast:passed?`${starred?"⭐ Whole text from memory!":"✅ Whole text fluent!"}`:`❌ Not passed (best ${best?best.pct:0}%) — recorded for review`})}
    },box.querySelector(".tlive"),{passage:true})}};
  draw()};
function passageResult(r,L){
  const cls=v=>v>=80?"ok":v>=60?"mid":"bad";let k=0;
  const text=r.words&&r.words.length?L.map(l=>`<div class="pline">${pclean(l[1]).split(/\s+/).map(t=>{if(!/[\p{L}\d]/u.test(t))return esc(t);const w=r.words[k++];return `<span class="${w?cls(w.acc):"bad"}" title="${w?w.acc:0}">${esc(t)}</span>`}).join(" ")}</div>`).join(""):`<div>${r.targetHtml||""}</div>`;
  const c=r.pct>=85?"good":r.pct>=60?"mid":"bad",col={good:"var(--green)",mid:"var(--orange)",bad:"var(--red)"}[c];
  const weak=(r.words||[]).filter(w=>w.acc<70).slice(0,6);
  return `<div class="tryv ${c}">Whole text<span class="trypct">${r.pct}%</span></div><div class="meter"><i style="width:${r.pct}%;background:${col}"></i></div>
    <div class="tryterm ptry">${text}</div>
    ${r.scores&&window.scoreHelpHtml?scoreHelpHtml(r):""}${fluHtml(r)}
    ${weak.length&&window.phFeedbackHtml?`<div class="small">Words to practise:</div>`+weak.map(w=>phFeedbackHtml(w)).join(""):weak.length?`<div class="small">Words to practise:</div>`+weak.map(w=>`<div class="tryph"><b>${esc(w.w)}</b>${window.ipaFor&&ipaFor(w.w)&&!ipaFor(w.w).includes("…")?` <span class="ipa-in">/${esc(ipaFor(w.w))}/</span>`:""} · ${w.acc}<br>${(w.ph||[]).map(x=>`<span class="ph ${x.s>=80?"g":x.s>=60?"o":"r"}">${esc(x.p)} ${x.s}</span>`).join("")}</div>`).join(""):""}
    ${r.heard?`<div class="small">Recognised as: <i>${esc(r.heard)}</i></div>`:""}${r.note?`<div class="small">${r.note}</div>`:""}${window.recRowHtml?recRowHtml({...r,target:null}):""}`}
R.answer=(it,box)=>{
  const [q,model,kw,hint]=it.s,target=model.split(" / ")[0].replace(/…/g," ").replace(/\s+/g," ").trim();
  const NEED=3;it.streak=it.streak||0;
  box.innerHTML=`<p class="qlabel">Answer out loud</p>${hint?`<div class="tnote small">${esc(hint)}</div>`:""}<div class="qbig tlong">${esc(q)}</div>
    <div class="row"><button class="ibtn" data-t="play">🔊 Listen to the question</button><button class="ibtn" data-t="slow">🐢</button></div>
    <div class="row"><button class="trybtn" data-t="mic">🎤 Answer</button><button class="ibtn" data-t="model">See model answer</button></div>
    <div class="small center">When you finish, tap 🎤 again to stop. You need <b>${NEED} fluent attempts in a row</b> to pass this item.</div><div class="small center tlive"></div><div id="tres"></div>`;
  bindAudio(box,{text:q.replace(/\(.*?\)/g,"")});setTimeout(()=>speak(q.replace(/\(.*?\)/g,"")),250);
  const finish=ok=>{if(it.answered)return;answer(it,ok,ok?"3 fluent attempts in a row. 👍":"Skipped — recorded for review.")};
  const tTargets=r=>(r&&r.words||[]).filter(w=>/t/i.test(w.w));
  const showModel=(heard,chk,att)=>{const res=document.getElementById("tres");
    const tHtml=att&&att.r&&att.r.words&&att.r.words.length&&window.phFeedbackHtml
      ?`<div class="small">Sound <b>t</b> in the sentence (scored per sound):</div>${tTargets(att.r).length?tTargets(att.r).map(w=>phFeedbackHtml(w)).join(""):`<div class="small">This sentence has no t sound to score.</div>`}`
      :(att&&att.r&&att.r.mode!=="azure"?`<div class="small">Free mode only hears the words, it cannot score the t sound. Enter an Azure key in ⚙ to score it.</div>`:"");
    res.innerHTML=`${heard!=null?`<div class="tryres"><div class="small">Heard:</div><div><b>${esc(heard||"(nothing heard)")}</b></div>${chk?`<div class="kwl">${chk.res.map(r=>`<span class="${r.ok?"ok":"no"}">${r.ok?"✓":"✗"} ${esc(r.g.split("/")[0])}</span>`).join("")}</div>`:""}</div>`:""}
      ${att?`<div class="tryv ${att.good?"good":"bad"}">${att.good?"✅":"❌"} Attempt ${Math.min(it.streak,NEED)}/${NEED} ${att.good?"fluent":"not passed — try again"}</div>`:""}
      ${tHtml}
      <div class="tmodel winfo"><div class="small">Model sentence:</div><div><b>${esc(model)}</b> <button class="spk sm" data-say="${esc(target)}" aria-label="Listen to the model">🔊</button><button class="spk sm trymic" data-tryread="${esc(target)}" aria-label="Try reading the model">🎤</button></div><div class="tryres"></div></div>`;
    if(it.answered)return;
    if(att&&att.good&&it.streak>=NEED)return finish(true);
    const row=document.createElement("div");row.className="row";row.innerHTML=`<button class="ibtn" data-t="skipq">Skip this one</button>`;res.appendChild(row);
    row.querySelector('[data-t="skipq"]').onclick=()=>finish(false)};
  box.querySelector('[data-t="model"]').onclick=()=>showModel(null,null,null);
  box.querySelector('[data-t="mic"]').onclick=e=>{const btn=e.currentTarget;
    micRun(btn,target,(r,err)=>{if(err){showModel(null,null,null);const res=document.getElementById("tres");res.insertAdjacentHTML("afterbegin",`<div class="tryerr">⚠️ ${esc(err.message||err)}</div>`);return}
      const chk=kwCheck(r.heard||"",kw);
      const j=r.mode==="azure"?judge(r,"sent"):null;
      const good=j?j.ok:chk.ok;
      it.streak=good?it.streak+1:0;
      showModel(r.heard,chk,{r,good});
      const res=document.getElementById("tres");if(res&&!it.answered){if(window.recRowHtml)res.insertAdjacentHTML("beforeend",recRowHtml({...r,target:null}));if(j&&!j.ok)res.insertAdjacentHTML("beforeend",`<div class="small">Not passed: ${j.why.join("; ")}</div>`)}},box.querySelector(".tlive"))}};
R.write=(it,box)=>{
  const [q,model,kw]=it.wq;
  box.innerHTML=`<p class="qlabel">Write</p><div class="tnote">${esc(q)}</div><textarea id="tw" data-kbd="1" rows="4" autocapitalize="sentences" spellcheck="false" placeholder="Write in German…"></textarea>${kbdHtml}
    <div class="row"><button class="ibtn" data-t="model">See model</button><button class="prim" data-t="chk">Check</button></div>`;
  bindKbd(box);const ta=document.getElementById("tw");setTimeout(()=>ta.focus({preventScroll:true}),60);
  const done=(shown)=>{const v=ta.value.trim(),chk=kwCheck(v,kw);it.userText=v;
    const mdl=`<div class="tmodel"><div class="small">Model:</div><div><b>${esc(model)}</b> <button class="spk sm" data-say="${esc(model.replace(/…/g," "))}" aria-label="Listen to the model">🔊</button></div></div>`;
    if(!v&&!shown){ta.focus();return}
    // kiểm tra chính tả trước khi chấm: còn lỗi thì báo từng từ, cho sửa rồi kiểm tra lại (không cho qua khi còn lỗi)
    const sp=!shown&&v&&window.deSpell?deSpell(v):[];let old=box.querySelector(".pspell");if(old)old.remove();
    if(sp.length&&!it._spellSkip){window.SFX&&SFX.bad();const el=document.createElement("div");el.className="pspell";
      el.innerHTML=`<b>✏️ ${sp.length} spelling mistake(s) — fix them and tap Check again</b>${sp.map(x=>`<div><s>${esc(x.from)}</s> → <b>${esc(x.to)}</b>${window.ipaFor&&ipaFor(x.to)?` <span class="ipa-in">/${esc(ipaFor(x.to))}/</span>`:""} <span class="small">· ${esc(x.why)}</span></div>`).join("")}
        <div class="row"><button class="ibtn mini" data-t2="fix">Fix for me</button><button class="ibtn mini" data-t2="skip">I'm sure it's correct</button></div>`;
      ta.before(el);it._spellErr=(it._spellErr||0)+1;
      el.querySelector('[data-t2="fix"]').onclick=()=>{let t=ta.value;for(const x of sp)t=t.replace(new RegExp("(^|[^\\p{L}])"+x.from.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"(?![\\p{L}])","gu"),(m,p1)=>p1+x.to);ta.value=t;el.remove();ta.focus()};
      el.querySelector('[data-t2="skip"]').onclick=()=>{it._spellSkip=true;el.remove();done(false)};return}
    if(chk&&v){answer(it,chk.ok,`<div class="kwl">${chk.res.map(r=>`<span class="${r.ok?"ok":"no"}">${r.ok?"✓":"✗"} ${esc(r.g.split("/")[0])}</span>`).join("")}</div>${chk.ok?"All the key points are there. 👍":"Some points are missing — compare with the model."}${mdl}`,{info:false,override:!chk.ok});return}
    const box2=document.createElement("div");box2.innerHTML=mdl+`<div class="row"><button class="ibtn" data-t="selfok">✓ I wrote it correctly</button><button class="ibtn" data-t="selfno">✗ Not quite</button></div>`;
    box.appendChild(box2);box.querySelector('[data-t="chk"]').disabled=true;box.querySelector('[data-t="model"]').disabled=true;
    box2.querySelector('[data-t="selfok"]').onclick=()=>{box2.remove();answer(it,true,mdl,{info:false})};
    box2.querySelector('[data-t="selfno"]').onclick=()=>{box2.remove();answer(it,false,mdl,{info:false})}};
  box.querySelector('[data-t="chk"]').onclick=()=>done(false);
  box.querySelector('[data-t="model"]').onclick=()=>{if(kw){answer(it,false,`<div class="tmodel"><div class="small">Model:</div><div><b>${esc(model)}</b> <button class="spk sm" data-say="${esc(model.replace(/…/g," "))}" aria-label="Listen to the model">🔊</button></div></div>`,{info:false})}else done(true)}};
R.listenq=(it,box)=>{
  const x=it.x,q=it.q,opts=it._opts=shuffleOpts(q.slice(1));
  box.innerHTML=`<p class="qlabel">${it.title?esc(it.title)+" · ":""}Listen to the dialogue and answer</p>
    <div class="tplayer"><button class="prim big2" data-t="pl">▶ Nghe</button></div><div class="small center" id="tnow"></div>
    <div class="tq2">${esc(q[0])}</div><div class="mcopts">${opts.map((o,i)=>`<button class="mco" data-o="${i}">${esc(o)}</button>`).join("")}</div>`;
  const now=document.getElementById("tnow");const play=slow=>playLines(x.d,slow,i=>{if(now)now.textContent=i<0?"":`🔈 ${i+1}/${x.d.length}`});
  box.querySelector('[data-t="pl"]').onclick=()=>play(false);
  if(it.first)setTimeout(()=>play(false),300);
  box.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{if(it.answered)return;const ok=opts[+b.dataset.o]===q[1];b.classList.add(ok?"right":"wrong");
    if(!ok)box.querySelectorAll("[data-o]").forEach((y,i)=>{if(opts[i]===q[1])y.classList.add("right")});
    answer(it,ok,`<details class="tdet"${ok?"":" open"}><summary>See the dialogue</summary>${textHtml(x,{showVi:true})}</details>`,{info:false})})};
function shuffleOpts(o){const fixed=o.every(v=>/^(Richtig|Falsch|Ja|Nein)$/.test(v));return fixed?o.slice().sort((a,b)=>["Richtig","Ja","Falsch","Nein"].indexOf(a)-["Richtig","Ja","Falsch","Nein"].indexOf(b)):shuffle(o)}
R.read=(it,box)=>{
  box.innerHTML=`<p class="qlabel">Read the ${it.x.d.some(l=>!isText(l[0]))?"dialogue":"text"} — tap any word to look up its meaning</p>${textHtml(it.x)}
    <div class="row"><button class="ibtn" data-t="vi">Show / hide translation</button><button class="ibtn" data-t="all">🔊 Listen to the whole text</button></div>${nextBtn("Done reading →")}`;
  box.querySelector('[data-t="vi"]').onclick=()=>box.querySelector(".ttext").classList.toggle("showvi");
  box.querySelector('[data-t="all"]').onclick=()=>playLines(it.x.d,false);
  box.querySelectorAll(".tde [data-say]").forEach(b=>b.onclick=e=>{e.stopPropagation();const li=+b.closest(".tline").dataset.li;playLines([it.x.d[li]])});
  bindNext()};
R.readq=(it,box)=>{
  const q=it.q,opts=it._opts=shuffleOpts(q.slice(1));
  box.innerHTML=`<details class="tdet" open><summary>Text</summary>${textHtml(it.x)}</details><div class="tq2">${esc(q[0])}</div><div class="mcopts">${opts.map((o,i)=>`<button class="mco" data-o="${i}">${esc(o)}</button>`).join("")}</div>`;
  box.querySelectorAll(".tde [data-say]").forEach(b=>b.onclick=e=>{e.stopPropagation();const li=+b.closest(".tline").dataset.li;playLines([it.x.d[li]])});
  box.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{if(it.answered)return;const ok=opts[+b.dataset.o]===q[1];b.classList.add(ok?"right":"wrong");
    if(!ok)box.querySelectorAll("[data-o]").forEach((y,i)=>{if(opts[i]===q[1])y.classList.add("right")});
    box.querySelector(".ttext").classList.add("showvi");answer(it,ok,ok?"":"Re-read the translation above to see where the answer is.",{info:false})})};
R.dict=(it,box)=>{
  box.innerHTML=`<p class="qlabel">Listen and write the whole sentence</p>${audioBtns({text:it.text},true)}
    <form id="tform"><textarea id="tans" data-kbd="1" rows="2" autocapitalize="sentences" spellcheck="false" placeholder="Write what you hear…"></textarea>${kbdHtml}
    <div class="row"><button type="button" class="ibtn" data-t="idk">Didn't catch it</button><button class="prim">Check</button></div></form>`;
  bindKbd(box);bindAudio(box,{text:it.text});setTimeout(()=>speak(it.text),300);
  const ta=document.getElementById("tans");setTimeout(()=>ta.focus({preventScroll:true}),60);
  ta.onkeydown=e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();document.getElementById("tform").requestSubmit()}};
  const check=(v)=>{const tw=fold(it.text).split(" ").filter(Boolean),hw=fold(v).split(" ").filter(Boolean),ok=lcsMatch(tw,hw),n=ok.filter(Boolean).length,p=Math.round(100*n/tw.length);
    let k=0;const html=it.text.split(/\s+/).map(w=>fold(w)?`<span class="${ok[k++]?"ok":"bad"}">${esc(w)}</span>`:esc(w)).join(" ");
    answer(it,p>=85,`<div class="tryterm" style="font-size:20px">${html}</div><div class="small">${n}/${tw.length} words correct (${p}%). Red words are where you spelled it wrong or left it out.</div>`,{info:false,override:p>=60&&p<85})};
  box.querySelector('[data-t="idk"]').onclick=()=>check("");
  document.getElementById("tform").onsubmit=e=>{e.preventDefault();if(!it.answered)check(ta.value)}};

/* ---------- Kết thúc một bước / cả kit ---------- */
function stepDone(){
  stopPlay();const st=RUN.steps[RUN.si],r=RUN.res[st],p=pct(r.r,r.n);
  if(RUN.course){RUN.course.onStep(st,p,r);S.days[day()]=(S.days[day()]||0)+1;saveS()}
  else if(!RUN.quick){const ks=S.kits[RUN.k.n]=S.kits[RUN.k.n]||{steps:{},best:{}};ks.steps[st]=p??100;ks.best[st]=Math.max(ks.best[st]??-1,p??100);ks.t=Date.now();
    S.days[day()]=(S.days[day()]||0)+1;saveS()}
  const last=RUN.si===RUN.steps.length-1;
  if(RUN.quick)return finish();
  root.innerHTML=`<div class="trun"><div class="vtop"><button class="ibtn" data-t="exit" aria-label="Exit">✕</button><div class="vtitle">${esc(RUN.title)}</div><span></span></div>
    <div class="card center"><div class="big">${STEP[st].i}</div><p>Finished <b>${STEP[st].t}</b>${p!=null?`: correct <b>${r.r}/${r.n}</b> (${p}%)`:""}.</p>
    <p class="small">${p==null?"":p>=90?pick(["Excellent! 🎉","Great stuff!","Very good, keep going!"]):p>=70?pick(["Pretty good!","Good! A few small mistakes left.","Fine, try a bit harder!"]):"Never mind — the wrong answers will come back in later kits."}</p>
    <div class="row">${last||RUN.only?`<button class="prim" data-t="fin">See summary</button>`:`<button class="prim" data-t="nstep">Next: ${STEP[RUN.steps[RUN.si+1]].i} ${STEP[RUN.steps[RUN.si+1]].t} →</button>`}</div>
    ${RUN.steps.length>1?`<div class="tjump"><div class="small">Or jump to another part of this lesson:</div><div class="row">${RUN.steps.map((s,i)=>i===RUN.si?"":`<button class="chip" data-t="jump" data-i="${i}">${STEP[s].i} ${STEP[s].t}${RUN.res[s]&&RUN.res[s].n?` · ${pct(RUN.res[s].r,RUN.res[s].n)}%`:RUN.res[s]?" ✓":""}</button>`).join("")}</div></div>`:""}</div>
    ${reviewHtml(st)}</div>`;
  window.scrollTo({top:0})}
function finish(){
  stopPlay();if(RUN.course){const run=RUN;RUN=null;run.course.onFinish(run);window.scrollTo({top:0});return}
  const k=RUN.k;
  if(k.wrongs){const left=(S.wrong||[]).length;RUN=null;root.innerHTML=`<div class="card center"><div class="big">🔁</div><p>Đã ôn xong. Còn <b>${left}</b> câu cần ôn lại.</p><div class="row"><button class="prim" data-t="home">Back to lessons</button></div></div>`;return}
  if(RUN.quick){const r=RUN.res.on;S.days[day()]=(S.days[day()]||0)+1;saveS();
    root.innerHTML=`<div class="card center"><div class="big">🔁</div><p>Quick review done: correct <b>${r.r}/${r.n}</b>.</p>${wrongHtml()}<div class="row"><button class="prim" data-t="home">Back to the Tutor page</button></div></div>`;RUN=null;window.scrollTo({top:0});return}
  const ks=S.kits[k.n]=S.kits[k.n]||{steps:{},best:{}};
  const allDone=stepsOf(k).every(s=>ks.steps[s]!=null||(s==="on"&&!dueWords(k.n,1).length));
  if(allDone&&!ks.done){ks.done=Date.now()}
  if(allDone&&S.cur===k.n)S.cur=Math.min(KITS.length,k.n+1);
  saveS();
  const rows=RUN.steps.map(s=>{const r=RUN.res[s];const p=r?pct(r.r,r.n):null;return `<div class="tsum"><span>${STEP[s].i} ${STEP[s].t}</span><span class="tmeter"><i style="width:${p??100}%;background:${p==null?"var(--line)":p>=80?"var(--green)":p>=60?"var(--orange)":"var(--red)"}"></i></span><b>${p==null?"–":p+"%"}</b></div>`}).join("");
  const F=ks.flu;const fluRow="";
  const tot=RUN.steps.reduce((a,s)=>a+(RUN.res[s]?RUN.res[s].r:0),0),n=RUN.steps.reduce((a,s)=>a+(RUN.res[s]?RUN.res[s].n:0),0),p=pct(tot,n);
  const nx=KITS[k.n];
  root.innerHTML=`<div class="vtop"><button class="ibtn" data-t="kit" data-n="${k.n}" aria-label="Back">‹</button><div class="vtitle">Summary of Kit ${k.n}</div><span></span></div>
    <div class="card center"><div class="big">${p==null?"✅":p>=90?"🏆":p>=70?"🎉":"💪"}</div><div class="score">${p==null?"Xong":p+"%"}</div><p>${esc(k.t)}</p>
      ${allDone&&k.n===KITS.length?"<p><b>Congratulations! You have completed LỘ TRÌNH UDEMY, all 7 units of the A1 recap. 🇩🇪</b></p>":allDone?"<p class='small'>You have finished this kit.</p>":"<p class='small'>Some steps are not done — reopen the kit to continue.</p>"}</div>
    <div class="card">${rows}${fluRow}</div>${wrongHtml()}${videosHtml(k,"📺 Finished — listen more on this topic")}
    <div class="row">${nx?`<button class="prim" data-t="kit" data-n="${nx.n}">Kit ${nx.n}: ${esc(nx.t)} →</button>`:""}<button class="ibtn" data-t="home">Tutor page</button></div>`;
  const stkN=streak();
  const cheer=allDone?`<p class="small">🔥 Streak: <b>${stkN}</b> ${stkN===1?"day":"days"} in a row</p>`:"";
  root.insertAdjacentHTML("beforeend",cheer?`<div class="card center">${cheer}</div>`:"");
  if(allDone&&k.n!==KITS.length)celebrate(p!=null&&p>=90?"🏆":"🎉");
  if(allDone&&p!=null&&p>=90)celebrate("⭐");
  RUN=null;window.scrollTo({top:0})}
// Short emoji rain when a kit is finished; purely decorative, removed after ~2.5 s.
function celebrate(icon){
  try{SFX.ok()}catch(e){}
  const layer=document.createElement("div");layer.className="confetti";layer.setAttribute("aria-hidden","true");
  for(let i=0;i<18;i++){const e=document.createElement("span");e.textContent=i%3?icon:"🎊";
    e.style.left=(Math.random()*100)+"%";e.style.animationDelay=(Math.random()*0.6)+"s";e.style.animationDuration=(1.6+Math.random()*0.8)+"s";layer.appendChild(e)}
  document.body.appendChild(layer);setTimeout(()=>layer.remove(),2800)}
function wrongHtml(){
  const ws=[...new Set(RUN.wrong.filter(it=>it.w).map(it=>it.w))];
  if(!ws.length)return RUN.wrong.length?`<div class="card"><p class="small">You got ${RUN.wrong.length} grammar / listening / reading items wrong. Redo the kit in a few days to remember better.</p></div>`:"";
  return `<div class="card"><div class="sgh" style="margin-top:0"><b>Words to review</b><span class="small">will come back in the Review part</span></div><div class="tchips">${ws.map(x=>`<button class="chip" data-lk2="${esc(x.w.w)}">${V.termHtml(x.w)}</button>`).join("")}</div></div>`}

/* ============ Trang chủ & trang kit ============ */
function streak(){let n=0;const d=new Date();if(!S.days[day(d)])d.setDate(d.getDate()-1);while(S.days[day(d)]){n++;d.setDate(d.getDate()-1)}return n}
function skillAvg(){const acc={};for(const [s] of SKILL)acc[s]={sum:0,n:0};
  for(const n in S.kits){const b=S.kits[n].best||{};for(const st in b){const key=st==="on"?"tu":st;if(acc[key]&&b[st]>=0){acc[key].sum+=b[st];acc[key].n++}}}
  const o={};for(const s in acc)o[s]=acc[s].n?Math.round(acc[s].sum/acc[s].n):null;return o}
const TIPS={dict:"Listen to the sentence, then type exactly what you hear. Use 🐢 when a sentence is fast, and replay it before you check.",nghe:"Listen to each dialogue twice: the first time for the gist, the second time tap 🐢 for slow listening. Then open “See the dialogue” and listen again while reading.",
  noi:"Speak aloud every day: role-play the dialogue and record your answers. Use 🔊 to hear the model, then copy the intonation.",
  doc:"Read slowly and tap unknown words to look them up. Re-read the text without looking at the translation.",
  tu:"Review words in the Vocabulary tab → “Review now”, and do the Review part before each kit.",
  ngu:"Read the grammar notes carefully, then write 3 sentences following the model before the exercises."};
function home(){
  RUN=null;stopPlay();
  const done=KITS.filter(k=>S.kits[k.n]&&S.kits[k.n].done).length,cur=KITS[(S.cur||1)-1],st=STAGES[cur.s-1],sk=skillAvg(),stk=streak();
  const known=Object.values(sk).filter(v=>v!=null);let weak=null;for(const [s] of SKILL)if(sk[s]!=null&&(weak==null||sk[s]<sk[weak]))weak=s;
  const P=V.getP(),due=allW().filter(x=>{const k=kitOfKey.get(x.s.id+"|"+x.w.w);const p=P[V.keyOf(x.s,x.w)];return k&&S.kits[k]&&p&&p.lv<3}).length;
  const open=home.open??cur.s;
  root.innerHTML=`<div class="vhero thero"><div><div class="big">${done}<small>/${KITS.length}</small></div><div class="small">kits done</div></div>
      <div class="vhero-r"><span class="small">Next up · stage ${cur.s}</span><b>Kit ${cur.n}: ${esc(cur.t)}</b><button class="prim" data-t="go" data-n="${cur.n}">${S.kits[cur.n]?"Continue":"Start"} →</button></div>${(S.wrong||[]).length?`<div class="row"><button class="ibtn" data-t="wrongs">🔁 Ôn lại ${S.wrong.length} câu đã sai</button></div>`:""}<div class="row"><button class="ibtn" data-t="mochi">🔁 Spaced review (Mochi-style)</button></div></div>
    <div class="card tcoach"><div class="sgh" style="margin-top:0"><b>👩‍🏫 Your tutor says</b><span class="small">${stk?`🔥 ${stk} day streak`:"Study one kit every day!"}</span></div>
      <p>${done?`You are at <b>stage ${cur.s}/${STAGES.length}: ${esc(st.t)}</b>. Goal of the stage: ${esc(st.g)}`:`Hello! <b>LỘ TRÌNH UDEMY</b> has <b>${KITS.length} kits</b> split into ${STAGES.length} stages, one for each unit of the A1 recap, so you absorb all of it. Each kit takes about 30–40 minutes and covers <b>listening and writing</b>.`}</p>
      ${weak&&known.length&&sk[weak]<85?`<p class="small">Skills to practise more: <b>${SKILL.find(s=>s[0]===weak)[1]} (${sk[weak]}%)</b>. ${TIPS[weak]}</p>`:""}
      <div class="row">${due?`<button class="ibtn" data-t="quick">🔁 Quick review: ${Math.min(10,due)} words to remember</button>`:""}<button class="ibtn" data-t="dict">🔍 Dictionary</button></div></div>
    ${known.length?`<div class="card"><div class="sgh" style="margin-top:0"><b>Skills</b><span class="small">average score of the kits done</span></div>${SKILL.map(([s,l])=>`<div class="tsum"><span>${l}</span><span class="tmeter"><i style="width:${sk[s]??0}%;background:${sk[s]==null?"var(--line)":sk[s]>=80?"var(--green)":sk[s]>=60?"var(--orange)":"var(--red)"}"></i></span><b>${sk[s]==null?"–":sk[s]+"%"}</b></div>`).join("")}</div>`:""}
    <div class="sgh"><b>Stages</b><span class="small">tap a stage to see its kits</span></div>
    ${STAGES.map(s=>{const ks=KITS.filter(k=>k.s===s.n),nd=ks.filter(k=>S.kits[k.n]&&S.kits[k.n].done).length,nw=new Set(ks.filter(k=>!k.rv).flatMap(k=>k.w||[])).size;
      return `<div class="card tstage${open===s.n?" open":""}"><button class="tsh" data-t="stage" data-s="${s.n}"><span class="tsn">${s.n}</span><span class="tst"><b>${esc(s.t)}</b><span class="small">Kit ${ks[0].n}–${ks[ks.length-1].n} · ${nw} words · ${nd}/10 done</span></span><span class="pbar tsp"><i style="width:${nd*10}%"></i></span></button>
        ${open===s.n?`<p class="small">${esc(s.g)}</p><div class="tkits">${ks.map(k=>{const kk=S.kits[k.n],b=kk&&kk.best?Object.values(kk.best).filter(v=>v>=0):[],avg=b.length?Math.round(b.reduce((a,c)=>a+c,0)/b.length):null;
          return `<button class="tkit${kk&&kk.done?" done":kk?" part":""}${k.n===cur.n?" cur":""}${k.rv?" rv":""}" data-t="kit" data-n="${k.n}"><span class="tkn">${k.n}</span><span class="tkt">${esc(k.t)}</span><span class="small">${kk&&kk.done?"✓ "+(avg!=null?avg+"%":""):k.rv===2?"📝 mock exam":k.rv?"🔁 stage review":kk?"in progress":(k.w||[]).length+" words"}</span></button>`}).join("")}</div>`:""}</div>`}).join("")}`;
}
/* 📺 Video luyện nghe theo chủ đề kit (YouTube) */
function videosHtml(k,title){const D=window.KIT_VIDEOS;if(!D)return"";const ids=D.kit[k.n]||[];if(!ids.length)return"";
  const q=D.q[k.s];
  return `<div class="card"><div class="sgh" style="margin-top:0"><b>${title||"📺 More listening"}</b><span class="small">short, easy videos for beginners</span></div>
    <div class="vids">${ids.map(i=>{const [id,t,ch,lv]=D.v[i];return `<a class="vid" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">
      <img loading="lazy" src="https://i.ytimg.com/vi/${id}/mqdefault.jpg" alt="" onerror="this.style.visibility='hidden'"><span class="vtx"><b>${esc(t)}</b><span class="small">${esc(ch)} · <span class="vlv${lv==="A1"?"":" up"}">${esc(lv)}</span></span></span></a>${window.NicoApp&&NicoApp.epOfVideo(id)?`<button class="ibtn vlearn" data-t="nico" data-n="${NicoApp.epOfVideo(id)}">🎬 Study this: sentence patterns, vocabulary, practice</button>`:""}`}).join("")}</div>
    <p class="small">Listening tip: 1st time without subtitles to guess the gist · 2nd time with German subtitles (CC) · 3rd time listen and shadow each line.${q?` <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(q)}" target="_blank" rel="noopener">🔎 Find more videos on this topic</a>`:""}</p></div>`}
function kitPage(n){
  RUN=null;stopPlay();const k=KITS[n-1],ks=S.kits[n]||{steps:{},best:{}},ws=k.rv===1?stageW(k.s):k.rv===2?[]:kitW(k);
  const steps=stepsOf(k),firstTodo=steps.find(s=>ks.steps[s]==null&&!(s==="on"&&!dueWords(n,1).length));
  root.innerHTML=`<div class="vtop"><button class="ibtn" data-t="home" aria-label="Back">‹</button><div class="vtitle">Kit ${k.n}</div><span></span></div>
    <div class="card"><div class="small">stage ${k.s}: ${esc(STAGES[k.s-1].t)}</div><h2 class="tkh">${esc(k.t)}</h2>
      ${ws.length?`<div class="tchips">${ws.slice(0,40).map(x=>`<button class="chip" data-lk2="${esc(x.w.w)}">${V.termHtml(x.w)}</button>`).join("")}${ws.length>40?`<span class="small">+${ws.length-40} words</span>`:""}</div>`:k.rv===2?"<p class='small'>Mock exam simulating the A1 exam (Start Deutsch 1): Listening, Dictation.</p>":""}
      <div class="row"><button class="prim big2" data-t="start" data-n="${n}">${ks.done?"Redo the whole kit":firstTodo&&firstTodo!==steps[0]&&Object.keys(ks.steps).length?"Continue from "+STEP[firstTodo].t:"Start"} →</button></div></div>
    <div class="card"><div class="sgh" style="margin-top:0"><b>Steps</b><span class="small">tap to practise each step on its own</span></div>
      ${steps.map(s=>`<button class="tstrow" data-t="only" data-s="${s}" data-n="${n}"><span>${STEP[s].i} ${STEP[s].t}</span><span class="small">${stepCount(k,s)} questions · ${ks.best[s]!=null?(ks.best[s]>=0?"best "+ks.best[s]+"%":""):s==="on"&&!dueWords(n,1).length?"no words to review yet":"not started"}</span></button>`).join("")}</div>
    ${videosHtml(k)}
    <div class="row"><button class="ibtn" data-t="kit" data-n="${Math.max(1,n-1)}" ${n===1?"disabled":""}>‹ Kit ${n-1||""}</button><button class="ibtn" data-t="kit" data-n="${Math.min(KITS.length,n+1)}" ${n===KITS.length?"disabled":""}>Kit ${n<180?n+1:""} ›</button></div>`;
  window.scrollTo({top:0})}
function resume(n){const k=KITS[n-1],ks=S.kits[n]||{steps:{}},steps=stepsOf(k);
  const todo=ks.done?steps:steps.filter(s=>ks.steps[s]==null);startKitSteps(n,todo.length?todo:steps)}
function startKitSteps(n,steps){const k=KITS[n-1];stopPlay();RUN={k,steps,si:-1,res:{},wrong:[],only:steps.length===1,title:`Kit ${k.n}`};nextStep()}

root.addEventListener("click",e=>{
  if(V.infoClick(e))return;
  const t=e.target.closest("button");if(!t)return;
  if(t.dataset.lk2){window.DictAPI&&DictAPI.popup(t.dataset.lk2);return}
  const a=t.dataset.t;if(!a)return;
  if(a==="exit"&&RUN&&RUN.course){const c=RUN.course;stopPlay();if(busyMic&&window.appScoreStop)appScoreStop();RUN=null;c.onExit();return}
  if(a==="exit"){const n=RUN&&!RUN.quick?RUN.k.n:null;stopPlay();if(busyMic&&window.appScoreStop)appScoreStop();RUN=null;n?kitPage(n):home();return}
  if(a==="mochi"){const seen=new Map();KITS.filter(k=>S.kits[k.n]&&S.kits[k.n].done).forEach(k=>kitW(k).forEach(x=>seen.set(x.w.w,x.w)));
    if(!seen.size){alert("Finish a kit first, then the spaced review will have words.");return}
    V.startTutorSrs([...seen.values()]);return}
  if(a==="wrongs"){startWrong();return}
  if(a==="home"){home();return}
  if(a==="go"){const n=+t.dataset.n;S.kits[n]?resume(n):startKit(n);return}
  if(a==="kit"){kitPage(+t.dataset.n);return}
  if(a==="start"){resume(+t.dataset.n);return}
  if(a==="only"){startKit(+t.dataset.n,t.dataset.s);return}
  if(a==="stage"){const s=+t.dataset.s,cur=home.open??(KITS[(S.cur||1)-1].s);home.open=cur===s?0:s;home();const el=root.querySelector(".tstage.open");el&&el.scrollIntoView({block:"start",behavior:"smooth"});return}
  if(a==="quick"){startQuick();return}
  if(a==="dict"){window.appSetView&&appSetView("dict");return}
  if(a==="nstep"){nextStep();return}
  if(a==="jump"&&RUN&&RUN.steps){stopPlay();if(busyMic&&window.appScoreStop)appScoreStop();RUN.si=+t.dataset.i-1;nextStep();return}
  if(a==="fin"){finish();return}
});

window.tutorHome=()=>{if(!RUN)home()};
window.tutorOpenKit=n=>{window.appSetView&&appSetView("tutor");kitPage(n)};
/* Cho Course A2 (course.js) dùng chung bộ chạy bài và các dạng bài */
window.TutorAPI={STEP,R,answer,nextItem,noSpeak,mcWord,listenWord,typeWord,dictWord,fillItem,cmp,timeDe,playLines,stopPlay,speak,home,
  start(meta){stopPlay();RUN={course:meta,k:{n:0,s:1,course:true},steps:meta.steps,si:-1,res:{},wrong:[],only:meta.steps.length===1,title:meta.title};nextStep()},
  running:()=>!!RUN,run:()=>RUN};
home();
window.__tutorTest={buildStep,genDrills,timeDe,cmp,kwCheck,KITS,startKitSteps,kitPage,home,getS:()=>S,run:()=>RUN};
})();
