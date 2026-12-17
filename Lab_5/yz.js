const form = document.getElementById('request-form');
const urlInput = document.getElementById('url-input');
const submitBtn = document.getElementById('submit-btn');
const statusMessage = document.getElementById('status-message');
const resultOutput = document.getElementById('result');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const url = urlInput.value.trim();

  // Додаткова перевірка коректності URL перед запитом
  if (!form.checkValidity() || !url) {
    form.reportValidity();
    return;
  }

  // Підготовка інтерфейсу перед початком запиту
  submitBtn.disabled = true;
  statusMessage.textContent = 'Надсилання запиту';
  resultOutput.textContent = '';

  // Таймер для зміни повідомлення, якщо запит триває довше 2 секунд
  const slowRequestTimer = setTimeout(() => {
    statusMessage.textContent = 'Це займає довше, ніж зазвичай';
  }, 2000);

  try {
    const response = await fetch(url, { method: 'GET' });
    const bodyText = await response.text();

    if (!response.ok) {
      resultOutput.textContent =
        `Помилка HTTP: ${response.status} ${response.statusText}\n\n${bodyText}`;
      return;
    }

    resultOutput.textContent =
      `HTTP-статус: ${response.status} ${response.statusText}\n\n${bodyText}`;
  } catch (error) {
    resultOutput.textContent =
      `Не вдалося виконати запит.\nПричина: ${error.message}`;
  } finally {
    clearTimeout(slowRequestTimer);
    statusMessage.textContent = '';
    submitBtn.disabled = false;
  }
});