// 프로필 페이지 JS (타이핑)
const typingEl = document.querySelector('.typing');
const text = typingEl.getAttribute('data-text');
let idx=0;
function typing() {
  if(idx<text.length){
    typingEl.textContent += text[idx];
    idx++;
    setTimeout(typing,30);
  }
}
window.addEventListener('load', typing);
