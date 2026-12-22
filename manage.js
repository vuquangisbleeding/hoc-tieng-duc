/* Quản lý nội dung: kit gia sư (LỘ TRÌNH UDEMY) và từ vựng.
   · 📘 Kit: sửa tiêu đề, chặng, ghi chú, danh sách từ và mọi dạng bài (P, C, S, W, G, F, X, L, R, D…).
   · 🗂 Từ vựng: sửa / xoá / thêm từ trong từng bộ.
   Thay đổi lưu trong trình duyệt (localStorage "deContentEdit") và có thể xuất/nhập file JSON.
   Được áp lên dữ liệu bởi content-edit.js. */
(function(){
const KEY="deContentEdit";
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const clone=x=>JSON.parse(JSON.stringify(x));
const loadD=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}};
let D=loadD();D.vocab=D.vocab||{};D.vocab.edits=D.vocab.edits||{};D.vocab.del=D.vocab.del||{};D.vocab.add=D.vocab.add||{};D.kits=D.kits||{};
const saveD=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}};
const root=()=>document.getElementById("vMgr");
const FIELDS_ORDER=["t","s","nt","w","P","C","S","W","G","F","X","L","R","D","rv"];
const WFIELDS=[["a","Mạo từ"],["pl","Số nhiều"],["t","Loại"],["m","Nghĩa (EN)"],["i","IPA"],["ex","Câu ví dụ (DE)"],["exv","Dịch câu ví dụ"],["n","Ghi chú"]];
const LABEL={t:"Tiêu đề",s:"Chặng",nt:"Ghi chú (N)",w:"Từ của kit",P:"Phát âm (P)",C:"So sánh (C)",S:"Nói (S)",W:"Viết (W)",G:"Ngữ pháp (G)",F:"Điền chỗ trống (F)",X:"Hội thoại (X)",L:"Nghe – chọn (L)",R:"Đọc – chọn (R)",D:"Hội thoại (D)",rv:"Ôn tập (rv)"};
let view="kits",curN=null,cur=null,curSet=null,msg="";

/* ---------- helpers ---------- */
const origKit=n=>(window.TUTOR_ORIG||[]).find(k=>k.n===n);
const liveKit=n=>(window.TUTOR&&window.TUTOR.kits||[]).find(k=>k.n===n);
const isEdited=n=>!!D.kits[n];
const stageName=s=>((window.TUTOR&&window.TUTOR.stages)||[]).find(x=>x.n===s)?.t||("Chặng "+s);
function findTok(text){
  const t=text.trim();if(!t)return null;if(t.includes("|"))return t;
  for(const s of window.VOCAB_SETS||[])for(const w of s.words||[])if(w.w===t)return s.id+"|"+t;
  return null}
const toast=t=>{msg=t;render()};

/* ---------- kit editor ---------- */
function cellHtml(path,val){
  const p=esc(JSON.stringify(path));
  if(typeof val==="string")return `<input class="mg-in" data-p="${p}" value="${esc(val)}">`;
  return `<textarea class="mg-in mg-json" data-p="${p}" data-json="1" rows="3">${esc(JSON.stringify(val,null,1))}</textarea>`}
