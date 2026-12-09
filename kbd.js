/* Phím tắt khi học bằng bàn phím ngoài (iPad, máy tính).
   1–6: choose an answer · ↑ ↓: move the highlight to another answer · Enter: choose the highlighted answer, or Next/Check
   S or Space: listen · Shift+S: listen slowly · H: hint · type: move the cursor into the answer box
   Esc: close the window · ?: this shortcut list
   Hoạt động ở cả bài học (#tq) và luyện từ vựng (#qcard). */
(function(){
  const isTyping=t=>!!t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"||t.isContentEditable);
  const shown=el=>!!el&&el.offsetParent!==null;
  const qbox=()=>{const a=document.getElementById("tq");if(a&&shown(a))return a;const b=document.getElementById("qcard");return b&&shown(b)?b:null};
  const OPT="[data-o],[data-opt],[data-g],.mco,.gopt";
  const nextBtn=()=>document.getElementById("tnext")||document.getElementById("tdone")||document.getElementById("nextBtn");
  const textIn=()=>document.getElementById("tans")||document.getElementById("ans");
  const pick=(q,sels)=>{for(const s of sels){const b=q.querySelector(s);if(b)return b}return null};

  function toggleHelp(){
    const old=document.getElementById("kbdHelp");if(old){old.remove();return}
    const h=document.createElement("div");h.id="kbdHelp";h.className="pm-wrap";
    h.innerHTML=`<div class="pm-box" role="dialog" aria-label="Shortcuts">
      <div class="pm-top"><b>⌨️ Shortcuts</b><button class="ibtn mini" id="kbdClose">✕</button></div>
      <table class="kbdt">
        <tr><td><kbd>1</kbd>–<kbd>6</kbd></td><td>Choose answer number</td></tr>
        <tr><td><kbd>↑</kbd> <kbd>↓</kbd></td><td>Move the highlight to another answer</td></tr>
        <tr><td><kbd>→</kbd></td><td>Next question (after answering)</td></tr>
        <tr><td><kbd>Enter</kbd></td><td>Choose the highlighted answer; after answering, press Next; while typing, check</td></tr>
        <tr><td><kbd>S</kbd> hoặc <kbd>Space</kbd></td><td>Listen</td></tr>
        <tr><td><kbd>Shift</kbd>+<kbd>S</kbd></td><td>Listen slowly (if available)</td></tr>
        <tr><td><kbd>H</kbd></td><td>Hint</td></tr>
        <tr><td>Type</td><td>Move the cursor into the answer box</td></tr>
        <tr><td><kbd>Esc</kbd></td><td>Close the window</td></tr>
        <tr><td><kbd>?</kbd></td><td>Open/close this list</td></tr>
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
    if(!q)return;
    const k=e.key.toLowerCase();
    const onButton=t&&t.tagName==="BUTTON";
    const opts=[...q.querySelectorAll(OPT)];
    const live=opts.filter(b=>!b.disabled);

    if(/^[1-6]$/.test(e.key)){
      const b=opts[+e.key-1];
      if(b&&!b.disabled){e.preventDefault();b.click()}
      return;
    }
    // → : sau khi đã trả lời, sang câu tiếp theo
    if(e.key==="ArrowRight"){
      const nb=nextBtn();
      if(nb&&shown(nb)){e.preventDefault();nb.click()}
      return;
    }
    if(e.key==="ArrowDown"||e.key==="ArrowUp"){
      if(!live.length)return;
      e.preventDefault();
      let i=live.findIndex(b=>b.classList.contains("kbd-on"));
      i=e.key==="ArrowDown"?(i<0?0:Math.min(i+1,live.length-1)):(i<0?live.length-1:Math.max(i-1,0));
      opts.forEach(b=>b.classList.remove("kbd-on"));
      live[i].classList.add("kbd-on");live[i].scrollIntoView({block:"nearest"});
      return;
    }
    if(e.key==="Enter"&&!onButton){
      const nb=nextBtn();
      if(nb&&shown(nb)){e.preventDefault();nb.click();return}
      const on=live.find(b=>b.classList.contains("kbd-on"));
      if(on){e.preventDefault();on.click()}
      return;
    }
    if(e.key===" "||k==="s"){
      // S hoặc Space: nghe. Shift+S: nghe chậm nếu có
      const play=pick(q,['[data-t="pl"]','[data-t="play"]','[data-act="replay"]']);
      const slow=pick(q,['[data-t="sl"]','[data-t="slow"]','[data-act="replaySlow"]']);
      const p=e.shiftKey&&slow?slow:play;
      if(p){e.preventDefault();p.click()}
      return;
    }
    if(k==="h"&&!onButton){
      const b=pick(q,['[data-t="hint"]','[data-act="hint"]']);
      if(b){e.preventDefault();b.click()}
      return;
    }
    // gõ một chữ cái/số khi chưa ở ô trả lời: đưa con trỏ vào ô đó
    if(/^[\p{L}\p{N}]$/u.test(e.key)&&!onButton){
      const inp=textIn();
      if(inp&&shown(inp)&&!inp.disabled)inp.focus();
    }
  });
})();
