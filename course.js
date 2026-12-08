/* ============ 🎓 Lộ trình 0 → A2 · Tháng 1 ============
   20 buổi (16 buổi học + 3 ôn tuần + kiểm tra tháng) đọc từ course-data.js.
   Buổi học đi đủ 6 phần: Mở đầu → Từ mới → Ngữ pháp → Luyện tập → Nghe–Đọc → Nói–Viết. Qua buổi khi phần nói đạt mức trong ⚙.
   Dùng chung bộ chạy bài và các dạng bài của Gia sư (window.TutorAPI). Tiến độ: localStorage "deCourse" (đồng bộ qua sync.js). */
(function(){
const TXT0=[window.COURSE_S].filter(Boolean).join("\n");// Khoá hiện tại: Schritte plus Neu A1. Lộ trình cũ (COURSE_M1..M3) được ẩn, dữ liệu vẫn giữ trong file.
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
const COURSE_SET={id:"course-m1",title:"Lộ trình A2",words:[]};
const CUSTOM=new Map();
const lqx=(s,i)=>{const g=(s.lg||[])[(s.lqg||[])[i]];return g&&g.d.length?{t:g.t,d:g.d}:{t:s.lt||"",d:s.l}};
const igx=(s,i)=>{const g=(s.ig||[])[(s.iqg||[])[i]];return g&&g.d.length?{t:g.t,d:g.d}:{t:"Hội thoại mở đầu",d:s.i}};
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
const sessWords=s=>{if(!s._w){s._w=s.words.map(r=>{const x=word(r);if(!x)console.warn("Lộ trình: thiếu từ",s.id,r);return x}).filter(Boolean)}return s._w};
const monthWords=()=>SESS.flatMap(sessWords);
const weekSess=wk=>SESS.filter(s=>s.wk===wk&&s.kind==="lesson");


/* ---------- Giải thích tự động cho bài tập (dựa vào chủ điểm ngữ pháp của câu) ---------- */
const VC=()=>window.VERB_CONJ||{};
function conjLine(inf){const c=VC()[inf];if(!c||!c.p)return"";const f=c.p.split(";").map(x=>x.split("|")[0].replace(/^\*/,""));const pr=[["ich","tôi"],["du","bạn"],["er/sie","anh ấy/cô ấy"],["wir","chúng tôi"],["ihr","các bạn"],["sie/Sie","họ/Quý vị"]];
  return `Chia <b>${inf}</b>: `+f.map((x,i)=>`${pr[i][0]} <b>${esc(x)}</b> <span class="small">(${pr[i][1]})</span>`).join(" · ")}
function infFromStem(stem){stem=String(stem||"").toLowerCase();for(const e of ["en","n","eln","ern"]){if(VC()[stem+e])return stem+e}return""}
function autoWhy(type,P,it){
  const TW={tmi:"Giờ nói thường: <b>nach</b> = hơn, <b>vor</b> = kém, <b>Viertel</b> = 15 phút, <b>halb</b> + giờ <b>sau</b> (halb neun = 8:30, không phải 9:30).",
    tmw:"Giờ nói thường: <b>nach</b> = hơn, <b>vor</b> = kém, <b>Viertel</b> = 15 phút, <b>halb</b> + giờ <b>sau</b> (halb neun = 8:30).",
    tmo:"Giờ chính thức: giờ (0–24) + <b>Uhr</b> + phút: 14:30 = vierzehn Uhr dreißig; 8:05 = acht Uhr fünf.",
    pr:"Đọc giá: số euro + <b>Euro</b> + số cent, không nói \"Cent\" ở giữa: 3,49 € = drei Euro neunundvierzig; 0,80 € = achtzig Cent.",
    nw:"Số 13–19: số + zehn (sechzehn, siebzehn bỏ bớt chữ). Số 21–99 đọc <b>hàng đơn vị trước</b>: đơn vị + und + chục, viết liền: 24 = vierundzwanzig. 30 = dreißig (ß).",
    snd:"Nguyên âm <b>dài</b> trước 1 phụ âm, trước h hoặc viết đôi (Tag, sehr, Boot); <b>ngắn</b> trước 2 phụ âm (Nacht, bitte). ü: môi tròn như u, lưỡi như i · ö: môi tròn như o, lưỡi như e · ei = ai · ie = i dài.",
    ord:"Câu kể: động từ chia ở <b>vị trí 2</b>. Câu hỏi Có/Không: động từ đứng đầu. Có động từ khuyết thiếu, Perfekt hay động từ tách thì phần còn lại (nguyên mẫu, phân từ, tiền tố) ở <b>cuối câu</b>."};
  TW.nl=TW.nmc=TW.calc=TW.nw;if(TW[type])return TW[type];
  const sent=P[0]||"",hint=(P.join(" ").match(/\(([^)]+)\)/)||[])[1]||"",inf=hint.split(/[\s–,-]/)[0];
  if(type==="art"){const [n,a]=P,g={der:"giống đực",die:"giống cái",das:"giống trung"}[a];let tip="";
    if(/(chen|lein)$/.test(n))tip=" Đuôi -chen/-lein luôn là das.";else if(/(ung|heit|keit|ion|schaft)$/.test(n))tip=" Đuôi -ung/-heit/-keit/-ion luôn là die.";else if(/e$/.test(n)&&a==="die")tip=" Nhiều danh từ đuôi -e là die.";
    return `<b>${a} ${esc(n)}</b> là ${g}.${tip} Học danh từ luôn kèm mạo từ.`}
  if(inf&&VC()[inf])return conjLine(inf);
  if(type==="fill"){const m=sent.match(/([A-Za-zÄÖÜäöüß]+)___/);if(m){const i2=infFromStem(m[1]);if(i2)return conjLine(i2)}}
  const ans=type==="fmc"||type==="mc"||type==="fill"?String(P[1]||""):"",A=" "+ans.toLowerCase()+" ",O=type==="fmc"?" "+P.slice(1).join(" ").toLowerCase()+" ":A;
  const prepGap=/\b(mit|zu|bei|neben|unter|auf|in|an|von|aus|nach)\s+___/i.test(sent);
  if(/\b(dem|im|zum|zur|beim)\b/.test(A)||(prepGap&&/\b(der|dem|den)\b/.test(A)))
    return "Sau <b>in, auf, an, neben, unter</b> (ở đâu?) và <b>mit, zu, bei, von, aus, nach</b> dùng <b>cách 3</b>: der → dem, die → der, das → dem, số nhiều → den. Rút gọn: in dem = im, zu dem = zum, zu der = zur, bei dem = beim.";
  if(/\b(einen|keinen|den|meinen|deinen)\b/.test(A))
    return "Danh từ <b>giống đực làm tân ngữ</b> (cách 4 — sau haben, brauchen, suchen, kaufen, möchten, nehmen, es gibt…): ein → <b>einen</b>, kein → <b>keinen</b>, der → <b>den</b>. Giống cái, trung và số nhiều giữ nguyên.";
  if(/\b(kein|keine|nicht)\b/.test(O)&&/\b(kein|keine|nicht)\b/.test(A))
    return "<b>kein/keine</b> phủ định <b>danh từ</b> (thay cho ein/eine, hoặc danh từ không mạo từ). <b>nicht</b> phủ định động từ, tính từ, tên riêng.";
  if(/ (aus|in) /.test(O)&&/^ ?(aus|in)( |…)/.test(A))return "Woher? (từ đâu đến) → <b>aus</b>: Ich komme aus Vietnam. · Wo? (đang ở đâu) → <b>in</b>: Ich wohne in Berlin.";
  if(/^ (am|um|im|von|bis|ab) /.test(A))return "<b>am</b> + thứ/buổi/ngày · <b>um</b> + giờ · <b>im</b> + tháng/mùa · <b>von … bis …</b> = từ … đến … · <b>ab</b> = từ … trở đi.";
  if(/^ (wer|was|wo|woher|wohin|wie|wann|warum|wie spät|wie viel) $/.test(A))return "Từ hỏi: <b>wer</b> ai · <b>was</b> gì · <b>wo</b> ở đâu · <b>woher</b> từ đâu · <b>wohin</b> đi đâu · <b>wie</b> thế nào · <b>wann</b> khi nào · <b>warum</b> tại sao.";
  if(/(mein|dein|sein|ihr|unser)/.test(O)&&/\b(mein|meine|dein|deine|sein|seine|ihr|ihre|unser|unsere)\b/.test(A))
    return "Sở hữu: ich → mein, du → dein, er → sein, sie → ihr, wir → unser, Sie → Ihr. Thêm <b>-e</b> khi danh từ giống cái hoặc số nhiều (meine Schwester, meine Eltern); giống đực/trung giữ nguyên (mein Bruder, mein Kind).";
  if(/ … (auf|ein|an|fern|mit|ab|aus|um|zu|weg|los) /.test(A))return "<b>Động từ tách</b>: phần chia đứng vị trí 2, tiền tố (auf, ein, an, fern, mit, ab…) đứng <b>cuối câu</b>.";
  if(/\b(ge\w+t|\w+iert|besucht)\b/.test(A))return "<b>Perfekt</b>: haben (vị trí 2) + phân từ II (cuối câu). Có quy tắc: ge + gốc + t; động từ -ieren và be-/ver- không thêm ge-; động từ tách: ein-<b>ge</b>-kauft.";
  if(/\b(kann|kannst|können|könnt|muss|musst|müssen|müsst|will|willst|wollen|wollt|möchte|möchtest|möchten|möchtet)\b/.test(A))
    return "Động từ khuyết thiếu: ich/er <b>kann · muss · will · möchte</b> (không đuôi), du kannst · musst · willst · möchtest; động từ chính ở dạng nguyên mẫu, <b>cuối câu</b>.";
  if(/\b(bin|bist|ist|sind|seid)\b/.test(A))return conjLine("sein")||"sein: ich bin, du bist, er ist, wir sind, ihr seid, sie/Sie sind.";
  if(/\b(habe|hast|hat|haben|habt)\b/.test(A))return conjLine("haben")||"haben: ich habe, du hast, er hat, wir haben, ihr habt, sie/Sie haben.";
  if(/ (er|sie|es) /.test(O)&&/^ (er|sie|es) $/.test(A))return "Thay danh từ bằng đại từ theo <b>giống của từ</b>: der → er, die → sie, das → es — kể cả đồ vật.";
  if(/^ (kostet|kosten) $/.test(A))return "Một vật: Was <b>kostet</b> …? · Nhiều vật (số nhiều): Was <b>kosten</b> …?";
  if(/^ (gern|lieber|am liebsten) $/.test(A))return "<b>gern</b> = thích · <b>lieber</b> = thích hơn · <b>am liebsten</b> = thích nhất; đứng sau động từ: Ich esse gern Reis.";
  if(/^ (zu|sehr|ziemlich) /.test(A))return "<b>zu</b> + tính từ = quá (mức không chấp nhận): zu teuer · <b>sehr</b> = rất · <b>ziemlich</b> = khá.";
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
    case"mc":{const [q,c,...ws]=P;return{type:"mc",q:`<p class="qlabel">Chọn đáp án đúng</p><div class="tsent">${q}</div>`,opts:optsOf(c,ws),after:`Đáp án: <b>${esc(c)}</b>`,sayAfter:isDe(c)?c:undefined}}
    case"fill":{const [sent,ans,hint]=P;return{type:"fill",sent,ans:ans.split("…").map(x=>x.trim()),hint:hint||""}}
    case"fmc":{const [sent,c,...ws]=P,parts=c.split(" … "),full=sent.split("___").map((p,i)=>p+(parts[i]!=null&&i<parts.length?parts[i]:"")).join("");
      return{type:"mc",q:`<p class="qlabel">Chọn từ đúng điền vào chỗ trống</p><div class="tsent">${esc(sent).replace(/___/g,'<span class="tgap">___</span>')}</div>`,opts:optsOf(c,ws),
        layout:ws.length===2&&[c,...ws].every(x=>x.length<=10)?"g3":"",after:`Câu đúng: <b>${esc(full)}</b>`,sayAfter:full.replace(/\(.*?\)/g,"").trim()}}
    case"ord":return{type:"order",l:["",P[0],P[1]||""]};
    case"tr":{const alts=P[1].split(" / ").map(x=>x.trim());return{type:"type",q:`<p class="qlabel">Dịch sang tiếng Đức</p><div class="qbig vi tlong">${esc(P[0])}</div>`,ans:alts,ph:"Viết bằng tiếng Đức…",after:`Đáp án: <b>${esc(alts[0])}</b>`,sayAfter:alts[0]}}
    case"ty":{const alts=P[2].split(" / ").map(x=>x.trim());return{type:"type",q:`<p class="qlabel">${esc(P[0])}</p><div class="qbig tlong">${P[1]}</div>`,ans:alts,ph:"Viết bằng tiếng Đức…",after:`Đáp án: <b>${esc(alts[0])}</b>`,sayAfter:alts[0]}}
    case"lmc":{const [a,c,...ws]=P;return{type:"mc",q:`<p class="qlabel">Nghe rồi chọn đáp án đúng</p>`,audio:true,say:{text:a},opts:optsOf(c,ws),layout:[c,...ws].every(x=>x.length<=6)?(ws.length===1?"g2":"g3"):"",after:`Bạn vừa nghe: <b>${esc(a)}</b>`}}
    case"snd":{const [a,c,o]=P;return{type:"mc",q:`<p class="qlabel">Nghe và chọn âm bạn nghe thấy</p>`,audio:true,say:{text:a},layout:"g2",opts:optsOf(c,[o]),after:`Bạn vừa nghe: <b>${esc(a)}</b> → ${esc(c)}`}}
    case"art":{const [n,a]=P,x=word(n),m=x?x.w.m:"";return{type:"mc",q:`<p class="qlabel">Chọn đúng mạo từ</p><div class="qbig">${esc(n)}</div>${m?`<div class="small center">${esc(m)}</div>`:""}`,layout:"g3",fixed:true,
      opts:["der","die","das"].map(o=>({h:`<span class="g-${o}">${o}</span>`,ok:o===a})),w:x&&x.w.a===a?x:undefined,after:`<b>${a} ${esc(n)}</b>`,sayAfter:`${a} ${n}`}}
    case"dict":return{type:"dict",text:P[0]};
    case"nl":{const [a,b]=rangeOf(P[0]),n=rnd(a,b);return{type:"type",q:`<p class="qlabel">Nghe rồi viết số (bằng chữ số)</p>`,audio:true,say:{text:numW(n)},check:i=>String(i).replace(/\D/g,"")===String(n),after:`<b>${n}</b> = ${esc(numW(n))}`}}
    case"nw":{const [a,b]=rangeOf(P[0]),n=rnd(a,b),w=numW(n);return{type:"type",q:`<p class="qlabel">Viết số bằng chữ tiếng Đức</p><div class="qbig">${n}</div>`,
      check:i=>{const f=V().fold(i).replace(/ /g,""),m=DC().numMap().get(f);return!!m&&m.n===n&&m.kind!=="ord"},after:`${n} = <b>${esc(w)}</b>`,sayAfter:w}}
    case"nmc":{const [a,b]=rangeOf(P[0]),n=rnd(a,b),cand=new Set();
      if(n>=13&&n<=99&&n%10&&Math.floor(n/10)!==n%10){const sw=(n%10)*10+Math.floor(n/10);if(sw>=a&&sw<=b||b>=20)cand.add(sw)}
      for(const d of shuffle([1,-1,10,-10,2,-2,3,-3]))if(cand.size<4){const m=n+d;if(m>=Math.max(0,a-3)&&m!==n)cand.add(m)}
      const ws=[...cand].slice(0,2).map(String);return{type:"mc",q:`<p class="qlabel">Nghe rồi chọn số đúng</p>`,audio:true,say:{text:numW(n)},layout:"g3",opts:optsOf(String(n),ws),after:`Bạn vừa nghe: <b>${esc(numW(n))}</b> = ${n}`}}
    case"calc":{const m=P[0].match(/^(\d+)([+-])(\d+)$/),x=+m[1],y=+m[3],r=m[2]==="+"?x+y:x-y,txt=`${numW(x)} ${m[2]==="+"?"plus":"minus"} ${numW(y)}`;
      return{type:"type",q:`<p class="qlabel">Nghe phép tính rồi viết kết quả (bằng số)</p>`,audio:true,say:{text:txt},check:i=>String(i).replace(/\D/g,"")===String(r),after:`${esc(txt)} = <b>${r}</b> (${esc(numW(r))})`,sayAfter:`${txt} ist ${numW(r)}`}}
    case"sp":{const n=P[0],txt=n.toUpperCase().split("").map(c=>LETTER[c]||c).join(", ");
      return{type:"type",q:`<p class="qlabel">Nghe đánh vần rồi viết lại tên</p>`,audio:true,say:{text:txt},check:i=>V().fold(i).replace(/[\s–-]/g,"")===V().fold(n),after:`<b>${esc(n)}</b> = ${esc(n.toUpperCase().split("").join(" – "))}`}}
    case"ph":{const d=P[0].replace(/\D/g,""),txt=P[0].split(/\s+/).map(g=>g.split("").map(digitW).join(" ")).join(", ");
      return{type:"type",q:`<p class="qlabel">Nghe rồi viết số điện thoại (bằng số)</p>`,audio:true,say:{text:txt},check:i=>String(i).replace(/\D/g,"")===d,after:`<b>${esc(P[0])}</b><br><span class="small">${esc(txt)}</span>`}}
    case"lty":{const [a,ans,label]=P,alts=ans.split(" / ").map(x=>x.trim());return{type:"type",q:`<p class="qlabel">${esc(label||"Nghe rồi viết")}</p>`,audio:true,say:{text:a},ans:alts,ph:"Viết vào ô…",after:`Bạn vừa nghe: <b>${esc(a)}</b>`}}
    case"tmo":case"tmi":case"tmw":{const [H,Mi]=P[0].split(":").map(Number),td=T().timeDe(H,Mi),fmt=(h,m)=>`${h}:${String(m).padStart(2,"0")}`;
      if(type==="tmw")return{type:"type",q:`<p class="qlabel">Nói giờ kiểu thông thường (viết bằng chữ)</p><div class="qbig">🕒 ${fmt(H>12?H-12:H,Mi)}</div>`,ans:td.acc,ph:"vd: halb acht",after:`<b>${esc(td.inf)}</b>`,sayAfter:td.inf};
      const ws=new Set(),add=(h,m)=>{h=(h+24)%24;const f=fmt(h,m);if(f!==fmt(H,Mi))ws.add(f)};
      if(type==="tmi"){if(Mi===30){add(H+1,30);add(H,0)}else if(Mi===15||Mi===45){add(H,60-Mi);add(H+(Mi===45?1:-1),Mi)}else{add(H,(60-Mi)%60);add(H+1,Mi)}}else{add(H,(Mi+30)%60);add(H+(H<12?12:-12),Mi);add(H+2,Mi)}
      const text=type==="tmi"?td.inf:td.acc[2];return{type:"mc",q:`<p class="qlabel">Nghe rồi chọn giờ đúng</p>`,audio:true,say:{text},layout:"g3",opts:optsOf(fmt(H,Mi),[...ws].slice(0,2)),after:`Bạn vừa nghe: <b>${esc(text)}</b> = ${fmt(H,Mi)}`}}
    case"pr":{const [e,c]=P[0].split(",").map(Number),txt=(e===1?"ein":numW(e))+" Euro"+(c?" "+numW(c):"");
      return{type:"type",q:`<p class="qlabel">Nghe giá rồi viết bằng số (vd: 3,49)</p>`,audio:true,say:{text:txt},check:i=>String(i).replace(/[^\d]/g,"")===String(e)+(c?String(c).padStart(2,"0"):"")||(!c&&String(i).replace(/[^\d]/g,"")===e+"00"),after:`<b>${esc(P[0])} €</b> = ${esc(txt)}`,sayAfter:txt}}
    case"say":return window.ParaApp&&T().R.para?{type:"para",items:[{de:P[0],vi:P[1]||""}],label:"🗣 Đọc to"}:{type:"speak",text:P[0],label:"Đọc to",sub:esc(P[1]||"")}
  }
  console.warn("Lộ trình: dạng bài lạ",type);return null}
