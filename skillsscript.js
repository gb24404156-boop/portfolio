const badges = document.querySelectorAll('.badge');
const modal = document.getElementById('skillModal');
const modalTitle = document.getElementById('modalTitle');
const modalText = document.getElementById('modalText');
const mediaContainer = document.getElementById('mediaContainer');
const progressBar = document.getElementById('progressBar');
const progressBarSpan = progressBar.querySelector('span');
const closeModal = document.getElementById('closeModal');

badges.forEach(badge => {
  badge.addEventListener('click', () => {
    const proficiency = badge.dataset.proficiency || 0;
    modalTitle.textContent = badge.dataset.title;
    modalText.textContent = badge.dataset.desc;

    // 뱃지 색 강조
    badges.forEach(b => b.style.background = 'rgba(129,108,187,0.12)');
    badges.forEach(b => b.style.color = 'var(--primary)');
    if(badge.dataset.title === "Premiere Pro" || badge.dataset.title === "After Effects"){
      badge.style.background = 'var(--primary)';
      badge.style.color = '#fff';
    }

    // 영상 넣기
    mediaContainer.innerHTML = '';
    let videoFile = '';
    if(badge.dataset.title === "Premiere Pro") videoFile = 'skills/billboard_top1_2010_2021.mp4';
    if(badge.dataset.title === "After Effects") videoFile = 'skills/헬로우모션그래픽.mp4';
    if(videoFile){
      const video = document.createElement('video');
      video.src = videoFile;
      video.controls = true;
      video.autoplay = false;
      video.width = 400;
      video.style.borderRadius = '12px';
      mediaContainer.appendChild(video);
    }

    // 프로그레스 바
    progressBar.style.width = '0%';
    setTimeout(() => {
      progressBar.style.width = proficiency + '%';
      progressBarSpan.textContent = proficiency + '%';
    }, 100);

    modal.classList.add('is-active');
  });
});

// 닫기
closeModal.addEventListener('click', () => {
  modal.classList.remove('is-active');
  mediaContainer.innerHTML = '';
  progressBar.style.width = '0%';
});
modal.addEventListener('click', e => {
  if(e.target === modal){
    modal.classList.remove('is-active');
    mediaContainer.innerHTML = '';
    progressBar.style.width = '0%';
  }
});
window.addEventListener('keydown', e => {
  if(e.key === "Escape" && modal.classList.contains('is-active')){
    modal.classList.remove('is-active');
    mediaContainer.innerHTML = '';
    progressBar.style.width = '0%';
  }
});
