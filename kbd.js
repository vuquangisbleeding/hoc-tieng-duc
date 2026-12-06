/* Phím tắt khi học bằng bàn phím ngoài (iPad, máy tính).
   Enter: Tiếp/Kiểm tra (đã có sẵn ở tutor.js) · 1–6: chọn đáp án · S: nghe · Shift+S: nghe chậm
   Space: nghe (cũng như S) · H: gợi ý · gõ chữ: đưa con trỏ vào ô trả lời · Esc: đóng cửa sổ · ?: bảng phím tắt */
(function(){
  const isTyping=t=>!!t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"||t.isContentEditable);
  const shown=el=>!!el&&el.offsetParent!==null;
  const qbox=()=>document.getElementById("tq");

  function toggleHelp(){
    const old=document.getElementById("kbdHelp");if(old){old.remove();return}
    const h=document.createElement("div");h.id="kbdHelp";h.className="pm-wrap";
    h.innerHTML=`<div class="pm-box" role="dialog" aria-label="Phím tắt">
      <div class="pm-top"><b>⌨️ Phím tắt</b><button class="ibtn mini" id="kbdClose">✕</button></div>
      <table class="kbdt">
        <tr><td><kbd>Enter</kbd></td><td>Chọn đáp án đang có viền, hoặc Kiểm tra rồi Tiếp</td></tr>
        <tr><td><kbd>1</kbd>–<kbd>6</kbd></td><td>Chọn đáp án thứ mấy</td></tr>
        <tr><td><kbd>↑</kbd> <kbd>↓</kbd></td><td>Đưa viền sang đáp án khác</td></tr>
        <tr><td><kbd>S</kbd></td><td>Nghe</td></tr>
        <tr><td><kbd>Shift</kbd>+<kbd>S</kbd></td><td>Nghe chậm</td></tr>
        <tr><td><kbd>H</kbd></td><td>Gợi ý</td></tr>
        <tr><td>Gõ chữ</td><td>Đưa con trỏ vào ô trả lời</td></tr>
        <tr><td><kbd>Esc</kbd></td><td>Đóng cửa sổ</td></tr>
        <tr><td><kbd>?</kbd></td><td>Mở/đóng bảng này</td></tr>
      </table></div>`;
    h.onclick=e=>{if(e.target===h||e.target.id==="kbdClose")h.remove()};
    document.body.appendChild(h);
  }

  document.addEventListener("keydown",e=>{
    if(e.metaKey||e.ctrlKey||e.altKey||e.isComposing)return;
    const t=e.target;

    if(e.key==="Escape"){
      const h=document.getElementById("kbdHelp");if(h){h.remove();e.preventDefault();return}
      const pm=document.getElementById("pmod");if(pm){pm.remove();e.preventDefault();return}
      return;
    }
    if(isTyping(t))return;
    if(e.key==="?"){e.preventDefault();toggleHelp();return}

    const q=qbox();
    if(!q||!shown(q))return;
    const k=e.key.toLowerCase();
    // nút đang được focus (Tab) thì để trình duyệt xử lý Space/Enter như thường
    const onButton=t&&t.tagName==="BUTTON";

    // ↑ ↓: đưa viền (làm nổi) sang đáp án khác; Enter: chọn đáp án đang có viền
    if(e.key==="ArrowDown"||e.key==="ArrowUp"){
      const opts=[...q.querySelectorAll("[data-o]")].filter(b=>!b.disabled);
      if(!opts.length)return;
      e.preventDefault();
      let i=opts.findIndex(b=>b.classList.contains("kbd-on"));
      i=e.key==="ArrowDown"?(i<0?0:Math.min(i+1,opts.length-1)):(i<0?opts.length-1:Math.max(i-1,0));
      opts.forEach(b=>b.classList.remove("kbd-on"));
      opts[i].classList.add("kbd-on");opts[i].scrollIntoView({block:"nearest"});
      return;
    }
    if(e.key==="Enter"&&!onButton){
      const on=q.querySelector("[data-o].kbd-on:not([disabled])");
      if(on&&!document.getElementById("tnext")&&!document.getElementById("tdone")){e.preventDefault();on.click()}
      return;
    }
    if(/^[1-6]$/.test(e.key)){
      const b=q.querySelectorAll("[data-o]")[+e.key-1];
      if(b&&!b.disabled){e.preventDefault();b.click()}
      return;
    }
    const playBtn=()=>q.querySelector('[data-t="pl"],[data-t="play"]');
    if(e.key===" "||k==="s"){
      // S hoặc Space: nghe. Shift+S: nghe chậm nếu câu có nút chậm
      e.preventDefault();
      const p=e.shiftKey?(q.querySelector('[data-t="sl"],[data-t="slow"]')||playBtn()):playBtn();
      if(p)p.click();
      return;
    }
    if(k==="h"&&!onButton){const b=q.querySelector('[data-t="hint"]');if(b){e.preventDefault();b.click()}return}
    // gõ một chữ cái/số khi chưa ở ô nhập: đưa con trỏ vào ô trả lời
    if(/^[\p{L}\p{N}]$/u.test(e.key)&&!onButton){
      const inp=document.getElementById("tans");
      if(inp&&shown(inp)){inp.focus();}
    }
  });
})();
