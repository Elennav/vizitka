// ====== Настройки ======
// Впишите сюда ваш ник на GitHub (например "elena-dev"),
// и ссылка появится на странице. Пока пусто — блок GitHub скрыт.
const GITHUB_USERNAME = 'Elennav';
// =======================

// GitHub
if (GITHUB_USERNAME) {
  const item = document.getElementById('github-item');
  const link = document.getElementById('github-link');
  const value = document.getElementById('github-value');
  link.href = `https://github.com/${GITHUB_USERNAME}`;
  value.textContent = `@${GITHUB_USERNAME}`;
  item.hidden = false;
}

// Уведомление
const toast = document.getElementById('toast');
let toastTimer;
function showToast(text) {
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
}

// На компьютере клик по телефону копирует номер, на телефоне — звонит
const phoneLink = document.getElementById('phone-link');
const isTouch = window.matchMedia('(pointer: coarse)').matches;

phoneLink.addEventListener('click', (e) => {
  if (isTouch || !navigator.clipboard) return;
  e.preventDefault();
  navigator.clipboard
    .writeText('+77714836346')
    .then(() => showToast('Номер скопирован'))
    .catch(() => showToast('Не удалось скопировать'));
});