function fieldHtml(k){
  const v=cur[k];
  if(k==="t")return `<label class="mg-f"><span>${LABEL.t}</span>${cellHtml([k],v)}</label>`;
  if(k==="s"){const opts=((window.TUTOR&&window.TUTOR.stages)||[]).map(s=>`<option value="${s.n}" ${s.n===v?"selected":""}>${s.n}. ${esc(s.t)}</option>`).join("");
    return `<label class="mg-f"><span>${LABEL.s}</span><select class="mg-in" data-p='${esc(JSON.stringify([k]))}' data-num="1">${opts}</select></label>`}
  if(!Array.isArray(v))return `<div class="mg-f"><span>${LABEL[k]||k}</span>${cellHtml([k],v)}</div>`;
  let body="";
  const allStr=v.every(x=>typeof x==="string");
  const allArr=v.every(x=>Array.isArray(x)&&x.every(y=>typeof y==="string"));
  if(allStr){
    body=v.map((x,i)=>`<div class="mg-row">${cellHtml([k,i],x)}<button class="mg-x" data-act="del" data-p='${esc(JSON.stringify([k,i]))}'>✕</button></div>`).join("");
    body+=`<div class="mg-add"><input class="mg-new" data-newfor="${k}" placeholder="${k==="w"?"Gõ từ tiếng Đức (ví dụ: Haus) rồi bấm +":"Dòng mới"}"><button class="mg-btn" data-act="addstr" data-k="${k}">+ Thêm</button></div>`;
  }else if(allArr){
    body=v.map((row,i)=>`<div class="mg-tr">${row.map((c,j)=>cellHtml([k,i,j],c)).join("")}<button class="mg-x" data-act="del" data-p='${esc(JSON.stringify([k,i]))}'>✕</button></div>`).join("");
    body+=`<div class="mg-add"><button class="mg-btn" data-act="addrow" data-k="${k}">+ Thêm dòng</button></div>`;
  }else{
    body=v.map((x,i)=>`<div class="mg-row">${cellHtml([k,i],x)}<button class="mg-x" data-act="del" data-p='${esc(JSON.stringify([k,i]))}'>✕</button></div>`).join("");
    body+=`<div class="mg-add"><button class="mg-btn" data-act="addobj" data-k="${k}">+ Thêm mục</button></div>`;
  }
  return `<fieldset class="mg-f"><legend>${esc(LABEL[k]||k)}</legend>${body}</fieldset>`;
}
function kitEditorHtml(){
  const keys=[...new Set([...FIELDS_ORDER.filter(k=>k in cur),...Object.keys(cur)])].filter(k=>k!=="n");
  return `<div class="mg-bar"><button class="mg-btn" data-act="back">‹ Danh sách kit</button>
    <b>Kit ${curN}</b><span class="mg-badge">${isEdited(curN)?"đã sửa":"gốc"}</span></div>
    ${keys.map(fieldHtml).join("")}
    <div class="mg-bar"><button class="mg-btn prim" data-act="savekit">Lưu kit</button>
    <button class="mg-btn" data-act="resetkit">Khôi phục bản gốc</button></div>`}

/* ---------- vocab editor ---------- */
function setsHtml(){
  return `<div class="mg-bar"><label>Bộ từ: <select class="mg-in" id="mgSet">${(window.VOCAB_SETS||[]).map(s=>`<option value="${esc(s.id)}" ${s.id===curSet?"selected":""}>${esc(s.title)} (${s.words.length})</option>`).join("")}</select></label></div>`}
function setObj(){return (window.VOCAB_SETS||[]).find(s=>s.id===curSet)}
function vocabHtml(){
  const s=setObj();if(!s)return "<p>Chưa có bộ từ.</p>";
  const rows=s.words.map((w,i)=>`<div class="mg-wcard">
     <div class="mg-wh"><b>${esc(w.w)}</b><button class="mg-x" data-act="wdel" data-i="${i}">Xoá</button></div>
     ${WFIELDS.map(([f,l])=>`<label class="mg-f"><span>${l}</span><input class="mg-in" data-wf="${f}" data-i="${i}" value="${esc(w[f]??"")}"></label>`).join("")}
     </div>`).join("");
  const add=`<details class="mg-add-w"><summary>+ Thêm từ vào bộ này</summary>
     <label class="mg-f"><span>Từ (DE) *</span><input class="mg-in" id="nw_w"></label>
     ${WFIELDS.map(([f,l])=>`<label class="mg-f"><span>${l}</span><input class="mg-in" id="nw_${f}"></label>`).join("")}
     <button class="mg-btn prim" data-act="wadd">Thêm từ</button></details>`;
  return `${setsHtml()}<p class="mg-note">Sửa xong ô nào thì lưu ngay. Không đổi chữ của từ tiếng Đức vì kit gọi từ theo chữ này.</p>${rows}${add}`;
}