const lines=(s,k)=>s[k].map((l,i)=>({l,src:`${s.id}|${k}|${i}`}));
function fromSrc(src){const [id,k,i]=src.split("|"),s=BY[id];if(!s)return null;
  if(k==="gx"||k==="x")return exItem(s[k][+i],src);
  if(k==="iq"){const q=s.iq[+i];return q?{type:"listenq",x:igx(s,+i),q,first:false,title:"Mở đầu",src}:null}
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
const PARTS=[["c_in","🎬 Mở đầu",3],["tu","🆕 Từ mới",10],["ngu","🧩 Ngữ pháp",10],["c_lt","🏋️ Luyện tập",15],["c_nd","👂 Nghe – Đọc",9],["c_nv","🗣 Nói – Viết",8]];

function buildLesson(s,st){
  const ws=sessWords(s),pool=poolW(),t=T();
  if(st==="c_in"){const items=[intro(`<div class="tintro cin"><div class="small">Tuần ${s.wk} · Buổi ${s.id.split(".")[1]} · khoảng 55 phút</div><h2 class="tkh">${esc(s.title)}</h2>
      <p class="cgoal">🎯 <b>Hết buổi bạn nói được:</b> ${esc(s.goal)}</p>
      <ol class="cplan">${PARTS.map(p=>`<li>${p[1]} <span class="small">${p[2]}′</span></li>`).join("")}</ol>
      ${s.i.length?`<p class="small">Bắt đầu: nghe đoạn hội thoại ngắn rồi đoán ý — chưa cần hiểu hết.</p>`:""}</div>`,s.i.length?"Nghe hội thoại mở đầu →":"Bắt đầu →")];
    s.iq.forEach((q,i)=>items.push({type:"listenq",x:igx(s,i),q,first:i===0,title:"Mở đầu",src:`${s.id}|iq|${i}`}));return items}
  if(st==="tu"){if(!ws.length)return[];
    const items=[intro(`<div class="tintro"><div class="big">🆕</div><p>Buổi này có <b>${ws.length} từ và cụm từ mới</b>. Mỗi thẻ: nghe 🔊, đọc thử 🎤, xem ví dụ. Sau đó nghe và làm nhanh bài kiểm tra.</p><div class="tchips">${ws.map(x=>`<span class="chip">${V().termHtml(x.w)}</span>`).join("")}</div></div>`,"Xem thẻ từ")];
    ws.forEach((x,i)=>items.push({type:"card",w:x,idx:i+1,of:ws.length}));
    shuffle(ws).slice(0,3).forEach(x=>items.push(t.listenWord(x,pool)));
    shuffle(ws).slice(0,12).forEach((x,i)=>items.push(t.mcWord(x,pool,i%2?"vi":"de")));
    return items}
  if(st==="ngu"){const items=[];if(s.g.length)items.push(intro(`<div class="tnote">${gramHtml(s)}</div>`,s.gx.length?"Làm bài tập ngữ pháp":"Đã hiểu ✓",true));
    lines(s,"gx").forEach(o=>{const it=exItem(o.l,o.src);it&&items.push(it)});return items}
  if(st==="c_lt"){const items=lines(s,"x").map(o=>exItem(o.l,o.src)).filter(Boolean);
    shuffle(ws.filter(x=>x.w.t==="n"||x.w.t==="phr")).slice(0,2).forEach(x=>{const it=t.typeWord(x);it.src=`_|w|${x.w.w}`;items.push(it)});
    return items.length?[intro(`<div class="tintro"><div class="big">🏋️</div><p><b>${items.length} câu luyện tập</b>, dễ trước khó sau: nghe, trắc nghiệm, điền từ, sắp xếp câu, dịch.</p></div>`,"Bắt đầu"),...items]:[]}
  if(st==="c_nd"){const items=[];
    s.lq.forEach((q,i)=>items.push({type:"listenq",x:lqx(s,i),q,first:i===0,title:s.lt,src:`${s.id}|lq|${i}`}));
    (s.lds||[]).forEach((t,i)=>items.push({type:"dict",text:t,src:`${s.id}|ld|${i}`}));
    const RG=s.rg.length?s.rg:[{t:s.rt||"",d:s.r}];RG.forEach((g,gi)=>{if(!g.d.length)return;items.push({type:"read",x:{t:g.t,d:g.d}});s.rq.forEach((q,i)=>{if(((s.rqg||[])[i]??0)===gi)items.push({type:"readq",x:{t:g.t,d:g.d},q,src:`${s.id}|rq|${i}`})})});
    return items}
  if(st==="c_nv")return speakWrite(s,true);
  return[]}
function speakWrite(s,shadow){
  const items=[],L=s.t.filter(l=>l[1]);
  if(L.length&&window.ParaApp&&T().R.para){   // đầu ra: đọc từng câu (chấm từng âm, tô màu từng từ) → cả đoạn → che chữ; mọi câu đạt mức trong ⚙ mới qua
    items.push({type:"para",items:L.map(l=>({de:l[1],vi:l[2]||"",sp:l[0]})),saveTitle:`Buổi ${s.id}: ${s.title}`,
      label:s.kind==="lesson"?"🎯 Đầu ra của buổi: đọc từng câu, rồi cả đoạn, rồi che chữ nói thuộc":"🎯 Đầu ra của tuần: đọc từng câu, rồi cả đoạn, cố gắng che chữ",
      onResult:st=>{const cs=C.s[s.id]=C.s[s.id]||{},o=cs.say||{};cs.say={pass:Math.max(o.pass||0,st.pass),n:st.n,all:!!(o.all||st.allPass)};
        if(st.whole!=null)cs.flu=Math.max(cs.flu||0,st.whole);cs.t=Date.now();saveC()}});
    s.ans.forEach(a=>items.push({type:"answer",s:a}));
    s.w.forEach(w=>{const wi={type:"write",wq:w};items.push(wi);items.push({type:"para",from:wi,text:w[1],label:"🎤 Đọc to đoạn bạn vừa viết",saveTitle:`Buổi ${s.id}: ${s.title} (bài viết)`})});
    return items}
  if(shadow&&L.length){items.push(intro(`<div class="tintro"><div class="big">🗣</div><p><b>Nói nhại theo (shadowing):</b> nghe từng câu rồi nói lại ngay, bắt chước ngữ điệu. Sau đó nói liền cả đoạn — đây là đầu ra của buổi.</p></div>`,"Bắt đầu"));
    L.slice(0,6).forEach((l,i)=>items.push({type:"speak",text:l[1],label:`Nói theo câu ${i+1}/${Math.min(6,L.length)} · <b>${esc(l[0])}</b>`,sub:esc(l[2]||"")}))}
  s.ans.forEach(a=>items.push({type:"answer",s:a}));
  const rec=(r,j,mode)=>{if(!j.ok)return;const cs=C.s[s.id]=C.s[s.id]||{};cs.flu=Math.max(cs.flu||0,r.pct);if(mode==="vi")cs.star=1;saveC()};
  if(L.length>=6){const h=Math.ceil(L.length/2);
    items.push({type:"passage",lines:L.slice(0,h),label:"🧱 Nối câu (1/2): nói liền nửa đầu"});
    items.push({type:"passage",lines:L.slice(h),label:"🧱 Nối câu (2/2): nói liền nửa sau"})}
  if(L.length)items.push({type:"passage",lines:L,label:s.kind==="lesson"?"🎯 Đầu ra của buổi: nói trôi chảy cả đoạn":"🎯 Đầu ra của tuần: nói cả đoạn, cố gắng không nhìn chữ (🇻🇳)",final:true,onResult:rec});
  s.w.forEach(w=>{const wi={type:"write",wq:w};items.push(wi);if(window.ParaApp&&T().R.para)items.push({type:"para",from:wi,text:w[1],label:"🎤 Đọc to đoạn bạn vừa viết",saveTitle:`Buổi ${s.id}: ${s.title} (bài viết)`})});
  return items}
/* Ôn tuần: 20 câu từ cả tuần */
function buildReview(s,st){
  const ss=weekSess(s.wk),t=T(),pool=poolW();
  if(st==="c_in")return[intro(`<div class="tintro cin"><div class="small">Tuần ${s.wk} · Buổi ôn tập (thứ Sáu) · khoảng 60 phút</div><h2 class="tkh">${esc(s.title)}</h2>
    <p class="cgoal">🎯 <b>Đầu ra tuần:</b> ${esc(s.goal)}</p><ol class="cplan"><li>📝 Kiểm tra 20 câu (cần ≥ 75%)</li><li>🗣 Nói đoạn đầu ra của tuần</li><li>✍️ Viết đoạn ngắn</li></ol>
    <p class="small">Ôn lại các buổi: ${ss.map(x=>esc(x.title)).join(" · ")}</p></div>`,"Bắt đầu kiểm tra →")];
  if(st==="c_rt"){const own=lines(s,"x").map(o=>exItem(o.l,o.src)).filter(Boolean);
    const ex=shuffle(ss.flatMap(x=>[...lines(x,"gx"),...lines(x,"x")]).filter(o=>!/^say:/.test(o.l))).slice(0,Math.max(0,12-own.length)).map(o=>exItem(o.l,o.src)).filter(Boolean);
    const lq=shuffle(ss.flatMap(x=>x.lq.map((q,i)=>({type:"listenq",x:lqx(x,i),q,first:true,title:x.lt,src:`${x.id}|lq|${i}`})))).slice(0,2);
    const vw=shuffle(ss.flatMap(sessWords)).slice(0,20-own.length-ex.length-lq.length);
    return shuffle([...own,...ex,...lq,...vocabMix(vw,pool)])}
  if(st==="c_nv")return speakWrite(s,false);
  return[]}
/* Kiểm tra tháng: 40 câu (nghe 10 · đọc 10 · từ & ngữ pháp 15 · viết 5) + nói + viết đoạn */
function buildTest(s,st){
  const ex=s.kind==="exam",ss=SESS.filter(x=>x.kind==="lesson"&&(ex?x.m<=s.m:x.m===s.m)),t=T(),pool=poolW(),N=ex?{nghe:15,doc:15,c_tn:20,viet:6}:{nghe:10,doc:10,c_tn:15,viet:5};
  if(st==="c_in"&&ex)return[intro(`<div class="tintro cin"><div class="small">Tuần ${s.wk} · Thi thử A1 · mô phỏng Start Deutsch 1</div><h2 class="tkh">${esc(s.title)}</h2>
    <p class="cgoal">🎯 ${esc(s.goal)}</p><ol class="cplan">${stepsOf(s).filter(x=>x!=="c_in").map(x=>`<li>${T().STEP[x].i} ${T().STEP[x].t}${N[x]?`: ${N[x]} câu`:""}</li>`).join("")}</ol>
    <p class="small">Đề lấy từ toàn bộ tháng 1–${s.m}. Cần ≥ 60% mỗi phần (như thi thật).</p></div>`,"Bắt đầu →")];
  if(st==="c_in")return[intro(`<div class="tintro cin"><div class="small">Tuần ${s.wk} · thứ Sáu · khoảng 60 phút</div><h2 class="tkh">${esc(s.title)}</h2>
    <p class="cgoal">🎯 ${esc(s.goal)}</p><ol class="cplan"><li>👂 Nghe: 10 câu</li><li>📖 Đọc: 10 câu</li><li>🧩 Từ & ngữ pháp: 15 câu</li><li>✍️ Viết: 5 câu</li><li>🗣 Nói 1 phút + viết đoạn 50 từ</li></ol>
    <p class="small">Qua tháng 1 khi 40 câu đạt ≥ 75%, phần nói đạt chuẩn và đoạn viết có đủ tên, tuổi, nơi ở, ít nhất 3 người trong gia đình.</p></div>`,"Bắt đầu →")];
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

/* ---------- Chạy một buổi ---------- */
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
  if(it.type==="dict")return{q:"✍️ Nghe và chép lại câu",a:it.text};
  if(it.type==="mc"&&it.opts){const o=it.opts.find(x=>x.ok);return{q:stripH(it.q)+(it.say&&it.say.text?" 🔊 "+stripH(it.say.text):""),a:o?stripH(o.h):""}}
  return{q:stripH(it.q||it.sent||it.text||""),a:stripH(it.after||it.ans||"")}}
const INTRO=new Set(["intro","card","read"]);
/* Nhớ câu đã làm đúng (deCourse.s[id].ok). Lần sau vào buổi thì bỏ các câu đó, chỉ đưa câu chưa đúng. */
function markOk(s,it){const k=keyOf(it);if(!k)return;const cs=C.s[s.id]=C.s[s.id]||{};cs.ok=cs.ok||{};cs.ok[k]=1;saveC()}
/* Ghi lại mọi câu đã trả lời: đúng/sai, đáp án, thuộc phần nào (cs.h); câu đúng cũng vào cs.ok để không hiện lại. */
function markAns(s,it,good){const k=keyOf(it);if(!k)return;const cs=C.s[s.id]=C.s[s.id]||{};
  const b=briefOf(it)||{},st=(typeof RUN!=="undefined"&&RUN&&RUN.steps)?RUN.steps[RUN.si]:null;
  cs.h=cs.h||{};cs.h[k]={r:good?1:0,q:b.q||"",a:b.a||"",st,t:Date.now()};
  if(good){cs.ok=cs.ok||{};cs.ok[k]=1}
  C.days=C.days||{};const dk=dayKey();C.days[dk]=(C.days[dk]||0)+1;
  saveC()}
const PART_ORDER=[["c_in","🎬 Mở đầu"],["tu","🆕 Từ mới"],["ngu","🧩 Ngữ pháp"],["c_lt","🏋️ Luyện tập"],["c_nd","👂 Nghe – Đọc"],["c_nv","🗣️ Nói – Viết"]];
/* Toàn bộ câu hỏi của một phần (không phụ thuộc lần ngẫu nhiên) */
function poolOf(s,st){
  const out=[];const push=it=>{if(!it)return;const k=keyOf(it);if(k)out.push({key:k,b:briefOf(it)})};
  if(st==="c_in")(s.iq||[]).forEach((q,i)=>push({type:"listenq",x:igx(s,i),q,src:`${s.id}|iq|${i}`}));
  else if(st==="tu")sessWords(s).forEach(x=>push({type:"mcWord",w:x}));
  else if(st==="ngu")lines(s,"gx").forEach(o=>push(exItem(o.l,o.src)));
  else if(st==="c_lt")lines(s,"x").forEach(o=>push(exItem(o.l,o.src)));
  else if(st==="c_nd"){(s.lds||[]).forEach((t,i)=>push({type:"dict",text:t,src:`${s.id}|ld|${i}`}));s.lq.forEach((q,i)=>push({type:"listenq",x:lqx(s,i),q,src:`${s.id}|lq|${i}`}));s.rq.forEach((q,i)=>push({type:"readq",x:rqx(s,i),q,src:`${s.id}|rq|${i}`}))}
  return out}
/* Thống kê từng câu của một phần: chưa làm / đúng / sai */
function partStats(s,st){
  const cs=C.s[s.id]||{},h=cs.h||{},ok=cs.ok||{},rows=[],seen=new Set();
  const row=(k,b)=>({key:k,q:(b&&b.q)||"",a:(b&&b.a)||"",status:h[k]?(h[k].r?"ok":"bad"):(ok[k]?"ok":"new")});
  poolOf(s,st).forEach(e=>{if(seen.has(e.key))return;seen.add(e.key);rows.push(row(e.key,e.b))});
  Object.keys(h).forEach(k=>{if(seen.has(k)||h[k].st!==st)return;seen.add(k);rows.push(row(k,h[k]))});
  return rows}
function openPartModal(s,st){
  const part=PART_ORDER.find(p=>p[0]===st)||[st,st];const rows=partStats(s,st);
  const g={bad:[],new:[],ok:[]};rows.forEach(r=>g[r.status].push(r));
  const sec=(t,arr,cls)=>arr.length?`<h4 class="pm-h ${cls}">${t} (${arr.length})</h4>${arr.map(r=>`<div class="pm-row ${cls}"><div class="pm-q">${esc(r.q)}</div><div class="pm-a">Đáp án: <b>${esc(r.a)}</b></div></div>`).join("")}`:"";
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
    <p class="small">Tổng ${rows.length} câu · ✅ đúng ${g.ok.length} · ❌ sai ${g.bad.length} · ⬜ chưa làm ${g.new.length}</p>
    ${sec("❌ Làm sai",g.bad,"bad")}${sec("⬜ Chưa làm",g.new,"new")}${sec("✅ Làm đúng",g.ok,"ok")}
    ${rows.length?"":`<p class="small center">Phần này chưa có câu hỏi để xem.</p>`}
    <div class="row">${st==="ngu"&&s.g.length?`<button class="ibtn" data-x="theory">📖 Xem lý thuyết</button>`:""}<button class="prim" data-x="go">▶ Làm phần này</button></div></div>`;
  m.onclick=e=>{if(e.target===m||e.target.closest('[data-x="close"]')){m.remove();return}
    if(e.target.closest('[data-x="theory"]')){m.querySelector(".pm-box").innerHTML=`<div class="pm-top"><b>📖 Lý thuyết · ${esc(s.title)}</b><button class="ibtn mini" data-x="close">✕</button></div><div class="tnote">${gramHtml(s)}</div><div class="row"><button class="ibtn" data-x="back">‹ Danh sách câu</button><button class="prim" data-x="go">▶ Làm phần này</button></div>`;return}
    if(e.target.closest('[data-x="back"]')){openPartModal(s,st);return}
    if(e.target.closest('[data-x="go"]')){m.remove();startSess(s,[st])}};
}
function freshItems(s,items){const ok=(C.s[s.id]&&C.s[s.id].ok)||{};if(!Object.keys(ok).length)return items;
  const done=it=>!INTRO.has(it.type)&&!!(keyOf(it)&&ok[keyOf(it)]);
  const noIntro=items.filter(it=>it.type!=="intro");   // đã học rồi thì bỏ màn giới thiệu
  if(!noIntro.some(it=>!INTRO.has(it.type)&&!done(it)))return noIntro;   // đã đúng hết → làm lại đủ
  return noIntro.filter(it=>INTRO.has(it.type)||!done(it))}
function startSess(s,steps,extra={}){
  const meta={title:extra.title||`${s.kind==="lesson"?"Buổi "+s.id:s.title}`,steps:steps||stepsOf(s),sess:s,
    build:st=>extra.items&&st===extra.only?extra.items:freshItems(s,(s.kind==="review"?buildReview:s.kind==="test"||s.kind==="exam"?buildTest:buildLesson)(s,st)),
    onStep:(st,p)=>{const cs=C.s[s.id]=C.s[s.id]||{};cs.p=cs.p||{};cs.p[st]=Math.max(cs.p[st]??-1,p??100);cs.t=Date.now();C.last=s.id;saveC()},
    onAnswer:(it,good)=>markAns(s,it,good),onFinish:run=>finishSess(s,run,extra),onExit:()=>sessPage(s.id)};
  T().start(meta)}
/* Buổi học chỉ được tính qua khi đã làm đúng hết các câu của 5 phần (phần Nói–Viết chấm riêng bằng sayDone). */
function partDone(s,st){const rows=partStats(s,st);return rows.every(r=>r.status==="ok")}
function lessonPartsDone(s){return PART_ORDER.every(([st])=>st==="c_nv"||partDone(s,st))}
/* Ôn nhớ có khoảng cách: sau khi qua buổi, ôn lại sau 1, 2 rồi 4 ngày (tức 1, 3, 7 ngày kể từ lần đầu). */
const REV_GAP=[1,2,4];
function revDue(){const R=C.rev||{};return SESS.filter(s=>{const r=R[s.id];return r&&r.n<REV_GAP.length&&Date.now()>=r.at+REV_GAP[r.n]*864e5})}
function finishSess(s,run,extra){
  const cs=C.s[s.id]=C.s[s.id]||{},gate=gateOf(s);
  // Sổ lỗi sai: thêm câu sai, gỡ câu đã làm đúng lại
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
  root.innerHTML=`<div class="vtop"><button class="ibtn" data-c="sess" data-id="${s.id}" aria-label="Quay lại">‹</button><div class="vtitle">Tổng kết ${esc(s.kind==="lesson"?"buổi "+s.id:s.title)}</div><span></span></div>
    <div class="card center"><div class="big">${!gated?"✅":pass?"🎉":"💪"}</div><div class="score">${gated&&p!=null?p+"%":"Xong"}</div><p><b>${esc(s.title)}</b></p>
      ${pass?`<p class="cpass">✅ Đã qua buổi.${s.kind==="test"?" Chúc mừng bạn đã hoàn thành tháng ${s.m}! 🇩🇪":""}</p>`:`<p class="cfail">Chưa qua buổi — ${noSay()||!s.t.length?"cần đạt điều kiện dưới đây":"cần đủ cả hai điều kiện dưới đây"}.</p>`}
      ${condHtml(s)}
      ${cs.flu?`<p class="small">🎯 Nói cả đoạn: tốt nhất ${cs.flu}%${cs.star?" · ⭐ thuộc lòng":""}</p>`:""}</div>
    <div class="card">${rows}</div>
    ${wrongN?`<div class="card"><p>📒 <b>${wrongN} câu sai</b> đã vào Sổ lỗi sai — sẽ quay lại ở phần Kiểm tra bài cũ của buổi sau.</p><div class="row"><button class="ibtn" data-c="redo">🔁 Làm lại ngay ${wrongN} câu sai</button></div></div>`:""}
    <div class="row">${pass&&nx?`<button class="prim" data-c="sess" data-id="${nx.id}">Tiếp: ${esc(nx.kind==="lesson"?"Buổi "+nx.id:nx.title)} →</button>`:""}
      ${!testOk?`<button class="prim" data-c="retest" data-id="${s.id}">Làm lại bài kiểm tra</button>`:""}${testOk&&!sayOk?`<button class="prim" data-c="resay" data-id="${s.id}">🗣 Luyện tiếp phần nói</button>`:""}<button class="ibtn" data-c="home">Lộ trình</button></div>`;
  if(newly&&window.SFX)setTimeout(()=>SFX.win(),300);
  finishSess.last={s,wrong:run.wrong.filter(it=>it.src).map(it=>it.src)}}
const noSay=()=>!!(T()&&T().noSpeak&&T().noSpeak());
const sayDone=s=>!s.t.length||noSay()||!!(C.s[s.id]&&C.s[s.id].say&&C.s[s.id].say.all);
function condHtml(s){const c=C.s[s.id]||{},g=gateOf(s),sy=c.say,tOk=!g.st.length||(c.best??-1)>=g.min,sOk=sayDone(s);const pOk=s.kind==='lesson'&&lessonPartsDone(s);
  return `<div class="ccond">${s.kind==="lesson"?`<div class="${pOk?"ok":""}">${pOk?"✅":"⬜"} Làm đúng hết câu ở 5 phần: Mở đầu, Từ mới, Ngữ pháp, Luyện tập, Nghe–Đọc</div>`:""}${g.st.length?`<div class="${tOk?"ok":""}">${tOk?"✅":"⬜"} ${s.kind==="lesson"?"Kiểm tra cuối buổi":s.kind==="review"?"Kiểm tra tuần":s.kind==="exam"?"Các phần thi":"Bài kiểm tra 40 câu"} ≥ ${g.min}%${c.best!=null&&c.best>=0?` · tốt nhất ${c.best}%`:" · chưa làm"}</div>`:""}
    ${s.t.length&&noSay()?`<div class="small">🔇 Đang ở chế độ không nói — bỏ qua phần nói, chỉ tính các phần khác.</div>`:s.t.length?`<div class="${sOk?"ok":""}">${sOk?"✅":"⬜"} Nói đoạn đầu ra: mọi câu ≥ ${window.ParaApp?ParaApp.pass():75}%${sy?` · đã đạt ${sy.pass}/${sy.n} câu`:" · chưa làm"}</div>`:""}</div>`}
/* ---------- Trang lộ trình & trang buổi ---------- */
const isDone=s=>{const c=C.s[s.id];return !!(c&&c.done)&&(s.kind!=="lesson"||lessonPartsDone(s))};
const stOf=s=>{const c=C.s[s.id];return isDone(s)?"done":c&&c.t?"part":""};
const curSess=()=>SESS.find(s=>!isDone(s))||SESS[SESS.length-1];
const label=s=>s.kind==="lesson"?(/\.0$/.test(s.id)?s.title:`B${s.id.split(".")[1]} · ${s.title}`):s.title;
/* Ngày học: mỗi ngày đếm số câu đã làm (dùng cho chuỗi ngày, lịch tuần, vòng tiến độ) */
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
  const hello=now.getHours()<11?"Chào buổi sáng":now.getHours()<18?"Chào buổi chiều":"Chào buổi tối";
  const dateTxt=now.toLocaleDateString("vi-VN",{weekday:"long",day:"numeric",month:"long"});
  const pctAll=Math.round(100*done/SESS.length);
  const due=revDue();
  const plan=[
    `<li class="pi"><span class="pico">🎓</span><div><b>${esc(label(cur))}</b><small>Buổi hiện tại · khoảng 55 phút</small></div><button class="prim sm" data-c="sess" data-id="${cur.id}">${C.s[cur.id]?"Tiếp":"Bắt đầu"}</button></li>`,
    due.length?`<li class="pi"><span class="pico">🔁</span><div><b>Ôn nhớ · ${due.length} buổi đến hạn</b><small>Ôn lại sau 1, 3 và 7 ngày để nhớ lâu</small></div><button class="prim sm" data-c="rev" data-id="${due[0].id}">Ôn</button></li>`:"",
    wrongN?`<li class="pi"><span class="pico">📒</span><div><b>Sổ lỗi sai · ${wrongN} câu</b><small>Làm lại để nhớ lâu</small></div><button class="ibtn sm" data-c="book">Làm</button></li>`:"",
    `<li class="pi"><span class="pico">🗂</span><div><b>Ôn từ vựng</b><small>khoảng 5 phút</small></div><button class="ibtn sm" data-nav="vocab">Mở</button></li>`
  ].join("");
  const mods=[
    {c:"m1",i:"🎓",t:"Lộ trình",s:`${done}/${SESS.length} buổi`,nav:"tutor"},
    {c:"m2",i:"🗂",t:"Từ vựng",s:"Ôn và thêm từ",nav:"vocab"},
    {c:"m3",i:"🔍",t:"Tra từ",s:"Nghĩa, IPA, ví dụ",nav:"dict"},
    {c:"m4",i:"🎤",t:"Phát âm",s:"Đọc và chấm điểm",nav:"word"},
    {c:"m5",i:"ˈA",t:"Trọng âm",s:"Nghe và chọn",nav:"stress"},
    {c:"m6",i:"ø",t:"IPA",s:"Bảng phiên âm",nav:"ipa"}];
  const modHtml=mods.map((m,k)=>`<button class="mcard ${m.c}" style="--i:${k+6}" data-nav="${m.nav}"><span class="mico">${m.i}</span><b>${m.t}</b><small>${m.s}</small></button>`).join("");
  const monthRows=MONTHS.map(M=>{const ms=M.ws.flatMap(w=>w.ss),nd=ms.filter(s=>stOf(s)==="done").length,p=ms.length?Math.round(100*nd/ms.length):0;
    return `<div class="mrow"><div><b>Tháng ${M.n}</b><small>${esc(M.t)}</small></div><div class="mbar"><i style="width:${p}%"></i></div><span class="small">${nd}/${ms.length}</span></div>`}).join("");
  const sessBtn=s=>{const st=stOf(s);return `<button class="tkit${st==="done"?" done":st==="part"?" part":""}${s===cur?" cur":""}${s.kind!=="lesson"?" rv":""}" data-c="sess" data-id="${s.id}"><span class="tkn">${s.kind==="lesson"?s.id:s.kind==="test"||s.kind==="exam"?"📝":"🔁"}</span><span class="tkt">${esc(s.title)}</span><span class="small">${st==="done"?"✓ "+((C.s[s.id]||{}).best!=null?C.s[s.id].best+"%":"đã qua"):st==="part"?"đang học":s.kind==="lesson"?sessWords(s).length+" từ":"ôn và kiểm tra"}</span></button>`};
  const monthsAcc=MONTHS.map(M=>{const ms=M.ws.flatMap(w=>w.ss),nd=ms.filter(s=>stOf(s)==="done").length,nw=new Set(ms.flatMap(sessWords).map(x=>x.w.w)).size;
    return `<details class="cmonth"${M.n===cur.m?" open":""}><summary><b>Tháng ${M.n} · ${esc(M.t)}</b><span class="small">${nd}/${ms.length} buổi · ${nw} từ</span></summary>
      <p class="small">${esc(M.sum)}</p>
      ${M.ws.map(w=>{const nd=w.ss.filter(s=>stOf(s)==="done").length;return `<div class="cweek"><div class="wk-h"><b>Tuần ${w.n} · ${esc(w.t)}</b><span class="small">${nd}/${w.ss.length}</span></div><div class="tkits">${w.ss.map(sessBtn).join("")}</div></div>`}).join("")}</details>`}).join("");
  root.innerHTML=`<div class="dash">
    <header class="dhead rise" style="--i:0">
      <div>${kitsOn?`<button class="ibtn sm" data-t="home" aria-label="Quay lại">‹ Quay lại</button>`:""}<p class="dmeta">${esc(dateTxt)}</p><h1>${hello}, học tiếp nhé</h1></div>
      <div class="streak" title="Chuỗi ngày học liên tiếp"><span class="flame">🔥</span><b>${streak}</b><small>ngày liên tiếp</small></div>
    </header>
    <div class="weekrow rise" style="--i:1">${strip.map(x=>`<div class="wd${x.on?" on":""}${x.today?" today":""}"><span>${x.l}</span><i>${x.on?"✓":""}</i></div>`).join("")}</div>
    <div class="dgrid">
      <section class="card plan rise" style="--i:2">
        <div class="ringbox"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="rbg" cx="60" cy="60" r="46"/><circle class="rfg" cx="60" cy="60" r="46" style="--off:${off};${todayN?"":"opacity:0"}"/></svg><div class="rtxt"><b>${todayN}</b><small>/${GOAL_DAY} câu</small></div></div>
        <div class="ptxt"><h2>Kế hoạch hôm nay</h2><ul class="plist">${plan}</ul></div>
      </section>
      <section class="card prog rise" style="--i:3">
        <h2>Lộ trình</h2>
        <div class="pnum"><b>${pctAll}%</b><small>đã qua ${done}/${SESS.length} buổi</small></div>
        <div class="pbar big"><i style="width:${pctAll}%"></i></div>
        ${monthRows}
        <button class="ibtn sm" data-nav="tutor">Xem tất cả buổi ↓</button>
      </section>
    </div>
    <h3 class="sechd rise" style="--i:5">Học nhanh</h3>
    <div class="mgrid">${modHtml}</div>
    <h3 class="sechd rise" style="--i:5">Tất cả buổi</h3>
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
  root.innerHTML=`<div class="vtop"><button class="ibtn" data-c="home" aria-label="Quay lại">‹</button><div class="vtitle">Tuần ${s.wk} · ${s.kind==="lesson"?"Buổi "+s.id:s.kind==="test"?"Kiểm tra tháng":s.kind==="exam"?"Thi thử A1":"Ôn tuần"}</div><span></span></div>
    <div class="card"><h2 class="tkh">${esc(s.title)}</h2><p class="cgoal">🎯 <b>${s.kind==="lesson"?"Hết buổi bạn nói được":"Đầu ra"}:</b> ${esc(s.goal)}</p>
      ${ws.length?`<div class="tchips">${ws.map(x=>`<button class="chip" data-lk2="${esc(x.w.w)}">${V().termHtml(x.w)}</button>`).join("")}</div>`:""}
      ${!prevOk?`<p class="small">ℹ️ Buổi trước chưa qua — nên học theo thứ tự, nhưng bạn vẫn có thể học trước.</p>`:""}
      ${isDone(s)?`<p class="cpass">✅ Đã qua buổi</p>`:""}${condHtml(s)}
      <div class="row"><button class="prim big2" data-c="start" data-id="${s.id}">${isDone(s)?"Học lại cả buổi":Object.keys(c.ok||{}).length?"Học tiếp":c.t?"Học lại từ đầu":"Bắt đầu"} →</button>${Object.keys(c.ok||{}).length||c.done?`<button class="ibtn" data-c="restart" data-id="${s.id}">↺ Làm lại từ đầu</button>`:""}</div></div>
    <div class="card"><div class="sgh" style="margin-top:0"><b>Các phần</b><span class="small">bấm để làm riêng từng phần</span></div>
      ${steps.map(st=>{const S=T().STEP[st],b=(c.p||{})[st],rs=partStats(s,st),dn=rs.filter(r=>r.status!=="new").length,rt=rs.filter(r=>r.status==="ok").length,wr=rs.filter(r=>r.status==="bad").length;return `<button class="tstrow" data-c="pmod" data-id="${s.id}" data-s="${st}"><span>${S.i} ${S.t}</span><span class="small">${rs.length?`${dn}/${rs.length} câu · ✅${rt} ❌${wr}`:"không có câu hỏi riêng"}${b!=null&&b>=0?" · tốt nhất "+b+"%":""}</span></button>`}).join("")}</div>
    ${s.t.length&&window.ParaApp?`<div class="card"><div class="sgh" style="margin-top:0"><b>📝 Luyện riêng đoạn đầu ra</b><span class="small">${s.t.length} câu</span></div><p class="small">Mở đoạn nói của buổi trong Luyện đoạn văn: đọc từng câu, máy tô màu từng từ; đọc cả đoạn hoặc che chữ để nói thuộc.</p><div class="row"><button class="ibtn" data-c="para" data-id="${s.id}">📝 Mở trong Luyện đoạn</button></div></div>`:""}
    <div class="row"><button class="ibtn" data-c="sess" data-id="${(SESS[i-1]||s).id}" ${i===0?"disabled":""}>‹ Buổi trước</button><button class="ibtn" data-c="sess" data-id="${(SESS[i+1]||s).id}" ${i===SESS.length-1?"disabled":""}>Buổi sau ›</button></div>`;
  window.scrollTo({top:0})}
function bookRun(){const src=shuffle(C.wrong||[]).slice(0,15),items=src.map(x=>{const it=fromSrc(x);if(it)it.src=x;return it}).filter(Boolean);
  if(!items.length)return home();
  T().start({title:"📒 Sổ lỗi sai",steps:["c_kt"],build:()=>items,onStep:()=>{},onExit:home,
    onFinish:run=>{const bad=new Set(run.wrong.map(it=>it.src));C.wrong=(C.wrong||[]).filter(x=>!src.includes(x)||bad.has(x));saveC();
      const r=run.res.c_kt||{r:0,n:0};root.innerHTML=`<div class="card center"><div class="big">📒</div><p>Sổ lỗi sai: đúng <b>${r.r}/${r.n}</b>. Đã gỡ ${r.r} câu làm đúng khỏi sổ.</p><p class="small">Còn ${C.wrong.length} câu trong sổ.</p><div class="row"><button class="prim" data-c="home">Lộ trình</button></div></div>`}})}
function redoWrong(){const L=finishSess.last;if(!L||!L.wrong.length)return home();const s=L.s;
  const items=L.wrong.map(x=>{const it=fromSrc(x);if(it)it.src=x;return it}).filter(Boolean);
  T().start({title:"🔁 Làm lại câu sai",steps:["c_kt"],build:()=>items,onStep:()=>{},onExit:()=>sessPage(s.id),
    onFinish:run=>{const bad=new Set(run.wrong.map(it=>it.src));C.wrong=(C.wrong||[]).filter(x=>!L.wrong.includes(x)||bad.has(x));saveC();
      const r=run.res.c_kt||{r:0,n:0};root.innerHTML=`<div class="card center"><div class="big">🔁</div><p>Làm lại: đúng <b>${r.r}/${r.n}</b>.</p><div class="row"><button class="prim" data-c="retest" data-id="${s.id}">Làm lại bài kiểm tra</button><button class="ibtn" data-c="sess" data-id="${s.id}">Về trang buổi</button></div></div>`}})}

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
  if(a==="rev"&&s)return startSess(s,["tu","c_nd"],{review:true,title:"🔁 Ôn nhớ · "+label(s)});
  if(a==="redo")return redoWrong();
  if(a==="book")return bookRun();
  if(a==="para"&&s&&window.ParaApp)return ParaApp.openText(s.t.map(l=>l[1]).join("\n"),`Buổi ${s.id}: ${s.title}`)}

