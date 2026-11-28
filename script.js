const openBtn = document.getElementById('openModalBtn');
const closeBtn = document.getElementById('closeModalBtn');
const confirmBtn = document.getElementById('confirmBtn');
const modalOverlay = document.getElementById('modalOverlay');

// Открыть окно
openBtn.addEventListener('click', () => {
  modalOverlay.classList.add('active');
});

// Функция закрытия окна
function closeModal() {
  modalOverlay.classList.remove('active');
}

// Закрытие по крестику и кнопке "Понятно"
closeBtn.addEventListener('click', closeModal);
confirmBtn.addEventListener('click', closeModal);

// Закрытие при клике на тёмный фон мимо окна
modalOverlay.addEventListener('click', (event) => {
  if (event.target === modalOverlay) {
    closeModal();
  }
});

// Закрытие по клавише Escape
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modalOverlay.classList.contains('active')) {
    closeModal();
  }
});