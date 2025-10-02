// 타이핑 효과
const typeText = document.querySelector('.typewriter');
const fullText = typeText.textContent;
typeText.textContent = '';
let i = 0;
function typeWriter() {
  if (i < fullText.length) {
    typeText.textContent += fullText[i];
    i++;
    setTimeout(typeWriter, 50);
  }
}
window.addEventListener('load', typeWriter);

// 카드 모달
const cards = document.querySelectorAll('.card');
cards.forEach(card => {
  card.addEventListener('click', () => {
    // 모달 생성
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
      <div class="modal-content">
        <button class="close-btn" id="closeModal">✖</button>
        <h2>${card.querySelector('h3').textContent}</h2>
        <p>${card.querySelector('p').textContent}</p>
      </div>
    `;
    document.body.appendChild(modal);

    const closeBtn = modal.querySelector('#closeModal');

    // 1) 닫기 버튼 클릭
    closeBtn.addEventListener('click', () => modal.remove());

    // 2) 배경 클릭 시 닫기
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.remove();
    });

    // 3) ESC 키 누르면 닫기
    function escListener(e) {
      if (e.key === "Escape") {
        modal.remove();
        document.removeEventListener('keydown', escListener);
      }
    }
    document.addEventListener('keydown', escListener);
  });
});
