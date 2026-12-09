/* Quản lý nội dung học theo tháng.
   · 🗂 Từ vựng: thêm / sửa / xoá từ, ghi chú, mức Dễ / Trung bình / Khó. Lưu "deVocMgr".
   · 📚 Buổi học: thêm / sửa / xoá buổi và tuần; sửa nguyên nội dung buổi bằng cú pháp của lộ trình. Lưu "deCourseEdit" (course-overlay.js áp lên lộ trình).
   lv: "e" dễ · "m" trung bình · "h" khó · (trống) chưa đánh giá. */
(function(){
const KEY="deVocMgr",CKEY="deCourseEdit";
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const LV={e:"🟢 Easy",m:"🟡 Medium",h:"🔴 Hard"};
const TITLES=["Foundations: greetings, yourself, numbers, family","Shopping, time, eating and drinking","A1 · home, directions, Dativ","A2.1: home, directions, Nebensätze","A2.2: work, past tense, comparison","A2: travel, plans, Konjunktionen","A2 · B1.1: education, storytelling","B1.1: Konjunktiv II, environment","B1.2: Passiv, health, services","B1 · media, advertising","B2.1: news, press","B2.1: arguments, careers","B2.1: technology, society","B2.2: law, rights","B2.2: economy, job market","B2 · culture, history","B2: essays, emails, cover letters","B2: listening to news, reading long articles","B2: exam practice","Overall review & B2 mock exam","Overall review","Overall review","Overall review","Overall review"];
const isS=l=>l.startsWith("## "),isW=l=>l.startsWith("#W "),isM=l=>l.startsWith("#M ");
const sid=l=>(l.slice(3).trim().match(/^(\S+)/)||[""])[0];
const stitle=l=>l.slice(3).trim().replace(/^\S+\s*/,"");
const BASE=()=>[window.COURSE_S].filter(Boolean).join("\n"); // khoá hiện tại: Schritte plus Neu A1

/* ---------- Từ vựng ---------- */
let SEED=null;
function seed(){
  if(SEED)return SEED;SEED={};const seen=new Set();
  for(const [txt,dm] of [[window.COURSE_S,1]]){if(!txt)continue;let m=dm;
    for(const raw of txt.split("\n")){const line=raw.trim();
      if(line.startsWith("#M ")){m=+line.slice(3).split("|")[0].trim();continue}
      if(!line.startsWith("+w:"))continue;
      const f=line.slice(3).split("|").map(x=>x.trim());
      const de=(f[2]||"").replace(/\s*\(.*\)$/,"");if(!de)continue;
      const lo=de.toLowerCase();if(seen.has(lo))continue;seen.add(lo);
      SEED["s"+m+"|"+lo]={key:"s"+m+"|"+lo,m,de,a:f[1]&&f[1]!=="-"?f[1]:"",t:f[0]||"",vi:f[4]||"",ipa:(window.COURSE_IPA||{})[de]||"",ex:f[5]||"",exv:f[6]||"",seeded:true}}}
  return SEED}
const ipaOf=w=>{try{return (window.VocabAPI&&VocabAPI.ipaOf(w))||""}catch(e){return""}};
function monthWords(m){
  const d=store.get(KEY,{}),del=d.del||{},ed=d.edits||{};
  return [...Object.values(seed()).filter(x=>x.m===m&&!del[x.key]).map(x=>({...x,...(ed[x.key]||{})})),...((d.add||{})[m]||[])]}
function wstats(m){const ws=monthWords(m);const c={e:0,m:0,h:0,n:0};ws.forEach(w=>{if(w.lv)c[w.lv]++;else c.n++});return{total:ws.length,...c}}
function findWord(key){return monthWords(M).find(w=>w.key===key)}
function patchWord(key,p){
  const d=store.get(KEY,{});d.add=d.add||{};d.edits=d.edits||{};
  if(key.startsWith("c")){const x=(d.add[M]||[]).find(w=>w.key===key);if(x)Object.assign(x,p)}
  else d.edits[key]={...(d.edits[key]||{}),...p};
  store.set(KEY,d)}
function delWord(key){const d=store.get(KEY,{});d.add=d.add||{};d.del=d.del||{};
  if(key.startsWith("c"))d.add[M]=(d.add[M]||[]).filter(w=>w.key!==key);else d.del[key]=true;store.set(KEY,d)}
function addWord(p){const d=store.get(KEY,{});d.add=d.add||{};d.add[M]=d.add[M]||[];
  d.add[M].push({key:"c"+Date.now().toString(36)+Math.random().toString(36).slice(2,5),m:M,seeded:false,...p});store.set(KEY,d)}

/* ---------- Buổi học (đọc lộ trình đã áp chỉnh sửa) ---------- */
function parseTxt(txt){
  const L=String(txt).split("\n").map(x=>x.trim()),months=[];let Mo=null,W=null;
  for(let i=0;i<L.length;i++){const l=L[i];
    if(isM(l)){const p=l.slice(3).split("|").map(x=>x.trim());Mo={m:+p[0],t:p[1]||"",sum:p[2]||"",weeks:[]};months.push(Mo);W=null;continue}
    if(isW(l)){const p=l.slice(3).split("|").map(x=>x.trim());if(!Mo){Mo={m:1,t:"",sum:"",weeks:[]};months.push(Mo)}
      W={n:+p[0],t:p[1]||"",out:p[2]||"",m:Mo.m,sess:[]};Mo.weeks.push(W);continue}
    if(isS(l)){let j=i+1;while(j<L.length&&!isS(L[j])&&!isW(L[j])&&!isM(L[j]))j++;
      let e=j;while(e>i+1&&!L[e-1])e--;
      const sess={id:sid(l),title:stitle(l),text:L.slice(i,e).join("\n"),wk:W?W.n:0};if(W)W.sess.push(sess);i=j-1}}
  return months}
const effMonths=()=>parseTxt(window.courseOverlayTxt?window.courseOverlayTxt(BASE()):BASE());
const cedit=()=>{const e=store.get(CKEY,{});e.edits=e.edits||{};e.del=e.del||{};e.addWeeks=e.addWeeks||[];e.addSess=e.addSess||[];return e};
const maxWeek=()=>{let n=0;effMonths().forEach(m=>m.weeks.forEach(w=>{if(w.n>n)n=w.n}));return n};

let view="months",M=1,tab="words",filter="all",q="",editKey=null,adding=false,sEdit=null,sAdd=false,wAdd=false,sErr="",sSure=null,root=null;

function lvChips(key,cur){return `<div class="mgrLv">${["e","m","h"].map(l=>`<button class="chip" aria-pressed="${cur===l}" data-mg="lv" data-k="${esc(key)}" data-l="${l}">${LV[l]}</button>`).join("")}</div>`}
function wformHtml(v){v=v||{};return `<div class="mgrForm">
  <div class="mgrRow"><select id="mgA" aria-label="Article">${["","der","die","das"].map(x=>`<option value="${x}"${x===(v.a||"")?" selected":""}>${x||"—"}</option>`).join("")}</select>
    <input id="mgDe" placeholder="German word" value="${esc(v.de||"")}"></div>
  <input id="mgVi" placeholder="Meaning" value="${esc(v.vi||"")}">
  <input id="mgIpa" placeholder="IPA (leave blank to look up)" value="${esc(v.ipa||"")}">
  <textarea id="mgNote" rows="2" placeholder="Your note (memory tip, usage…)">${esc(v.note||"")}</textarea>
  <div class="mgrLvWrap"><span class="small">Level:</span> ${["e","m","h"].map(l=>`<label class="chip"><input type="radio" name="mgLv" value="${l}"${v.lv===l?" checked":""}> ${LV[l]}</label>`).join("")}</div>
  <div class="row"><button class="prim mini" data-mg="save" data-k="${esc(v.key||"")}">💾 Save</button><button class="ibtn mini" data-mg="cancel">Cancel</button></div></div>`}
function wordRow(w){
  const ipa=w.ipa||ipaOf(w.de);
  if(editKey===w.key)return `<div class="mgrItem">${wformHtml({...w,ipa:w.ipa||""})}</div>`;
  return `<div class="mgrItem"><div class="mgrHead"><b>${esc((w.a?w.a+" ":"")+w.de)}</b>${ipa?` <span class="ipa-in">/${esc(ipa)}/</span>`:""}${w.seeded?"":` <span class="small">· added by you</span>`}</div>
    <div>${esc(w.vi||"— no meaning yet —")}</div>
    ${w.note?`<div class="small mgrNote">📝 ${esc(w.note)}</div>`:""}
    ${lvChips(w.key,w.lv)}
    <div class="row"><button class="ibtn mini" data-mg="edit" data-k="${esc(w.key)}">✏️ Edit</button><button class="ibtn mini" data-mg="del" data-k="${esc(w.key)}">🗑 Delete</button></div></div>`}
function wordsHtml(){
  const all=monthWords(M);
  const shown=all.filter(w=>(filter==="all"||(filter==="n"?!w.lv:w.lv===filter))&&(!q||(w.de+" "+(w.vi||"")+" "+(w.note||"")).toLowerCase().includes(q.toLowerCase())));
  const s=wstats(M);
  return `<div class="mgrTools"><input id="mgQ" type="search" placeholder="🔎 Search words, meanings, notes…" value="${esc(q)}"></div>
    <div class="mgrFilters">${[["all","All "+s.total],["e","🟢 Easy "+s.e],["m","🟡 Med "+s.m],["h","🔴 Hard "+s.h],["n","Not rated "+s.n]].map(([k,t])=>`<button class="chip" aria-pressed="${filter===k}" data-mg="filter" data-f="${k}">${t}</button>`).join("")}</div>
    <div id="mgList">${shown.length?shown.map(wordRow).join(""):`<p class="small center">No words match this filter.</p>`}</div>
    ${adding?`<section class="card"><b>＋ Add a word to month ${M}</b>${wformHtml(null)}</section>`:`<div class="row"><button class="prim" data-mg="addOpen">＋ Add word</button></div>`}`}

function sessRow(s){
  if(sEdit===s.id)return `<div class="mgrItem"><b>${esc(s.id)}</b> <span class="small">editing the session content</span>
    <textarea id="mgCode" class="mgrCode" rows="14" spellcheck="false">${esc(sEdit_text(s))}</textarea>
    <div class="small mgrHelp">First line: <b>## id title</b>. Other lines: <b>goal</b> objective · <b>words</b> new words (separated by ;) · <b>+w</b> word with meaning (t | a | word | plural | meaning | example | translation) · <b>g</b> / <b>gt</b> grammar · <b>x</b> practice · <b>i</b>/<b>iq</b> opening · <b>l</b>/<b>r</b>/<b>w</b> listen, read, write.</div>
    ${sErr?`<div class="tryerr">⚠️ ${esc(sErr)}</div>`:""}
    <div class="row"><button class="prim mini" data-mg="ssave" data-id="${esc(s.id)}">💾 Save session</button><button class="ibtn mini" data-mg="scancel">Cancel</button></div></div>`;
  return `<div class="mgrItem"><div class="mgrHead"><b>## ${esc(s.id)}</b> ${esc(s.title)}</div>
    <div class="row"><button class="ibtn mini" data-mg="sedit" data-id="${esc(s.id)}">✏️ Edit content</button><button class="ibtn mini" data-mg="sdel" data-id="${esc(s.id)}">🗑 Delete session</button></div></div>`}
function sEdit_text(s){return s.text}
function sessHtml(){
  const Mo=effMonths().find(x=>x.m===M)||{weeks:[]};const d=cedit();
  const deleted=Object.keys(d.del);
  const base=parseTxt(BASE());const bt={};base.forEach(m=>m.weeks.forEach(w=>w.sess.forEach(s=>bt[s.id]=s.title)));
  return `<p class="small">Edit sessions, weeks and the content of each session. After saving, tap <b>🔄 Apply</b> to reload the course in the app.</p>
  ${Mo.weeks.length?"":`<p class="small center">This month has no weeks yet.</p>`}
  ${Mo.weeks.map(w=>`<section class="card"><div class="mgrHead"><b>Week ${w.n} · ${esc(w.t)}</b></div><div class="small">${esc(w.out)}</div>
    ${w.sess.map(sessRow).join("")||`<p class="small">No sessions yet.</p>`}
    ${sAdd&&sAdd.wk===w.n?`<div class="mgrForm"><input id="mgSid" placeholder="New session title" value=""><div class="row"><button class="prim mini" data-mg="saddsave" data-wk="${w.n}">Create session</button><button class="ibtn mini" data-mg="scancel">Cancel</button></div></div>`:`<div class="row"><button class="ibtn mini" data-mg="saddopen" data-wk="${w.n}">＋ New session</button></div>`}
  </section>`).join("")}
  ${wAdd?`<section class="card"><b>＋ New week for month ${M}</b><div class="mgrForm"><input id="mgWt" placeholder="Week name"><input id="mgWo" placeholder="Week goal"><div class="row"><button class="prim mini" data-mg="wsave">Create week</button><button class="ibtn mini" data-mg="scancel">Cancel</button></div></div></section>`:`<div class="row"><button class="ibtn" data-mg="waddopen">＋ Add week</button></div>`}
  ${deleted.length?`<section class="card"><b>Deleted</b>${deleted.map(id=>`<div class="mgrItem"><b>## ${esc(id)}</b> ${esc(bt[id]||"")} <button class="ibtn mini" data-mg="restore" data-id="${esc(id)}">↩︎ Restore</button></div>`).join("")}</section>`:""}
  <div class="row"><button class="prim" data-mg="apply">🔄 Apply (reload app)</button></div>`}

function render(){
  if(!root)return;
  if(view==="months"){
    root.innerHTML=`<div class="mgrTop"><b>📅 Manage course content</b></div>
      <p class="small">Current course: Schritte plus Neu A1. You can edit vocabulary and sessions, and add weeks and new sessions.</p>
      ${effMonths().map(x=>x.m).map(m=>{const s=wstats(m);const ss=(effMonths().find(x=>x.m===m)||{weeks:[]});const ns=ss.weeks.reduce((n,w)=>n+w.sess.length,0);return `<button class="mgrMonth" data-mg="month" data-m="${m}">
        <b>Month ${m}</b> · ${esc((effMonths().find(x=>x.m===m)||{}).t||"")}
        <span class="small">${ns} sessions · ${s.total} words · 🟢 ${s.e} · 🟡 ${s.m} · 🔴 ${s.h} · not rated ${s.n}</span></button>`}).join("")}`;
    return}
  root.innerHTML=`<div class="mgrTop"><button class="ibtn mini" data-mg="months">‹ Months</button><b>Month ${M} · ${esc((effMonths().find(x=>x.m===M)||{}).t||"")}</b></div>
    <div class="mgrFilters"><button class="chip" aria-pressed="${tab==="words"}" data-mg="tab" data-t="words">🗂 Vocabulary</button><button class="chip" aria-pressed="${tab==="sess"}" data-mg="tab" data-t="sess">📚 Sessions</button></div>
    ${tab==="words"?wordsHtml():sessHtml()}`;
}
function fail(msg){sErr=msg;render()}
function clickHandler(e){
  const b=e.target.closest("[data-mg]");if(!b)return;const a=b.dataset.mg,k=b.dataset.k;
  if(a==="months"){view="months";q="";render();return}
  if(a==="month"){M=+b.dataset.m;view="month";tab="words";filter="all";q="";editKey=null;adding=false;sEdit=null;sAdd=false;wAdd=false;sErr="";render();window.scrollTo({top:0});return}
  if(a==="tab"){tab=b.dataset.t;editKey=null;adding=false;sEdit=null;sAdd=false;wAdd=false;sErr="";render();return}
  if(a==="filter"){filter=b.dataset.f;render();return}
  if(a==="lv"){const w=findWord(k);if(!w)return;patchWord(k,{lv:w.lv===b.dataset.l?null:b.dataset.l});render();return}
  if(a==="edit"){editKey=k;adding=false;render();return}
  if(a==="cancel"){editKey=null;adding=false;render();return}
  if(a==="addOpen"){adding=true;editKey=null;render();return}
  if(a==="del"){
    if(b.dataset.sure){delWord(k);editKey=null;render();return}
    b.dataset.sure=1;b.textContent="Delete?";b.classList.add("danger");
    setTimeout(()=>{if(b.isConnected){delete b.dataset.sure;b.textContent="🗑 Delete";b.classList.remove("danger")}},2500);return}
  if(a==="save"){
    const de=root.querySelector("#mgDe").value.trim();if(!de){root.querySelector("#mgDe").focus();return}
    const p={de,a:root.querySelector("#mgA").value,vi:root.querySelector("#mgVi").value.trim(),ipa:root.querySelector("#mgIpa").value.trim(),note:root.querySelector("#mgNote").value.trim(),lv:(root.querySelector('input[name="mgLv"]:checked')||{}).value||null};
    if(k){patchWord(k,p);editKey=null}else{addWord(p);adding=false}
    render();return}
  /* ----- buổi học ----- */
  if(a==="sedit"){const s=findSess(b.dataset.id);if(!s)return;sEdit=s.id;sErr="";sAdd=false;wAdd=false;render();return}
  if(a==="scancel"){sEdit=null;sAdd=false;wAdd=false;sErr="";render();return}
  if(a==="ssave"){
    const id=b.dataset.id,text=(root.querySelector("#mgCode").value||"").replace(/\s+$/,"");
    const first=text.split("\n")[0].trim();
    if(!first.startsWith("## ")||!sid(first)){return fail("The first line must look like: ## id title (for example: ## 2.3 Buying food)")}
    const nid=sid(first);
    const taken=effMonths().some(m=>m.weeks.some(w=>w.sess.some(s=>s.id===nid&&s.id!==id)));
    if(taken)return fail("Session id "+nid+" already exists. Choose another id.");
    const d=cedit(),addS=d.addSess.find(x=>x.id===id);
    if(addS){addS.id=nid;addS.wk=+nid.split(".")[0]||addS.wk;addS.text=text}
    else{d.edits[id]=text}
    store.set(CKEY,d);sEdit=null;sErr="";render();return}
  if(a==="sdel"){
    if(b.dataset.sure){const id=b.dataset.id,d=cedit(),i=d.addSess.findIndex(x=>x.id===id);
      if(i>=0)d.addSess.splice(i,1);else d.del[id]=true;store.set(CKEY,d);sSure=null;render();return}
    b.dataset.sure=1;b.textContent="Delete session?";b.classList.add("danger");
    setTimeout(()=>{if(b.isConnected){delete b.dataset.sure;b.textContent="🗑 Delete session";b.classList.remove("danger")}},2500);return}
  if(a==="restore"){const d=cedit();delete d.del[b.dataset.id];store.set(CKEY,d);render();return}
  if(a==="saddopen"){sAdd={wk:+b.dataset.wk};sEdit=null;wAdd=false;sErr="";render();return}
  if(a==="saddsave"){
    const t=(root.querySelector("#mgSid").value||"").trim()||"New session";const wk=+b.dataset.wk;
    const ws=effMonths().flatMap(m=>m.weeks).filter(w=>w.n===wk);const wsess=ws[0]?ws[0].sess:[];
    const used=new Set(effMonths().flatMap(m=>m.weeks.flatMap(w=>w.sess.map(s=>s.id))));
    let n=wsess.length+1,id;do{id=wk+"."+n++}while(used.has(id));
    const text=`## ${id} ${t}\ngoal: Session objective\nwords: word 1; word 2\ng: <b>Grammar note</b>\nx: Practice sentence | answer`;
    const d=cedit();d.addSess.push({wk,id,text});store.set(CKEY,d);sAdd=false;sEdit=id;sErr="";render();return}
  if(a==="waddopen"){wAdd=true;sAdd=false;sEdit=null;sErr="";render();return}
  if(a==="wsave"){
    const t=(root.querySelector("#mgWt").value||"").trim()||"New week",o=(root.querySelector("#mgWo").value||"").trim();
    const d=cedit();d.addWeeks.push({m:M,n:maxWeek()+1,t,out:o});store.set(CKEY,d);wAdd=false;render();return}
  if(a==="apply"){location.reload();return}
}
function findSess(id){for(const m of effMonths())for(const w of m.weeks)for(const s of w.sess)if(s.id===id)return s;return null}
function open(){
  if(!root){root=document.getElementById("vMgr");if(!root)return;
    const st=document.createElement("style");st.textContent=`
      .mgrTop{display:flex;align-items:center;gap:8px;margin:6px 0 10px}
      .mgrMonth{display:block;width:100%;text-align:left;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin:0 0 8px;color:var(--ink);font:inherit}
      .mgrMonth .small{display:block;margin-top:3px}
      .mgrTools input,.mgrForm input,.mgrForm textarea,.mgrForm select,.mgrCode{width:100%;box-sizing:border-box;margin:4px 0;padding:8px 10px;border:1px solid var(--line);border-radius:10px;font:inherit;background:var(--card);color:var(--ink)}
      .mgrCode{font-family:ui-monospace,Menlo,monospace;font-size:13px;line-height:1.4}
      .mgrHelp{margin:6px 0}
      .mgrRow{display:flex;gap:6px}.mgrRow select{width:90px;flex:none}.mgrRow input{flex:1}
      .mgrFilters{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
      .mgrItem{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin:0 0 8px}
      .mgrNote{margin:4px 0;white-space:pre-wrap}
      .mgrLv{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}
      .mgrLvWrap{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0}
      .mgrLvWrap label.chip input{margin:0 4px 0 0;width:auto}
      .mgrForm{margin-top:6px}
      .mgrHead{margin-bottom:2px}`;document.head.appendChild(st);
    root.onclick=clickHandler;
    root.oninput=e=>{if(e.target.id==="mgQ"){q=e.target.value;render_keepfocus()}};
  }
  view="months";render()}
function render_keepfocus(){const pos=(root.querySelector("#mgQ")||{}).selectionStart;render();const i=root.querySelector("#mgQ");if(i){i.focus();try{i.setSelectionRange(pos,pos)}catch(e){}}}
window.ManageVoc={open};
})();
