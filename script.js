const buttons = document.querySelectorAll('.btn');
const message = document.getElementById('message');

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    message.textContent = btn.getAttribute('data-msg');
  });
});