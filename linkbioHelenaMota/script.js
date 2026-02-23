// Efeito leve no botão
const btn = document.querySelector('.btn');

btn.addEventListener('mouseenter', () => {
  btn.style.boxShadow = "0 0 20px rgba(255,0,0,0.6)";
});

btn.addEventListener('mouseleave', () => {
  btn.style.boxShadow = "none";
});