/* Lớp chỉnh sửa nội dung lộ trình (ghi bởi 📅 Quản lý theo tháng → Buổi học).
   Đọc localStorage "deCourseEdit" = { edits:{id: "## id …"}, del:{id:true}, addWeeks:[{m,n,t,out}], addSess:[{wk,id,text}] }
   và áp lên văn bản gốc của lộ trình trước khi course.js đọc. Lỗi thì dùng nguyên bản gốc. */
(function(){
const KEY="deCourseEdit";
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}};
const isS=l=>l.startsWith("## "),isW=l=>l.startsWith("#W "),isM=l=>l.startsWith("#M ");
const sid=l=>(l.slice(3).trim().match(/^(\S+)/)||[""])[0];
const num=l=>+l.slice(3).split("|")[0].trim();
function apply(base){
  const E=load(),edits=E.edits||{},del=E.del||{},addW=E.addWeeks||[],addS=E.addSess||[];
  const L=String(base).split("\n"),out=[];
  for(let i=0;i<L.length;i++){const l=L[i].trim();
    if(isS(l)){const id=sid(l);let j=i+1;while(j<L.length&&!isS(L[j].trim())&&!isW(L[j].trim())&&!isM(L[j].trim()))j++;
      if(del[id]){i=j-1;continue}
      if(edits[id]!=null){out.push(...String(edits[id]).split("\n"));i=j-1;continue}}
    out.push(l)}
  for(const w of addW){
    let mi=out.findIndex(l=>isM(l)&&+l.slice(3).split("|")[0].trim()===+w.m);
    if(mi<0){out.push(`#M ${w.m} | Month ${w.m} | `);mi=out.length-1}
    let j=mi+1;while(j<out.length&&!isM(out[j]))j++;
    out.splice(j,0,`#W ${w.n} | ${w.t||""} | ${w.out||""}`)}
  for(const s of addS){
    if(del[s.id])continue;
    const text=edits[s.id]!=null?edits[s.id]:s.text;
    const h=out.findIndex(l=>isW(l)&&num(l)===+s.wk);if(h<0)continue;
    let j=h+1;while(j<out.length&&!isW(out[j])&&!isM(out[j]))j++;
    out.splice(j,0,...String(text).split("\n"))}
  return out.join("\n")}
window.courseOverlayTxt=base=>{try{return apply(base)}catch(e){console.warn("Course edit layer failed, using the original:",e);return base}};
})();
