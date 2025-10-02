// 타이핑 효과
const introText = "프론트엔드 개발 신입, 새로운 기술 배우는 건 좋아하고  즐기는 타입! 관심 있으면 연락 주세요 😉";

const introElement = document.getElementById('intro-text');
let index=0;
function typeWriter(){
  if(index<introText.length){
    introElement.textContent+=introText[index];
    index++;
    setTimeout(typeWriter,30);
  }
}
window.addEventListener('load', typeWriter);

// 모달
const modal = document.getElementById('modal');
document.getElementById('closeModal').onclick = ()=> modal.style.display='none';
window.addEventListener('click', e=>{ if(e.target===modal) modal.style.display='none'; });

// 슬라이드
const slides=['proj1.png','proj2.png','proj3.png'];
let currentSlide=0;
const slideImg=document.getElementById('slideImg');
document.getElementById('prevSlide').onclick = ()=>{ currentSlide=(currentSlide-1+slides.length)%slides.length; slideImg.src=slides[currentSlide]; }
document.getElementById('nextSlide').onclick = ()=>{ currentSlide=(currentSlide+1)%slides.length; slideImg.src=slides[currentSlide]; }
