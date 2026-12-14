/* Lớp chỉnh sửa nội dung (Manage).
   Đọc localStorage "deContentEdit" và áp lên:
   · từ vựng (window.VOCAB_SETS): sửa trường của từ, xoá từ, thêm từ vào bộ.
   · 30 kit gia sư (window.TUTOR.kits): thay toàn bộ kit đã sửa.
   Phải được tải TRƯỚC vocab.js và tutor.js (xem index.html). */
(function(){
const KEY="deContentEdit";
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}};
const D=load();
D.vocab=D.vocab||{};
D.vocab.edits=D.vocab.edits||{};   // "setId|gốc" -> {trường: giá trị}
D.vocab.del=D.vocab.del||{};       // "setId|gốc" -> true
D.vocab.add=D.vocab.add||{};       // setId -> [từ mới]
D.kits=D.kits||{};                 // n -> kit đầy đủ (ghi đè)

/* ---- từ vựng ---- */
for(const s of window.VOCAB_SETS||[]){
  const add=D.vocab.add[s.id]||[];
  s.words=(s.words||[]).filter(w=>!D.vocab.del[s.id+"|"+w.w]).map(w=>{
    const k=s.id+"|"+w.w, e=D.vocab.edits[k];
    return e?{...w,...e,_k:k}:{...w,_k:k}
  }).concat(add.map(x=>({...x,_k:"+"+s.id+"|"+x.w})));
}

/* ---- 30 kit ---- */
if(window.TUTOR&&Array.isArray(window.TUTOR.kits)){
  window.TUTOR_ORIG=JSON.parse(JSON.stringify(window.TUTOR.kits));
  for(const n in D.kits){
    const i=window.TUTOR.kits.findIndex(k=>k.n===+n);
    if(i>=0)window.TUTOR.kits[i]={...D.kits[n],n:+n,s:window.TUTOR.kits[i].s};
  }
}

window.ContentEdit={KEY,load,data:()=>load()};
})();