/* ---------- top-level ---------- */
function render(){
  const r=root();if(!r)return;
  const tabs=`<div class="mg-tabs"><button class="mg-btn ${view==="kits"||view==="kit"?"prim":""}" data-act="tab" data-v="kits">📘 Kit</button>
    <button class="mg-btn ${view==="vocab"?"prim":""}" data-act="tab" data-v="vocab">🗂 Từ vựng</button>
    <span class="mg-spacer"></span><button class="mg-btn" data-act="export">⬇ Xuất file</button>
    <label class="mg-btn">⬆ Nhập file<input type="file" accept="application/json" id="mgImport" hidden></label>
    <button class="mg-btn" data-act="resetall">Xoá mọi sửa đổi</button></div>`;
  let body="";
  if(view==="kits"){
    const kits=(window.TUTOR&&window.TUTOR.kits)||[];
    body=`<p class="mg-note">Chọn một kit để sửa. Thay đổi lưu trong trình duyệt này. Bấm <b>Xuất file</b> để lấy file rồi gửi cho tôi đưa lên GitHub.</p>`+
      kits.map(k=>`<button class="mg-kitrow" data-act="openkit" data-n="${k.n}"><b>Kit ${k.n}</b> · ${esc(k.t)} <small>${esc(stageName(k.s))}</small>${isEdited(k.n)?'<span class="mg-badge">đã sửa</span>':""}</button>`).join("");
  }else if(view==="kit"){body=kitEditorHtml()}
  else{body=vocabHtml()}
  r.innerHTML=`<div class="mg-wrap"><h3 class="mg-title">Quản lý nội dung</h3>${tabs}${msg?`<div class="mg-msg">${esc(msg)}</div>`:""}${body}</div>`;
  msg="";
}

/* ---------- actions ---------- */
function getAt(o,path){let x=o;for(const k of path)x=x[k];return x}
function setAt(o,path,val){let x=o;for(let i=0;i<path.length-1;i++)x=x[path[i]];x[path[path.length-1]]=val}
function openKit(n){
  curN=n;const live=liveKit(n);cur=clone(live);view="kit";render();
}
function saveKit(){
  if(!cur)return;
  if(!cur.t||!String(cur.t).trim()){toast("Tiêu đề không được để trống.");return}
  D.kits[curN]=clone(cur);saveD();
  const i=window.TUTOR.kits.findIndex(k=>k.n===curN);if(i>=0)window.TUTOR.kits[i]={...clone(cur),n:curN};
  toast(`Đã lưu kit ${curN}. Tải lại trang để học bằng nội dung mới.`);
}
function exportFile(){
  const blob=new Blob([JSON.stringify(D,null,2)],{type:"application/json"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="content-edits.json";
  document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},0);
  toast("Đã tải file content-edits.json.");
}
function importFile(file){
  const fr=new FileReader();
  fr.onload=()=>{try{const d=JSON.parse(fr.result);if(typeof d!=="object"||!d.kits&&!d.vocab)throw 0;
      D=d;D.vocab=D.vocab||{edits:{},del:{},add:{}};D.vocab.edits=D.vocab.edits||{};D.vocab.del=D.vocab.del||{};D.vocab.add=D.vocab.add||{};D.kits=D.kits||{};
      saveD();toast("Đã nhập. Tải lại trang để áp dụng.")}catch(e){toast("File không hợp lệ.")}};
  fr.readAsText(file);
}
function resetAll(){
  if(!window.confirm("Xoá mọi sửa đổi về kit và từ vựng? Không hoàn tác được (trừ khi bạn đã xuất file)."))return;
  D={vocab:{edits:{},del:{},add:{}},kits:{}};saveD();toast("Đã xoá. Tải lại trang để về bản gốc.");
}
function vocabEditField(i,f,val){
  const s=setObj();const w=s.words[i];if(!w)return;
  w[f]=val;
  if(String(w._k||"").startsWith("+")){
    const list=D.vocab.add[s.id]||[];const x=list.find(x=>x.w===w.w);if(x)x[f]=val;
  }else{
    D.vocab.edits[w._k]={...(D.vocab.edits[w._k]||{}),[f]:val};
  }
  saveD();
}
function vocabDelete(i){
  const s=setObj();const w=s.words[i];if(!w)return;
  if(String(w._k||"").startsWith("+")){D.vocab.add[s.id]=(D.vocab.add[s.id]||[]).filter(x=>x.w!==w.w)}
  else D.vocab.del[w._k]=true;
  const tok=s.id+"|"+w.w;
  const used=((window.TUTOR&&window.TUTOR.kits)||[]).filter(k=>(k.w||[]).includes(tok)).map(k=>k.n);
  saveD();s.words.splice(i,1);
  msg=used.length?`Đã xoá “${w.w}”, nhưng kit ${used.join(", ")} còn dùng từ này. Hãy sửa các kit đó.`:`Đã xoá “${w.w}”.`;
  render();
}
function vocabAdd(){
  const s=setObj();const g=id=>(document.getElementById(id)?.value||"").trim();
  const w=g("nw_w");if(!w){toast("Cần nhập từ tiếng Đức.");return}
  if(s.words.some(x=>x.w===w)){toast("Từ này đã có trong bộ.");return}
  const obj={t:g("nw_t")||"n",w,a:g("nw_a"),pl:g("nw_pl"),m:g("nw_m"),i:g("nw_i"),ex:g("nw_ex"),exv:g("nw_exv"),n:g("nw_n")};
  Object.keys(obj).forEach(k=>{if(obj[k]==="")delete obj[k]});
  obj.t=obj.t||"n";
  D.vocab.add[s.id]=[...(D.vocab.add[s.id]||[]),obj];saveD();
  s.words.push({...obj,_k:"+"+s.id+"|"+w});
  toast(`Đã thêm “${w}”.`);
}

