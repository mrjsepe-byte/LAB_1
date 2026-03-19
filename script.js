const btn = document.getElementById('btn');
const extraText = document.getElementById('extra');

btn.addEventListener('click', () => {
  if (extraText.classList.contains('show')) {
    extraText.classList.remove('show');
    btn.textContent = 'Learn more about the journey';
  } else {
    extraText.classList.add('show');
    btn.textContent = 'Less details';
  }
});