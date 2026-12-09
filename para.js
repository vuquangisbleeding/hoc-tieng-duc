/* ============ 📝 Read your own passage aloud (kiểu Talkpal) ============
   Dán đoạn bất kỳ → nghe mẫu → đọc theo từng câu hoặc cả đoạn → máy tô màu từng từ (xanh chuẩn · cam hơi lệch · đỏ sai) và chấm %.
   Dùng chung bộ chấm của app (window.appScore: Azure chấm từng âm, hoặc nhận diện miễn phí).
   - Tab Phát âm → "📝 Đoạn văn": thư viện đoạn đã lưu (localStorage "deParas").
   - Trong bài học: dạng bài "para" (đọc to đoạn bạn vừa viết / đoạn đầu ra), đăng ký vào TutorAPI.R.
   Bản ghi giọng chỉ giữ tạm trong bộ nhớ, không lưu, không đồng bộ. */
(function(){
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let LIB=store.get("deParas",[]);
const saveLib=()=>store.set("deParas",LIB);
const SAMPLE="Hallo! Ich heiße Felix Neumann. Ich bin fünfundzwanzig Jahre alt. Ich komme aus Vietnam, aus Hanoi. Jetzt wohne ich in Berlin. Ich spreche Vietnamesisch, Englisch und ein bisschen Deutsch. Meine Eltern wohnen in Hanoi. Ich habe einen Bruder und eine Schwester.";
const splitSents=t=>String(t||"").split(/\n+/).flatMap(p=>p.match(/[^.!?…]+(?:[.!?…]+["“”»]*|$)/g)||[]).map(s=>s.trim()).filter(s=>/\p{L}/u.test(s));
const clean=s=>String(s).replace(/[„“”"»«]/g,"").replace(/…/g,"").replace(/\s+[–-]\s+/g,", ").replace(/\s+/g," ").trim();
const hasL=t=>/[\p{L}\d]/u.test(t);
const cls=v=>v>=80?"pg":v>=60?"po":"pr";
const azure=()=>window.appScoreMode&&appScoreMode()==="azure";
const kbd=`<div class="kbd">${["ä","ö","ü","ß","Ä","Ö","Ü"].map(c=>`<button type="button" data-ch="${c}">${c}</button>`).join("")}</div>`;
let busy=false;
const playAll=(sents,slow,hl,lang="de-DE")=>{const T=window.TutorAPI;if(lang==="de-DE"&&T&&T.playLines)T.playLines(sents.map(s=>["",s]),slow,hl);else window.appSpeak&&appSpeak(sents.join(" "),slow,lang)};
const stopAll=()=>{const T=window.TutorAPI;T&&T.stopPlay?T.stopPlay():(window.speechSynthesis&&speechSynthesis.cancel())};

/* Tô màu một câu theo kết quả chấm. words: danh sách điểm từng từ (Azure), k: vị trí bắt đầu */
function colorize(sent,r,k0){
  let k=k0;
  if(r&&r.words&&r.words.length){const html=clean(sent).split(/\s+/).map(t=>{if(!hasL(t))return esc(t);const w=r.words[k++];
      return `<span class="pw ${w?cls(w.acc):"pr"}" title="${w?w.acc:0}">${esc(t)}</span>`}).join(" ");return{html,k}}
  if(r&&r.targetHtml)return{html:`<span class="tryterm prfree">${r.targetHtml}</span>`,k};
  return{html:esc(sent),k}}
let PASS=75;   // mức đạt mỗi câu (chỉnh trong ⚙, mặc định 75%); cả bài "Đạt" khi mọi câu đều đạt
const curPass=()=>{const v=+(window.appCfg&&appCfg().sayPass);return v>=50&&v<=100?v:75};
function weakHtml(r){const ws=(r.words||[]).filter(w=>w.acc<PASS||w.err!=="None").sort((a,b)=>a.acc-b.acc).slice(0,5);
  if(!ws.length)return `<div class="small">All words are ≥ ${PASS} — great! 👍</div>`;
  return `<div class="small">Words to practise (lowest first):</div>`+ws.map(w=>window.phFeedbackHtml?phFeedbackHtml(w):`<div class="tryph"><b>${esc(w.w)}</b> · ${w.acc}</div>`).join("")}
const detailHtml=r=>`${window.scoreHelpHtml?scoreHelpHtml(r):""}${weakHtml(r)}${r.heard?`<div class="small">Recognised as: <i>${esc(r.heard)}</i></div>`:""}${r.note?`<div class="small">${r.note}</div>`:""}`;

/* ---------- Bộ đọc: dùng cho cả trang Luyện đoạn và bài học ----------
   src: chuỗi văn bản, hoặc mảng {de, vi, sp} (mỗi phần tử là một câu/lượt lời; vi hiện khi bật "Che chữ") */
function reader(box,src,opts={}){
  PASS=curPass();const lang=opts.lang||"de-DE";
  const U=Array.isArray(src)?src.filter(x=>x&&x.de&&/\p{L}/u.test(x.de)):splitSents(src).map(de=>({de}));
  const S=U.map(u=>u.de),n=S.length;
  const st={mode:"sent",hide:false,cur:0,best:S.map((_,i)=>(opts.best||{})[i]??null),last:S.map(()=>null),res:S.map(()=>null),whole:null,wholeBest:opts.wholeBest??null,drill:[]};
  const NEED=3;   // từ yếu: phải đọc riêng đạt ≥ PASS đủ 3 lần
  const addDrill=r=>{(r.words||[]).filter(w=>hasL(w.w)&&(w.acc<PASS||w.err!=="None")).forEach(w=>{const t=String(w.w).replace(/[.,!?;:"„“”()…]/g,"");if(!t)return;
    const d=st.drill.find(x=>x.w.toLowerCase()===t.toLowerCase());if(!d)st.drill.push({w:t,ok:0,last:null,res:null,from:w.acc})})};
  const ipaHtml=t=>{const i=window.ipaFor?ipaFor(t):"";return i?`<span class="ipa-in">/${esc(i)}/</span>`:""};
  const stats=()=>{const b=st.best.filter(x=>x!=null),l=st.last.filter(x=>x!=null);
    const pend=st.drill.filter(d=>d.ok<NEED).length;
    const allPass=n>0&&st.best.every(x=>x!=null&&x>=PASS)&&!pend;
    return{pend,tried:l.length+(st.whole?1:0),n,pass:st.best.filter(x=>x!=null&&x>=PASS).length,allPass,
      avg:l.length?Math.round(l.reduce((a,c)=>a+c,0)/l.length):null,whole:st.wholeBest,wholeLast:st.whole?st.whole.pct:null,weakest:st.best.reduce((m,x,i)=>x==null||x>=PASS?m:(m==null||x<st.best[m]?i:m),null)}};
  const emit=()=>{opts.onUpdate&&opts.onUpdate(st,stats())};
  if(!n){box.innerHTML=`<p class="small center">No German sentences to read yet.</p>`;return{stats,stop(){},sents:S}}
  function badge(i){const L=st.last[i],B=st.best[i];if(L==null&&B==null)return"";
    return `<span class="prsc ${cls(L??B)}">${L??B}%${(B??0)>=PASS?" ✅":""}</span>${B!=null&&L!=null&&B!==L?`<span class="prbest">best ${B}%</span>`:""}`}
  function draw(){
    const s=stats();let k=0;
    box.innerHTML=`<div class="pr${st.hide?" phide":""}">
      <div class="pmodes"><button class="chip" aria-pressed="${st.mode==="sent"}" data-pm="sent">🗣 Sentence by sentence</button><button class="chip" aria-pressed="${st.mode==="whole"}" data-pm="whole">📜 Whole passage</button><button class="chip" aria-pressed="${st.hide}" data-pm="hide">🙈 Hide text${U.some(u=>u.vi)?" (nhìn tiếng Việt)":""}</button></div>
      <div class="row"><button class="ibtn" data-pa="all">🔊 Listen to the whole passage</button><button class="ibtn" data-pa="allslow">🐢</button></div>
      <div class="prs">${U.map((u,i)=>{const x=u.de,r=st.mode==="whole"?st.whole:st.res[i];let html;
          if(st.mode==="whole"&&st.whole){const c=colorize(x,st.whole,k);k=c.k;html=c.html}else html=colorize(x,r,0).html;
          return `<div class="prl${st.mode==="sent"&&i===st.cur?" on":""}${(st.best[i]??0)>=PASS?" ok":""}" data-i="${i}">${u.sp?`<div class="prsp">${esc(u.sp)}</div>`:""}<div class="prt">${html}</div>${(()=>{const i=window.ipaFor?ipaFor(clean(x)):"";return i?`<div class="pripa">/${esc(i)}/</div>`:""})()}${u.vi?`<div class="prvi">${esc(u.vi)}</div>`:""}
            ${st.mode==="sent"?`<div class="prb"><button class="spk sm" data-pa="say" data-i="${i}" aria-label="Listen">🔊</button><button class="spk sm" data-pa="slow" data-i="${i}" aria-label="Listen slowly">🐢</button>
              <button class="trybtn prmic" data-pa="mic" data-i="${i}">🎤 Read</button><span class="prbadge">${badge(i)}</span></div><div class="prres" id="prres${i}"></div>`:""}</div>`}).join("")}</div>
      ${st.mode==="whole"?`<div class="row"><button class="trybtn" data-pa="wmic">🎤 Read the whole passage</button></div><div class="small center">Read in one go, then tap 🎤 again to stop and score.</div><div class="small center prlive"></div><div class="prwres"></div>`:""}
      ${st.drill.length?`<div class="pdrill"><div class="sgh" style="margin-top:0"><b>🎯 Practise weak words</b><span class="small">each word must reach ≥ ${PASS}% in ${NEED} reads</span></div>
        ${st.drill.map((d,i)=>`<div class="pdw${d.ok>=NEED?" ok":""}"><div class="pdt"><b>${esc(d.w)}</b> ${ipaHtml(d.w)}</div>
          <div class="prb"><button class="spk sm" data-pa="dsay" data-i="${i}" aria-label="Listen">🔊</button><button class="spk sm" data-pa="dslow" data-i="${i}" aria-label="Listen slowly">🐢</button>
          ${d.ok>=NEED?`<span class="small">✅ Xong</span>`:`<button class="trybtn prmic" data-pa="dmic" data-i="${i}">🎤 Read</button>`}<span class="pddots">${"●".repeat(Math.min(d.ok,NEED))}${"○".repeat(Math.max(0,NEED-d.ok))}</span>${d.last!=null?`<span class="prsc ${cls(d.last)}">${d.last}%</span>`:""}</div>
          <div class="prres" id="pdres${i}">${d.res&&d.res.pct<PASS&&d.res.words&&d.res.words[0]&&window.phFeedbackHtml?phFeedbackHtml(d.res.words[0]):""}</div></div>`).join("")}</div>`:""}
      <div class="prsum">${s.tried?`${s.allPass?`<b class="cpass">✅ Passed: every sentence ≥ ${PASS}%</b><br>`:`<b>${s.pass}/${n} sentences at ≥ ${PASS}%</b>${s.weakest!=null?` · practise sentence ${s.weakest+1} more`:""}${s.pend?` · <b>${s.pend} words</b> left in 🎯 Practise weak words`:""}<br>`}<span class="small">Last reads: average ${s.avg??"–"}%${s.wholeLast!=null?` · whole passage ${s.wholeLast}%`:""}${st.wholeBest!=null?` (best ${st.wholeBest}%)`:""}</span>`:`${n} sentences · ${st.mode==="sent"?"tap 🔊 to hear the model, then 🎤 to read each sentence":"listen to the whole passage, then read it in one go"} · each sentence needs ≥ ${PASS}%`}</div>
      <div class="small center plegend"><span class="pw pg">green</span> correct · <span class="pw po">orange</span> slightly off · <span class="pw pr">red</span> wrong or missing${azure()?"":" · free mode only knows which words were heard — enter an Azure key in ⚙ to score each sound"}</div></div>`;
    if(st.mode==="whole"&&st.whole)showWhole();
    st.res.forEach((r,i)=>{if(r&&st.mode==="sent")showSent(i,i===st.lastIdx)})}
  function showSent(i,open){const el=box.querySelector("#prres"+i),r=st.res[i];if(!el||!r)return;
    el.innerHTML=`<details class="prdet"${open&&r.pct<PASS?" open":""}><summary>${r.pct>=PASS?"✅":"🔁"} Last try ${r.pct}% — ${r.pct>=PASS?"see details":"see which sounds are off"}</summary>${detailHtml(r)}${(r.words||[]).some(w=>w.acc<PASS||w.err!=="None")?`<div class="small">👉 Weak words are listed in <b>🎯 Practise weak words</b> below: read each word alone to reach ≥ ${PASS}% in ${NEED} reads.</div>`:""}</details>${window.recRowHtml?recRowHtml({...r,target:null}):""}`}
  function showWhole(){const el=box.querySelector(".prwres"),r=st.whole;if(!el||!r)return;
    el.innerHTML=`<div class="tryv ${r.pct>=PASS?"good":r.pct>=60?"mid":"bad"}">Whole passage · last try<span class="trypct">${r.pct}%</span></div>${detailHtml(r)}
      ${r.flu?`<div class="tflu"><span>⏱ <b>${r.flu.wpm||"–"}</b> words/min</span><span>⏸ Pauses mid-sentence: <b>${r.flu.mid}</b></span><span>Longest: <b>${r.flu.longest}s</b></span></div>`:""}${window.recRowHtml?recRowHtml({...r,target:null}):""}`}
  async function rec(btn,target,passage,live,done){
    if(busy){window.appScoreStop&&appScoreStop();return}
    if(!window.appScore)return alertIn(btn,"This device does not support speech recognition.");
    stopAll();busy=true;const lbl=btn.innerHTML;btn.classList.add("on");btn.innerHTML="⏳ Waiting for mic…";
    const lv=live&&window.liveBind?liveBind(live):null;
    try{const r=await appScore(target,{passage,lang,onReady:()=>{btn.innerHTML="⏹ Stop & score";lv&&lv.ready()},onInterim:t=>lv&&lv.interim(t),onLevel:v=>lv&&lv.level(v),onProcessing:()=>{btn.innerHTML="⏳ Scoring…";lv&&lv.processing()}});
      busy=false;if(!box.isConnected)return;done(r)}
    catch(e){busy=false;if(!box.isConnected)return;btn.classList.remove("on");btn.innerHTML=lbl;if(!(e&&e.cancelled))alertIn(btn,e&&e.message||String(e))}
    finally{busy=false}}
  function alertIn(btn,msg){const p=btn.closest(".prl")||box;let el=p.querySelector(".tryerr");if(!el){el=document.createElement("div");el.className="tryerr";p.appendChild(el)}el.textContent="⚠️ "+msg}
  box.onclick=e=>{const b=e.target.closest("[data-pm],[data-pa]");if(!b||!box.contains(b))return;
    if(b.dataset.pm){if(busy)return;if(b.dataset.pm==="hide")st.hide=!st.hide;else st.mode=b.dataset.pm;stopAll();draw();return}
    const a=b.dataset.pa,i=+b.dataset.i;
    const hl=j=>box.querySelectorAll(".prl").forEach((el,x)=>el.classList.toggle("play",x===j));
    if(a==="all"||a==="allslow"){playAll(S,a==="allslow",hl,lang);return}
    if(a==="say"||a==="slow"){stopAll();window.appSpeak&&appSpeak(S[i],a==="slow",lang);st.cur=i;box.querySelectorAll(".prl").forEach((el,x)=>el.classList.toggle("on",x===i));return}
    if(a==="mic"){st.cur=i;const row=box.querySelector(`.prl[data-i="${i}"]`);let live=row.querySelector(".prlive");if(!live){live=document.createElement("div");live.className="small center prlive";row.querySelector(".prb").after(live)}
      rec(b,clean(S[i]),false,live,r=>{window.SFX&&setTimeout(()=>r.pct>=PASS?SFX.ok():SFX.bad(),200);st.res[i]=r;addDrill(r);st.last[i]=r.pct;st.best[i]=Math.max(st.best[i]??-1,r.pct);st.lastIdx=i;
        if(r.pct>=PASS){const nx=st.best.findIndex((x,j)=>j>i&&(x==null||x<PASS));st.cur=nx>=0?nx:i}
        draw();emit();const el=box.querySelector(`.prl[data-i="${st.cur}"]`);el&&el.scrollIntoView({block:"nearest",behavior:"smooth"})});return}
    if(a==="dsay"||a==="dslow"){stopAll();window.appSpeak&&appSpeak(st.drill[i].w,a==="dslow",lang);return}
    if(a==="dmic"){const d=st.drill[i],row=b.closest(".pdw");let live=row.querySelector(".prlive");if(!live){live=document.createElement("div");live.className="small center prlive";row.querySelector(".prb").after(live)}
      rec(b,d.w,false,live,r=>{window.SFX&&setTimeout(()=>r.pct>=PASS?SFX.ok():SFX.bad(),200);d.last=r.pct;d.res=r;if(r.pct>=PASS)d.ok++;draw();emit();
        const el=box.querySelector(".pdrill");el&&el.scrollIntoView({block:"nearest",behavior:"smooth"})});return}
    if(a==="wmic"){rec(b,S.map(clean).join(" "),true,box.querySelector(".prlive"),r=>{window.SFX&&setTimeout(()=>r.pct>=PASS?SFX.ok():SFX.bad(),200);st.whole=r;addDrill(r);st.wholeBest=Math.max(st.wholeBest??-1,r.pct);draw();emit()});return}};
  draw();
  return{stats,stop(){if(busy&&window.appScoreStop)appScoreStop();stopAll()},sents:S}}

/* ---------- Trang Luyện đoạn (tab Phát âm → 📝 Đoạn văn) ---------- */
let host=null,curId=null;
const titleOf=t=>{const s=String(t).replace(/\s+/g," ").trim();return s.length>48?s.slice(0,46)+"…":s};
function upsert(text,title,lang){text=text.trim();let e=LIB.find(x=>x.text===text);
  if(!e){e={id:Date.now().toString(36),title:title||titleOf(text),text,lang:lang||"de-DE",best:{},whole:null,t:Date.now()};LIB.unshift(e)}else{e.t=Date.now();if(title)e.title=title;if(lang)e.lang=lang;LIB=[e,...LIB.filter(x=>x!==e)]}
  LIB=LIB.slice(0,50);saveLib();return e}
const PLANGS=[["de-DE","🇩🇪 German"],["it-IT","🇮🇹 Italian"],["en-US","🇬🇧 English"]];
function home(el,prefill,lang){
  if(el)host=el;if(!host)return;curId=null;
  host.innerHTML=`<section class="card"><b>📝 Read your own passage aloud</b>
      <p class="small">Choose a language, then paste a passage: a self-introduction, an article, dialogue lines… The app splits it into sentences: tap 🔊 to hear the model, tap 🎤 to read along, and the app colours each word (<span class="pw pg">green</span> correct, <span class="pw po">orange</span> slightly off, <span class="pw pr">red</span> wrong) and scores it in %. Read each sentence well, then try the whole passage, or hide the text to recite it from memory.</p>
      <label class="small">Language of this passage: <select id="paraLang">${PLANGS.map(([v,t])=>`<option value="${v}"${v===(lang||"de-DE")?" selected":""}>${t}</option>`).join("")}</select></label>
      <textarea id="paraIn" data-kbd="1" rows="6" spellcheck="false" autocapitalize="sentences" placeholder="vd: Hallo! Ich heiße … / Ciao! Mi chiamo … / Hello! My name is …">${esc(prefill||"")}</textarea>${kbd}
      <div class="row"><button class="prim" data-px="new">Practise this passage →</button><button class="ibtn" data-px="sample">Use a sample passage</button></div></section>
    ${LIB.length?`<section class="card"><div class="sgh" style="margin-top:0"><b>Saved passages</b><span class="small">${LIB.length}</span></div>
      ${LIB.map(e=>{const v=Object.values(e.best||{}),a=v.length?Math.round(v.reduce((x,y)=>x+y,0)/v.length):null;
        return `<div class="plib"><button class="plibt" data-px="open" data-id="${e.id}"><b>${esc(e.title)}</b><span class="small">${(PLANGS.find(p=>p[0]===(e.lang||"de-DE"))||PLANGS[0])[1]} · ${splitSents(e.text).length} câu${a!=null?` · average ${a}%`:""}${e.whole!=null?` · whole passage ${e.whole}%`:""}</span></button><button class="ibtn mini" data-px="del" data-id="${e.id}" aria-label="Delete">✕</button></div>`}).join("")}</section>`:""}`;
  host.querySelectorAll("[data-ch]").forEach(b=>b.onmousedown=e=>e.preventDefault());host.onclick=onHost}
let rd=null;
function open(id){const e=LIB.find(x=>x.id===id);if(!e)return home();curId=id;rd&&rd.stop();
  host.innerHTML=`<div class="vtop"><button class="ibtn" data-px="home" aria-label="Back">‹</button><div class="vtitle">${esc(e.title)}</div><span></span></div>
    <section class="card" id="pRead"></section><div class="row"><button class="ibtn" data-px="edit">✏️ Edit passage</button><button class="ibtn" data-px="home">Another passage</button></div>`;
  rd=reader(host.querySelector("#pRead"),e.text,{lang:e.lang||"de-DE",best:e.best,wholeBest:e.whole,onUpdate:(st)=>{e.best={};st.best.forEach((v,i)=>{if(v!=null)e.best[i]=v});e.whole=st.wholeBest;e.t=Date.now();saveLib()}});
  host.onclick=onHost;window.scrollTo({top:0})}
function onHost(e){if(window.VocabAPI&&e.target.closest("[data-ch]")&&VocabAPI.infoClick(e))return;const b=e.target.closest("[data-px]");if(!b)return;const a=b.dataset.px;
  if(a==="home"){rd&&rd.stop();return home()}
  if(a==="sample"){host.querySelector("#paraIn").value=SAMPLE;return}
  if(a==="new"){const t=host.querySelector("#paraIn").value;if(!splitSents(t).length){host.querySelector("#paraIn").focus();return}return open(upsert(t,undefined,host.querySelector("#paraLang").value).id)}
  if(a==="open")return open(b.dataset.id);
  if(a==="edit"){const x=LIB.find(y=>y.id===curId);rd&&rd.stop();return home(null,x?x.text:"",x?x.lang:null)}
  if(a==="del"){if(b.dataset.sure){LIB=LIB.filter(x=>x.id!==b.dataset.id);saveLib();return home()}b.dataset.sure=1;b.textContent="Delete?";b.classList.add("danger");setTimeout(()=>{if(b.isConnected){delete b.dataset.sure;b.textContent="✕";b.classList.remove("danger")}},2500)}}

/* ---------- Dạng bài "para" trong bài học ----------
   it.items: [{de,vi,sp}] (đoạn nói đầu ra) hoặc it.src = bài viết vừa làm (đọc lại chính đoạn mình viết) / it.text. Chỉ "Đạt" khi mọi câu ≥ 80%. */
function registerR(){const T=window.TutorAPI;if(!T||!T.R||T.R.para)return;
  T.R.para=(it,box)=>{
    PASS=curPass();
    const own=it.from&&it.from.userText&&splitSents(it.from.userText).length?it.from.userText:"";let src=it.items||own||it.text||"";
    const plain=Array.isArray(src)?src.map(u=>u.de).join("\n"):src;
    box.innerHTML=`<p class="qlabel">${it.label||"🎤 Read the passage aloud"}</p><div class="small center">${it.from?(own?"Passage you just wrote · ":"You haven't written one yet — reading the sample · "):""}read sentence by sentence; each sentence needs ≥ ${PASS}% to pass</div>
      <div id="paraBox"></div><div class="row"><button class="ibtn mini" data-t2="save">💾 Save to Read aloud</button></div>
      <div class="row stickynext"><button class="prim soft" id="pnext">Skip, next →</button></div>`;
    const btn=box.querySelector("#pnext");
    const sug=own&&window.deSpell?deSpell(own):[];
    if(sug.length){const el=document.createElement("div");el.className="pspell";
      el.innerHTML=`<b>✏️ Spell check before reading</b>${sug.map(x=>`<div><s>${esc(x.from)}</s> → <b>${esc(x.to)}</b> ${window.ipaFor&&ipaFor(x.to)?`<span class="ipa-in">/${esc(ipaFor(x.to))}/</span>`:""} <span class="small">· ${esc(x.why)}</span></div>`).join("")}
        <div class="row"><button class="prim mini" data-t2="fix">Fix it for me, then read</button><button class="ibtn mini" data-t2="keep">Keep as is</button></div>`;
      box.querySelector("#paraBox").before(el);
      el.querySelector('[data-t2="keep"]').onclick=()=>el.remove();
      el.querySelector('[data-t2="fix"]').onclick=()=>{let t=src;for(const x of sug)t=t.replace(new RegExp("(^|[^\\p{L}])"+x.from.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"(?![\\p{L}])","gu"),(m,p1)=>p1+x.to);
        src=t;if(it.from)it.from.userText=t;el.remove();ctl.stop();ctl=reader(box.querySelector("#paraBox"),src,{onUpdate:upd})}}
    const upd=(st,s)=>{btn.className="prim"+(s.allPass?"":" soft");btn.textContent=s.allPass?`✅ Passed · Next →`:`Next → (${s.pass}/${s.n} sentences ≥ ${PASS}%${s.pend?` · ${s.pend} words to practise`:""})`;it.onResult&&it.onResult(s)};
    let ctl=reader(box.querySelector("#paraBox"),src,{onUpdate:upd});
    box.querySelector('[data-t2="save"]').onclick=e=>{upsert(Array.isArray(src)?src.map(u=>u.de).join("\n"):src,it.saveTitle);e.target.textContent="✓ Saved — open it in the Pronounce tab → 📝 Passages";e.target.disabled=true};
    btn.onclick=()=>{ctl.stop();const s=ctl.stats();if(it.answered)return;
      if(!s.tried){it.answered=true;T.nextItem();return}
      T.answer(it,s.allPass,"",{direct:true,toast:s.allPass?`✅ Passed: every sentence ≥ ${PASS}%`:`🔁 ${s.pass}/${s.n} sentences at ≥ ${PASS}% — keep practising the rest`})}}}

window.ParaApp={pass:curPass,reader,home,splitSents,
  openText(text,title){window.appSetView&&appSetView("para");const e=upsert(text,title);open(e.id)},
  registerR,count:()=>LIB.length};
registerR();document.addEventListener("DOMContentLoaded",registerR);
})();