/* ---------- events ---------- */
function bind(){
  const r=root();if(!r||r.dataset.bound)return;r.dataset.bound="1";
  r.addEventListener("click",e=>{
    const b=e.target.closest("[data-act]");if(!b)return;
    const a=b.dataset.act;
    if(a==="tab"){view=b.dataset.v;if(view==="vocab"&&!curSet)curSet=(window.VOCAB_SETS||[])[0]?.id;render()}
    else if(a==="openkit")openKit(+b.dataset.n);
    else if(a==="back"){view="kits";render()}
    else if(a==="savekit")saveKit();
    else if(a==="resetkit"){delete D.kits[curN];saveD();cur=clone(origKit(curN));toast("Đã khôi phục bản gốc. Tải lại trang để áp dụng.")}
    else if(a==="del"){const p=JSON.parse(b.dataset.p);const arr=getAt(cur,p.slice(0,-1));arr.splice(p[p.length-1],1);render()}
    else if(a==="addstr"){const k=b.dataset.k;const inp=root().querySelector(`[data-newfor="${k}"]`);let v=(inp?.value||"").trim();
      if(!v){return}
      if(k==="w"){const tok=findTok(v);if(!tok){toast(`Không tìm thấy “${v}” trong bộ từ. Thêm từ vào bộ trước.`);return}v=tok}
      cur[k].push(v);render()}
    else if(a==="addrow"){const k=b.dataset.k;const len=(cur[k][0]||[]).length||2;cur[k].push(Array(len).fill(""));render()}
    else if(a==="addobj"){const k=b.dataset.k;cur[k].push(cur[k][0]&&typeof cur[k][0]==="object"?clone(cur[k][0]):"");render()}
    else if(a==="export")exportFile();
    else if(a==="resetall")resetAll();
    else if(a==="wdel")vocabDelete(+b.dataset.i);
    else if(a==="wadd")vocabAdd();
  });
  r.addEventListener("input",e=>{
    const el=e.target;
    if(el.dataset.wf){vocabEditField(+el.dataset.i,el.dataset.wf,el.value);return}
    if(el.dataset.p&&cur){
      const p=JSON.parse(el.dataset.p);
      if(el.dataset.json){try{setAt(cur,p,JSON.parse(el.value));el.classList.remove("bad")}catch(err){el.classList.add("bad")}}
      else setAt(cur,p,el.value);
    }
  });
  r.addEventListener("change",e=>{
    const el=e.target;
    if(el.id==="mgSet"){curSet=el.value;render();return}
    if(el.dataset.num&&cur){setAt(cur,JSON.parse(el.dataset.p),+el.value);render()}
    if(el.id==="mgImport"&&el.files[0])importFile(el.files[0]);
  });
}

function open(){
  D=loadD();D.vocab=D.vocab||{edits:{},del:{},add:{}};D.vocab.edits=D.vocab.edits||{};D.vocab.del=D.vocab.del||{};D.vocab.add=D.vocab.add||{};D.kits=D.kits||{};
  if(!curSet)curSet=(window.VOCAB_SETS||[])[0]?.id;
  bind();render();
}
window.ManageVoc={open};
})();
