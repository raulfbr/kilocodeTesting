const body = document.body;
const themeButtons = document.querySelectorAll('[data-theme]');
const pdfInput = document.querySelector('#pdf');
const fileLabel = document.querySelector('#file-label');
const uploadStatus = document.querySelector('#upload-status');
const feedbackButtons = document.querySelectorAll('.feedback-actions button, .mini-feedback button');

themeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    body.dataset.theme = button.dataset.theme;
    themeButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
  });
});

pdfInput.addEventListener('change', () => {
  const file = pdfInput.files[0];

  if (!file) return;

  if (file.type !== 'application/pdf') {
    fileLabel.textContent = 'Escolha um arquivo PDF';
    uploadStatus.textContent = 'Formato inválido';
    uploadStatus.dataset.state = 'error';
    return;
  }

  if (file.size > 20 * 1024 * 1024) {
    fileLabel.textContent = 'Arquivo acima de 20 MB';
    uploadStatus.textContent = 'Reduza o tamanho do PDF';
    uploadStatus.dataset.state = 'error';
    return;
  }

  fileLabel.textContent = `✓ ${file.name}`;
  uploadStatus.textContent = 'Transferindo a lista · identificando questões';
  uploadStatus.dataset.state = 'success';
});

feedbackButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const group = button.closest('.feedback-actions, .mini-feedback');
    group.querySelectorAll('button').forEach((item) => item.classList.remove('selected'));
    button.classList.add('selected');
  });
});
