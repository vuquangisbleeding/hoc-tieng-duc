/* ============ Cloud sync (Supabase) ============
   Lưu toàn bộ tiến độ (các khoá localStorage bên dưới) vào bảng public.progress, mỗi người một dòng. */
(function(){
const RAW=window.__SYNC_OVERRIDE||{
  url:"https://tsvggnleugaykgqdgifl.supabase.co",   // Project URL
  key:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRzdmdnbmxldWdheWtncWRnaWZsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUzNTQwNzAsImV4cCI6MjExMDkzMDA3MH0.oTDgLdCA1qCV_94_v7aJHc1xscht8qGHQnyWCBkdp8M"   // anon key (công khai được; dữ liệu được bảo vệ bằng Row Level Security)
};
/* làm sạch: bỏ khoảng trắng / ký tự lạ (vd dấu … hay nháy cong khi dán) */
const clean=v=>String(v||"").trim().replace(/[^\x21-\x7E]/g,"");
const CFG={url:clean(RAW.url).replace(/\/+$/,""),key:clean(RAW.key)};
const CFG_BAD=(CFG.url||CFG.key)&&(!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(CFG.url)||!(/^eyJ[\w-]+\.[\w-]+\.[\w-]+$/.test(CFG.key)&&CFG.key.length>100||/^sb_publishable_[\w-]{10,}$/.test(CFG.key)));
const KEYS=["deVocabProg","deMatchBest","deCustomSets","deProg","deCfg","deTutorU","deVocMgr","deContentEdit","deSrs","deSeen"];
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* ---------- Giao diện: biểu tượng trên đầu + mục trong Cài đặt ---------- */
const btn=document.createElement("button");btn.className="ibtn";btn.id="cloudBtn";btn.setAttribute("aria-label","Cloud sync");btn.textContent="☁︎";
$("btnSet").before(btn);
const sec=document.createElement("div");sec.id="syncSec";sec.className="syncsec";
$("setPanel").prepend(sec);
btn.onclick=()=>{$("setPanel").classList.remove("hidden");$("listPanel").classList.add("hidden");sec.scrollIntoView({behavior:"smooth",block:"start"})};
let state="off",msg="",user=null,lastSync=null;
function setState(s,m){state=s;msg=m||"";render()}
function render(){
  btn.dataset.s=state;btn.title=msg;
  btn.textContent={ok:"☁︎✓",busy:"☁︎…",err:"☁︎!",off:"☁︎"}[state]||"☁︎";
  if(!CFG.url||!CFG.key){sec.innerHTML=`<b>☁︎ Cloud sync</b><p class="small">Not enabled. Progress is only saved on this device.</p>`;return}
  if(CFG_BAD){btn.dataset.s="err";sec.innerHTML=`<b>☁︎ Cloud sync</b><p class="small" style="color:var(--red)">The Supabase project URL or key in sync.js is invalid (it may be cut short or contain odd characters). Progress is still saved on this device.</p>`;return}
  if(!user){sec.innerHTML=`<b>☁︎ Cloud sync</b>
    <p class="small">Sign in to save your progress to the cloud and use it on several devices. Progress already on this device will be kept and merged up.</p>
    <form id="syncForm"><label for="sEmail">Email</label><input id="sEmail" type="email" autocomplete="username" inputmode="email" autocapitalize="off">
    <label for="sPass">Password (at least 6 characters)</label><input id="sPass" type="password" autocomplete="current-password">
    <div class="row"><button class="prim" data-sa="in">Sign in</button><button class="ibtn" type="button" data-sa="up">Create account</button></div></form>
    <p class="small" id="sMsg">${esc(msg)}</p>`;return}
  sec.innerHTML=`<b>☁︎ Cloud sync</b>
    <p class="small">Signed in as: <b>${esc(user.email)}</b><br>${state==="busy"?"Syncing…":state==="err"?"⚠️ "+esc(msg):lastSync?"Last synced at "+lastSync.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"}):""}</p>
    <div class="row"><button class="ibtn" type="button" data-sa="now">Sync now</button><button class="ibtn" type="button" data-sa="out">Sign out</button></div>`;
}
render();
if(!CFG.url||!CFG.key||CFG_BAD)return;

/* ---------- Đọc / ghi / gộp dữ liệu ---------- */
const readLocal=()=>{const o={};for(const k of KEYS){try{const v=localStorage.getItem(k);if(v!=null)o[k]=JSON.parse(v)}catch(e){}}return o};
let suppress=false;
function writeLocal(o){suppress=true;try{for(const k of KEYS)if(o[k]!==undefined)localStorage.setItem(k,JSON.stringify(o[k]))}finally{suppress=false}}
const cnt=e=>(e?.ok||0)+(e?.bad||0);
function merge(L,R){
  L=L||{};R=R||{};const out={};
  { const a=L.deVocabProg||{},b=R.deVocabProg||{},m={};               // mỗi từ: lấy bản đã luyện nhiều hơn
    for(const k of new Set([...Object.keys(a),...Object.keys(b)])){const x=a[k],y=b[k];
      m[k]=!x?y:!y?x:(cnt(x)!==cnt(y)?(cnt(x)>cnt(y)?x:y):((x.lv||0)>=(y.lv||0)?x:y))}
    if(Object.keys(m).length)out.deVocabProg=m }
  { const a=L.deProg||{},b=R.deProg||{},m={...b};for(const k in a)m[k]=Math.max(a[k]||0,b[k]||0);if(Object.keys(m).length)out.deProg=m }
  { const a=L.deMatchBest||{},b=R.deMatchBest||{},m={...b};for(const k in a)m[k]=b[k]?Math.min(a[k],b[k]):a[k];if(Object.keys(m).length)out.deMatchBest=m }
  { const a=L.deCustomSets||[],b=R.deCustomSets||[],ids=new Set(a.map(s=>s.id));const m=[...a,...b.filter(s=>!ids.has(s.id))];if(m.length)out.deCustomSets=m }
  { const a=L.deCfg||{},b=R.deCfg||{},m={...b};for(const k in a)if(a[k]!==""&&a[k]!=null)m[k]=a[k];if(Object.keys(m).length)out.deCfg=m }
  { const a=L.deTutorU,b=R.deTutorU;                                       // gia sư: gộp từng kit (điểm cao nhất, ngày hoàn thành sớm nhất)
    if(a||b){const A=a||{},B=b||{},kits={},ka=A.kits||{},kb=B.kits||{};
      for(const n of new Set([...Object.keys(ka),...Object.keys(kb)])){const x=ka[n],y=kb[n];if(!x||!y){kits[n]=x||y;continue}
        const best={},steps={};for(const st of new Set([...Object.keys(x.best||{}),...Object.keys(y.best||{})]))best[st]=Math.max((x.best||{})[st]??-1,(y.best||{})[st]??-1);
        const nx=(x.t||0)>=(y.t||0)?x:y;Object.assign(steps,(nx===x?y:x).steps||{},nx.steps||{});
        kits[n]={...nx,steps,best,done:x.done&&y.done?Math.min(x.done,y.done):(x.done||y.done||undefined)}}
      const days={...(B.days||{})};for(const d in A.days||{})days[d]=Math.max(days[d]||0,A.days[d]);
      out.deTutorU={...B,...A,v:1,cur:Math.max(A.cur||1,B.cur||1),kits,days}} }
  { const a=L.deCourse,b=R.deCourse;                                     // lộ trình A2: gộp từng buổi (điểm cao nhất, ngày qua sớm nhất)
    if(a||b){const A=a||{},B=b||{},sa=A.s||{},sb=B.s||{},ss={};
      for(const id of new Set([...Object.keys(sa),...Object.keys(sb)])){const x=sa[id],y=sb[id];if(!x||!y){ss[id]=x||y;continue}
        const p={};for(const k of new Set([...Object.keys(x.p||{}),...Object.keys(y.p||{})]))p[k]=Math.max((x.p||{})[k]??-1,(y.p||{})[k]??-1);
        ss[id]={...((x.t||0)>=(y.t||0)?y:x),...((x.t||0)>=(y.t||0)?x:y),p,best:Math.max(x.best??-1,y.best??-1),flu:Math.max(x.flu||0,y.flu||0),star:x.star||y.star||undefined,
          done:x.done&&y.done?Math.min(x.done,y.done):(x.done||y.done||undefined)}}
      out.deCourse={v:1,s:ss,wrong:[...new Set([...(B.wrong||[]),...(A.wrong||[])])].slice(-60),last:A.last||B.last}} }
  return out;
}
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);

/* ---------- Lỗi → tiếng Việt ---------- */
function friendly(e){
  const m=String(e?.message||e?.error_description||e||""),c=String(e?.code||"");
  if(c==="PGRST205"||c==="42P01"||/could not find the table|does not exist|schema cache/i.test(m))return"The “progress” table does not exist on Supabase yet — open the SQL Editor, run the SQL that creates the table, then try again.";
  if(c==="42501"||/row-level security|permission denied/i.test(m))return"Supabase refused the write (missing policy) — run the full SQL again, including the 3 create policy lines.";
  if(/invalid login/i.test(m))return"Wrong email or password.";
  if(/not confirmed/i.test(m))return"Email not confirmed yet — open your inbox (and the Spam folder), click the confirmation link, then sign in again.";
  if(/already registered|already exists/i.test(m))return"This email already has an account — tap Sign in.";
  if(/rate limit|too many/i.test(m))return"Too many requests/emails in a short time — wait about an hour, then try again.";
  if(/signups not allowed|signup.*disabled/i.test(m))return"Sign-ups are turned off in Supabase — turn them on again under Authentication → Sign In / Providers.";
  if(/password.*(short|least|weak)/i.test(m))return"Password too short or too weak — use at least 6 characters.";
  if(/invalid api key|no api key|jwt|apikey/i.test(m))return"Supabase key is wrong — check the anon key in sync.js.";
  if(/failed to fetch|network|load failed/i.test(m))return"Could not reach Supabase — check your connection (or the project may be paused: go to supabase.com and click Restore).";
  return"Error: "+m;
}

/* ---------- Supabase ---------- */
let sb=null,started=false;
function loadLib(){return window.supabase?Promise.resolve(window.supabase):new Promise((ok,no)=>{const s=document.createElement("script");
  s.src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js";s.onload=()=>ok(window.supabase);s.onerror=()=>no(new Error("Could not load the sync library (needs internet)"));document.head.appendChild(s)})}
const busyUI=()=>!!document.querySelector("#qcard, #flip, .mgrid, .mic.on, .trun, #pmod");   // #pmod: cửa sổ xem phần của buổi học, không được tải lại khi đồng bộ

async function pull(reloadIfChanged){
  if(!user)return;setState("busy");
  try{
    const {data,error}=await sb.from("progress").select("data,updated_at").eq("user_id",user.id).maybeSingle();
    if(error)throw error;
    const local=readLocal(),merged=data?merge(local,data.data):local;
    if(!data||!same(merged,data.data))await push(merged);
    lastSync=new Date();setState("ok","Synced");
    if(!same(merged,local)){writeLocal(merged);
      if(reloadIfChanged&&!busyUI()){sessionStorage.setItem("deSyncReloaded","1");location.reload()}}
  }catch(e){setState("err",friendly(e))}
}
async function push(obj){
  if(!user)return;
  const {error}=await sb.from("progress").upsert({user_id:user.id,data:obj||readLocal(),updated_at:new Date().toISOString()});
  if(error)throw error;lastSync=new Date();
}
let timer=null;
function schedulePush(){if(!user)return;clearTimeout(timer);setState("busy");
  timer=setTimeout(async()=>{timer=null;try{await push();setState("ok","Synced")}catch(e){setState("err",friendly(e))}},2500)}

/* mọi lần app lưu tiến độ → hẹn đẩy lên đám mây */
const orig=Storage.prototype.setItem;
Storage.prototype.setItem=function(k,v){orig.call(this,k,v);if(this===window.localStorage&&!suppress&&KEYS.includes(k))schedulePush()};

document.addEventListener("visibilitychange",()=>{
  if(!user)return;
  if(document.visibilityState==="hidden"&&timer){clearTimeout(timer);timer=null;push().catch(()=>{})}
  if(document.visibilityState==="visible")pull(true);
});

/* ---------- Đăng nhập ---------- */
sec.addEventListener("click",async e=>{
  const b=e.target.closest("[data-sa]");if(!b)return;const a=b.dataset.sa;
  if(a==="in"||a==="up"){e.preventDefault();
    const email=$("sEmail").value.trim(),password=$("sPass").value;
    if(!email||password.length<6){$("sMsg").textContent="Enter an email and a password (at least 6 characters).";return}
    $("sMsg").textContent=a==="in"?"Signing in…":"Creating account…";
    let r;try{r=a==="in"?await sb.auth.signInWithPassword({email,password}):await sb.auth.signUp({email,password,options:{emailRedirectTo:location.origin+location.pathname}})}catch(err){r={error:err}}
    if(r.error){$("sMsg").textContent=friendly(r.error);return}
    if(a==="up"&&!r.data.session){msg="";$("sMsg").innerHTML="✅ Account created. Open your email (check Spam too), click the <b>confirmation</b> link, then come back here and tap <b>Sign in</b>.";return}
  }
  if(a==="now")pull(true);
  if(a==="out"){await sb.auth.signOut();user=null;setState("off","");}
});

/* ---------- Khởi động ---------- */
(async()=>{
  try{const lib=await loadLib();sb=lib.createClient(CFG.url,CFG.key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}})}
  catch(e){setState("err",e.message);return}
  sb.auth.onAuthStateChange((ev,session)=>{const was=user;user=session?.user||null;
    if(started&&ev==="SIGNED_IN"&&!was&&user)pull(true);else render()});
  const {data}=await sb.auth.getSession();user=data.session?.user||null;started=true;
  if(user){const justReloaded=sessionStorage.getItem("deSyncReloaded");sessionStorage.removeItem("deSyncReloaded");pull(!justReloaded)}else render();
})();
})();