window.CourseApp={
  open(r,id){if(root!==r){root=r;r.addEventListener("click",onClick)}id&&BY[id]?sessPage(id):home()},
  card(){const done=SESS.filter(s=>stOf(s)==="done").length,cur=curSess();
    return `<div class="card tcourse"><div class="sgh" style="margin-top:0"><b>🎓 Lộ trình 0 → A2 · Tháng ${cur.m}</b><span class="small">${done}/${SESS.length} buổi</span></div>
      <p class="small">Mỗi buổi khoảng 55 phút: mở đầu, từ mới, ngữ pháp, luyện tập, nghe–đọc, nói–viết.</p>
      <span class="pbar"><i style="width:${Math.round(100*done/SESS.length)}%"></i></span>
      <div class="row"><button class="prim" data-t="course" data-id="${cur.id}">${done?"Học tiếp":"Bắt đầu"}: ${esc(cur.kind==="lesson"?"Buổi "+cur.id:cur.title)} →</button><button class="ibtn" data-t="course">Xem lộ trình</button></div></div>`},
  MONTHS,WEEKS,SESS,BY,word,sessWords,exItem,stepsOf,build:(id,st)=>{const s=BY[id];return(s.kind==="review"?buildReview:s.kind==="test"||s.kind==="exam"?buildTest:buildLesson)(s,st)},
  reload(){C=Object.assign({v:1,s:{},wrong:[]},store.get("deCourse",{}))},get:()=>C};
})();
