    
const slides = Array.from(document.querySelectorAll('.slider-item'));
const indicatorsContainer = document.querySelector('.slider-indicator');

// 랜덤으로 시작 순서 섞기
function shuffle(array){
    for(let i=array.length-1; i>0; i--){
        const j = Math.floor(Math.random()*(i+1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}
shuffle(slides);

// 첫 슬라이드 활성화
let current = 0;
slides[current].classList.add('active');

// 인디케이터 생성
slides.forEach((_, i) => {
    const dot = document.createElement('div');
    if(i===current) dot.classList.add('active');
    dot.addEventListener('click', ()=> goToSlide(i));
    indicatorsContainer.appendChild(dot);
});

function goToSlide(index){
    slides[current].classList.remove('active');
    indicatorsContainer.children[current].classList.remove('active');
    current = index;
    slides[current].classList.add('active');
    indicatorsContainer.children[current].classList.add('active');
}

function nextSlide(){
    let next = (current + 1) % slides.length;
    goToSlide(next);
}

// 3초마다 자동 슬라이드
setInterval(nextSlide, 3000);

// 스크롤 시 nav 그림자
window.addEventListener('scroll', ()=>{
    const nav = document.querySelector('nav');
    if(window.scrollY > 10) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
});


const audio = document.getElementById('bg-music');
const playBtn = document.getElementById('play-btn');
const muteBtn = document.getElementById('mute-btn');
const volumeSlider = document.getElementById('volume-slider');

// 초기 볼륨 50%
audio.volume = 0.5;



// 재생/일시정지 버튼
function togglePlay() {
    if(audio.paused){
        audio.play();
        playBtn.textContent = '⏸️';
    } else {
        audio.pause();
        playBtn.textContent = '▶️';
    }
}
playBtn.addEventListener('click', togglePlay);

// 음소거
muteBtn.addEventListener('click', () => {
    audio.muted = !audio.muted;
    muteBtn.textContent = audio.muted ? '🔈' : '🔇';
});

// 볼륨 조절
volumeSlider.addEventListener('input', (e) => {
    audio.volume = e.target.value;
    if(audio.volume > 0 && audio.muted) audio.muted = false;
});

// 스페이스바로 재생/일시정지
document.addEventListener('keydown', (e) => {
    if(e.code === 'Space' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA'){
        e.preventDefault(); // 페이지 스크롤 방지
        togglePlay();
    }
});
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

// 모든 slider 이미지에 클릭 이벤트 추가
document.querySelectorAll('.slider-item').forEach(img => {
    img.addEventListener('click', () => {
        lightbox.style.display = 'flex';        // 검은 배경 보이기
        lightboxImg.src = img.src;              // 클릭한 이미지 띄우기
    });
});

// 검은 배경 클릭 시 닫기
lightbox.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

let scale = 1;

lightboxImg.addEventListener('wheel', (e) => {
    e.preventDefault();
    if(e.deltaY < 0) { // 휠 올리면 확대
        scale += 0.1;
    } else {           // 휠 내리면 축소
        scale = Math.max(1, scale - 0.1); // 최소 1배
    }
    lightboxImg.style.transform = `scale(${scale})`;
});

document.addEventListener('DOMContentLoaded', () => {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const zoomInBtn = document.getElementById('zoom-in');
  const zoomOutBtn = document.getElementById('zoom-out');

  // 현재 이미지 너비(px)를 추적
  let currentWidth = null;
  const ZOOM_STEP = 1.2; // 클릭 시 20% 확대

  // 이미지를 클릭하면 라이트박스로 열리게 하는 기존 썸네일들(슬라이드/우측박스 등)을 여기서 처리
  // 기존에 사용하던 리스너가 있으면 주석 처리하고 이걸 사용하거나, 둘 중 하나만 남겨야 충돌 없음.
  document.querySelectorAll('.slider-item, .rightbox-img').forEach(el => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      openLightbox(el.src || el.getAttribute('src'));
    });
  });

  function openLightbox(src) {
    // 세팅 리셋
    lightboxImg.style.width = '';
    lightboxImg.style.maxWidth = '90%';
    currentWidth = null;
    lightboxImg.src = src;
    lightbox.style.display = 'block';

    // 이미지가 로드된 뒤 초기 화면 너비 측정
    lightboxImg.onload = () => {
      const rect = lightboxImg.getBoundingClientRect();
      currentWidth = rect.width;
      // 스크롤을 이미지 상단을 보이게 약간 올려둠 (자연스럽게 윗부분 보이게)
      setTimeout(() => {
        lightbox.scrollTop = Math.max(0, lightboxImg.offsetTop - 20);
      }, 0);
    };
  }

  // zoom in
  zoomInBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!lightboxImg.src) return;
    if (!currentWidth) {
      currentWidth = lightboxImg.getBoundingClientRect().width || (lightboxImg.naturalWidth * 0.9);
    }
    currentWidth = Math.round(currentWidth * ZOOM_STEP);
    lightboxImg.style.width = currentWidth + 'px';
    lightboxImg.style.maxWidth = 'none'; // viewport 제한 해제

    // 확대 후 이미지 윗부분이 보이도록 스크롤 위치 조정
    setTimeout(() => {
      lightbox.scrollTop = Math.max(0, lightboxImg.offsetTop - 20);
    }, 0);
  });

  // zoom out
  zoomOutBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!lightboxImg.src) return;
    if (!currentWidth) {
      // 이미 기본 상태면 그냥 리턴
      return;
    }
    currentWidth = Math.round(currentWidth / ZOOM_STEP);
    const initialWidth = Math.min(lightboxImg.naturalWidth, window.innerWidth * 0.9);

    if (currentWidth <= initialWidth) {
      // 원래 상태로 복구
      currentWidth = initialWidth;
      lightboxImg.style.width = '';
      lightboxImg.style.maxWidth = '90%';
    } else {
      lightboxImg.style.width = currentWidth + 'px';
      lightboxImg.style.maxWidth = 'none';
    }

    setTimeout(() => {
      lightbox.scrollTop = Math.max(0, lightboxImg.offsetTop - 20);
    }, 0);
  });

  // 이미지 클릭해도 닫히지 않도록(버튼 클릭 제외)
  lightboxImg.addEventListener('click', (e) => e.stopPropagation());

  // 백드롭 클릭 시 닫기 (백드롭만 target === lightbox)
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.style.display = 'none';
      // 초기화
      lightboxImg.style.width = '';
      lightboxImg.style.maxWidth = '90%';
      currentWidth = null;
    }
  });

  // 키보드 ESC로 닫기 (선택사항)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.style.display === 'block') {
      lightbox.style.display = 'none';
      lightboxImg.style.width = '';
      lightboxImg.style.maxWidth = '90%';
      currentWidth = null;
    }
  });
});



